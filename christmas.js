/* THE CHRISTMAS PAGE: Santa's sleigh crosses a winter night as you scroll, carrying Greedy's Christmas treats.
   The scene stays pinned while the visitor scrolls through a tall section. In the middle it slows to a stop over the
   village, and the treats can be dragged around inside the sleigh or tapped for a close look.
   Art lives in christmas-art.js. Treats come from the real menu: bake.js (Christmas Specials) and the drinks menu. */
window.XmasPage=(()=>{
const A=window.XmasArt,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t);
const HOLD=[.42,.70]; /* the stretch of scroll where the sleigh waits and the treats can be played with */
let H,root,run,stage,fly,cargo,backSvg,frontSvg,cvB,cvF,ctxB,ctxF,zoomBox=null,live=false,raf=0,built=false;
let W=0,Hh=0,s=1,mobile=false,geo={},pp=0,target=0,last=performance.now(),phase=0,prevX=null,speed=0,flakes=[],front=[],dust=[];
let items=[],drag=null,zoomed=null;
/* glow sprites, drawn once, so the snow and the gold dust stay cheap every frame */
const sprite=(c0,c1,n=64)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.fillRect(0,0,n,n);return c};
let GOLD,BOKEH;

/* ---------- the treats: real items from the menu ---------- */
function treats(){const list=(window.BAKE&&BAKE['christmas-specials']?.list)||[],by=n=>list.find(b=>b.n===n);
 const L=[ /* name, centre x, centre y (in sleigh units), width, tilt */
  ['Christmas Special Macarons (Box of 8)',178,300,158,-4],['Christmas Hat',292,292,118,3],['Christmas Pesto Cream Cheese Croissant',380,284,96,-2],
  ['Chocolate Yule Log Pastry',140,352,124,4],['Hot Chocolate',258,348,126,-3],['Christmas Gingerbread Cookies (Pack of 5)',372,356,122,5],
  ['Christmas Special Macarons (Box of 4)',120,404,108,-6],['Plum Cake Slice',232,408,118,3],['Christmas Chocolate Croissant',340,408,108,-4]];
 return L.map(([n,x,y,w,r],i)=>{if(n==='Hot Chocolate'){const d=window.DrinksPage?.find?.(n);if(!d)return null;return{n,x,y,w,r,i,img:`img/d/${d.p}.webp`,ratio:1200/1047,line:d.line,price:d.hot?.[0],note:'Hot',demo:false,colour:d.sauce,k:'own'}}
  const b=by(n);if(!b)return null;return{n,x,y,w,r,i,img:`img/b/${b.p}.webp`,line:b.line,price:b.any?.[0],demo:!!b.demoPrice,colour:b.bg[1],k:[5,6,7].includes(b.p)?'bare':'own',ratio:{1:.977,2:1.035,3:1.1,4:1,5:.861,6:1.148,7:1.912,8:1.218}[b.p]||1}}).filter(Boolean)}

