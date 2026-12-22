const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),wait=t=>new Promise(r=>setTimeout(r,t));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#wordpath').setAttribute('d',WORDMARK.d);
const mascot=()=>`<svg viewBox="0 10 288 285" aria-hidden="true"><path d="${MASCOT}" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="3"><ellipse cx="132.4" cy="110" rx="14.4" ry="16.8"/><ellipse cx="172.8" cy="110" rx="14.4" ry="16.8"/></g><g class="pup" fill="currentColor"><ellipse cx="132.4" cy="110" rx="9" ry="11"/><ellipse cx="172.8" cy="110" rx="9" ry="11"/></g></svg>`;
$$('.walkman').forEach(e=>e.innerHTML=mascot());$('#badge-m').outerHTML=mascot().replace('<svg ','<svg x="31" y="27" width="38" height="38" ');

/* the three cafes */
const CAFES=[
 {k:'v',n:'Vasant Kunj',a:'Shop 4, B-8 Market, Pocket 8 and 9, Sector B, New Delhi 110070',h:'Open 7:30 am to 11 pm',t:'+91 83779 07900',i:'vk',c:'#326da7',q:"Greedy's Cafe & Bakehouse, Sector B, Vasant Kunj, New Delhi",alt:"The Greedy's sign lit up at night"},
 {k:'d',n:'Dwarka',a:'Shop G1, G2 and G3, Plot 4, Pocket 6, Sector 12, New Delhi 110075',h:'Call for today’s hours',t:'+91 92209 33838',i:'dwarka',c:'#862800',q:"Greedy's Cafe & Bakehouse, Sector 12, Dwarka, New Delhi",alt:'Bookshelves and tiled walls'},
 {k:'g',n:'Gurgaon',a:'Unit 2/3, Ground Floor, Good Earth Trade Tower, Sector 62, Gurugram',h:'Call for today’s hours',t:'+91 84481 33838',i:'cup',c:'#8f5f31',q:"Greedy's Cafe & Bakehouse, Good Earth Trade Tower, Sector 62, Gurugram",alt:"A croissant balanced on a Greedy's cup"}];
const maps=c=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.q),tel=c=>`<a href="tel:${c.t.replace(/ /g,'')}">${c.t}</a>`;
$('#fgrid').innerHTML=CAFES.map(c=>`<div><h3>${c.n}</h3><p>${c.a}</p><p>${tel(c)}</p></div>`).join('')+`<div><h3>Say hello</h3><p><a href="https://www.instagram.com/greedys.cafe/" target="_blank" rel="noopener">@greedys.cafe</a></p><p><a href="#menu">Read the menu</a></p><p><a href="#account">Your account</a> · <a href="#staff">Staff screen (demo)</a></p></div>`;

