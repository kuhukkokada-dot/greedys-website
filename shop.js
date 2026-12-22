/* DEMO ORDERING PAGES: account, checkout and payment, order tracking, and the staff screen.
   All data comes from Shop (order.js). All business numbers are placeholders from order-config.js. */
window.ShopPage=(()=>{
let H,esc,M,page='',stage='form',pendingId=null,chosen=null,draft=null,timer=0;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=()=>Shop.C,first=n=>String(n||'').split(' ')[0];
const when=t=>new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'});
const day=t=>new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'Asia/Kolkata'});
const ago=t=>{const s=Math.round((Date.now()-t)/1000);return s<60?'just now':s<3600?Math.round(s/60)+' min ago':Math.round(s/3600)+' h ago'};
const demoBar='<p class="sh-demo"><b>Demo</b> Sample branches and prices. No real orders, payments or deliveries.</p>';
const err=(f,m)=>{const e=$('.sh-err',f);if(e){e.textContent=m||'';e.hidden=!m}};
const line=a=>[a.line1,a.line2,a.landmark&&'Near '+a.landmark,a.city,a.pin].filter(Boolean).map(esc).join(', ');
const tag=s=>s.ok?`<span class="sh-ok">${esc(s.best.b.name)} branch, about ${s.best.road.toFixed(1)} km</span>`:`<span class="sh-no">Out of delivery range</span>`;
const nope="Oops! We're not delivering to your location just yet.";
function go(h){if(location.hash==='#'+h)on(page,h);else location.hash=h}

/* ---------- sign in / create account ---------- */
function authCard(next){return`<div class="sh-card sh-auth"><div class="sh-tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-tab="in">Sign in</button><button type="button" role="tab" aria-selected="false" data-tab="up">Create account</button></div>
 <form class="sh-form" data-auth="in" novalidate><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Password<input name="password" type="password" autocomplete="current-password" required></label><p class="sh-err" role="alert" hidden></p><button class="sh-btn">Sign in</button></form>
 <form class="sh-form" data-auth="up" novalidate hidden><label>Your name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Password <small>at least 8 characters</small><input name="password" type="password" autocomplete="new-password" minlength="8" required></label><p class="sh-err" role="alert" hidden></p><button class="sh-btn">Create account</button></form>
 <p class="sh-fine">Demo accounts live only in this browser. Your password is stored as a salted hash, never as text.</p></div>`}
function wireAuth(root,done){root.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(!t)return;$$('[data-tab]',root).forEach(b=>b.setAttribute('aria-selected',b===t));$$('[data-auth]',root).forEach(f=>f.hidden=f.dataset.auth!==t.dataset.tab);$(`[data-auth="${t.dataset.tab}"] input`,root).focus()});
 $$('[data-auth]',root).forEach(f=>f.onsubmit=async e=>{e.preventDefault();const b=$('button',f),d=Object.fromEntries(new FormData(f));b.disabled=true;err(f);
  try{f.dataset.auth==='in'?await Shop.signIn(d):await Shop.signUp(d);done()}catch(x){err(f,x.message)}finally{b.disabled=false}})}

/* ---------- an address form: type it, or use the browser's location ---------- */
function addrForm(a={},opts={}){const lab=a.label||'Home';return`<form class="sh-form sh-addr" novalidate>
 <fieldset class="sh-chips"><legend>Save it as</legend>${['Home','Work','Other'].map(l=>`<label><input type="radio" name="label" value="${l}" ${l===lab?'checked':''}><span>${l}</span></label>`).join('')}</fieldset>
 <button type="button" class="sh-btn ghost sh-geo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/></svg>Use my current location</button>
 <label>House or flat number, and street<input name="line1" value="${esc(a.line1||'')}" autocomplete="address-line1" required></label>
 <div class="sh-two"><label>Area <small>optional</small><input name="line2" value="${esc(a.line2||'')}" autocomplete="address-line2"></label><label>Landmark <small>optional</small><input name="landmark" value="${esc(a.landmark||'')}"></label></div>
 <div class="sh-two"><label>City<input name="city" value="${esc(a.city||'')}" autocomplete="address-level2"></label><label>PIN code<input name="pin" value="${esc(a.pin||'')}" inputmode="numeric" maxlength="6" autocomplete="postal-code" required></label></div>
 <p class="sh-try">Try a demo PIN: ${C().tryPins.map(([p,n])=>`<button type="button" data-pin="${p}">${p} <small>${esc(n)}</small></button>`).join('')}</p>
 <div class="sh-where" aria-live="polite"></div>
 <label class="sh-check"><input type="checkbox" name="def" ${a.def||opts.def?'checked':''}> Make this my default address</label>
 <p class="sh-err" role="alert" hidden></p>
 <div class="sh-row"><button class="sh-btn">${opts.save||'Save address'}</button>${opts.cancel?'<button type="button" class="sh-btn ghost sh-cancel">Cancel</button>':''}</div></form>`}
