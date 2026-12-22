"""Riyadh uses UTC+3. Persist all appointment instants as naive UTC."""
from datetime import datetime, timedelta
from urllib.parse import urlsplit
import re

HOUR = timedelta(hours=1)
ZONE = 3 * HOUR
EPOCH = datetime(1970, 1, 1)
DIAL_CODES = ['+1', '+20', '+211', '+212', '+213', '+216', '+218', '+220', '+221', '+222', '+223', '+224', '+225', '+226', '+227', '+228', '+229', '+230', '+231', '+232', '+233', '+234', '+235', '+236', '+237', '+238', '+239', '+240', '+241', '+242', '+243', '+244', '+245', '+246', '+247', '+248', '+249', '+250', '+251', '+252', '+253', '+254', '+255', '+256', '+257', '+258', '+260', '+261', '+262', '+263', '+264', '+265', '+266', '+267', '+268', '+269', '+27', '+290', '+291', '+297', '+298', '+299', '+30', '+31', '+32', '+33', '+34', '+350', '+351', '+352', '+353', '+354', '+355', '+356', '+357', '+358', '+359', '+36', '+370', '+371', '+372', '+373', '+374', '+375', '+376', '+377', '+378', '+380', '+381', '+382', '+383', '+385', '+386', '+387', '+389', '+39', '+40', '+41', '+420', '+421', '+423', '+43', '+44', '+45', '+46', '+47', '+48', '+49', '+500', '+501', '+502', '+503', '+504', '+505', '+506', '+507', '+508', '+509', '+51', '+52', '+53', '+54', '+55', '+56', '+57', '+58', '+590', '+591', '+592', '+593', '+594', '+595', '+596', '+597', '+598', '+599', '+60', '+61', '+62', '+63', '+64', '+65', '+66', '+670', '+672', '+673', '+674', '+675', '+676', '+677', '+678', '+679', '+680', '+681', '+682', '+683', '+685', '+686', '+687', '+688', '+689', '+690', '+691', '+692', '+7', '+81', '+82', '+84', '+850', '+852', '+853', '+855', '+856', '+86', '+880', '+886', '+90', '+91', '+92', '+93', '+94', '+95', '+960', '+961', '+962', '+963', '+964', '+965', '+966', '+967', '+968', '+970', '+971', '+972', '+973', '+974', '+975', '+976', '+977', '+98', '+992', '+993', '+994', '+995', '+996', '+998']
WINDOW = 365
SENDER = 'support@alareebict.com'
SERVICES = {
    'strategy': ('التحول الرقمي والذكاء الاصطناعي', 'Digital Transformation & AI',
                 'نتعرّف على أولويات التحول وفرص توظيف الذكاء الاصطناعي في أعمالكم.',
                 'We’ll discuss your transformation priorities and where AI could support your business.'),
    'enterprise': ('استقرار أنظمة ERP والأنظمة المؤسسية', 'ERP & Enterprise Systems Stabilization',
                   'نناقش تحديات أنظمتكم الحالية وأثرها على سير العمل.',
                   'We’ll discuss your current systems and how reliability issues affect your operations.'),
    'governance': ('القيادة التقنية وحوكمة التحول', 'Technology Leadership & Transformation Governance',
                   'نستكشف أولويات القيادة التقنية وآليات اتخاذ القرار ومتابعة المبادرات.',
                   'We’ll explore how you set technology priorities, make decisions and oversee initiatives.'),
    'development': ('الابتكار وتطوير المشاريع التقنية', 'Innovation & Tech Venture Development',
                    'نتعرّف على فكرة مشروعكم، والفئة المستهدفة، وما تحتاجونه للخطوة التالية.',
                    'We’ll discuss your venture, its intended users and what you need for the next step.'),
    'other': ('تحديد الأولويات التقنية', 'Technology Priorities',
              'نتعرّف على تحديات منشأتكم لنستكشف معًا من أين تبدأون.',
              'We’ll explore your business challenges and identify a starting point together.'),
}

def day_no(now):
    return (now + ZONE - EPOCH).days

def instant(day, hour):
    return EPOCH + timedelta(days=day, hours=hour-3)

def valid(start, now):
    local = start + ZONE
    return (local.weekday() not in (4, 5) and 11 <= local.hour <= 15
            and not (local.minute or local.second or local.microsecond)
            and start >= now + 24 * HOUR and day_no(start) < day_no(now) + WINDOW)

def slots(start):
    return [start, start + HOUR]

def teams(link):
    if not link or len(link) > 3000 or re.search(r'[\s<>"\\]', link):
        return False
    try:
        url = urlsplit(link)
        return (url.scheme == 'https' and url.netloc.lower() in
                ('teams.microsoft.com', 'teams.live.com', 'teams.cloud.microsoft')
                and bool(re.match(r'^/(?:l/meetup-join|meet)/[^/]+', url.path)))
    except ValueError:
        return False

def parse(p, now):
    if not isinstance(p, dict):
        raise ValueError()
    out = {}
    for k, size in dict(full=180, email=180, phone=16, company=180, role=180,
                        notes=2000, lang=2, service=20, key=36).items():
        v = p.get(k, '')
        if not isinstance(v, str) or len(v)>size or '\x00' in v or (k!='notes' and re.search(r'[\r\n]',v)):
            raise ValueError()
        out[k] = v.strip()
    if (not out['full'] or out['lang'] not in ('ar','en') or out['service'] not in SERVICES
        or not re.fullmatch(r'[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}',out['key'])
        or not re.fullmatch(r'[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(?:\.[A-Za-z0-9\-]+)+',out['email'])
        or not re.fullmatch(r'\+[1-9][0-9]{5,14}',out['phone'])
        or not any(out['phone'].startswith(c) and len(out['phone'])>=len(c)+4 for c in DIAL_CODES)
        or (out['phone'].startswith('+966') and not re.fullmatch(r'\+9665[0-9]{8}',out['phone']))):
        raise ValueError()
    d,h=p.get('day'),p.get('hour')
    if type(d)!=int or type(h)!=int or not day_no(now)<=d<day_no(now)+WINDOW or h not in range(11,16):
        raise ValueError()
    out['start']=instant(d,h)
    return out

def remind_at(start):
    return instant(day_no(start),9)

def reminder_due(start,confirmed,now):
    return confirmed < remind_at(start) <= now < min(start,remind_at(start)+HOUR)
