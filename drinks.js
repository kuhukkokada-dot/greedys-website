/* The drinks screen. Everything about a drink is in DRINKS; prices and calories are from the cafe's printed beverage menu.
   hot / iced = [price, calories]   any = [price, calories] for drinks the menu does not split
   p = photo (img/d/<p>.webp) for hot, q = photo for iced, draw = a drawn glass where there is no photo
   world = background colour   sauce = colour of the drops   line = short description (ours, not the menu's) */
(()=>{
const DRINKS={
 'classic':{n:'Classic',start:4,extras:1,list:[
  {n:'Espresso',hot:[180,4],iced:[190,4],p:14,q:25,world:'#f6b981',sauce:'#6b3315',line:'Short, strong and straight to the point.'},
  {n:'Americano',hot:[210,4],iced:[230,4],p:9,q:23,world:'#dcc0a6',sauce:'#4a2413',line:'Espresso let down with water. Black, clean and long.'},
  {n:'Café Mocha',hot:[290,224],iced:[315,237],p:17,q:27,world:'#e9ad95',sauce:'#7a3f24',line:'Espresso, chocolate and milk in one cup.'},
  {n:'Flat White',hot:[245,124],p:15,world:'#bcdcee',sauce:'#c98a4b',line:'Smooth milk, a thin top and plenty of coffee.'},
  {n:'Cappuccino',hot:[230,109],iced:[250,69],p:12,q:20,world:'#ffe08a',sauce:'#e8953a',line:'Espresso under a thick, soft cap of foam.'},
  {n:'Café Latte',hot:[235,133],iced:[240,122],p:16,q:26,world:'#ffcfa1',sauce:'#d98a45',line:'The milky one. Easy at any hour.'},
  {n:'Cortado',hot:[225,43],p:13,world:'#cfe3d3',sauce:'#c27a35',line:'Equal parts espresso and milk, in a small glass.'},
  {n:'Cold Coffee',iced:[350,367],q:20,world:'#f3d9b0',sauce:'#c9945c',line:'Thick, creamy and frothy on top.'},
  {n:'Citrus Cold Brew',iced:[250,44],q:19,world:'#ffcf66',sauce:'#7a2c12',line:'Cold brew with a bright, citrus edge.'},
  {n:'Cold Brew',iced:[245,2],q:19,world:'#d9b8a4',sauce:'#4a1d0f',line:'Steeped cold and slow, so it stays smooth.'}]},
 'specials':{n:'Specials',start:4,extras:1,list:[
  {n:'Hot Chocolate',hot:[300,349],p:30,world:'#e6b7a2',sauce:'#6b3322',line:'Deep, thick chocolate in our own mug.'},
  {n:'Espresso On Tonic',iced:[315,58],q:22,world:'#ffc074',sauce:'#a34a16',line:'Espresso floated over cold tonic. Bitter, fizzy, bright.'},
  {n:'Dirty Matcha Latte',iced:[320,129],draw:['#7fae3a','#8a5227','#f4ead8','straw'],world:'#d6dfa6',sauce:'#7a9a2c',line:'Matcha and milk with a shot of espresso.'},
  {n:'Strawberry Matcha Latte',iced:[340,88],q:38,world:'#ffc3c1',sauce:'#e0565f',line:'Matcha on top, strawberry at the bottom. Stir, or don’t.'},
  {n:'Blueberry Matcha Latte',iced:[340,107],q:36,world:'#c9e08f',sauce:'#5b2a52',line:'Matcha over milk, with blueberry waiting underneath.'},
  {n:'Protein Coffee',iced:[330,205],q:28,tag:'New! 18 g protein',world:'#f5d6a4',sauce:'#c48a4c',line:'Creamy cold coffee with 18 grams of protein.'}]},
 'international-fares':{n:'International Fares',start:0,extras:1,list:[
  {n:'Café Vietnamese',iced:[325,141],q:18,world:'#ffb98a',sauce:'#5a1f12',line:'Strong iced coffee over a sweet, milky layer.'},
  {n:'Café Espanol',hot:[275,181],iced:[280,194],p:11,q:24,world:'#ffd98f',sauce:'#c9772f',line:'Espresso and milk, on the sweeter side.'}]},
 'tea':{n:'Tea',start:1,list:[
  {n:'Organic Himalayan',sub:'Green tea',hot:[150,0],p:37,world:'#cfe0ae',sauce:'#8a9a3a',line:'Light, clean green tea from the hills.'},
  {n:'Classic Chamomile',hot:[150,0],p:37,world:'#ffe3a0',sauce:'#c4631f',line:'Soft and floral. The one for slowing down.'},
  {n:'Hibiscus Rose',hot:[160,0],p:37,world:'#f7bccb',sauce:'#a3203a',line:'Tart hibiscus with a little rose.'},
  {n:'Hibiscus Mint Iced Tea',iced:[230,89],draw:['#c8304e','#a81f41','#dd5a6c','mint'],world:'#ffb8c0',sauce:'#c8304e',line:'Tart, minty and very cold.'},
  {n:'Apple Iced Tea',iced:[230,109],draw:['#d98a2b','#c26f1d','#eeb050','apple'],world:'#ffd884',sauce:'#c9761d',line:'Iced tea with crisp, sweet apple.'},
  {n:'Tea Cappuccino',hot:[220,105],p:39,world:'#f3c99f',sauce:'#d6853a',line:'Tea, topped like a cappuccino.'}]},
 'smoothies-shakes':{n:'Smoothies & Shakes',start:0,list:[
  {n:'Blueberry Smoothie',any:[350,215],q:41,world:'#e4b3e2',sauce:'#8e2a80',line:'Deep purple, and blueberry all the way down.'},
  {n:'Strawberry Smoothie',any:[360,257],q:44,world:'#ffbab2',sauce:'#dc6060',line:'Strawberries, blended until silky.'},
  {n:'Blueberry Shake',any:[345,271],q:40,world:'#d6c6f5',sauce:'#a468b4',line:'Creamy, with blueberries and mint on top.'},
  {n:'Strawberry Shake',any:[345,254],q:43,world:'#f8cbd3',sauce:'#b96a6a',line:'The classic pink one. Thick and cold.'},
  {n:'Paloma Cooler',iced:[180,102],q:42,tag:'New! Summer special',world:'#ffb79d',sauce:'#f26a4b',line:'Salted rim, grapefruit, mint and plenty of ice.'},
  {n:'Ube Smoothie',iced:[330,318],q:45,tag:'New! Summer special',world:'#d9cdf4',sauce:'#a88bd0',line:'Ube, the purple yam. Mellow, nutty and creamy.'}]}
};
const EXTRAS=[['Espresso',50],['Protein',150],['Lactose free milk',40],['Oat milk',40],['Almond milk',40],['Tonic water',40],['Vanilla ice cream',40]];
const KMAX=367,RS=n=>'₹'+n.toLocaleString('en-IN'),IC={l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
let H,root,hero,cat=null,at=0,shown=null,dir=1,qty=1,temp='',ex=new Set(),live=false,timer=0,kNow=0,kRaf=0,uid=0;
const $=(s,r=root)=>r.querySelector(s),el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};

/* ---- pieces ---- */
function glass([a,b,c,g]){const id='g'+(++uid),leaf=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0c-46-34-52-92-6-138 52 34 56 100 6 138Zm0-6-3-92" fill="#79b04a"/>`;
 return `<svg class="draw" viewBox="0 0 620 1100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>
 <path d="M58 262c8 200 60 420 84 700 60 60 276 60 336 0 24-280 76-500 84-700Z" fill="url(#${id})" stroke="none" opacity=".93"/><ellipse cx="310" cy="262" rx="252" ry="92" fill="${a}" stroke="none"/>
 ${g==='straw'||g==='apple'?'<path d="M372 300 470 34l92-22" stroke-width="30"/><path d="M372 300 470 34l92-22" stroke="#fff" stroke-width="8"/>':''}
 <path d="m176 250 92-34 66 50-84 44ZM334 236l84-22 52 48-80 34Z" fill="#ffffff8c" stroke-width="9"/>
 ${g==='mint'?leaf(330,250,-24)+leaf(352,246,22)+leaf(340,256,64):''}${g==='apple'?'<path d="M96 236c-34-88 30-160 118-150 44 60 26 150-34 188-30 12-66-6-84-38Z" fill="#f6efdc"/><path d="M96 236c-34-88 30-160 118-150" stroke="#c63b35" stroke-width="24"/><path d="m150 196 8 22" stroke-width="16"/>':''}
 <ellipse cx="310" cy="190" rx="284" ry="126"/><path d="M26 192c4 210 78 480 104 806 50 90 310 90 360 0 26-326 100-596 104-806"/><path d="M136 1000c60 50 288 50 348 0M196 420c14 180 34 330 44 470M424 420c-14 180-34 330-44 470" stroke-width="9" opacity=".55"/></svg>`}
const photo=d=>temp==='iced'||!d.p?d.q||d.p:d.p;
const pic=(d,small,n)=>d.draw?glass(d.draw):`<img ${n>17&&n!==30&&n!==37&&n!==39||n===13?'':'class="cupp"'} src="img/d/${small?'t/':''}${n}.webp" alt="${small?'':H.esc(d.n)}" draggable="false" decoding="async">`;
const val=d=>d.any||d[temp]||d.hot||d.iced,cost=d=>val(d)[0]+EXTRAS.reduce((s,e,i)=>s+(ex.has(i)?e[1]:0),0);
const cur=()=>DRINKS[cat].list[at];

/* ---- the switch ---- */
function spot(){const b=$('.sc-burst').getBoundingClientRect(),h=hero.getBoundingClientRect();return{b,h}}
function flood(colour){if(H.calm){hero.style.setProperty('--bg',colour);return}const{b,h}=spot(),f=el(`<div class="sc-flood" style="--to:${colour};--fx:${b.left-h.left+b.width*.5}px;--fy:${b.top-h.top+b.height*.22}px"></div>`);
 f.addEventListener('animationend',()=>{hero.style.setProperty('--bg',colour);f.remove()});$('.sc-floods').append(f)}
function splash(colour){if(H.calm)return;const{b,h}=spot(),box=$('.sc-drops');for(let i=0;i<14;i++){const a=Math.random()*Math.PI*2,r=140+Math.random()*260,d=document.createElement('i');d.className='sc-drop';
  d.style.cssText=`left:${b.left-h.left+b.width/2}px;top:${b.top-h.top+b.height*.42}px;width:${8+Math.random()*12}px;height:${10+Math.random()*14}px;animation-delay:${Math.random()*90}ms;--sauce:${colour};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r*.8+60}px;--rot:${Math.random()*360}deg`;box.append(d);setTimeout(()=>d.remove(),1200)}}
function show(i,d){const L=DRINKS[cat].list,n=(i+L.length)%L.length;if(n===at)return;dir=d??(n>at?1:-1);at=n;leave()}
function leave(){const d=cur();hero.style.setProperty('--dir',dir);flood(d.world);splash(d.sauce);$('.sc-band').className='sc-band out';$('.sc-burst').className='sc-burst out';mark();clearTimeout(timer);timer=setTimeout(()=>{fresh();paint()},H.calm?0:300)}
function fresh(){const d=cur();qty=1;ex.clear();temp=d.hot?'hot':d.iced?'iced':''}
function mark(){root.querySelectorAll('.sc-menu button').forEach((b,i)=>{if(i===at){b.setAttribute('aria-current','true');const m=$('.sc-menu');if(m.scrollWidth>m.clientWidth)m.scrollTo({left:b.offsetLeft-m.clientWidth/2+b.offsetWidth/2,behavior:H.calm?'auto':'smooth'})}else b.removeAttribute('aria-current')})}

function paint(){const d=cur(),C=DRINKS[cat],w=d.n.split(' '),half=Math.ceil(w.length/2),A=w.slice(0,half).join(' '),B=w.slice(half).join(' ')||A;
 hero.style.setProperty('--world',d.world);
 $('.sc-band').replaceWith(el(`<div class="sc-band in" aria-hidden="true"><div class="sc-track">${Array.from({length:12},(_,k)=>`<span style="animation-delay:${(k%6)*40}ms">${H.esc(k%2?B:A)}</span>`).join('')}</div></div>`));
 cup();badge();
 $('.sc-info').replaceWith(el(`<div class="sc-info"><p class="sc-cat">${H.esc(d.sub?C.n+', '+d.sub.toLowerCase():d.tag?.includes('Summer')?'Summer special':C.n)}</p><h1 class="sc-name">${H.esc(d.n)}</h1><p class="sc-line">${H.esc(d.line)}</p>
  ${d.hot&&d.iced?`<div class="sc-serve" role="group" aria-label="How would you like it"><button type="button" data-temp="hot">Hot</button><button type="button" data-temp="iced">Iced</button></div>`:d.any?'':`<div class="sc-serve"><span>Served ${d.hot?'hot':'iced'}</span></div>`}
  <div class="sc-heat"><div class="top"><span>Calories</span><b><span class="kc">${Math.round(kNow)}</span><small>kcal</small></b></div><div class="sc-gauge"><i></i></div></div>
  <div class="sc-ex"><div class="sc-buy"><div class="sc-qty"><button type="button" data-q="-1" aria-label="One less">−</button><b aria-live="polite">1</b><button type="button" data-q="1" aria-label="One more">+</button></div><button type="button" class="sc-add">Add to table <span class="sep"></span><span class="amt"></span></button></div>
  ${C.extras?`<button type="button" class="sc-more" aria-expanded="false"><span>Add extras</span><i>+</i></button>`:''}</div></div>`));
 numbers();fit()}
function cup(){const d=cur();$('.sc-burst').replaceWith(el(`<div class="sc-burst in"><div class="ph">${pic(d,0,photo(d))}</div></div>`))}
function badge(){const d=cur();$('.sc-badge').replaceWith(el(`<div class="sc-badge pop"><svg class="ring" viewBox="0 0 132 132" aria-hidden="true"><defs><path id="sc-ring" d="M66 66m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"/></defs><text><textPath href="#sc-ring" textLength="306">Greedy’s Cafe and Bakehouse · Delhi NCR ·</textPath></text></svg>${d.tag?`<b>${H.esc(d.tag)}</b>`:`<b class="pr">${RS(val(d)[0])}</b>`}</div>`))}
function numbers(){const d=cur(),k=val(d)[1];root.querySelectorAll('[data-temp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.temp===temp));$('.sc-qty b').textContent=qty;$('.amt').textContent=RS(cost(d)*qty);
 const m=$('.sc-more');if(m)m.firstChild.textContent=ex.size?`${ex.size} ${ex.size===1?'extra':'extras'} added`:'Add extras';
 const g=$('.sc-gauge i');g.style.setProperty('--h',kNow/KMAX);requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.setProperty('--h',Math.max(.02,k/KMAX))));
 cancelAnimationFrame(kRaf);const from=kNow,t0=performance.now(),n=$('.kc');if(H.calm){kNow=k;n.textContent=k;return}(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/1100));kNow=from+(k-from)*(1-(1-p)**4);n.textContent=Math.round(kNow);if(p<1)kRaf=requestAnimationFrame(f);else kNow=k})(t0)}
