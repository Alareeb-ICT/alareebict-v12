import json
import hmac
from datetime import datetime
from psycopg2.errors import UniqueViolation
from odoo import http
from odoo.http import request
from odoo.exceptions import UserError
from . import policy as p

def reply(data,status=200):
    return request.make_json_response(data,status=status,headers=[('Cache-Control','no-store')])

def allowed():
    key=request.env['ir.config_parameter'].sudo().get_param('alareeb.gateway_key','')
    return bool(key and len(key)>=32 and hmac.compare_digest(key.encode(),request.httprequest.headers.get('X-Alareeb-Key','').encode()))

def service_model():
    uid=int(request.env['ir.config_parameter'].sudo().get_param('alareeb.organizer_id','0'))
    user=request.env['res.users'].sudo().browse(uid).exists()
    if not user or user.share or not user.active:return None
    return request.env['alareeb.session'].with_user(user).sudo()

class Gateway(http.Controller):
    @http.route('/alareeb11/slots',type='http',auth='public',methods=['GET'],csrf=False,save_session=False)
    def slots(self,**kw):
        if not allowed():return reply({},403)
        model=service_model()
        if model is None:return reply({},503)
        try:kind=model._kind()
        except UserError:return reply({},503)
        n=p.day_no(datetime.utcnow())
        end=n+p.WINDOW
        holds={(p.day_no(s.start),(s.start+p.ZONE).hour) for s in model.search([
            ('state','in',['pending','confirmed']),('start','>=',p.instant(n,0)),('start','<',p.instant(end,0))])}
        for ev in model._events(kind,p.instant(n,0),p.instant(end,0)):
            for d in range(max(n,p.day_no(ev.start)-1),min(end,p.day_no(ev.stop)+2)):
                for h in range(9,18):
                    start=p.instant(d,h)
                    if ev.start<start+p.HOUR and ev.stop>start:holds.add((d,h))
        return reply({'limit':end,'held':[{'d':d,'h':h} for d,h in sorted(holds)]})

    @http.route('/alareeb11/request',type='http',auth='public',methods=['POST'],csrf=False,save_session=False)
    def submit(self,**kw):
        if not allowed():return reply({},403)
        r=request.httprequest
        if not r.content_length or r.content_length>16384:return reply({},413)
        try:
            vals=p.parse(json.loads(r.get_data()),datetime.utcnow())
            model=service_model()
            if model is None:return reply({},503)
            try:model._kind()
            except UserError:return reply({},503)
            with request.env.cr.savepoint():
                model.with_context(mail_notify_force_send=False)._request(vals)
        except (ValueError,UnicodeError):return reply({'error':'invalid'},422)
        except UniqueViolation as exc:
            if exc.diag.constraint_name not in ('alareeb_slot_unique_hour','alareeb_session_unique_key'):raise
            return reply({'error':'conflict'},409)
        except UserError:return reply({'error':'conflict'},409)
        return reply({'state':'pending'},201)