function wireAddr(f,a={},{onSave,onCancel}={}){let at=isFinite(a.lat)?{lat:a.lat,lng:a.lng,pin:a.pin}:null;const out=$('.sh-where',f),P=f.elements.pin;
 const show=()=>{if(!at){out.innerHTML=P.value.length===6?`<p class="sh-no">The demo map doesn't know PIN ${esc(P.value)}. Try one of the demo PINs above.</p>`:'';return}
  const s=Shop.serve(at);out.innerHTML=s.ok?`<div class="sh-branch"><span class="sh-dot" style="--c:${s.best.b.colour}"></span><div><b>Greedy's ${esc(s.best.b.name)} can deliver here</b><p>About ${s.best.road.toFixed(1)} km by road · ${s.eta.min} to ${s.eta.max} min${s.also.length?` · nearest of ${s.also.length+1} branches that reach you`:''}</p></div></div>`
   :`<div class="sh-branch no"><div><b>${nope}</b><p>${s.why==='closed'?'The branch that covers you is closed right now.':`Nearest is ${esc(s.near.b.name)}, about ${s.near.road.toFixed(1)} km away. It delivers up to ${s.near.b.radiusKm} km.`}</p></div></div>`};
 const fromPin=()=>{const v=P.value.replace(/\D/g,'').slice(0,6);if(v!==P.value)P.value=v;if(at&&at.geo&&at.pin===v)return show();const p=Shop.pin(v);at=p?{lat:p.lat,lng:p.lng,pin:v}:null;if(p&&!f.elements.city.value)f.elements.city.value=p.area.split(', ').pop();show()};
 P.addEventListener('input',fromPin);show();
 f.addEventListener('click',e=>{const b=e.target.closest('[data-pin]');if(b){P.value=b.dataset.pin;f.elements.city.value='';const p=Shop.pin(b.dataset.pin);if(!f.elements.line2.value)f.elements.line2.value=p.area.split(', ')[0];fromPin();return}
  if(e.target.closest('.sh-cancel'))onCancel?.();
  const g=e.target.closest('.sh-geo');if(!g)return;if(!navigator.geolocation){out.innerHTML='<p class="sh-no">This browser cannot share its location. Type your PIN code instead.</p>';return}
  g.disabled=true;g.classList.add('busy');out.innerHTML='<p>Asking your browser where you are…</p>';
  navigator.geolocation.getCurrentPosition(p=>{g.disabled=false;g.classList.remove('busy');const n=Shop.nearestPin({lat:p.coords.latitude,lng:p.coords.longitude});at={lat:p.coords.latitude,lng:p.coords.longitude,geo:1,pin:n&&n.d<4?n.pin:''};
   if(at.pin){P.value=at.pin;if(!f.elements.line2.value)f.elements.line2.value=n.area.split(', ')[0];if(!f.elements.city.value)f.elements.city.value=n.area.split(', ').pop()}show();
   out.insertAdjacentHTML('afterbegin',`<p class="sh-fine">Location found${at.pin?'':' (outside the demo map, so add your PIN by hand)'}. Add your house or flat number above.</p>`);f.elements.line1.focus()},
   x=>{g.disabled=false;g.classList.remove('busy');out.innerHTML=`<p class="sh-no">${x.code===1?'Location permission was turned down.':'Your location could not be found.'} Type your PIN code instead.</p>`},{enableHighAccuracy:true,timeout:12000,maximumAge:60000})});
 f.onsubmit=e=>{e.preventDefault();err(f);const d=Object.fromEntries(new FormData(f));if(!at){err(f,P.value.length===6?`The demo map doesn't know PIN ${P.value}. Use a demo PIN or your current location.`:'Add a 6-digit PIN code or use your current location.');return}
  try{const saved=Shop.saveAddress({...a,...d,def:!!d.def,lat:at.lat,lng:at.lng});onSave?.(saved)}catch(x){err(f,x.message)}}}

