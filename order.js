/* DEMO ORDERING ENGINE. No server: accounts, addresses and orders live in this browser's storage only.
   It is shaped like the real thing so each part can later move to a server (Supabase) and a payment gateway (Razorpay)
   without changing the pages: pages only call Shop.* below.
   Not secure for real customers: anyone with this browser can read its storage. Passwords are never stored, only a salted PBKDF2 hash. */
window.Shop=(()=>{
const C=window.GREEDYS_DEMO,K={users:'greedys-demo-users',session:'greedys-demo-session',orders:'greedys-demo-orders',where:'greedys-demo-where',fails:'greedys-demo-fails'};
const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}ping()};
const ping=()=>dispatchEvent(new CustomEvent('shop:change'));
addEventListener('storage',e=>{if(e.key&&e.key.startsWith('greedys-'))ping()});
const rand=(n,abc='23456789ABCDEFGHJKMNPQRSTUVWXYZ')=>{const a=crypto.getRandomValues(new Uint8Array(n));return[...a].map(x=>abc[x%abc.length]).join('')};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');

/* ---- money, in paise so nothing rounds wrong ---- */
const P=r=>Math.round(r*100);
function money(p){const r=p/100,s=Math.abs(r).toLocaleString('en-IN',{minimumFractionDigits:p%100?2:0,maximumFractionDigits:2});return(r<0?'−':'')+'₹'+s}

/* ---- places ---- */
function km(a,b){const R=6371,t=x=>x*Math.PI/180,dl=t(b.lat-a.lat),dg=t(b.lng-a.lng),h=Math.sin(dl/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function pin(code){const p=C.pins[String(code||'').trim()];return p?{lat:p[0],lng:p[1],area:p[2]}:null}
function nearestPin(at){let best=null;for(const[c,p]of Object.entries(C.pins)){const d=km(at,{lat:p[0],lng:p[1]});if(!best||d<best.d)best={pin:c,area:p[2],d}}return best}
function openNow(b,t=new Date()){const ist=new Date(t.getTime()+(330+t.getTimezoneOffset())*60000),m=ist.getHours()*60+ist.getMinutes(),f=s=>{const[h,mm]=s.split(':');return h*60+ +mm};return m>=f(b.open)&&m<f(b.close)}
/* which branches can deliver here, nearest first */
function serve(at){if(!at||!isFinite(at.lat))return{ok:false,why:'nowhere',list:[]};
 const list=C.branches.filter(b=>b.active).map(b=>{const air=km(at,b);return{b,air,road:air*C.eta.roadFactor,inside:air<=b.radiusKm,open:openNow(b)}}).sort((x,y)=>x.air-y.air);
 const ok=list.filter(x=>x.inside&&(x.open||!C.enforceHours));
 if(!ok.length)return{ok:false,why:list.some(x=>x.inside)?'closed':'far',list,near:list[0]};
 const best=ok[0];return{ok:true,best,also:ok.slice(1),list,eta:eta(best.b,best.road)}}
function eta(b,road){const min=Math.round(b.prepMin+road/C.eta.speedKmh*60+C.eta.handoverMin),lo=Math.max(15,Math.round(min/5)*5);return{min:lo,max:lo+C.eta.spreadMin}}

/* ---- the bill ---- */
function deliveryFee(subP,road){const d=C.delivery;if(road==null)return P(d.baseFee);if(subP>=P(d.freeAbove))return 0;return P(d.baseFee+Math.max(0,Math.ceil(road-d.baseKm))*d.perKm)}
function bill(lines,road){const subP=lines.reduce((s,r)=>s+P(r.u)*r.q,0),unpriced=lines.filter(r=>!r.u).length,delP=lines.length?deliveryFee(subP,road):0,gstP=Math.round((subP+(C.gst.onDelivery?delP:0))*C.gst.rate);
 return{subP,delP,gstP,totP:subP+delP+gstP,count:lines.reduce((s,r)=>s+r.q,0),unpriced,short:Math.max(0,P(C.delivery.minOrder)-subP),free:lines.length&&!delP&&road!=null,estimate:road==null}}
const where=v=>{if(v===undefined)return read(K.where,null);if(JSON.stringify(read(K.where,null))!==JSON.stringify(v))write(K.where,v)};

/* ---- accounts ---- */
async function hash(pw,salt,iter=150000){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:iter},k,256))}
const users=()=>read(K.users,{}),saveUsers=u=>write(K.users,u),norm=e=>String(e||'').trim().toLowerCase();
const okEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function me(){const s=read(K.session,null);if(!s||s.exp<Date.now())return null;const u=Object.values(users()).find(u=>u.id===s.uid&&(u.tokens||[]).includes(s.token));return u?pub(u):null}
const pub=u=>({id:u.id,name:u.name,email:u.email,phone:u.phone||'',addresses:u.addresses||[],created:u.created});
function startSession(u){const token=rand(32,'abcdefghijklmnopqrstuvwxyz0123456789');u.tokens=[...(u.tokens||[]).slice(-4),token];write(K.session,{uid:u.id,token,exp:Date.now()+30*864e5})}
function throttle(email){const f=read(K.fails,{})[email];if(f&&f.n>=5&&Date.now()-f.t<30000)return Math.ceil((30000-(Date.now()-f.t))/1000);return 0}
function fail(email,clear){const f=read(K.fails,{});if(clear)delete f[email];else{const x=f[email]||{n:0};f[email]={n:x.n+1,t:Date.now()}}write(K.fails,f)}
async function signUp({name,email,password}){email=norm(email);name=String(name||'').trim();
 if(name.length<2)throw Error('Please tell us your name.');if(!okEmail(email))throw Error('That email does not look right.');if(String(password).length<8)throw Error('Use at least 8 characters for the password.');
 const all=users();if(all[email])throw Error('There is already an account with that email. Sign in instead.');
 const salt=rand(16),u={id:'cus_'+rand(12),name,email,phone:'',salt,iter:150000,hash:await hash(password,salt),addresses:[],created:Date.now()};all[email]=u;saveUsers(all);startSession(u);saveUsers(all);return pub(u)}
