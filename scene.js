/* The walk-in cafe. Everything is modelled here in metres, from the cafe's own photos:
   blue fascia, yellow tiles, brown trim, blue ceiling pipe, tiled tables, the mascot on the wall. */
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const BAKES={croissant:[0,'Butter Croissant',.2],basque:[1,'Basque Cheesecake',.2],danish:[2,'Tomato and Cheese Danish',.22],sourdough:[3,'Country Sourdough',.24],sixgrain:[4,'Six-grain Sourdough',.24],almond:[5,'Almond Croissant',.19],thaibasil:[6,'Thai Basil Chicken Danish',.19],parmesan:[7,'Parmesan Cheese Croissant',.2],ww:[8,'Whole Wheat Sourdough',.24],xhat:[9,'Christmas Hat',.21],xlog:[10,'Chocolate Yule Log Pastry',.21],xcroissant:[11,'Christmas Chocolate Croissant',.21],tiramisu:[12,'Tiramisu Jar',.18],truffle:[13,'Truffle Pastry',.18],cinnamon:[14,'Cinnamon Rolls',.24],xpesto:[15,'Christmas Pesto Cream Cheese Croissant',.2]};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;

export async function buildCafe({canvas,onProgress,onHover,onPick,calm}){
const small=innerWidth<800;
const R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,small?1.5:1.75));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.05,90);
const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
onProgress(.25);

/* ---- textures drawn in canvas ---- */
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true,rep=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function tiles(h,s,l,grout,n=6,jit=5){const px=1024,q=px/n,g=q*.045,b=cv(px,px,(c)=>{c.fillStyle='#000';c.fillRect(0,0,px,px)}).getContext('2d');
  const m=cv(px,px,c=>{c.fillStyle=grout;c.fillRect(0,0,px,px);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const L=l+(rnd()-.5)*jit*1.6,H=h+(rnd()-.5)*jit,X=x*q+g,Y=y*q+g,w=q-2*g,gr=c.createLinearGradient(X,Y,X+w,Y+w);gr.addColorStop(0,`hsl(${H},${s}%,${L+3}%)`);gr.addColorStop(1,`hsl(${H},${s}%,${L-3}%)`);c.fillStyle=gr;c.beginPath();c.roundRect(X,Y,w,w,q*.05);c.fill();
    const v=200+rnd()*40;for(let k=0;k<5;k++){b.fillStyle=`rgb(${v*(k+1)/5},${v*(k+1)/5},${v*(k+1)/5})`;b.beginPath();b.roundRect(X+k*1.5,Y+k*1.5,w-k*3,w-k*3,q*.05);b.fill()}}});
  return {map:tex(m),bumpMap:tex(b.canvas,false)}}
function wood(h,s,l){return tex(cv(512,512,(c,w)=>{c.fillStyle=`hsl(${h},${s}%,${l}%)`;c.fillRect(0,0,w,w);for(let i=0;i<260;i++){c.strokeStyle=`hsla(${h+(rnd()-.5)*8},${s}%,${l+(rnd()-.5)*16}%,.35)`;c.lineWidth=.6+rnd()*2.4;const y=rnd()*w;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.3,y+rnd()*14-7,w*.7,y+rnd()*14-7,w,y);c.stroke()}}))}
const plaster=tex(cv(512,512,(c,w)=>{c.fillStyle='#eadfcd';c.fillRect(0,0,w,w);for(let i=0;i<2600;i++){c.fillStyle=`rgba(${rnd()>.5?'255,250,240':'150,120,90'},${rnd()*.05})`;c.beginPath();c.arc(rnd()*w,rnd()*w,2+rnd()*22,0,7);c.fill()}}));

const std=o=>new T.MeshStandardMaterial({envMapIntensity:.55,...o});
const yt=tiles(38,72,62,'#6b4226',6,6),tt=tiles(37,78,60,'#4a2816',5,5);
const M={tile:std({...yt,bumpScale:1.2,roughness:.32}),top:std({...tt,bumpScale:1.1,roughness:.22,envMapIntensity:.8}),
 blue:std({color:0x2f6cb3,roughness:.45}),deep:std({color:0x1f4f86,roughness:.4}),white:std({color:0xfbf8f2,roughness:.55}),cream:std({map:plaster,color:0xfff1dc,roughness:.95,envMapIntensity:.35}),
 dark:std({map:wood(18,45,17),roughness:.5}),oak:std({map:wood(28,48,50),roughness:.5}),floor:std({map:wood(30,30,58),roughness:.42,envMapIntensity:.5}),
 seat:std({color:0xc98a2b,roughness:.7}),ceil:std({color:0x3b2a22,roughness:.95,envMapIntensity:.2}),steel:std({color:0xb9b5ae,metalness:.85,roughness:.28,envMapIntensity:1}),black:std({color:0x1d1613,roughness:.5}),
 yel:std({color:0xd9a441,roughness:.4}),pave:std({map:tex(cv(512,512,(c,w)=>{c.fillStyle='#a99b8a';c.fillRect(0,0,w,w);for(let y=0;y<2;y++)for(let x=0;x<2;x++){c.fillStyle=`hsl(32,${14+rnd()*6}%,${68+rnd()*6}%)`;c.fillRect(x*256+3,y*256+3,250,250)}for(let i=0;i<5000;i++){c.fillStyle=`rgba(80,60,40,${rnd()*.09})`;c.fillRect(rnd()*w,rnd()*w,2,2)}})),roughness:.9,envMapIntensity:.3}),
 glass:std({color:0xdfeaf2,transparent:true,opacity:.13,roughness:.04,envMapIntensity:1.6,depthWrite:false}),leaf:std({color:0x4f8a3c,roughness:.6,side:T.DoubleSide}),leaf2:std({color:0x42682f,roughness:1,envMapIntensity:.15}),cup:std({color:0xf6eee2,roughness:.28,envMapIntensity:.8}),rim:std({color:0x8a4a28,roughness:.35})};

