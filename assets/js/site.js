/* Portfolio Dekadisk : bulles, fiches et mini-jeu.
   Les données viennent de window.SITE, généré par Jekyll depuis _projects/ (voir _includes/site-data.html). */
{
const C={job:'--acc',academic:'--acc',personal:'--acc'};
const K={job:'Emploi',academic:'Projet académique',personal:'Projet personnel'};
const {items,techs}=window.SITE;
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const col=t=>css(C[t]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const views={
 all:{l:'Tous les projets',f:()=>items},
 jobs:{l:'Précédents emplois',f:()=>items.filter(i=>i.t=='job')},
 games:{l:'Tous mes jeux',f:()=>items.filter(i=>i.game)},
 solo:{f:()=>[{id:'solo',n:'',w:100,solo:true,tech:[]}]}};
const svg=document.getElementById('g'),NS='http://www.w3.org/2000/svg';
let W=svg.clientWidth,H=svg.clientHeight,N=[],view='all',listView='all';
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const defs=el('defs',{},svg),gn=el('g',{},svg);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let t0=0;
const scale=()=>Math.max(.75,Math.min(1.75,W/730));
/* Téléphone : liste par défaut, le jeu se lance en touchant le titre. */
const phoneQ=matchMedia('(max-width:700px), (hover:none) and (pointer:coarse) and (max-height:500px)'),phone=()=>phoneQ.matches;
let play=false;const again=()=>phone()?'Touchez ✸ pour recommencer':'Appuyez sur Espace pour recommencer';
const sim=d3.forceSimulation([])
 .force('charge',d3.forceManyBody().strength(-30))
 .force('collide',d3.forceCollide(n=>n.r+34).strength(.9))
 .force('x',d3.forceX(()=>W/2).strength(.025))
 .force('y',d3.forceY(()=>H/2).strength(.06))
 .on('tick',()=>{N.forEach(n=>{const m=Math.max(n.r,70);n.x=Math.max(m+8,Math.min(W-m-8,n.x));n.y=Math.max(n.r+12,Math.min(H-n.r-28,n.y))});draw()});
function draw(){N.forEach(n=>{n.oy=still?0:Math.sin(t0/900+n.ph)*5;n.el.setAttribute('transform',`translate(${n.x},${n.y+n.oy})`)})}
{const fl=t=>{t0=t;draw();step();if(typeof game=='function')game();requestAnimationFrame(fl)};requestAnimationFrame(fl)}
const kick=a=>{sim.alpha(Math.max(sim.alpha(),a)).restart()};
function pix(r,seed){const P=4,c=Math.ceil((r+P*3)/P),h=(i,j)=>{const v=Math.sin(i*127.1+j*311.7+seed*74.7)*43758.5;return v-Math.floor(v)};
 const s1=seed*1.7,s2=seed*3.1,k1=3+Math.floor(seed*7)%4,k2=7+Math.floor(seed*13)%5,edge=a=>r-P*Math.max(0,Math.min(1,Math.round(.2+.55*Math.sin(a*k1+s1)+.35*Math.sin(a*k2+s2))));
 const o={disc:'',d:'',m:'',l:'',h1:'',h2:'',night:'',lit:'',cr:''};
 for(let j=-c;j<c;j++){let x0=null;for(let i=-c;i<=c;i++){const x=i*P,y=j*P,cx=x+P/2,cy=y+P/2,d=Math.hypot(cx,cy),a=Math.atan2(cy,cx),e=edge(a),inn=d<e&&i<c;
  if(inn&&x0===null)x0=x;if((!inn||i==c)&&x0!==null){o.disc+=`M${x0} ${y}H${x}V${y+P}H${x0}Z`;x0=null}
  const sq=`M${x} ${y}h${P}v${P}h${-P}Z`,t=(cx+cy)/Math.SQRT2/r,q=h(i,j);
  if(d<e&&d>=e-P*2){if(t<-.55&&q<.6)o.l+=sq;else if(t>.35||q<.22)o.d+=sq;else if(q>.86)o.l+=sq;else o.m+=sq}
  else if(d>=e&&d<e+P)o.h1+=sq;else if(d>=e+P&&d<e+P*2&&q<.6)o.h2+=sq;
  else if(d<e-P*2){if(t>.25&&((i+j)%2==0||t>.5))o.night+=sq;else if(d<r*.8&&q>.985)o.cr+=sq}}}
 return o}
function build(){
 const old=Object.fromEntries(N.map(n=>[n.id,n]));
 gn.innerHTML='';defs.innerHTML='';
 N=views[view].f().map((i,k,arr)=>{const o=old[i.id],a=k/arr.length*Math.PI*2;return{id:i.id,n:i.n,r:i.w*(i.solo?Math.min(.7,W/560):scale()),it:i,ph:o?o.ph:Math.random()*6.28,x:o?o.x:W/2+Math.cos(a)*W*.35,y:o?o.y:H/2+Math.sin(a)*H*.35}});
 N.forEach(n=>{
  const g=n.el=el('g',{class:'nd',tabindex:0,role:'button','aria-label':n.n},gn),img=n.it.img,inner=el('g',{},g);
  const pp=pix(n.r,[...n.id].reduce((a,c)=>a+c.charCodeAt(0),0)%97/97+.13);
  if(img){el('clipPath',{id:'c'+n.id},defs).appendChild(el('path',{d:pp.disc}));el('image',{href:img,x:-n.r*1.9,y:-n.r,height:n.r*2,width:n.r*3.8,'clip-path':`url(#c${n.id})`,preserveAspectRatio:'xMidYMid slice'},inner)}
  if(!img)el('path',{d:pp.disc,fill:n.it.tool?'var(--panel)':css('--acc')},inner);
  const pl=(d,f,o)=>el('path',{d,fill:f,'fill-opacity':o||1,'shape-rendering':'crispEdges'},inner);pl(pp.night,'#000',.42);pl(pp.cr,'#000',.35);pl(pp.h2,css('--acc'),.12);pl(pp.h1,css('--acc'),.3);pl(pp.d,'#1d7a43');pl(pp.m,css('--acc'));pl(pp.l,'#a8f7c6');
  if(n.it.tool){const t=el('text',{y:5,class:'in'},inner);t.textContent=n.n}
  else if(n.n){el('text',{y:n.r+17},inner).textContent=n.n}
  g.addEventListener('pointerdown',e=>{e.preventDefault();drag=n;moved=0;p0=pt(e);n.fx=n.x;n.fy=n.y;svg.setPointerCapture(e.pointerId);e.stopPropagation()});
  g.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();open(n.it)}});
 });
 if(hero.on){const h=N.find(n=>n.id==hero.on.id);if(h)hero.on=h}if(hero.last){const h=N.find(n=>n.id==hero.last.id);if(h)hero.last=h}
 sim.nodes(N);sim.alpha(1).restart();if(still){sim.stop();sim.tick(300);draw()}
 if(!play){document.getElementById('list').innerHTML=views[view].f().map(i=>`<li><button data-id="${esc(i.id)}"><span class="th"${i.img?` style="background-image:url('${esc(i.img)}')"`:''}></span><span class="tx"><b>${esc(i.n)}</b><small>${esc(i.d)}</small></span></button></li>`).join('');
  document.querySelectorAll('#list button').forEach(b=>b.onclick=()=>open(items.find(x=>x.id==b.dataset.id)))}
 document.querySelectorAll('.views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==view));
 close();
}
let drag=null,moved=0,p0=[0,0],skip=0;
const pt=e=>{const r=svg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
svg.addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=pt(e);moved=Math.max(moved,Math.abs(x-p0[0])+Math.abs(y-p0[1]));if(moved>5&&!(started&&!dead)){drag.fx=x;drag.fy=y;kick(.3)}});
svg.addEventListener('pointerup',()=>{if(!drag)return;const n=drag;drag=null;n.fx=n.fy=null;skip=1;if(moved<=5)open(n.it)});
svg.addEventListener('pointercancel',()=>{if(drag){drag.fx=drag.fy=null;drag=null}});
svg.addEventListener('click',e=>{if(skip){skip=0;return}if(e.target==svg)close()});
const pan=document.getElementById('pan');document.body.appendChild(pan);
function open(i){
 if(i.solo)return;
 N.forEach(n=>n.el.classList.toggle('dim',n.it!=i));
 if(i.tool){
  pan.innerHTML=`<div class="tb"><span>Outil</span><button class="x" aria-label="Fermer">×</button></div><div class="in"><h3>${esc(i.n)}</h3><div class="d">Utilisé dans ${i.uses.length} projet${i.uses.length>1?'s':''}</div><ul class="uses">${i.uses.map(u=>`<li><a href="#" data-id="${esc(u.id)}">${esc(u.n)}</a></li>`).join('')}</ul></div>`;
  pan.querySelectorAll('.uses a').forEach(a=>a.onclick=e=>{e.preventDefault();open(items.find(x=>x.id==a.dataset.id))});
 }else{
  pan.innerHTML=`<div class="tb"><span>${K[i.t]}</span><button class="x" aria-label="Fermer">×</button></div>${i.img?`<div class="ph"><canvas data-src="${esc(i.img)}" aria-hidden="true"></canvas></div>`:''}<div class="in"><h3>${esc(i.n)}</h3><div class="d">${esc(i.d)}</div>
 <div class="tags">${i.tech.map(t=>`<span>${esc(techs[t])}</span>`).join('')}</div>
 ${i.video?`<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(i.video)}${i.vstart?'?start='+(+i.vstart):''}" title="Vidéo : ${esc(i.n)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`:''}
 <div class="body">${i.html}</div>
 ${i.url?`<p><a href="${esc(i.url)}" target="_blank" rel="noopener">Voir le projet</a></p>`:''}</div>`;
  pan.querySelectorAll('.body img').forEach(m=>{m.loading='lazy';m.decoding='async'});
 }
 pan.querySelectorAll('canvas[data-src]').forEach(c=>{const im=new Image();im.onload=()=>{c.width=120;c.height=68;const x=c.getContext('2d');x.imageSmoothingEnabled=true;const r=Math.max(120/im.width,68/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,(120-w)/2,(68-h)/2,w,h)};im.src=c.dataset.src});pan.classList.add('open');document.body.classList.add('reading');pan.querySelector('.x').onclick=close;
}
function close(){pan.classList.remove('open');document.body.classList.remove('reading');N.forEach(n=>n.el.classList.remove('dim'))}
document.getElementById('views').innerHTML=Object.entries(views).filter(([k])=>k!='solo').map(([k,v])=>`<button data-v="${k}" aria-pressed="false">${v.l}</button>`).join('');
document.querySelectorAll('.views button').forEach(b=>b.onclick=()=>{view=listView=b.dataset.v;build()});
const cv={open:false};
/* personnage */
const HEAD=["...kkkk...","..kwwwwk..",".kwwwwwwk.",".kwwkaaak.",".kwwkaaak.","..kwwwwk.."];
const BODY=[".kkwwwwkk.","kwkwwwwkwk","kkkwwwwkkk"];
const SP={idle:[...HEAD,...BODY,"..kwkkwk..","..kgk.kgk.","..kkk.kkk."],
 w1:[...HEAD,".kkwwwwkk.","kwkwwwwk..","kkkwwwwkwk","..kwwwwkk.",".kgk..kgk.",".kkk..kkk."],
 w2:[...HEAD,...BODY,"..kwkkwk..","...kggk...","...kkkk..."],
 w3:[...HEAD,".kkwwwwkk.","..kwwwwkwk","kwkwwwwkkk",".kkwwwwk..","kgk....kgk","kkk....kkk"],
 jump:[...HEAD,"kwkwwwwkwk","kkkwwwwkkk","..kwwwwk..","..kwkkwk..",".kgk..kgk.","kkk....kkk"]};
