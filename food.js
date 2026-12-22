/* The food screen. Everything about a dish is in FOOD; prices and calories are from the cafe's printed food menu.
   veg / non = [price, calories]   any = the same, where the menu does not mark veg or non-veg
   word = the giant word   dial = short name on the arc   p = photo (img/e/<p>.webp), pn = photo for non-veg, draw = drawn plate, no photo yet
   x = the two loose pieces   bg = centre, middle and edge of the glow   line, notes = short descriptions (ours, not the menu's) */
(()=>{
const N='#143a63',C='#fff6e6';
const FOOD={
 'all-day-breakfast':{n:'All Day Breakfast',list:[
  {n:'Scrambled Eggs On Toast',word:'scrambled',dial:'Scrambled eggs',non:[315,467],p:'scrambled',x:['egg','tomato'],bg:['#fff0a8','#ffd24d','#f6b02c'],ink:N,w:'#fffbe9',line:'Soft scrambled eggs piled on toast, with a little salad on the side.',notes:['Two slices','Side salad']},
  {n:'Fried Eggs On Toast',word:'fried eggs',dial:'Fried eggs',non:[315,414],draw:'eggs',x:['egg','toast'],bg:['#ffd9a0','#ffb053','#f59434'],ink:N,w:'#fff3df',line:'Fried eggs, runny in the middle, on proper toast.',notes:['On toast']}]},
 'till-12-noon':{n:'Till 12 Noon',list:[
  {n:'Classic French Toast',word:'french toast',dial:'French toast',non:[265,1218],draw:'french',x:['toast','egg'],bg:['#f0b27a','#a85a24','#6d3212'],ink:C,w:'#ffe6c9',line:'Thick, golden and only until noon. Set an alarm.',notes:['Mornings only']}]},
 'open-toast':{n:'Open Toast',list:[
  {n:'Mushroom Feta',word:'mushroom',dial:'Mushroom feta',veg:[275,266],p:'mushroom-feta',x:['lettuce','tomato'],bg:['#8fb35a','#4b7532','#24431c'],ink:C,w:'#eef6d9',line:'Creamy mushrooms on open toast, under a snowfall of feta.',notes:['Two slices','Side salad']},
  {n:'Creamy Chicken',word:'creamy',dial:'Creamy chicken',non:[290,391],p:'creamy-chicken',x:['loaf','basil'],bg:['#ffe9c4','#f9cf92','#efb067'],ink:N,w:'#fffaf0',line:'Four little toasts, creamy chicken and plenty of green.',notes:['Four toasts']}]},
 'sandwiches':{n:'Sandwiches',bread:1,list:[
  {n:'Paneer Tikka Sandwich',word:'paneer tikka',dial:'Paneer tikka',veg:[355,457],p:'paneer-tikka',x:['chip','lettuce'],bg:['#ffa25c','#c9480b','#8a2b06'],ink:C,w:'#ffe3cc',line:'Spiced paneer tikka and crunch, grilled, with crisps on the side.'},
  {n:'Chicken Tikka Sandwich',word:'chicken tikka',dial:'Chicken tikka',non:[360,412],p:'chicken-tikka',x:['tomato','chip'],bg:['#e8574a','#b3261e','#6a0f12'],ink:C,w:'#ffdcd2',line:'Tikka chicken packed between grilled slices, with crisps.'},
  {n:'Grilled Cheese',word:'cheese',dial:'Grilled cheese',veg:[370,290],p:'grilled-cheese',x:['chip','tomato'],bg:['#ffe98a','#ffc93a','#f7ad1e'],ink:N,w:'#fffbe6',line:'Molten in the middle, striped on the outside, with a pot to dip into.'},
  {n:'Peri Peri Chicken',word:'peri peri',dial:'Peri peri chicken',non:[360,772],p:'peri-peri',x:['tomato','lettuce'],bg:['#ff6b57','#c92619','#7d0f10'],ink:C,w:'#ffe0d6',line:'Peri peri chicken, pressed hot. A bit fiery, on purpose.'},
  {n:'Pesto Grilled',word:'pesto',dial:'Pesto grilled',veg:[355,739],p:'pesto-grilled',x:['basil','chip'],bg:['#8cc27a','#3c7a42','#1c4426'],ink:C,w:'#e4f6d9',line:'Green, herby pesto and vegetables, pressed until it crackles.'},
  {n:'Mushroom Croissant',word:'mushroom',dial:'Mushroom croissant',veg:[290,227],p:'mushroom-croissant',plain:1,x:['croissant','chip'],bg:['#f3c58c','#a35e26','#6b390d'],ink:C,w:'#ffe9cc',line:'A butter croissant, split and stuffed with mushrooms.'},
  {n:'Togarashi Chicken',word:'togarashi',dial:'Togarashi chicken',non:[355,583],p:'togarashi',x:['chip','lettuce'],bg:['#7fb4e6','#326da7','#173f6b'],ink:C,w:'#e3f1fb',line:'Chicken with Japanese seven-spice, wrapped and stacked tall.'}]},
 'waffles':{n:'Waffles',list:[
  {n:'Chocolate Nutella Waffle',word:'nutella',dial:'Chocolate Nutella',veg:[325,1462],p:'waffle',x:['almond','brownie'],bg:['#a8683f','#6e3a1d','#2c1206'],ink:C,w:'#f6dcc0',line:'Nutella in every square, almonds over the top. Bring a friend. Or don’t.',notes:['Flaked almonds','Made to share']}]},
 'pasta':{n:'Pasta',list:[
  {n:'Pesto Pasta',word:'pesto',dial:'Pesto',veg:[425,924],non:[460,925],p:'pesto',x:['basil','tomato'],bg:['#b9d66b','#4f7a24','#2d5212'],ink:C,w:'#f1f8d6',line:'Penne in bright green pesto, with toast for the bowl.',notes:['Penne','Toast on the side']},
  {n:'Arrabbiata',word:'arrabbiata',dial:'Arrabbiata',veg:[425,404],non:[450,461],p:'arrabbiata',x:['tomato','basil'],bg:['#ff6a4a','#c42712','#7c120a'],ink:C,w:'#ffddcf',line:'Tomato, garlic and chilli. Arrabbiata means angry, after all.',notes:['Spaghetti','Toast on the side']},
  {n:'Aglio Olio',word:'aglio olio',dial:'Aglio olio',veg:[450,948],non:[475,951],p:'aglio',x:['basil','toast'],bg:['#fff2c2','#ffdf82','#f5c455'],ink:N,w:'#fffdf2',line:'Garlic, olive oil and not much else. That is the point.',notes:['Spaghetti','Toast on the side']},
  {n:'Alfredo',word:'alfredo',dial:'Alfredo',veg:[425,1052],non:[460,1043],p:'alfredo',x:['loaf','basil'],bg:['#d5ebf6','#9ccbe8','#74aed6'],ink:N,w:'#f6fcff',line:'Penne in a rich, creamy white sauce with vegetables.',notes:['Penne','Toast on the side']},
  {n:'Mushroom Pasta',word:'mushroom',dial:'Mushroom',veg:[425,887],draw:'mushroom',x:['basil','loaf'],bg:['#cdb49b','#7f5d42','#46301f'],ink:C,w:'#f3e4d3',line:'Mushrooms cooked down slowly and tossed through pasta.',notes:['Mushrooms']},
  {n:'Spaghetti & Meatballs',word:'meatballs',dial:'Spaghetti & meatballs',non:[475,940],p:'meatballs',x:['tomato','basil'],bg:['#e0664a','#a8321c','#5c150b'],ink:C,w:'#ffdccb',line:'The big one. Spaghetti, red sauce and proper meatballs.',notes:['Spaghetti','Grilled toast']}]},
 'bowls-platters':{n:'Bowls & Platters',list:[
  {n:'Healthy Bowl',word:'healthy',dial:'Healthy bowl',veg:[320,364],non:[320,370],p:'healthy-veg',pn:'healthy-chicken',x:['tomato','lettuce'],bg:['#9ccf6a','#3d7a37','#1f4d22'],ink:C,w:'#ecf8da',line:'Crunchy vegetables, olives and seeds, with sourdough to keep it honest.',notes:['Olives','Sourdough']},
  {n:'Hummus & Falafel Platter',word:'hummus',dial:'Hummus & falafel',veg:[310,440],non:[335,493],p:'hummus',x:['falafel','pita'],bg:['#ffd7a8','#f8b06b','#f19a50'],ink:N,w:'#fff4e5',line:'Falafel, pita, salad and two things to dip into.',notes:['Pita','Two dips']},
  {n:'Egg Platter',word:'egg platter',dial:'Egg platter',non:[305,655],p:'egg-platter',x:['egg','tomato'],bg:['#ffef9c','#ffd53d','#f9b928'],ink:N,w:'#fffce8',line:'Boiled eggs, corn, olives and vegetables, lined up like a paintbox.',notes:['Boiled eggs','Toast']}]},
 'burgers':{n:'Burgers',list:[
  {n:'Veg Burger',word:'veg burger',dial:'Veg burger',veg:[300,597],p:'veg-burger',x:['lettuce','tomato'],bg:['#7fc6b8','#2a746d','#124843'],ink:C,w:'#dff6f0',line:'Crisp patty, soft bun, lettuce and pickles. Crisps on the side.',notes:['Crisps on the side']},
  {n:'Chicken Burger',word:'chicken',dial:'Chicken burger',non:[300,445],p:'chicken-burger',x:['chip','lettuce'],bg:['#ffcf7a','#ffb044','#f79a2c'],ink:N,w:'#fff6e2',line:'Crunchy chicken in a glossy bun. Two hands recommended.',notes:['Crisps on the side']}]},
 'dessert':{n:'Dessert',list:[
  {n:'Skillet Cookie Ice-Cream',word:'cookie',dial:'Skillet cookie',any:[275,335],draw:'skillet',x:['cookie','cookie2'],bg:['#c98a5c','#7d4325','#3d1c0d'],ink:C,w:'#fbe2c8',line:'A warm cookie in its pan, with ice cream melting into the edges.',notes:['Baked in a skillet','Ice cream']},
  {n:'Chocolate Brownie Ice-Cream',word:'brownie',dial:'Chocolate brownie',any:[265,403],draw:'brownie',x:['brownie','cookie'],bg:['#fbd5df','#f3a8bd','#ec90a9'],ink:N,w:'#fff5f8',line:'Chocolate brownie, cold ice cream, very little conversation.',notes:['Ice cream']}]}
};
/* the Bakehouse categories come from bake.js and get their own row of tabs */
for(const[k,c]of Object.entries(window.BAKE||{}))FOOD[k]={...c,bake:1};
const CAFE={v:'Vasant Kunj',d:'Dwarka',g:'Gurgaon'},where=a=>a.length>2?'All three cafes':[...a].map(x=>CAFE[x]).join(' and ')+(a.length<2?' only':'');
const BREAD=[['Sourdough',764],['Focaccia',484],['Tortilla wrap',281]];
/* where the loose pieces float, in dish-widths from the middle; w picks the first or second piece */
const SC=[[-.8,-.4,.21,-18,1,0],[.84,-.34,.17,24,.8,1],[-1.02,.2,.12,40,.5,1,1.5],[.72,.3,.2,-32,1.25,0,0,1],[-.6,.5,.11,12,.6,1],[1.12,.1,.12,-8,.45,0,2],[-1.3,-.14,.3,28,1.8,0,6,1],[.5,-.55,.1,60,.55,1],[1.44,-.2,.26,14,1.7,1,5,1]];
const DUR=1300,step=n=>Math.min(.85,10/Math.max(1,n-1)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,c01=t=>Math.min(1,Math.max(0,t)),RS=n=>'₹'+n.toLocaleString('en-IN');
let H,root,track,box,cat='',turn=0,kind='veg',bread=0,busy=null,wait=null,live=false,raf=0;
const $=s=>root.querySelector(s),el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild},L=()=>FOOD[cat].list,cur=()=>L()[turn];

/* ---- drawn plates, seen from above ---- */
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const PLATE=(r=276)=>`<circle cx="300" cy="300" r="${r}" fill="#f8ecdc"/><circle cx="300" cy="300" r="${r-15}" stroke="#862800" stroke-width="6"/><circle cx="300" cy="300" r="${r-72}" stroke-width="3" opacity=".25"/>`;
const SLICE=(x,y,r,f,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-78-70c-34-46 28-66 78-64s112 18 78 64V88q-78 22-156 0Z" fill="${f}"/><path d="M-60-62c-20-30 22-46 60-44s80 14 60 44V72q-60 14-120 0Z" stroke-width="3" opacity=".35"/>`;
const SCOOP=(x,y,r,f)=>`<g transform="translate(${x} ${y}) scale(${r/70})"><path d="M-70 6c-6-52 32-80 70-80s76 28 70 80c-6 24-26 14-36 4-8 22-30 22-40 6-10 18-34 14-38-4-8 16-28 12-26-6Z" fill="${f}"/><path d="M-36-34q14-22 38-24" stroke="#fff" stroke-width="9"/></g>`;
const LEAF=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0c-26-18-28-54 0-76 28 22 26 58 0 76Zm0-6v-50" fill="#7db04c"/></g>`;
const DRAW={
 eggs:()=>PLATE()+SLICE(212,262,-14,'#e7a85a')+'<path d="M-62-6c-10-50 34-62 60-52s70 8 62 52-10 62-54 58-60-8-68-58Z" fill="#fff"/><circle cx="0" cy="-2" r="28" fill="#ffb22e"/><path d="M-10-14q6-8 14-8" stroke="#fff"/></g>'+SLICE(384,326,12,'#e7a85a')+'<path d="M-62-6c-10-50 34-62 60-52s70 8 62 52-10 62-54 58-60-8-68-58Z" fill="#fff"/><circle cx="4" cy="-4" r="28" fill="#ffb22e"/><path d="M-6-16q6-8 14-8" stroke="#fff"/></g>'+LEAF(232,470,-50)+LEAF(236,474,-8)+LEAF(240,472,38)+'<circle cx="300" cy="474" r="25" fill="#e0452f"/>',
 french:()=>PLATE()+'<path d="M150 330c-20-90 60-190 170-186s170 90 140 190-120 130-190 110-104-50-120-114Z" fill="#b9601f" opacity=".55" stroke="none"/>'+SLICE(236,346,-28,'#d98a35')+'</g>'+SLICE(362,336,20,'#e39a44')+'</g>'+SLICE(300,262,-4,'#eeb05a')+'<path d="M-40-20h50v44h-50Z" transform="rotate(12)" fill="#ffe79a"/><path d="M-70 40q20 30 44 4t46 10 46-14" stroke="#8a3d10" stroke-width="13"/></g>'+LEAF(446,186,40),
 mushroom:()=>{const r=rnd(41);let s=PLATE()+'<circle cx="300" cy="300" r="206" fill="#d9b48a"/>';for(let i=0;i<30;i++){const a=r()*6.283,d=Math.sqrt(r())*160;s+=`<g transform="translate(${300+Math.cos(a)*d} ${300+Math.sin(a)*d}) rotate(${r()*180})"><rect x="-44" y="-13" width="88" height="26" rx="8" fill="#f4d49a"/><path d="M-30-2h56" stroke-width="2.5" opacity=".4"/></g>`}
  for(let i=0;i<9;i++){const a=i*.7+.3,d=i%3*62+26;s+=`<g transform="translate(${300+Math.cos(a*2.2)*d} ${300+Math.sin(a*2.2)*d}) rotate(${i*47})"><path d="M-36 0c0-30 18-42 36-42s36 12 36 42c-10 6-18 4-24 2v26q-12 10-24 0V2c-8 2-16 4-24-2Z" fill="#a9795a"/><path d="M-22-8q22-20 44 0" stroke-width="3" opacity=".5"/></g>`}return s+LEAF(312,250,-24)+LEAF(320,254,30)},
 skillet:()=>{const r=rnd(7);let s='<path d="M478 122 566 34q22-18 38 0t0 38l-88 88Z" fill="#3b4650"/><circle cx="582" cy="54" r="8" fill="#f8ecdc"/><circle cx="286" cy="314" r="262" fill="#3b4650"/><circle cx="286" cy="314" r="226" fill="#d08a44"/>';for(let i=0;i<40;i++){const a=i*2.4+r()*.3,d=Math.sqrt((i+.5)/40)*206;s+=`<circle cx="${286+Math.cos(a)*d}" cy="${314+Math.sin(a)*d}" r="${9+r()*12}" fill="#5b2a14" stroke-width="4"/>`}return s+SCOOP(238,296,86,'#fff3dc')+SCOOP(344,346,78,'#fbd0dc')+'<path d="M190 258q30 26 52-4t52 20 44 40 60-6" stroke="#5b2a14" stroke-width="15"/>'},
 focaccia:()=>{const r=rnd(19);let s='<g transform="rotate(-8 300 300)"><rect x="62" y="118" width="476" height="372" rx="64" fill="#c98232"/><rect x="76" y="126" width="448" height="336" rx="54" fill="#efb75c"/>';for(let y=0;y<4;y++)for(let x=0;x<6;x++)s+=`<ellipse cx="${124+x*70+(y%2)*18+r()*10}" cy="${172+y*78+r()*12}" rx="${15+r()*7}" ry="${11+r()*5}" fill="#d89438" stroke-width="4"/>`;for(const[x,y]of[[190,214],[352,190],[452,270],[250,330],[398,372],[136,392]])s+=`<circle cx="${x}" cy="${y}" r="27" fill="#df4a32"/><path d="M${x-10} ${y-9}q8-8 18-5" stroke="#fff" stroke-width="6"/>`;return s+LEAF(300,262,-30)+LEAF(312,266,26)+LEAF(180,300,70)+LEAF(470,350,-60)+LEAF(330,420,100)+LEAF(210,420,-40)+'</g>'},
 brownie:()=>PLATE()+'<g transform="translate(286 340) rotate(-14)"><path d="M-118-70 96-92 122 62-96 92Z" fill="#6b3418"/><path d="M-96 92-92 122 126 90 122 62Z" fill="#4a2110"/><path d="M-70-40l26 10M10-56l30 4M-40 30l34-6M50 14l28 8M-78 44l18 10M76-44l14 12" stroke="#f0c98d" stroke-width="11"/></g>'+SCOOP(264,262,84,'#fff3dc')+SCOOP(380,276,72,'#f7c1d1')+'<path d="M196 214q28 34 54 2t56 18 40 24 74-10" stroke="#4a2110" stroke-width="15"/><circle cx="268" cy="172" r="22" fill="#d5263a"/><path d="M270 150q10-38 44-46"/>'+LEAF(452,430,120)};
const drawn=k=>`<svg class="plated" viewBox="0 0 600 600" aria-hidden="true">${DRAW[k]()}</svg>`;
const path=(p,t)=>`img/${typeof p==='number'?'b':'e'}/${t?'t/':''}${p}.webp`,photo=d=>kind==='non'&&d.pn?d.pn:d.p,pic=d=>d.draw?drawn(d.draw):`<img src="${path(photo(d))}" alt="${H.esc(d.n)}" draggable="false" decoding="async">`,thumb=d=>d.draw?drawn(d.draw):`<img src="${path(photo(d),1)}" alt="">`;
const val=d=>d.any||d[kind]||d.veg||d.non;

/* ---- pieces ---- */
const flood=(d,x='')=>`<div class="cr-flood ${x}" style="--a:${d.bg[0]};--b:${d.bg[1]};--c:${d.bg[2]}"></div>`;
const word=d=>`<div class="cr-word" style="--len:${Math.max(6,d.word.length)};color:${d.w}">${[...d.word].map((c,i)=>`<span style="--li:${i}">${c===' '?'&nbsp;':c}</span>`).join('')}</div>`;
const tops=(d,f)=>SC.map((s,i)=>!!s[7]===f?`<div class="cr-top" style="--x:${s[0]};--y:${s[1]};--s:${s[2]};--r:${s[3]}deg;--d:${s[4]};--bl:${s[6]||0}px;--n:${i}"><span class="cr-par"><img src="img/e/x/${d.x[s[5]]}.webp" alt="" draggable="false"></span></div>`:'').join('');
const PLATED=new Set([1,2,3,4,8,73,76,78,83,92,93,94,95,97,99,100,103]);
const pie=(d,c)=>`<div class="cr-pie ${c} ${typeof d.p==='number'&&!PLATED.has(d.p)?'solo':''}"><div class="cr-spin">${pic(d)}</div></div>`;
const onNext=(e,s)=>{void e.offsetWidth;requestAnimationFrame(()=>e.querySelectorAll?[...(s?e.querySelectorAll(s):[e])].forEach(x=>x.classList.add('is-on')):0)};
function dial(){box.classList.toggle('wide',!!FOOD[cat].bake);$('.cr-ring').innerHTML=L().map((d,k)=>`<button type="button" role="tab" class="cr-stop" data-i="${k}" style="--i:${k}">${H.esc(d.dial)}</button>`).join('');mark()}
function mark(){for(const k of[turn-1,turn+1,turn+2]){const x=L()[k];if(x?.p)new Image().src=path(x.p)}
 box.style.setProperty('--turn',turn);root.querySelectorAll('.cr-stop').forEach((b,k)=>{const a=Math.abs(k-turn);b.style.setProperty('--away',a);b.classList.toggle('is-on',!a);b.setAttribute('aria-selected',!a);b.tabIndex=a>1?-1:0;b.style.visibility=a>3?'hidden':''});
 const n=L().length,W=['','','two','three','four','five','six','seven','eight'];$('.cr-hint').innerHTML=n<2?'':turn<n-1?'<i></i>Scroll for the next one':`That is all ${W[n]||n}`}
function colours(){const d=cur();box.style.setProperty('--ink',d.ink);box.style.setProperty('--paper',d.bg[1]);document.body.style.setProperty('--fi',d.ink)}
function panels(){const d=cur(),B=FOOD[cat].bread&&!d.plain,two=d.veg&&d.non;box.classList.toggle('is-non',kind==='non');box.classList.toggle('has-bread',!!B);
 $('.cr-info').replaceWith(el(`<section class="cr-info" aria-live="polite"><p class="cr-count"><b>${turn+1}</b> of ${L().length}</p><h1 class="cr-name">${H.esc(d.n)}</h1><p class="cr-line">${H.esc(d.line)}</p>${B?`<div class="cr-bread"><p>Choose your bread</p><div role="group" aria-label="Bread">${BREAD.map((b,i)=>`<button type="button" data-bread="${i}" aria-pressed="${i===bread}" title="${b[1]} kcal">${b[0]}</button>`).join('')}</div></div>`:d.notes?`<ul class="cr-notes">${d.notes.map(n=>`<li>${H.esc(n)}</li>`).join('')}</ul>`:''}</section>`));
 $('.cr-sizes,.cr-kind').outerHTML=two?`<div class="cr-sizes" role="radiogroup" aria-label="Veg or non-veg"><span class="cr-thumb"></span><button type="button" role="radio" data-kind="veg" aria-checked="${kind==='veg'}"><span class="vm"></span>Veg</button><button type="button" role="radio" data-kind="non" aria-checked="${kind==='non'}"><span class="vm n"></span>Non-veg</button></div>`:`<p class="cr-kind">${d.at?where(d.at):d.any?'':`<span class="vm ${d.non?'n':''}"></span>${d.non?'Non-veg':'Veg'}`}</p>`;price()}
function price(){const v=val(cur());if(!v)return $('.cr-price').replaceWith(el('<p class="cr-price soon">Price coming soon</p>'));$('.cr-price').replaceWith(el(`<p class="cr-price"><b>${RS(v[0])}</b><span>${v[1]==null?'Demo price':v[1].toLocaleString('en-IN')+' kcal'}</span></p>`))}
function kindFor(d){if(d.veg&&d.non)kind=kind==='non'?'non':'veg';else kind=d.non?'non':'veg'}

/* ---- the change: spin a full turn, sweep the hand, flood the page ---- */
function swap(from,dir){const d=cur();busy=true;box.dataset.dir=dir;for(const[k,v]of[['--sweep','0deg'],['--spin','0deg'],['--flood','0']])box.style.setProperty(k,v);
 const F=$('.cr-floods'),nf=el(flood(d,'cr-flood-in'));F.append(nf);colours();
 const ow=$('.cr-word.is-on')||$('.cr-word');ow?.classList.replace('is-on','is-off')||ow?.classList.add('is-off');const nw=el(word(d));$('.cr-words').append(nw);onNext(nw);
 for(const f of['back','front']){const S=$('.cr-scatter.'+f),old=[...S.children];old.forEach(o=>o.classList.remove('is-on'));setTimeout(()=>old.forEach(o=>o.remove()),1300);const h=document.createElement('div');h.innerHTML=tops(d,f==='front');const N2=[...h.children];S.append(...N2);void S.offsetWidth;requestAnimationFrame(()=>N2.forEach(x=>x.classList.add('is-on')))}
 const P=$('.cr-pies'),op=P.querySelector('.cr-pie');op.classList.remove('is-in');op.classList.add('is-out');const np=el(pie(d,'is-in'));P.append(np);mark();panels();
 const T=H.calm?1:DUR,t0=performance.now();cancelAnimationFrame(raf);
 (function tick(t){const p=c01((t-t0)/T);box.style.setProperty('--spin',ease(p)*360*dir+'deg');box.style.setProperty('--sweep',ease(c01((p-.06)/.86))*361+'deg');box.style.setProperty('--flood',ease(c01(p/.9)));box.style.setProperty('--pulse',1-.07*Math.sin(Math.PI*p));
  if(p<1){raf=requestAnimationFrame(tick);return}
  op.remove();np.classList.remove('is-in');[...F.children].slice(0,-1).forEach(x=>x.remove());nf.classList.remove('cr-flood-in');ow?.remove();box.style.setProperty('--spin','0deg');busy=null;const w=wait;wait=null;if(w)requestAnimationFrame(w)})(t0)}
function go(to){if(!live||to===turn&&!busy)return;if(busy){wait=()=>go(to);return}const dir=to>turn?1:-1;turn=to;kindFor(cur());swap(0,dir)}

/* ---- scrolling chooses the dish ---- */
const stepPx=()=>L().length<2?0:(track.offsetHeight-innerHeight)/(L().length-1);
function onScroll(){if(!live)return;const s=stepPx();if(s<=0)return;go(Math.min(L().length-1,Math.max(0,Math.round(-track.getBoundingClientRect().top/s))))}
function jump(i){const to=Math.min(L().length-1,Math.max(0,i));go(to);scrollTo({top:track.getBoundingClientRect().top+scrollY+to*stepPx(),behavior:'instant'})}
function cats(){const n=$('.cr-cats');n.innerHTML=`<a href="#menu" aria-label="Back to the menu"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Menu</a>`+Object.entries(FOOD).filter(([,c])=>!c.bake===!FOOD[cat].bake).map(([k,c])=>`<a href="#menu/${k}" ${k===cat?'aria-current="page"':''}>${H.esc(c.n)}</a>`).join('');const a=n.querySelector('[aria-current]');n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.offsetWidth/2,behavior:'instant'});
 track.style.setProperty('--stops',(L().length-1)*step(L().length))}
function open(slug,first){if(!FOOD[slug]||slug===cat&&!first)return;if(busy&&!first){wait=()=>open(slug);return}const K=Object.keys(FOOD),dir=K.indexOf(slug)>K.indexOf(cat)?1:-1;cat=slug;turn=0;kind='veg';bread=0;kindFor(cur());cats();dial();document.title=FOOD[slug].n+", Greedy's";
 if(!first){busy=true;scrollTo({top:0,behavior:'instant'});busy=null;return swap(0,dir)}
 cancelAnimationFrame(raf);busy=wait=null;const d=cur();box.dataset.dir=1;for(const[k,v]of[['--sweep','361deg'],['--spin','0deg'],['--flood','1'],['--pulse','1']])box.style.setProperty(k,v);
 colours();$('.cr-floods').innerHTML=flood(d);$('.cr-words').innerHTML=word(d);onNext($('.cr-word'));for(const f of['back','front']){const S=$('.cr-scatter.'+f);S.innerHTML=tops(d,f==='front');onNext(S,'.cr-top')}
 $('.cr-pies').replaceWith(el(`<div class="cr-pies"><div class="cr-shadow"></div>${pie(d,'')}</div>`));panels();}

function init(h){H=h;root=document.querySelector('#p-food');
 root.innerHTML='<div class="cr-track"><div class="crosta" role="region" aria-label="Food"><div class="cr-floods"></div><div class="cr-words" aria-hidden="true"></div><div class="cr-scatter back" aria-hidden="true"></div><div class="cr-pies"></div><div class="cr-scatter front" aria-hidden="true"></div><div class="cr-dial"><div class="cr-ticks" aria-hidden="true"><i></i></div><div class="cr-ring" role="tablist" aria-label="Dishes"></div></div><section class="cr-info"></section><section class="cr-buy"><p class="cr-kind"></p><p class="cr-price"></p><button class="cr-add" type="button">Add to table<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></section><p class="cr-hint"></p><div class="cr-cats" role="navigation" aria-label="Food categories"></div></div></div>';
 track=$('.cr-track');box=$('.crosta');addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
 addEventListener('keydown',e=>{if(!live||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight')jump(turn+1);if(e.key==='ArrowLeft')jump(turn-1)});
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if(D.i)jump(+D.i);else if(D.bread){bread=+D.bread;root.querySelectorAll('[data-bread]').forEach((x,i)=>x.setAttribute('aria-pressed',i===bread))}
  else if(D.kind&&D.kind!==kind){const d=cur(),was=photo(d);kind=D.kind;box.classList.toggle('is-non',kind==='non');root.querySelectorAll('[data-kind]').forEach(x=>x.setAttribute('aria-checked',x.dataset.kind===kind));price();if(photo(d)!==was&&!busy)turnOver()}
  else if(b.classList.contains('cr-add')){const d=cur(),v=val(d);TablePage.add({n:d.n,note:[d.veg&&d.non?kind==='non'?'Non-veg':'Veg':'',FOOD[cat].bread&&!d.plain?BREAD[bread][0]:''].filter(Boolean).join(', '),big:d.draw?drawn(d.draw):`<img src="${path(photo(d))}" alt="" draggable="false">`,k:d.draw==='focaccia'||typeof d.p==='number'&&!PLATED.has(d.p)?'bare':'own',c:d.bg[1],u:v?v[0]:0,q:1},$('.cr-pies .cr-spin>*'))}});
 let g=null;root.addEventListener('pointerdown',e=>{if(e.target.closest('.cr-pies'))g={x:e.clientX}});addEventListener('pointermove',e=>{if(g&&Math.abs(e.clientX-g.x)>44){const k=e.clientX<g.x?1:-1;g=null;jump(turn+k)}});for(const t of['pointerup','pointercancel'])addEventListener(t,()=>g=null);
 if(!H.calm){let tx=0,ty=0,x=0,y=0,f=0;const st=()=>{x+=(tx-x)*.08;y+=(ty-y)*.08;box.style.setProperty('--mx',x.toFixed(4));box.style.setProperty('--my',y.toFixed(4));f=Math.abs(tx-x)+Math.abs(ty-y)>.002?requestAnimationFrame(st):0};addEventListener('pointermove',e=>{if(!live||e.pointerType!=='mouse')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!f)f=requestAnimationFrame(st)},{passive:true})}}
/* veg to non-veg with its own photo: the same spin and sweep, without the flood */
function turnOver(){busy=true;const P=$('.cr-pies'),op=P.querySelector('.cr-pie'),np=el(pie(cur(),'is-in'));box.style.setProperty('--sweep','0deg');op.className='cr-pie is-out';P.append(np);const dir=kind==='non'?1:-1,T=H.calm?1:1000,t0=performance.now();box.dataset.dir=dir;
 (function f(t){const p=c01((t-t0)/T);box.style.setProperty('--spin',ease(p)*360*dir+'deg');box.style.setProperty('--sweep',ease(c01((p-.06)/.86))*361+'deg');if(p<1)return requestAnimationFrame(f);op.remove();np.className='cr-pie';box.style.setProperty('--spin','0deg');busy=null;const w=wait;wait=null;if(w)w()})(t0)}
window.FoodPage={init,open,get anchor(){return FOOD[cat]?.bake?'#m-bakehouse':'#m-food'},has:s=>!!FOOD[s],first:s=>{const d=FOOD[s].list[0];return{colour:d.bg[1],src:d.p?path(d.p):''}},on(v,slug){if(v&&!live){live=true;open(slug,true)}else if(!v&&live){live=false;cancelAnimationFrame(raf);document.title="Greedy's website preview"}}};
})();
