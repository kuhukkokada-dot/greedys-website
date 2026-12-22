/* Your table: the big round table that everything you add lands on, with the bill beside it. It replaces the basket.
   A line is {n name, note, u unit price (0 = no price yet), q how many, big picture, k how it sits, c its colour}
   k: own = the photo has its own plate, bare = needs a plate under it, glass = a glass on a saucer */
(()=>{
const KEY='greedys-table',RS=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}),MAX=20,BOX={own:1.08,bare:.66,glass:1.02},CLOTH=.86;
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild},id=r=>r.n+'|'+r.note+'|'+r.u,ease=t=>1-(1-t)**4;
let H,D,room,stage,disc,btn,bag=[],last=null,sel='',spin=0,vel=0,raf=0,shown=0,cnt=0,opened=false,leaving=false,after=null,seats=new Map(),spun=false;
/* the table is kept in localStorage, so it survives a refresh and moving between pages (it used to last one tab only) */
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||JSON.parse(sessionStorage.getItem(KEY))||[]}catch(e){return[]}};bag=load();
const $=s=>D.querySelector(s),count=()=>bag.reduce((s,r)=>s+r.q,0);
const road=()=>{const w=Shop.where(),s=w&&Shop.serve(w);return s&&s.ok?s.best.road:null},bill=()=>Shop.bill(bag,road()),total=()=>bag.length?bill().totP/100:0;

/* ---- where the plates go: rings of plates, as big as the cloth allows. The cloth has radius 1, s is a plate's width ---- */
const memo={};
function rings(n){const out=[];(function f(left,most,a){if(!left)return out.push(a);if(a.length===4)return;for(let k=Math.min(left,most);k>0;k--)f(left-k,k,[...a,k])})(n,n,[]);return out}
function pack(n){if(memo[n])return memo[n];const edge=.05,cap=n===1?1.12:n===2?.84:.8;
 const fit=(a,s)=>{let R=1-edge-s/2;for(let j=0;j<a.length;j++){if(R<0)return 0;const k=a[j];if(k>1&&2*R*Math.sin(Math.PI/k)<s*1.03)return 0;if(k===1&&j&&R<0)return 0;R-=s*1.02}return 1};
 let best=[0,[n]];for(const a of rings(n)){if(!fit(a,best[0]+.002))continue;let lo=best[0],hi=cap;for(let i=0;i<22;i++){const m=(lo+hi)/2;fit(a,m)?lo=m:hi=m}if(lo>best[0]+.001)best=[lo,a]}
 const[s,a]=best,p=[];let R=1-edge-s/2;a.forEach((k,j)=>{let r=k===1?0:R;if(a.length===1&&k>1)r=Math.min(R,s*1.13/(2*Math.sin(Math.PI/k)));const t0=k===2?Math.PI:-Math.PI/2+(j%2?Math.PI/k:0);for(let i=0;i<k;i++){const t=t0+i*2*Math.PI/k;p.push([Math.cos(t)*r,Math.sin(t)*r])}R-=s*1.02});return memo[n]={s,p}}

