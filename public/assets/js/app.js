'use strict';
const BOOK='#book';
const PHONE='+966556546652';
const EMAIL='info@alareebict.com';
const SOCIAL=[
 {name:'Facebook',url:FACEBOOK_URL,icon:'<path d="M13.82 22v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.03.28-1.73 1.76-1.73h1.88V2.14A25.1 25.1 0 0 0 14.72 2c-2.71 0-4.57 1.66-4.57 4.7v2.62H7.09v3.56h3.06V22z"/>'},
 {name:'X',url:'https://x.com/alareebict',icon:'<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z"/>'},
 {name:'LinkedIn',url:'https://www.linkedin.com/company/alareebict',icon:'<path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.05 18.75H5.07V9.2h2.98ZM6.56 7.9a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.19 10.85h-2.98V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.45V9.2h2.86v1.31h.04c.4-.76 1.37-1.56 2.82-1.56 3.02 0 3.58 1.99 3.58 4.58Z"/>'}
];
const app=document.getElementById('app');
let lang='ar', currentRoute='', interest='', preserveScroll=false;
const LANGUAGE_KEY='alareebict-language';
let hasRendered=false;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=()=>COPY[lang];
const U=()=>UI[lang];
const socialLinks=()=>`<div class="social-block"><h3>${lang==='ar'?'تابعنا على':'Follow us'}</h3><nav class="social-links" aria-label="${lang==='ar'?'حسابات التواصل الاجتماعي':'Social media accounts'}">${SOCIAL.map(s=>s.url?`<a class="social-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${s.name}" aria-label="${esc(U().brand)} ${lang==='ar'?'على':'on'} ${s.name}"><svg viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg></a>`:`<span class="social-link" role="img" aria-label="${s.name}"><svg viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg></span>`).join('')}</nav></div>`;
const href=route=>'#/'+lang+'/'+route;
const servicesData=()=>ASSETS.services.map(a=>({...a,...C().services.find(s=>s.id===a.id)}));
const casesData=()=>ASSETS.cases.map(a=>({...a,...CASECOPY[lang][a.id]}));
const productsData=()=>ASSETS.products.map(a=>({...a,...PRODUCTCOPY[lang][a.id]}));
const icon=paths=>`<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const button=(text,url=BOOK,cls='primary')=>`<a class="btn ${cls}" href="${esc(url)}"${url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${esc(text)}</a>`;
const link=(text,route,cls='')=>`<a class="link ${cls}" href="${href(route)}">${esc(text)}</a>`;
function shell(page){
 const c=C(),u=U();
 document.getElementById('skip-link').textContent=u.skip;
 document.getElementById('site-header').innerHTML=`<div class="wrap nav"><a class="logo" href="${href('')}" aria-label="${esc(u.homeLabel)}"><img src="${ASSETS.logo}" alt="${esc(u.brand)}" width="178" height="60"></a><nav id="navlinks" class="navlinks" aria-label="${esc(u.navigation)}">${Object.entries(c.nav).map(([id,name])=>`<a href="${href(id==='home'?'':id)}" data-nav="${id}"${id===page?' class="active" aria-current="page"':''}>${esc(name)}</a>`).join('')}</nav><div class="nav-actions"><button type="button" id="lang-toggle" class="lang-toggle" data-language="${lang==='ar'?'en':'ar'}" lang="${lang==='ar'?'en':'ar'}" dir="${lang==='ar'?'ltr':'rtl'}" aria-label="${lang==='ar'?'Switch to English':'التبديل إلى العربية'}">${lang==='ar'?'English':'العربية'}</button>${button(u.bookShort)}<button type="button" class="menu" aria-label="${esc(u.menu)}" aria-expanded="false" aria-controls="navlinks"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button></div></div>`;
 document.getElementById('site-footer').innerHTML=`<div class="wrap"><div class="footer-grid"><div><a class="footer-home" href="${href('')}" aria-label="${esc(u.homeLabel)}"><img class="footer-logo" src="${ASSETS.logo}" alt="${esc(u.brand)}" width="160" height="54"></a><p>${esc(u.footerLine)}</p><p>${esc(u.footerDesc)}</p></div><div><h3>${esc(u.explore)}</h3><a href="${href('services')}">${esc(c.nav.services)}</a><a href="${href('services/development')}">${esc(C().services[3].name)}</a><a href="${href('approach')}">${esc(c.nav.approach)}</a><a href="${href('success')}">${esc(c.nav.success)}</a><a href="${href('about')}">${esc(c.nav.about)}</a></div><div><h3>${esc(c.nav.contact)}</h3><a href="tel:${PHONE}" aria-label="${esc(u.call)}"><bdi dir="ltr">${PHONE}</bdi></a><a href="mailto:${EMAIL}"><bdi dir="ltr">${EMAIL}</bdi></a><p>${esc(c.contact.address)}</p>${socialLinks()}<a href="${href('contact')}">${esc(u.contactLink)}</a></div></div><div class="bottom"><span>${esc(u.brand)}</span><span>${esc(u.tagline)}</span></div></div>`;
 const floating=document.getElementById('floating-book');floating.href=BOOK;floating.textContent=u.bookShort;floating.setAttribute('aria-label',c.hero.primary);
}
const sectionHead=(data,extra='')=>`<div class="section-head"><div>${data.eyebrow?`<div class="eyebrow">${esc(data.eyebrow)}</div>`:''}<h2>${data.title}</h2>${data.desc?`<p>${esc(data.desc)}</p>`:''}</div>${extra}</div>`;
const band=(data=C().band)=>`<section class="section"><div class="wrap"><div class="band"><div><h2>${esc(data.title)}</h2><p>${esc(data.desc)}</p></div>${button(data.cta)}</div></div></section>`;
const cards=()=>`<div class="cards">${servicesData().map(s=>`<a class="service" href="${href('services/'+s.id)}"><div class="icon-tile">${icon(s.icon)}</div><span class="service-kind">${s.id==='development'?U().developmentKind:U().consultingKind}</span><h3>${esc(s.displayName)}</h3>${s.subtitle?`<div class="service-subtitle" lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">${esc(s.subtitle)}</div>`:''}<p>${esc(s.short)}</p><span class="link">${esc(U().serviceDetails)}</span></a>`).join('')}</div>`;
const steps=()=>`<div class="process">${C().steps.map((s,i)=>`<div class="step"><b aria-hidden="true">0${i+1}</b><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>`;
const casePillarLabel=c=>servicesData().find(s=>s.id===c.pillar).displayName;
const caseCover=c=>`<div class="case-cover ${c.logos.length>1?'dual-cover':''}"><img class="case-cover-bg" src="${c.scene}" alt="" loading="lazy"><div class="mark-wrap">${c.logos.length>1?c.logos.map((l,i)=>`<img src="${l.src}" alt="${esc(c.logo_alts[i])}" loading="lazy">`).join(''):`<img class="client-mark" src="${c.mark}" alt="${esc(c.logo_alts[0])}" loading="lazy">`}</div><span class="sector-line" aria-hidden="true"></span></div>`;
const cases=()=>`<div class="cases">${casesData().map(c=>`<a class="case" href="${href('success/'+c.id)}">${caseCover(c)}<div class="case-body"><span class="tag">${esc(c.sector)}</span><h3 ${c.latin?'class="latin-brand" dir="ltr"':''}>${esc(c.name)}</h3>${c.subtitle?`<div class="case-subtitle">${esc(c.subtitle)}</div>`:''}<p>${esc(c.desc)}</p><div class="case-meta">${esc(casePillarLabel(c))}</div><span class="link">${esc(U().viewExperience)}</span></div></a>`).join('')}</div>`;
const productBrand=p=>`<div class="product-brand ${p.brand}"><img src="${p.logo}" alt="${esc(p.logoAlt)}" loading="lazy"></div>`;
const productCards=()=>`<div class="portfolio">${productsData().map(p=>`<a class="product-card" href="${href('success/'+p.id)}">${productBrand(p)}<div class="product-body"><span class="portfolio-label">${esc(U().developedBy)}</span><h3 ${p.brand==='smart'||lang==='en'?'class="product-name" dir="ltr"':''}>${esc(p.name)}</h3><span class="tag">${esc(p.sector)}</span><p>${esc(p.desc)}</p><span class="link">${esc(U().discoverPlatform)}</span></div></a>`).join('')}</div>`;
const portfolioSection=()=>`<section class="section light"><div class="wrap">${sectionHead(C().homePlatforms,link(U().developmentService,'services/development'))}${productCards()}</div></section>`;
const title=(name,desc,category='',parent='',subtitle='',cta='')=>`<section class="page-hero"><div class="wrap"><nav class="crumb" aria-label="${esc(U().breadcrumb)}"><a href="${href('')}">${esc(C().nav.home)}</a><span aria-hidden="true">/</span>${parent?`<a href="${href(parent)}">${esc(C().nav[parent])}</a><span aria-hidden="true">/</span>`:''}<span aria-current="page">${esc(name)}</span></nav>${category?`<div class="eyebrow">${esc(category)}</div>`:''}<h1>${esc(name)}</h1>${subtitle?`<div class="hero-subtitle" lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">${esc(subtitle)}</div>`:''}<p>${esc(desc)}</p>${parent==='services'?`<div class="actions">${button(cta||U().serviceHeroCta)}</div>`:''}</div></section>`;
const list=items=>`<div class="list" role="list">${items.map(x=>`<div class="list-item" role="listitem"><span class="tick" aria-hidden="true">✓</span><span>${esc(x)}</span></div>`).join('')}</div>`;
const home=()=>{const c=C(),u=U();return `<section class="hero"><div class="wrap"><div class="hero-inner"><div><div class="eyebrow">${esc(c.hero.eyebrow)}</div><h1>${c.hero.title}</h1><p>${esc(c.hero.desc)}</p><div class="actions">${button(c.hero.primary)}${button(c.hero.secondary,href('services'),'secondary')}</div><div class="hero-foot">${c.hero.proof.map(s=>`<span>${esc(s)}</span>`).join('')}</div></div><div class="hero-art" role="img" aria-label="${esc(u.heroAlt)}"><div class="art-label"><div><span>${esc(u.artLabel)}</span><strong>${esc(c.hero.art)}</strong></div><div class="line-mark" aria-hidden="true"></div></div></div></div></div></section><section class="section light"><div class="wrap">${sectionHead(c.homeServices,link(u.allServices,'services'))}${cards()}</div></section><section class="section"><div class="wrap">${sectionHead(c.homeApproach,link(u.howWeWork,'approach','darklink'))}${steps()}</div></section>${portfolioSection()}<section class="section light" style="padding-top:0"><div class="wrap">${sectionHead(c.homeExperience,link(u.exploreExperience,'success'))}${cases()}</div></section>${band()}`};
const services=()=>`${title(C().servicesPage.title,C().servicesPage.desc,U().servicesCategory)}<section class="section light"><div class="wrap">${cards()}<div class="portfolio-section">${sectionHead(C().homePlatforms)}${productCards()}</div></div></section>${band()}`;
const partnerSection=()=>{const ar=lang==='ar';return `<section class="partnership-section" aria-label="${ar?'شراكتنا التقنية مع BOC Group':'Our technology partnership with BOC Group'}"><h2>${ar?'شراكتنا التقنية مع BOC Group':'Our technology partnership with BOC Group'}</h2><p>${ar?'امتدادًا لخبرة الأريب الدولية لتقنية المعلومات في القيادة التقنية والاستشارات وحوكمة التحول، تأتي شراكتها مع BOC Group لتعزيز منظومة خدماتها الاستشارية، بصفتها شريكًا للبنية المؤسسية (EA Partner). وتجمع هذه الشراكة بين الخبرة الاستشارية وحلول النمذجة المؤسسية ADONIS وADOIT وADOGRC، وفق احتياجات التحول.':'Building on AlareebICT’s expertise in technology leadership, consulting and transformation governance, its partnership with BOC Group strengthens its advisory services as an Enterprise Architecture Partner (EA Partner). This partnership brings together advisory expertise and enterprise modeling solutions ADONIS, ADOIT and ADOGRC, aligned with transformation needs.'}</p><div class="partner-grid"><div class="partner-card"><div class="partner-head"><span class="linkedin-mark" aria-hidden="true">in</span><div><strong dir="ltr">BOC Group</strong><span class="partner-label">${ar?'معاينة إعلان الشراكة على LinkedIn':'LinkedIn announcement preview'}</span></div></div><div class="partner-post"><span class="partner-post-kicker">${ar?'إعلان الشراكة':'PARTNERSHIP ANNOUNCEMENT'}</span><h3>${ar?'ترحّب BOC Group بالأريب الدولية لتقنية المعلومات شريكًا جديدًا في السعودية':'BOC Group Welcomes Alareeb ICT as its New Saudi Arabian Partner'}</h3><div class="partner-post-rule"></div><span class="partner-post-brands" lang="en" dir="ltr">BOC Group <b>×</b> AlareebICT</span></div><p>${ar?'أعلنت BOC Group عن التعاون مع الأريب لدعم التحول التقني لعملاء السعودية ودول الخليج.':'BOC Group announced a partnership with AlareebICT to support technology transformation for clients in Saudi Arabia and the GCC.'}</p><a class="link" href="https://www.linkedin.com/posts/boc-products-and-services-ag_boc-group-welcomes-alareeb-ict-as-its-new-activity-7064208428906221569-H7TG" target="_blank" rel="noopener noreferrer">${ar?'عرض المنشور الأصلي على LinkedIn':'View the original LinkedIn post'} <span aria-hidden="true">↗</span></a></div><div class="partner-card partner-directory"><div class="partner-head"><span class="ea-mark" aria-hidden="true">EA</span><div><strong dir="ltr">BOC Group</strong><span class="partner-label">${ar?'دليل الشركاء الرسمي':'Official partner directory'}</span></div></div><div class="directory-listing partnership-logo-panel"><div class="partnership-logo-lockup" dir="ltr"><div class="partnership-logo-cell"><img src="${ASSETS.logo}" alt="AlareebICT" width="660" height="221"></div><span class="partnership-logo-cross" aria-hidden="true">×</span><div class="partnership-logo-cell"><img src="./assets/images/boc-group-logo.png" alt="BOC Group" width="343" height="82"></div></div><div class="directory-label">${ar?'شريك البنية المؤسسية':'EA Partner'}</div><span class="partnership-logo-caption">${ar?'شريك البنية المؤسسية في السعودية':'Enterprise Architecture Partner in Saudi Arabia'}</span></div><p>${ar?'تحقق من تصنيف الأريب ضمن قائمة الشركاء المعتمدين في الموقع الرسمي.':'Verify AlareebICT’s listed partnership classification on the official website.'}</p><a class="link" href="https://www.boc-group.com/en/partners/" target="_blank" rel="noopener noreferrer">${ar?'عرض دليل شركاء BOC Group':'View the BOC Group partner directory'} <span aria-hidden="true">↗</span></a></div></div></section>`};
const service=s=>{const c=C().serviceCommon,u=U();return `${title(s.name,s.intro,u.serviceCategories[s.id],'services',s.subtitle,s.heroCta)}<section class="section light"><div class="wrap detail"><article><h2>${esc(c.scope)}</h2><p>${esc(s.scopeIntro||c.scopeIntro)}</p>${list(s.scope)}<h2>${esc(c.outputs)}</h2>${list(s.out)}<h2>${esc(c.start)}</h2><p>${esc(s.startText||c.startText)}</p>${s.id==='governance'?partnerSection():''}${s.id==='development'?`<div class="portfolio-section"><h2>${esc(u.platformsHeading)}</h2>${productCards()}</div>`:''}</article><aside class="sidebar"><h3>${esc(s.sidebarTitle||c.sidebarTitle)}</h3><p>${esc(s.sidebarDesc||c.sidebarDesc)}</p>${button(u.serviceCtas[s.id],BOOK,'primary full')}<nav class="side-nav" aria-label="${esc(u.otherServices)}">${servicesData().filter(x=>x.id!==s.id).map(x=>`<a href="${href('services/'+x.id)}">${esc(x.displayName)}</a>`).join('')}</nav><p class="mini">${esc(s.id==='development'?u.developmentNote:u.advisoryNote)}</p></aside></div></section>${band(s.band||C().band)}`};
const approach=()=>{const c=C().approachPage;return `${title(c.title,c.desc,C().nav.approach)}<section class="section"><div class="wrap">${steps()}</div></section><section class="section light"><div class="wrap">${sectionHead({title:c.valueTitle,desc:c.valueDesc})}<div class="two">${c.values.map(v=>`<div class="value"><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></div>`).join('')}</div></div></section>${band()}`};
const success=()=>{const u=U();return `${title(u.experienceTitle,u.experienceDesc,C().nav.success)}<section class="section light"><div class="wrap">${sectionHead({eyebrow:u.developedBy,title:u.platformsHeading})}${productCards()}<div class="portfolio-section">${sectionHead({eyebrow:C().homeExperience.eyebrow,title:u.projectsHeading})}${cases()}</div></div></section>${band()}`};
const casepage=c=>{const u=U();return `${title(c.subtitle?c.name+' | '+c.subtitle:c.name,c.desc,c.sector,'success')}<section class="section light"><div class="wrap detail"><article><h2>${esc(u.experienceOverview)}</h2><p>${esc(c.summary)}</p><h2>${esc(u.projectScope)}</h2>${list(c.outputs)}<h2>${esc(u.relatedService)}</h2><p class="case-linked-service">${esc(casePillarLabel(c))}</p><p>${esc(u.caseRelevance[c.pillar])}</p><div class="actions" style="margin-top:20px">${button(u.exploreService,href('services/'+c.pillar),'lightbtn')}</div></article><aside class="sidebar"><div class="case-detail-cover">${caseCover(c)}</div><div class="case-side-card"><strong>${esc(u.sector)}</strong><span>${esc(c.sector)}</span></div><div class="case-side-card"><strong>${esc(u.expertise)}</strong><span>${esc(casePillarLabel(c))}</span></div><h3 style="margin-top:22px">${esc(u.similarChallenge)}</h3><p>${esc(u.similarDesc)}</p>${button(u.discussChallenge,BOOK,'primary full')}</aside></div></section>${band()}`};
const productPage=p=>{const u=U();return `${title(p.name,p.desc,p.sector,'success')}<section class="section light"><div class="wrap detail"><article><h2>${esc(u.aboutSolution)}</h2><p>${esc(p.value)}</p><h2>${esc(u.solutionValue)}</h2>${list(p.features)}<div class="product-detail-links">${button(p.label,p.url,'primary')}${button(u.developmentService,href('services/development'),'lightbtn')}</div></article><aside class="sidebar"><div class="product-detail-brand">${productBrand(p)}</div><h3>${esc(u.developedBy)}</h3><p>${esc(u.productSidebar)}</p>${button(u.discussProject,BOOK,'primary full')}</aside></div></section>${band(u.developmentBand)}`};
const about=()=>{const c=C().about,u=U();return `${title(c.title,c.desc,C().nav.about)}<section class="section light"><div class="wrap about-grid"><article><div class="eyebrow">${esc(u.whoWeAre)}</div><h2>${c.heading}</h2><p style="margin-top:20px">${esc(c.p1)}</p><p style="margin-top:18px">${esc(c.p2)}</p><div class="actions" style="margin-top:25px">${button(C().hero.secondary,href('services'))}${button(u.exploreExperience,href('success'),'lightbtn')}</div></article><div class="arch" role="img" aria-label="${esc(u.archAlt)}"></div></div></section>${band()}`};
const contact=()=>{const c=C().contact;return `${title(c.title,c.desc,C().nav.contact)}<section class="section light"><div class="wrap contact-grid"><div class="contact-box"><h2>${esc(c.question)}</h2><p>${esc(c.help)}</p><label class="form-label" for="interest">${esc(c.label)}</label><div class="select-wrap"><select id="interest" aria-controls="recommendation"><option value="">${esc(c.placeholder)}</option>${servicesData().map(s=>`<option value="${s.id}"${interest===s.id?' selected':''}>${esc(s.displayName)}</option>`).join('')}<option value="other"${interest==='other'?' selected':''}>${esc(c.other)}</option></select></div><div id="recommendation" class="result${interest?'':' hide'}" role="status" aria-live="polite"></div><div class="actions" style="margin-top:22px">${button(c.button)}</div><p class="mini">${esc(c.note)}</p></div><div class="contact-box"><h2>${esc(c.channels)}</h2><a class="contact-option" href="tel:${PHONE}"><strong>${esc(c.phone)}</strong><span dir="ltr">${PHONE}</span></a><a class="contact-option" href="mailto:${EMAIL}"><strong>${esc(c.email)}</strong><bdi dir="ltr">${EMAIL}</bdi></a><div class="contact-option"><strong>${esc(c.location)}</strong><span>${esc(c.address)}</span></div>${socialLinks()}</div></div></section>`};
const notFound=()=>`<section class="section not-found"><div class="wrap"><div class="eyebrow">404</div><h1>${esc(U().notFoundTitle)}</h1><p>${esc(U().notFoundDesc)}</p><div class="actions">${button(C().nav.home,href(''))}</div></div></section>`;
function recommendation(){const el=document.getElementById('recommendation');if(!el)return;const s=servicesData().find(x=>x.id===interest);el.classList.toggle('hide',!interest);el.innerHTML=!interest?'':s?`<strong>${esc(s.displayName)}</strong><p>${esc(s.short)}</p>${link(U().serviceDetails,'services/'+s.id)}`:esc(U().recommendationOther)}
function getStoredLanguage(){try{return localStorage.getItem(LANGUAGE_KEY)||localStorage.getItem('alareeb-v6-language')}catch(e){return null}}
function storeLanguage(){try{localStorage.setItem(LANGUAGE_KEY,lang)}catch(e){/* file and restricted preview contexts remain usable */}}
function routeInfo(){const parts=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);const explicit=parts[0]==='ar'||parts[0]==='en';const language=explicit?parts.shift():getStoredLanguage()==='en'?'en':'ar';return {language,route:parts.join('/')}}
function render(){
 const previousY=window.scrollY, info=routeInfo();lang=info.language;currentRoute=info.route;
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';storeLanguage();
 const parts=currentRoute.split('/'),page=parts[0]||'home',id=parts[1];let body,label,active=page;
 if(currentRoute===''||currentRoute==='home'){body=home();label=C().nav.home;active='home'}
 else if(page==='services'&&parts.length<=2){const s=servicesData().find(x=>x.id===id);body=id?(s?service(s):notFound()):services();label=s?s.name:id?U().notFoundTitle:C().nav.services}
 else if(page==='success'&&parts.length<=2){const p=productsData().find(x=>x.id===id),c=casesData().find(x=>x.id===id);body=id?(p?productPage(p):c?casepage(c):notFound()):success();label=p?p.name:c?c.name:id?U().notFoundTitle:C().nav.success}
 else if(currentRoute==='approach'){body=approach();label=C().nav.approach}
 else if(currentRoute==='about'){body=about();label=C().nav.about}
 else if(page==='booking'){body=booking(id);label=bookedTitle()}
 else if(currentRoute==='contact'){body=contact();label=C().nav.contact}
 else{body=notFound();label=U().notFoundTitle;active=''}
 shell(active);app.innerHTML=body;recommendation();wireBookings();
 document.title=label.includes(U().brand)?label:label+' | '+U().brand;
 document.querySelector('meta[name=description]').content=page==='services'&&id?(servicesData().find(s=>s.id===id)?.intro||C().hero.desc):C().hero.desc;
 document.getElementById('language-status').textContent=U().languageStatus;
 if(preserveScroll){window.scrollTo({top:previousY,behavior:'instant'});document.getElementById('lang-toggle').focus({preventScroll:true})}
 else{window.scrollTo({top:0,behavior:'instant'});if(hasRendered)app.focus({preventScroll:true})}
 preserveScroll=false;hasRendered=true;
}
function closeMenu(focusButton=false){const n=document.getElementById('navlinks'),b=document.querySelector('.menu');if(n)n.classList.remove('open');if(b){b.setAttribute('aria-expanded','false');b.setAttribute('aria-label',U().menu);b.querySelector('svg path')?.setAttribute('d','M4 6h16M4 12h16M4 18h16');if(focusButton)b.focus()}}
document.addEventListener('click',e=>{
 const skip=e.target.closest('#skip-link');if(skip){e.preventDefault();app.focus({preventScroll:true});app.scrollIntoView({block:'start',behavior:'instant'});return}
 const toggle=e.target.closest('[data-language]');if(toggle){preserveScroll=true;const next=toggle.dataset.language;location.hash='#/'+next+'/'+currentRoute;return}
 const menu=e.target.closest('.menu');if(menu){const isOpen=document.getElementById('navlinks').classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));menu.querySelector('svg path')?.setAttribute('d',isOpen?'M5 5L19 19M19 5L5 19':'M4 6h16M4 12h16M4 18h16');menu.setAttribute('aria-label',isOpen?U().closeMenu:U().menu);return}
 if(!e.target.closest('.header'))closeMenu();
 const anchor=e.target.closest('a[href^="#/"]');if(anchor&&anchor.getAttribute('href')===location.hash)closeMenu();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(document.getElementById('dial-list')?.open){e.preventDefault();closeDial112();return}closeMenu(true)}
 if(e.key==='Enter'&&e.target.id==='dial-query'){e.preventDefault();const results=dialResults11(e.target.value);if(results.length===1)dialAction11({dataset:{dial:results[0][0]}})}
});
document.addEventListener('cancel',e=>{if(e.target.id==='dial-list'){e.preventDefault();closeDial112()}},true);
document.addEventListener('change',e=>{if(e.target.id==='interest'){interest=e.target.value;recommendation()}});
window.addEventListener('hashchange',render);
const preview11=SITE_CONFIG.preview;
let limit11=Infinity,status11='idle',generation=0,busy=false,failure='',requestKey='';
function nextFree(start,end=limit11){
 for(let d=start;d<Math.min(end,limit11);d++)if(free(d))return d;
 return start
}
function failureText12(){return failure==='invalid'?tr('تحقق من بيانات التواصل والموعد.','Check your contact details and appointment time.'):tr('تعذّر التحقق من الاستلام. راجع بريدك أو أعد المحاولة بنفس البيانات.','We could not verify receipt. Check your inbox or retry with the same details.')}
function waiting(){
 const problem=status11==='error';
 return '<section class="bk"><div class="bkhead"><div class="wrap"><h1>'+bookedTitle()+'</h1></div></div><div role="status" class="wrap bkload">'+(problem?tr('تعذّر تحميل المواعيد. حاول مرة أخرى أو اتصل بنا.','Unable to load appointments. Try again or call us.')+'<br><button class="btn primary" id="retry11">'+tr('إعادة المحاولة','Try again')+'</button> <a dir="ltr" href="tel:'+PHONE+'">'+PHONE+'</a>':tr('جارٍ تحميل المواعيد…','Loading availability…'))+'</div></section>'
}
document.addEventListener('click',e=>{if(e.target.id==='retry11')loadSlots()});
async function call11(path,body){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),20000);
 try{
  const r=await fetch(SITE_CONFIG.api+path,{method:body?'POST':'GET',body:body&&JSON.stringify(body),credentials:'omit',redirect:'error',cache:'no-store',signal:ctrl.signal,headers:{'X-Booking-Client':'11','Content-Type':'application/json'}});
  const j=await r.json();if(!r.ok&&!['conflict','invalid'].includes(j.error))throw Error();return j
 }finally{clearTimeout(timer)}
}
async function loadSlots(){
 const token=++generation;status11='loading';
 try{
  const v=await call11('/slots');if(token!==generation)return;
  if(!Array.isArray(v.held)||!Number.isInteger(v.limit))throw Error();
  held=v.held;limit11=v.limit;day=nextFree(today()+1);month=first(day);status11='ready'
 }catch{if(token!==generation)return;status11='error'}
 redraw()
}
async function sendRequest(form,phone){
 const token=generation;
 requestKey=requestKey||crypto.randomUUID();busy=true;
 const payload={...Object.fromEntries(new FormData(form)),phone,service:chosen,lang,day,hour,key:requestKey};
 delete payload.prefix;
 form.querySelectorAll('button,input,textarea').forEach(x=>x.disabled=true);
 try{
  const r=await call11('/request',payload);if(token!==generation)return;
  if(r.error==='conflict'){phase=hour=0;requestKey='';errorMsg=true;busy=false;await loadSlots();return}
  if(r.error==='invalid'){failure='invalid';requestKey=''}
  else if(r.state==='pending'){phase=2;draft={};requestKey=''}
  else throw Error()
 }catch{if(token!==generation)return;failure='network'}
 if(token===generation){busy=false;redraw(true)}
}

const countries11=[["US","+1","الولايات المتحدة","United States"],["CA","+1","كندا","Canada"],["AG","+1","أنتيغوا وبربودا","Antigua & Barbuda"],["AI","+1","أنغويلا","Anguilla"],["AS","+1","ساموا الأمريكية","American Samoa"],["BB","+1","بربادوس","Barbados"],["BM","+1","برمودا","Bermuda"],["BS","+1","جزر البهاما","Bahamas"],["DM","+1","دومينيكا","Dominica"],["DO","+1","جمهورية الدومينيكان","Dominican Republic"],["GD","+1","غرينادا","Grenada"],["GU","+1","غوام","Guam"],["JM","+1","جامايكا","Jamaica"],["KN","+1","سانت كيتس ونيفيس","St. Kitts & Nevis"],["KY","+1","جزر كايمان","Cayman Islands"],["LC","+1","سانت لوسيا","St. Lucia"],["MP","+1","جزر ماريانا الشمالية","Northern Mariana Islands"],["MS","+1","مونتسرات","Montserrat"],["PR","+1","بورتوريكو","Puerto Rico"],["SX","+1","سانت مارتن","Sint Maarten"],["TC","+1","جزر توركس وكايكوس","Turks & Caicos Islands"],["TT","+1","ترينيداد وتوباغو","Trinidad & Tobago"],["VC","+1","سانت فنسنت وجزر غرينادين","St. Vincent & Grenadines"],["VG","+1","جزر فيرجن البريطانية","British Virgin Islands"],["VI","+1","جزر فيرجن الأمريكية","U.S. Virgin Islands"],["RU","+7","روسيا","Russia"],["KZ","+7","كازاخستان","Kazakhstan"],["EG","+20","مصر","Egypt"],["ZA","+27","جنوب أفريقيا","South Africa"],["GR","+30","اليونان","Greece"],["NL","+31","هولندا","Netherlands"],["BE","+32","بلجيكا","Belgium"],["FR","+33","فرنسا","France"],["ES","+34","إسبانيا","Spain"],["HU","+36","هنغاريا","Hungary"],["IT","+39","إيطاليا","Italy"],["VA","+39","الفاتيكان","Vatican City"],["RO","+40","رومانيا","Romania"],["CH","+41","سويسرا","Switzerland"],["AT","+43","النمسا","Austria"],["GB","+44","المملكة المتحدة","United Kingdom"],["GG","+44","غيرنزي","Guernsey"],["IM","+44","جزيرة مان","Isle of Man"],["JE","+44","جيرسي","Jersey"],["DK","+45","الدانمرك","Denmark"],["SE","+46","السويد","Sweden"],["NO","+47","النرويج","Norway"],["SJ","+47","سفالبارد وجان ماين","Svalbard & Jan Mayen"],["PL","+48","بولندا","Poland"],["DE","+49","ألمانيا","Germany"],["PE","+51","بيرو","Peru"],["MX","+52","المكسيك","Mexico"],["CU","+53","كوبا","Cuba"],["AR","+54","الأرجنتين","Argentina"],["BR","+55","البرازيل","Brazil"],["CL","+56","تشيلي","Chile"],["CO","+57","كولومبيا","Colombia"],["VE","+58","فنزويلا","Venezuela"],["MY","+60","ماليزيا","Malaysia"],["AU","+61","أستراليا","Australia"],["CX","+61","جزيرة كريسماس","Christmas Island"],["CC","+61","جزر كوكوس (كيلينغ)","Cocos (Keeling) Islands"],["ID","+62","إندونيسيا","Indonesia"],["PH","+63","الفلبين","Philippines"],["NZ","+64","نيوزيلندا","New Zealand"],["PN","+64","جزر بيتكيرن","Pitcairn Islands"],["SG","+65","سنغافورة","Singapore"],["TH","+66","تايلاند","Thailand"],["JP","+81","اليابان","Japan"],["KR","+82","كوريا الجنوبية","South Korea"],["VN","+84","فيتنام","Vietnam"],["CN","+86","الصين","China"],["TR","+90","تركيا","Türkiye"],["IN","+91","الهند","India"],["PK","+92","باكستان","Pakistan"],["AF","+93","أفغانستان","Afghanistan"],["LK","+94","سريلانكا","Sri Lanka"],["MM","+95","ميانمار (بورما)","Myanmar (Burma)"],["IR","+98","إيران","Iran"],["SS","+211","جنوب السودان","South Sudan"],["MA","+212","المغرب","Morocco"],["EH","+212","الصحراء الغربية","Western Sahara"],["DZ","+213","الجزائر","Algeria"],["TN","+216","تونس","Tunisia"],["LY","+218","ليبيا","Libya"],["GM","+220","غامبيا","Gambia"],["SN","+221","السنغال","Senegal"],["MR","+222","موريتانيا","Mauritania"],["ML","+223","مالي","Mali"],["GN","+224","غينيا","Guinea"],["CI","+225","ساحل العاج","Côte d’Ivoire"],["BF","+226","بوركينا فاسو","Burkina Faso"],["NE","+227","النيجر","Niger"],["TG","+228","توغو","Togo"],["BJ","+229","بنين","Benin"],["MU","+230","موريشيوس","Mauritius"],["LR","+231","ليبيريا","Liberia"],["SL","+232","سيراليون","Sierra Leone"],["GH","+233","غانا","Ghana"],["NG","+234","نيجيريا","Nigeria"],["TD","+235","تشاد","Chad"],["CF","+236","جمهورية أفريقيا الوسطى","Central African Republic"],["CM","+237","الكاميرون","Cameroon"],["CV","+238","الرأس الأخضر","Cape Verde"],["ST","+239","ساو تومي وبرينسيبي","São Tomé & Príncipe"],["GQ","+240","غينيا الاستوائية","Equatorial Guinea"],["GA","+241","الغابون","Gabon"],["CG","+242","الكونغو - برازافيل","Congo - Brazzaville"],["CD","+243","الكونغو - كينشاسا","Congo - Kinshasa"],["AO","+244","أنغولا","Angola"],["GW","+245","غينيا بيساو","Guinea-Bissau"],["IO","+246","الإقليم البريطاني في المحيط الهندي","British Indian Ocean Territory"],["AC","+247","جزيرة أسينشيون","Ascension Island"],["SC","+248","سيشل","Seychelles"],["SD","+249","السودان","Sudan"],["RW","+250","رواندا","Rwanda"],["ET","+251","إثيوبيا","Ethiopia"],["SO","+252","الصومال","Somalia"],["DJ","+253","جيبوتي","Djibouti"],["KE","+254","كينيا","Kenya"],["TZ","+255","تنزانيا","Tanzania"],["UG","+256","أوغندا","Uganda"],["BI","+257","بوروندي","Burundi"],["MZ","+258","موزمبيق","Mozambique"],["ZM","+260","زامبيا","Zambia"],["MG","+261","مدغشقر","Madagascar"],["RE","+262","روينيون","Réunion"],["YT","+262","مايوت","Mayotte"],["ZW","+263","زيمبابوي","Zimbabwe"],["NA","+264","ناميبيا","Namibia"],["MW","+265","ملاوي","Malawi"],["LS","+266","ليسوتو","Lesotho"],["BW","+267","بوتسوانا","Botswana"],["SZ","+268","إسواتيني","Eswatini"],["KM","+269","جزر القمر","Comoros"],["SH","+290","سانت هيلينا","St. Helena"],["TA","+290","تريستان دا كونا","Tristan da Cunha"],["ER","+291","إريتريا","Eritrea"],["AW","+297","أروبا","Aruba"],["FO","+298","جزر فارو","Faroe Islands"],["GL","+299","غرينلاند","Greenland"],["GI","+350","جبل طارق","Gibraltar"],["PT","+351","البرتغال","Portugal"],["LU","+352","لوكسمبورغ","Luxembourg"],["IE","+353","أيرلندا","Ireland"],["IS","+354","آيسلندا","Iceland"],["AL","+355","ألبانيا","Albania"],["MT","+356","مالطا","Malta"],["CY","+357","قبرص","Cyprus"],["FI","+358","فنلندا","Finland"],["AX","+358","جزر آلاند","Åland Islands"],["BG","+359","بلغاريا","Bulgaria"],["LT","+370","ليتوانيا","Lithuania"],["LV","+371","لاتفيا","Latvia"],["EE","+372","إستونيا","Estonia"],["MD","+373","مولدوفا","Moldova"],["AM","+374","أرمينيا","Armenia"],["BY","+375","بيلاروس","Belarus"],["AD","+376","أندورا","Andorra"],["MC","+377","موناكو","Monaco"],["SM","+378","سان مارينو","San Marino"],["UA","+380","أوكرانيا","Ukraine"],["RS","+381","صربيا","Serbia"],["ME","+382","الجبل الأسود","Montenegro"],["XK","+383","كوسوفو","Kosovo"],["HR","+385","كرواتيا","Croatia"],["SI","+386","سلوفينيا","Slovenia"],["BA","+387","البوسنة والهرسك","Bosnia & Herzegovina"],["MK","+389","مقدونيا الشمالية","North Macedonia"],["CZ","+420","التشيك","Czechia"],["SK","+421","سلوفاكيا","Slovakia"],["LI","+423","ليختنشتاين","Liechtenstein"],["FK","+500","جزر فوكلاند","Falkland Islands"],["GS","+500","جورجيا الجنوبية وجزر ساندويتش الجنوبية","South Georgia & South Sandwich Islands"],["BZ","+501","بليز","Belize"],["GT","+502","غواتيمالا","Guatemala"],["SV","+503","السلفادور","El Salvador"],["HN","+504","هندوراس","Honduras"],["NI","+505","نيكاراغوا","Nicaragua"],["CR","+506","كوستاريكا","Costa Rica"],["PA","+507","بنما","Panama"],["PM","+508","سان بيير ومكويلون","St. Pierre & Miquelon"],["HT","+509","هايتي","Haiti"],["GP","+590","غوادلوب","Guadeloupe"],["BL","+590","سان بارتليمي","St. Barthélemy"],["MF","+590","سان مارتن","St. Martin"],["BO","+591","بوليفيا","Bolivia"],["GY","+592","غيانا","Guyana"],["EC","+593","الإكوادور","Ecuador"],["GF","+594","غويانا الفرنسية","French Guiana"],["PY","+595","باراغواي","Paraguay"],["MQ","+596","جزر المارتينيك","Martinique"],["SR","+597","سورينام","Suriname"],["UY","+598","أورغواي","Uruguay"],["CW","+599","كوراساو","Curaçao"],["BQ","+599","هولندا الكاريبية","Caribbean Netherlands"],["TL","+670","تيمور - ليشتي","Timor-Leste"],["NF","+672","جزيرة نورفولك","Norfolk Island"],["BN","+673","بروناي","Brunei"],["NR","+674","ناورو","Nauru"],["PG","+675","بابوا غينيا الجديدة","Papua New Guinea"],["TO","+676","تونغا","Tonga"],["SB","+677","جزر سليمان","Solomon Islands"],["VU","+678","فانواتو","Vanuatu"],["FJ","+679","فيجي","Fiji"],["PW","+680","بالاو","Palau"],["WF","+681","جزر والس وفوتونا","Wallis & Futuna"],["CK","+682","جزر كوك","Cook Islands"],["NU","+683","نيوي","Niue"],["WS","+685","ساموا","Samoa"],["KI","+686","كيريباتي","Kiribati"],["NC","+687","كاليدونيا الجديدة","New Caledonia"],["TV","+688","توفالو","Tuvalu"],["PF","+689","بولينيزيا الفرنسية","French Polynesia"],["TK","+690","توكيلاو","Tokelau"],["FM","+691","ميكرونيزيا","Micronesia"],["MH","+692","جزر مارشال","Marshall Islands"],["KP","+850","كوريا الشمالية","North Korea"],["HK","+852","هونغ كونغ الصينية (منطقة إدارية خاصة)","Hong Kong SAR China"],["MO","+853","منطقة ماكاو الإدارية الخاصة","Macao SAR China"],["KH","+855","كمبوديا","Cambodia"],["LA","+856","لاوس","Laos"],["BD","+880","بنغلاديش","Bangladesh"],["TW","+886","تايوان","Taiwan"],["MV","+960","جزر المالديف","Maldives"],["LB","+961","لبنان","Lebanon"],["JO","+962","الأردن","Jordan"],["SY","+963","سوريا","Syria"],["IQ","+964","العراق","Iraq"],["KW","+965","الكويت","Kuwait"],["SA","+966","المملكة العربية السعودية","Saudi Arabia"],["YE","+967","اليمن","Yemen"],["OM","+968","عُمان","Oman"],["PS","+970","الأراضي الفلسطينية","Palestinian Territories"],["AE","+971","الإمارات العربية المتحدة","United Arab Emirates"],["IL","+972","إسرائيل","Israel"],["BH","+973","البحرين","Bahrain"],["QA","+974","قطر","Qatar"],["BT","+975","بوتان","Bhutan"],["MN","+976","منغوليا","Mongolia"],["NP","+977","نيبال","Nepal"],["TJ","+992","طاجيكستان","Tajikistan"],["TM","+993","تركمانستان","Turkmenistan"],["AZ","+994","أذربيجان","Azerbaijan"],["GE","+995","جورجيا","Georgia"],["KG","+996","قيرغيزستان","Kyrgyzstan"],["UZ","+998","أوزبكستان","Uzbekistan"]];
const country11=()=>countries11.find(x=>x[0]===draft.region)||countries11.find(x=>x[0]==='SA');
const countryName11=c=>c[lang==='ar'?2:3];
const dialFold11=s=>digits(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/ة/g,'ه');
function dialResults11(query=''){
 const term=dialFold11(query).replace(/^00(?=\d)/,'+');
 return countries11.filter(c=>c.some(v=>dialFold11(v).includes(term))).sort((a,b)=>(a[0]==='SA'?-1:b[0]==='SA'?1:countryName11(a).localeCompare(countryName11(b),lang)))
}
function dialRows11(q){
 return dialResults11(q).map(c=>`<button type="button" data-dial="${c[0]}" aria-pressed="${c[0]===country11()[0]}"><span>${esc(countryName11(c))}</span><bdi dir="ltr">${c[1]}</bdi></button>`).join('')||'<p>'+tr('لا توجد نتائج','No matches')+'</p>'
}
function dialControl11(){
 const c=country11();
 return `<input type="hidden" name="prefix" value="${c[1]}"><button type="button" id="dial-open" aria-haspopup="dialog" aria-controls="dial-list" aria-expanded="false" title="${esc(countryName11(c))}" aria-label="${tr('مفتاح الدولة','Country code')} ${esc(countryName11(c))} ${c[1]}"><span>${esc(countryName11(c))}</span> <bdi dir="ltr">${c[1]}</bdi> ▾</button>`
}
function dialDialog11(){
 return `<dialog id="dial-list" aria-labelledby="dial-title"><div class="dial-top"><strong id="dial-title">${tr('اختر الدولة','Choose country')}</strong><button type="button" id="dial-close" aria-label="${tr('إغلاق','Close')}">×</button></div><input type="text" inputmode="search" id="dial-query" autocomplete="off" aria-label="${tr('البحث عن الدولة أو المفتاح','Search by name or code')}" placeholder="${tr('ابحث باسم الدولة أو المفتاح','Search by country or code')}"><div id="dial-items" role="group" aria-label="${tr('الدول ومفاتيح الاتصال','Countries and calling codes')}"></div></dialog>`
}
function closeDial112(focus=true){
 const dialog=document.getElementById('dial-list');
 if(dialog?.open)dialog.close();
 const opener=document.getElementById('dial-open');
 if(opener){opener.setAttribute('aria-expanded','false');if(focus)opener.focus({preventScroll:true})}
}
function dialAction11(b){
 const dialog=document.getElementById('dial-list');
 if(b.id==='dial-open'){
  const query=document.getElementById('dial-query');query.value='';
  document.getElementById('dial-items').innerHTML=dialRows11('');
  dialog.showModal();b.setAttribute('aria-expanded','true');query.focus();return true
 }
 if(b.id==='dial-close'){closeDial112();return true}
 if(b.dataset.dial){
  if(!countries11.some(c=>c[0]===b.dataset.dial))return true;
  draft.region=b.dataset.dial;draft.prefix=country11()[1];delete errors112.phone;
  closeDial112(false);redraw();document.getElementById('mobile').focus({preventScroll:true});return true
 }
 return false
}

const tr=(a,b)=>lang==='ar'?a:b, hours=[11,12,13,14,15], DAY=86400000;
let errors112={}, held=[], draft={}, phase=0, chosen='', hour=0, day=0, month=0, errorMsg=false;
const today=()=>Math.floor((Date.now()+10800000)/DAY);
const available=(d,h,now=Date.now())=>d<limit11&&hours.includes(h)&&new Date(d*DAY).getUTCDay()<5&&d*DAY+(h-3)*3600000>=now+DAY&&!held.some(x=>x.d===d&&Math.abs(x.h-h)<2);
const free=d=>hours.some(h=>available(d,h));
const first=d=>{let dt=new Date(d*DAY);return Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth(),1)/DAY};
const shift=(m,n)=>{let dt=new Date(m*DAY);return Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth()+n,1)/DAY};
const months112={ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const weekdays112={ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
const fmt=(d,opts)=>{const dt=new Date(d*DAY);const m=months112[lang][dt.getUTCMonth()],y=dt.getUTCFullYear(),n=dt.getUTCDate(),w=weekdays112[lang][dt.getUTCDay()];return opts.weekday?(lang==='ar'?`${w}، ${n} ${m} ${y}`:`${w}, ${n} ${m} ${y}`):m+' '+y};
const longDay=d=>fmt(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const clock=h=>(h%12||12)+':00 '+(h<12?tr('ص','am'):tr('م','pm'));
const bookedTitle=()=>tr('احجز جلسة استكشافية استشارية','Book an Advisory Discovery Session');
function fresh(id){
 phase=hour=0;failure='';draft={};errors112={};errorMsg=false;chosen=id||'';
 day=nextFree(today()+1);month=first(day)
}
function wireBookings(){
 const [page,id]=currentRoute.split('/');
 const source=page==='services'?servicesData().find(s=>s.id===id)?.id:page==='success'?(productsData().some(p=>p.id===id)?'development':casesData().find(c=>c.id===id)?.pillar):page==='contact'?interest:'';
 if(page!=='booking'){generation++;status11='idle';draft={};month=0;busy=false;requestKey=''}
 document.querySelectorAll('a[href="#book"],#floating-book,a[data-book]').forEach(a=>{
 a.dataset.book='1';a.removeAttribute('target');a.href=href('booking'+(source?'/'+source:''));
 if(page==='booking')a.style.setProperty('display','none','important');else a.style.removeProperty('display')
 })
}
function digits(raw){
 return String(raw).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)%16)).replace(/[\s()-]/g,'')
}
function normalizePhone(raw,prefix='+966'){
 let p=digits(prefix),n=digits(raw);
 if(!p.startsWith('+'))p='+'+p;
 if(p==='+966'){
 n=n.replace(/^(?:\+966|00966|966)/,'').replace(/^0/,'');
 return /^5[0-9]{8}$/.test(n)?p+n:''
 }
 if(!/^\+[1-9]\d{0,2}$/.test(p))return '';
 if(n.startsWith('00'))n='+'+n.slice(2);
 if(n.startsWith(p))n=n.slice(p.length);
 if(['+971','+20','+44','+33','+49','+962','+961','+964','+249','+212','+213','+90','+92','+91','+61','+64','+27'].includes(p))n=n.replace(/^0/,'');
 return /^\d{4,14}$/.test(n)&&p.length+n.length<=16?p+n:''
}
function booking(id){
 if(!month||!preserveScroll){generation++;busy=false;requestKey="";fresh(id);if(!preview11)loadSlots()}
 if(!preview11&&status11!=='ready')return waiting();
 if(![...servicesData().map(x=>x.id),'other'].includes(chosen))chosen='';
 const services=[...servicesData(),{id:'other',displayName:C().contact.other}];
 const serviceName=services.find(s=>s.id===chosen)?.displayName;
 const note=tr('الموعد مبدئي ويخضع لتوافر الفريق. سيصلك رابط اجتماع Microsoft Teams عبر البريد الإلكتروني فور تأكيد الحجز.','Your requested time is subject to team availability. You’ll receive a Microsoft Teams link by email as soon as we confirm your booking.');
 const btn=(a,b,action)=>'<button type="button" class="bkalt" data-act="'+action+'">'+tr(a,b)+'</button>';
 const summary='<div><strong>'+esc(serviceName||tr('اختر الخدمة','Select a service'))+'</strong></div><div>'+longDay(day)+'<br><b>'+(hour?clock(hour)+' – '+clock(hour+1):tr('اختر الوقت','Select a time'))+'</b></div>';
 let panel='';
 if(!phase){
 let dates='<i></i>'.repeat(new Date(month*DAY).getUTCDay());
 for(let d=month;d<shift(month,1);d++)dates+='<button type="button" data-day="'+d+'" aria-label="'+longDay(d)+'" aria-pressed="'+(day===d)+'" '+(free(d)?'':'disabled')+'>'+(d-month+1)+'</button>';
 panel=`<label>${tr('الخدمة المطلوبة','Service')}<select id="bkservice" required aria-invalid="${!!errors112.service}" aria-describedby="bk-error-service"><option value="">${tr('اختر الخدمة','Select a service')}</option>${services.map(s=>'<option value="'+s.id+'" '+(chosen===s.id?'selected':'')+'>'+esc(s.displayName)+'</option>').join('')}</select>${fieldError112('service')}</label>
 <div class="bkrow"><button type="button" class="bkalt" data-act="prev" ${month<=first(today()+1)?'disabled':''}>${tr('السابق','Previous')}</button><strong>${fmt(month,{month:'long',year:'numeric'})}</strong>${shift(month,1)<limit11?btn('التالي','Next','next'):'<span></span>'}</div>
 <div class="bkgrid">${weekdays112[lang].map(x=>'<small title="'+x+'">'+(lang==='ar'?x.replace(/^ال/,''):x.slice(0,3))+'</small>').join('')}${dates}</div>
 <div class="bkrow"><b>${tr('الأوقات المتاحة','Available times')}</b><small>${tr('توقيت الرياض','Riyadh time')} · GMT+3</small></div>
 <div class="bktimes" aria-describedby="bk-error-time">${hours.map(h=>'<button type="button" data-hour="'+h+'" aria-pressed="'+(hour===h)+'" '+(available(day,h)?'':'disabled')+'>'+clock(h)+'</button>').join('')}</div>
 ${fieldError112("time")}<button class="btn primary" id="advance">${tr('متابعة إلى بياناتك','Continue to your details')}</button>`;
 }else if(phase===1){
 const field=(name,a,b,type='text',required=false)=>`<label>${tr(a,b)}${required?' *':''}<input name="${name}" value="${esc(draft[name])}" type="${type}" maxlength="180" ${required?'required':''} aria-invalid="${!!errors112[name]}" aria-describedby="bk-error-${name}" ${type==='email'?'dir="ltr" autocomplete="email"':name==='full'?'autocomplete="name"':name==='company'?'autocomplete="organization"':name==='role'?'autocomplete="organization-title"':''}>${fieldError112(name)}</label>`;
 panel=`<h2>${tr('بيانات التواصل','Contact details')}</h2><p>${tr('الحقول المميزة بنجمة مطلوبة.','Fields marked * are required.')}</p><div class="bkfields">${field('full','الاسم الكامل','Full name','text',true)+field('email','البريد الإلكتروني','Email','email',true)}<div class="bkmobile"><label for="mobile">${tr('رقم الجوال','Mobile number')} *</label><div dir="ltr">${dialControl11()}<input name="phone" id="mobile" aria-invalid="${!!errors112.phone}" aria-describedby="bk-error-phone" autocomplete="tel-national" type="tel" required maxlength="30" placeholder="${country11()[0]==='SA'?'5X XXX XXXX':tr('رقم الجوال','Mobile number')}" value="${esc(draft.phone)}"></div>${fieldError112("phone")}</div>${field('company','اسم المنشأة','Organization')+field('role','المسمى الوظيفي','Job title')}</div>
 <label>${tr('ملاحظات إضافية','Additional notes')}<textarea rows="3" maxlength="2000" name="notes" placeholder="${tr('ما الذي ترغب في مناقشته مع الفريق؟','What would you like to discuss?')}">${esc(draft.notes)}</textarea></label><p class="note">${note}</p><div class="bkrow">${btn('تعديل الخدمة والموعد','Edit service and time','edit')}<button class="btn primary" ${busy?"disabled":""}>${tr('طلب حجز الجلسة','Request a Session')}</button></div>`;
 }else panel=`<h2>${tr('تم استلام طلبك المبدئي','Appointment request received')}</h2><p>${tr('شكرًا لثقتك بالأريب الدولية لتقنية المعلومات. سيراجع فريقنا طلبك ويتواصل معك لتأكيد الموعد.','Thank you for choosing AlareebICT. Our team will review your request and contact you to confirm the appointment.')}</p><p class="note">${note}</p>${summary}${preview11?`<div class="bkrow">${btn('تجربة موعد آخر','Try another time','again')}${btn('إلغاء الطلب التجريبي','Cancel test request','cancel')}</div>`:link(tr('العودة للرئيسية','Back to home'),'')}`;
 return `<section class="bk"><div class="bkhead"><div class="wrap"><small>${preview11?tr('معاينة داخلية · لا تُرسل أي بيانات أو طلبات','Internal preview · No data or requests are sent'):U().brand}</small><h1>${bookedTitle()}</h1><p>${tr('جلسة أولية نتعرّف فيها على أعمالكم واحتياجاتكم التقنية، ونستكشف معًا فرص التعاون والخطوات التالية.','In this introductory session, we’ll discuss your business, explore your technology needs and identify possible next steps.')}</p>${['① '+tr('الخدمة والموعد','Service and time'),'② '+tr('بيانات التواصل','Contact details'),'③ '+tr('بانتظار تأكيد الجلسة','Pending confirmation')][phase]}</div></div>
 <div class="wrap bkbody"><div class="bkcard"><form id="bkform" novalidate>${failure?'<p role="alert" class="note">'+failureText12()+'</p>':''}${errorMsg?'<p role="alert">'+tr('لم يعد الموعد متاحًا. اختر وقتًا آخر.','Time no longer available. Choose another slot.')+'</p>':''}${panel}</form></div>
 <aside><h2>${tr('جلسة أولية عبر الإنترنت','Online discovery session')}</h2><p>${tr('فريق الأريب الدولية لتقنية المعلومات','AlareebICT team')}</p><b dir="ltr">Microsoft Teams</b> · ${tr('60 دقيقة','60 minutes')}${phase===2?'':summary}<p>${tr('الأحد إلى الخميس · بتوقيت الرياض','Sunday to Thursday · Riyadh time')}</p>${phase===0?'<p class="note">'+note+'</p>':''}</aside></div>${phase===1?dialDialog11():''}</section>`
}
function redraw(top=false){
 const y=scrollY;preserveScroll=true;app.innerHTML=booking();preserveScroll=false;
 window.scrollTo({top:top?0:y,behavior:'instant'})
}
document.addEventListener('focusout',e=>{
 const f=e.target.form;
 if(f?.id!=='bkform'||!['phone','prefix'].includes(e.target.name))return;
 const {phone,prefix}=f.elements;
 const normalized=normalizePhone(phone.value,prefix.value);
 if(normalized&&digits(prefix.value).replace(/^\+/,'')==='966'){
 draft.phone=phone.value=normalized.slice(4);draft.prefix=prefix.value='+966'
 }
});
const validation112={
 service:['يرجى اختيار الخدمة المطلوبة.','Please select a service.'],
 time:['يرجى اختيار وقت متاح للجلسة.','Please select an available session time.'],
 full:['يرجى إدخال الاسم الكامل.','Please enter your full name.'],
 email:['يرجى إدخال بريد إلكتروني صحيح.','Please enter a valid email address.'],
 phone:['يرجى إدخال رقم جوال صحيح للدولة المختارة.','Please enter a valid mobile number for the selected country.']
};
function fieldError112(key){return '<span id="bk-error-'+key+'" class="bk-error" aria-live="polite">'+(errors112[key]?esc(tr(...validation112[key])):'')+'</span>'}
function showErrors112(key){redraw();const selector={service:'#bkservice',time:'.bktimes button:not(:disabled)',full:'[name="full"]',email:'[name="email"]',phone:'#mobile'}[key];document.querySelector(selector)?.focus()}
document.addEventListener('input',e=>{
 if(e.target.id==='dial-query'){document.getElementById('dial-items').innerHTML=dialRows11(e.target.value);return}
 if(e.target.closest('#bkform')&&e.target.name){draft[e.target.name]=e.target.value;delete errors112[e.target.name];const msg=document.getElementById('bk-error-'+e.target.name);if(msg)msg.textContent='';e.target.setAttribute('aria-invalid','false')}
});
document.addEventListener('change',e=>{
 if(e.target.id==='interest')wireBookings();
 if(e.target.id==='bkservice'){chosen=e.target.value;delete errors112.service;redraw();document.getElementById('bkservice').focus({preventScroll:true})}
});
document.addEventListener('click',e=>{
 const dialog=e.target.closest('#dial-list');
 if(dialog&&e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){closeDial112();return}
 }
 const b=e.target.closest('#bkform button[type=button], #dial-list button[type=button]');if(!b||busy)return;
 if(dialAction11(b))return;
 const {day:d,hour:h,act}=b.dataset;
 if(d){day=+d;hour=0;delete errors112.time}
 if(h){hour=+h;delete errors112.time}
 if(act==='prev'||act==='next'){month=shift(month,act==='prev'?-1:1);day=nextFree(month,shift(month,1));hour=0;delete errors112.time}
 if(act==='edit'){phase=0;failure='';requestKey='';errors112={}}
 if(act==='again'||act==='cancel'){if(act==='cancel')held=held.filter(x=>x.d!==day||x.h!==hour);phase=0;hour=0;draft={};errors112={}}
 errorMsg=false;redraw(!!act&&!['prev','next'].includes(act))
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='bkform')return;e.preventDefault();if(busy)return;failure='';errors112={};
 const f=e.target;
 if(phase===0){
   if(!chosen)errors112.service=true;
   if(!hour||!available(day,hour))errors112.time=true;
   const firstError=Object.keys(errors112)[0];if(firstError){showErrors112(firstError);return}
   phase=1;
 }else if(phase===1){
   if(!available(day,hour)){phase=hour=0;errorMsg=true;redraw(true);return}
   for(const k of ['full','email','phone','company','role','notes'])draft[k]=f.elements[k]?.value??draft[k]??'';
   if(!draft.full.trim())errors112.full=true;
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())||f.elements.email?.validity?.typeMismatch)errors112.email=true;
   const mobile=normalizePhone(draft.phone,f.elements.prefix?.value);
   if(!mobile)errors112.phone=true;
   const firstError=Object.keys(errors112)[0];if(firstError){showErrors112(firstError);return}
   if(!preview11){sendRequest(f,mobile);return}
   held.push({d:day,h:hour});phase=2;draft={};
 }else return;
 redraw(true)
});

render();