/* long names shrink until the longest word fits the column */
function fit(){const n=$('.sc-name');n.style.removeProperty('font-size');let s=parseFloat(getComputedStyle(n).fontSize);const low=$('.sc-nav').getBoundingClientRect().bottom+8,tight=()=>n.scrollWidth>n.clientWidth+1||$('.sc-info').offsetTop-$('.sc-info').offsetHeight/2+hero.getBoundingClientRect().top<low&&innerWidth>760;for(let i=0;i<16&&tight();i++){s*=.95;n.style.setProperty('font-size',s+'px','important')}}

/* ---- screen ---- */
function build(){hero=$('.sc-hero');const C=DRINKS[cat],d=cur();hero.style.setProperty('--world',d.world);
 $('.sc-nav').innerHTML=`<a href="#menu" aria-label="Back to the menu">${IC.l}Menu</a>`+Object.entries(DRINKS).map(([k,c])=>`<a href="#menu/${k}" ${k===cat?'aria-current="page"':''}>${H.esc(c.n)}</a>`).join('');
 const a=$('.sc-nav [aria-current]'),N=$('.sc-nav');if(N.scrollWidth>N.clientWidth)N.scrollLeft=a.offsetLeft-N.clientWidth/2+a.offsetWidth/2;
 const m=$('.sc-menu');m.style.setProperty('--n',C.list.length);m.innerHTML=C.list.map((x,i)=>`<li><button type="button" data-i="${i}" aria-label="${H.esc(x.n)}">${pic(x,1,x.p||x.q)}<span>${H.esc(x.n)}</span></button></li>`).join('');mark()}
