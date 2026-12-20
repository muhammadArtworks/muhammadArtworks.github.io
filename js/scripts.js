/* CV Studio Dubai - v3 Modern Studio Dark scripts (no frameworks) */
(function(){
/* ===== EDIT YOUR PAYPAL & PRICING LINKS HERE ===== */
var PAYPAL_CONFIG = {
  /* Option 1 (simplest): Put your PayPal.me username (e.g. 'MuhammadNoman'). Leave '' if using full Payment Links below. */
  paypalMeHandle: '',
  /* Option 2 (recommended): Paste exact PayPal Payment Link URLs from paypal.com/buttons or PayPal Payment Links */
  starterLink: '',   // e.g. 'https://www.paypal.com/ncp/payment/XXXX' ($27 USD for AED 99)
  plusLink: '',      // e.g. 'https://www.paypal.com/ncp/payment/YYYY' ($54 USD for AED 199)
  customLink: '',    // e.g. 'https://www.paypal.com/ncp/payment/ZZZZ' (Customer-sets-price PayPal Link)
  aedPerUsd: 3.6725
};

var PACKAGES = {
  starter: {
    name: 'Professional CV',
    desc: 'ATS-friendly CV rewrite · Editable Word + PDF · 24–48h',
    aed: 99,
    usd: 27,
    custom: false,
    waText: 'Hello CV Studio Dubai, I would like to order the Professional CV package (AED 99).'
  },
  plus: {
    name: 'Career Plus',
    desc: 'ATS CV + Cover Letter + LinkedIn Optimization · 24–48h Priority',
    aed: 199,
    usd: 54,
    custom: false,
    waText: 'Hello CV Studio Dubai, I would like to order the Career Plus package (AED 199).'
  },
  custom: {
    name: 'Complete Career Profile',
    desc: 'ATS CV + Cover Letter + LinkedIn + 1-on-1 Coaching · Custom Quote',
    aed: 299,
    usd: 81,
    custom: true,
    waText: 'Hello CV Studio Dubai, I would like to discuss a custom quote for the Complete Career Profile.'
  }
};

var AR=window.AR||{};
var WA_BASE='https://wa.me/971566601998?text=';
var WA=WA_BASE+'Hello%20CV%20Studio%20Dubai%2C%20I%20want%20to%20send%20my%20CV%20for%20a%20free%20review.';
var WA2=WA_BASE+'Hello%20CV%20Studio%20Dubai%2C%20I%20have%20just%20submitted%20my%20CV%20through%20your%20website.';
/* Google Apps Script web app URL that receives CV uploads */
var UPLOAD_ENDPOINT='https://script.google.com/macros/s/AKfycbyG0NPCVl__SQllNiFmHWxE7q4ggCimHKQLJ-C6wAUHgISL7Ymoq3e-MZkYWmTvi3z5/exec';
var MAX=5*1024*1024,file=null,lang='en',last=null,clast=null,els=[];
var $=function(i){return document.getElementById(i)};

/* Theme toggle (Modern Studio Dark default) */
var thBtn=$('themeBtn');
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  var mc=document.querySelector('meta[name="theme-color"]');
  if(mc)mc.setAttribute('content',t==='light'?'#F4F7FB':'#070E18');
  if(thBtn)thBtn.innerHTML=t==='light'?'&#9790;':'&#9788;';
  try{localStorage.setItem('theme',t)}catch(e){}
}
var savedTheme=null;try{savedTheme=localStorage.getItem('theme')}catch(e){}
if(savedTheme==='light'||savedTheme==='dark')applyTheme(savedTheme);
if(thBtn){thBtn.addEventListener('click',function(){
  var cur=document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';
  applyTheme(cur==='dark'?'light':'dark');
})}

/* Language switch */
var tEn=document.title,tAr=document.documentElement.getAttribute('data-title-ar')||AR.__title||tEn;
document.querySelectorAll('header *,main *,footer *').forEach(function(e){
  if(e.children.length===0){var k=e.textContent.replace(/\s+/g,' ').trim();if(AR[k])els.push({e:e,k:k,o:e.textContent})}
});
function T(k){return lang==='ar'&&AR[k]?AR[k]:k}
function put(id,type,k,wa){
  var m=$(id);if(!m)return;
  m.className='msg '+type;m.textContent=T(k);
  try{m.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
  if(wa){var a=document.createElement('a');a.target='_blank';a.rel='noopener';
    if(wa==='fast'){a.href=WA2;a.textContent=T('Fast-track on WhatsApp');a.className='wab'}
    else{m.appendChild(document.createTextNode(' '));a.href=WA;a.textContent=T('Open WhatsApp');a.style.cssText='text-decoration:underline;font-weight:800'}
    m.appendChild(a)}
}
function show(type,k,wa){last={type:type,k:k,wa:wa};put('msg',type,k,wa)}
function cshow(type,k,wa){clast={type:type,k:k,wa:wa};put('cmsg',type,k,wa)}
function clearMsg(){last=null;if($('msg')){$('msg').className='msg';$('msg').textContent=''}}
function setLang(l){
  lang=l;var h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
  els.forEach(function(x){x.e.textContent=l==='ar'?AR[x.k]:x.o});
  if($('lang'))$('lang').textContent=l==='ar'?'English':'العربية';
  if($('lt'))$('lt').innerHTML=l==='ar'?'سي في ستوديو <b>دبي</b>':'CV Studio <b>Dubai</b>';
  if($('logo'))$('logo').setAttribute('aria-label',l==='ar'?'سي في ستوديو دبي – الرئيسية':'CV Studio Dubai home');
  document.querySelectorAll('.x').forEach(function(b){b.setAttribute('aria-label',l==='ar'?'إغلاق':'Close')});
  if($('burger'))$('burger').setAttribute('aria-label',l==='ar'?'القائمة':'Menu');
  document.title=l==='ar'?tAr:tEn;
  if($('waf'))$('waf').setAttribute('aria-label',l==='ar'?'تحدث مع سي في ستوديو دبي عبر واتساب':'Chat with CV Studio Dubai on WhatsApp');
  if(last)show(last.type,last.k,last.wa);
  if(clast)cshow(clast.type,clast.k,clast.wa);
  try{localStorage.setItem('lang',l)}catch(e){}
}
if($('lang'))$('lang').addEventListener('click',function(){setLang(lang==='ar'?'en':'ar')});

/* Mobile menu */
var bg=$('burger'),nv=$('nav');
if(bg&&nv){
  bg.addEventListener('click',function(){bg.setAttribute('aria-expanded',nv.classList.toggle('open'))});
  nv.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nv.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
}

/* 3D Hero pointer tilt + industry switcher */
var stage=$('stage3d'),stack=$('stack3d');
if(stage&&stack&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  stage.addEventListener('pointermove',function(e){
    var r=stage.getBoundingClientRect();
    var px=(e.clientX-r.left)/r.width-0.5;
    var py=(e.clientY-r.top)/r.height-0.5;
    stack.style.setProperty('--ry',(px*22-8).toFixed(2)+'deg');
    stack.style.setProperty('--rx',(-py*16+4).toFixed(2)+'deg');
  });
  stage.addEventListener('pointerleave',function(){
    stack.style.setProperty('--ry','-13deg');
    stack.style.setProperty('--rx','6deg');
  });
}

var ROLES={
  finance:{
    av:'FM',name:'Fatima Al Mansoori',title:'Senior Accountant · Dubai, UAE',
    meta:'UAE Resident<br>Notice: 30 Days',score:'96%',
    summary:'ACCA-qualified Senior Accountant with 6+ years in UAE corporate finance, VAT compliance and IFRS reporting.',
    r1:'<b>Senior Accountant, Al Noor Holdings</b> (2022–Present) — Cut month-end closing from 9 to 5 days; managed AED 45M ledger &amp; UAE FTA VAT filings.',
    r2:'<b>Accountant, Gulf Logistics LLC</b> (2019–2022) — Automated reconciliations across 120+ supplier accounts with zero audit flags.',
    tags:['IFRS','UAE VAT','SAP FICO','Financial Modeling','Audit Prep']
  },
  cyber:{
    av:'TH',name:'Tariq Haddad',title:'Cybersecurity Specialist · Abu Dhabi, UAE',
    meta:'Employment Visa<br>Notice: Immediate',score:'98%',
    summary:'SOC &amp; GRC Specialist with 5+ years securing enterprise cloud infrastructure against ISO 27001 &amp; UAE NESA standards.',
    r1:'<b>Cybersecurity Analyst, Emirates Tech</b> (2022–Present) — Reduced SIEM false positives by 42% and led quarterly incident drills.',
    r2:'<b>IT Security Engineer, Horizon Systems</b> (2020–2022) — Hardened 300+ endpoints and zero-trust VPN access across 4 offices.',
    tags:['ISO 27001','SIEM / Splunk','NESA','Cloud Security','Incident Response']
  },
  ops:{
    av:'AK',name:'Ahmed Khan',title:'Security Operations Supervisor · Dubai, UAE',
    meta:'Employment Visa<br>Notice: 30 Days',score:'94%',
    summary:'SIRA-certified Security Supervisor with 7+ years protecting luxury hospitality and residential towers across Dubai.',
    r1:'<b>Security Supervisor, Marina Tower</b> (2021–Present) — Led 8 officers across 3 shifts; reduced incident-report turnaround by 30%.',
    r2:'<b>Security Officer, City Hotel</b> (2017–2021) — Managed VIP access control, CCTV monitoring and daily safety audits.',
    tags:['SIRA Certified','Access Control','CCTV Ops','Incident Reporting','Team Leadership']
  }
};
document.querySelectorAll('.role-tab').forEach(function(btn){
  btn.addEventListener('click',function(){
    var d=ROLES[btn.dataset.role];if(!d)return;
    document.querySelectorAll('.role-tab').forEach(function(b){b.classList.remove('active')});
    btn.classList.add('active');
    if($('cvAv'))$('cvAv').textContent=d.av;
    if($('cvName'))$('cvName').textContent=d.name;
    if($('cvTitle'))$('cvTitle').textContent=d.title;
    if($('cvMeta'))$('cvMeta').innerHTML=d.meta;
    if($('cvScore'))$('cvScore').textContent=d.score;
    if($('cvSummary'))$('cvSummary').innerHTML=d.summary;
    if($('cvRole1'))$('cvRole1').innerHTML=d.r1;
    if($('cvRole2'))$('cvRole2').innerHTML=d.r2;
    if($('cvTags'))$('cvTags').innerHTML=d.tags.map(function(t){return '<span>'+t+'</span>'}).join('');
  });
});

/* Before / After slider + buttons */
var cmp=$('cmp');
if(cmp){
  var ri=cmp.querySelector('input');
  var sp=function(){
    cmp.style.setProperty('--p',ri.value+'%');
    document.querySelectorAll('.cmp-btns [data-v]').forEach(function(b){
      b.classList.toggle('active',String(b.getAttribute('data-v'))===String(ri.value));
    });
  };
  ri.addEventListener('input',sp);
  document.querySelectorAll('.cmp-btns [data-v]').forEach(function(b){
    b.addEventListener('click',function(){ri.value=b.getAttribute('data-v');sp()});
  });
  sp();
}

/* Action hub tabs (Review vs Contact) */
var hubTabs=document.querySelectorAll('.hub-tab');
function switchHub(name){
  hubTabs.forEach(function(t){t.classList.toggle('active',t.dataset.hub===name)});
  if($('hubReview'))$('hubReview').hidden=(name!=='review');
  if($('hubMessage'))$('hubMessage').hidden=(name!=='message');
}
hubTabs.forEach(function(t){t.addEventListener('click',function(){switchHub(t.dataset.hub)})});
if(location.hash==='#contact')switchHub('message');

/* PayPal Checkout & Custom Quote Modal */
var activePkgKey='plus';
function getPayPalUrl(key, customUsd){
  var handle=(PAYPAL_CONFIG.paypalMeHandle||'').trim().replace(/^@+/,'');
  if(key==='starter'&&PAYPAL_CONFIG.starterLink)return PAYPAL_CONFIG.starterLink;
  if(key==='plus'&&PAYPAL_CONFIG.plusLink)return PAYPAL_CONFIG.plusLink;
  if(key==='custom'&&PAYPAL_CONFIG.customLink)return PAYPAL_CONFIG.customLink;
  if(handle){
    var usd=key==='custom'?customUsd:PACKAGES[key].usd;
    return 'https://www.paypal.com/paypalme/'+encodeURIComponent(handle)+'/'+usd+'USD';
  }
  return '';
}
function updateCustomCalc(){
  var inp=$('customAedInput'),out=$('customUsdOut'),aedEl=$('ckAed'),usdEl=$('ckUsd');
  if(!inp)return 81;
  var aed=Math.max(50,Math.round(Number(inp.value)||299));
  var usd=Math.max(14,Math.round(aed/PAYPAL_CONFIG.aedPerUsd));
  if(out)out.textContent='= $'+usd+' USD';
  if(activePkgKey==='custom'){
    if(aedEl)aedEl.textContent='AED '+aed;
    if(usdEl)usdEl.textContent='~$'+usd+' USD via PayPal';
    if($('ckWaBtn'))$('ckWaBtn').href=WA_BASE+encodeURIComponent('Hello CV Studio Dubai, I would like to order the Complete Career Profile (Custom quote: AED '+aed+' / ~$'+usd+' USD).');
    var ppUrl=getPayPalUrl('custom',usd);
    if($('ckPayPalBtn'))$('ckPayPalBtn').href=ppUrl||'#pricing';
  }
  return usd;
}
if($('customAedInput'))$('customAedInput').addEventListener('input',updateCustomCalc);

function openCheckout(key){
  var p=PACKAGES[key];if(!p)return;
  activePkgKey=key;
  if($('ckPkgName'))$('ckPkgName').textContent=p.name;
  if($('ckPkgDesc'))$('ckPkgDesc').textContent=p.desc;
  if($('customCalc'))$('customCalc').hidden=!p.custom;
  if($('ckNotice'))$('ckNotice').style.display='none';

  var usd=p.usd;
  if(p.custom){
    usd=updateCustomCalc();
  }else{
    if($('ckAed'))$('ckAed').textContent='AED '+p.aed;
    if($('ckUsd'))$('ckUsd').textContent='~$'+p.usd+' USD via PayPal';
    if($('ckWaBtn'))$('ckWaBtn').href=WA_BASE+encodeURIComponent(p.waText);
  }
  var ppUrl=getPayPalUrl(key,usd);
  if($('ckPayPalBtn'))$('ckPayPalBtn').href=ppUrl||'#pricing';
  openModal('checkout');
}
document.querySelectorAll('[data-buy]').forEach(function(btn){
  btn.addEventListener('click',function(){openCheckout(btn.dataset.buy)});
});
if($('ckPayPalBtn')){
  $('ckPayPalBtn').addEventListener('click',function(e){
    var usd=activePkgKey==='custom'?updateCustomCalc():PACKAGES[activePkgKey].usd;
    var url=getPayPalUrl(activePkgKey,usd);
    if(!url){
      e.preventDefault();
      var n=$('ckNotice');
      if(n){
        n.style.display='block';
        n.textContent='Direct PayPal checkout link is being finalized. Click "Order & Confirm on WhatsApp" below to receive your instant payment link directly.';
      }
    }else{
      $('ckPayPalBtn').href=url;
    }
  });
}

/* Modal helpers + real image zoom */
function openModal(id){
  var m=$(id);if(!m)return;
  m.classList.add('open');document.body.style.overflow='hidden';
  var c=m.querySelector('.x');if(c)c.focus();
}
function closeModals(){
  document.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open')});
  document.body.style.overflow='';
  if(/^#(terms|privacy|ats|checkout|zoomModal)$/.test(location.hash)){
    try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  }
}
if(document.querySelector('.modal')){
  document.querySelectorAll('[data-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openModal(a.dataset.open)})});
  document.querySelectorAll('.modal').forEach(function(m){
    m.addEventListener('click',function(e){if(e.target===m)closeModals()});
    m.querySelectorAll('.x,[data-close]').forEach(function(c){c.addEventListener('click',function(e){if(c.classList.contains('x'))e.preventDefault();closeModals()})});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModals()});
}
if($('realImg'))$('realImg').addEventListener('click',function(){openModal('zoomModal')});

/* CV upload (Google Apps Script) */
if($('cvfile')){
  var upd=function(){$('sendbtn').disabled=!(file&&$('consent').checked)};
  var pick=function(f){
    clearMsg();file=null;$('fname').textContent='';$('prog').style.display='none';
    if(f){
      if(!/\.(pdf|docx)$/i.test(f.name)){show('err','Please choose a PDF or DOCX file.')}
      else if(f.size>MAX){show('err','This file is larger than 5 MB. Please choose a smaller file.')}
      else{file=f;$('fname').textContent=f.name+' ('+Math.max(1,Math.round(f.size/1024))+' KB)'}
    }
    upd();
  };
  $('cvfile').addEventListener('change',function(e){pick(e.target.files[0])});
  $('consent').addEventListener('change',upd);
  var d=$('drop');
  ['dragenter','dragover'].forEach(function(n){d.addEventListener(n,function(e){e.preventDefault();d.classList.add('over')})});
  ['dragleave','drop'].forEach(function(n){d.addEventListener(n,function(e){e.preventDefault();d.classList.remove('over')})});
  d.addEventListener('drop',function(e){pick(e.dataTransfer.files[0])});
  var setP=function(n){$('prog').style.display='block';$('prog').firstChild.style.width=n+'%';$('pst').style.display='block';$('pst').textContent=T('Sending your CV…')+' '+Math.round(n)+'%'};
  var endP=function(){$('prog').style.display='none';$('pst').style.display='none'};
  $('sendbtn').addEventListener('click',function(){
    if(!file||!$('consent').checked)return;
    if(!UPLOAD_ENDPOINT){show('info','Direct upload is not available right now. Please send your CV on WhatsApp instead.',true);return}
    var b=$('sendbtn');
    function fail(){endP();b.disabled=false;show('err','We could not send your CV. Please check your connection and try again, or send it to us directly on WhatsApp.',true)}
    b.disabled=true;clearMsg();setP(3);
    var r=new FileReader();r.onerror=fail;
    r.onload=function(){
      setP(10);
      var x=new XMLHttpRequest();
      x.open('POST',UPLOAD_ENDPOINT);
      x.setRequestHeader('Content-Type','text/plain;charset=utf-8');
      x.upload.onprogress=function(e){if(e.lengthComputable)setP(10+e.loaded/e.total*85)};
      x.upload.onload=function(){setP(97)};
      x.onload=function(){var ok=false;try{ok=JSON.parse(x.responseText).ok===true}catch(e){}
        if(ok){setP(100);setTimeout(function(){endP();show('ok','Thank you! Your CV has been received. Our team will review it and reply to you shortly. Need an answer sooner? Message us on WhatsApp.','fast');file=null;$('fname').textContent='';$('cvfile').value='';$('consent').checked=false;upd();
          setTimeout(function(){if(last&&last.type==='ok')clearMsg()},15000)},600)}else fail()};
      x.onerror=fail;
      x.send(JSON.stringify({name:file.name,type:file.type,whatsapp:$('phone').value,consent:true,data:String(r.result).split(',')[1]}));
    };
    r.readAsDataURL(file);
  });
}

/* Contact form (Web3Forms) */
var cf=$('contactForm');
if(cf){
  cf.addEventListener('submit',function(e){
    e.preventDefault();var b=$('cbtn');
    b.disabled=true;b.textContent=T('Sending…');clast=null;$('cmsg').className='msg';$('cmsg').textContent='';
    $('cpst').style.display='block';$('cpst').textContent=T('Sending your message…');$('cprog').className='prog ind';$('cprog').style.display='block';
    function done(){$('cprog').style.display='none';$('cprog').className='prog';$('cpst').style.display='none';b.disabled=false;b.textContent=T('Send message')}
    function bad(){done();cshow('err','Something went wrong. Please try again or message us on WhatsApp.',true)}
    fetch(cf.action,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(cf)})
      .then(function(r){return r.json()})
      .then(function(j){
        if(j&&j.success){done();cshow('ok','Thank you! Your message has been sent. We reply within 24 hours.');cf.reset();
          setTimeout(function(){if(clast&&clast.type==='ok'){clast=null;$('cmsg').className='msg';$('cmsg').textContent=''}},9000)}
        else bad()})
      .catch(bad);
  });
}

/* Hide floating WhatsApp while hero/CTA visible */
var wa=$('waf'),vis={};
if(wa&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.dataset.k]=e.isIntersecting});wa.classList.toggle('off',Object.keys(vis).some(function(k){return vis[k]}))});
  document.querySelectorAll('.hero .ctas,.cta .ctas').forEach(function(el,i){el.dataset.k=i;io.observe(el)});
}

var sv;try{sv=localStorage.getItem('lang')}catch(e){}
if(sv==='ar')setLang('ar');
})();
