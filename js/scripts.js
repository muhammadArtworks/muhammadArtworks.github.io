/* CV Studio Dubai - site script (no frameworks). Arabic text lives in js/ar.js */
(function(){
var AR=window.AR||{};
var WA='https://wa.me/971566601998?text=Hello%20CV%20Studio%20Dubai%2C%20I%20want%20to%20send%20my%20CV%20for%20a%20free%20review.';
var WA2='https://wa.me/971566601998?text=Hello%20CV%20Studio%20Dubai%2C%20I%20have%20just%20submitted%20my%20CV%20through%20your%20website.';
/* EDIT: Google Apps Script web app URL that receives CV uploads (see docs/cv-upload-apps-script.gs). Empty = direct upload off. */
var UPLOAD_ENDPOINT='https://script.google.com/macros/s/AKfycbyG0NPCVl__SQllNiFmHWxE7q4ggCimHKQLJ-C6wAUHgISL7Ymoq3e-MZkYWmTvi3z5/exec';
var MAX=5*1024*1024,file=null,lang='en',last=null,clast=null,els=[];
var $=function(i){return document.getElementById(i)};
var tEn=document.title,tAr=document.documentElement.getAttribute('data-title-ar')||AR.__title||tEn;
document.querySelectorAll('header *,main *,footer *').forEach(function(e){
  if(e.children.length===0){var k=e.textContent.replace(/\s+/g,' ').trim();if(AR[k])els.push({e:e,k:k,o:e.textContent})}
});
function T(k){return lang==='ar'&&AR[k]?AR[k]:k}
function put(id,type,k,wa){
  var m=$(id);m.className='msg '+type;m.textContent=T(k);
  try{m.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
  if(wa){var a=document.createElement('a');a.target='_blank';a.rel='noopener';
    if(wa==='fast'){a.href=WA2;a.textContent=T('Fast-track on WhatsApp');a.className='wab'}
    else{m.appendChild(document.createTextNode(' '));a.href=WA;a.textContent=T('Open WhatsApp');a.style.cssText='text-decoration:underline;font-weight:800'}
    m.appendChild(a)}
}
function show(type,k,wa){last={type:type,k:k,wa:wa};put('msg',type,k,wa)}
function cshow(type,k,wa){clast={type:type,k:k,wa:wa};put('cmsg',type,k,wa)}
function clearMsg(){last=null;$('msg').className='msg';$('msg').textContent=''}
function setLang(l){
  lang=l;var h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
  els.forEach(function(x){x.e.textContent=l==='ar'?AR[x.k]:x.o});
  $('lang').textContent=l==='ar'?'English':'العربية';
  $('lt').innerHTML=l==='ar'?'سي في ستوديو <b>دبي</b>':'CV Studio <b>Dubai</b>';
  $('logo').setAttribute('aria-label',l==='ar'?'سي في ستوديو دبي – الرئيسية':'CV Studio Dubai home');
  document.querySelectorAll('.x').forEach(function(b){b.setAttribute('aria-label',l==='ar'?'إغلاق':'Close')});
  if($('burger'))$('burger').setAttribute('aria-label',l==='ar'?'القائمة':'Menu');
  document.title=l==='ar'?tAr:tEn;
  if($('waf'))$('waf').setAttribute('aria-label',l==='ar'?'تحدث مع سي في ستوديو دبي عبر واتساب':'Chat with CV Studio Dubai on WhatsApp');
  if(last)show(last.type,last.k,last.wa);
  if(clast)cshow(clast.type,clast.k,clast.wa);
  try{localStorage.setItem('lang',l)}catch(e){}
}
$('lang').addEventListener('click',function(){setLang(lang==='ar'?'en':'ar')});
/* mobile menu */
var bg=$('burger'),nv=$('nav');
if(bg&&nv){
  bg.addEventListener('click',function(){bg.setAttribute('aria-expanded',nv.classList.toggle('open'))});
  nv.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nv.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
}
/* before/after slider */
var cmp=$('cmp');
if(cmp){var ri=cmp.querySelector('input');var sp=function(){cmp.style.setProperty('--p',ri.value+'%')};ri.addEventListener('input',sp);sp()}
/* CV upload */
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
/* contact form (Web3Forms) */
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
/* built-in pages (terms, privacy, ATS guide) */
if(document.querySelector('.modal')){
  var openM=function(id){var m=$(id);if(m){m.classList.add('open');document.body.style.overflow='hidden';var c=m.querySelector('.x');if(c)c.focus()}};
  var closeM=function(){document.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open')});document.body.style.overflow='';if(/^#(terms|privacy|ats)$/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}};
  document.querySelectorAll('[data-open]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openM(a.dataset.open)})});
  document.querySelectorAll('.modal').forEach(function(m){
    m.addEventListener('click',function(e){if(e.target===m)closeM()});
    m.querySelectorAll('.x,[data-close]').forEach(function(c){c.addEventListener('click',function(e){if(c.classList.contains('x'))e.preventDefault();closeM()})});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
}
/* hide the floating WhatsApp button while a WhatsApp call-to-action is on screen */
var wa=$('waf'),vis={};
if(wa&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.dataset.k]=e.isIntersecting});wa.classList.toggle('off',Object.keys(vis).some(function(k){return vis[k]}))});
  document.querySelectorAll('.hero .ctas,.cta .ctas').forEach(function(el,i){el.dataset.k=i;io.observe(el)});
}
var sv;try{sv=localStorage.getItem('lang')}catch(e){}
if(sv==='ar')setLang('ar');
})();
