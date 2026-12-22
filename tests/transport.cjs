const fs=require('fs'),assert=require('assert');
const read=name=>fs.readFileSync(__dirname+'/../public/assets/js/'+name+'.js','utf8');
const code=[read('config'),read('data'),read('app')].join('\n');
const noop=()=>{},el={setAttribute:noop,focus:noop,classList:{toggle:noop},style:{removeProperty:noop,setProperty:noop},removeAttribute:noop,dataset:{}},events={},nodes={},location={hash:'#/ar/'},scrollY=0,window={scrollY,scrollTo:noop,addEventListener:noop},document={getElementById:id=>nodes[id]??={...el},addEventListener:(k,v)=>events[k]=v,querySelector:()=>el,querySelectorAll:()=>[el],documentElement:{}};
const crypto=require('crypto');
const FormData=class {constructor(){return [['full','Sample'],['email','test@example.org'],['prefix','+966']]}};
let sent,mode;
const fetch=async (url,opt)=>{
 if(mode==='offline')throw Error();
 if(opt.body)sent=JSON.parse(opt.body);
 return {ok:mode!=='conflict',json:async()=>!opt.body?{limit:99999,held:[]}:(mode==='conflict'?{error:'conflict'}:{state:'pending'})}
};
eval(code+`
(async()=>{
 const tick=()=>new Promise(resolve=>setTimeout(resolve,1));
 location.hash='#/ar/booking/strategy';mode='offline';render();await tick();assert.equal(status11,'error');
 mode='online';await loadSlots();assert.equal(status11,'ready');
 const form={querySelectorAll:()=>[]};
 hour=13;phase=1;
 await sendRequest(form,'+966556546652');assert.equal(phase,2);
 assert.equal(sent.service,'strategy');assert.equal(sent.phone,'+966556546652');assert(!sent.prefix);
 assert(!app.innerHTML.includes('data-act="cancel"'));
 phase=1;mode='conflict';await sendRequest(form,sent.phone);assert.equal(phase,0);assert(errorMsg);
 phase=1;hour=13;mode='offline';await sendRequest(form,sent.phone);assert(failure);assert.equal(phase,1);
 assert.equal(failure,'network');assert(failureText12().includes('تعذّر'));lang='en';assert(failureText12().includes('could not verify'));
 console.log('Transport mock OK, including translated network failure')
})().catch(e=>{console.error(e);process.exitCode=1})
`)
