const fs=require('fs'),assert=require('assert');
const read=name=>fs.readFileSync(__dirname+'/../public/assets/js/'+name+'.js','utf8');
const code=[read('config').replace('preview:false','preview:true'),read('data'),read('app')].join('\n');
const noop=()=>{},el={setAttribute:noop,focus:noop,classList:{toggle:noop},style:{removeProperty:noop,setProperty:noop},removeAttribute:noop,dataset:{}},events={},nodes={},location={hash:'#/ar/'},scrollY=0,window={scrollY,scrollTo:noop,addEventListener:noop},document={getElementById:id=>nodes[id]??={...el},addEventListener:(k,v)=>events[k]=v,querySelector:()=>el,querySelectorAll:()=>[el],documentElement:{}};
eval(code+`
for(const l of ['ar','en']){
 lang=l;
 for(const x of [...servicesData(),...casesData(),...productsData()]){
 const s=servicesData().some(t=>t.id===x.id);
 location.hash=href((s?'services/':'success/')+x.id);render();
 assert.equal(el.href,href('booking/'+(s?x.id:x.pillar||'development')));
 }
 interest='strategy';location.hash=href('contact');render();assert(el.href.endsWith('/strategy'));location.hash=el.href;render();assert(app.innerHTML.includes('value="strategy" selected'));
 day=today()+4;while(!free(day))day++;
 assert(available(day,11,(day-1)*DAY+8*3600000));assert(!available(day,11,(day-1)*DAY+8*3600000+1));
 hour=13;const submit=()=>events.submit({preventDefault:noop,target:{id:'bkform',elements:{full:{value:'Sample Person'},email:{value:'test@example.org'},phone:{value:'0555555555'},prefix:{value:draft.prefix||'+966'}}}});
 submit();assert.equal(phase,1);assert(app.innerHTML.includes('value="+966"'));assert(app.innerHTML.includes('name="phone"'));assert.equal(dialResults11().length,247);
 assert.equal(dialResults11()[0][0],'SA');
 for(const term of ['الإمارات','الامارات','United Arab','+971','٩٧١'])assert.equal(dialResults11(term)[0][0],'AE');
 assert.equal(dialResults11('+966')[0][0],'SA');
 assert.equal(dialResults11('Canada')[0][1],'+1');
 assert.equal(dialResults11('الكويت')[0][1],'+965');
 Object.assign(document.getElementById('dial-list'),{showModal:noop,close:noop});
 dialAction11({id:'dial-open',setAttribute:noop});assert(document.getElementById('dial-items').innerHTML.includes('data-dial="AE"'));
 dialAction11({dataset:{dial:'AE'}});assert(app.innerHTML.includes('value="+971"'));
 lang=l==='ar'?'en':'ar';redraw();assert(app.innerHTML.includes('value="+971"'));lang=l;
 assert.equal(normalizePhone('0501234567','+971'),'+971501234567');
 dialAction11({dataset:{dial:'SA'}});assert(app.innerHTML.includes('value="+966"'));
 submit();assert.equal(phase,2);assert.deepEqual(hours.map(h=>available(day,h)),[true,false,false,false,true]);held=[];
 for(const n of ["0556546652","556546652","+966 55 654 6652","٠٥٥٦٥٤٦٦٥٢","00966556546652"])assert.equal(normalizePhone(n),"+966556546652");for(const n of ["05","123456789","00556546652","05565466520"])assert.equal(normalizePhone(n),"");assert.equal(normalizePhone("501234567","+971"),"+971501234567");
 console.log(l,'OK')
}
`)