/* ---------- build ---------- */
function build(host){built=true;GOLD=sprite('rgba(255,226,140,1)','rgba(255,200,80,0)');BOKEH=sprite('rgba(255,255,255,.55)','rgba(255,255,255,0)');document.body.insertAdjacentHTML('beforeend',A.defs);
 const gifts=`<div class="xm-gift-in g1">${A.present('blue',92,80)}</div><div class="xm-gift-in g2">${A.present('red',74,66)}</div>`;
 const hold=document.createElement('div');hold.innerHTML=`<div class="xm-run"><div class="xm-stage">
  <div class="xm-bg"></div>${A.sky()}<div class="xm-fog f1"></div>${A.far()}<canvas class="xm-snow back"></canvas><div class="xm-fog f2"></div>
  <div class="xm-garland"><svg viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0,20 C200,95 400,95 600,40 S1000,-10 1200,60 S1500,90 1600,30" fill="none" stroke="#1d3d2f" stroke-width="10" stroke-linecap="round"/><path d="M0,20 C200,95 400,95 600,40 S1000,-10 1200,60 S1500,90 1600,30" fill="none" stroke="#2f6248" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/></svg>
   ${[['#c4161f',5,34],['#e9b949',17,64],['#326da7',29,40],['#c4161f',72,30],['#e9b949',84,58],['#326da7',95,40]].map(([c,x,l],k)=>`<div class="xm-hang" style="left:${x}%;--l:${l}px;--d:${3+k%3}s;--o:-${k*.7}s">${A.ornament(c)}</div>`).join('')}</div>
  <div class="xm-title"><p class="xm-kick">New at Greedy’s this Christmas</p><h2 class="xm-h">Santa’s <em>little</em> bakery</h2><p class="xm-sub">A sleigh full of treats from our Christmas case is on its way. Scroll to call it in.</p><div class="xm-cue" aria-hidden="true"><i></i></div></div>
  <div class="xm-mid"><h2>A sleigh full <em>of treats</em></h2><p>Drag them around. Tap one for a closer look.</p></div>
  <div class="xm-fly"><div class="xm-gift-fly a">${A.present('gold',70,60)}</div><div class="xm-gift-fly b">${A.present('cream',58,52)}</div>
   <svg class="xm-team back" viewBox="0 0 1600 720" aria-hidden="true"><g class="xm-reins"></g>${[2,1,0].map(i=>A.deer(i)).join('')}<g class="xm-slb">${A.sleighBack}</g></svg>
   <div class="xm-cargo" role="group" aria-label="Christmas treats in Santa’s sleigh">${gifts}</div>
   <svg class="xm-team front" viewBox="0 0 1600 720" aria-hidden="true"><g class="xm-slf">${A.sleighFront}</g></svg></div>
  ${A.near()}<div class="xm-globe-wrap l">${A.globe(1)}</div><div class="xm-globe-wrap r">${A.globe(2)}</div>
  <canvas class="xm-snow front"></canvas>
  <div class="xm-end"><h2>Merry <em>Christmas</em></h2><p>From all of us at Greedy’s. The Christmas case is full until the season ends.</p><div class="xm-cta"><a class="xm-btn" href="#menu/christmas-specials">See every Christmas special</a><a class="xm-btn ghost" href="#find-us">Find your nearest café</a></div></div>
 </div></div>`;
 run=hold.firstElementChild;host.append(run);root=run;stage=$('.xm-stage',run);fly=$('.xm-fly',run);cargo=$('.xm-cargo',run);backSvg=$('.xm-team.back',run);frontSvg=$('.xm-team.front',run);
 cvB=$('.xm-snow.back',run);cvF=$('.xm-snow.front',run);ctxB=cvB.getContext('2d');ctxF=cvF.getContext('2d');
 /* the treats */
 items=treats().map(t=>{const b=document.createElement('button');b.type='button';b.className='xm-item';b.setAttribute('aria-label',`${t.n}. Tap for a closer look.`);
  b.innerHTML=`<span class="xm-lift"><img src="${t.img}" alt="" draggable="false" decoding="async"></span><span class="xm-tip">${H.esc(t.n.replace(/^Christmas (Special )?/,''))}</span>`;
  b.style.width=t.w+'px';b.style.height=t.w/t.ratio+'px';cargo.append(b);const it={...t,el:b,cx:t.x,cy:t.y,tx:t.x,ty:t.y,vx:0,rot:t.r,hx:t.x,hy:t.y};place(it);wireItem(it);return it});
 sortZ();
 /* reindeer parts */
 geo.deer=[0,1,2].map(i=>{const g=$('#deer'+i,root);return{g,legs:$$('.leg',g).map(l=>({l,x:+l.dataset.x,y:+l.dataset.y,k:l.dataset.k,knee:$('.knee',l),kn:l.dataset.k==='f'?54:58,near:l.classList.contains('lnf')||l.classList.contains('lnh')})),neck:$('.neck',g),x:[880,1135,1390][i],y:[470,430,390][i],o:i*1.7}});
 addEventListener('resize',()=>live&&layout());addEventListener('keydown',e=>{if(e.key==='Escape'&&zoomed)closeZoom()});
 layout()}

/* ---------- sizes for this screen ---------- */
function layout(){W=innerWidth;Hh=innerHeight;mobile=W<760;const calm=H.calm;
 s=mobile?Math.min(W*.98/700,Hh*.62/720):Math.min(W*1.1/1600,Hh*.82/720);
 fly.style.transform=`scale(${s})`;
 const dpr=Math.min(1.5,devicePixelRatio||1);for(const c of[cvB,cvF]){c.width=W*dpr;c.height=Hh*dpr;c.style.width=W+'px';c.style.height=Hh+'px'}ctxB.setTransform(dpr,0,0,dpr,0,0);ctxF.setTransform(dpr,0,0,dpr,0,0);
 const nB=Math.round(Math.min(240,W*Hh/6500)*(mobile?.55:1)),nF=Math.round(Math.min(46,W*Hh/30000)*(mobile?.6:1));
 flakes=[...Array(nB)].map(()=>flake(0,true));front=[...Array(nF)].map(()=>flake(1,true));
 run.style.height=calm?'auto':(mobile?520:640)+'vh';
 /* where the team flies: start (only the lead reindeer peeks in), the waiting spot, and gone to the right */
 const holdX=mobile?W/2-370*s:Math.max((W-1600*s)/2,W*.34-370*s),holdY=mobile?Hh*.5-420*s:Hh*.6-470*s;
 geo.path={x0:-1600*s+W*.1,y0:holdY+Hh*.1,xh:holdX,yh:holdY,drift:W*.035,x1:W+80,y1:holdY-Hh*.42};
 if(calm)stage.classList.add('calm','play');step(true)}