/* ---------- account ---------- */
function account(){const root=$('#p-account'),u=Shop.me();
 if(!u){root.innerHTML=`<div class="shop sh-split">${demoBar}<div class="sh-lead"><h1>Pull up <em>a chair</em></h1><p>Sign in to save your addresses, check out faster and follow your order to the door.</p><div class="sh-mascot">${H.mascot()}</div></div>${authCard()}</div>`;
  wireAuth(root,()=>{const n=sessionStorage.getItem('greedys-after');sessionStorage.removeItem('greedys-after');n?go(n):account()});return}
 const os=Shop.myOrders().filter(o=>!['pending','failed'].includes(o.status));
 root.innerHTML=`<div class="shop">${demoBar}<div class="sh-top"><h1>Hello, <em>${esc(first(u.name))}</em></h1><button type="button" class="sh-btn ghost sh-out">Sign out</button></div>
 <div class="sh-grid"><section class="sh-card"><h2>Your details</h2><form class="sh-form sh-me" novalidate><label>Name<input name="name" value="${esc(u.name)}" autocomplete="name"></label><label>Email<input name="email" type="email" value="${esc(u.email)}" autocomplete="email"></label><label>Mobile number<input name="phone" type="tel" value="${esc(u.phone)}" placeholder="98765 43210" autocomplete="tel"></label><p class="sh-err" role="alert" hidden></p><div class="sh-row"><button class="sh-btn">Save details</button><span class="sh-saved" aria-live="polite"></span></div></form></section>
 <section class="sh-card"><h2>Addresses</h2><div class="sh-addrs">${u.addresses.length?u.addresses.map(a=>{const s=Shop.serve(a);return`<article class="sh-adr" data-id="${a.id}"><div><b>${esc(a.label)}${a.def?' <i>Default</i>':''}</b><p>${line(a)}</p>${tag(s)}</div><div class="sh-acts"><button type="button" data-edit>Edit</button>${a.def?'':'<button type="button" data-def>Make default</button>'}<button type="button" data-del>Delete</button></div></article>`}).join(''):'<p class="sh-empty">No addresses yet.</p>'}</div>
  <button type="button" class="sh-btn ghost sh-add">Add an address</button><div class="sh-addwrap"></div></section>
 <section class="sh-card sh-wide"><h2>Your orders</h2>${os.length?`<ul class="sh-orders">${os.map(o=>`<li><div><b>${esc(o.id)}</b><p>${day(o.created)}, ${when(o.created)} · ${o.bill.count} ${o.bill.count===1?'item':'items'} · ${M(o.bill.totP)}</p></div><span class="sh-st s-${o.status}">${esc(Shop.label(o.status))}</span><div class="sh-acts"><a href="#order/${encodeURIComponent(o.id)}">Track</a><button type="button" data-again="${esc(o.id)}">Order again</button></div></li>`).join('')}</ul>`:'<p class="sh-empty">Nothing yet. <a href="#menu">Have a look at the menu.</a></p>'}</section></div></div>`;
 $('.sh-out',root).onclick=()=>{Shop.signOut();account()};
 const me=$('.sh-me',root);me.onsubmit=e=>{e.preventDefault();err(me);try{Shop.updateProfile(Object.fromEntries(new FormData(me)));$('.sh-saved',me).textContent='Saved';setTimeout(()=>{const s=$('.sh-saved',root);if(s)s.textContent=''},2200)}catch(x){err(me,x.message)}};
 const openForm=a=>{const w=$('.sh-addwrap',root);w.innerHTML=addrForm(a||{},{cancel:1,def:!u.addresses.length});$('.sh-add',root).hidden=true;wireAddr($('form',w),a||{},{onSave:account,onCancel:account});$('input[name=line1]',w).focus()};
 $('.sh-add',root).onclick=()=>openForm();
 root.addEventListener('click',e=>{const card=e.target.closest('.sh-adr'),id=card?.dataset.id;if(e.target.closest('[data-edit]'))openForm(u.addresses.find(a=>a.id===id));
  if(e.target.closest('[data-del]')&&confirm('Delete this address?')){Shop.deleteAddress(id);account()}if(e.target.closest('[data-def]')){Shop.defaultAddress(id);account()}
  const ag=e.target.closest('[data-again]');if(ag){const o=Shop.getOrder(ag.dataset.again);TablePage.put(o.items.map(r=>({...r,big:r.big||H.mascot(),k:r.k||'own',c:r.c||'#326da7'})));TablePage.open()}})}