/* called by the router with the category in the address */
function open(slug,instant){if(!DRINKS[slug]||slug===cat&&!instant)return;const K=Object.keys(DRINKS),first=!cat||instant;dir=first?1:K.indexOf(slug)>K.indexOf(cat)?1:-1;cat=slug;at=DRINKS[slug].start;build();
 if(first){fresh();hero.style.setProperty('--bg',cur().world);hero.style.setProperty('--dir',1);paint();splash(cur().sauce)}else leave();
 document.title=DRINKS[slug].n+", Greedy's"}
/* from the menu: the drink's colour pours out of the photo you clicked */
let pouring=false;
function pour(from,slug){const r=(from.querySelector('.pic')||from).getBoundingClientRect(),c=DRINKS[slug],f=c?{colour:c.list[c.start].world,src:`img/d/${c.list[c.start].p||c.list[c.start].q}.webp`}:FoodPage.first(slug),w=f.colour;if(pouring)return;if(H.calm){location.hash='menu/'+slug;return}
 pouring=true;const p=el(`<div class="sc-pour" style="--to:${w};--fx:${r.left+r.width/2}px;--fy:${r.top+r.height*.4}px"></div>`);document.body.append(p);if(f.src)new Image().src=f.src;
 setTimeout(()=>{location.hash='menu/'+slug;setTimeout(()=>{p.style.opacity=0;pouring=false;setTimeout(()=>p.remove(),380)},90)},740)}