/* ---------------- pages and the curtain ---------------- */
const pages=['home','about','menu','drinks','food','favourites','find-us','reviews','new','account','checkout','track','staff'],SHOP=['account','checkout','track','staff'],top=$('#top'),cur=$('#curtain');let now='',busy=false;
const slug=()=>location.hash.startsWith('#menu/')?location.hash.slice(6):'';
const want=()=>{const h=location.hash.slice(1);if(h.startsWith('order/'))return'track';if(h==='christmas')return'new';if(h.startsWith('menu/'))return DrinksPage.has(slug())?'drinks':FoodPage.has(slug())?'food':'menu';return pages.includes(h)&&h!=='drinks'&&h!=='food'?h:'home'};
function show(p){const was=now;now=p;document.body.dataset.page=p;pages.forEach(x=>$('#p-'+x).hidden=x!==p);$$('#nav a').forEach(a=>a.hash==='#'+(p==='drinks'||p==='food'?'menu':p)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  {const n=$('#nav'),c=$('#nav a[aria-current]');if(c&&n.scrollWidth>n.clientWidth)n.scrollTo({left:c.offsetLeft-n.clientWidth/2+c.offsetWidth/2,behavior:calm?'auto':'smooth'})}$('#foot').hidden=p==='reviews';top.className='';document.body.classList.remove('lock');$('#burger').setAttribute('aria-expanded','false');scrollTo(0,0);if(p==='menu'&&(was==='drinks'||was==='food'))$(was==='food'?FoodPage.anchor:'#m-beverages').scrollIntoView();cafe?.play(p==='home');wall.on(p==='reviews');MenuPage.on(p==='menu'||p==='home');DrinksPage.on(p==='drinks',slug());FoodPage.on(p==='food',slug());AboutPage.on(p==='about');XmasPage.on(p==='new'||p==='home',$(p==='new'?'#p-new':'#home-new'));if(SHOP.includes(p))ShopPage.on(p);if(p==='home')AboutPage.home();if(p==='favourites')fav.on();tone()}
async function route(){const p=want();if(p===now&&!busy){if(p==='drinks')DrinksPage.open(slug());if(p==='food')FoodPage.open(slug());if(p==='track')ShopPage.on(p)}if(p===now||busy)return;busy=true;if(DrinksPage.pouring||AboutPage.pouring){show(p);busy=false;return}if(calm){show(p);if(p==='home')await bootCafe();busy=false;return}
  cur.className='curtain';void cur.offsetWidth;cur.classList.add('in');await wait(720);show(p);if(p==='home'&&!cafe){cur.classList.add('first');await bootCafe()}else await wait(120);cur.classList.add('out');await wait(820);cur.className='curtain';busy=false;if(want()!==now)route()}
addEventListener('hashchange',route);
$('#burger').onclick=e=>{const o=top.classList.toggle('menu');e.target.setAttribute('aria-expanded',o);e.target.textContent=o?'Close':'Pages';document.body.classList.toggle('lock',o)};
$('#nav').onclick=e=>{if(e.target.closest('a')){top.classList.remove('menu');$('#burger').textContent='Pages';document.body.classList.remove('lock')}};
let ly=0;function tone(){const y=scrollY,h=innerHeight;let d=SHOP.includes(now);if(now==='drinks'||now==='food')d=true;if(now==='about')d=AboutPage.tone();const fy=$('#foot').getBoundingClientRect().top;top.classList.toggle('foot',now==='food'&&fy<40);if(now==='menu'){const m=MenuPage.step();d=m.t==='dark';top.style.setProperty('--hb',m.c);top.classList.toggle('solid',y>h*.4)}else top.classList.remove('solid');if(now==='home'){const e=$('#home-menu').getBoundingClientRect(),x=$('#home-new').getBoundingClientRect(),r=$('.rave').getBoundingClientRect(),f=$('#foot').getBoundingClientRect();d=(e.top<40&&x.top>40)||(r.top<40&&f.top>40)}
  if($('#foot').getBoundingClientRect().top<40)d=false;top.classList.toggle('dark',d);top.classList.toggle('away',y>ly&&y>h*.5&&now!=='food'&&(now==='about'?true:now==='menu'?!document.body.classList.contains('laid'):d)||now==='drinks'&&y>60||now==='food'&&fy<h*.7);ly=y}

/* ---------------- home: walk in ---------------- */
let cafe=null;const walk=$('#walk'),tag=$('#tag'),beats=$$('.beat').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b}));
async function bootCafe(){if(cafe)return;const bar=v=>$('#bar').style.setProperty('--p',v);bar(.08);
  try{const probe=document.createElement('canvas').getContext('webgl2');if(!probe)throw 0;
    const m=await Promise.race([import('./scene.js'),wait(20000).then(()=>{throw 0})]);bar(.2);
    cafe=await m.buildCafe({canvas:$('#cafe'),calm,onProgress:bar,onHover(n){tag.textContent=n==='Lamp'?'Switch the lights':n||'';tag.classList.toggle('on',!!n);$('#cafe').classList.toggle('hot',!!n)},onPick:openDish});
    cafe.start();if(now!=='home'||window.INTRO?.playing)cafe.play(false)
  }catch(e){console.warn('3D view unavailable',e);$('#cafe').hidden=true;$('#still').hidden=false}
  stepWalk()}
