from html import escape
from datetime import datetime, timezone
from .policy import SERVICES, ZONE, HOUR, SENDER

SUBJECTS = {
    'request': ('استلمنا طلبكم لحجز جلسة استكشافية استشارية','We received your advisory discovery session request'),
    'confirm': ('تم تأكيد موعد جلستكم الاستكشافية الاستشارية','Your advisory discovery session is confirmed'),
    'remind': ('تذكير بجلستكم الاستكشافية الاستشارية اليوم','Your advisory discovery session is today'),
    'cancel': ('إلغاء موعد الجلسة','Session cancelled'),
    'decline': ('تعذّر اعتماد الموعد المطلوب','Requested time unavailable'),
    'move': ('تعديل موعد الجلسة بانتظار التأكيد','Revised session time pending confirmation'),
}
def letter(rec, kind):
    ar = rec.lang=='ar'
    i = 0 if ar else 1
    service=SERVICES[rec.service]
    brand='الأريب الدولية لتقنية المعلومات' if ar else 'AlareebICT'
    text = {
        'request': ('هذه جلسة أولية لفهم احتياجاتكم واستكشاف فرص التعاون. الموعد مبدئي، وسيصلكم رابط Microsoft Teams عبر البريد الإلكتروني فور تأكيد الفريق.',
                    'This introductory session will help us understand your needs. Your time is provisional. We’ll email a Microsoft Teams link once our team confirms.'),
        'confirm': ('يسعدنا تأكيد جلستكم الأولية مع فريقنا لاستكشاف احتياجاتكم وفرص التعاون.',
                    'We’re pleased to confirm your introductory session to explore your needs and how we can work together.'),
        'remind': ('نتطلع إلى لقائكم اليوم في جلسة أولية لمناقشة احتياجاتكم.',
                   'We look forward to discussing your needs in today’s introductory session.'),
        'decline': ('نعتذر عن تعذّر اعتماد الموعد المطلوب. يرجى الرد على هذه الرسالة لتنسيق موعد آخر.',
                    'We’re unable to accommodate the requested time. Please reply to arrange another time.'),
        'cancel': ('أُلغي الموعد الموضح أدناه. يمكنكم الرد لتنسيق موعد آخر.',
                   'The session below has been cancelled. Please reply to arrange another time.'),
        'move': ('يرجى تجاهل الموعد السابق. الوقت الجديد الموضح أدناه مبدئي حتى يصلكم تأكيدنا.',
                 'Please disregard the previous time. The revised time below is provisional until we confirm.'),
    }[kind][i]
    when = rec.start + ZONE
    stamp = when.strftime('%d/%m/%Y · %H:%M')+' – '+(when+HOUR).strftime('%H:%M')
    button=''
    if kind in ('confirm','remind'):
        button='<a style="display:inline-block;padding:12px 24px;background:#a5ea34;color:#00102c;border-radius:9px;text-decoration:none" href="%s">%s</a>'%(escape(rec.teams_link),('انضم إلى اجتماع Microsoft Teams','Join Microsoft Teams')[i])
    purpose = service[i+2] if kind in ('request','confirm','remind') else ''
    subject=SUBJECTS[kind][i]
    body=f"""<div dir="{'rtl' if ar else 'ltr'}" style="font:16px/1.85 Tahoma,Arial;color:#00234a;max-width:620px;margin:auto;border:1px solid #dae6ef">
    <div style="background:#00102c;color:white;padding:22px;border-bottom:4px solid #81c32f">{brand}</div>
    <div style="padding:24px"><h2 style="font-size:20px">{subject}</h2>
    <p>{'مرحبًا' if ar else 'Hello'} {escape(rec.full)}</p><p>{text}</p>
    <div style="background:#f5f8fb;padding:16px"><b>{service[i]}</b><br>{purpose}<br>
    <span dir="ltr">{stamp}</span><br>{'بتوقيت الرياض · 60 دقيقة' if ar else 'Riyadh time · 60 minutes'}</div>
    <p>{button}</p><p>{brand}<br>{SENDER}</p></div></div>"""
    return subject,body

def calendar_file(rec, cancel=False):
    def utc(t):return t.strftime('%Y%m%dT%H%M%SZ')
    def fold(line):
        parts=['']
        for c in line:
            if len((parts[-1]+c).encode())>74:parts.append(' ')
            parts[-1]+=c
        return '\r\n'.join(parts)
    title=('جلسة استكشافية استشارية – '+SERVICES[rec.service][0] if rec.lang=='ar'
           else 'Advisory Discovery Session – '+SERVICES[rec.service][1])
    lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AlareebICT//Booking V11//EN',
           'METHOD:'+('CANCEL' if cancel else 'REQUEST'),'BEGIN:VEVENT',
           'UID:'+rec.key+'@alareebict.com','SEQUENCE:'+str(rec.revision),
           'DTSTAMP:'+utc(datetime.now(timezone.utc)),'DTSTART:'+utc(rec.start),'DTEND:'+utc(rec.start+HOUR),
           'SUMMARY:'+title,'ORGANIZER;CN=AlareebICT:mailto:'+SENDER,'ATTENDEE:mailto:'+rec.email,
           'STATUS:'+('CANCELLED' if cancel else 'CONFIRMED'),'LOCATION:Microsoft Teams']
    if not cancel:lines+=['URL:'+rec.teams_link,'DESCRIPTION:'+rec.teams_link.replace(';','\\;').replace(',','\\,')]
    return ('\r\n'.join(map(fold,lines+['END:VEVENT','END:VCALENDAR']))+'\r\n').encode()