/* ---- onto the table: see table.js ---- */
const CUPS=new Set([9,11,12,14,15,16,17,30,37,39]);
function add(){const d=cur(),n=photo(d);TablePage.add({n:d.n,note:[d.any?'':temp==='hot'?'Hot':'Iced',...EXTRAS.filter((e,i)=>ex.has(i)).map(e=>e[0])].filter(Boolean).join(', '),big:d.draw?glass(d.draw):`<img src="img/d/${n}.webp" alt="" draggable="false">`,k:!d.draw&&CUPS.has(n)?'own':'glass',c:d.sauce,u:cost(d),q:qty},$('.sc-burst img,.sc-burst .draw'))}

/* ---- wiring ---- */
function init(h){H=h;root=document.querySelector('#p-drinks');
 root.innerHTML=`<div class="sc-hero" role="region" aria-roledescription="carousel" aria-label="Drinks"><div class="sc-floods"></div><div class="sc-band"></div><div class="sc-burst"></div><div class="sc-badge"></div><div class="sc-drops"></div><div class="sc-info"></div><div class="sc-nav" role="navigation" aria-label="Drink categories"></div><ol class="sc-menu" aria-label="Drinks"></ol><div class="sc-step"><button type="button" class="sc-arrow" data-step="-1" aria-label="Previous drink">${IC.l}</button><span class="sc-count"><b></b> of <i style="font-style:normal"></i></span><button type="button" class="sc-arrow" data-step="1" aria-label="Next drink">${IC.r}</button></div></div>`;hero=$('.sc-hero');
 const count=()=>{$('.sc-count b').textContent=at+1;$('.sc-count i').textContent=DRINKS[cat].list.length};new MutationObserver(()=>cat&&count()).observe($('.sc-menu'),{subtree:true,attributes:true,childList:true});
 root.addEventListener('click',e=>{const t=e.target.closest('button,label');if(!e.target.closest('.sc-pop,.sc-more')){$('.sc-pop')?.remove();$('.sc-more')?.setAttribute('aria-expanded',false)}if(!t)return;const D=t.dataset;
  if(D.i)show(+D.i);else if(D.step)show(at+ +D.step,+D.step);else if(D.q){qty=Math.min(20,Math.max(1,qty+ +D.q));numbers()}else if(t.classList.contains('sc-add'))add();
  else if(D.temp&&D.temp!==temp){temp=D.temp;dir=temp==='iced'?1:-1;hero.style.setProperty('--dir',dir);splash(cur().sauce);$('.sc-burst').className='sc-burst out';clearTimeout(timer);timer=setTimeout(()=>{cup();if(!cur().tag)badge()},H.calm?0:300);numbers()}
  else if(t.classList.contains('sc-more')){const o=$('.sc-pop');t.setAttribute('aria-expanded',!o);if(o)o.remove();else $('.sc-ex').append(el(`<div class="sc-pop">${EXTRAS.map((x,i)=>`<label><input type="checkbox" value="${i}" ${ex.has(i)?'checked':''}>${x[0]}<b>${RS(x[1])}</b></label>`).join('')}</div>`))}});
 root.addEventListener('change',e=>{const i=+e.target.value;e.target.checked?ex.add(i):ex.delete(i);numbers()});
 addEventListener('keydown',e=>{if(!live||document.querySelector('dialog[open]')||e.target.closest?.('input'))return;if(e.key==='ArrowRight')show(at+1,1);if(e.key==='ArrowLeft')show(at-1,-1);if(e.key==='Escape'){$('.sc-pop')?.remove();$('.sc-more')?.setAttribute('aria-expanded',false)}});
 let sx=null,sy=0;hero.addEventListener('touchstart',e=>{sx=e.target.closest('.sc-menu,.sc-nav')?null:e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});hero.addEventListener('touchend',e=>{if(sx===null)return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y))show(at+(x<0?1:-1),x<0?1:-1);sx=null},{passive:true});
 if(!H.calm)hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$('.sc-burst').style.transform=`translate(calc(-50% + ${x*26}px),calc(-50% + ${y*18}px)) rotate(${x*4}deg)`},{passive:true});
 addEventListener('resize',()=>live&&fit())}
window.DrinksPage={init,open,pour,has:s=>!!DRINKS[s],find:n=>{for(const c of Object.values(DRINKS))for(const d of c.list)if(d.n===n)return d},get pouring(){return pouring},on(v,slug){if(v&&!live){live=true;cat=null;open(slug,true)}else if(!v&&live){live=false;clearTimeout(timer);document.title="Greedy's website preview"}}};
})();
