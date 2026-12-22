/* The menu page. Exposes window.MenuPage {init(helpers), on(), step()} */
(()=>{
/* Every category: slug, label, photo ratio, then size (share of the picture height). Slugs match /menu/<slug>. */
const ACTS=[
 {k:'bev',id:'beverages',word:'Beverages',dur:46,cats:[
  {s:'classic',n:'Classic',k:.68,y:[3.85,0]},{s:'specials',n:'Specials',k:1,y:[7.8,0]},{s:'international-fares',i:'international',n:'International Fares',k:1,y:[0,0]},{s:'tea',n:'Tea',k:.67,y:[7.8,0]},{s:'smoothies-shakes',i:'smoothies',n:'Smoothies & Shakes',k:1,y:[0,0]}]},
 {k:'food',id:'food',word:'Food',dur:40,cats:[
  {s:'all-day-breakfast',i:'breakfast',n:'All Day Breakfast',k:1},{s:'till-12-noon',n:'Till 12 Noon',draw:'plate',k:.84},{s:'open-toast',n:'Open Toast',k:.96},{s:'sandwiches',n:'Sandwiches',k:.94},{s:'waffles',n:'Waffles',k:1},{s:'pasta',n:'Pasta',k:1},{s:'bowls-platters',i:'bowls',n:'Bowls & Platters',k:1},{s:'burgers',n:'Burgers',k:1},{s:'dessert',n:'Dessert',draw:'sundae',k:.92}]},
 {k:'bake',id:'bakehouse',word:'Bakehouse',dur:46,cats:[
  {s:'croissants',n:'Croissants',k:1},{s:'breads-savoury-bakes',i:'breads',n:'Breads & Savoury Bakes',k:1},{s:'cakes-desserts',i:'cakes',n:'Cakes & Desserts',k:1},{s:'cookies',n:'Cookies',k:1},{s:'christmas-specials',i:'christmas',n:'Christmas Specials',k:1.04}]}];
const SIZE={'bowls':[1200,1030],'breads':[1171,1200],'breakfast':[1200,930],'burgers':[1200,955],'cakes':[1100,851],'christmas':[686,1100],'classic':[1200,1053],'cookies':[1200,1156],'croissants':[1200,1190],'international':[568,1100],'open-toast':[1200,856],'pasta':[1100,960],'sandwiches':[1200,805],'smoothies':[580,1100],'specials':[613,1100],'tea':[1200,1037],'waffles':[1100,863]};
const star='<svg class="star" viewBox="4 3 92 92" aria-hidden="true"><path d="M50 4 63 36 97 39 71 61 79 95 50 77 21 95 29 61 3 39 37 36Z" fill="currentColor"/></svg>';
const plate='<svg class="plate" viewBox="0 0 400 324" aria-hidden="true"><path class="st" d="M166 8c18 26-16 44 0 70s-14 40-10 62"/><path class="st" d="M214 20c18 26-16 44 0 70s-14 40-10 62"/><path class="st" d="M264 16c18 26-16 44 0 70s-14 38-10 60"/><g transform="rotate(5 200 236)"><ellipse cx="200" cy="236" rx="194" ry="72"/><ellipse cx="200" cy="228" rx="131" ry="43"/></g></svg>';
const sundae='<svg class="plate" viewBox="0 0 400 324" aria-hidden="true"><path d="M88 150c4 66 46 104 96 112v34M312 150c-4 66-46 104-96 112v34M128 300q72 20 144 0M76 150q124 30 248 0"/><path d="M104 146c-14-50 22-82 60-76 0-46 72-46 76-2 42-8 72 28 56 78"/><path d="M146 82c-8 30 10 46 30 40s26 18 48 6 34 4 40-16"/><path d="M200 34a14 14 0 1 0 .1 0M204 34q2-20 22-28"/></svg>';
const R=(n,m=100)=>((n*37+11)%m)/m;
let H,root,live=false,rails=[],n=0;

/* ---- components ---- */
const Marquee=a=>{const half=`<span>${a.word.toUpperCase()}</span>${star}`.repeat(a.word.length>6?6:10);
 return `<div class="marq"><h2 class="vh">${a.word}</h2><div class="track" style="--dur:${a.dur}s" aria-hidden="true"><div class="half">${half}</div><div class="half">${half}</div></div></div>`};
function Category(c,i){const[w,h]=c.draw?[400,324]:SIZE[c.i||c.s],q=R(++n),ar=w/h;
 return `<button type="button" class="cat rv" data-cat="${c.s}" style="--ar:${ar.toFixed(3)};--k:${c.k};--sw:${Math.min(1.05,Math.max(.62,ar*c.k*.8)).toFixed(2)};--y:${c.y?c.y[0]:0}vw;--ym:${c.y?c.y[1]:0}px;--t:${(6+q*3).toFixed(1)}s;--d:-${(R(n*3)*8).toFixed(1)}s;--r:${(.5+q).toFixed(2)}deg;--hr:${n%2?'-':''}3deg;--dl:${i*80}ms"><span class="pic"><span class="flo">${c.draw==='sundae'?sundae:c.draw?plate:`<img src="img/s/${c.i||c.s}.webp" width="${w}" height="${h}" alt="" decoding="async" draggable="false">`}</span><i class="shd"></i></span><b>${H.esc(c.n)}</b></button>`}
const Slider=a=>`<div class="rail" role="group" aria-label="${a.word}, slide sideways" tabindex="0">${a.cats.map((c,i)=>Category(c,Math.min(i,3))).join('')}</div><div class="ctl"><div class="bar"><i></i></div><button type="button" class="arr" data-dir="-1" aria-label="Previous ${a.word}"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="arr" data-dir="1" aria-label="Next ${a.word}"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></div>`;
const Act=(a,pre='m-')=>`<section class="act ${a.k}" id="${pre}${a.id}">${Marquee(a)}${a.k==='bev'?`<div class="five">${a.cats.map(Category).join('')}</div>`:Slider(a)}</section>`;
function Cover(pre='m-',tag='h1'){const L=(t,c)=>[...t].map((x,i)=>`<span style="--i:${i+c}">${x}</span>`).join('');
 return `<div class="mcover"><${tag} class="mh" aria-label="The Menu"><span class="the" aria-hidden="true">${L('The',0)}</span><em aria-hidden="true">${L('Menu',3)}</em></${tag}>
 <div class="prop cup" aria-hidden="true"><img src="img/c/11.webp" width="1200" height="1046" alt=""></div><div class="prop cro" aria-hidden="true"><img src="img/c/75.webp" width="1200" height="840" alt=""></div>
 <div class="mjump" role="navigation" aria-label="Menu sections">${ACTS.map(a=>`<a href="#menu" data-jump="${pre}${a.id}"><span>${a.word}</span></a>`).join('')}</div></div>`}

/* ---- slider ---- */
function rail(e){const c=e.nextElementSibling,[prev,next]=c.querySelectorAll('.arr'),bar=c.querySelector('.bar');let d=null,raf=0;
 const max=()=>e.scrollWidth-e.clientWidth,pitch=()=>e.children[1].offsetLeft-e.children[0].offsetLeft;
 const draw=()=>{raf=0;const m=max(),p=m>4?Math.min(1,Math.max(0,e.scrollLeft/m)):1;bar.style.setProperty('--p',(.08+.92*p).toFixed(4));prev.disabled=e.scrollLeft<4;next.disabled=e.scrollLeft>m-4};
 e.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(draw)},{passive:true});
 const go=k=>e.scrollTo({left:(Math.round(e.scrollLeft/pitch())+k)*pitch(),behavior:H.calm?'auto':'smooth'});
 c.addEventListener('click',x=>{const b=x.target.closest('.arr');if(b)go(+b.dataset.dir)});
 e.addEventListener('keydown',x=>{const k={ArrowLeft:-1,ArrowRight:1}[x.key];if(k){x.preventDefault();go(k)}});
 /* drag with a mouse; touch scrolls natively */
 e.addEventListener('pointerdown',x=>{if(x.pointerType==='mouse'&&x.button===0)d={x:x.clientX,l:e.scrollLeft,v:0,q:x.clientX,on:false}});
 addEventListener('pointermove',x=>{if(!d)return;if(!d.on&&Math.abs(x.clientX-d.x)>6){d.on=true;e.classList.add('drag')}if(d.on){d.v=x.clientX-d.q;d.q=x.clientX;e.scrollLeft=d.l-x.clientX+d.x}});
 const up=()=>{if(!d)return;const w=d;d=null;if(!w.on)return;const P=pitch(),t=Math.round((e.scrollLeft-w.v*9)/P)*P;e.scrollTo({left:t,behavior:H.calm?'auto':'smooth'});setTimeout(()=>e.classList.remove('drag'),H.calm?0:480)};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);return{draw}}