/* ---------- checkout ---------- */
function checkout(){const root=$('#p-checkout'),lines=TablePage.lines(),u=Shop.me();clearInterval(timer);
 if(stage==='done')return;if(stage==='pay'&&u)return pay();stage='form';
 if(!lines.length){root.innerHTML=`<div class="shop sh-center">${demoBar}<div class="sh-mascot">${H.mascot()}</div><h1>Your table is <em>empty</em></h1><p>Add something from the menu and it will be waiting here.</p><a class="sh-btn" href="#menu">See the menu</a></div>`;return}
 if(u){const ids=u.addresses.map(a=>a.id);if(!ids.includes(chosen))chosen=(u.addresses.find(a=>a.def)||u.addresses[0])?.id||null}
 const addr=u&&u.addresses.find(a=>a.id===chosen),s=addr?Shop.serve(addr):null;if(addr)Shop.where({lat:addr.lat,lng:addr.lng,pin:addr.pin});
 const B=Shop.bill(lines,s&&s.ok?s.best.road:null),ready=u&&u.phone&&addr&&s.ok&&!B.short&&!B.unpriced;
 root.innerHTML=`<div class="shop">${demoBar}<div class="sh-top"><h1>Nearly <em>yours</em></h1><ol class="sh-steps" aria-label="Checkout steps"><li class="on">Details</li><li>Payment</li><li>Track</li></ol></div>
 <div class="sh-co"><div class="sh-col">
  <section class="sh-card"><h2><span>1</span>Who’s ordering</h2>${u?`<div class="sh-who"><div><b>${esc(u.name)}</b><p>${esc(u.email)}</p></div><a href="#account">Edit</a></div>
   <form class="sh-form sh-phone" novalidate><label>Mobile number, for the rider<input name="phone" type="tel" value="${esc(u.phone)}" placeholder="98765 43210" autocomplete="tel" required></label><p class="sh-err" role="alert" hidden></p>${u.phone?'':'<button class="sh-btn small">Save number</button>'}</form>`:`<p class="sh-sub">Sign in or make a quick account. Your table stays as it is.</p>${authCard()}`}</section>
  <section class="sh-card ${u?'':'off'}"><h2><span>2</span>Where to</h2>${u?`<div class="sh-pick" role="radiogroup" aria-label="Delivery address">${u.addresses.map(a=>{const x=Shop.serve(a);return`<label class="sh-opt ${x.ok?'':'far'}"><input type="radio" name="adr" value="${a.id}" ${a.id===chosen?'checked':''}><span><b>${esc(a.label)}</b><small>${line(a)}</small>${tag(x)}</span></label>`}).join('')}</div>
   <button type="button" class="sh-btn ghost sh-add">${u.addresses.length?'Deliver somewhere else':'Add your address'}</button><div class="sh-addwrap"></div>
   ${addr?s.ok?`<div class="sh-branch big"><span class="sh-dot" style="--c:${s.best.b.colour}"></span><div><b>From Greedy's ${esc(s.best.b.name)}</b><p>${esc(s.best.b.address)}</p><p>About ${s.best.road.toFixed(1)} km by road · ${s.eta.min} to ${s.eta.max} min (estimate)</p></div></div>`:`<div class="sh-branch no"><div><b>${nope}</b><p>Try another address. The demo branches deliver within ${C().branches.map(b=>`${b.radiusKm} km of ${esc(b.name)}`).join(', ')}.</p></div></div>`:''}`:'<p class="sh-sub">Sign in first.</p>'}</section>
  <section class="sh-card ${u?'':'off'}"><h2><span>3</span>Anything we should know?</h2><label class="sh-form"><span class="vh">Delivery instructions</span><textarea class="sh-note" maxlength="240" rows="3" placeholder="Ring the bell twice, leave it with the guard, no cutlery…" ${u?'':'disabled'}>${esc(draft||'')}</textarea></label></section>
 </div>${receipt(lines,B,s&&s.ok?s:null,{edit:1,cta:ready?'Continue to payment':'',why:!u?'Sign in to continue.':!u.phone?'Add your mobile number.':!addr?'Add a delivery address.':!s.ok?'Choose an address we deliver to.':B.short?`Add ${M(B.short)} more to reach the minimum order.`:''})}</div></div>`;
 if(!u)wireAuth($('.sh-auth',root),checkout);
 if(u){const ph=$('.sh-phone',root);const savePhone=()=>{err(ph);try{Shop.updateProfile({name:u.name,email:u.email,phone:ph.elements.phone.value});return true}catch(x){err(ph,x.message);return false}};
  ph.onsubmit=e=>{e.preventDefault();if(savePhone())checkout()};ph.elements.phone.onchange=()=>{if(u.phone&&savePhone())checkout()};
  $$('[name=adr]',root).forEach(r=>r.onchange=()=>{chosen=r.value;checkout()});
  $('.sh-add',root).onclick=()=>{const w=$('.sh-addwrap',root);w.innerHTML=addrForm({},{save:'Deliver here',cancel:1,def:!u.addresses.length});$('.sh-add',root).hidden=true;wireAddr($('form',w),{},{onSave:a=>{chosen=a.id;checkout()},onCancel:checkout});$('input[name=line1]',w).focus()};
  $('.sh-note',root).oninput=e=>draft=e.target.value}
 wireReceipt(root,()=>{stage='pay';pay()})}

function receipt(lines,B,s,{edit,cta,why,paid}={}){return`<aside class="sh-bill"><div class="sh-slip"><div class="sh-bh"><h2>Your bill</h2>${edit?'<button type="button" class="sh-edit">Edit table</button>':''}</div>
 <ul>${lines.map(r=>`<li><div><b>${esc(r.n)}</b>${r.note?`<small>${esc(r.note)}</small>`:''}<small>${r.q} × ${M(Shop.P(r.u))}</small></div><span>${r.u?M(Shop.P(r.u)*r.q):'No price'}</span></li>`).join('')}</ul>
 <dl><div><dt>Subtotal</dt><dd>${M(B.subP)}</dd></div><div><dt>Delivery fee${(s||B.roadKm!=null)&&!B.estimate?` <small>${(s?s.best.road:B.roadKm).toFixed(1)} km</small>`:B.estimate?' <small>from</small>':''}</dt><dd>${B.delP?M(B.delP):'Free'}</dd></div><div><dt>${esc(C().gst.label)}</dt><dd>${M(B.gstP)}</dd></div></dl>
 <p class="sh-tot"><span>${paid?'Paid':'To pay'}</span><b>${M(B.totP)}</b></p>${B.free?'':`<p class="sh-fine">Free delivery over ${M(Shop.P(C().delivery.freeAbove))}. Minimum order ${M(Shop.P(C().delivery.minOrder))}.</p>`}
 ${cta!==undefined?(cta?`<button type="button" class="sh-btn sh-go">${cta}</button>`:`<button type="button" class="sh-btn sh-go" disabled>Continue to payment</button><p class="sh-why">${why}</p>`):''}</div></aside>`}
function wireReceipt(root,go){const e=$('.sh-edit',root);if(e)e.onclick=()=>TablePage.open();const g=$('.sh-go:not(:disabled)',root);if(g)g.onclick=go}

