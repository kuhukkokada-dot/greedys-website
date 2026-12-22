/* The coffee-cup cursor. One self-contained piece: it draws its own layer, listens to the mouse and cleans up after itself.
   Needs GSAP. window.CupCursor.destroy() takes it all away again, start() brings it back.
   LIGHT / DARK = cup colour on light and on dark backgrounds. */
(()=>{
const LIGHT='#326da7',DARK='#e8f1f2',LIMIT=.37; /* LIMIT: background brightness where the two colours read equally well */
const HOT='a[href],button:not(:disabled),label,summary,[role=button],input[type=checkbox],input[type=radio],input[type=range],input[type=button],input[type=submit],#cafe.hot,.tb-lines li[data-key]';
const TEXT='input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]):not([type=reset]):not([type=file]):not([type=color]),textarea,select,[contenteditable]:not([contenteditable=false]),iframe';
/* cut-out pictures have see-through backgrounds, so look past them; the tablecloth is a picture, but a light one */
const CUTOUT=/img\/(b|c|d|e|s)\/|img\/a\/cup[LR]/,PALE='.tb-cloth,.tb-dish';
const MOUSE=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
const rnd=(a,b)=>a+Math.random()*(b-a),lim=(a,b,x)=>Math.min(b,Math.max(a,x)),root=document.documentElement;
const steam=['M17.5 14 C15.2 11.6 19.8 9.6 17.6 6.8 C16 4.8 17.8 3.2 18.8 2.4','M26.5 14 C24.2 11.6 28.8 9.6 26.6 6.8 C25 4.8 26.8 3.2 27.8 2.4'];
const rim='M8.6 20.4 C9 17.4 35 17.2 35.4 20.2 C35.6 23.2 8.8 23.6 8.6 20.4 Z',body='M8.6 20.6 C8.2 31.4 12.2 38 22 38.2 C31.8 38 35.8 31.4 35.4 20.4',handle='M35.1 23.8 C41.8 22.2 43.6 31.4 33.8 33',saucer='M2.8 41.4 C3.4 38.2 41 38 41.6 41 C42 44.2 3 44.6 2.8 41.4 Z',wave='M-6 25.4 C2 23.6 8 27.2 14 25.4 S26 23.6 32 25.4 S44 27.2 50 25.4';
const P=d=>`<path d="${d}"/>`,line=P(rim)+P(body)+P(handle);
const art=`<i class="cc-dot"></i><div class="cc-cup"><div class="cc-size"><svg viewBox="0 0 46 46"><defs><clipPath id="cc-inside"><path d="M9.6 20.6 C9.6 30.6 12.8 36.6 22 36.8 C31.2 36.6 34.4 30.6 34.4 20.4 Z"/></clipPath></defs>
 <g class="cc-edge">${P(saucer)}</g>${P(saucer)}<g class="cc-lift"><g class="cc-edge">${line}</g><g class="cc-steam">${steam.map(P).join('')}</g><g clip-path="url(#cc-inside)"><g class="cc-coffee"><path class="cc-fill" d="${wave} L50 50 L-6 50 Z"/><path class="cc-top" d="${wave}"/></g></g>${line}<path class="cc-rl" d="M8.6 20.4h.01"/><path class="cc-rr" d="M35.4 20.2h.01"/></g></svg></div></div>`;
let off=null;

function start(){
 if(off||!MOUSE.matches||!window.gsap)return;
 const g=window.gsap,layer=document.createElement('div');layer.className='cc';layer.setAttribute('aria-hidden','true');layer.innerHTML=art;
 const $=s=>layer.querySelector(s),dot=$('.cc-dot'),cup=$('.cc-cup'),size=$('.cc-size'),coffee=$('.cc-coffee'),smoke=$('.cc-steam'),RL=$('.cc-rl'),RR=$('.cc-rr');
 /* dialogs open in the browser's top layer, above any z-index, so the cup joins them there */
 const pop='showPopover'in layer;if(pop)layer.setAttribute('popover','manual');document.body.append(layer);
 const lift=()=>{if(pop){try{if(layer.matches(':popover-open'))layer.hidePopover();layer.showPopover()}catch(e){}}else([...document.querySelectorAll('dialog[open]')].pop()||document.body).append(layer)};lift();
 const dialogs=new MutationObserver(m=>{if(m.some(x=>x.target.tagName==='DIALOG'))lift()});dialogs.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});

 let mx=0,my=0,x=0,y=0,vx=0,vy=0,tilt=0,slosh=0,sv=0,lean=0,seen=false,on=false,hot=false,timer=0,busy=false,drops=[];const rings=new Set();
 /* steam: each curl rises and fades in turn, 2.4s a round, 1.5s over something clickable */
 const curls=[...smoke.children],puff=g.timeline({repeat:-1,paused:true});curls.forEach((c,i)=>puff.fromTo(c,{y:3,opacity:0},{keyframes:[{y:1,opacity:.95,duration:.7,ease:'sine.out'},{y:-3,opacity:0,duration:.9,ease:'sine.in'}],immediateRender:true},i*.8));puff.to({},{duration:.001},2.399);

 function frame(t,ms){const k=lim(.05,2.5,ms*.06),part=f=>1-(1-f)**k; /* k = how many 60ths of a second went by */
  const px=x,py=y;x+=(mx+10-x)*part(.2);y+=(my+12-y)*part(.2);vx=(x-px)/k;vy=(y-py)/k;
  tilt+=(lim(-18,18,vx*1.4)-tilt)*part(.14);sv+=(-tilt*.9-slosh)*.12*k;sv*=.9**k;slosh+=sv*k;lean+=(lim(-14,14,-vx*1.2)-lean)*part(.08);
  cup.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${tilt.toFixed(2)}deg)`;coffee.setAttribute('transform',`rotate(${slosh.toFixed(2)} 22 28)`);smoke.setAttribute('transform',`translate(22 14) skewX(${(-lean).toFixed(2)}) translate(-22 -14)`);
  const speed=Math.hypot(vx,vy);
  if(on&&speed>13&&Math.random()<Math.min(.85,(speed-13)/18)*k)spill(Math.abs(vx)>1?(vx>0?-1:1):Math.random()<.5?-1:1,vx*.22+rnd(-1.2,1.2),Math.min(vy*.2,2)-rnd(2.5,5));
  drops=drops.filter(d=>{if(d.fresh){d.fresh=false;return true}d.age+=k;if(d.age>=d.life){d.e.remove();return false}d.vy+=.42*k;d.vx*=.985**k;d.x+=d.vx*k;d.y+=d.vy*k;draw(d);return true});
  if(!drops.length&&speed<.02&&Math.abs(mx+10-x)+Math.abs(my+12-y)<.1&&Math.abs(tilt)+Math.abs(slosh)+Math.abs(sv)+Math.abs(lean)<.06){busy=false;g.ticker.remove(frame)}}
 const wake=()=>{if(!busy){busy=true;g.ticker.add(frame)}};

 function draw(d){const s=Math.hypot(d.vx,d.vy),left=(d.life-d.age)/(d.life*.4);d.e.style.transform=`translate3d(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px,0) rotate(${(Math.atan2(d.vy,d.vx)*180/Math.PI-90).toFixed(1)}deg) scale(${Math.max(.6,1-s*.025).toFixed(3)},${(1+Math.min(s,14)*.07).toFixed(3)})`;d.e.style.opacity=Math.min(1,left).toFixed(3)}
 /* side -1 is the left edge of the rim, 1 the right; measured on screen, so tilt, size and lift are all counted */
 function spill(side,ux,uy){if(drops.length>=28)return;const r=(side<0?RL:RR).getBoundingClientRect(),w=rnd(3,6.5),e=document.createElement('i');e.className='cc-drop';e.style.cssText=`width:${w}px;height:${w}px;margin:${-w/2}px`;layer.append(e);const d={e,x:r.left+r.width/2,y:r.top+r.height/2,vx:ux,vy:uy,age:0,life:rnd(38,60),fresh:true};draw(d);drops.push(d)}
 function ripple(cx,cy,to,wait){const e=document.createElement('i');e.className='cc-ring';layer.append(e);rings.add(e);g.set(e,{x:cx,y:cy,scale:.4,opacity:0});g.to(e,{scale:to,duration:.7,delay:wait,ease:'power2.out'});g.fromTo(e,{opacity:.75},{opacity:0,duration:.7,delay:wait,ease:'power1.in',immediateRender:!wait,onComplete(){e.remove();rings.delete(e)}})}

 /* ---- what is under the cup ---- */
 const lum=c=>{const f=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const cols=s=>[...s.matchAll(/rgba?\(([^)]+)\)/g)].map(m=>m[1].split(/[,\s/]+/).filter(Boolean).map(Number)).filter(c=>c[3]===undefined||c[3]>=.6);
 function shade(){let pic=false;for(const e of document.elementsFromPoint(lim(0,innerWidth-1,x+22),lim(0,innerHeight-1,y+28))){
   if(e.matches(PALE))return[1,true];const n=e.tagName;if(n==='VIDEO'||n==='CANVAS')return[0,true];
   if(n==='IMG'){if(CUTOUT.test(e.currentSrc||e.src)){pic=true;continue}return[0,true]}
   if(e.closest('svg'))continue;if(e.matches('button,a,figure')&&[...e.querySelectorAll('img,video')].some(i=>{if(CUTOUT.test(i.src))return false;const r=i.getBoundingClientRect();return x+22>r.left&&x+22<r.right&&y+28>r.top&&y+28<r.bottom}))return[0,true];const s=getComputedStyle(e),b=s.backgroundImage;if(b.includes('url('))return[0,true];
   if(b!=='none'){const c=cols(b);if(c.length)return[c.reduce((t,v)=>t+lum(v),0)/c.length,pic]}const c=cols(s.backgroundColor);if(c.length)return[lum(c[0]),pic]}return[1,pic]}
 function look(){const[l,pic]=shade();layer.style.color=l>LIMIT?LIGHT:DARK;layer.style.setProperty('--edge',l>LIMIT?DARK:'#1d0c06');layer.classList.toggle('pic',pic)}

 function show(v){if(v===on)return;on=v;root.classList.toggle('cup-on',v);layer.classList.toggle('on',v);clearInterval(timer);if(v){look();timer=setInterval(()=>{look();under(document.elementFromPoint(mx,my))},100);puff.play()}else{puff.pause();press(false)}}
 function under(e){const h=!!e?.closest?.(HOT);if(h===hot)return;hot=h;layer.classList.toggle('hot',h);puff.timeScale(h?1.6:1)}
 const press=v=>layer.classList.toggle('down',v);
 function move(e){if(e.pointerType&&e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;const text=e.target.closest?.(TEXT);if(!seen||!on&&!text){x=mx+10;y=my+12;seen=true}dot.style.transform=`translate3d(${mx}px,${my}px,0)`;show(!text);under(e.target);wake()}
 const down=e=>{if(e.pointerType==='mouse'&&on)press(true)},up=()=>press(false),gone=()=>show(false),out=e=>{if(!e.relatedTarget||e.relatedTarget.matches?.(TEXT))show(false)},over=e=>{if(e.target.matches?.(TEXT))show(false)};
 function click(e){if(!e.detail||!on)return;let s=Math.random()<.5?-1:1;for(let i=0;i<5;i++){spill(s,s*rnd(.6,2.4),-rnd(3.5,6.5));s=-s}sv+=7*(tilt<0?-1:1);ripple(e.clientX,e.clientY,3.6,0);ripple(e.clientX,e.clientY,2.2,.1);wake()}
 const L=[[window,'pointermove',move],[window,'pointerdown',down],[window,'pointerup',up],[window,'pointercancel',up],[window,'click',click],[window,'blur',gone],[document,'mouseout',out],[document,'mouseover',over],[document,'dragend',up]],o={capture:true,passive:true};L.forEach(([t,n,f])=>t.addEventListener(n,f,o));

 off=()=>{off=null;L.forEach(([t,n,f])=>t.removeEventListener(n,f,o));clearInterval(timer);g.ticker.remove(frame);puff.kill();rings.forEach(e=>g.killTweensOf(e));dialogs.disconnect();layer.remove();root.classList.remove('cup-on')}}
const stop=()=>off?.(),sync=()=>MOUSE.matches?start():stop();
MOUSE.addEventListener('change',sync);sync();
window.CupCursor={start,destroy(){MOUSE.removeEventListener('change',sync);stop()}};
})();