function stepWalk(){const r=walk.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));cafe?.go(p);cafe?.play(now==='home'&&r.bottom>0&&!window.INTRO?.playing);let s=0;
  for(const b of beats){const o=clamp((p-b.a)/.03)*clamp((b.b-p)/.03);b.e.style.opacity=o;b.e.style.visibility=o>.01?'visible':'hidden';b.e.style.transform=calm?'':`translateY(${(p<(b.a+b.b)/2?1:-1)*(1-o)*46}px)`;s=Math.max(s,o)}$('.beats').style.setProperty('--scrim',s)}
addEventListener('pointermove',e=>{tag.style.transform=`translate(${Math.min(e.clientX+18,innerWidth-tag.offsetWidth-10)}px,${e.clientY+20}px)`;look(e)},{passive:true});
function look(e){for(const g of $$('.pup')){const r=g.ownerSVGElement.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;const a=Math.atan2(e.clientY-r.top-r.height*.36,e.clientX-r.left-r.width*.53);g.setAttribute('transform',`translate(${(Math.cos(a)*4.6).toFixed(1)} ${(Math.sin(a)*5).toFixed(1)})`)}walkX=e.clientX/innerWidth}
/* the statement lights up word by word */
const stepSay=()=>{}; /* the statement that lived here was removed */
/* christmas reel */
const X=[['xhat','Christmas Hat'],['xlog','Chocolate Yule Log Pastry'],['xcroissant','Christmas Chocolate Croissant'],['xmacarons','Christmas Special Macarons (Box of 8)'],['xpesto','Christmas Pesto Cream Cheese Croissant'],['xginger','Christmas Gingerbread Cookies (Pack of 5)']];
const reel=$('#reel')||document.createElement('div'); /* the old Christmas reel; the What's new scene replaced it */reel.innerHTML=X.map(x=>`<button type="button" data-item="${esc(x[1])}"><span><img src="img/x/${x[0]}.webp" alt="" loading="lazy" draggable="false"></span><b>${esc(x[1].replace(/^Christmas (Special )?(?!Hat)/,'').replace(/ \(.*/,''))}</b></button>`).join('');
let dragged=false;{let d=null;const par=()=>{if(calm)return;for(const i of $$('img',reel)){const r=i.parentNode.getBoundingClientRect();i.style.setProperty('--px',((r.left+r.width/2)/innerWidth-.5)*-9+'%')}};reel.addEventListener('scroll',par,{passive:true});par();
 reel.onpointerdown=e=>{if(e.pointerType==='mouse')d={x:e.clientX,l:reel.scrollLeft,v:0,p:e.clientX};dragged=false};addEventListener('pointermove',e=>{if(!d)return;if(Math.abs(e.clientX-d.x)>6){dragged=true;reel.classList.add('drag')}if(dragged){d.v=e.clientX-d.p;d.p=e.clientX;reel.scrollLeft=d.l-e.clientX+d.x}});
 addEventListener('pointerup',()=>{if(!d)return;let v=d.v;d=null;if(dragged)(function f(){reel.scrollLeft-=v;v*=.94;Math.abs(v)>.6&&!d?requestAnimationFrame(f):reel.classList.remove('drag')})();setTimeout(()=>dragged=false,40)})}
/* footer mascot strolls after the pointer */
let walkX=.2,wx=.2;const st=$('#stroller');(function f(){if(!calm&&!$('#foot').hidden&&$('#foot').getBoundingClientRect().top<innerHeight){const d=walkX-wx;wx+=clamp(d,-.006,.006)*Math.min(1,Math.abs(d)*12);const w=st.parentNode.clientWidth-st.offsetWidth;st.style.transform=`translateX(${clamp(wx)*w}px)`;st.firstChild.style.animationPlayState=Math.abs(d)>.015?'running':'paused'}requestAnimationFrame(f)})();
let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;tone();if(now==='home'){stepWalk();stepSay();AboutPage.home()}if(now==='about')AboutPage.step();if(now==='favourites')fav.step()})},{passive:true});