/* ---- geometry helpers: UVs follow real size, and static pieces merge by material ---- */
const heap=new Map();
function uvw(g,s){g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const X=Math.abs(n.getX(i)),Y=Math.abs(n.getY(i)),Z=Math.abs(n.getZ(i));let a,b;if(Y>=X&&Y>=Z){a=p.getX(i);b=p.getZ(i)}else if(X>=Z){a=p.getZ(i);b=p.getY(i)}else{a=p.getX(i);b=p.getY(i)}u[i*2]=a/s;u[i*2+1]=b/s}g.setAttribute('uv',new T.BufferAttribute(u,2));return g}
const SC=new Map([[M.tile,.9],[M.top,.72],[M.cream,3],[M.dark,.8],[M.oak,.8],[M.floor,1.6],[M.pave,1.6]]);
function add(g,m,x=0,y=0,z=0,ry=0,rx=0,rz=0,flag=3){g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1)));g=uvw(g,SC.get(m)||1);const k=m.uuid+flag;if(!heap.has(k))heap.set(k,{m,flag,g:[]});heap.get(k).g.push(g)}
const box=(w,h,d,m,x,y,z,ry=0,r=.012)=>add(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d),m,x,y,z,ry);
const cyl=(a,b,h,m,x,y,z,s=24,rx=0,rz=0)=>add(new T.CylinderGeometry(a,b,h,s),m,x,y,z,0,rx,rz);
const seal=()=>{for(const {m,flag,g} of heap.values()){const q=new T.Mesh(mergeGeometries(g),m);q.castShadow=!!(flag&1)&&m!==M.glass;q.receiveShadow=!!(flag&2);S.add(q)}heap.clear()};
const flat=(c,w,h,x,y,z,ry=0,o={})=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex(c,true,false),transparent:true,roughness:.8,envMapIntensity:.3,polygonOffset:true,polygonOffsetFactor:-2,...o}));q.position.set(x,y,z);q.rotation.y=ry;S.add(q);return q};
const soft=tex(cv(128,128,c=>{const g=c.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}),true,false);
const blob=(w,d,x,y,z,o=.45)=>{const q=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:soft,color:0x1b0a04,transparent:true,opacity:o,depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.set(x,y,z);q.renderOrder=1;S.add(q)};

/* ---- wordmark as real letters ---- */
const shapes=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${WORDMARK.d}"/></svg>`).paths.flatMap(p=>SVGLoader.createShapes(p));
function word(width,depth){const g=new T.ExtrudeGeometry(shapes,{depth:depth/(width/WORDMARK.w),bevelEnabled:true,bevelSize:.35,bevelThickness:.35,bevelSegments:2,curveSegments:5});const s=width/WORDMARK.w;g.translate(-WORDMARK.w/2,-WORDMARK.h/2,0);g.scale(s,-s,s);/* mirrored in y, so turn the faces back out */const i=g.attributes.position;for(let k=0;k<i.count;k+=3)for(const a of Object.values(g.attributes)){const n=a.itemSize;for(let j=0;j<n;j++){const t=a.array[(k+1)*n+j];a.array[(k+1)*n+j]=a.array[(k+2)*n+j];a.array[(k+2)*n+j]=t}}g.computeVertexNormals();return g}
const mark=(col,w,h,pad=0)=>cv(w,h,c=>{const s=Math.min(w/(290+pad),h/(300+pad));c.translate(w/2-144*s,h/2-150*s);c.scale(s,s);c.fillStyle=col;c.strokeStyle=col;c.fill(new Path2D(MASCOT));c.lineWidth=3;for(const x of[132.4,172.8]){c.beginPath();c.ellipse(x,110,14.4,16.8,0,0,7);c.stroke();c.beginPath();c.ellipse(x+3,107,10,12.5,0,0,7);c.fill()}});
const text=(t,col,w,h,font)=>cv(w,h,c=>{c.fillStyle=col;c.font=font;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2)});
await Promise.race([document.fonts.load('600 60px "Hanken Grotesk"'),new Promise(r=>setTimeout(r,1500))]);
onProgress(.4);

