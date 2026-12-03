var WA_NUMBER='919780387265',EMAIL='luxmankumar628@gmail.com';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;

/* Theme init */
var tk='dark';try{tk=localStorage.getItem('th')||'dark'}catch(e){}
root.dataset.theme=tk;

/* Shared SVG sprite + Header Navigation */
(function(){
 var page=document.body.dataset.page||'home';
 var svg=document.createElement('div');
 svg.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
 +'<symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/></symbol>'
 +'<symbol id="gh" viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></symbol>'
 +'<symbol id="in" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></symbol>'
 +'<symbol id="ml" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>'
 +'<symbol id="web" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-11 4-2 2 2 2m4-4 2 2-2 2"/></symbol>'
 +'<symbol id="mob" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></symbol>'
 +'<symbol id="srv" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><path d="M7 6.5h.01M7 17.5h.01"/></symbol>'
 +'<symbol id="cu" viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1"/><circle cx="12" cy="12" r="3"/></symbol>'
 +'<symbol id="sd" viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></symbol>'
 +'<symbol id="wa" viewBox="0 0 24 24"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21z"/><path d="M9 10c0 3 2 5 5 5l1.5-1.5-2-1-1 .8c-.8-.4-1.5-1.1-1.8-1.8l.8-1-1-2L9 10z"/></symbol>'
 +'<symbol id="ck" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></symbol>'
 +'<symbol id="ar" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>'
 +'<symbol id="al" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>'
 +'<symbol id="doc" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></symbol>'
 +'</defs></svg>';
 document.body.prepend(svg.firstChild);

 var navs=[
  ['home','index.html','Home','<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
  ['about','about.html','About','<circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/>'],
  ['experience','experience.html','Work','<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'],
  ['achievements','achievements.html','Tree','<path d="M12 22v-7m0-12c-3.5 0-6 2.8-6 6.2 0 2.7 1.8 4.8 4.2 5.4h3.6c2.4-.6 4.2-2.7 4.2-5.4C18 5.8 15.5 3 12 3z"/>'],
  ['contact','contact.html','Contact','<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>']
 ];
 var hdr=document.createElement('header');
 hdr.className='nav';
 hdr.innerHTML='<a class="logo" href="index.html">LUXMAN <em>//</em> <span>KUMAR</span></a>'
 +'<nav class="links" aria-label="Pages">'+navs.map(function(n){return'<a href="'+n[1]+'"'+(n[0]===page?' class="on" aria-current="page"':'')+'>'+(n[0]==='experience'?'Experience':n[0]==='achievements'?'Achievements':n[2])+'</a>'}).join('')+'</nav>'
 +'<div class="tools"><a class="soc" href="https://github.com/mraadrsh45" target="_blank" rel="noopener" aria-label="GitHub"><svg class="i"><use href="#gh"/></svg></a><a class="soc" href="https://www.linkedin.com/in/luxman-kumar" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="i"><use href="#in"/></svg></a><button id="theme" aria-label="Toggle light and dark theme"><svg class="i"><use href="#sun"/></svg></button></div>';
 document.body.prepend(hdr);

 var mob=document.createElement('nav');
 mob.className='mob-nav';mob.setAttribute('aria-label','Mobile Navigation');
 mob.innerHTML=navs.map(function(n){return'<a href="'+n[1]+'"'+(n[0]===page?' class="on" aria-current="page"':'')+'><svg class="i" viewBox="0 0 24 24">'+n[3]+'</svg><span>'+n[2]+'</span></a>'}).join('');
 document.body.appendChild(mob);

 $('#theme').onclick=function(){
  var t=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=t;
  try{localStorage.setItem('th',t)}catch(e){}
 };

 /* Smooth bidirectional scroll reveal */
 var els=$$('h2,.lead,.bio p,.stats,.xp,.tm,.tree-wrap,.ct,.hd');
 els.forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--rd',((i%4)*55)+'ms')});
 if('IntersectionObserver'in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('in',e.isIntersecting)})},{threshold:.06});
  els.forEach(function(el){io.observe(el)});
 }else{els.forEach(function(el){el.classList.add('in')})}

 /* Scroll-spy when all 5 sections are stacked on index.html */
 var ids=['home','about','experience','achievements','contact'],secs=ids.map(function(id){return document.getElementById(id)});
 if(secs.every(Boolean)){
  var links=$$('.links a',hdr),mLinks=$$('a',mob);
  function spy(){var y=scrollY+innerHeight*.35,c=0;secs.forEach(function(s,i){if(s.offsetTop<=y)c=i});links.forEach(function(a,i){a.classList.toggle('on',i===c)});mLinks.forEach(function(a,i){a.classList.toggle('on',i===c)})}
  addEventListener('scroll',spy,{passive:true});spy();
 }
})();