async function signIn({email,password}){email=norm(email);const w=throttle(email);if(w)throw Error(`Too many tries. Wait ${w} seconds and try again.`);
 const all=users(),u=all[email],h=u?await hash(password,u.salt,u.iter):await hash(password,'x',1000);
 if(!u||h!==u.hash){fail(email);throw Error('That email and password do not match.')}fail(email,1);startSession(u);saveUsers(all);return pub(u)}
function signOut(){const s=read(K.session,null),all=users();if(s){const u=Object.values(all).find(u=>u.id===s.uid);if(u)u.tokens=(u.tokens||[]).filter(t=>t!==s.token);saveUsers(all)}try{localStorage.removeItem(K.session)}catch(e){}ping()}
function mine(fn){const m=me();if(!m)throw Error('Please sign in first.');const all=users(),u=Object.values(all).find(u=>u.id===m.id);const r=fn(u,all);saveUsers(all);return r}
function updateProfile({name,phone,email}){return mine((u,all)=>{name=String(name||'').trim();phone=String(phone||'').replace(/[^\d+ ]/g,'').trim();email=norm(email||u.email);
 if(name.length<2)throw Error('Please tell us your name.');if(phone&&!/^(\+91[ ]?)?[6-9]\d{4}[ ]?\d{5}$/.test(phone))throw Error('Use a 10-digit Indian mobile number.');if(!okEmail(email))throw Error('That email does not look right.');
 if(email!==u.email){if(all[email])throw Error('Another account already uses that email.');delete all[u.email];u.email=email;all[email]=u}u.name=name;u.phone=phone;return pub(u)})}
function saveAddress(a){return mine(u=>{const list=u.addresses||(u.addresses=[]);const clean={id:a.id||'adr_'+rand(8),label:['Home','Work','Other'].includes(a.label)?a.label:'Other',line1:String(a.line1||'').trim().slice(0,120),line2:String(a.line2||'').trim().slice(0,120),landmark:String(a.landmark||'').trim().slice(0,80),
 city:String(a.city||'').trim().slice(0,60),pin:String(a.pin||'').trim(),lat:+a.lat,lng:+a.lng,def:!!a.def};
 if(!clean.line1)throw Error('Add a house or flat number and street.');if(!/^\d{6}$/.test(clean.pin))throw Error('PIN codes have 6 digits.');if(!isFinite(clean.lat)||!isFinite(clean.lng))throw Error('We could not place this address on the demo map.');
 const i=list.findIndex(x=>x.id===clean.id);if(i<0)list.push(clean);else list[i]=clean;if(clean.def||list.length===1)list.forEach(x=>x.def=x.id===clean.id);return clean})}