function flake(layer,anywhere){const r=Math.random;return layer?{x:r()*W,y:anywhere?r()*Hh:-30,r:2.2+r()*3.6,vy:38+r()*46,sway:12+r()*22,ph:r()*6.3,rot:r()*6.3,vr:(r()-.5)*1.4,crystal:r()<.35,big:r()<.07}:{x:r()*W,y:anywhere?r()*Hh:-6,r:.5+r()*1.5,vy:9+r()*20,sway:6+r()*10,ph:r()*6.3,a:.35+r()*.55,on:r()}}

/* ---------- the flight path for a scroll position ---------- */
function where(p){const g=geo.path;let x,y,k=1;
 if(p<HOLD[0]){const u=p/HOLD[0],e=1-(1-u)*(1-u);x=lerp(g.x0,g.xh,e);y=lerp(g.y0,g.yh,smooth(u))}
 else if(p<HOLD[1]){const u=(p-HOLD[0])/(HOLD[1]-HOLD[0]);x=g.xh+g.drift*u;y=g.yh}
 else{const u=clamp((p-HOLD[1])/(.93-HOLD[1])),e=u*u;x=lerp(g.xh+g.drift,g.x1,e);y=lerp(g.yh,g.y1,e*e*.6+e*.4);k=1-.32*e}
 return{x,y,k}}

/* ---------- every frame ---------- */
function progress(){const r=run.getBoundingClientRect(),total=r.height-Hh;return total>0?clamp(-r.top/total):.55}
function step(force){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const calm=H.calm;
 if(!force){const r=run.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){raf=requestAnimationFrame(()=>step());return}}
 target=calm?.55:progress();pp=force?target:pp+(target-pp)*Math.min(1,dt*7.5);if(Math.abs(pp-target)<1e-4)pp=target;
 const P=where(pp),bob=calm?0:Math.sin(now/620)*6*s;
 if(prevX!=null)speed=lerp(speed,Math.hypot(P.x-prevX.x,P.y-prevX.y)/Math.max(dt,.001),.15);prevX=P;
 const climb=pp>HOLD[1]?-(pp-HOLD[1])*14:pp<HOLD[0]?(HOLD[0]-pp)*-6:0;
 fly.style.transform=`translate3d(${P.x.toFixed(1)}px,${(P.y+bob).toFixed(1)}px,0) scale(${(s*P.k).toFixed(4)}) rotate(${(climb+(calm?0:Math.sin(now/900)*.8)).toFixed(2)}deg)`;
 /* the reindeer gallop, a little faster while the team is really moving */
 phase+=dt*(calm?0:7.2+Math.min(6,speed/220));animateTeam(now,calm);
 /* text and scenery follow the scroll */
 const t=clamp(1-(pp-.06)/.14),m=clamp((pp-HOLD[0]+.04)/.05)*clamp((HOLD[1]+.03-pp)/.05),e=clamp((pp-.92)/.06);
 stage.style.setProperty('--t',t.toFixed(3));stage.style.setProperty('--m',m.toFixed(3));stage.style.setProperty('--e',e.toFixed(3));stage.style.setProperty('--p',pp.toFixed(4));
 stage.classList.toggle('ended',e>.6);const play=calm||(pp>HOLD[0]-.03&&pp<HOLD[1]+.02);if(play!==stage.classList.contains('play'))stage.classList.toggle('play',play);
 if(!play&&drag)endDrag();
 springItems(dt);snow(dt,now,P);if(!force&&live)raf=requestAnimationFrame(()=>step())}