/* ---------- payment ---------- */
function pay(){const root=$('#p-checkout'),lines=TablePage.lines(),u=Shop.me(),addr=u?.addresses.find(a=>a.id===chosen),s=addr&&Shop.serve(addr);
 if(!lines.length||!addr||!s?.ok){stage='form';return checkout()}const B=Shop.bill(lines,s.best.road),m=C().payments.methods,sel=root.dataset.method||'upi';
 root.innerHTML=`<div class="shop">${demoBar}<div class="sh-top"><h1>How would you <em>like to pay?</em></h1><ol class="sh-steps" aria-label="Checkout steps"><li class="done">Details</li><li class="on">Payment</li><li>Track</li></ol></div>
 <div class="sh-co"><div class="sh-col"><section class="sh-card"><div class="sh-pick sh-methods" role="radiogroup" aria-label="Payment method">${m.map(([k,n,d])=>`<label class="sh-opt"><input type="radio" name="pm" value="${k}" ${k===sel?'checked':''}><span class="sh-pm">${icon(k)}</span><span><b>${n}</b><small>${d}</small></span>${k==='cod'?'':'<i class="sh-tagdemo">Demo</i>'}</label>`).join('')}</div>
  <p class="sh-fine">Every payment here is simulated. You will not be asked for card numbers, UPI PINs or bank passwords, and nothing is charged.</p>
  <div class="sh-row"><button type="button" class="sh-btn sh-pay">${sel==='cod'?'Place order, pay on delivery':'Pay '+M(B.totP)}</button><button type="button" class="sh-btn ghost sh-back">Back to details</button></div><p class="sh-err" role="alert" hidden></p></section>
  <section class="sh-card"><h2>Delivering to</h2><p>${esc(u.name)} · ${esc(u.phone)}</p><p>${line(addr)}</p><p class="sh-fine">From Greedy's ${esc(s.best.b.name)} (demo branch), ${s.eta.min} to ${s.eta.max} min.</p>${draft?`<p class="sh-fine">Note: ${esc(draft)}</p>`:''}</section></div>${receipt(lines,B,s)}</div></div>`;
 $$('[name=pm]',root).forEach(r=>r.onchange=()=>{root.dataset.method=r.value;$('.sh-pay',root).textContent=r.value==='cod'?'Place order, pay on delivery':'Pay '+M(B.totP)});
 $('.sh-back',root).onclick=()=>{stage='form';checkout();scrollTo(0,0)};
 $('.sh-pay',root).onclick=async e=>{const b=e.currentTarget,card=b.closest('.sh-card'),method=$('[name=pm]:checked',root).value;err(card);b.disabled=true;
  try{let o=pendingId&&Shop.getOrder(pendingId);if(!o||!['pending','failed'].includes(o.status)){o=Shop.createOrder({lines,address:addr,instructions:draft,method});pendingId=o.id}else if(o.payment.method!==method)o=Shop.switchMethod(o.id,method);
   if(method==='cod'||o.status==='placed')return done(o);
   const r=await Shop.Pay.start(Shop.getOrder(o.id),{simulate:sheet});if(r.status==='success')done(Shop.getOrder(o.id));else if(r.status==='failure')failed(Shop.getOrder(o.id))}catch(x){err(card,x.message)}finally{if(b.isConnected)b.disabled=false}}}