const CYC=['w1','w2','w3','w2'];
const PX=2,hg=el('g',{id:'hero','shape-rendering':'crispEdges'},svg),fr={};
for(const f in SP){fr[f]=el('g',{transform:`translate(${-5*PX},${-12*PX})`},hg);SP[f].forEach((row,y)=>[...row].forEach((c,x)=>{if(c!='.')el('rect',{x:x*PX,y:y*PX,width:PX+.2,height:PX+.2,class:'p'+c},fr[f])}))}
const hero={on:null,th:-Math.PI/2,x:0,y:0,vx:0,vy:0,face:1,t:0,last:null,grace:0,air:0,ang:0,hold:0,jx:0,jy:0},keys={};
const cpos=n=>[n.x,n.y+(n.oy||0)];
function land(n){const[cx,cy]=cpos(n);hero.on=n;hero.last=n;hero.th=Math.atan2(hero.y-cy,hero.x-cx);hero.vx=hero.vy=0;hero.air=0;hero.hold=0}
function spawn(){const n=hero.last&&N.includes(hero.last)?hero.last:N.reduce((a,b)=>b.r>a.r?b:a,N[0]);if(n){hero.on=n;hero.last=n;hero.th=-Math.PI/2;hero.vx=hero.vy=0;hero.air=0;hero.ang=0}}
function step(){
 if(!N.length)return;
 if(!hero.on&&!hero.air)spawn();
 if(hero.on&&!N.includes(hero.on))spawn();
 const dir=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0);
 let ux,uy,frame='idle';
 if(hero.on){
  const n=hero.on,[cx,cy]=cpos(n);
  if(dir){hero.th+=dir*1.6/n.r;hero.face=dir;hero.t++;frame=CYC[(hero.t>>3)%4]}else hero.t=0;
  ux=Math.cos(hero.th);uy=Math.sin(hero.th);hero.x=cx+ux*(n.r+1.5);hero.y=cy+uy*(n.r+1.5);
  if(keys.jump){keys.jump=0;const tx=-uy,ty=ux;hero.vx=ux*3+tx*dir*1.2;hero.vy=uy*3+ty*dir*1.2;hero.jx=ux;hero.jy=uy;hero.hold=12;hero.on=null;hero.air=1;hero.grace=10}
 }else{
  frame='jump';let best=null,bd=1e9;
  for(const n of N){const[cx,cy]=cpos(n),surf=Math.hypot(cx-hero.x,cy-hero.y)-n.r;if(surf<bd){bd=surf;best=n}}
  const[bx,by]=cpos(best);ux=hero.x-bx;uy=hero.y-by;const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;
  const g=.26*Math.min(1,best.r/ul*1.4);let ax=-ux*g,ay=-uy*g;
  if(hero.hold>0&&keys.held){ax+=hero.jx*.28;ay+=hero.jy*.28;hero.hold--}else hero.hold=0;
  if(dir){ax+=-uy*dir*.07;ay+=ux*dir*.07;hero.face=dir}
  hero.vx=(hero.vx+ax)*.99;hero.vy=(hero.vy+ay)*.99;hero.x+=hero.vx;hero.y+=hero.vy;hero.air++;hero.grace--;
  for(const n of N){const[cx,cy]=cpos(n);if(Math.hypot(hero.x-cx,hero.y-cy)<=n.r+1.5&&(n!=hero.last||hero.grace<=0)){land(n);break}}
  if(hero.air>480||hero.x<-80||hero.x>W+80||hero.y<-80||hero.y>H+80)spawn();
 }
 const target=Math.atan2(uy,ux)*180/Math.PI+90;let d=((target-hero.ang)%360+540)%360-180;
 hero.ang+=d*(hero.on?(hero.air?1:.35):.06);
 for(const f in fr)fr[f].style.display=f==frame?'':'none';
 const bob=frame=='w2'?PX:0;
 hg.setAttribute('transform',`translate(${hero.x},${hero.y}) rotate(${hero.ang}) translate(0,${bob}) scale(${hero.face},1)`);
}
addEventListener('keydown',e=>{if(phone()&&!play||e.altKey||e.ctrlKey||e.metaKey)return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||cv.open)return;
 if(e.key=='ArrowLeft'||e.key=='ArrowRight'){keys[e.key]=1;e.preventDefault()}
 else if(e.key==' '||e.key=='ArrowUp'){if(a&&a!=document.body&&a.blur)a.blur();if(!e.repeat){keys.jump=1;keys.held=1}e.preventDefault()}});
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button,a,.nd');if(t&&e.detail>0&&t.blur)t.blur()},true);
addEventListener('keyup',e=>{keys[e.key]=0;if(e.key==' '||e.key=='ArrowUp')keys.held=0});
addEventListener('blur',()=>{keys.ArrowLeft=keys.ArrowRight=keys.held=keys.fire=0});
/* audio */
let AC=null,master=null,musicOn=false,muted=false;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.8;master.connect(AC.destination)}catch(e){}}if(AC&&AC.state=='suspended')AC.resume();return AC}
function music(){if(musicOn||!ac())return;musicOn=true;const t=AC.currentTime,bus=AC.createGain();bus.gain.value=0;bus.gain.linearRampToValueAtTime(.22,t+6);
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const dl=AC.createDelay(2),fb=AC.createGain();dl.delayTime.value=.9;fb.gain.value=.55;
 bus.connect(lp);lp.connect(master);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(master);
 [55,82.4,110.3,164.8].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type=i%2?'triangle':'sine';o.frequency.value=f;o.detune.value=(i-1.5)*6;g.gain.value=.18;l.frequency.value=.05+i*.03;lg.gain.value=.12;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(bus);o.start();l.start()});
 const sc=[220,246.9,293.7,329.6,392,440,587.3];
 const note=()=>{if(!AC)return;const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=sc[Math.floor(Math.random()*sc.length)]*(Math.random()<.3?2:1);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.09,n+1.2);g.gain.exponentialRampToValueAtTime(.0001,n+6);o.connect(g);g.connect(bus);o.start(n);o.stop(n+6.2);setTimeout(note,2500+Math.random()*4000)};setTimeout(note,3000)}