function animateTeam(now,calm){const D=geo.deer,sl=Math.sin(now/700)*1.6,sb=Math.sin(now/520)*4;
 const slB=$('.xm-slb',backSvg),slF=$('.xm-slf',frontSvg),tr=`translate(0 ${sb.toFixed(2)}) rotate(${sl.toFixed(2)} 380 600)`;slB.setAttribute('transform',tr);slF.setAttribute('transform',tr);
 cargo.style.transform=`translateY(${sb.toFixed(2)}px) rotate(${sl.toFixed(2)}deg)`;
 const pts=[];
 D.forEach((d,i)=>{const ph=phase+d.o,bob=calm?0:Math.sin(ph*2)*5,pitch=calm?0:Math.sin(ph*2+.6)*2.2;
  d.g.setAttribute('transform',`translate(${d.x} ${(d.y+bob).toFixed(2)}) rotate(${pitch.toFixed(2)})`);
  for(const L of d.legs){const o=L.near?0:.55,a=ph+o;let hip,knee;
   if(L.k==='f'){hip=calm?-34:-28-34*Math.sin(a);knee=calm?62:52+44*Math.sin(a+1.1)}else{hip=calm?42:20+34*Math.sin(a+Math.PI);knee=calm?-30:-34-26*Math.sin(a+Math.PI+1.2)}
   L.l.setAttribute('transform',`translate(${L.x} ${L.y}) rotate(${hip.toFixed(1)})`);L.knee.setAttribute('transform',`translate(0 ${L.kn}) rotate(${knee.toFixed(1)})`)}
  d.neck.setAttribute('transform',`rotate(${calm?0:(Math.sin(ph*2+1.4)*3).toFixed(2)} 70 -30)`);
  const rr=pitch*Math.PI/180,cx=88,cy=-12;pts.push([d.x+cx*Math.cos(rr)-cy*Math.sin(rr),d.y+bob+cx*Math.sin(rr)+cy*Math.cos(rr)]);
  const bx=-58,by=20;pts[i].push(d.x+bx*Math.cos(rr)-by*Math.sin(rr),d.y+bob+bx*Math.sin(rr)+by*Math.cos(rr))});
 /* reins: from Santa's hands to every harness, and a trace along the team */
 const a=sl*Math.PI/180,rot=(x,y)=>{const dx=x-380,dy=y-600;return[380+dx*Math.cos(a)-dy*Math.sin(a),600+dx*Math.sin(a)+dy*Math.cos(a)+sb]};
 const [hx,hy]=rot(648,418),[fx,fy]=rot(690,402);
 let d='';pts.forEach(([x,y])=>{const mx=(hx+x)/2,my=Math.max(hy,y)+18;d+=`M${hx.toFixed(1)},${hy.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`});
 let t=`M${fx.toFixed(1)},${fy.toFixed(1)}`;let px=fx,py=fy;pts.forEach(p=>{const x=p[2],y=p[3];t+=` Q${((px+x)/2).toFixed(1)},${(Math.max(py,y)+16).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`;px=p[0];py=p[1];t+=` M${px.toFixed(1)},${py.toFixed(1)}`});
 const R=geo.reins||(geo.reins=(()=>{const g=$('.xm-reins',backSvg);g.innerHTML='<path class="tr"/><path class="rn"/><path class="rg"/>';return[...g.children]})());R[0].setAttribute('d',t);R[1].setAttribute('d',d);R[2].setAttribute('d',d)}

