(async()=>{
const result=[];window.qa112=result;
const test=(name,condition)=>{result.push([name,!!condition]);if(!condition)throw Error(name)};
const el=s=>document.querySelector(s);
const tick=()=>new Promise(r=>setTimeout(r,120));
const go=async (locale,route)=>{location.hash='#/'+locale+'/'+route;render();await tick()};
const allowed=new Set(['smartpoultry.ai','tuwayq.com','www.boc-group.com','www.facebook.com','www.linkedin.com','x.com']);
try{
const pageRoutes=['','services','success','approach','about','contact',...servicesData().map(s=>'services/'+s.id),...casesData().map(c=>'success/'+c.id),...productsData().map(c=>'success/'+c.id)];
const serviceIds=servicesData().map(x=>x.id);
const allRoutes=new Set([...pageRoutes,'booking',...serviceIds.map(x=>'booking/'+x),'booking/other']);
let count=0,anchors=0,bookCount=0,externals=new Set();
for (const locale of ['ar','en']){
  for(const route of [...pageRoutes,'booking',...serviceIds.map(x=>'booking/'+x),'booking/other']){
    // render twice only if hash actually changes asynchronously; select page by hash.
    location.hash='#/'+locale+'/'+route;render();
    test('footer email '+locale+'/'+route,el('#site-footer a[href="mailto:info@alareebict.com"]')?.textContent.trim()==='info@alareebict.com');
    for (const a of document.querySelectorAll('a[href]')){
      const h=a.getAttribute('href'); anchors++;
      if(h==='#app')continue;
      if(h.startsWith('#/')){
        if(!h.startsWith('#/'+locale+'/')||!allRoutes.has(h.slice(5)))throw Error('invalid internal route '+h+' at '+route);
        if(h.includes('/booking'))bookCount++;
      }else if(h.startsWith('https://')){
        const host=new URL(h).hostname;if(!allowed.has(host))throw Error('external link '+h);
        externals.add(host);
      }else if(h!=='mailto:info@alareebict.com'&&h!=='tel:+966556546652') throw Error('unexpected link '+h);
    }
    count++;
    if(route==='contact')test('contact email '+locale,el('#app a[href="mailto:info@alareebict.com"]')?.textContent.includes('info@alareebict.com')&&el('#app a[href="mailto:info@alareebict.com"]')?.textContent.includes(locale==='ar'?'البريد الإلكتروني':'Email'));
    if(route==='about')test('about experiences '+locale,el('#app .actions a[href="#/'+locale+'/success"]')?.textContent.includes(locale==='ar'?'خبراتنا':'experience'));
  }
  await go(locale,'about');
  el('#app .actions a[href="#/'+locale+'/success"]').click();await tick();
  test('about CTA click '+locale,currentRoute==='success'&&document.documentElement.lang===locale);
  await go(locale,'services/strategy');
  el('#app a[data-book]').click();await tick();
  test('service booking click '+locale,currentRoute==='booking/strategy'&&el('#bkservice').value==='strategy');
  await go(locale,'contact');
  const select=el('#interest');select.value='enterprise';select.dispatchEvent(new Event('change',{bubbles:true}));
  el('#app a[data-book]').click();await tick();
  test('contact booking click '+locale,currentRoute==='booking/enterprise'&&el('#bkservice').value==='enterprise');
}
test('routes '+count+' / anchors '+anchors+' / booking '+bookCount+' / external hosts '+[...externals].join(', '),true);
}catch(e){result.push(['Exception '+e.message,false])}
window.qaDone=true;
})();