function pew(){if(!ac())return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(1400,t);o.frequency.exponentialRampToValueAtTime(180,t+.16);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(master);o.start(t);o.stop(t+.2)}
let NB=null;function noise(){if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
function boom(big){if(!ac())return;const t=AC.currentTime,n=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),d=big?.9:.35;n.buffer=noise();f.type='lowpass';f.frequency.setValueAtTime(big?2400:3200,t);f.frequency.exponentialRampToValueAtTime(80,t+d);g.gain.setValueAtTime(big?.7:.3,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f);f.connect(g);g.connect(master);n.start(t);n.stop(t+d);
 if(big){const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(28,t+.5);og.gain.setValueAtTime(.6,t);og.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(og);og.connect(master);o.start(t);o.stop(t+.65)}}
const snd=document.getElementById('snd');snd.onclick=()=>{muted=!muted;snd.setAttribute('aria-pressed',!muted);snd.setAttribute('aria-label',muted?'Activer le son':'Couper le son');if(master)master.gain.value=muted?0:.8;if(!muted){ac();if(started)music()}};
/* tremblement */
let shake=0;const shk=[document.querySelector('header'),document.getElementById('graphe')];
function doShake(){if(shake>.3&&!still){const x=(Math.random()-.5)*shake,y=(Math.random()-.5)*shake;shk.forEach(e=>e.style.transform=`translate(${x}px,${y}px)`);shake*=.88}else if(shake){shake=0;shk.forEach(e=>e.style.transform='')}}
/* astéroïdes */
const space=document.getElementById('space'),ag=el('g',{'shape-rendering':'crispEdges'},space),bg=el('g',{},space),pg=el('g',{'shape-rendering':'crispEdges'},space);
let ox=0,oy=0;const wpos=n=>{const[x,y]=cpos(n);return[x+ox,y+oy]};
const AST=[],BUL=[],PRT=[],hpr=document.getElementById('hpr'),hpw=+hpr.getAttribute('width'),hud=document.getElementById('hud'),over=document.getElementById('over');
let hp=100,score=0,started=false,nextA=360,cool=0,dead=false,ft=0;
function setHp(v){hp=Math.max(0,Math.min(100,v));hpr.setAttribute('width',hpw*hp/100);if(hp<=0&&!dead){dead=true;for(const a of AST){burst(a.x,a.y,8);a.el.remove()}AST.length=0;const sec=Math.floor(ft/60),tot=sec*10+score*100;over.innerHTML=`<div>Le portfolio a été pulvérisé.<br><span style="font-size:44px;color:var(--acc)">${tot} pts</span><br><small>${sec} s de survie × 10 + ${score} astéroïde${score>1?'s':''} détruit${score>1?'s':''} × 100</small><br><small>${again()}</small></div>`;over.classList.add('on')}}
function burst(x,y,n,cls){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1+Math.random()*3;PRT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:24+Math.random()*16,el:el('rect',{width:3,height:3,class:'prt'+(cls?' '+cls:'')},pg)})}}
function spawnAst(){
 if(!N.length)return;const t=N[Math.floor(Math.random()*N.length)],side=Math.floor(Math.random()*4),m=30;
 const VW=innerWidth,VH=innerHeight,x=side==0?-m:side==1?VW+m:Math.random()*VW,y=side==2?-m:side==3?VH+m:Math.random()*VH;
 const K=Math.min(1,ft/7200),q=Math.random(),cls=q<.55-.25*K?0:q<.9-.3*K?1:2,sz=[7,10,14][cls],P=3.5,g=el('g',{class:'ast'},ag);
 {const R=sz/2,ph=[Math.random()*6.28,Math.random()*6.28,Math.random()*6.28],am=.08+cls*.045,rad=a=>R*(1-am+am*(Math.sin(a*2+ph[0])*.5+Math.sin(a*3+ph[1])*.35+Math.sin(a*5+ph[2])*.25)),cr=[];
  for(let k=0;k<cls*2+1;k++){const a=Math.random()*6.28,d=Math.random()*R*.55;cr.push([Math.cos(a)*d,Math.sin(a)*d,.8+Math.random()*(R*.22)])}
  for(let i=0;i<sz;i++)for(let j=0;j<sz;j++){const dx=i-(sz-1)/2,dy=j-(sz-1)/2,d=Math.hypot(dx,dy),e=rad(Math.atan2(dy,dx));if(d>e)continue;
   const t=(dx+dy)/Math.SQRT2/R,q=Math.random();let sh='';
   const c=cr.find(([cx,cy,r])=>Math.hypot(dx-cx,dy-cy)<r);
   if(c){const o=(dx-c[0]+dy-c[1]);sh=o<-.4?'d':o>.6?'l':'k'}
   else if(d>e-1.2)sh=t<-.2?'l':t>.2?'d':(q<.5?'':'d');
   else sh=q<.18?'d':q<.3?'l':q<.38?'k':(t>.45?'d':'');
   el('rect',{x:dx*P-P/2,y:dy*P-P/2,width:P+.2,height:P+.2,class:sh},g)}}
 AST.push({x,y,t,r:sz*P/2+2,hp:cls==2?2:1,sp:(.35+Math.random()*.25+K*.45)*[1,.85,.7][cls],rot:0,vr:(Math.random()-.5)*4,el:g});
}
function fire(){if(cool>0||!hero.on||dead)return;cool=14;pew();const ux=Math.cos(hero.th),uy=Math.sin(hero.th),x=hero.x+ox+ux*18,y=hero.y+oy+uy*18;BUL.push({x,y,vx:ux*7,vy:uy*7,l:400,el:el('rect',{width:3,height:7,class:'bul',transform:''},bg),a:Math.atan2(uy,ux)*180/Math.PI+90})}
function game(){
 {const R=svg.getBoundingClientRect();ox=R.left;oy=R.top}doShake();if(cool>0)cool--;if(keys.fire)fire();
 if(started&&!dead){ft++;if(ft%30==0)showScore();if(--nextA<=0){spawnAst();if(Math.random()<Math.min(1,ft/7200)*.2)spawnAst();const k=Math.min(1,ft/7200);nextA=480-300*k+Math.random()*(180-80*k)}}
 for(let i=AST.length-1;i>=0;i--){const a=AST[i];if(!N.includes(a.t))a.t=N[0];const[cx,cy]=wpos(a.t),dx=cx-a.x,dy=cy-a.y,d=Math.hypot(dx,dy)||1;
  a.x+=dx/d*a.sp;a.y+=dy/d*a.sp;a.rot+=a.vr;a.el.setAttribute('transform',`translate(${a.x},${a.y}) rotate(${a.rot})`);
  for(const n of N){const[px,py]=wpos(n);if(Math.hypot(px-a.x,py-a.y)<=n.r+a.r*.5){burst(a.x,a.y,14);a.el.remove();AST.splice(i,1);setHp(hp-10);boom(true);shake=14;break}}}
 for(let i=BUL.length-1;i>=0;i--){const b=BUL[i];b.x+=b.vx;b.y+=b.vy;b.l--;b.el.setAttribute('transform',`translate(${b.x},${b.y}) rotate(${b.a}) translate(-1.5,-3.5)`);
  let hit=b.l<=0||b.x<-20||b.y<-20||b.x>innerWidth+20||b.y>innerHeight+20;
  for(let j=AST.length-1;j>=0&&!hit;j--){const a=AST[j];if(Math.hypot(a.x-b.x,a.y-b.y)<a.r+4){hit=true;if(--a.hp>0){burst(b.x,b.y,5,'g');boom(false);a.el.style.opacity=.6;setTimeout(()=>a.el.style.opacity='',120)}else{burst(a.x,a.y,a.r>20?18:10,'g');a.el.remove();AST.splice(j,1);boom(false);score++;showScore()}}}
  if(!hit)for(const n of N){const[cx,cy]=wpos(n);if(Math.hypot(cx-b.x,cy-b.y)<n.r){hit=true;break}}
  if(hit){b.el.remove();BUL.splice(i,1)}}
 for(let i=PRT.length-1;i>=0;i--){const p=PRT[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.94;p.vy*=.94;p.l--;p.el.setAttribute('x',p.x);p.el.setAttribute('y',p.y);p.el.setAttribute('opacity',Math.min(1,p.l/15));if(p.l<=0){p.el.remove();PRT.splice(i,1)}}
}
function showScore(){hud.textContent=(Math.floor(ft/60)*10+score*100)+' pts'}
function restart(){for(const a of AST)a.el.remove();AST.length=0;dead=false;over.classList.remove('on');score=0;ft=0;showScore();setHp(100);nextA=360}
addEventListener('keydown',e=>{if(phone()&&!play||e.altKey||e.ctrlKey||e.metaKey||cv.open)return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key)){started=true;if(!muted)music()}
 if(e.key=='ArrowDown'){e.preventDefault();fire()}
 if(dead&&e.key==' '){restart();keys.jump=0}});
