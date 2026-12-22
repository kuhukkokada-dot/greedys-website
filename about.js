/* "A space to slow down" on the home page, and the About page it opens.
   The words are all in here. HOURS is the clock: time, am or pm, heading, text and pictures (img/a). */
(()=>{
const HOURS=[
 {t:['','7','3','0'],m:'am',h:'Breakfast club',p:'Doors open in Vasant Kunj. Eggs on toast run all day, but the French toast bows out at noon, so set an alarm.',a:'eggs',v:'toast',alt:'Scrambled eggs on toast at a yellow tiled table'},
 {t:['','1','3','0'],m:'pm',h:'Everybody round one table',p:'Bring the family. Bring the friend who is always late. Order too much, put it all in the middle, and nobody has to choose.',a:'hummus',b:'sando',alt:'A hummus platter with pita, crackers and salad'},
 {t:['','5','0','0'],m:'pm',h:'One slice, two forks',p:'The hour for catching up properly. The cake is only there so you have something to do with your hands.',a:'cake',v:'cafe',alt:'A layered blueberry cheesecake slice with a white chocolate flower'},
 {t:['1','1','0','0'],m:'pm',h:'Still turning pages',p:'Come alone and it is just as good. Borrow a book from our shelf, take the soft light, and stay until we lock up.',a:'read',alt:'A guest reading at a yellow table outside, with an iced coffee and three bakes'}];
const WHY=[
 {v:'waffle',h:'Finished by hand',p:'Chocolate, then more chocolate, then almonds. Nobody here does a tidy drizzle.'},
 {i:'cups7',h:'A coffee that suits you',p:'Oat, almond or lactose-free milk. An extra shot. Even extra protein.',alt:'One of our team with an armful of Greedy’s takeaway cups'},
 {k:1,h:'A friend on every mug',p:'Our little baker walks round the mugs, the plates and the walls. Say hello, he only bites croissants.'},
 {v:'togo',h:'Home comes with you',p:'In a hurry? Same cup, same care, tucked into a paper bag.'}];
let H,home,page,hs,words,cards,hbtn,live=false,pouring=false,parts=null,hour=-1,bite=-1;
const c01=x=>Math.min(1,Math.max(0,x)),el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild},io3=x=>x*x*(3-2*x);
const vid=(n,x='')=>`<video ${x} src="img/a/${n}.mp4" poster="img/a/${n}.webp" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`;
/* videos only run while they are on screen; people who ask for less motion see the still */
const watch=r=>{if(H.calm)return;const io=new IntersectionObserver(s=>s.forEach(({target:v,isIntersecting:on})=>{if(on){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{rootMargin:'15% 0px'});r.querySelectorAll('video').forEach(v=>{v.muted=true;io.observe(v)})};

/* ---- home: the words light up as you scroll, then the way in ---- */
function buildHome(){const line=[['A'],['space'],['to'],['slow',1],['down,',1],['settle'],['in,'],['and'],['stay'],['a'],['little'],['longer.',1]];
 home=el(`<section class="slow" id="slow" aria-label="Welcome to Greedy's"><div class="slow-in"><img class="slow-bg" src="img/a/front.webp" alt="" decoding="async"><div class="slow-card a">${vid('cafe')}</div><div class="slow-card b">${vid('paloma')}</div>
  <div class="slow-txt"><p class="slow-hi">Welcome to Greedy’s</p><h2 aria-label="A space to slow down, settle in, and stay a little longer.">${line.map(([w,i])=>`<${i?'em':'span'} aria-hidden="true">${w}</${i?'em':'span'}>`).join(' ')}</h2><a class="slow-btn" href="#about">About us</a></div></div></section>`);
 document.querySelector('#walk').after(home);words=[...home.querySelectorAll('h2>*')];cards=[...home.querySelectorAll('.slow-card')];hbtn=home.querySelector('.slow-btn');
 hbtn.addEventListener('click',e=>{if(H.calm||pouring||e.metaKey||e.ctrlKey)return;e.preventDefault();pouring=true;const r=hbtn.getBoundingClientRect(),p=el(`<div class="sc-pour" style="--to:#ffe08a;--fx:${r.left+r.width/2}px;--fy:${r.top+r.height/2}px"></div>`);document.body.append(p);
  setTimeout(()=>{location.hash='about';setTimeout(()=>{p.style.opacity=0;pouring=false;setTimeout(()=>p.remove(),380)},90)},740)});
 watch(home);homeStep()}
function homeStep(){if(H.calm)return;const r=home.getBoundingClientRect(),h=innerHeight;if(r.bottom<-50||r.top>h*1.2)return;const p=c01((h*.55-r.top)/(r.height-h*.75)),n=words.length;
 words.forEach((w,i)=>w.style.opacity=(.13+.87*c01((p*1.12*(n+3)-i)/3.2)).toFixed(3));hbtn.classList.toggle('on',p>.8);
 const q=(h-r.top)/(r.height+h),k=innerWidth<=860?.12:1;cards[0].style.setProperty('--y',((.5-q)*70*k).toFixed(2)+'svh');cards[1].style.setProperty('--y',((.5-q)*38*k).toFixed(2)+'svh')}

/* ---- the About page ---- */
const L=(t,k=0)=>[...t].map((c,i)=>`<i style="--i:${i+k}">${c===' '?'&nbsp;':c}</i>`).join('');
const wob='<svg class="wob" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100"><path vector-effect="non-scaling-stroke" d="M.6 1.1C18 .2 34 1.5 51 .7S84 .3 99.2 1c.6 17-.5 33 .1 50s-.7 33 0 48.200c-16 .7-32-.6-49 .1s-33 .5-49.600-.3c-.5-16 .6-33 0-49S1.200 17 .6 1.100Z"/></svg>';
function build(){
 page.innerHTML=`
 <section class="ab-hero" data-tone="dark"><h1 aria-label="Be greedy with your time"><span class="big1" aria-hidden="true">${L('BE GREEDY')}</span><span class="sm1" aria-hidden="true"><span>with your</span><span>time</span></span></h1>
  <button type="button" class="cheers" aria-label="Clink the cups"><img class="cr" src="img/a/cupR.webp" alt="Two hands raising Greedy’s takeaway cups"><img class="cl" src="img/a/cupL.webp" alt=""><svg class="clink" viewBox="0 0 200 120" aria-hidden="true"><path d="M100 78V14M66 84 38 32M134 84l28-52M44 104 6 82M156 104l38-22"/></svg></button>
  <p class="ab-l">A café and a bakehouse in Vasant Kunj, Dwarka and Gurgaon.</p><p class="ab-r">Come in for a coffee. Leave three hours later.</p></section>

 <section class="ab-split" data-tone="light"><div class="pin"><p class="w w1" aria-hidden="true">SLOW</p><p class="w w2" aria-hidden="true">COFFEE</p><p class="w w3" aria-hidden="true">FAST</p><p class="w w4" aria-hidden="true">FRIENDS</p>
  <div class="ab-frame">${vid('barista')}${wob}</div><h2 class="vh">Slow coffee, fast friends</h2><p class="cap">Somebody grinds it, somebody pours it, somebody draws the heart on top. Your only job is to sit down.</p></div></section>

 <section class="ab-day" data-tone="dark"><div class="ab-clock"><div class="in"><h2>A day at Greedy’s</h2><div class="digits" aria-hidden="true">${[0,1,2,3].map(c=>`${c===2?'<b class="col">:</b>':''}<b class="d d${c}"><span>${HOURS.map(h=>`<i>${h.t[c]||'&nbsp;'}</i>`).join('')}</span></b>`).join('')}<em class="mer"></em></div></div></div>
  <ol class="ab-hours">${HOURS.map((h,i)=>`<li data-h="${i}"><div class="pics ${h.b||h.v?'':'one'}"><figure><img src="img/a/${h.a}.webp" alt="${H.esc(h.alt)}" loading="lazy">${wob}</figure>${h.b?`<figure class="two"><img src="img/a/${h.b}.webp" alt="A toasted chicken sandwich held in both hands" loading="lazy"></figure>`:h.v?`<figure class="two">${vid(h.v)}</figure>`:''}</div><h3><span class="vh">${h.t.slice(0,2).join('')}:${h.t.slice(2).join('')} ${h.m}. </span>${h.h}</h3><p>${h.p}</p></li>`).join('')}</ol></section>

 <section class="ab-why" data-tone="light"><h2>What makes us <em>us</em></h2><div class="ab-row" tabindex="0" role="group" aria-label="What makes us us, slide sideways">${WHY.map((w,i)=>`<article style="--n:${i}"><div class="ph">${w.v?vid(w.v):w.i?`<img src="img/a/${w.i}.webp" alt="${H.esc(w.alt)}" loading="lazy">`:`<div class="walkman ab-walk">${H.mascot()}</div>`}${wob}</div><h3>${w.h}</h3><p>${w.p}</p></article>`).join('')}</div></section>

 <section class="ab-bite" data-tone="dark"><div class="pin"><p class="w w1" aria-hidden="true">SHARE</p><p class="w w2" aria-hidden="true">IT?</p><p class="w w3" aria-hidden="true">OR</p><p class="w w4" aria-hidden="true">DON’T</p>
  <button type="button" class="ab-plate" aria-label="Take a bite of the brownie"><span></span>${wob}</button><h2 class="vh">Share it, or don’t</h2><p class="cap" aria-live="polite"></p></div></section>

 <section class="ab-end" data-tone="light"><img src="img/a/front.webp" alt="The blue Greedy’s shopfront in Vasant Kunj behind a row of palms" loading="lazy"><div><h2><span>We’ll keep</span> <em>a table</em> <span>warm</span></h2><p>With family, with friends, with a laptop or with nobody at all. Three cafés, one very comfortable feeling.</p><p class="go"><a class="slow-btn on" href="#find-us">Find your nearest</a><a class="slow-btn on ghost" href="#menu">See the menu</a></p></div></section>`;
 const q=s=>page.querySelector(s);parts={hero:q('.ab-hero'),cheers:q('.cheers'),split:q('.ab-split'),day:q('.ab-day'),hours:[...page.querySelectorAll('.ab-hours li')],digits:[...page.querySelectorAll('.d span')],mer:q('.mer'),row:q('.ab-row'),biteS:q('.ab-bite'),plate:q('.ab-plate'),cap:q('.ab-bite .cap')};
 parts.cheers.addEventListener('click',clink);
 parts.plate.addEventListener('click',()=>{const s=parts.biteS,span=s.offsetHeight-innerHeight,next=bite>=6?0:bite+1;scrollTo({top:s.offsetTop+page.offsetTop+span*(next/6.6+.02),behavior:H.calm?'auto':'smooth'})});
 /* drag the row with a mouse */
 let d=null;const R=parts.row;R.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&R.scrollWidth>R.clientWidth+4)d={x:e.clientX,l:R.scrollLeft}});addEventListener('pointermove',e=>{if(d)R.scrollLeft=d.l-e.clientX+d.x});for(const t of['pointerup','pointercancel'])addEventListener(t,()=>d=null);
 if(!H.calm){const io=new IntersectionObserver(s=>s.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px'});page.querySelectorAll('.ab-hours li,.ab-why h2,.ab-why article,.ab-end>div').forEach(e=>{e.classList.add('rise');io.observe(e)})}
 watch(page)}
function clink(){const c=parts.cheers;if(H.calm)return;c.classList.remove('go');void c.offsetWidth;c.classList.add('go')}
const prog=s=>{const r=s.getBoundingClientRect();return c01(-r.top/(r.height-innerHeight))};
function step(){if(!live)return;const h=innerHeight,P=parts;
 const hp=c01(scrollY/h);if(!H.calm)P.hero.style.setProperty('--p',hp.toFixed(4));
 const sp=prog(P.split);P.split.style.setProperty('--a',io3(c01((sp-.04)/.4)).toFixed(4));P.split.style.setProperty('--b',io3(c01((sp-.34)/.36)).toFixed(4));
 /* the clock: each digit rolls while the next hour comes up the page */
 let pos=0;P.hours.forEach((li,i)=>{if(i)pos+=io3(c01((h*.78-li.getBoundingClientRect().top)/(h*.42)))});
 P.digits.forEach((s,c)=>s.style.transform=`translateY(${(-(H.calm?Math.round(pos):pos)*100/HOURS.length).toFixed(3)}%)`);P.day.style.setProperty('--w0',c01(H.calm?Math.round(pos)-2:pos-2).toFixed(3));const k=Math.round(pos);if(k!==hour){hour=k;P.mer.textContent=HOURS[k].m;P.hours.forEach((l,i)=>l.classList.toggle('now',i===k))}
 const bp=prog(P.biteS),b=Math.min(6,Math.floor(bp*6.6+.001));P.biteS.style.setProperty('--b',io3(c01((bp-.68)/.24)).toFixed(4));if(b!==bite){bite=b;P.plate.style.setProperty('--fx',b%4);P.plate.style.setProperty('--fy',b>3?1:0);if(!H.calm&&b)P.plate.animate([{transform:'rotate(0) scale(1)'},{transform:`rotate(${b%2?-1.6:1.6}deg) scale(.975)`},{transform:'none'}],{duration:260,easing:'ease-out'});P.cap.textContent=['Keep scrolling. Or just take a bite.','Only a taste.','Fine, one more.','You did say you were not hungry.','Somebody is going to notice.','Nearly.','We will not tell anyone.'][b]}}
function tone(){let t='dark';for(const s of page.querySelectorAll('[data-tone]')){const r=s.getBoundingClientRect();if(r.top<=40&&r.bottom>40)t=s.dataset.tone}return t==='dark'}
function init(h){H=h;page=document.querySelector('#p-about');buildHome();build();addEventListener('resize',()=>{homeStep();step()})}
window.AboutPage={init,home:homeStep,step,tone,get pouring(){return pouring},on(v){live=v;if(v){page.classList.remove('enter');void page.offsetWidth;page.classList.add('enter');hour=bite=-1;step();setTimeout(()=>live&&clink(),H.calm?0:1050)}}};
})();