/* ---------- snow, two layers, and gold dust behind the sleigh ---------- */
function snow(dt,now,P){if(H.calm&&ctxB._done)return;const dens=.55+.45*pp,wind=Math.sin(now/4000)*14;
 ctxB.clearRect(0,0,W,Hh);ctxB.fillStyle='#fff';
 flakes.forEach((f,i)=>{if(i/flakes.length>dens)return;f.y+=f.vy*dt;f.x+=(Math.sin(now/1600+f.ph)*f.sway+wind)*dt;if(f.y>Hh+6){Object.assign(f,flake(0));}if(f.x<-10)f.x=W+8;if(f.x>W+10)f.x=-8;ctxB.globalAlpha=f.a;ctxB.beginPath();ctxB.arc(f.x,f.y,f.r,0,6.283);ctxB.fill()});
 ctxB.globalAlpha=1;ctxB._done=H.calm;
 ctxF.clearRect(0,0,W,Hh);
 /* dust: spills from the back of the sleigh while it flies */
 if(!H.calm&&P&&speed>140&&dust.length<140){const sc=s*P.k,bx=P.x+60*sc,by=P.y+470*sc;for(let k=0;k<2;k++)dust.push({x:bx+(Math.random()-.5)*30*sc,y:by+(Math.random()-.5)*60*sc,vx:-20-Math.random()*40,vy:10+Math.random()*30,life:1,r:1+Math.random()*2.4})}
 if(!H.calm&&pp>HOLD[0]&&pp<HOLD[1]&&Math.random()<.12&&dust.length<60){const sc=s*P.k;dust.push({x:P.x+(80+Math.random()*360)*sc,y:P.y+(250+Math.random()*80)*sc,vx:(Math.random()-.5)*12,vy:-8-Math.random()*14,life:1,r:.8+Math.random()*1.8})}
 ctxF.globalCompositeOperation='lighter';dust=dust.filter(d=>{d.life-=dt*.7;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.life<=0)return false;ctxF.globalAlpha=d.life;ctxF.drawImage(GOLD,d.x-d.r*4,d.y-d.r*4,d.r*8,d.r*8);return true});
 ctxF.globalCompositeOperation='source-over';ctxF.globalAlpha=1;
 front.forEach((f,i)=>{if(i/front.length>dens+.1)return;if(!H.calm){f.y+=f.vy*dt*(f.big?1.6:1);f.x+=(Math.sin(now/1300+f.ph)*f.sway+wind*1.5)*dt;f.rot+=f.vr*dt}if(f.y>Hh+20)Object.assign(f,flake(1));if(f.x<-20)f.x=W+18;if(f.x>W+20)f.x=-18;
  ctxF.save();ctxF.translate(f.x,f.y);ctxF.rotate(f.rot);
  if(f.big)ctxF.drawImage(BOKEH,-f.r*3.4,-f.r*3.4,f.r*6.8,f.r*6.8);
  else if(f.crystal){ctxF.strokeStyle='rgba(255,255,255,.9)';ctxF.lineWidth=1.1;ctxF.beginPath();for(let k=0;k<3;k++){ctxF.rotate(Math.PI/3);ctxF.moveTo(-f.r*1.5,0);ctxF.lineTo(f.r*1.5,0)}ctxF.stroke()}
  else{ctxF.fillStyle='rgba(255,255,255,.88)';ctxF.beginPath();ctxF.arc(0,0,f.r*.8,0,6.283);ctxF.fill()}ctxF.restore()})}

/* ---------- the treats: drag them, or tap one ---------- */
function place(it){it.el.style.transform=`translate(${(it.cx-it.w/2).toFixed(1)}px,${(it.cy-it.w/it.ratio/2).toFixed(1)}px) rotate(${it.rot.toFixed(2)}deg)`}
const BOX={x0:92,x1:440,y0:236,y1:430};
function sortZ(){[...items].sort((a,b)=>(a.cy+a.w/a.ratio/2)-(b.cy+b.w/b.ratio/2)).forEach((it,i)=>it.el.style.zIndex=10+i)}
function wireItem(it){const b=it.el;
 b.addEventListener('pointerdown',e=>{if(e.button||!stage.classList.contains('play')||zoomed)return;b.setPointerCapture(e.pointerId);drag={it,id:e.pointerId,x:e.clientX,y:e.clientY,sx:it.tx,sy:it.ty,moved:false,lx:e.clientX,t:performance.now()};e.preventDefault()});
 b.addEventListener('pointermove',e=>{if(!drag||drag.it!==it||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)>7){drag.moved=true;b.classList.add('held');it.el.style.zIndex=99}
  if(drag.moved){const k=s*(where(pp).k||1),rub=(v,lo,hi)=>v<lo?lo-(lo-v)*.35:v>hi?hi+(v-hi)*.35:v;it.tx=rub(drag.sx+dx/k,BOX.x0,BOX.x1);it.ty=rub(drag.sy+dy/k,BOX.y0,BOX.y1);it.vx=(e.clientX-drag.lx);drag.lx=e.clientX}});
 b.addEventListener('pointerup',e=>{if(!drag||drag.it!==it)return;const was=drag.moved;endDrag();if(!was)openZoom(it)});
 b.addEventListener('pointercancel',()=>{if(drag&&drag.it===it)endDrag()});
 b.addEventListener('click',e=>{if(e.detail===0&&!zoomed)openZoom(it)}); /* keyboard */
 b.addEventListener('dragstart',e=>e.preventDefault())}