/* ================= outside ================= */
box(60,.1,14,M.pave,0,-.05,7.1,0,0);box(60,.02,.3,M.cream,0,.0,14,0,0);
box(11.8,1.35,.62,M.blue,0,4.05,.2,0,.03);box(11.96,.09,.8,M.deep,0,4.76,.2,0,.02);box(11.96,.07,.74,M.deep,0,3.4,.22,0,.02);
add(new T.BoxGeometry(11.7,.05,.72),M.yel,0,3.18,.2,0,-.42);
for(let i=-14;i<=14;i++)add(new T.BoxGeometry(.012,.006,.7),M.dark,i*.4,3.205,.212,0,-.42);
const sign=new T.Mesh(word(4.7,.12),new T.MeshStandardMaterial({color:0xffffff,roughness:.4,emissive:0xdfeaff,emissiveIntensity:0}));sign.position.set(0,4.08,.53);sign.castShadow=true;S.add(sign);
const halo=new T.Mesh(new T.PlaneGeometry(8.4,3.1),new T.MeshBasicMaterial({map:soft,color:0x3f8dff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));halo.position.set(0,4.08,.56);S.add(halo);
const lett=(t,x)=>flat(text(t,'#3a1a0c',512,96,'600 62px "Hanken Grotesk",sans-serif'),1.7,.32,x,3.02,.33,0);
box(11.7,.26,.12,M.yel,0,3.0,.24,0,.01);lett('C A F E',-3.4);lett('B A K E H O U S E',3.4).scale.x=1.25;
for(const x of[-5.7,-.98,.98,5.7])box(.2,3,.24,M.dark,x,1.5,.1,0,.01);
for(const s of[-1,1]){box(4.52,.8,.2,M.tile,s*3.34,.4,.1,0,0);box(4.52,.07,.34,M.dark,s*3.34,.83,.12,0,.01);for(const x of[2.62,4.06])box(.06,2.1,.08,M.dark,s*x,1.9,.1,0,.01);box(4.52,.06,.1,M.dark,s*3.34,2.88,.1,0,.01);add(new T.BoxGeometry(4.5,2,.015),M.glass,s*3.34,1.87,.1,0,0,0,0)}
box(2.1,.12,.2,M.dark,0,2.84,.1,0,.01);
flat(cv(512,512,c=>{c.strokeStyle='#2f6cb3';c.lineWidth=9;c.lineCap='round';c.translate(256,200);for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);c.beginPath();c.ellipse(0,-88,44,64,0,0,7);c.stroke()}c.fillStyle='#e0a040';c.beginPath();c.arc(0,0,30,0,7);c.fill();c.beginPath();c.moveTo(10,120);c.bezierCurveTo(40,200,-60,240,-20,320);c.stroke()}),1.35,1.35,4.75,1.62,.125);
/* the door, hinged */
const door=new T.Group();door.position.set(-.87,0,.1);S.add(door);
const dm=(g,m,x,y,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=m!==M.glass;door.add(q);return q};
for(const x of[.07,1.67])dm(new RoundedBoxGeometry(.14,2.74,.07,2,.012),M.blue,x,1.4);dm(new RoundedBoxGeometry(1.74,.14,.07,2,.012),M.blue,.87,2.7);dm(new RoundedBoxGeometry(1.74,.62,.07,2,.012),M.blue,.87,.34);dm(new T.BoxGeometry(1.5,2,.012),M.glass,.87,1.65);
const hd=dm(new T.CapsuleGeometry(.022,.62,6,14),M.yel,1.55,1.25,.08);
{const q=new T.Mesh(new T.CircleGeometry(.3,48),new T.MeshStandardMaterial({map:tex(cv(512,512,c=>{c.fillStyle='#326da7';c.fillRect(0,0,512,512);c.drawImage(mark('#fefefe',400,400),56,56)}),true,false),roughness:.5}));q.position.set(.87,1.72,.012);door.add(q)}
box(2.1,.03,1.1,M.deep,0,.015,1.05,0,.01);
/* hanging round sign */
const hang=new T.Group();hang.position.set(1.62,3.05,.95);S.add(hang);
{const d=new T.Mesh(new T.CylinderGeometry(.42,.42,.07,56),M.white);d.rotation.x=Math.PI/2;d.position.y=-.6;d.castShadow=true;const f=new T.Mesh(new T.CircleGeometry(.4,56),new T.MeshStandardMaterial({map:tex(cv(512,512,c=>{c.fillStyle='#fbf8f2';c.fillRect(0,0,512,512);c.drawImage(mark('#32140a',420,420),46,40)}),true,false),roughness:.6}));f.position.set(0,-.6,.037);const r=new T.Mesh(new T.TorusGeometry(.42,.03,10,60),M.black);r.position.y=-.6;const b=new T.Mesh(new T.CylinderGeometry(.008,.008,.24,6),M.black);b.position.y=-.1;hang.add(d,f,r,b)}
box(.05,.05,.9,M.black,1.62,3.07,.6,0,.01);
/* palms */
function palm(x,z,k=1,n=11){add(new T.CylinderGeometry(.3*k,.22*k,.58*k,4,1),M.white,x,.29*k,z,Math.PI/4);blob(1.1*k,1.1*k,x,.006,z,.5);const L=[];for(let i=0;i<n;i++){const a=i/n*6.28+rnd()*.5,len=(1+rnd()*.5)*k,up=(1+rnd()*.7)*k;const c=new T.QuadraticBezierCurve3(new T.Vector3(x,.5*k,z),new T.Vector3(x+Math.cos(a)*len*.25,.5*k+up,z+Math.sin(a)*len*.25),new T.Vector3(x+Math.cos(a)*len,.5*k+up*.62,z+Math.sin(a)*len));L.push(new T.TubeGeometry(c,8,.008*k,4));for(let j=5;j<24;j++){const t=j/24,p=c.getPoint(t),d=c.getTangent(t),s=new T.Vector3(0,1,0).cross(d).normalize();for(const w of[-1,1]){const g=new T.PlaneGeometry(.03*k,.34*k*Math.sin(t*2.7+.3));g.translate(0,.16*k*Math.sin(t*2.7+.3),0);const dir=s.clone().multiplyScalar(w).add(d.clone().multiplyScalar(.7)).add(new T.Vector3(0,-.28,0)).normalize();g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir));g.translate(p.x,p.y,p.z);L.push(g)}}}L.forEach(g=>add(g,M.leaf))}
palm(-1.55,.85,1.02);palm(2.5,.8,.9);palm(-5.1,.85,1.1);palm(5.2,.95,.95);
/* pavement table */
const chair=(x,z,ry,col=M.oak,seat=M.seat)=>{const g=(w,h,d,m,a,b,c,r=.012,rx=0)=>{const q=new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1));if(rx)q.rotateX(rx);q.translate(a,b,c);add(q,m,x,0,z,ry)};g(.44,.07,.42,seat,0,.46,0,.03);for(const a of[-.18,.18]){g(.035,.45,.035,col,a,.22,.17);g(.035,.84,.035,col,a,.42,-.19,.012,-.05)}g(.44,.2,.03,col,0,.8,-.21,.014,-.08);blob(.8,.8,x,.008,z,.4)};
cyl(.36,.36,.04,M.yel,-3.4,.74,2.2,40);cyl(.03,.03,.72,M.black,-3.4,.37,2.2);cyl(.24,.26,.03,M.black,-3.4,.015,2.2,30);chair(-4.15,2.3,Math.PI/2+.1,M.yel,M.yel);chair(-2.7,2.45,-Math.PI/2-.3,M.yel,M.yel);blob(1.2,1.2,-3.4,.007,2.2,.35);
/* trees and neighbours */
box(24,3.6,3,M.cream,-18.2,1.8,-1.4,0,0);box(24,3.3,3,M.cream,18.2,1.65,-1.4,0,0);
const LG=(()=>{const g=new T.PlaneGeometry(.13,.24,1,2),p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);p.setX(k,p.getX(k)*(Math.abs(y)>.1?.12:1));p.setZ(k,-y*y*.9)}g.computeVertexNormals();return g})();
const fol=(x,y,z,s,n)=>{const N=small?1400:3400,q=new T.InstancedMesh(LG,new T.MeshStandardMaterial({roughness:.7,side:T.DoubleSide,envMapIntensity:.4}),N),m=new T.Matrix4(),v=new T.Vector3(),o=new T.Quaternion(),e=new T.Euler(),c=new T.Color(),B=Array.from({length:n},()=>[x+(rnd()-.5)*s*2.6,y+(rnd()-.4)*s*1.1,z+(rnd()-.5)*s*1.5,s*(.4+rnd()*.42)]);for(let i=0;i<N;i++){const b=B[i%n],a=rnd()*6.28,h=rnd()*2-1,f=Math.sqrt(1-h*h),k=b[3]*(.7+rnd()*.26);v.set(b[0]+Math.cos(a)*f*k,b[1]+h*k,b[2]+Math.sin(a)*f*k);e.set(rnd()*6,rnd()*6,rnd()*6);o.setFromEuler(e);const z2=.8+rnd()*1.3;m.compose(v,o,new T.Vector3(z2,z2,z2));q.setMatrixAt(i,m);c.setHSL(.23+rnd()*.06,.5,.16+(h+1)*.1+rnd()*.06);q.setColorAt(i,c)}S.add(q);for(const b of B){add(new T.SphereGeometry(b[3]*.74,18,12),M.leaf2,b[0],b[1],b[2],0,0,0,0)}};
fol(-7.2,7,-4,1.9,14);fol(7.6,6.7,-5,2,14);fol(0,6.6,-9,1.7,12);
/* paper lanterns */
for(const[x,y,z,r,b]of[[-4.7,3.0,1.5,.15,0],[-2.9,2.75,1.3,.12,1],[3.5,2.85,1.4,.14,1],[4.6,3.05,1.6,.12,0]]){add(new T.SphereGeometry(r,24,16),b?M.blue:M.white,x,y,z);add(new T.CylinderGeometry(.003,.003,.9,4),M.black,x,y+.5,z)}

