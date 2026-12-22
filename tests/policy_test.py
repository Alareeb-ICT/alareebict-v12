import sys, types, unittest, ast
from pathlib import Path
from datetime import datetime as DT, timedelta as Delta
from xml.etree import ElementTree
base=Path(__file__).resolve().parents[1]/'addons'/'alareeb_booking'
module=types.ModuleType('addon')
module.__path__=[str(base)]
sys.modules['addon']=module
from addon import policy as p, letters as m

class Booking(unittest.TestCase):
    def test_install_inputs(self):
        for path in base.glob('*.py'):compile(path.read_text(),str(path),'exec')
        for f in ast.literal_eval((base/'__manifest__.py').read_text())['data']:
            ElementTree.parse(base/f)
    def test_window(self):
        start=DT(2027,1,3,8)
        self.assertTrue(p.valid(start,start-Delta(days=1)))
        self.assertFalse(p.valid(start,start-Delta(days=1)+Delta(seconds=1)))
        for d in range(7):
            for h in range(24):
                t=DT(2027,1,3+d,h)
                self.assertEqual(p.valid(t,DT(2027,1,1)),d<5 and h in range(8,13))
        self.assertFalse(p.valid(start+Delta(minutes=15),DT(2027,1,1)))
    def test_buffer(self):
        for a in range(11,16):
            for b in range(11,16):
                self.assertEqual(bool(set(p.slots(p.instant(21000,a)))&set(p.slots(p.instant(21000,b)))),abs(a-b)<2)
    def test_reminder(self):
        start=DT(2027,1,3,11)
        nine=DT(2027,1,3,6)
        self.assertEqual(p.remind_at(start),nine)
        self.assertTrue(p.reminder_due(start,nine-p.HOUR,nine))
        self.assertFalse(p.reminder_due(start,nine,nine))
        self.assertFalse(p.reminder_due(start,nine-p.HOUR,nine-Delta(seconds=1)))
        self.assertFalse(p.reminder_due(start,nine-p.HOUR,nine+p.HOUR))
    def test_input(self):
        v=dict(key='fa1036ca-9691-4cc5-a4d5-52775db775ea',full='Test',lang='en',day=21000,hour=12,email='test@example.org',phone='+966556546652',service='strategy')
        now=p.instant(20998,11)
        self.assertEqual(p.parse(v,now)['start'],p.instant(21000,12))
        for field,value in [('service','bad'),('phone','+9660556546652'),('email','a@b.com\nBcc:any'),('hour',17),('day',True),('full',' '),('notes','x'*2001)]:
            self.assertRaises(ValueError,p.parse,{**v,field:value},now)
    def test_links(self):
        for v in ('','https://teams.microsoft.com.evil.test/meet/1','http://teams.microsoft.com/meet/1','https://teams.microsoft.com/','https://teams.microsoft.com/meet/a\r\nB'):
            self.assertFalse(p.teams(v))
        self.assertTrue(p.teams('https://teams.microsoft.com/l/meetup-join/abc'))
    def test_messages(self):
        for lang in ('ar','en'):
            for service in p.SERVICES:
                rec=types.SimpleNamespace(lang=lang,service=service,full='<tag>',email='test@example.org',start=DT(2027,1,3,11),teams_link='https://teams.microsoft.com/meet/1',key='key',revision=1)
                for kind in m.SUBJECTS:
                    sub,body=m.letter(rec,kind)
                    self.assertNotIn('<tag>',body)
                    self.assertIn('14:00',body)
                    self.assertEqual(rec.teams_link in body,kind in ('confirm','remind'))
                ics=m.calendar_file(rec)
                self.assertIn(b'DTSTART:20270103T110000Z',ics)
                self.assertIn(b'DTEND:20270103T120000Z',ics)
                self.assertIn(b'METHOD:CANCEL',m.calendar_file(rec,True))
                self.assertTrue(all(len(line)<=75 for line in ics.splitlines()))
if __name__=='__main__':unittest.main()