/* mode jeu sur téléphone */
const pad=document.getElementById('pad');
function startPlay(){if(play||!phone())return;play=true;close();document.body.classList.add('play');view='solo';build();hero.on=hero.last=null;restart();started=true;if(!muted){ac();music()}}
function stopPlay(){if(!play)return;play=false;restart();started=false;hud.textContent='';for(const b of BUL)b.el.remove();BUL.length=0;
 keys.ArrowLeft=keys.ArrowRight=keys.fire=0;document.body.classList.remove('play');view=listView;build();if(AC&&AC.state=='running')AC.suspend()}
const logo=document.querySelector('header h1');logo.addEventListener('click',()=>{if(phone())startPlay()});
phoneQ.addEventListener('change',()=>{if(!phone())stopPlay()});
pad.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('on');
  if(k=='quit'){stopPlay();return}if(k=='fire'&&dead){restart();return}keys[k]=1});
 const up=()=>{if(!b.classList.contains('on'))return;b.classList.remove('on');keys[k]=0;if(!muted&&play)ac()};
 ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,up));
 b.addEventListener('contextmenu',e=>e.preventDefault())});
/* étoiles */
{const c=document.getElementById('stars'),x=c.getContext('2d');let st=[];
 const mk=()=>{const w=c.width=innerWidth,h=c.height=innerHeight;st=Array.from({length:Math.round(w*h/2600)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()<.08?1.6:Math.random()*.9+.3,p:Math.random()*6.28,s:.5+Math.random()*1.5}))};
 const paint=t=>{x.clearRect(0,0,c.width,c.height);for(const s of st){x.globalAlpha=still?.8:.45+.45*Math.sin(t/1000*s.s+s.p);x.fillStyle=s.r>1.5?'#d9ffe6':'#fff';x.beginPath();x.arc(s.x,s.y,s.r,0,6.28);x.fill()}};
 mk();addEventListener('resize',()=>{mk();paint(0)});
 if(still)paint(0);else{let lt=0;const lp=t=>{if(t-lt>60){paint(t);lt=t}requestAnimationFrame(lp)};requestAnimationFrame(lp)}}

let lw=0;new ResizeObserver(()=>{W=svg.clientWidth;H=svg.clientHeight;sim.force('x').x(W/2);sim.force('y').y(H/2);if(W&&Math.abs(W-lw)>40){lw=W;build()}else if(W)kick(.3)}).observe(svg);
build();
}