/* ================= inside ================= */
box(11.6,.1,11,M.floor,0,-.05,-5.5,0,0);box(11.8,.12,11.3,M.ceil,0,3.5,-5.5,0,0);
box(.2,3.6,11,M.cream,-5.8,1.8,-5.5,0,0);box(.2,3.6,11,M.cream,5.8,1.8,-5.5,0,0);box(11.6,3.6,.2,M.cream,0,1.8,-11,0,0);
box(.06,1.15,10.8,M.tile,-5.68,.57,-5.5,0,0);box(.1,.07,10.8,M.dark,-5.66,1.18,-5.5,0,.01);box(.06,1.15,10.8,M.tile,5.68,.57,-5.5,0,0);box(.1,.07,10.8,M.dark,5.66,1.18,-5.5,0,.01);
add(new T.TubeGeometry(new T.CatmullRomCurve3([[-5.6,3.18,-1.3],[-1.2,3.18,-1.3],[-.75,3.18,-1.7],[-.75,3.18,-6],[-.35,3.18,-6.5],[5.7,3.18,-6.5]].map(p=>new T.Vector3(...p)),false,'catmullrom',.12),90,.085,14),M.blue);
/* mural */
flat(mark('#7a3a1e',1024,1024),2.5,2.5,-5.69,2.3,-4.6,Math.PI/2);
/* bench and tiled tables */
box(.62,.44,7.4,M.dark,-5.33,.22,-5,0,.02);box(.62,.14,7.4,M.seat,-5.3,.5,-5,0,.06);box(.14,.5,7.4,M.seat,-5.58,.86,-5,0,.06);
const table=(x,z)=>{box(.86,.045,.86,M.dark,x,.735,z,0,.012);add(new T.BoxGeometry(.75,.02,.75),M.top,x,.752,z);cyl(.035,.035,.7,M.black,x,.36,z);box(.5,.03,.5,M.black,x,.015,z,0,.01);blob(1.5,1.5,x,.006,z,.5)};
const TX=-4.42;for(const z of[-2.1,-3.9,-5.7,-7.5]){table(TX,z);chair(TX+.82,z,-Math.PI/2+(rnd()-.5)*.3)}
table(-1.9,-2.6);chair(-1.9,-1.85,Math.PI);chair(-1.9,-3.35,0);table(3.6,-2.5);chair(2.8,-2.5,Math.PI/2);chair(4.4,-2.5,-Math.PI/2);table(3.6,-4.7);chair(2.8,-4.7,Math.PI/2);chair(4.4,-4.7,-Math.PI/2);
/* counter with the glass case */
const CZ=-7.9;box(6.9,1.02,.85,M.tile,1.9,.51,CZ-.5,0,0);box(7,.06,.95,M.dark,1.9,1.05,CZ-.5,0,.015);
{const w=new T.Mesh(word(1.75,.02),M.deep);w.position.set(3.75,.55,CZ-.065);S.add(w)}
box(3.7,.52,.9,M.dark,.05,.26,CZ+.28,0,.02);box(3.7,.44,.02,M.tile,.05,.22,CZ+.74,0,0);
box(3.6,1.04,.02,M.rim,.05,1.05,CZ-.05,0,0);[[.58,.62],[.9,.5],[1.22,.38]].forEach(([y,d])=>box(3.56,.02,d,M.white,.05,y,CZ+.0+d/2,0,0));box(3.7,.04,.72,M.steel,.05,1.58,CZ+.36,0,.01);for(const x of[-1.79,.05,1.89])box(.03,1.06,.03,M.steel,x,1.05,CZ+.71,0,.005);
add(new T.BoxGeometry(3.66,1.04,.01),M.glass,.05,1.05,CZ+.72,0,0,0,0);
{const l=new T.Mesh(new T.BoxGeometry(3.5,.02,.05),new T.MeshBasicMaterial({color:0xfff0d0}));l.position.set(.05,1.55,CZ+.6);S.add(l)}
/* coffee end */
box(.95,.5,.55,M.steel,3.2,1.34,CZ-.45,0,.04);box(.9,.08,.6,M.black,3.2,1.13,CZ-.42,0,.02);for(const x of[2.98,3.42]){cyl(.035,.035,.08,M.black,x,1.27,CZ-.13);add(new T.CapsuleGeometry(.014,.14,4,8),M.dark,x,1.25,CZ-.05,0,Math.PI/2)}cyl(.09,.13,.24,M.glass,4.05,1.7,CZ-.45);box(.2,.42,.26,M.black,4.05,1.3,CZ-.45,0,.03);for(let i=0;i<9;i++)cyl(.045,.032,.09,M.white,2.92+(i%3)*.1+(i>5?.05:0),1.64+(i/6|0)*.09,CZ-.5-(i%2)*.11);
/* back wall: cabinets, boards */
box(7,.95,.35,M.yel,1.9,2.55,-10.7,0,.01);for(let i=0;i<9;i++)box(.012,.93,.01,M.dark,-1.2+i*.78,2.55,-10.52,0,0);box(7,.8,.06,M.white,1.9,1.6,-10.86,0,0);box(7,.95,.6,M.dark,1.9,.5,-10.5,0,.02);
const board=(x,t,L)=>{const q=flat(cv(640,400,c=>{c.fillStyle='#fbf8f2';c.fillRect(0,0,640,400);c.fillStyle='#326da7';c.font='600 44px "Hanken Grotesk",sans-serif';c.fillText(t,36,66);c.fillStyle='#32140a';c.font='500 26px "Hanken Grotesk",sans-serif';L.forEach((s,i)=>c.fillText(s,36+(i>5?300:0),122+(i%6)*45))}),1.62,1.0,x,2.55,-9.75,0,{emissive:0xffffff,emissiveIntensity:.0});q.material.emissiveMap=q.material.map;q.material.emissiveIntensity=.22;box(1.7,1.08,.05,M.black,x,2.55,-9.79,0,.01)};
board(.9,'Coffee',['Cappuccino','Flat White','Cortado','Latte','Mocha','Americano','Cold Coffee','Iced Latte','Date Coffee','Cold Brew','Espresso Tonic','Iced Mocha']);board(2.68,'Kitchen',['Aglio Olio','Pesto Pasta','Meatball Pasta','Veg Burger','Chicken Burger','Healthy Bowl','Peri Peri Chicken','Paneer Tikka','Pesto Grilled','Mushroom Toast','Scrambled Eggs','Waffle']);board(4.46,'Bakehouse',['Croissant','Almond Croissant','Danish','Sourdough','Multigrain','Basque Cheesecake','Tiramisu Jar','Truffle Pastry','Brownie','Cinnamon Rolls','Madeleines','Cookies']);
box(1.5,.34,.08,M.white,-.95,2.42,CZ+.1,0,.16);flat(text('Order here!','#1f4f86',512,128,'600 74px "Hanken Grotesk",sans-serif'),1.36,.34,-.95,2.42,CZ+.15);for(const x of[-1.45,-.45])cyl(.006,.006,.9,M.black,x,3.04,CZ+.1,5);
/* bookshelf in the corner */
for(let i=0;i<5;i++)box(2.6,.05,.34,M.dark,-4.2,.45+i*.58,-10.7,0,.008);for(const x of[-5.48,-2.92])box(.05,2.9,.34,M.dark,x,1.45,-10.7,0,.008);
{const C=[M.blue,M.deep,M.white,M.seat,M.dark,M.yel,M.rim];for(let r=0;r<5;r++){let x=-5.35;while(x<-3.1){if(rnd()<.16){x+=.3;continue}const w=.03+rnd()*.045,h=.24+rnd()*.17;box(w,h,.2,C[rnd()*7|0],x+w/2,.475+r*.58+h/2,-10.68,0,.004);x+=w+.004}}}
/* pendants */
const bulbs=[],lampM=new T.MeshBasicMaterial({color:0xffe2ae});const PL=[[-4.42,-2.1],[-4.42,-3.9],[-4.42,-5.7],[-4.42,-7.5],[-1.9,-2.6],[3.6,-2.5],[3.6,-4.7],[0,-6.6],[1.8,-6.6]];
const lampG=new T.Group();S.add(lampG);
for(const[x,z]of PL){add(new T.CylinderGeometry(.006,.006,1.1,5),M.black,x,2.95,z);add(new T.CylinderGeometry(.05,.24,.2,30,1,true),M.deep,x,2.38,z);const b=new T.Mesh(new T.SphereGeometry(.09,18,12),lampM);b.position.set(x,2.29,z);b.userData.lamp=1;S.add(b);bulbs.push(b);const h=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xffb45e,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false}));h.position.copy(b.position);h.scale.setScalar(1.3);lampG.add(h)}
M.deep.side=T.DoubleSide;
onProgress(.6);

