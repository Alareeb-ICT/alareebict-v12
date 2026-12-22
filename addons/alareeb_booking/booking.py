import html
import base64
from datetime import datetime
from odoo import api, fields, models, Command
from odoo.exceptions import AccessError, UserError
from . import policy as p
from .letters import letter, calendar_file

class Slot(models.Model):
    _name='alareeb.slot'
    _description='Exclusive team hour'
    session_id=fields.Many2one('alareeb.session',required=True,ondelete='cascade')
    begins=fields.Datetime(required=True,index=True)
    _sql_constraints=[('unique_hour','unique(begins)','Slot already taken.')]

class Session(models.Model):
    _name='alareeb.session'
    _description='Advisory Discovery Session'
    _inherit=['mail.thread']
    _rec_name='full'
    _order='start desc'
    key=fields.Char(required=True,copy=False)
    full=fields.Char(required=True)
    email=fields.Char(required=True)
    phone=fields.Char(required=True)
    company=fields.Char()
    role=fields.Char()
    notes=fields.Text()
    lang=fields.Selection([('ar','Arabic'),('en','English')],required=True)
    service=fields.Selection([(k,v[1]) for k,v in p.SERVICES.items()],required=True)
    start=fields.Datetime(required=True,index=True,tracking=True)
    state=fields.Selection([('pending','Pending'),('confirmed','Confirmed'),('declined','Declined'),
                            ('cancelled','Cancelled'),('done','Completed')],default='pending',tracking=True,required=True)
    teams_link=fields.Char()
    confirmed=fields.Datetime()
    reminded=fields.Boolean(string='Reminder queued')
    revision=fields.Integer(default=0)
    type_id=fields.Many2one('appointment.type',required=True,ondelete='restrict')
    lead_id=fields.Many2one('crm.lead',ondelete='restrict')
    event_id=fields.Many2one('calendar.event',ondelete='restrict')
    _sql_constraints=[('unique_key','unique(key)','Duplicate request.')]

    @api.model
    def _kind(self):
        cfg=self.env['ir.config_parameter'].sudo()
        kind=self.env['appointment.type'].sudo().browse(int(cfg.get_param('alareeb.type_id','0'))).exists()
        if not kind or not self._followers_for(kind):
            raise UserError('Configure the appointment type and its internal followers.')
        return kind

    @api.model
    def _followers_for(self,kind):
        partners=self.env['mail.followers'].sudo().search([
            ('res_model','=','appointment.type'),('res_id','=',kind.id)]).mapped('partner_id')
        return partners.filtered(lambda x:x.user_ids.filtered(lambda u:not u.share and u.active))

    @api.model
    def _events(self,kind,start,end,exclude=0):
        return self.env['calendar.event'].sudo().search([
            ('appointment_type_id','=',kind.id),('id','!=',exclude),
            ('start','<',end),('stop','>',start)])

    def _reserve(self):
        self.ensure_one()
        if self._events(self.type_id,self.start-p.HOUR,self.start+2*p.HOUR,self.event_id.id or 0):
            raise UserError('Time conflicts with the team calendar.')
        self.env['alareeb.slot'].create([dict(session_id=self.id,begins=s) for s in p.slots(self.start)])

    @api.model
    def _request(self,vals):
        prior=self.search([('key','=',vals['key'])],limit=1)
        if prior:
            if prior.state!='pending' or any((prior[k] or '')!=v for k,v in vals.items()):
                raise ValueError()
            return prior
        if not p.valid(vals['start'],datetime.utcnow()):
            raise UserError('Time unavailable.')
        kind=self._kind()
        rec=self.with_context(mail_create_nosubscribe=True,mail_create_nolog=True).create(dict(vals,type_id=kind.id))
        rec._reserve()
        lead=self.env['crm.lead'].create(dict(type='opportunity',name=p.SERVICES[rec.service][1]+' | '+rec.full,
              contact_name=rec.full,partner_name=rec.company,function=rec.role,email_from=rec.email,phone=rec.phone,
              description=html.escape(rec.notes or ''),user_id=False))
        rec.lead_id=lead
        partners=self._followers_for(kind)
        rec.message_subscribe(partner_ids=partners.ids)
        rec.with_context(mail_notify_author=True).message_post(subject='New session request',body='Review the session and confirm with a Teams link.',
                         partner_ids=partners.ids,subtype_xmlid='mail.mt_comment',message_type='comment')
        rec._send('request')
        return rec

    def _send(self,kind,withdraw=False):
        self.ensure_one()
        subject,body=letter(self,kind)
        vals=dict(subject=subject,body_html=body,email_from='AlareebICT <'+p.SENDER+'>',
                  email_to=self.email,reply_to=p.SENDER,auto_delete=False,model=self._name,res_id=self.id)
        if kind=='confirm' or withdraw:
            attachment=self.env['ir.attachment'].create(dict(name='AlareebICT.ics',mimetype='text/calendar',
                datas=base64.b64encode(calendar_file(self,withdraw)),res_model=self._name,res_id=self.id))
            vals['attachment_ids']=[Command.link(attachment.id)]
        self.env['mail.mail'].create(vals)

    def _lock(self):
        self.ensure_one()
        self.env.cr.execute('SELECT id FROM alareeb_session WHERE id=%s FOR UPDATE',[self.id])
        self.invalidate_recordset()

    def _event(self):
        owner=int(self.env['ir.config_parameter'].get_param('alareeb.organizer_id','0'))
        user=self.env['res.users'].browse(owner).exists()
        if not user or user.share or not user.active:
            raise UserError('Configure the internal organizer.')
        event=self.env['calendar.event'].with_user(user).sudo().with_context(
            dont_notify=True,no_mail_to_attendees=True,mail_create_nosubscribe=True)
        vals=dict(name='Advisory Discovery Session | '+p.SERVICES[self.service][1],
                  start=self.start,stop=self.start+p.HOUR,user_id=user.id,privacy='private',
                  appointment_type_id=self.type_id.id,location='Microsoft Teams',videocall_location=self.teams_link,
                  partner_ids=[Command.set([user.partner_id.id])],alarm_ids=[Command.clear()])
        if 'appointment_status' in event._fields and 'booked' in dict(event.fields_get(['appointment_status'])['appointment_status'].get('selection',[])):
            vals['appointment_status']='booked'
        if 'resource_ids' in self.type_id._fields and self.type_id.resource_ids:
            resources=self.type_id.resource_ids
            if len(resources)!=1 or 'booking_line_ids' not in event._fields:
                raise UserError('Use exactly one team resource and verify the booking line adapter.')
            line=self.env[event._fields['booking_line_ids'].comodel_name]
            key=next((k for k in ['appointment_resource_id','resource_id'] if k in line._fields),None)
            if not key or 'capacity_reserved' not in line._fields:
                raise UserError('Verify the installed appointment resource schema.')
            vals['booking_line_ids']=[Command.create({key:resources.id,'capacity_reserved':1})]
        return event.create(vals)

    def _change(self,op,link=False,new_start=False):
        self._lock()
        if self.state not in ('pending','confirmed'):
            raise UserError('Session already closed.')
        was=self.state=='confirmed'
        now=datetime.utcnow()
        if op in ('cancel','move','decline'):
            self.env['mail.mail'].search([('model','=',self._name),('res_id','=',self.id),
                ('state','=','outgoing')]).write({'state':'cancel'})
        if op=='confirm':
            if was or self.start<=now or not p.teams((link or '').strip()):
                raise UserError('A future pending session and a valid HTTPS Teams meeting link are required.')
            if self._events(self.type_id,self.start-p.HOUR,self.start+2*p.HOUR):
                raise UserError('Team calendar conflict.')
            self.write(dict(teams_link=link.strip(),confirmed=now,state='confirmed',revision=self.revision+1))
            self.event_id=self._event()
            self._send('confirm')
        elif op=='done':
            if not was or now<self.start+p.HOUR:
                raise UserError('Only a finished confirmed session can be completed.')
            self.state='done'
        elif op in ('move','cancel','decline'):
            if op=='decline' and was:
                raise UserError('Use cancel for confirmed sessions.')
            if op=='move' and (not new_start or not p.valid(new_start,now) or self.start==new_start):
                raise UserError('Choose a different eligible time in Riyadh, at least 24 hours ahead.')
            self.env['alareeb.slot'].search([('session_id','=',self.id)]).unlink()
            if was:
                self.revision+=1
                self._send('cancel',True)
                self.event_id.with_context(no_mail_to_attendees=True).write({'active':False})
            if op=='move':
                self.write(dict(start=new_start,state='pending',confirmed=False,teams_link=False,reminded=False,event_id=False))
                self._reserve()
                self._send('move')
            else:
                self.state='declined' if op=='decline' else 'cancelled'
                if not was:self._send(op)
        else:raise UserError('Unsupported action.')

    @api.model
    def _reminders(self):
        now=datetime.utcnow()
        if (now+p.ZONE).hour!=9:return
        for rec in self.sudo().search([('state','=','confirmed'),('reminded','=',False),
                                       ('start','>',now),('start','<',now+7*p.HOUR)]):
            rec._lock()
            if rec.state=='confirmed' and not rec.reminded and p.reminder_due(rec.start,rec.confirmed,now):
                rec._send('remind')
                rec.reminded=True

class Manage(models.TransientModel):
    _name='alareeb.manage'
    _description='Manage session'
    session_id=fields.Many2one('alareeb.session',required=True)
    operation=fields.Selection([('confirm','Confirm & send invitation'),('move','Reschedule after agreement'),
        ('decline','Decline'),('cancel','Cancel'),('done','Complete')],required=True,default='confirm')
    link=fields.Char(string='Microsoft Teams URL')
    new_start=fields.Datetime(string='New start (your Odoo timezone)')
    def apply(self):
        self.ensure_one()
        if not self.env.user.has_group('alareeb_booking.group_manage'):
            raise AccessError('Booking manager access required.')
        self.session_id.check_access_rights('read')
        self.session_id.check_access_rule('read')
        self.session_id.sudo()._change(self.operation,self.link,self.new_start)
        return {'type':'ir.actions.client','tag':'reload'}