/* ---- drawing ---- */
const face=r=>r.k==='own'?`<span class="tb-food own">${r.big}</span>`:`<span class="tb-dish"></span><span class="tb-food ${r.k}">${r.big}</span>`;
function lay(){const L=pack(Math.max(1,bag.length)),keep=new Set();
 bag.forEach((r,i)=>{const key=id(r);keep.add(key);let b=seats.get(key);const[x,y]=L.p[i];
  if(!b){b=el(`<button type="button" class="tb-seat"><span class="tb-up"><span class="tb-lift">${face(r)}</span><b class="tb-n"></b><em>${H.esc(r.n)}</em></span></button>`);b.dataset.key=key;seats.set(key,b);$('.tb-seats').append(b)}
  b.style.left=50+x*50+'%';b.style.top=50+y*50+'%';b.style.width=L.s*50+'%';b.setAttribute('aria-label',`${r.n}${r.note?', '+r.note:''}, ${r.q} on the table`);b.classList.toggle('sel',sel===key);
  const n=b.querySelector('.tb-n');if(n.textContent!==''+r.q){n.textContent=r.q;if(r.q>1&&!H.calm)n.animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.34,1.56,.64,1)'})}n.hidden=r.q<2});
 for(const[k,b]of seats)if(!keep.has(k)){seats.delete(k);b.disabled=true;b.classList.add('gone');setTimeout(()=>b.remove(),H.calm?0:420)}
 stage.classList.toggle('empty',!bag.length);$('.tb-hint').hidden=bag.length<2||spun}
function slip(){const n=count(),none=bag.filter(r=>!r.u).length,ul=$('.tb-lines'),y=ul?ul.scrollTop:0;
 $('.tb-count').textContent=n?`${n} ${n===1?'item':'items'}`:'';$('.tb-clear').hidden=!n;
 $('.tb-body').innerHTML=n?`<ul class="tb-lines">${bag.map((r,i)=>`<li data-key="${H.esc(id(r))}" class="${sel===id(r)?'sel':''}"><div><b>${H.esc(r.n)}</b>${r.note?`<small>${H.esc(r.note)}</small>`:''}<button type="button" class="tb-x" data-x="${i}" aria-label="Remove ${H.esc(r.n)}">Remove</button></div><span class="tb-step"><button type="button" data-q="-1" data-i="${i}" aria-label="One less ${H.esc(r.n)}">−</button><i>${r.q}</i><button type="button" data-q="1" data-i="${i}" aria-label="One more ${H.esc(r.n)}" ${r.q>=MAX?'disabled':''}>+</button></span><span class="tb-amt">${r.u?RS(r.u*r.q):'<small>Price soon</small>'}</span></li>`).join('')}</ul>`
  :`<p class="tb-none">Nothing on the table yet. Pick anything from the menu and it lands here.</p>${last?'<button type="button" class="tb-undo">Put it all back</button>':''}`;
 if(n)$('.tb-lines').scrollTop=y;const B=bill(),M=Shop.money,sh=B.short&&n;$('.tb-sums').hidden=!n;
 if(n)$('.tb-sums').innerHTML=`<p><span>Subtotal</span><b>${M(B.subP)}</b></p><p><span>Delivery fee${B.estimate?' <small>(from, exact at checkout)</small>':''}</span><b>${B.free?'Free':M(B.delP)}</b></p><p><span>${Shop.C.gst.label}</span><b>${M(B.gstP)}</b></p>`;
 $('.tb-note').textContent=none?`${none} without a price yet, so not counted.`:sh?`Add ${M(B.short)} more to reach the ${M(Shop.P(Shop.C.delivery.minOrder))} minimum for delivery.`:'';
 $('.tb-pay').hidden=!n;$('.tb-pay').disabled=!!(none||sh);$('.tb-go').textContent=n?'Add something else':'See the menu';$('.tb-go').classList.toggle('alt',!!n);tally()}
function tally(){const to=total(),t=$('.tb-total b'),from=shown;cancelAnimationFrame(cnt);if(H.calm||from===to){shown=to;t.textContent=RS(to);return}const t0=performance.now();
 (function f(now){const p=Math.min(1,Math.max(0,(now-t0)/750));shown=p<1?Math.round(from+(to-from)*ease(p)):to;t.textContent=RS(shown);if(p<1)cnt=requestAnimationFrame(f)})(t0)}
function head(){const n=count();btn.querySelector('.tb-mini').textContent=n;btn.querySelector('.tb-sum').textContent=total()?RS(total()):'';btn.setAttribute('aria-label',`Your table, ${n} ${n===1?'item':'items'}, ${RS(total())}`);document.body.classList.toggle('laid',n>0)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(bag));sessionStorage.removeItem(KEY)}catch(e){}head();dispatchEvent(new CustomEvent('table:change'))}
const tint=()=>room.style.setProperty('--tint',bag.length?(bag.find(r=>id(r)===sel)||bag[bag.length-1]).c:'#326da7');
function pick(key){sel=sel===key?'':key;lay();tint();$('.tb-body').querySelectorAll('li').forEach(l=>{const on=l.dataset.key===sel;l.classList.toggle('sel',on);if(on){const u=l.parentNode;u.scrollTo({top:l.offsetTop-u.offsetTop-u.clientHeight/2+l.offsetHeight/2,behavior:H.calm?'auto':'smooth'})}})}

/* ---- the table turns: drag it, let go and it runs on ---- */
const turnTo=()=>disc.style.setProperty('--spin',spin.toFixed(2)+'deg');
function run(){raf=0;if(Math.abs(vel)<.02){vel=0;return}spin+=vel;vel*=.955;turnTo();raf=requestAnimationFrame(run)}
function hands(){let g=null;const ang=e=>{const r=stage.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
 stage.addEventListener('pointerdown',e=>{if(e.button)return;g={a:ang(e),x:e.clientX,y:e.clientY,on:false,id:e.pointerId};vel=0});
 stage.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;if(!g.on){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<7)return;g.on=true;g.a=ang(e);stage.setPointerCapture(g.id);stage.classList.add('drag');spun=true;$('.tb-hint').hidden=true}
  let d=ang(e)-g.a;if(d>180)d-=360;if(d<-180)d+=360;g.a+=d;vel=vel*.6+d*.4;spin+=d;turnTo()});
 const up=e=>{if(!g||e.pointerId!==g.id)return;const on=g.on;g=null;if(!on)return;stage.classList.remove('drag');stage.dataset.moved=1;setTimeout(()=>delete stage.dataset.moved,0);vel=H.calm?0:Math.max(-14,Math.min(14,vel));if(!raf)raf=requestAnimationFrame(run)};
 stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
 stage.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(!k||H.calm)return;e.preventDefault();vel=k*2.2;if(!raf)raf=requestAnimationFrame(run)})}