/* ================= your table ================= */
const lathe=(p,m,x,y,z)=>{const q=new T.Mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(a[0],a[1])),64),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;S.add(q);return q};
const TY=.763,TZ=-2.1;
const plate=(x,z,r,y=TY)=>{const g=lathe([[0,.006],[r*.6,.006],[r*.7,.012],[r*.97,.03],[r,.032],[r*.98,.024],[r*.68,.002],[0,0]],M.cup,x,y,z);g.material=M.cup;const t=new T.Mesh(new T.TorusGeometry(r*.985,.004,8,64),M.rim);t.rotation.x=Math.PI/2;t.position.set(x,y+.032,z);S.add(t)};
plate(TX-.17,TZ+.13,.092);
const mug=new T.Group();mug.position.set(TX-.17,TY+.008,TZ+.13);S.add(mug);
{const pr=[[0,0],[.034,0],[.05,.008],[.0585,.03],[.06,.055],[.0585,.078],[.055,.078],[.056,.055],[.053,.03],[.04,.012],[0,.01]].map(a=>new T.Vector2(a[0],a[1]));const b=new T.Mesh(new T.LatheGeometry(pr,64),M.cup);b.castShadow=true;const rim=new T.Mesh(new T.TorusGeometry(.0568,.0024,8,64),M.rim);rim.rotation.x=Math.PI/2;rim.position.y=.078;
 const h=new T.Mesh(new T.TorusGeometry(.024,.006,12,30,Math.PI*1.15),M.cup);h.rotation.z=-Math.PI/2-.25;h.position.set(.06,.045,0);
 const l=new T.Mesh(new T.CircleGeometry(.0555,48),new T.MeshStandardMaterial({roughness:.5,envMapIntensity:.4,map:tex(cv(512,512,c=>{const g=c.createRadialGradient(256,256,40,256,256,256);g.addColorStop(0,'#c98242');g.addColorStop(.8,'#b06a2c');g.addColorStop(1,'#7a4115');c.fillStyle=g;c.fillRect(0,0,512,512);c.filter='blur(5px)';c.strokeStyle='#e3ad72';c.lineWidth=12;for(let i=0;i<4;i++){c.beginPath();c.arc(256,265,150+i*24,.5+i*.1,2.6-i*.1);c.stroke()}c.filter='blur(2px)';c.fillStyle='#fbeedd';c.beginPath();c.moveTo(256,392);c.bezierCurveTo(90,270,130,130,215,150);c.bezierCurveTo(245,158,256,190,256,200);c.bezierCurveTo(256,190,270,158,300,150);c.bezierCurveTo(385,130,420,270,256,392);c.fill()}),true,false)}));l.rotation.x=-Math.PI/2;l.position.y=.071;l.rotation.z=.5;
 const f=new T.Mesh(new T.CylinderGeometry(.0604,.0596,.05,40,1,true,-.42,.84),new T.MeshStandardMaterial({map:tex(mark('#1f4f86',256,256),true,false),transparent:true,roughness:.3}));f.position.y=.045;f.rotation.y=.75;mug.add(b,rim,h,l,f)}
{const bk=new T.Group();const c=new T.Mesh(new RoundedBoxGeometry(.15,.022,.21,2,.003),M.blue),p=new T.Mesh(new T.BoxGeometry(.142,.016,.204),M.white);p.position.x=.006;bk.add(c,p);const l=new T.Mesh(new T.PlaneGeometry(.1,.1),new T.MeshStandardMaterial({map:tex(mark('#fefefe',256,256),true,false),transparent:true,roughness:.7}));l.rotation.x=-Math.PI/2;l.position.y=.0115;bk.add(l);bk.position.set(TX+.2,TY+.012,TZ-.2);bk.rotation.y=.35;c.castShadow=true;S.add(bk)}
plate(TX+.14,TZ+.1,.125);plate(TX-.16,TZ-.19,.115);