function icon(k){return{upi:'<svg viewBox="0 0 24 24"><path d="M7 4l5 8-5 8M13 4l5 8-5 8"/></svg>',card:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/></svg>',netbanking:'<svg viewBox="0 0 24 24"><path d="M3 9l9-5 9 5M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/></svg>',cod:'<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/></svg>'}[k]}
/* the simulated gateway sheet: no fields, two outcomes */
function sheet(o){return new Promise(res=>{const n=(C().payments.methods.find(x=>x[0]===o.payment.method)||[])[1];const d=document.createElement('dialog');d.className='sh-sheet';d.setAttribute('aria-label','Demo payment');
 d.innerHTML=`<div class="sh-sh"><p class="sh-tagdemo big">Demo payment</p><h2>${M(o.bill.totP)}</h2><p>${esc(n)} for order ${esc(o.id)}</p><p class="sh-fine">This is a simulation. No bank, card or UPI app is contacted, and nothing is charged. Pick how it should end.</p>
 <div class="sh-row"><button type="button" class="sh-btn" data-r="success">Simulate success</button><button type="button" class="sh-btn ghost" data-r="failure">Simulate failure</button></div><button type="button" class="sh-x" data-r="cancelled">Cancel</button><div class="sh-spin" hidden><i></i><p>Confirming with the demo gateway…</p></div></div>`;
 document.body.append(d);d.showModal();d.addEventListener('cancel',e=>{e.preventDefault();end('cancelled')});
 const end=r=>{if(r==='cancelled'){d.close();d.remove();return res({status:r})}$('.sh-spin',d).hidden=false;$$('button',d).forEach(b=>b.disabled=true);setTimeout(()=>{d.close();d.remove();res({status:r,ref:r==='success'?'DEMO-'+Shop.rand(10):null,reason:r==='failure'?'Declined in the demo':null})},H.calm?200:1300)};
 d.onclick=e=>{const b=e.target.closest('[data-r]');if(b)end(b.dataset.r)}})}
function done(o){stage='done';pendingId=null;draft=null;TablePage.clear();const root=$('#p-checkout');
 root.innerHTML=`<div class="shop sh-center sh-yay">${demoBar}<div class="sh-tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div><h1>Order <em>placed</em></h1><p>Order <b>${esc(o.id)}</b> is with Greedy's ${esc(o.branch.name)}. ${o.payment.method==='cod'?`Keep ${M(o.bill.totP)} ready for the rider.`:'Demo payment received.'}</p><a class="sh-btn" href="#order/${encodeURIComponent(o.id)}">Track your order</a></div>`;
 confetti($('.sh-yay',root));scrollTo(0,0);setTimeout(()=>{if(page==='checkout'&&stage==='done')location.hash='order/'+o.id},H.calm?6000:3600)}
function failed(o){const root=$('#p-checkout');
 root.innerHTML=`<div class="shop sh-center">${demoBar}<div class="sh-tick bad"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M18 18l16 16M34 18L18 34"/></svg></div><h1>Payment <em>didn’t go through</em></h1><p>Demo payment for ${esc(o.id)} failed. Nothing was charged and your table is still here.</p><div class="sh-row center"><button type="button" class="sh-btn sh-retry">Try again</button><button type="button" class="sh-btn ghost sh-other">Choose another way to pay</button></div></div>`;
 $('.sh-retry',root).onclick=async()=>{const r=await Shop.Pay.start(Shop.getOrder(o.id),{simulate:sheet});if(r.status==='success')done(Shop.getOrder(o.id));else if(r.status==='failure')failed(Shop.getOrder(o.id))};$('.sh-other',root).onclick=()=>{stage='pay';pay()};scrollTo(0,0)}
function confetti(box){if(H.calm)return;const cs=['#326da7','#ffe08a','#862800','#fbd5df','#4993d8'];for(let i=0;i<46;i++){const p=document.createElement('i');p.className='sh-conf';p.style.background=cs[i%5];box.append(p);const a=Math.random()*Math.PI*2,v=180+Math.random()*260;
 p.animate([{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*v}px),calc(-50% + ${Math.sin(a)*v*.7+260}px)) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:1600+Math.random()*900,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'}).onfinish=()=>p.remove()}}

/* ---------- tracking ---------- */
function track(id){const root=$('#p-track'),o=Shop.getOrder(id);clearInterval(timer);
 if(!o||!Shop.canSee(o)){root.innerHTML=`<div class="shop sh-center">${demoBar}<div class="sh-mascot">${H.mascot()}</div><h1>We can’t find <em>that order</em></h1><p>${Shop.me()?'It may belong to another account on this browser.':'Sign in with the account that placed it.'}</p><a class="sh-btn" href="#account">${Shop.me()?'See your orders':'Sign in'}</a></div>`;return}
 const i=Shop.STEPS.findIndex(s=>s[0]===o.status),stop=i<0,at=s=>o.history.find(h=>h.s===s)?.at,placed=at('placed')||o.created,by=placed+o.eta.max*60000,nx=Shop.nextDue(o);
 const head=stop?{failed:'Payment failed',pending:'Waiting for payment',rejected:'The branch couldn’t take this one',cancelled:'Order cancelled'}[o.status]:o.status==='out'&&o.rider?`${esc(o.rider.replace(/ \(demo rider\)/,''))} is on the way`:esc(Shop.label(o.status));
 root.innerHTML=`<div class="shop">${demoBar}<div class="sh-track ${stop?'stopped':''}" style="--c:${(C().branches.find(b=>b.id===o.branch.id)||{}).colour||'#326da7'}">
  <div class="sh-th"><p class="sh-oid">Order ${esc(o.id)} · ${day(o.created)}, ${when(o.created)}</p><h1>${head}</h1>
  ${stop?`<p>${o.status==='rejected'?'Sorry. '+(o.reason?esc(o.reason)+'. ':''):''}${/refund/.test(o.payment.status)?'A refund would be started (demo).':o.status==='failed'||o.status==='pending'?'<a href="#checkout">Go back to payment</a>':''}</p>`:o.status==='delivered'?`<p>Delivered at ${when(at('delivered'))}. Enjoy.</p>`:`<p class="sh-eta">Estimated delivery <b>${o.eta.min} to ${o.eta.max} min</b>, by about ${when(by)}</p>`}</div>
  ${stop?'':`<ol class="sh-steps6" style="--i:${i}">${Shop.STEPS.map(([k,n],j)=>`<li class="${j<i?'done':j===i?'now':''}"><i></i><b>${esc(n)}</b><small>${at(k)?when(at(k)):''}</small>${j===i&&i<5?`<span class="sh-walker">${H.mascot()}</span>`:''}</li>`).join('')}</ol>`}
  ${['out','delivered'].includes(o.status)?`<section class="sh-mapcard"><div class="rm-head"><div><h2>${o.status==='delivered'?'Your order arrived':'On its way to you'}</h2><p class="rm-left"></p></div><span class="rm-live"><i></i>${o.status==='delivered'?'Done':'Demo route'}</span></div><div class="rm-host"></div></section>`:''}
  <p class="sh-fine sh-sim">${o.mode==='auto'?`Demo: updates are simulated on a clock running ${C().demoClock} times faster than real time${nx?`, next in about ${Math.max(1,Math.round((nx-Date.now())/1000))} s`:''}.`:'Demo: a staff member is updating this order from the staff screen.'} No real rider or GPS tracking is connected.</p></div>
 <div class="sh-co"><div class="sh-col"><section class="sh-card"><h2>From</h2><p><b>Greedy's ${esc(o.branch.name)}</b> (demo branch)</p><p>${esc(o.branch.address)}</p></section>
  <section class="sh-card"><h2>To</h2><p><b>${esc(o.customer.name)}</b> · ${esc(o.customer.phone)}</p><p>${line(o.address)}</p>${o.instructions?`<p class="sh-fine">Note: ${esc(o.instructions)}</p>`:''}</section>
  <section class="sh-card"><h2>Payment</h2><p>${esc((C().payments.methods.find(m=>m[0]===o.payment.method)||[0,o.payment.method])[1])} · <b>${esc(o.payment.status)}</b>${o.payment.ref?` · ref ${esc(o.payment.ref)}`:''}</p>${o.payment.method!=='cod'?'<p class="sh-fine">Demo payment. Nothing was charged.</p>':''}</section>
  ${['placed'].includes(o.status)?'<button type="button" class="sh-btn ghost sh-cancel">Cancel order</button>':''}</div>${receipt(o.items,{...o.bill},null,{paid:o.payment.status==='paid'})}</div></div>`;
 const mh=$('.rm-host',root);if(mh){if(!RouteMap.adopt(mh,o))RouteMap.mount(mh,o)}else RouteMap.stop();
 const c=$('.sh-cancel',root);if(c)c.onclick=()=>{if(confirm('Cancel this order?')){try{Shop.cancel(o.id)}catch(x){alert(x.message)}track(id)}};
 if(!stop&&o.status!=='delivered')timer=setInterval(()=>{const s=$('.sh-sim',root);if(!s)return clearInterval(timer);const n=Shop.nextDue(Shop.getOrder(id));if(n)s.firstChild.textContent=s.firstChild.textContent.replace(/next in about \d+ s/,`next in about ${Math.max(1,Math.round((n-Date.now())/1000))} s`)},1000)}

/* ---------- staff screen (demo) ---------- */
let filt='all',openId=null;
function staff(){const root=$('#p-staff');
 if(!Shop.staffIn()){root.innerHTML=`<div class="shop sh-split">${demoBar}<div class="sh-lead"><h1>Behind <em>the counter</em></h1><p>The staff screen for incoming orders. In the real system this sits behind staff accounts and branch permissions.</p></div>
  <form class="sh-card sh-form sh-gate" novalidate><h2>Staff sign in</h2><label>Passcode<input name="code" type="password" inputmode="numeric" autocomplete="off"></label><p class="sh-fine">Demo passcode: <b>${esc(C().staff.passcode)}</b></p><p class="sh-err" role="alert" hidden></p><button class="sh-btn">Open the order screen</button></form></div>`;
  const f=$('.sh-gate',root);f.onsubmit=e=>{e.preventDefault();try{Shop.staffLogin(f.elements.code.value);staff()}catch(x){err(f,x.message)}};return}
 const all=Shop.staffOrders(),list=all.filter(o=>filt==='all'||o.branch.id===filt),col=(n,st)=>{const os=list.filter(o=>st.includes(o.status));return`<section class="sh-colk"><h2>${n} <span>${os.length}</span></h2>${os.map(card).join('')||'<p class="sh-empty">Nothing here.</p>'}</section>`};
 root.innerHTML=`<div class="shop sh-staff">${demoBar}<div class="sh-top"><h1>Orders</h1><div class="sh-filter" role="group" aria-label="Branch">${[['all','All branches'],...C().branches.map(b=>[b.id,b.name])].map(([k,n])=>`<button type="button" data-f="${k}" aria-pressed="${filt===k}">${esc(n)} <small>${all.filter(o=>(k==='all'||o.branch.id===k)&&!['delivered','rejected','cancelled'].includes(o.status)).length}</small></button>`).join('')}</div><button type="button" class="sh-btn ghost small sh-out">Lock</button></div>
 <div class="sh-board">${col('New',['placed'])}${col('In the kitchen',['confirmed','preparing'])}${col('Ready and on the way',['ready','out'])}${col('Done',['delivered','rejected','cancelled'])}</div>
 <p class="sh-fine">Orders placed in this browser show up here. Open the site in two tabs to watch an order arrive. Acting on an order stops its demo auto-progress.</p></div>`;
 $('.sh-out',root).onclick=()=>{Shop.staffLogout();staff()};
 root.onclick=e=>{const f=e.target.closest('[data-f]');if(f){filt=f.dataset.f;staff()}const c=e.target.closest('[data-open]');if(c)detail(c.dataset.open)};
 if(openId&&$('.sh-detail'))detail(openId,true)}
function card(o){const fresh=o.status==='placed'&&Date.now()-o.created<60000;return`<button type="button" class="sh-ord s-${o.status} ${fresh?'fresh':''}" data-open="${esc(o.id)}"><span><b>${esc(o.id)}</b><small>${ago(o.created)}</small></span><span>${o.bill.count} ${o.bill.count===1?'item':'items'} · ${M(o.bill.totP)}</span><span class="sh-mini">${esc(o.branch.name)} · ${esc(o.address.line2||o.address.city||o.address.pin)}</span><span class="sh-st s-${o.status}">${esc(Shop.label(o.status))}${o.mode==='auto'&&!['delivered','rejected','cancelled'].includes(o.status)?' · auto':''}</span></button>`}
function detail(id,refresh){openId=id;const o=Shop.getOrder(id);let d=$('.sh-detail');if(!o){d?.close();return}
 if(!d){d=document.createElement('dialog');d.className='sh-detail';d.setAttribute('aria-label','Order details');document.body.append(d);d.addEventListener('close',()=>{openId=null;d.remove()});d.addEventListener('click',e=>{if(e.target===d)d.close()})}
 const R=C().staff.riders,acts={placed:`<button class="sh-btn" data-s="confirmed">Accept</button><button class="sh-btn ghost" data-s="rejected">Reject</button>`,confirmed:`<button class="sh-btn" data-s="preparing">Start preparing</button><button class="sh-btn ghost" data-s="rejected">Reject</button>`,preparing:`<button class="sh-btn" data-s="ready">Mark ready for pickup</button>`,
  ready:`<label class="sh-form">Rider<select name="rider">${R.map(r=>`<option>${esc(r)}</option>`).join('')}</select></label><button class="sh-btn" data-s="out">Hand to rider</button>`,out:`<button class="sh-btn" data-s="delivered">Mark delivered</button>`}[o.status]||'';
 d.innerHTML=`<div class="sh-dh"><div><h2>${esc(o.id)}</h2><p>${day(o.created)}, ${when(o.created)} · Greedy's ${esc(o.branch.name)}</p></div><button type="button" class="sh-x" data-close>Close</button></div>
 <p><span class="sh-st s-${o.status}">${esc(Shop.label(o.status))}</span>${o.mode==='auto'&&acts?' <span class="sh-fine">Moving on its own (demo). Any action here takes over.</span>':''}</p>
 ${acts?`<div class="sh-row sh-staffacts">${acts}</div><label class="sh-form sh-reason" hidden>Reason for rejecting<select name="reason"><option>Out of an item</option><option>Too busy right now</option><option>Address too far</option><option>Closing soon</option></select></label><p class="sh-err" role="alert" hidden></p>`:''}
 <div class="sh-dg"><div><h3>Customer</h3><p><b>${esc(o.customer.name)}</b><br>${esc(o.customer.phone)}</p><p>${line(o.address)}</p>${o.instructions?`<p class="sh-note2">“${esc(o.instructions)}”</p>`:''}${o.rider?`<h3>Rider</h3><p>${esc(o.rider)}</p>`:''}<h3>Payment</h3><p>${esc(o.payment.method)} · ${esc(o.payment.status)}</p>
  <h3>History</h3><ul class="sh-hist">${o.history.map(h=>`<li>${when(h.at)} · ${esc(Shop.label(h.s))} <small>${esc(h.by)}</small></li>`).join('')}</ul></div>
 <div><h3>Items</h3><ul class="sh-items">${o.items.map(r=>`<li><b>${r.q} ×</b> ${esc(r.n)}${r.note?` <small>${esc(r.note)}</small>`:''}<span>${M(Shop.P(r.u)*r.q)}</span></li>`).join('')}</ul><dl class="sh-dl"><div><dt>Subtotal</dt><dd>${M(o.bill.subP)}</dd></div><div><dt>Delivery</dt><dd>${M(o.bill.delP)}</dd></div><div><dt>GST</dt><dd>${M(o.bill.gstP)}</dd></div><div class="t"><dt>Total</dt><dd>${M(o.bill.totP)}</dd></div></dl></div></div>`;
 if(!d.open)d.showModal();
 d.onclick=e=>{if(e.target===d||e.target.closest('[data-close]'))return d.close();const b=e.target.closest('[data-s]');if(!b)return;const s=b.dataset.s,rs=$('.sh-reason',d);
  if(s==='rejected'&&rs.hidden){rs.hidden=false;b.textContent='Confirm reject';return}
  try{Shop.staffSet(o.id,s,{rider:$('[name=rider]',d)?.value,reason:rs&&!rs.hidden?$('[name=reason]',d).value:''})}catch(x){err(d,x.message)}}}

/* ---------- pages ---------- */
function on(p,hash=location.hash.slice(1)){const was=page;page=p;clearInterval(timer);if(p!=='track')RouteMap.stop();if(p!=='staff')$('.sh-detail')?.close();
 if(p==='checkout'&&was!=='checkout'&&stage==='done')stage='form';
 if(p==='account')account();if(p==='checkout')checkout();if(p==='track')track(decodeURIComponent(hash.slice(6)));if(p==='staff')staff()}
function refresh(){if(document.querySelector('dialog.sh-sheet[open]'))return;const a=document.activeElement;if(a&&a.matches('input,textarea,select')&&(a.closest('#p-'+page)||a.closest('.sh-detail')))return; /* never redraw under someone typing */
 if(page==='track')track(decodeURIComponent(location.hash.slice(7)));if(page==='staff')staff();if(page==='account'&&!$('#p-account .sh-addwrap form'))account();if(page==='checkout'&&stage==='form'&&!$('#p-checkout .sh-addwrap form'))checkout()}
function init(h){H=h;esc=h.esc;M=Shop.money;let q=0;const soon=()=>{clearTimeout(q);q=setTimeout(refresh,60)};addEventListener('shop:change',soon);addEventListener('table:change',()=>{if(page==='checkout'&&stage==='form')soon()});
 /* checkout sends people here to sign in, and back */
 document.addEventListener('click',e=>{const a=e.target.closest('a[href="#account"]');if(a&&page==='checkout')sessionStorage.setItem('greedys-after','checkout')})}
return{init,on};
})();