/* ---------------- menu: see menu.js ---------------- */
const BR={v:'Vasant Kunj',d:'Dwarka',g:'Gurgaon'},where=b=>b.length>2?'All three cafes':[...b].map(x=>BR[x]).join(' and ');
const pic=(m,lazy=1)=>m[3]?`<img src="img/m/${m[3]}.webp" alt="" ${lazy?'loading="lazy"':''}>`:mascot();
MenuPage.init({esc,mascot,where,calm});TablePage.init({esc,mascot,calm});DrinksPage.init({esc,calm});FoodPage.init({esc,calm});AboutPage.init({esc,mascot,calm});ShopPage.init({esc,mascot,calm});XmasPage.init({esc,mascot,calm});
/* dish close-up */
const dish=$('#dish'),find=n=>MENU.find(m=>m[0]===n);
const HI={'Cappuccino':'f/cappuccino','Basque Cheesecake':'f/basque','Butter Croissant':'f/croissant','Strawberry Matcha':'f/matcha','Tiramisu Jar':'f/tiramisu','Peri Peri Chicken Sandwich':'f/periperi','Chocolate Nutella Waffle':'f/waffle','Tomato and Cheese Danish':'f/danish','Christmas Hat':'x/xhat','Chocolate Yule Log Pastry':'x/xlog','Christmas Chocolate Croissant':'x/xcroissant','Christmas Pesto Cream Cheese Croissant':'x/xpesto','Christmas Gingerbread Cookies (Pack of 5)':'x/xginger','Christmas Special Macarons (Box of 8)':'x/xmacarons','Country Sourdough':'x/sourdough'};
function openDish(n){const m=find(n);if(!m)return;const sib=MENU.filter(x=>x[1]===m[1]&&x!==m),i=Math.max(0,MENU.filter(x=>x[1]===m[1]).indexOf(m)),pickS=[...sib.slice(i),...sib].slice(0,4);
  const d=$('#dishin');d.className='';d.innerHTML=`<div class="ph">${HI[n]?`<img src="img/${HI[n]}.webp" alt="${esc(n)}">`:pic(m,0)}</div><div class="dtext"><div><h2>${esc(m[0])}</h2><p>${m[2].length>2?'On the menu at all three cafes.':'On the menu in '+where(m[2])+'.'}</p></div><div><p style="margin-bottom:14px">More from ${m[1].toLowerCase().replace('christmas','the Christmas case')}</p><div class="more">${pickS.map(x=>`<button type="button" data-item="${esc(x[0])}">${x[3]?pic(x):'<i></i>'}${esc(x[0])}</button>`).join('')}</div></div></div>`;if(!dish.open)dish.showModal();dish.scrollTop=0}
document.addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c)return c.closest('dialog').close();const b=e.target.closest('[data-item]');if(b&&!dragged)openDish(b.dataset.item);if(e.target.tagName==='DIALOG')e.target.close()});