/* ================= bakes, from the cafe's photographs ================= */
const picks=[];let atlas;
try{const b=await(await fetch('img/atlas.webp')).blob();const im=await createImageBitmap(b);const c=cv(2048,2048,x=>x.drawImage(im,0,0));atlas=tex(c,true,false);atlas.anisotropy=8}catch(e){atlas=null}
onProgress(.8);
function bake(k,x,y,z,s=1,mid=0){if(!atlas)return;const[i,name,w]=BAKES[k],W=w*s,g=new T.PlaneGeometry(W,W);g.translate(0,mid?W*.04:W/2-.006,0);const u=g.attributes.uv,cx=(i%4)/4,cy=1-((i/4|0)+1)/4;for(let j=0;j<4;j++)u.setXY(j,cx+u.getX(j)/4,cy+u.getY(j)/4);
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:atlas,alphaTest:.45,toneMapped:false}));m.position.set(x,y,z);m.userData={name,y,k:0,mid};S.add(m);picks.push(m);const q=new T.Mesh(new T.PlaneGeometry(W*1.05,W*.6),new T.MeshBasicMaterial({map:soft,color:0x1b0a04,transparent:true,opacity:mid?.75:.5,depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.set(x,y+(mid?.0:.004),z+.01);S.add(q);return m}
const row=(y,z,a)=>a.forEach((k,i)=>bake(k,-1.5+i*(3.1/(a.length-1)),y,z,1.12));
row(1.235,CZ+.24,['croissant','almond','parmesan','croissant','thaibasil','danish','parmesan','almond','croissant']);
row(.915,CZ+.33,['xhat','basque','tiramisu','xlog','truffle','xcroissant','basque','xhat','tiramisu']);
row(.595,CZ+.44,['cinnamon','xpesto','danish','cinnamon','xcroissant','thaibasil','xpesto','cinnamon']);
['sourdough','ww','sixgrain','sourdough'].forEach((k,i)=>bake(k,-1.3+i*.42,1.6,CZ+.35,1.15));
bake('croissant',TX+.14,TY+.036,TZ+.1,.86,1);bake('basque',TX-.16,TY+.036,TZ-.19,.72,1);

/* steam */
const steam=[];for(let i=0;i<7;i++){const s=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xffffff,transparent:true,opacity:0,depthWrite:false}));s.userData.t=i/7;S.add(s);steam.push(s)}
seal();