function endDrag(){if(!drag)return;const it=drag.it;it.el.classList.remove('held');it.tx=clamp(it.tx,BOX.x0,BOX.x1);it.ty=clamp(it.ty,BOX.y0,BOX.y1);drag=null;sortZ()}
function springItems(dt){const k=Math.min(1,dt*(H.calm?60:14));for(const it of items){const ox=it.cx,oy=it.cy;it.cx+=(it.tx-it.cx)*k;it.cy+=(it.ty-it.cy)*k;
 const want=it.el.classList.contains('held')?clamp(it.vx*.6,-14,14):it.r;it.rot+=(want-it.rot)*Math.min(1,dt*8);it.vx*=.85;if(Math.abs(ox-it.cx)>.01||Math.abs(oy-it.cy)>.01||Math.abs(want-it.rot)>.05)place(it)}}

/* ---------- the close-up: the treat flies forward, like a little advert ---------- */
function openZoom(it){if(zoomed)return;zoomed=it;const r=$('img',it.el).getBoundingClientRect();
 const box=document.createElement('div');box.className='xm-zoom';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',it.n);
 const price=it.price?`<p class="xm-price"><b>₹${it.price.toLocaleString('en-IN')}</b>${it.demo?'<small>demo price</small>':''}</p>`:'';
 box.innerHTML=`<div class="xm-zbg"></div><div class="xm-zrays"></div><img class="xm-zimg" src="${it.img}" alt=""><div class="xm-zinfo"><p class="xm-zk">From Santa’s sleigh</p><h2>${H.esc(it.n)}</h2><p class="xm-zline">${H.esc(it.line||'')}</p>${price}<div class="xm-zbtns"><button type="button" class="xm-btn xm-zadd">Add to table</button><button type="button" class="xm-btn ghost xm-zback">Back to the sleigh</button></div></div>`;
 document.body.append(box);zoomBox=box;document.documentElement.classList.add('xm-lock');it.el.classList.add('away');
 const img=$('.xm-zimg',box),vw=innerWidth,vh=innerHeight,mob=vw<760,aw=mob?vw*.78:Math.min(vw*.44,vh*.7*it.ratio),ah=aw/it.ratio,cx=mob?vw/2:vw*.34,cy=mob?vh*.34:vh*.52;
 Object.assign(img.style,{left:cx-aw/2+'px',top:cy-ah/2+'px',width:aw+'px',height:ah+'px'});
 const from=`translate(${r.left+r.width/2-cx}px,${r.top+r.height/2-cy}px) scale(${r.width/aw}) rotate(${it.rot}deg)`;
 if(!H.calm)img.animate([{transform:from},{transform:'translate(0,-14px) scale(1.04) rotate(-2deg)',offset:.7},{transform:'none'}],{duration:820,easing:'cubic-bezier(.2,.9,.25,1)'});
 requestAnimationFrame(()=>box.classList.add('on'));$('.xm-zback',box).focus({preventScroll:true});
 box.addEventListener('click',e=>{if(e.target.closest('.xm-zback')||e.target.classList.contains('xm-zbg'))closeZoom();
  if(e.target.closest('.xm-zadd')){const row={n:it.n,note:it.note||'',big:`<img src="${it.img}" alt="" draggable="false">`,k:it.k,c:it.colour||'#c4161f',u:it.price||0,q:1};closeZoom(true);TablePage.add(row,it.el)}})}
function closeZoom(fast){const it=zoomed,box=zoomBox;if(!it||!box)return;zoomed=null;zoomBox=null;
 const done=()=>{box.remove();it.el.classList.remove('away');document.documentElement.classList.remove('xm-lock');it.el.focus({preventScroll:true})};
 box.classList.remove('on');if(H.calm||fast)return done();
 const img=$('.xm-zimg',box),a=img.getBoundingClientRect(),r=$('img',it.el).getBoundingClientRect();
 img.animate([{transform:'none'},{transform:`translate(${r.left+r.width/2-(a.left+a.width/2)}px,${r.top+r.height/2-(a.top+a.height/2)}px) scale(${r.width/a.width}) rotate(${it.rot}deg)`}],{duration:620,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).onfinish=done}

/* ---------- on and off ---------- */
/* one scene: it sits on the home page, and on the What's new page, and moves to whichever is showing */
function on(v,host){if(v&&!built)build(host);if(v&&host&&run.parentNode!==host){host.append(run);if(live)layout()}if(v===live)return;live=v;cancelAnimationFrame(raf);if(v){layout();last=performance.now();raf=requestAnimationFrame(()=>step())}else{if(zoomed)closeZoom(true);endDrag()}}
function init(h){H=h}
return{init,on};
})();
