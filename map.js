/* DEMO DELIVERY MAP. Once an order is out for delivery, the tracking page shows the rider riding from the branch to the
   customer along a blue route. The streets are drawn, not real: they are made up from the order ID, so the same order
   always gets the same town. Only the direction from branch to customer comes from the real coordinates.
   Nothing here is GPS. The rider's position comes from the demo clock in order.js. */
window.RouteMap=(()=>{
const NS='http://www.w3.org/2000/svg';
function seeded(s){let h=1779033703;for(const c of s)h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
const r1=n=>Math.round(n*10)/10;
const NAMES=['Croissant Marg','Espresso Road','Sourdough Lane','Cinnamon Street','Latte Avenue','Biscotti Road','Macaron Marg','Mocha Lane'];

/* ---- the town: streets, blocks, a park or two, a canal, and the route along the streets ---- */
function town(o){const R=seeded(o.id),C=Shop.C,b=C.branches.find(x=>x.id===o.branch.id)||C.branches[0],a=o.address;
 const lat0=(b.lat+a.lat)/2,east=(a.lng-b.lng)*Math.cos(lat0*Math.PI/180)*111.32,south=-(a.lat-b.lat)*110.57,air=Math.hypot(east,south)||1;
 const th=(R()-.5)*.28,len=Math.max(380,Math.min(640,300+air*55)),v=[east/air,south/air];
 const B=rot([-v[0]*len/2,-v[1]*len/2],-th),D=rot([v[0]*len/2,v[1]*len/2],-th); /* in street-grid space */
 const sx=r1(B[0]),sy=r1(B[1]),ex=r1(D[0]),ey=r1(D[1]),side=()=>(R()<.5?-1:1)*(120+R()*70),x1=r1(Math.abs(ex-sx)<150?sx+side():sx+(ex-sx)*(.5+R()*.25)),y1=r1(Math.abs(ey-sy)<150?sy+side():sy+(ey-sy)*(.3+R()*.2));
 const lines=fixed=>{const out=[...new Set(fixed)];for(let c=-1250;c<1250;){c+=78+R()*52;if(out.every(f=>Math.abs(f-c)>44))out.push(r1(c))}return out.sort((p,q)=>p-q)};
 const xs=lines([sx,ex,x1]),ys=lines([sy,ey,y1]);
 let route=[[sx,sy],[sx,y1],[x1,y1],[x1,ey],[ex,ey]].filter((p,i,arr)=>!i||p[0]!==arr[i-1][0]||p[1]!==arr[i-1][1]);
 const onRoute=(x0,y0,x9,y9)=>route.some((p,i)=>{const q=route[i+1];if(!q)return false;const[lx,hx]=[Math.min(p[0],q[0]),Math.max(p[0],q[0])],[ly,hy]=[Math.min(p[1],q[1]),Math.max(p[1],q[1])];return x0>=lx-.1&&x9<=hx+.1&&y0>=ly-.1&&y9<=hy+.1});
 const big={x:new Set([x1,xs[Math.floor(R()*xs.length)]]),y:new Set([y1,ys[Math.floor(R()*ys.length)]])};
 let minor='',major='';
 for(const x of xs)for(let j=0;j<ys.length-1;j++){const s=`M${x} ${ys[j]}V${ys[j+1]}`;if(big.x.has(x))major+=s;else if(onRoute(x,ys[j],x,ys[j+1])||R()<.8)minor+=s}
 for(const y of ys)for(let i=0;i<xs.length-1;i++){const s=`M${xs[i]} ${y}H${xs[i+1]}`;if(big.y.has(y))major+=s;else if(onRoute(xs[i],y,xs[i+1],y)||R()<.8)minor+=s}
 let bld='',park='';
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const X=xs[i]+9,Y=ys[j]+9,W=xs[i+1]-xs[i]-18,H=ys[j+1]-ys[j]-18;if(W<14||H<14)continue;
  if(R()<.07){park+=`M${r1(X-3)} ${r1(Y-3)}h${r1(W+6)}v${r1(H+6)}h${r1(-W-6)}z`;continue}
  const n=1+Math.floor(R()*3),vert=W<H;for(let k=0;k<n;k++){const f0=k/n,f1=(k+1)/n,g=n>1?3:0;
   const bx=vert?X:X+W*f0+g,by=vert?Y+H*f0+g:Y,bw=vert?W:W/n-g*2,bh=vert?H/n-g*2:H;if(bw>6&&bh>6)bld+=`M${r1(bx)} ${r1(by)}h${r1(bw)}v${r1(bh)}h${r1(-bw)}z`}}
 const ry=Math.max(...route.map(p=>p[1]))+150+R()*120;let river=`M-1400 ${r1(ry)}`;for(let x=-1400;x<1400;x+=350)river+=`Q${x+175} ${r1(ry+(R()-.5)*160)} ${x+350} ${r1(ry+(R()-.5)*60)}`;
 const labels=[...big.x].map((x,k)=>({x,y:r1((ys[2]+ys[3])/2+k*240),v:1})).concat([...big.y].map((y,k)=>({x:r1((xs[3]+xs[4])/2+k*300),y,v:0})));
 const pick=[...NAMES].sort(()=>R()-.5);
 return{th,route,minor,major,bld,park,river,labels:labels.map((l,i)=>({...l,t:pick[i%pick.length]})),kmPerUnit:air/len,b,a}}

/* ---- where the rider is: from the demo clock ---- */
function travel(o){const at=s=>o.history.find(h=>h.s===s)?.at,out=at('out')||Date.now(),C=Shop.C,road=o.bill.roadKm||1;
 const demoMin=o.mode==='auto'?(()=>{const p=Shop.plan(o);return p.delivered-p.out})():Math.max(4,road/C.eta.speedKmh*60);
 const dur=demoMin*60000/C.demoClock;if(o.status==='delivered')return{p:1,min:0,km:0};const p=Math.max(0,Math.min(.985,(Date.now()-out)/dur));
 return{p,min:Math.max(1,Math.ceil((1-p)*demoMin)),km:Math.max(.1,(1-p)*road)}}

/* ---- drawing ---- */
const SCOOT='<g fill="none" stroke="#1967d2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="-6.5" cy="4.5" r="3.2"/><circle cx="7" cy="4.5" r="3.2"/><path d="M-6.5 4.5h7l3-7h3.5M10 -2.5l-3 7M-1 -1.5h-5.5"/><path d="M-3.5 -2.5l1.5-4.5h3" /></g>';
let cur=null;
function mount(host,o){if(cur&&cur.id===o.id&&cur.host===host)return cur.tick();stop();
 const T=town(o),wrap=document.createElement('div');wrap.className='rm-wrap';host.append(wrap);
 const pt=p=>rot(p,T.th),R=T.route.map(pt),segs=R.slice(1).map((q,i)=>Math.hypot(q[0]-R[i][0],q[1]-R[i][1])),L=segs.reduce((s,x)=>s+x,0);
 const d=T.route.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('');
 const nice=k=>{const m=[.1,.2,.25,.5,1,2,5].find(x=>x/T.kmPerUnit/k>=70)||5;return{m,u:m/T.kmPerUnit}};
 wrap.innerHTML=`<svg class="rm-svg" role="img" aria-label="Demo map: the rider's route from Greedy's ${o.branch.name} to your address">
  <rect class="rm-land" x="-3000" y="-3000" width="6000" height="6000"/>
  <g transform="rotate(${T.th*180/Math.PI})">
   <path class="rm-water" d="${T.river}"/><path class="rm-park" d="${T.park}"/><path class="rm-bld" d="${T.bld}"/>
   <path class="rm-minor-c" d="${T.minor}"/><path class="rm-major-c" d="${T.major}"/><path class="rm-minor" d="${T.minor}"/><path class="rm-major" d="${T.major}"/>
   ${T.labels.map(l=>`<text class="rm-street" x="${l.x}" y="${l.y}" ${l.v?`transform="rotate(-90 ${l.x} ${l.y})"`:''} dy="4">${l.t}</text>`).join('')}
   <path class="rm-route-c" d="${d}"/><path class="rm-route-done" d="${d}"/><path class="rm-route" d="${d}" pathLength="${r1(L)}"/>
  </g>
  <g class="rm-mk rm-from" data-x="${R[0][0]}" data-y="${R[0][1]}"><circle r="19" fill="${T.b.colour}" stroke="#fff" stroke-width="4"/><path d="M-7 -5h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM4 -3h2.5a2.5 2.5 0 0 1 0 5H4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><text class="rm-lab" y="38">Greedy’s ${o.branch.name}</text></g>
  <g class="rm-mk rm-to" data-x="${R[R.length-1][0]}" data-y="${R[R.length-1][1]}"><path d="M0 0C-4-9-15-17-15-29a15 15 0 0 1 30 0C15-17 4-9 0 0z" fill="#ea4335" stroke="#b31412" stroke-width="1.5"/><circle cy="-29" r="5.5" fill="#fff"/><text class="rm-lab" y="22">You${o.address.label?' · '+o.address.label:''}</text></g>
  <g class="rm-mk rm-rider"><circle class="rm-pulse" r="22"/><circle r="21" fill="#fff" stroke="#4285f4" stroke-width="3.5"/><g class="rm-face">${SCOOT}</g><g class="rm-chip"><rect x="-70" y="-62" width="140" height="30" rx="15"/><text y="-42"></text></g></g>
  <g class="rm-scale"><path d=""/><text></text></g>
 </svg>
 <div class="rm-ui"><p class="rm-note">Demo map. Not live GPS.</p><div class="rm-btns"><button type="button" data-z="1" aria-label="Zoom in">+</button><button type="button" data-z="-1" aria-label="Zoom out">−</button><button type="button" data-z="0" aria-label="Show the whole route"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button></div></div>`;
 const svg=wrap.querySelector('svg'),done=svg.querySelector('.rm-route-done'),rem=svg.querySelector('.rm-route'),rider=svg.querySelector('.rm-rider'),chip=rider.querySelector('text'),face=rider.querySelector('.rm-face'),scale=svg.querySelector('.rm-scale');
 done.setAttribute('pathLength',r1(L));
 const xsR=R.map(p=>p[0]),ysR=R.map(p=>p[1]),box={x0:Math.min(...xsR),x1:Math.max(...xsR),y0:Math.min(...ysR),y1:Math.max(...ysR)};
 const v={cx:0,cy:0,w:0,base:0};
 function fit(){const r=wrap.getBoundingClientRect(),asp=(r.height||400)/(r.width||600),bw=box.x1-box.x0+220,bh=box.y1-box.y0+250;v.w=Math.max(bw,bh/asp);v.base=v.w;v.cx=(box.x0+box.x1)/2;v.cy=(box.y0+box.y1)/2-10;view()}
 function view(){const r=wrap.getBoundingClientRect(),asp=(r.height||400)/(r.width||600),h=v.w*asp;svg.setAttribute('viewBox',`${v.cx-v.w/2} ${v.cy-h/2} ${v.w} ${h}`);
  const k=v.w/(r.width||600);svg.querySelectorAll('.rm-from,.rm-to').forEach(g=>g.setAttribute('transform',`translate(${g.dataset.x} ${g.dataset.y}) scale(${k})`));rider.dataset.k=k;
  const s=nice(k),px=s.u/k;scale.setAttribute('transform',`translate(${v.cx-v.w/2+16*k} ${v.cy+h/2-18*k}) scale(${k})`);scale.querySelector('path').setAttribute('d',`M0 -6V0H${r1(px)}V-6`);scale.querySelector('text').textContent=s.m<1?s.m*1000+' m':s.m+' km';scale.querySelector('text').setAttribute('x',r1(px+8));tick()}
 function at(f){let t=f*L;for(let i=0;i<segs.length;i++){if(t<=segs[i]||i===segs.length-1){const q=Math.min(1,t/(segs[i]||1)),A=R[i],Bp=R[i+1];return{x:A[0]+(Bp[0]-A[0])*q,y:A[1]+(Bp[1]-A[1])*q,dx:Bp[0]-A[0]}}t-=segs[i]}}
 function tick(){const fresh=Shop.getOrder(o.id)||o,t=travel(fresh),p=at(t.p),k=+rider.dataset.k||1,run=r1(t.p*L);
  rider.setAttribute('transform',`translate(${r1(p.x)} ${r1(p.y)}) scale(${k})`);face.setAttribute('transform',p.dx<0?'scale(-1 1)':'');
  done.style.strokeDasharray=`${run} ${r1(L)}`;rem.style.strokeDasharray=`0 ${run} ${r1(L)}`;
  const who=(fresh.rider||'Rider').replace(/ \(demo rider\)/,'');chip.textContent=fresh.status==='delivered'?`${who} is at your door`:`${who} · ${t.min} min`;
  rider.querySelector('rect').setAttribute('width',Math.max(110,chip.textContent.length*8.2+28));rider.querySelector('rect').setAttribute('x',-Math.max(110,chip.textContent.length*8.2+28)/2);
  const s=wrap.closest('.sh-mapcard')?.querySelector('.rm-left');if(s)s.textContent=fresh.status==='delivered'?'Delivered':`${t.km.toFixed(1)} km away · about ${t.min} min`;
  return t}
 let raf=0,last=0;const loop=now=>{if(!wrap.isConnected)return stop();if(now-last>120){tick();last=now}raf=requestAnimationFrame(loop)};
 /* drag with a mouse to look around; touch scrolls the page as usual */
 let drag=null;svg.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,y:e.clientY,cx:v.cx,cy:v.cy};svg.setPointerCapture(e.pointerId);wrap.classList.add('drag')});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const k=v.w/wrap.getBoundingClientRect().width;v.cx=drag.cx-(e.clientX-drag.x)*k;v.cy=drag.cy-(e.clientY-drag.y)*k;view()});
 const up=()=>{drag=null;wrap.classList.remove('drag')};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 wrap.querySelector('.rm-btns').onclick=e=>{const b=e.target.closest('[data-z]');if(!b)return;const z=+b.dataset.z;if(!z)return fit();v.w=Math.max(v.base*.35,Math.min(v.base*2.2,v.w*(z>0?.7:1/.7)));view()};
 let size='';const ro=new ResizeObserver(()=>{const r=wrap.getBoundingClientRect();if(!r.width)return;const z=Math.round(r.width)+'x'+Math.round(r.height);if(z===size)return;const first=!size;size=z;first?fit():view()});ro.observe(wrap);fit();raf=requestAnimationFrame(loop);
 cur={id:o.id,host,wrap,tick,stop:()=>{cancelAnimationFrame(raf);ro.disconnect()}}}
function stop(){if(cur){cur.stop();cur=null}}
/* keep the same map through a page redraw, so the zoom and the rider don't jump */
function adopt(host,o){if(cur&&cur.id===o.id&&cur.wrap){host.append(cur.wrap);cur.host=host;cur.tick();return true}return false}
return{mount,stop,adopt,travel};
})();