/* ================= light ================= */
const hemi=new T.HemisphereLight(0xcfe4ff,0xc79a63,1),sun=new T.DirectionalLight(0xffe0b0,3.4);sun.position.set(-5.5,8.5,11);sun.target.position.set(0,0,-3);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:32});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(hemi,sun,sun.target);
const pts=[[-3.9,2.1,-2.3,5],[-3.6,2.2,-6,7],[3.2,2.2,-3.6,6],[.6,2.1,-6.3,8]].map(([x,y,z,p])=>{const l=new T.PointLight(0xffb765,p,8,1.7);l.position.set(x,y,z);l.userData.p=p;S.add(l);return l});
const sg=new T.PointLight(0x4a8fff,0,9,1.6);sg.position.set(0,4,2);S.add(sg);
const skyC=[new T.Color('#6fb1ea'),new T.Color('#f4e6d2'),new T.Color('#0f1c3a'),new T.Color('#c9703a')];
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b;void main(){float h=clamp(normalize(p).y*2.4+.02,0.,1.);gl_FragColor=vec4(mix(b,a,pow(h,.7)),1.);\n#include <colorspace_fragment>\n}'});
S.add(new T.Mesh(new T.SphereGeometry(45,24,16),skyM));

/* ================= the walk ================= */
const K=[[0,2.6,1.55,10.6,-.5,2.35,0],[.1,.9,1.6,7,0,2.2,0],[.2,.05,1.62,2.6,0,1.7,-4],[.3,.1,1.62,-1.6,.5,1.55,-8],[.4,.35,1.55,-5.35,.15,.98,-7.6],[.48,-.1,1.52,-5.5,.0,1.0,-7.6],[.585,-.35,1.62,-3.9,-5.6,1.55,-4.75],[.69,TX+.6,1.5,TZ+.78,TX+.02,.75,TZ+.07],[.8,TX+.5,1.42,TZ+.68,TX+.02,.75,TZ+.06],[.9,-2.95,1.75,3,-2.4,1.7,-1],[1,0,1.75,11.6,0,2.5,0]];
const cP=new T.CatmullRomCurve3(K.map(k=>new T.Vector3(k[1],k[2],k[3])),false,'centripetal'),cL=new T.CatmullRomCurve3(K.map(k=>new T.Vector3(k[4],k[5],k[6])),false,'centripetal');
const at=p=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;return(i+clamp((p-K[i][0])/(K[i+1][0]-K[i][0])))/(K.length-1)};
let W=0,H=0,tgt=0,cur=0,mx=0,my=0,sx=0,sy=0,lights=1,L=1,dk=-1,ds=-1,on=true,hov=null,spin=0,puff=0,last=performance.now();
const look=new T.Vector3(),ray=new T.Raycaster(),ptr=new T.Vector2(9,9);
function size(){W=canvas.clientWidth;H=canvas.clientHeight;if(!W)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
function draw(now){const dt=Math.min(.05,(now-last)/1000);last=now;const e=calm?1:1-Math.exp(-dt*5);cur+=(tgt-cur)*e;sx+=(mx-sx)*e*.7;sy+=(my-sy)*e*.7;L+=(lights-L)*e;
 const u=at(cur);cP.getPoint(u,cam.position);cL.getPoint(u,look);
 const near=ss(.6,.69,cur)*(1-ss(.82,.9,cur)),amp=mix(.35,.07,near);if(!calm){cam.position.x+=sx*amp;cam.position.y+=-sy*amp*.45}
 cam.fov=mix(W<H?62:40,W<H?46:34,near);if(W<H&&(cur<.12||cur>.9))cam.fov=mix(62,74,Math.max(1-ss(0,.12,cur),ss(.9,1,cur)));cam.updateProjectionMatrix();cam.lookAt(look);
 const n=ss(.7,.92,cur),d=ss(.1,.2,cur)*(1-ss(.84,.9,cur));door.rotation.y=d*1.75;
 sun.intensity=mix(3.4,.0,n);sun.color.setRGB(1,mix(.88,.5,n),mix(.7,.25,n));hemi.intensity=mix(1.0,.16,n);hemi.color.set(n>.5?0x5a78c0:0xcfe4ff);S.environmentIntensity=1;for(const m of Object.values(M))m.envMapIntensity=(m.userData.e??=m.envMapIntensity)*mix(1,.32,n);
 pts.forEach(l=>l.intensity=l.userData.p*mix(.55,1.5,n)*L);lampM.color.setRGB(1,mix(.6,.88,L),mix(.42,.66,L));lampG.children.forEach(s=>s.material.opacity=mix(.18,.6,n)*L);
 sign.material.emissiveIntensity=n*1.5;halo.material.opacity=n*.5;sg.intensity=n*16;skyM.uniforms.a.value.copy(skyC[0]).lerp(skyC[2],n);skyM.uniforms.b.value.copy(skyC[1]).lerp(skyC[3],n);R.toneMappingExposure=mix(1.02,1.12,n);
 if(!calm)hang.rotation.z=Math.sin(now*.0012)*.045;
 for(const p of picks){p.userData.k+=((p===hov?1:0)-p.userData.k)*e*2;p.position.y=p.userData.y+p.userData.k*.035;p.quaternion.copy(cam.quaternion);const eu=new T.Euler().setFromQuaternion(p.quaternion,'YXZ');eu.z=p.userData.k*.12;if(!p.userData.mid)eu.x=clamp(eu.x,-1.1,.2)*.8;else{const o=near>.35;p.material.depthTest=!o;p.renderOrder=o?5+p.position.z:0}p.quaternion.setFromEuler(eu);p.material.color.setScalar(mix(.97,p.userData.mid?.86:.92,n)*(p.userData.mid?1:mix(.8,1,L)))}
 spin*=Math.exp(-dt*1.6);mug.rotation.y+=spin*dt;puff*=Math.exp(-dt*.8);
 for(const s of steam){const t=(s.userData.t=(s.userData.t+dt*(.16+puff*.3))%1);s.position.set(mug.position.x+Math.sin(t*5+s.userData.t*3+now*.0006)*.014,mug.position.y+.08+t*(.15+puff*.1),mug.position.z);s.scale.setScalar(.03+t*.075);s.material.opacity=near*Math.sin(t*Math.PI)*(.13+puff*.2)}
 if(Math.abs(d-dk)>.004||(n<1&&Math.abs(n-ds)>.2)||dk<0){dk=d;ds=n;R.shadowMap.needsUpdate=true}
 R.render(S,cam)}
let frames=0;function loop(now){if(!on)return;draw(now);if(++frames%4===0)pick();requestAnimationFrame(loop)}
function pick(){let h=null;if(ptr.x<2&&cur>.3&&cur<.84){ray.setFromCamera(ptr,cam);const a=ray.intersectObjects([...picks,...bulbs,...mug.children],false)[0];if(a&&a.distance<4.5)h=a.object}const m=h&&mug.children.includes(h);const nm=!h?null:h.userData.name||(m?'Cappuccino':'Lamp');if(h!==hov){hov=h;onHover(nm)}}
canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);mx=ptr.x;my=-ptr.y});canvas.addEventListener('pointerleave',()=>{ptr.set(9,9);mx=my=0;hov=null;onHover(null)});
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);pick();if(!hov)return;if(hov.userData.name)onPick(hov.userData.name);else if(hov.userData.lamp)lights=lights?0:1;else{spin=9;puff=1}if(e.pointerType==='touch')setTimeout(()=>{ptr.set(9,9)},60)});
new ResizeObserver(()=>{size();draw(performance.now())}).observe(canvas);size();
R.compile(S,cam);onProgress(.95);draw(performance.now());onProgress(1);
return{go(p){tgt=p},jump(p){tgt=cur=p;sx=sy=0;draw(performance.now()+16)},play(v){if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false},start(){on=true;last=performance.now();requestAnimationFrame(loop)},renderer:R}
}