/* ---------------- favourites: full screen, one pours into the next ---------------- */
const F=[['cappuccino','Cappuccino','In the mug with our little friend on it.'],['basque','Basque Cheesecake','Burnt on top, soft in the middle.'],['croissant','Butter Croissant','Best while it still crackles.'],['tiramisu','Tiramisu Jar','Dusted, layered, hard to share.'],['periperi','Peri Peri Chicken Sandwich','Grilled, a bit fiery, crisps on the side.'],['matcha','Strawberry Matcha','Earthy on top, pink at the bottom.'],['waffle','Chocolate Nutella Waffle','Bring a friend. Or don’t.'],['danish','Tomato and Cheese Danish','For people who skip dessert.']];
const fav=(()=>{const c=$('#gl');let g,pr,U,tx=[],i=0,from=0,t=1,raf=0,mx=0,my=0,sx=0,sy=0,ready=false,last=0;
 $('#fl').innerHTML=F.map((f,k)=>`<li><button type="button" data-k="${k}">${f[1]}</button></li>`).join('');$('#fl').onclick=e=>{const b=e.target.closest('[data-k]');if(b){const s=$('#favs');scrollTo({top:s.offsetTop+(+b.dataset.k+.5)/F.length*(s.offsetHeight-innerHeight),behavior:calm?'auto':'smooth'})}};
 function title(){$('#fn').innerHTML=F[i][1].split(' ').map((w,k)=>`<span><i style="--d:${k*70}ms">${w}</i></span>`).join(' ');const p=$('#fd');p.textContent=F[i][2];p.replaceWith(p.cloneNode(true));$$('#fl button').forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
 async function load(k){if(tx[k]!==undefined)return;tx[k]=null;try{const im=await createImageBitmap(await(await fetch(`img/f/${F[k][0]}.webp`)).blob());const o=g.createTexture();g.bindTexture(g.TEXTURE_2D,o);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT],[g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);tx[k]=o;kick()}catch(e){tx[k]=undefined}}
 function init(){if(g)return;g=c.getContext('webgl2',{antialias:false});if(!g){c.outerHTML='<img id="gl" style="object-fit:cover" alt="">';return}
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}'));
  g.attachShader(pr,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,B;uniform float t,r,z;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec2 cov(vec2 u,float s){u-=.5;u.y*=-1.;if(r>1.)u.y/=r;else u.x*=r;u/=s;return u+.5;}
void main(){vec2 q=vec2(v.x*max(r,1.),v.y*max(1./r,1.));float f=fb(q*2.6);float e=smoothstep(0.,1.,t);float w=smoothstep(e*1.5-.32,e*1.5-.18,f*.55+(1.-v.y)*.62);w=1.-w;
 vec2 d=(vec2(fb(q*3.+7.),fb(q*3.+19.))-.5);vec2 a=cov(v+d*e*.38,z+e*.22)+m*.012,b=cov(v+d*(1.-e)*.38,z+(1.-e)*.3)+m*.012;
 float edge=smoothstep(.0,.5,w)*smoothstep(1.,.5,w)*4.;vec3 col=mix(texture(A,a).rgb,texture(B,b).rgb,w);o=vec4(col+edge*.05*step(.001,e)*step(e,.999),1);}`));g.linkProgram(pr);g.useProgram(pr);U=n=>g.getUniformLocation(pr,n);
  c.parentNode.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;kick()})}
 function size(){const d=Math.min(devicePixelRatio,1.75);c.width=c.clientWidth*d;c.height=c.clientHeight*d}
 function frame(n){raf=0;const dt=Math.min(.05,(n-last)/1000);last=n;if(tx[i])t=Math.min(1,t+dt/(calm?.01:1.25));sx+=(mx-sx)*.07;sy+=(my-sy)*.07;const A=tx[from]||tx[i],B=tx[i]||tx[from];if(!A)return;g.viewport(0,0,c.width,c.height);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,A);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B);g.uniform1i(U('A'),0);g.uniform1i(U('B'),1);g.uniform1f(U('t'),t);g.uniform1f(U('r'),c.width/c.height);g.uniform1f(U('z'),1.06);g.uniform2f(U('m'),calm?0:sx,calm?0:sy);g.drawArrays(g.TRIANGLES,0,3);if(t<1&&tx[i]||Math.abs(mx-sx)+Math.abs(my-sy)>.002)kick()}
 const kick=()=>{if(!raf&&g)raf=requestAnimationFrame(frame)};
 function go(k){if(k===i&&ready)return;ready=true;from=t>.5?i:from;i=k;t=from===k?1:0;title();if(g){load(k);load((k+1)%F.length);kick()}else $('#gl').src=`img/f/${F[k][0]}.webp`}
 addEventListener('resize',()=>{if(now==='favourites'&&g){size();kick()}});
 return{on(){init();if(g){size();last=performance.now()}if(!ready)go(0);this.step();kick()},step(){const s=$('#favs'),r=s.getBoundingClientRect();go(Math.min(F.length-1,Math.floor(clamp(-r.top/(r.height-innerHeight))*F.length)))}}})();

/* ---------------- find us: three doors ---------------- */
$('#doors').innerHTML=CAFES.map((c,i)=>`<article class="door" style="--c:${c.c}"><img src="img/x/${c.i}.webp" alt="${esc(c.alt)}"><div class="in"><h2>${c.n}</h2><p>${c.a}</p><p><strong>${c.h}</strong><br>${tel(c)}</p><a class="btn" href="${maps(c)}" target="_blank" rel="noopener">Get directions</a></div><button type="button" class="leaf" aria-expanded="false" aria-label="Open the door to ${c.n}"><span class="pane"><img src="img/x/${c.i}.webp" alt="">${mascot()}</span><strong>${c.n}</strong><u></u></button></article>`).join('');
const doorOpen=d=>$$('.door').forEach(x=>{const o=x===d;x.classList.toggle('open',o);$('.leaf',x).setAttribute('aria-expanded',o);$('.in',x).inert=!o});doorOpen(null);
$('#doors').onclick=e=>{const l=e.target.closest('.leaf');if(l)doorOpen(l.closest('.door'));else if(!e.target.closest('a'))doorOpen(null)};

/* ---------------- reviews: a wall without edges ---------------- */
const G=[[17,'“This cold coffee beats every other cold coffee”'],[29,'“The place to be” for a cozy ambience and good coffee'],[15,'“Approved definitely”: a first go at the Basque cheesecake'],[14,'“So scrumptious”: the bakery counter'],[16,'“Today’s spot” in Vasant Kunj'],[33,'“Work from cafe today”'],[34,'A pesto roll, half gone'],[32,'“New finds”: a filled croissant'],[27,'Mango matcha and cold coffee, outside'],[30,'Sandwiches, cards and dessert'],[31,'Cappuccino on the yellow tiles'],[25,'Something mango by the bookshelf'],[13,'“Let’s get greedy”'],[26,'Lunch beside the laptop'],[24,'A grilled sandwich, mid bite'],[22,'“A quick stop” by the shelves'],[23,'Penne and toast'],[20,'Basque cheesecake, up close'],[8,'A morning in six pictures'],[19,'One last stop after dark'],[11,'The sign by the door'],[28,'Tables by the window'],[9,'The way in']];
const Q=[['Nice staff and decent food quality, immaculate ambience','A diner on Zomato','https://www.zomato.com/ncr/greedys-vasant-kunj-new-delhi/reviews'],['One of the best tiramisus I’ve had so far','A guest on District','https://www.district.in/dining/ncr/greedys-cafe-bakehouse-vasant-kunj-new-delhi'],['The food was above my expectations','A guest in Dwarka, on District','https://www.district.in/dining/ncr/greedys-cafe-bakehouse-sector-12-dwarka-new-delhi'],['Been to see us?','Tell us on Zomato','https://www.zomato.com/ncr/greedys-cafe-bakehouse-vasant-kunj-new-delhi/reviews'],['More where these came from','@greedys.cafe','https://www.instagram.com/greedys.cafe/']];
const wall=(()=>{const w=$('#wall'),C=7,Rn=4,order=[];let gi=0,qi=0;const qs=new Set([3,8,16,21,26]);for(let k=0;k<C*Rn;k++)order.push(qs.has(k)?{q:qi++}:{g:gi++});
 w.innerHTML=order.map((o,k)=>o.q!==undefined?`<div class="cell q k${o.q}"><blockquote>${Q[o.q][0]}</blockquote><a href="${Q[o.q][2]}" target="_blank" rel="noopener" draggable="false">${Q[o.q][1]}</a></div>`:`<button type="button" class="cell" data-g="${o.g}" aria-label="${esc(G[o.g][1])}"><img src="img/w/${G[o.g][0]}.webp" alt="" draggable="false"></button>`).join('');
 const el=[...w.children];let x=0,y=0,vx=0,vy=0,cw=0,ch=0,gap=0,on=false,d=null,moved=false,idle=true,raf=0;
 function size(){const W=w.clientWidth,H=w.clientHeight;gap=Math.max(10,W*.009);cw=Math.max(230,W/5.6,H/3.7);ch=cw*1.28;el.forEach(e=>{e.style.width=cw-gap+'px';e.style.height=ch-gap+'px'})}
 const mod=(a,b)=>((a%b)+b)%b;
 function lay(){const BW=cw*C,BH=ch*Rn;el.forEach((e,k)=>{const c=k%C,r=k/C|0,X=mod(c*cw+x+cw,BW)-cw,Y=mod(r*ch+(c%2?ch*.42:0)+y+ch,BH)-ch;e.style.transform=`translate3d(${X}px,${Y}px,0) scale(${1-Math.min(.07,(Math.abs(vx)+Math.abs(vy))*.0016)})`})}
 function loop(){raf=0;if(!on)return;if(!d){if(idle&&!calm){vx+=(-.55-vx)*.03;vy+=(-.3-vy)*.03}else{vx*=.945;vy*=.945}x+=vx;y+=vy}lay();raf=requestAnimationFrame(loop)}
 w.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;d={x:e.clientX,y:e.clientY};moved=false;idle=false;vx=vy=0});
 addEventListener('pointermove',e=>{if(!d||!on)return;const a=e.clientX-d.x,b=e.clientY-d.y;if(!moved&&Math.hypot(a,b)<6)return;moved=true;x+=a;y+=b;vx=vx*.5+a*.5;vy=vy*.5+b*.5;d={x:e.clientX,y:e.clientY}});
 addEventListener('pointerup',()=>{if(d){d=null;setTimeout(()=>moved=false,30)}});addEventListener('pointercancel',()=>d=null);
 w.addEventListener('wheel',e=>{e.preventDefault();idle=false;vx-=e.deltaX*.05;vy-=e.deltaY*.05},{passive:false});w.addEventListener('pointerenter',()=>idle=false);
 w.addEventListener('keydown',e=>{const k={ArrowLeft:[18,0],ArrowRight:[-18,0],ArrowUp:[0,18],ArrowDown:[0,-18]}[e.key];if(!k)return;e.preventDefault();idle=false;vx+=k[0];vy+=k[1]});
 w.addEventListener('focusin',e=>{if(e.target===w||d||!e.target.matches(':focus-visible'))return;idle=false;w.scrollTo(0,0);const r=e.target.closest('.cell').getBoundingClientRect();x+=innerWidth/2-r.left-r.width/2;y+=innerHeight*.42-r.top-r.height/2;vx=vy=0});w.addEventListener('scroll',()=>w.scrollTo(0,0));
 w.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b&&!moved)photo(+b.dataset.g)});addEventListener('resize',()=>{if(on){size();lay()}});
 function photo(i){const s=$('#dishin');s.className='solo';s.innerHTML=`<div class="ph"><img src="img/w/${G[i][0]}.webp" alt="${esc(G[i][1])}"></div><div class="dtext"><h2>${esc(G[i][1])}</h2><button type="button" class="btn" id="nx">Next photo</button></div>`;$('#nx').onclick=()=>photo((i+1)%G.length);if(!dish.open)dish.showModal()}
 return{on(v){on=v;if(v){size();x=-cw*.35;y=-ch*.3;idle=true;lay();if(!raf)raf=requestAnimationFrame(loop)}}}})();

/* ---------------- preview only: other UIs ---------------- */
const V='https://www.vengenceui.com/components/',U6='https://60fps.design/shots/',UL='https://www.uilora.com/get-started/web/components/';
const UI={about:['Big type, hands that clink, a clock that rolls',[['Photos that open as you scroll','Vengeance UI',V+'expandable-bento-grid'],['A stack of moments','Vengeance UI',V+'elastic-stack'],['Photo trail behind the cursor','Vengeance UI',V+'image-trail']]],home:['A 3D cafe you walk into',[['Photos that ripple into each other','Vengeance UI',V+'ripple-displacement-slider'],['Movable plates','Uilora',UL+'core-landing-pages/hero-sections/draggable'],['Photo trail behind the cursor','Vengeance UI',V+'image-trail'],['Rotating dish header','60fps',U6+'swiggy-gourmet-header-dish-carousel-animation']]],
 menu:['Sections you can slide through',[['Names with a photo that follows the cursor','Vengeance UI',V+'image-reveal-list'],['A page-turning menu book','Vengeance UI',V+'interactive-book'],['Sections that open in place','Vengeance UI',V+'expandable-bento-grid'],['Flip cards','Uiverse','https://uiverse.io/ui/card-components']]],
 favourites:['Full-screen dishes that pour into each other',[['A ring of dishes to spin','Vengeance UI',V+'circular-gallery'],['A fanned hand of cards','Vengeance UI',V+'verse-cards'],['Photos on a turning drum','Vengeance UI',V+'cylinder-carousel'],['Shake a globe for a surprise','60fps',U6+'shop-surprise-me-gift-globe-interaction']]],
 'find-us':['Three doors that open',[['An animated map','60fps',U6+'airbnb-travel-map-introduction-animation'],['Stretching shopfront photos','Vengeance UI',V+'elastic-stack'],['A folder for each cafe','Vengeance UI',V+'folder-preview'],['A share card with a QR code','Vengeance UI',V+'share-sheet']]],
 reviews:['A photo wall without edges',[['Photos scattered as you scroll','Vengeance UI',V+'image-scatter'],['Moving rows with a spotlight','Vengeance UI',V+'magnetic-spotlight-marquee'],['A stack of guest notes','Vengeance UI',V+'testimonials-card'],['Photos that drop in like stickers','60fps',U6+'okuri-how-to-use-stickers-drop-animation']]]};
$('#opts').onclick=()=>{const u=UI[now];$('#uiin').innerHTML=`<h2>UIs for this page</h2><ul><li><h3>${u[0]}</h3><p>What you see now.</p></li>${u[1].map(o=>`<li><h3>${o[0]}</h3><p><a href="${o[2]}" target="_blank" rel="noopener">See it on ${o[1]}</a></p></li>`).join('')}</ul>`;$('#ui').showModal()};

/* ---------------- start ---------------- */
(async()=>{const p=want(),I=window.INTRO;
 /* first visit: the intro is on screen, so get the cafe ready behind it and hold the hero until the sheet has gone */
 if(I?.playing&&p==='home'){cur.className='curtain';show(p);import('./scene.js').catch(()=>{});fetch('img/atlas.webp').catch(()=>{});I.done.then(stepWalk);await I.written;
  const late=I.skipped;if(late)cur.className='curtain up first';await bootCafe();stepSay();I.ready();if(late){void cur.offsetWidth;cur.className='curtain up first';cur.classList.remove('up');cur.style.transform='none';cur.style.visibility='visible';void cur.offsetWidth;cur.style.transform='';cur.style.visibility='';cur.classList.add('out');await wait(900);cur.className='curtain'}window.ready=1;return}
 cur.classList.add('first');if(p==='home'){show(p);await bootCafe()}else{$('#bar').style.setProperty('--p',1);show(p);await wait(350)}
 stepSay();cur.classList.remove('up');cur.style.transform='none';cur.style.visibility='visible';void cur.offsetWidth;cur.style.transform='';cur.style.visibility='';cur.classList.add('out');await wait(900);cur.className='curtain';window.ready=1})();
