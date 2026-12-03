/* Shared section initializers for both multi-page views and full-scroll index.html */
(function(){
 /* 1. HERO */
 var hero=$('#home');
 if(hero){
  var stage=$('#stage'),L=$$('.ly',stage),fx=$('svg.fx',stage),cur=$('#cur'),cv=$('#trail'),ctx=cv.getContext('2d'),W,H,tx=0,ty=0,mx=0,my=0,pts=[],st=L.map(function(){return{x:0,y:0}}),M=18,moved=false,hTip=$('#hero-tip'),d=$('#chips',stage);
  [
   {n:'Kali Linux',d:'Cybersecurity, Digital Forensics & Penetration Testing',u:'https://cdn.simpleicons.org/kalilinux/557C94'},
   {n:'Python',d:'Backend Engineering, AI & Automation',u:'https://cdn.simpleicons.org/python/3776AB'},
   {n:'Node.js',d:'Backend Runtime · MERN Stack',u:'https://cdn.simpleicons.org/nodedotjs/339933'},
   {n:'React',d:'Frontend UI · MERN Stack',u:'https://cdn.simpleicons.org/react/087EA4'},
   {n:'MongoDB',d:'NoSQL Database · MERN Stack',u:'https://cdn.simpleicons.org/mongodb/47A248'},
   {n:'Spring',d:'Java Enterprise Backend Framework',u:'https://cdn.simpleicons.org/spring/6DB33F'},
   {n:'NumPy',d:'Scientific Computing & Machine Learning',u:'https://cdn.simpleicons.org/numpy/013243'},
   {n:'C++',d:'Systems Programming & Robotics',u:'https://cdn.simpleicons.org/cplusplus/00599C'}
  ].forEach(function(it,i){
   var e=document.createElement('button');
   e.type='button';e.className='chip';e.setAttribute('aria-label',it.n+' — '+it.d);e.style.cssText='--n:'+i;
   e.innerHTML='<img src="'+it.u+'" alt="'+it.n+'" loading="lazy"><span>'+it.n+'</span>';
   function show(ev){if(ev)ev.stopPropagation();$$('.chip',stage).forEach(function(c){c.classList.remove('on')});e.classList.add('on');if(hTip){hTip.innerHTML='<b>'+it.n+'</b> &middot; '+it.d;hTip.classList.add('v')}}
   e.onmouseenter=show;e.onclick=show;e.onfocus=show;d.appendChild(e);
  });
  function size(){
   var dpr=devicePixelRatio||1;W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);mx=mx||W/2;my=my||H/2;
   var w=stage.offsetWidth||300,rx=Math.min(W*.43,Math.max(175,w*1.08)),ry=Math.min(H*.32,Math.max(135,w*.78));
   $$('.chip',stage).forEach(function(e,i,a){var an=i/a.length*6.283-1.57;e.style.setProperty('--x',(Math.cos(an)*rx).toFixed(0)+'px');e.style.setProperty('--y',(Math.sin(an)*ry).toFixed(0)+'px')});
  }
  size();addEventListener('resize',size);
  function set(nx,ny,px,py){tx=Math.max(-1,Math.min(1,nx));ty=Math.max(-1,Math.min(1,ny));if(px!=null){mx=px;my=py;pts.push({x:px,y:py,t:performance.now()});if(pts.length>36)pts.shift()}
   var X=(tx+1)/2;$('#px').textContent=(X*100).toFixed(1);$('#py').textContent=((ty+1)/2*100).toFixed(1);$('#cx').textContent='[X: '+(X).toFixed(2)+', Y: '+ty.toFixed(2)+']';$('#tilt').textContent=(tx<0?'-':'+')+Math.abs(tx*M).toFixed(0)}
  addEventListener('pointermove',function(e){if(scrollY>hero.offsetHeight)return;moved=true;var r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;set((x/W-.5)*2,(y/H-.5)*2,x,y)},{passive:true});
  hero.addEventListener('pointerleave',function(){tx=0;ty=0});
  var gy=false;function og(e){if(e.gamma==null)return;gy=true;moved=true;set(e.gamma/30,(e.beta-45)/30)}
  hero.addEventListener('pointerdown',function(){if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&!gy){DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')addEventListener('deviceorientation',og)}).catch(function(){})}},{once:true});
  if(window.DeviceOrientationEvent&&!DeviceOrientationEvent.requestPermission)addEventListener('deviceorientation',og);
  function frame(){
   if(scrollY<hero.offsetHeight+120){
    if(!moved&&!RM){var s=performance.now()/1000;set(Math.sin(s*.9)*.6,Math.cos(s*.7)*.3,W*(.5+Math.sin(s*.9)*.16),H*(.42+Math.cos(s*.7)*.06))}
    L.forEach(function(el,i){var s=st[i],lag=RM?1:+el.dataset.l,k=+el.dataset.k;s.x+=(tx-s.x)*lag*1.75;s.y+=(ty-s.y)*lag*1.75;el.style.transform='translate('+(+el.dataset.x+s.x*16*k)+'px,'+(+el.dataset.y+s.y*10*k)+'px) rotateY('+(s.x*M*k)+'deg) rotateX('+(-s.y*M*.85)+'deg)'});
    if(fx&&st[2])fx.style.transform='rotateY('+(st[2].x*10)+'deg) rotateX('+(-st[2].y*8)+'deg)';
    cur.style.transform='translate('+(mx-3)+'px,'+(my-2)+'px)';ctx.clearRect(0,0,W,H);var t=performance.now();pts=pts.filter(function(p){return t-p.t<550});ctx.lineCap='round';
    for(var i=1;i<pts.length;i++){var a=1-(t-pts[i].t)/550;ctx.strokeStyle='rgba(244,102,63,'+a*.55+')';ctx.lineWidth=1+a*2.5;ctx.beginPath();ctx.moveTo(pts[i-1].x,pts[i-1].y);ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke()}
   }
   requestAnimationFrame(frame);
  }
  frame();
  function tog(){hero.classList.toggle('zoomed');setTimeout(size,60)}
  stage.onclick=tog;stage.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}};
 }

 /* 2. ABOUT */
 var pit=$('#icon-pit'),tip=$('#pit-tip');
 if(pit){
  [
   {n:'React',r:'Frontend & MERN Stack',x:15,y:76,rt:-9,u:'https://cdn.simpleicons.org/react/087EA4'},
   {n:'Node.js',r:'Backend Developer',x:39,y:78,rt:7,u:'https://cdn.simpleicons.org/nodedotjs/339933'},
   {n:'MongoDB',r:'Backend Database',x:63,y:75,rt:-6,u:'https://cdn.simpleicons.org/mongodb/47A248'},
   {n:'Express',r:'Backend API',x:85,y:77,rt:9,u:'https://cdn.simpleicons.org/express/000000'},
   {n:'Python',r:'Backend & Machine Learning',x:21,y:58,rt:8,u:'https://cdn.simpleicons.org/python/3776AB'},
   {n:'JavaScript',r:'Web Developer',x:47,y:60,rt:-8,u:'https://cdn.simpleicons.org/javascript/D9A300'},
   {n:'HTML5',r:'Frontend Developer',x:73,y:58,rt:7,u:'https://cdn.simpleicons.org/html5/E34F26'},
   {n:'CSS3',r:'Frontend Styling',x:14,y:40,rt:-7,u:'https://cdn.simpleicons.org/css3/1572B6'},
   {n:'Spring',r:'Backend Framework',x:38,y:42,rt:6,u:'https://cdn.simpleicons.org/spring/6DB33F'},
   {n:'PostgreSQL',r:'Backend Database',x:63,y:41,rt:-8,u:'https://cdn.simpleicons.org/postgresql/4169E1'},
   {n:'Figma',r:'Graphic Designing',x:86,y:42,rt:8,u:'https://cdn.simpleicons.org/figma/F24E1E'},
   {n:'Android',r:'Mobile Development',x:26,y:23,rt:-6,u:'https://cdn.simpleicons.org/android/3DDC84'},
   {n:'GitHub',r:'Version Control',x:51,y:21,rt:7,u:'https://cdn.simpleicons.org/github/181717'},
   {n:'Arduino',r:'Robotics & Hardware',x:75,y:24,rt:-8,u:'https://cdn.simpleicons.org/arduino/00979D'}
  ].forEach(function(ic,i){
   var b=document.createElement('button');b.className='picon';b.type='button';
   b.setAttribute('aria-label',ic.n+' — '+ic.r);
   b.style.cssText='left:'+ic.x+'%;top:'+ic.y+'%;--rt:'+ic.rt+'deg;--dl:'+(i*55)+'ms';
   b.innerHTML='<img src="'+ic.u+'" alt="'+ic.n+'" loading="lazy"><span>'+ic.n+'</span>';
   function act(){$$('.picon',pit).forEach(function(e){e.classList.remove('on')});b.classList.add('on');tip.innerHTML='<b>'+ic.r+'</b> &middot; '+ic.n}
   b.onmouseenter=act;b.onclick=act;b.onfocus=act;pit.appendChild(b);
  });
  if('IntersectionObserver'in window){
   new IntersectionObserver(function(es){pit.classList.toggle('dropped',es[0].isIntersecting)},{threshold:.12}).observe(pit);
  }else{pit.classList.add('dropped')}
 }

 /* 3. EXPERIENCE */
 var rc=$('#rc'),tm=$('#tm');
 if(rc&&tm){
  var R=[
   {r:'Internship in Cyber Security',c:'WinnoVation Education Services Pvt. Ltd., Ludhiana, Punjab',p:'June 2024 – August 2024',y:'Jun 2024',t:['Kali Linux','Network Protocols','Risk Assessment'],b:['Implemented security tools to address specific vulnerabilities across servers and systems.','Evaluated risks associated with websites, files, URLs, and media to mitigate potential threats.','Applied data security protocols to enhance overall system security posture.']},
   {r:'Project Management',c:'Punjab',p:'June 2024 – Present',y:'2024+',t:['GitHub','Version Control','Debugging','Software Engineering'],b:['Developed and implemented projects on GitHub to enhance collaboration and version control.','Resolved bugs and provided reliable solutions to ensure project stability and continuity.','Focused on continuous improvement and enhancement of project outcomes.']},
   {r:'Campus Ambassador',c:'Innovation Mission Punjab, Mohali, India',p:'February 2025 – July 2025',y:'Feb 2025',t:['Mentorship','Outreach','Networking','Leadership'],b:['Facilitated connections between new students and campus community members through mentorship and networking events.','Collaborated with student and faculty teams to devise targeted strategies for enhancing student outreach.','Facilitated student group discussions to generate insights and compile resources for program success.']},
   {r:'Internship in AI & Robotics',c:'WinnoVation Education Services Pvt. Ltd., Ludhiana, Punjab',p:'June 2025 – August 2025',y:'Jun 2025',t:['Python','Machine Learning','LIDAR','Computer Vision','3D Printing'],b:['Implemented ML techniques to improve object recognition in robotic vision systems and autonomous navigation.','Developed collision detection algorithms using LIDAR technology and analyzed sensor data for efficiency.','Collaborated with mechanical engineers on custom 3D-printed prototypes, user studies, and mentoring new interns.']},
   {r:'Robotics Instructor',c:'Roboticshala, Mandigobindgarh, Punjab (Remote)',p:'August 2025 – October 2025',y:'Aug 2025',t:['Robotics','STEM Education','Mentorship','Competitions'],b:['Enhanced students\' understanding of robotics through hands-on projects and real-world applications.','Employed diverse teaching methods including lectures, demonstrations, group activities, and 1-on-1 instruction.','Mentored students during robotics competitions and built partnerships with local organizations.']},
   {r:'Convenor',c:'Institution\'s Innovation Council, Desh Bhagat University',p:'August 2025 – Present',y:'2025+',t:['Innovation','Leadership','Organization','Teamwork'],b:['Strengthened mentorship engagement and networking opportunities among students and faculty.','Developed outreach strategies to increase student participation in campus activities.','Demonstrated strong communication, organization, and leadership in independent and team environments.']},
   {r:'Robotics Instructor',c:'Technowskola, Punjab',p:'October 2025 – April 2026',y:'Oct 2025',t:['Robotics','STEM','Hands-On Labs','Partnerships'],b:['Enhanced students\' understanding of robotics through hands-on projects and cutting-edge technology.','Adapted teaching methods for diverse learning styles and fostered experimentation in student-led projects.','Established partnerships with local businesses and organizations for practical learning opportunities.']},
   {r:'Campus Ambassador',c:'Innovation Mission Punjab, Mohali, India',p:'February 2026 – Present',y:'Feb 2026',t:['Mentorship','Networking','Campus Events','Collaboration'],b:['Facilitated connections between new students and current campus community members through mentorship and networking events.','Collaborated with student and faculty teams to create outreach strategies connecting students with resources.','Supported campus events and group discussions to enhance program effectiveness and participation.']},
   {r:'Senior Full Stack Developer (MERN) & Cybersecurity',c:'BizBein Innovations Pvt. Ltd., Zirakpur',p:'October 2026 – Present',y:'Oct 2026+',t:['MERN Stack','MongoDB','Express.js','React','Node.js','Digital Forensics','Cybersecurity'],b:['Working as Senior Full Stack Developer in MERN Stack, architecting scalable web applications and RESTful APIs.','Implementing cybersecurity best practices, vulnerability assessments, and digital forensics safeguards across production systems.','Collaborating with cross-functional engineering teams in Zirakpur to deliver reliable, high-performance software.']}
  ];
  var ci=R.length-1,busy=false;
  R.forEach(function(r,i){var b=document.createElement('button');b.innerHTML='<i></i><span>'+r.y+'</span>';b.onclick=function(){go(i)};tm.appendChild(b)});
  function side(el,r,lab){el.innerHTML=r?'<b>'+r.r+'</b><span>'+r.c+'</span>':'<span>'+lab+'</span>'}
  function paint(){
   var r=R[ci],live=r.p.indexOf('Present')>-1?' <span class="mono" style="margin-left:8px;padding:3px 9px;border-radius:99px;background:rgba(34,197,94,.16);color:#4ADE80;border:1px solid rgba(34,197,94,.4)">● CURRENT</span>':'';
   rc.innerHTML='<h3 class="k">'+r.r+'</h3><div class="meta k">'+r.c+' — '+r.p+live+'</div><div class="tg">'+r.t.map(function(t){return'<span class="k">'+t+'</span>'}).join('')+'</div><h4 class="k">Key Contributions</h4><ul>'+r.b.map(function(b){return'<li class="k">'+b+'</li>'}).join('')+'</ul>';
   side($('#pl'),R[ci-1],'Start');side($('#pr'),R[ci+1],'Present');
   $$('button',tm).forEach(function(b,i){b.classList.toggle('on',i===ci)});$('#fl').style.width=(90*ci/(R.length-1))+'%';$('#nx').style.visibility=ci===R.length-1?'hidden':'visible';$('#pv').style.visibility=ci?'visible':'hidden';
  }
  function go(n){
   if(busy||n===ci)return;var dir=n>ci?1:-1;busy=true;
   if(RM){ci=n;paint();busy=false;return}
   rc.animate([{transform:'none',opacity:1},{transform:'translateX('+(-dir*40)+'%) scale(.9)',opacity:0}],{duration:300,easing:'ease-in'}).onfinish=function(){
    ci=n;paint();
    $$('.k',rc).forEach(function(e,i){e.animate([{transform:'translate('+((Math.random()-.5)*420)+'px,'+((Math.random()-.5)*240)+'px) rotate('+((Math.random()-.5)*30)+'deg)',opacity:0},{transform:'none',opacity:1}],{duration:600,delay:i*40,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})});
    rc.animate([{transform:'translateX('+(dir*30)+'%)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=function(){busy=false};
   };
  }
  $('#nx').onclick=function(){go(Math.min(ci+1,R.length-1))};$('#pv').onclick=function(){go(Math.max(ci-1,0))};paint();
 }

 /* 4. ACHIEVEMENTS (Sun/Green Tree in Dark theme <-> Moon/Cherry Blossom Tree in Light theme) */
 var ach=$('#achievements');
 if(ach){
  var M=[
   {y:'2023–2024 · Foundation & Cyber Security',i:['B.Tech Computer Science, Desh Bhagat University (Grad June 2027)','Certified Cyber Security Course (WinnoVation)','Cyber Security Internship at WinnoVation'],m:'Built strong foundations in Python, C/C++, Java, Kali Linux, and proactive server/web security.'},
   {y:'2024–2025 · Software & Automation',i:['Coursera: Software Engineering, HTML5, C/C++, Java & Python','Eduskill: Data Analytics Process Automation & Android Dev','GitHub Project Management & Version Control'],m:'Expanded cross-platform engineering skills and delivered reliable, bug-free software projects.'},
   {y:'2025 · AI, Robotics & Instruction',i:['AI & Robotics Internship (ML Vision, LIDAR & 3D Prototypes)','Robotics Instructor at Roboticshala & Technowskola','Mentored Students in Robotics Competitions'],m:'Applied machine learning to autonomous navigation while empowering STEM students through hands-on robotics.'},
   {y:'2025–2026 · Innovation & Leadership',i:['Convenor, Institution\'s Innovation Council (DBU)','Campus Ambassador, Innovation Mission Punjab (Mohali)','Multilingual: Hindi (C1), English (B1), Punjabi (B1)'],m:'Connecting students, faculty, and industry partners to foster campus-wide innovation and mentorship.'}
  ];
  var ns='http://www.w3.org/2000/svg',sv=$('#tsv'),rains=[],fruits=[],blossoms=[],seedEl,ringEl,activeIdx=-1,det=$('#ach-detail'),sproutEl=null;
  function mk(t,a,p){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);(p||sv).appendChild(e);return e}
  function showAchievement(idx){
   if(idx===activeIdx||idx<0){activeIdx=-1;det.classList.remove('v');fruits.concat(blossoms).forEach(function(f){f.classList.remove('on')});return}
   activeIdx=idx;var m=M[idx];
   fruits.forEach(function(f,i){f.classList.toggle('on',i===idx)});
   blossoms.forEach(function(f,i){f.classList.toggle('on',i===idx)});
   det.innerHTML='<div class="top"><h5>'+m.y+'</h5><button class="cls" aria-label="Close achievement">&times;</button></div><ul>'+m.i.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><p>'+m.m+'</p>';
   det.querySelector('.cls').onclick=function(){showAchievement(-1)};
   det.classList.add('v');
  }
  function makeFruit(x,y,type,idx){
   var g=mk('g',{class:'fruit','data-idx':idx,role:'button',tabindex:'0','aria-label':M[idx].y,style:'filter:drop-shadow(0 5px 10px rgba(0,0,0,.35))'});
   mk('circle',{cx:x,cy:y+15,r:23,class:'f-ring'},g);
   mk('path',{d:'M'+x+' '+(y-4)+'Q'+(x+2)+' '+(y+3)+' '+x+' '+(y+6),stroke:'#5C3A21','stroke-width':'2.6',fill:'none','stroke-linecap':'round'},g);
   if(type===0){mk('path',{d:'M'+x+' '+(y+6)+'C'+(x-15)+' '+(y+2)+' '+(x-18)+' '+(y+24)+' '+(x-4)+' '+(y+29)+'C'+x+' '+(y+31)+' '+(x+4)+' '+(y+29)+' '+(x+4)+' '+(y+29)+'C'+(x+18)+' '+(y+24)+' '+(x+15)+' '+(y+2)+' '+x+' '+(y+6)+'Z',fill:'url(#fg0)',stroke:'#881337','stroke-width':'1.2'},g);mk('ellipse',{cx:x-5,cy:y+13,rx:3.4,ry:5.5,fill:'rgba(255,255,255,.5)',transform:'rotate(-20 '+(x-5)+' '+(y+13)+')'},g)}
   else if(type===1){mk('path',{d:'M'+x+' '+(y+5)+'C'+(x+14)+' '+(y+7)+' '+(x+16)+' '+(y+25)+' '+(x+2)+' '+(y+31)+'C'+(x-7)+' '+(y+34)+' '+(x-14)+' '+(y+25)+' '+(x-11)+' '+(y+14)+'C'+(x-9)+' '+(y+7)+' '+(x-3)+' '+(y+5)+' '+x+' '+(y+5)+'Z',fill:'url(#fg1)',stroke:'#92400E','stroke-width':'1.2'},g);mk('ellipse',{cx:x-3,cy:y+14,rx:2.8,ry:5.5,fill:'rgba(255,255,255,.52)',transform:'rotate(-15 '+(x-3)+' '+(y+14)+')'},g)}
   else if(type===2){[[-6.5,12],[6.5,12],[0,18.5],[-5.5,24],[5.5,24],[0,28.5]].forEach(function(o){mk('circle',{cx:x+o[0],cy:y+o[1],r:6.8,fill:'url(#fg2)',stroke:'#4A044E','stroke-width':'1'},g)});mk('circle',{cx:x-2,cy:y+16,r:2.1,fill:'rgba(255,255,255,.52)'},g)}
   else{mk('circle',{cx:x,cy:y+18,r:13.5,fill:'url(#fg3)',stroke:'#9A3412','stroke-width':'1.2'},g);mk('ellipse',{cx:x-4.5,cy:y+13,rx:3.2,ry:5,fill:'rgba(255,255,255,.46)',transform:'rotate(-25 '+(x-4.5)+' '+(y+13)+')'},g)}
   mk('path',{d:'M'+x+' '+(y+4)+'C'+(x+6)+' '+(y-4)+' '+(x+13)+' '+(y-1)+' '+(x+14)+' '+(y+4)+'C'+(x+9)+' '+(y+7)+' '+(x+3)+' '+(y+7)+' '+x+' '+(y+4)+'Z',fill:'#4ADE80',stroke:'#14532D','stroke-width':'.8'},g);
   g.onclick=function(e){e.stopPropagation();showAchievement(idx)};
   g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showAchievement(idx)}};
   return g;
  }
  function drawFlower(p,cx,cy,r,col){
   var fg=mk('g',{transform:'translate('+cx+','+cy+')'},p);
   for(var a=0;a<5;a++){
    var ang=a*72;
    mk('ellipse',{cx:0,cy:-r*.68,rx:r*.42,ry:r*.62,fill:col,transform:'rotate('+ang+')'},fg);
   }
   mk('circle',{cx:0,cy:0,r:r*.26,fill:'#FDE68A'},fg);
  }
  (function buildTree(){
   var defs=mk('defs',{});
   [['fg0','#FCA5A5','#EF4444','#991B1B'],['fg1','#FDE047','#F59E0B','#B45309'],['fg2','#E879F9','#A855F7','#581C87'],['fg3','#FDBA74','#F97316','#C2410C']].forEach(function(fg){
    var r=mk('radialGradient',{id:fg[0],cx:'35%',cy:'30%',r:'70%'},defs);
    mk('stop',{offset:'0%','stop-color':fg[1]},r);mk('stop',{offset:'55%','stop-color':fg[2]},r);mk('stop',{offset:'100%','stop-color':fg[3]},r);
   });
   ringEl=mk('ellipse',{cx:550,cy:588,rx:46,ry:12,class:'water-ring'});
   var seedG=mk('g',{class:'seed'});
   mk('path',{d:'M550 570C538 577 538 594 550 597C562 594 562 577 550 570Z',fill:'#D49B6A',stroke:'#5C3A21','stroke-width':'1.6'},seedG);
   mk('path',{d:'M550 574Q552 583 550 595',stroke:'#5C3A21','stroke-width':'1.3',fill:'none'},seedG);
   seedEl=seedG;
   sproutEl=mk('g',{class:'sprout',style:'transform-origin:550px 576px;transform:scale(0);opacity:0'});
   mk('path',{d:'M550 578Q548 552 550 532',stroke:'#22C55E','stroke-width':'3.5',fill:'none','stroke-linecap':'round'},sproutEl);
   mk('path',{d:'M550 544C538 534 526 538 525 548C535 552 544 550 550 544Z',fill:'#4ADE80'},sproutEl);
   mk('path',{d:'M550 538C562 528 574 532 575 542C565 546 556 544 550 538Z',fill:'#84CC16'},sproutEl);
   /* Localized gentle rain shower directly over the seed */
   for(var r=0;r<16;r++){var rx=488+r*8+(r%3)*3,ry=360+(r%5)*38;rains.push(mk('line',{x1:rx,y1:ry,x2:rx-3,y2:ry+18,class:'rain',style:'animation-delay:'+(r*.06)+'s'}))}

   /* 4 colorful milestone fruits on Light-mode tree; 4 highlighted white flowers on Dark-mode Cherry Blossom tree */
   var fruitSpots=[[255,390],[355,255],[695,245],[785,365]];
   M.forEach(function(m,i){var sp=fruitSpots[i%fruitSpots.length],fg=makeFruit(sp[0],sp[1],i%4,i);fg._s=.72+i*.04;sv.appendChild(fg);fruits.push(fg)});
   var bSpots=[[320,335],[445,215],[615,215],[735,330]];
   M.forEach(function(m,i){
    var sp=bSpots[i],bg=mk('g',{class:'blossom','data-idx':i,role:'button',tabindex:'0','aria-label':m.y,style:'filter:drop-shadow(0 0 12px rgba(255,255,255,.85))'},sv);
    mk('circle',{cx:sp[0],cy:sp[1],r:22,fill:'rgba(255,255,255,.16)',stroke:'#FFFFFF','stroke-width':'1.8'},bg);
    var fl=mk('g',{transform:'translate('+sp[0]+','+sp[1]+')'},bg);
    for(var a=0;a<5;a++)mk('ellipse',{cx:0,cy:-10,rx:5.8,ry:8.8,fill:'#FFFFFF',transform:'rotate('+(a*72)+')'},fl);
    mk('circle',{cx:0,cy:0,r:3.6,fill:'#E2E8F0'},fl);
    bg._s=.72+i*.04;
    bg.onclick=function(e){e.stopPropagation();showAchievement(i)};
    bg.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showAchievement(i)}};
    blossoms.push(bg);
   });
  })();

  /* Subtle B&W snowfall over the Dark-Mode Cherry Blossom tree */
  var fxCv=$('#ach-fx');
  if(fxCv){
   var fxCtx=fxCv.getContext('2d'),fW=0,fH=0;
   var snow=Array.from({length:44},function(){return{x:Math.random(),y:Math.random(),r:.9+Math.random()*1.4,vy:.00035+Math.random()*.00055,vx:(Math.random()-.5)*.00025,al:.18+Math.random()*.28,ph:Math.random()*6.28}});
   function fxSize(){var d=devicePixelRatio||1;fW=ach.clientWidth;fH=ach.clientHeight;fxCv.width=fW*d;fxCv.height=fH*d;fxCtx.setTransform(d,0,0,d,0,0)}
   fxSize();addEventListener('resize',fxSize);
   (function fxLoop(now){
    fxCtx.clearRect(0,0,fW,fH);
    if(root.dataset.theme==='dark'&&!RM){
     snow.forEach(function(fl){
      fl.x+=fl.vx+Math.sin(now*.0007+fl.ph)*.00018;fl.y+=fl.vy;
      if(fl.y>1){fl.y=-.02;fl.x=Math.random()}
      if(fl.x<0)fl.x=1;if(fl.x>1)fl.x=0;
      fxCtx.fillStyle='rgba(255,255,255,'+fl.al.toFixed(2)+')';
      fxCtx.beginPath();fxCtx.arc(fl.x*fW,fl.y*fH,fl.r,0,6.28);fxCtx.fill();
     });
    }
    requestAnimationFrame(fxLoop);
   })(0);
  }

  var playing=false,raf;
  function cl(x){return Math.max(0,Math.min(1,x))}
  function setP(p){
   var rainOn=p>0&&p<.32,seedOn=p>=.02&&p<.26,waterOn=p>=.08&&p<.34;
   rains.forEach(function(r){r.classList.toggle('on',rainOn)});
   seedEl.classList.toggle('on',seedOn);ringEl.classList.toggle('on',waterOn);
   if(sproutEl){var sp=p>=.14?cl((p-.14)/.16):0,spFade=p>.36?1-cl((p-.36)/.14):1;sproutEl.style.transform='scale('+sp.toFixed(3)+')';sproutEl.style.opacity=(sp*spFade).toFixed(2)}
   var rt=$('#real-tree'),sk=$('#sakura-tree'),tg=p>=.22?cl((p-.22)/.66):0,topPct=(1-tg)*100,sc=.28+.72*tg;
   [rt,sk].forEach(function(el){
    if(!el)return;
    el.style.opacity=cl(tg*3).toFixed(2);
    el.style.clipPath='inset('+topPct.toFixed(1)+'% 0 0 0)';
    el.style.transform='scale('+sc.toFixed(3)+')';
   });
   fruits.forEach(function(f){f.classList.toggle('v',p>=f._s)});
   blossoms.forEach(function(f){f.classList.toggle('v',p>=f._s)});
   $('#pc').textContent=Math.round(p*100);
  }
  function playGrowth(){if(playing)cancelAnimationFrame(raf);if(RM){setP(1);return}playing=true;var t0=performance.now();setP(0.01);
   (function s(t){var p=cl((t-t0)/6800);setP(p);if(p<1&&playing)raf=requestAnimationFrame(s);else playing=false})(t0)}
  if($('#play'))$('#play').onclick=playGrowth;
  if($('#view-tog'))$('#view-tog').onclick=function(){var w=$('#tree-wrap'),on=w.classList.toggle('corner');this.setAttribute('aria-pressed',on);this.title=on?'Full-Page Tree':'Corner View';if(on&&activeIdx<0&&M.length)showAchievement(0)};
  if('IntersectionObserver'in window){new IntersectionObserver(function(es){if(es[0].isIntersecting){playGrowth()}else{if(playing)cancelAnimationFrame(raf);playing=false;setP(0)}},{threshold:.20}).observe(ach)}else{playGrowth()}
 }

 /* 5. CONTACT & RESUME MODAL */
 var svs=$('#svs');
 if(svs){
  var SV=[
   ['web','Website Dev','MERN, HTML/CSS, Node, Spring'],
   ['mob','Mobile App','Android & cross-platform'],
   ['srv','AI & Security','Python, ML, LIDAR & Forensics'],
   ['cu','Something else','Custom project or mentorship']
  ],sel=0;
  SV.forEach(function(s,i){
   var b=document.createElement('button');b.className='card sv';b.setAttribute('role','radio');
   b.innerHTML='<svg class="i"><use href="#'+s[0]+'"/></svg><div><b>'+s[1]+'</b><span>'+s[2]+'</span></div><em><svg class="i"><use href="#ck"/></svg></em>';
   b.onclick=function(){sel=i;upd()};svs.appendChild(b);
  });
  function upd(){
   $$('.sv').forEach(function(b,i){b.setAttribute('aria-checked',i===sel)});
   var t='Hi! I\'m interested in: '+SV[sel][1]+'.\n\n'+($('#msg').value||'');
   $('#wa').href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t);
   $('#em').href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Project enquiry: '+SV[sel][1])+'&body='+encodeURIComponent(t);
  }
  $('#msg').oninput=upd;upd();
 }
 var m=$('#res-modal');
 if(m){
  var f=$('#res-form'),err=$('#r-err'),ok=$('#r-ok'),ph=$('#r-phone'),ct=$('#r-country'),hint=$('#r-ph-hint'),sub=$('#r-sub');
  var RESUME_TEXT='LUXMAN KUMAR — Cybersecurity & Digital Forensics | Senior Full Stack Developer (MERN Stack)\nCurrently @ BizBein Innovations Pvt. Ltd., Zirakpur (Oct 2026 – Present)\nLocation: Ludhiana / Zirakpur, Punjab | Phone: +91 9780387265 | Email: luxmankumar628@gmail.com\nGitHub: github.com/mraadrsh45 | LinkedIn: linkedin.com/in/luxman-kumar\nEducation: B.Tech Computer Science, Desh Bhagat University (Graduating June 2027)\nSkills: MERN Stack (MongoDB, Express, React, Node.js), Python, Spring, Java, C/C++, Cybersecurity, Digital Forensics, Kali Linux, Machine Learning, NumPy, Robotics, Graphic Designing.';
  var THX_SVG='<div class="thx-anim" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="34" fill="rgba(56,189,248,.14)" stroke="#38BDF8" stroke-width="2"/><rect x="18" y="26" width="44" height="30" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/><path d="M19 28l21 16 21-16" stroke="#F4663F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="57" cy="24" r="10" fill="#22C55E"/><path d="M52.5 24l3 3 6-6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path class="sp" d="M16 18l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FBBF24"/><path class="sp" d="M66 56l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#F4663F"/></svg></div>';
  function cInfo(){var p=ct.value.split('|'),lbl=ct.options[ct.selectedIndex].text;return{code:p[0],len:+p[1],lbl:lbl}}
  function syncCountry(){var c=cInfo();ph.maxLength=c.len;ph.placeholder=c.len+'-digit number (optional)';ph.value=ph.value.replace(/\D/g,'').slice(0,c.len);hint.textContent='Optional · Enter '+c.len+' digits for '+c.lbl}
  ct.onchange=syncCountry;syncCountry();
  $('#open-res').onclick=function(){m.classList.add('open');ok.style.display='none';f.style.display='block';err.textContent=''};
  $('#cls-res').onclick=function(){m.classList.remove('open')};
  m.onclick=function(e){if(e.target===m)m.classList.remove('open')};
  ph.oninput=function(){this.value=this.value.replace(/\D/g,'').slice(0,cInfo().len)};
  function showThanks(sentOk,co,em,fullPhone,mailUrl){
   f.style.display='none';ok.style.display='block';
   var note=sentOk
    ?'Your details (<b>'+co+'</b> · '+fullPhone+') were sent to <b>'+EMAIL+'</b>, and Luxman\'s resume has been sent to <b>'+em+'</b>.'
    :'Please click <b>Send via Email App</b> below to deliver your details to <b>'+EMAIL+'</b> (direct web delivery requires live HTTPS hosting), or download the resume directly.';
   ok.innerHTML='<div class="thx-card">'+THX_SVG+'<h4>Thanks for visiting my portfolio!</h4><p>'+note+'</p><div class="res-actions"><button type="button" class="pri" id="dl-res">Download Resume (.txt)</button>'+(sentOk?'':'<a href="'+mailUrl+'">Send via Email App</a>')+'</div></div><pre class="mono" style="white-space:pre-wrap;margin-top:12px;padding:12px;border-radius:10px;background:rgba(11,19,43,.7);border:1px solid var(--cb);color:#E2E8F0;line-height:1.5">'+RESUME_TEXT+'</pre>';
   $('#dl-res').onclick=function(){var a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(RESUME_TEXT);a.download='Luxman_Kumar_Resume.txt';a.click()};
  }
  f.onsubmit=function(e){
   e.preventDefault();err.textContent='';
   var c=cInfo(),p=ph.value.trim(),em=$('#r-email').value.trim(),co=$('#r-comp').value.trim(),ty=$('#r-type').value;
   if(p&&(p.length!==c.len||/^(\d)\1+$/.test(p))){err.textContent='Please enter a valid '+c.len+'-digit number for '+c.lbl+', or leave it blank.';ph.focus();return}
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';$('#r-email').focus();return}
   if(co.length<2){err.textContent='Please enter your company name.';$('#r-comp').focus();return}
   if(!ty){err.textContent='Please select a company category.';$('#r-type').focus();return}
   var fullPhone=p?c.code+' '+p:'Not provided';
   var mailUrl='mailto:'+EMAIL+'?subject='+encodeURIComponent('Resume Request from '+co)+'&body='+encodeURIComponent('Phone: '+fullPhone+'\nEmail: '+em+'\nCompany: '+co+' ('+ty+')\n\nPlease send Luxman Kumar\'s resume.');
   if(location.protocol==='file:'){showThanks(false,co,em,fullPhone,mailUrl);return}
   sub.disabled=true;sub.textContent='Sending...';
   fetch('https://formsubmit.co/ajax/'+EMAIL,{
    method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({phone:fullPhone,email:em,company:co,company_type:ty,_replyto:em,_captcha:'false',_template:'table',_subject:'Resume Request: '+co,_autoresponse:RESUME_TEXT})
   }).then(function(r){return r.json().then(function(d){if(!r.ok||d.success==='false'||d.success===false)throw new Error(d.message||'Send failed');return d})}).then(function(){
    showThanks(true,co,em,fullPhone,mailUrl);
   }).catch(function(){
    showThanks(false,co,em,fullPhone,mailUrl);
   }).finally(function(){sub.disabled=false;sub.textContent='Send & Receive Resume'});
  };
 }
})();
