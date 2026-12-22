(async()=>{
const result=[];window.qa112=result;
const test=(name,condition)=>{result.push([name,!!condition]);if(!condition)throw Error(name)};
const el=s=>document.querySelector(s);
const click=s=>{let o=el(s);if(!o)throw Error('missing '+s);o.click()};
const fill=(s,value)=>{let o=el(s);if(!o)throw Error('missing '+s);o.value=value;o.dispatchEvent(new Event('input',{bubbles:true}));o.dispatchEvent(new Event('change',{bubbles:true}))};
const tick=()=>new Promise(r=>setTimeout(r,120));
const language=async lang=>{click('#lang-toggle');await tick();test('language '+lang,document.documentElement.lang===lang)};
try{
test('start EN/route',document.documentElement.lang==='en'&&el('#bkservice'));
test('validation native disabled',el('#bkform').noValidate);
click('#advance');
test('EN service error',el('#bk-error-service').textContent==='Please select a service.');
test('EN time error',el('#bk-error-time').textContent.includes('available session time'));
await language('ar');
test('Arabic errors retranslate',el('#bk-error-service').textContent==='يرجى اختيار الخدمة المطلوبة.'&&el('#bk-error-time').textContent.includes('وقت متاح'));
fill('#bkservice','strategy');
test('service selected',el('#bkservice').value==='strategy'&&!el('#bk-error-service').textContent);
click('.bktimes button:not(:disabled)');
click('#advance');
test('step 2',el('#mobile')&&el('input[name=prefix]').value==='+966');
click('#bkform button[type=submit]') // explicit?
}catch(e){
 if(e.message!=='missing #bkform button[type=submit]'){result.push(['exception '+e.message,false]);window.qaDone=true;return}
}
try{
click('#bkform button.btn.primary');
test('AR required field warnings',el('#bk-error-full').textContent.includes('الاسم الكامل')&&el('#bk-error-email').textContent.includes('بريد')&&el('#bk-error-phone').textContent.includes('جوال'));
await language('en');
test('EN all errors',el('#bk-error-full').textContent.includes('full name')&&el('#bk-error-email').textContent.includes('email address')&&el('#bk-error-phone').textContent.includes('mobile number'));
fill('[name=full]','Sample Person');
fill('[name=email]','sample@example.com');
fill('[name=company]','Company');
click('#dial-open');
test('opens dialog',el('#dial-list').open);
test('search label EN',el('#dial-query').placeholder==='Search by country or code');
test('all 247 options',document.querySelectorAll('#dial-items button').length===247);
click('#dial-close');
test('X closes dialog',!el('#dial-list').open&&el('#dial-open').getAttribute('aria-expanded')==='false');
click('#dial-open');fill('#dial-query','+971');
test('code search',document.querySelectorAll('#dial-items button').length===1&&el('[data-dial=AE]'));
click('[data-dial=AE] bdi');
test('click nested code closes and updates',!el('#dial-list').open&&el('[name=prefix]').value==='+971'&&el('#dial-open').textContent.includes('+971'));
test('form values retained',el('[name=full]').value==='Sample Person'&&el('[name=company]').value==='Company');
await language('ar');
test('selected country translated and saved',el('[name=prefix]').value==='+971'&&el('#dial-open').textContent.includes('الإمارات'));
click('#dial-open');fill('#dial-query','الكويت');
test('Arabic search',document.querySelectorAll('#dial-items button').length===1&&el('[data-dial=KW]'));
click('[data-dial=KW] span');
test('country name click',el('[name=prefix]').value==='+965'&&!el('#dial-list').open);
click('#dial-open');fill('#dial-query','966');
el('#dial-query').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
test('enter selects and closes',el('[name=prefix]').value==='+966'&&!el('#dial-list').open);
click('#dial-open');el('#dial-query').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
test('escape closes',!el('#dial-list').open);
click('#dial-open');fill('#dial-query','Saudi Arabia');
test('EN name works in AR',!!el('[data-dial=SA]'));
click('[data-dial=SA]');
fill('#mobile','05');
click('#bkform button.btn.primary');
test('AR invalid mobile',el('#bk-error-phone').textContent.includes('جوال'));
await language('en');
test('EN invalid mobile',el('#bk-error-phone').textContent.includes('mobile number'));
fill('#mobile','0556546652');
test('05 and 5 same value',normalizePhone('0556546652')===normalizePhone('556546652'));
click('#bkform button.btn.primary');
test('submission preview',phase===2&&el('#bkform').textContent.includes('Appointment request received'));
await language('ar');
test('receipt translated',el('#bkform').textContent.includes('تم استلام طلبك المبدئي'));
click('[data-act=cancel]');
test('cancel preview works',phase===0&&!held.length);
test('month title Arabic',el('.bkrow strong').textContent.includes(months112.ar[new Date(month*DAY).getUTCMonth()]));
result.push(['viewport '+innerWidth+' x '+innerHeight, true]);
click('.menu');test('nav opens',el('.menu').getAttribute('aria-expanded')==='true'&&el('.menu svg path').getAttribute('d').startsWith('M5'));
click('.menu');test('nav X closes',el('.menu').getAttribute('aria-expanded')==='false');
const pageRoutes=['','services','success','approach','about','contact',...servicesData().map(s=>'services/'+s.id),...casesData().map(c=>'success/'+c.id),...productsData().map(c=>'success/'+c.id)];
let count=0;
for(const route of pageRoutes){
  location.hash='#/en/'+route;render();
  const page=document.querySelector('#app');
  const ar=page.textContent.match(/[\u0600-\u06ff]+/g);
  if(ar)throw Error('Arabic content found on EN '+route+' '+ar.slice(0,5).join(' '));
  const hrefs=[...page.querySelectorAll('a[href^="#/"]')].map(a=>a.getAttribute('href'));
  if(hrefs.some(x=>!x.startsWith('#/en/')))throw Error('wrong language route '+route);
  count++;
}
test('all English routes '+count,true);
location.hash='#/ar/services/governance';render();
test('Arabic service and partner headings localized',el('.hero-subtitle').textContent.includes('شريك البنية المؤسسية')&&!el('.partner-post h3').textContent.includes('Welcomes'));

}catch(e){result.push(['exception '+e.message,false])}
window.qaDone=true;
})();