/* ---- life ---- */
function init(h){H=h;root=document.querySelector('#p-menu');build(root,'m-','h1');
 const hm=document.createElement('section');hm.className='home-menu';hm.id='home-menu';hm.setAttribute('aria-label','The menu');document.querySelector('#walk').after(hm);build(hm,'hm-','h2');
 /* the cover letters on the home page wait until you scroll to them */
 const cv=hm.querySelector('.mcover');if(H.calm||!('IntersectionObserver'in window))cv.classList.add('go');else{const o=new IntersectionObserver(s=>{if(s[0].isIntersecting){cv.classList.add('go');o.disconnect()}},{threshold:.25});o.observe(cv)}
 addEventListener('resize',()=>rails.forEach(r=>r.draw()))}
function build(root,pre,tag){root.innerHTML=Cover(pre,tag)+ACTS.map(a=>Act(a,pre)).join('');
 root.addEventListener('click',e=>{const j=e.target.closest('[data-jump]');if(j){e.preventDefault();document.getElementById(j.dataset.jump).scrollIntoView({behavior:H.calm?'auto':'smooth'})}});
 /* Beverages open the drinks screen, Food and Bakehouse open the food screen. */
 root.addEventListener('click',e=>{const c=e.target.closest('[data-cat]');if(c)DrinksPage.pour(c,c.dataset.cat)});
 rails.push(...[...root.querySelectorAll('.rail')].map(rail));
 if(H.calm){root.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));return}
 const seen=new IntersectionObserver(s=>s.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}}),{rootMargin:'0px 200px -8% 0px'});root.querySelectorAll('.rv').forEach(e=>seen.observe(e));
 const io=new IntersectionObserver(s=>s.forEach(x=>x.target.classList.toggle('paused',!x.isIntersecting)),{rootMargin:'10%'});root.querySelectorAll('.cat,.marq').forEach(e=>{e.classList.add('paused');io.observe(e)});}
function step(){let c='#326da7',t='light';for(const s of root.querySelectorAll('.food,.bake')){const r=s.getBoundingClientRect();if(r.top<=36&&r.bottom>36){c=s.matches('.food')?'#ffe08a':'#e8f1f2';t='dark'}}return{c,t}}
window.MenuPage={init,step,on(v){live=v;if(v)requestAnimationFrame(()=>rails.forEach(r=>r.draw()))}};
})();