/* ---- coming and going ---- */
const mid=r=>[r.left+r.width/2,r.top+r.height/2];
function open(from){if(opened)return;opened=true;leaving=false;sel='';shown=total();lay();slip();tint();$('.tb-back').setAttribute('aria-label',from?`Back to ${from}`:'Back');
 document.documentElement.style.overflow='hidden';D.showModal();try{history.pushState({table:1},'')}catch(e){}}
function reveal(x,y,t=760){if(H.calm)return;room.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+40}px at ${x}px ${y}px)`}],{duration:t,easing:'cubic-bezier(.7,0,.3,1)'});
 disc.animate([{transform:'scale(.72)',opacity:0},{transform:'none',opacity:1}],{duration:1050,delay:120,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});$('.tb-slip').animate([{transform:'translateY(46px) rotate(2.5deg)',opacity:0},{transform:'none',opacity:1}],{duration:850,delay:340,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
 vel=0;const end=spin,t0=performance.now();cancelAnimationFrame(raf);(function f(now){const p=Math.min(1,Math.max(0,(now-t0)/1080));spin=end-64*(1-ease(p));turnTo();raf=p<1?requestAnimationFrame(f):0;if(p>=1)spin=end})(t0)}
function leave(then){if(!opened||leaving)return;leaving=true;after=then;if(history.state?.table)history.back();else shut()}
function shut(){leaving=true;const done=()=>{D.close();document.documentElement.style.overflow='';opened=leaving=false;const f=after;after=null;f?.()};if(H.calm)return done();
 const r=btn.getBoundingClientRect(),[x,y]=r.width?mid(r):[innerWidth-60,40];room.animate([{clipPath:`circle(${Math.hypot(innerWidth,innerHeight)}px at ${x}px ${y}px)`},{clipPath:`circle(0px at ${x}px ${y}px)`}],{duration:520,easing:'cubic-bezier(.7,0,.3,1)',fill:'forwards'}).onfinish=a=>{done();a.target.cancel()}}

/* add: the dish leaves the menu screen, the table comes in under it, the others make room and it is set down */
function add(row,from){if(opened)return;const key=id(row),was=bag.find(r=>id(r)===key),q0=was?.q,before=total();if(was)was.q=Math.min(MAX,was.q+row.q);else bag.push(row);last=null;
 if(H.calm||!from){save();open(row.n);return}
 const r0=from.getBoundingClientRect(),[x0,y0]=mid(r0),w0=from.offsetWidth||r0.width,h0=from.offsetHeight||r0.height;
 const q1=was?.q,T=was?null:bag.pop();if(was)was.q=q0;open(row.n);if(was)was.q=q1;else bag.push(T);if(bag.length===1&&!was){$('.tb-body').innerHTML='';$('.tb-go').textContent='Add something else';stage.classList.remove('empty')}
 reveal(x0,y0);const S=pack(bag.length);room.style.setProperty('--tint',row.c);
 const f=el(`<div class="tb-fly" style="left:${x0-w0/2}px;top:${y0-h0/2}px;width:${w0}px;height:${h0}px">${row.big}</div>`);D.append(f);
 let seat;setTimeout(()=>{lay();seat=seats.get(key);if(!was)seat.classList.add('wait')},430);
 const st=stage.getBoundingClientRect(),i=bag.findIndex(r=>id(r)===key),R=st.width*CLOTH/2,a=spin*Math.PI/180,[px,py]=S.p[i],[cx,cy]=mid(st),x1=cx+(px*Math.cos(a)-py*Math.sin(a))*R,y1=cy+(px*Math.sin(a)+py*Math.cos(a))*R,k=S.s*R*BOX[row.k]/Math.max(w0,h0),dx=x1-x0,dy=y1-y0,big=Math.max(k*1.5,.72);
 const go=f.animate([{transform:'none',easing:'cubic-bezier(.3,0,.4,1)'},{transform:'translateY(-14px) scale(1.05)',offset:.3,easing:'cubic-bezier(.5,0,.6,1)'},{transform:`translate(${dx*.62}px,${dy*.5-70}px) scale(${big}) rotate(${dx<0?-9:9}deg)`,offset:.7,easing:'cubic-bezier(.4,0,.7,.6)'},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],{duration:1320,fill:'forwards'});
 go.onfinish=()=>{f.remove();if(seat){seat.classList.remove('wait');seat.querySelector('.tb-lift').animate([{transform:'scale(1.02)'},{transform:'scale(.93)'},{transform:'scale(1.03)'},{transform:'none'}],{duration:430,easing:'ease-out'});seat.querySelector('.tb-up').prepend(el('<i class="tb-ring"></i>'));setTimeout(()=>seat.querySelector('.tb-ring')?.remove(),900)}
  shown=before;slip();save();const l=[...D.querySelectorAll('.tb-lines li')].find(l=>l.dataset.key===key);if(l){l.classList.add('new');l.parentNode.scrollTop=l.offsetTop-l.parentNode.offsetTop-30}};}

function init(h){H=h;
 document.querySelector('#opts').insertAdjacentHTML('afterend','<button type="button" class="sc-bag" id="bag"><span class="tb-mini" aria-hidden="true">0</span>Your table<span class="tb-sum"></span></button>');btn=document.querySelector('#bag');
 const mark='<svg viewBox="0 0 400 400" aria-hidden="true"><defs><path id="tb-ring" d="M200 200m0-148a148 148 0 1 1-.01 0"/></defs><text><textPath href="#tb-ring" textLength="912">Greedy’s Cafe and Bakehouse, make yourself at home, </textPath></text><circle cx="200" cy="200" r="126"/><circle cx="200" cy="200" r="178"/></svg>';
 D=el(`<dialog id="table" aria-label="Your table"><div class="tb-room"><button type="button" class="tb-back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span>Back</span></button>
  <div class="tb-stage" role="group" tabindex="0" aria-label="The table. Drag to turn it, or use the left and right arrow keys."><div class="tb-disc"><div class="tb-wood"></div><div class="tb-cloth"><div class="tb-mark">${mark}<span>${H.mascot()}</span></div></div><div class="tb-seats"></div></div><p class="tb-hint">Drag to turn the table</p></div>
  <section class="tb-slip" aria-label="The bill"><div class="tb-head"><h2>Your table</h2><span class="tb-count"></span><button type="button" class="tb-clear">Clear it</button></div><div class="tb-body"></div><div class="tb-sums" hidden></div><p class="tb-total" aria-live="polite"><span>To pay</span><b>₹0</b></p><p class="tb-note"></p><button type="button" class="tb-pay" hidden>Checkout</button><button type="button" class="tb-go"></button><p class="tb-demo">Demo ordering. Nothing is charged.</p></section></div></dialog>`);document.body.append(D);
 room=$('.tb-room');stage=$('.tb-stage');disc=$('.tb-disc');head();hands();
 btn.onclick=()=>{open();reveal(...mid(btn.getBoundingClientRect()))};
 D.addEventListener('cancel',e=>{e.preventDefault();leave()});addEventListener('popstate',()=>{if(opened)shut()});
 D.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){const l=e.target.closest('.tb-lines li');if(l)pick(l.dataset.key);return}
  if(b.dataset.q){const r=bag[+b.dataset.i],i=+b.dataset.i,q=b.dataset.q;r.q=Math.min(MAX,r.q+ +q);if(r.q<1){bag.splice(i,1);if(sel===id(r))sel=''}save();lay();slip();tint();($(`[data-i="${i}"][data-q="${q}"]:not(:disabled)`)||$('.tb-go')).focus({preventScroll:true})}
  else if(b.classList.contains('tb-seat')){if(!stage.dataset.moved)pick(b.dataset.key)}
  else if(b.dataset.x){const r=bag[+b.dataset.x];bag.splice(+b.dataset.x,1);if(sel===id(r))sel='';save();lay();slip();tint();$('.tb-go').focus({preventScroll:true})}
  else if(b.classList.contains('tb-pay'))leave(()=>{location.hash='checkout'});
  else if(b.classList.contains('tb-back'))leave();
  else if(b.classList.contains('tb-go'))leave(()=>{if(document.body.dataset.page!=='menu')location.hash='menu'});
  else if(b.classList.contains('tb-clear')){last=bag;bag=[];sel='';save();lay();slip();tint()}
  else if(b.classList.contains('tb-undo')){bag=last||[];last=null;save();lay();slip();tint()}});
 const over=(e,on)=>{const l=e.target.closest?.('.tb-lines li');if(l)seats.get(l.dataset.key)?.classList.toggle('hot',on)};D.addEventListener('mouseover',e=>over(e,true));D.addEventListener('mouseout',e=>over(e,false))}
/* for checkout and reorder */
const lines=()=>bag.map(r=>({...r})),put=rows=>{bag=rows.map(r=>({...r}));save()},clear=()=>{bag=[];save()};
addEventListener('storage',e=>{if(e.key===KEY){bag=load();head();if(opened){lay();slip();tint()}}});
addEventListener('shop:change',()=>{if(btn)head();if(opened)slip()});
window.TablePage={init,add,open:(...a)=>{open(...a);reveal(...mid(btn.getBoundingClientRect()))},lines,put,clear,count};
})();