function deleteAddress(id){return mine(u=>{u.addresses=(u.addresses||[]).filter(a=>a.id!==id);if(u.addresses.length&&!u.addresses.some(a=>a.def))u.addresses[0].def=true})}
function defaultAddress(id){return mine(u=>{(u.addresses||[]).forEach(a=>a.def=a.id===id)})}

/* ---- orders ---- */
const STEPS=[['placed','Order placed'],['confirmed','Order confirmed'],['preparing','Preparing your order'],['ready','Ready for pickup by delivery partner'],['out','Out for delivery'],['delivered','Delivered']];
const STOP={rejected:'Rejected by the branch',cancelled:'Cancelled',pending:'Waiting for payment',failed:'Payment failed'};
const label=s=>(STEPS.find(x=>x[0]===s)||[0,STOP[s]||s])[1];
const orders=()=>read(K.orders,[]),saveOrders=o=>write(K.orders,o);
function newId(){const d=new Date(),y=String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0'),have=new Set(orders().map(o=>o.id));let id;do id=`GRD-${y}-${rand(5)}`;while(have.has(id));return id}
function createOrder({lines,address,instructions,method}){const u=me();if(!u)throw Error('Please sign in first.');if(!lines.length)throw Error('Your table is empty.');
 if(!u.phone)throw Error('Add a mobile number so the rider can reach you.');
 const s=serve(address);if(!s.ok)throw Error("Oops! We're not delivering to your location just yet.");
 const b=bill(lines,s.best.road);if(b.unpriced)throw Error('Something on your table has no price yet.');if(b.short)throw Error(`The minimum order is ${money(P(C.delivery.minOrder))}.`);
 const now=Date.now(),o={id:newId(),uid:u.id,created:now,demo:true,customer:{name:u.name,phone:u.phone,email:u.email},
  items:lines.map(r=>({n:r.n,note:r.note||'',u:r.u,q:r.q,big:r.big,k:r.k,c:r.c})),bill:{...b,roadKm:+s.best.road.toFixed(1)},
  branch:{id:s.best.b.id,name:s.best.b.name,address:s.best.b.address,prepMin:s.best.b.prepMin},
  address:{label:address.label||'',line1:address.line1,line2:address.line2||'',landmark:address.landmark||'',city:address.city||'',pin:address.pin,lat:address.lat,lng:address.lng},
  instructions:String(instructions||'').trim().slice(0,240),eta:s.eta,
  payment:{method,status:method==='cod'?'due':'pending',attempts:[]},status:method==='cod'?'placed':'pending',mode:'auto',rider:null,history:[]};
 o.history.push({s:o.status,at:now,by:'customer'});const all=orders();all.unshift(o);saveOrders(all);return o}
function update(id,fn){const all=orders(),o=all.find(o=>o.id===id);if(!o)throw Error('No such order.');fn(o);saveOrders(all);return o}
const getOrder=id=>orders().find(o=>o.id===id)||null;
const myOrders=()=>{const u=me();return u?orders().filter(o=>o.uid===u.id):[]};
function canSee(o){const u=me();return!!(o&&u&&o.uid===u.id)}
function paid(id,result){return update(id,o=>{o.payment.attempts.push({at:Date.now(),...result});if(result.status==='success'){o.payment.status='paid';o.payment.ref=result.ref;if(o.status==='pending'||o.status==='failed'){o.status='placed';o.created=Date.now();o.history.push({s:'placed',at:Date.now(),by:'payment'})}}
 else if(o.status==='pending'||o.status==='failed'){o.payment.status='failed';o.status='failed';o.history.push({s:'failed',at:Date.now(),by:'payment'})}})}
function switchMethod(id,method){return update(id,o=>{o.payment.method=method;if(method==='cod'){o.payment.status='due';o.status='placed';o.created=Date.now();o.history.push({s:'placed',at:Date.now(),by:'customer'})}})}
/* demo timeline: when each step happens if no staff member steps in, in demo minutes after the order */
function plan(o){const p=o.branch.prepMin,t=o.eta.min;return{confirmed:4,preparing:5.5,ready:5.5+p,out:6.5+p,delivered:Math.max(t,8+p)}}
function tick(){const all=orders(),now=Date.now();let changed=false;
 for(const o of all){if(o.mode!=='auto'||!STEPS.some(s=>s[0]===o.status)||o.status==='delivered')continue;const at=o.history.find(h=>h.s==='placed')?.at||o.created,pl=plan(o);
  let i=STEPS.findIndex(s=>s[0]===o.status);while(i<STEPS.length-1){const nx=STEPS[i+1][0],due=at+pl[nx]*60000/C.demoClock;if(now<due)break;o.status=nx;o.history.push({s:nx,at:due,by:'demo'});if(nx==='out'&&!o.rider)o.rider=C.staff.riders[o.id.charCodeAt(o.id.length-1)%C.staff.riders.length];if(nx==='delivered'&&o.payment.status==='due')o.payment.status='paid on delivery';i++;changed=true}}
 if(changed)saveOrders(all);return changed}
function nextDue(o){if(o.mode!=='auto')return null;const i=STEPS.findIndex(s=>s[0]===o.status);if(i<0||i>=STEPS.length-1)return null;const at=o.history.find(h=>h.s==='placed')?.at||o.created;return at+plan(o)[STEPS[i+1][0]]*60000/C.demoClock}
function cancel(id){return update(id,o=>{if(!['placed','pending','failed'].includes(o.status))throw Error('The branch has already started on this order.');o.status='cancelled';o.history.push({s:'cancelled',at:Date.now(),by:'customer'});if(o.payment.status==='paid')o.payment.status='refund pending (demo)'})}

/* ---- staff (demo) ---- */
const staffIn=()=>{try{return sessionStorage.getItem('greedys-demo-staff')==='1'}catch(e){return false}};
function staffLogin(code){if(String(code).trim()!==C.staff.passcode)throw Error('That passcode is not right.');try{sessionStorage.setItem('greedys-demo-staff','1')}catch(e){}ping()}
function staffLogout(){try{sessionStorage.removeItem('greedys-demo-staff')}catch(e){}ping()}
const NEXT={placed:['confirmed'],confirmed:['preparing'],preparing:['ready'],ready:['out'],out:['delivered']};
function staffSet(id,s,extra={}){if(!staffIn())throw Error('Staff sign-in needed.');return update(id,o=>{const ok=s==='rejected'?['placed','confirmed'].includes(o.status):(NEXT[o.status]||[]).includes(s);if(!ok)throw Error(`Can't go from “${label(o.status)}” to “${label(s)}”.`);
 o.mode='staff';o.status=s;if(extra.rider)o.rider=extra.rider;if(s==='out'&&!o.rider)o.rider=C.staff.riders[0];if(s==='rejected'){o.reason=extra.reason||'';if(o.payment.status==='paid')o.payment.status='refund pending (demo)'}if(s==='delivered'&&o.payment.status==='due')o.payment.status='paid on delivery';o.history.push({s,at:Date.now(),by:'staff'})})}
const staffOrders=()=>orders().filter(o=>!['pending','failed'].includes(o.status));

/* ---- payments: one interface, swappable providers ----
   A provider gets the order and returns a promise of {status:'success'|'failure'|'cancelled', ref}.
   'demo' asks the page to show its simulated sheet. A real provider would ask our server to create a gateway order,
   open the gateway's own checkout, and treat the payment as done only after the server has verified it. */
const providers={demo:{name:'Demo payments',start:(o,ui)=>ui.simulate(o)}};
const Pay={register:(k,impl)=>providers[k]=impl,async start(o,ui){const p=providers[C.payments.provider];if(!p)throw Error('No payment provider set up.');const r=await p.start(o,ui);if(r.status!=='cancelled')paid(o.id,r);return r}};

setInterval(tick,1000);tick();
return{C,money,P,km,pin,nearestPin,serve,eta,bill,where,openNow,me,signUp,signIn,signOut,updateProfile,saveAddress,deleteAddress,defaultAddress,
 STEPS,label,createOrder,getOrder,myOrders,canSee,switchMethod,cancel,tick,nextDue,plan,Pay,staffIn,staffLogin,staffLogout,staffSet,staffOrders,rand};
})();
