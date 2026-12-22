/* CHRISTMAS ARTWORK, drawn as layered SVG so every part can move on its own.
   Original drawings in a storybook style: nothing here is traced or copied from a reference picture.
   The flying team shares one 1600 x 720 space: sleigh and Santa on the left, three reindeer to the right. */
window.XmasArt=(()=>{
const rnd=(()=>{let s=20261225;return()=>(s=Math.imul(s^s>>>15,2246822507)+1013904223>>>0)/4294967296})();
const f=n=>Math.round(n*10)/10;

/* ---------- shared paint ---------- */
const defs=`<defs>
 <linearGradient id="xRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0303a"/><stop offset=".55" stop-color="#b3141f"/><stop offset="1" stop-color="#6e0911"/></linearGradient>
 <linearGradient id="xRedIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d0d16"/><stop offset="1" stop-color="#4a050b"/></linearGradient>
 <linearGradient id="xGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".35" stop-color="#f1c14e"/><stop offset=".7" stop-color="#c58a1c"/><stop offset="1" stop-color="#f6d47a"/></linearGradient>
 <linearGradient id="xFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87538"/><stop offset=".6" stop-color="#8a5226"/><stop offset="1" stop-color="#5e3517"/></linearGradient>
 <linearGradient id="xFurFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5627"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
 <linearGradient id="xCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e6d6b8"/></linearGradient>
 <linearGradient id="xCoat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3333b"/><stop offset=".6" stop-color="#b8161f"/><stop offset="1" stop-color="#7c0b12"/></linearGradient>
 <linearGradient id="xAntler" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7a5a35"/><stop offset="1" stop-color="#d8bb8a"/></linearGradient>
 <radialGradient id="xSkin" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffd9c0"/><stop offset="1" stop-color="#eba98a"/></radialGradient>
 <radialGradient id="xCheek" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f06d6d" stop-opacity=".75"/><stop offset="1" stop-color="#f06d6d" stop-opacity="0"/></radialGradient>
 <radialGradient id="xBell" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#e8b33a"/><stop offset="1" stop-color="#94620f"/></radialGradient>
</defs>`;

/* ---------- a reindeer, facing right. Origin = middle of the body ---------- */
function leg(kind,far){const fill=far?'#3f2410':'url(#xFur)',hoof=far?'#1c1009':'#2a1a10';
 const up=kind==='f'?'M-9,-6 C-8,18 -6,38 -5,54 L5,54 C6,38 9,18 10,-6Z':'M-17,-10 C-19,18 -9,42 -5,58 L6,58 C11,38 17,12 15,-10Z';
 const kn=kind==='f'?54:58;
 return`<g class="hip"><path d="${up}" fill="${fill}"/><g class="knee" transform="translate(0 ${kn})"><path d="M-5,0 C-5,18 -4,34 -4,46 L4,46 C4,34 5,18 5,0Z" fill="${fill}"/><path d="M-6,44 L6,44 L8,56 L-6,56Z" fill="${hoof}"/><path d="M-5,40 C-7,44 -6,47 -6,47 L6,47 C6,46 7,43 5,40Z" fill="${far?'#5a4632':'#e9dcc2'}" opacity=".85"/></g></g>`}
function antler(far){const c=far?'#6d5233':'url(#xAntler)',w=far?5.5:7;
 return`<g fill="none" stroke="${c}" stroke-linecap="round" stroke-width="${w}"><path d="M0,0 C-6,-30 -22,-58 -50,-80 C-62,-90 -72,-104 -74,-122"/><path d="M-16,-38 C-10,-56 -4,-70 -8,-86" stroke-width="${w*.8}"/><path d="M-38,-68 C-30,-86 -26,-100 -30,-116" stroke-width="${w*.75}"/><path d="M-58,-88 C-68,-92 -82,-92 -94,-100" stroke-width="${w*.7}"/><path d="M-6,-14 C6,-22 14,-30 18,-44" stroke-width="${w*.7}"/><path d="M-70,-110 C-60,-120 -56,-128 -54,-140" stroke-width="${w*.6}"/></g>`}
function deer(i){return`<g class="deer" id="deer${i}">
 <g class="leg lfh" data-x="-70" data-y="6" data-k="h">${leg('h',1)}</g><g class="leg lff" data-x="66" data-y="12" data-k="f">${leg('f',1)}</g>
 <path d="M-104,-6 C-110,-42 -62,-54 -4,-50 C50,-47 86,-50 102,-26 C114,-6 108,26 82,34 C42,44 -40,42 -82,32 C-104,26 -108,12 -104,-6Z" fill="url(#xFur)"/>
 <path d="M-86,24 C-50,36 30,38 78,30 C70,40 40,44 0,44 C-40,44 -70,38 -86,24Z" fill="#e9d6b4" opacity=".9"/>
 <path d="M-60,-46 C-20,-52 40,-48 80,-40" stroke="#c98c4e" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>
 <path d="M-104,-20 C-122,-30 -126,-12 -116,-2 C-110,4 -104,0 -102,-6Z" fill="#f6ecd8"/>
 <path d="M44,-44 L56,40" stroke="#b3141f" stroke-width="12"/><path d="M44,-44 L56,40" stroke="url(#xGold)" stroke-width="2.4" stroke-dasharray="7 9"/>
 <path d="M-60,-48 L-54,36" stroke="#b3141f" stroke-width="10"/><rect x="-63" y="-8" width="14" height="12" rx="2" fill="url(#xGold)"/>
 <path d="M-58,-30 C-10,-26 40,-30 92,-34" stroke="#b3141f" stroke-width="7" fill="none"/>
 <g class="neck" data-x="70" data-y="-30">
  <path d="M56,-36 C66,-76 94,-114 122,-132 L154,-112 C128,-88 112,-54 102,-14 C88,-6 64,-12 56,-36Z" fill="url(#xFur)"/>
  <path d="M100,-16 C108,-52 124,-86 146,-108 C152,-100 150,-90 142,-80 C150,-72 144,-62 136,-56 C142,-46 134,-36 126,-32 C128,-20 118,-12 100,-16Z" fill="url(#xCream)"/>
  <path d="M112,-110 C104,-106 98,-112 102,-120 Z" fill="#000" opacity="0"/>
  <g transform="translate(130 -132)">${antler(1).replace('<g ','<g transform="translate(-6 -2) scale(.92)" ')}</g>
  <path d="M114,-136 C120,-152 150,-156 170,-142 L206,-124 C218,-118 216,-102 202,-100 L170,-98 C148,-96 124,-104 114,-118Z" fill="url(#xFur)"/>
  <path d="M168,-100 L204,-101 C214,-103 216,-114 208,-121 L188,-130 C182,-118 176,-108 168,-100Z" fill="#c9965d"/>
  <ellipse cx="208" cy="-113" rx="7.5" ry="6.5" fill="#24150c"/><ellipse cx="206" cy="-116" rx="2.4" ry="1.6" fill="#fff" opacity=".7"/>
  <path d="M152,-134 C155,-138 162,-138 164,-133" stroke="#24150c" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M151,-139 C156,-144 164,-143 167,-138" stroke="#f3e6cc" stroke-width="1.6" fill="none" opacity=".7"/>
  <path d="M124,-140 C108,-160 94,-164 86,-160 C96,-150 108,-140 124,-132Z" fill="#9a5f2c"/><path d="M118,-140 C108,-152 100,-156 94,-156 C102,-148 110,-142 118,-137Z" fill="#e9c9a2"/>
  <g transform="translate(130 -140)">${antler(0)}</g>
  <path d="M98,-26 C108,-46 126,-78 142,-96" stroke="#b3141f" stroke-width="11" fill="none" stroke-linecap="round"/>
  ${[0,1,2,3].map(k=>`<circle cx="${f(104+k*11)}" cy="${f(-36-k*18)}" r="6.5" fill="url(#xBell)" stroke="#8a5a10" stroke-width=".8"/>`).join('')}
  <path d="M170,-104 L176,-96 M190,-104 L192,-96" stroke="#b3141f" stroke-width="5"/><path d="M160,-128 L206,-108" stroke="#b3141f" stroke-width="5" opacity=".95"/>
 </g>
 <g class="leg lnh" data-x="-62" data-y="10" data-k="h">${leg('h',0)}</g><g class="leg lnf" data-x="74" data-y="16" data-k="f">${leg('f',0)}</g>
</g>`}

/* ---------- Santa, side view, holding the reins ---------- */
const santa=`<g class="santa">
 <path d="M420,470 C412,400 430,340 470,318 C520,292 590,310 612,360 C628,398 620,450 604,478Z" fill="url(#xCoat)"/>
 <path d="M436,452 C470,464 560,466 606,452 L604,478 L428,478Z" fill="#2b1810"/><rect x="510" y="452" width="26" height="22" rx="3" fill="url(#xGold)"/><rect x="516" y="458" width="14" height="10" rx="2" fill="#2b1810"/>
 <path d="M584,330 C604,350 616,384 612,420" stroke="#fffaf0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".95"/>
 <g class="arm"><path d="M560,350 C590,362 624,382 640,404 L626,422 C604,404 576,392 548,384Z" fill="url(#xCoat)"/><path d="M628,398 C636,394 646,398 648,408 C650,418 640,426 630,422 C622,420 620,404 628,398Z" fill="#fffaf0"/><ellipse cx="648" cy="418" rx="15" ry="13" fill="#2f1a10"/><path d="M638,414 C644,408 656,410 660,418" stroke="#4d2c18" stroke-width="3" fill="none"/></g>
 <path d="M516,300 C540,296 568,306 574,326 C584,352 572,384 548,392 C520,400 490,380 486,352 C484,330 494,304 516,300Z" fill="#f7f3ea"/>
 <path d="M500,350 C496,372 512,396 540,398 C560,400 578,386 578,364" fill="#efe9dc"/>
 <circle cx="540" cy="292" r="34" fill="url(#xSkin)"/>
 <ellipse cx="560" cy="304" rx="13" ry="10" fill="url(#xCheek)"/>
 <path d="M548,286 C552,280 560,280 564,286" stroke="#3a2015" stroke-width="3.4" fill="none" stroke-linecap="round"/>
 <path d="M544,276 C552,268 564,268 572,274" stroke="#fffaf0" stroke-width="6" fill="none" stroke-linecap="round"/>
 <ellipse cx="575" cy="298" rx="9" ry="8" fill="#f2a58a"/>
 <path d="M520,306 C536,322 560,320 586,308 C590,322 572,332 556,330 C548,338 532,338 524,330 C512,328 510,316 520,306Z" fill="#fffaf0"/>
 <path d="M506,296 C496,320 502,352 524,372 C544,388 568,384 582,364 C592,350 590,330 584,320 C570,336 540,338 520,326 C512,318 508,306 506,296Z" fill="#fffaf0"/>
 <path d="M526,352 C534,366 548,372 560,368 M540,340 C548,354 560,358 570,352" stroke="#e0d8c8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <path d="M504,266 C516,236 560,226 590,252 C596,258 598,266 594,272 C566,258 530,256 504,276Z" fill="url(#xCoat)"/>
 <path d="M508,268 C522,238 556,228 584,246 C560,206 520,196 488,214 C470,226 466,244 470,256 C480,262 494,266 508,268Z" fill="url(#xCoat)"/>
 <path d="M500,270 C530,258 568,258 598,272 C602,282 598,290 592,288 C566,276 530,276 502,286 C494,284 494,274 500,270Z" fill="#fffaf0"/>
 <circle cx="468" cy="252" r="17" fill="#fffaf0"/><circle cx="463" cy="246" r="6" fill="#fff" opacity=".8"/>
 <path d="M498,300 C490,302 486,312 492,318 C500,322 506,314 506,306Z" fill="url(#xSkin)"/>
</g>`;

/* ---------- the sleigh: a back layer (behind the treats) and a front panel (in front of them) ---------- */
const sleighBack=`<g class="sleigh-b">
 <path d="M70,462 C60,380 74,318 118,300 C150,288 170,312 160,336 C150,356 128,350 132,334" fill="none" stroke="url(#xGold)" stroke-width="7" stroke-linecap="round"/>
 <path d="M92,470 C84,404 96,350 126,334 L420,430 L430,480Z" fill="url(#xRedIn)"/>
 ${santa}
</g>`;
const scroll=(x,y,s,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})" fill="none" stroke="url(#xGold)" stroke-width="${f(4/s)}" stroke-linecap="round"><path d="M0,0 C10,-18 34,-18 38,0 C42,16 22,24 14,12 C8,4 16,-4 22,2"/><path d="M0,0 C-14,10 -34,10 -46,2"/></g>`;
const sleighFront=`<g class="sleigh-f">
 <path d="M58,470 C48,392 66,318 112,298 C150,282 176,306 168,334 C162,354 138,356 132,338 C130,328 140,322 146,330 C150,318 132,312 120,322 C100,340 98,388 104,430 L420,446 C470,450 520,448 600,446 C630,444 650,420 660,396 C668,376 690,366 704,378 C716,390 706,408 694,404 C686,402 688,392 696,394 C690,384 678,390 674,404 C664,450 640,506 600,546 C560,584 470,596 360,596 C240,596 140,590 100,566 C74,548 62,514 58,470Z" fill="url(#xRed)"/>
 <path d="M104,430 L420,446 C470,450 520,448 600,446 C630,444 650,420 660,396" fill="none" stroke="url(#xGold)" stroke-width="7" stroke-linecap="round"/>
 <path d="M86,546 C150,572 260,580 380,578 C480,576 560,566 604,534" fill="none" stroke="url(#xGold)" stroke-width="5" stroke-linecap="round" opacity=".9"/>
 <path d="M140,470 C200,480 330,486 440,484 C520,482 580,478 620,462" fill="none" stroke="#fff0b0" stroke-width="2" opacity=".35"/>
 ${scroll(170,515,1.25)}${scroll(330,522,1.1)}${scroll(500,515,1.15,1)}
 <g fill="url(#xGold)">${[0,1,2,3,4,5,6,7,8].map(k=>`<circle cx="${f(124+k*58)}" cy="${f(456+Math.sin(k*.5)*2+k*.6)}" r="4.5"/>`).join('')}</g>
 <path d="M360,500 l9,9 -9,9 -9,-9Z M360,486 v4 M360,528 v4 M346,509 h-4 M374,509 h4" fill="url(#xGold)" stroke="url(#xGold)" stroke-width="2"/>
 <g fill="none" stroke="url(#xGold)" stroke-linecap="round">
  <path d="M40,648 C200,656 520,656 700,640 C760,634 786,600 770,572 C758,552 730,556 732,576 C734,590 752,590 754,578" stroke-width="10"/>
  <path d="M150,592 L130,648 M300,598 L290,652 M460,594 L470,652 M600,560 L640,644" stroke-width="8"/>
  <path d="M160,620 C190,606 214,610 226,626 M390,628 C410,612 440,612 452,628" stroke-width="4"/>
 </g>
 <path d="M24,640 C18,640 16,652 26,654 L60,654" stroke="url(#xGold)" stroke-width="10" fill="none" stroke-linecap="round"/>

 <path d="M660,408 C676,402 690,410 696,422" fill="none" stroke="#e6a8a8" stroke-width="0"/>
</g>`;

/* ---------- presents and decorations ---------- */
function present(kind,w=100,h=84){const P={
 red:['#c4161f','#8f0c14','url(#xGold)','#f6d47a'],gold:['#e9b949','#b98317','#a3101b','#d9343c'],cream:['#f6eedc','#d8cbb0','#b3141f','#e0414a'],blue:['#326da7','#1f4c7c','#ffe08a','#fff3c2']}[kind];
 const pat=kind==='cream'?`<g fill="#326da7" opacity=".55">${[[.22,.45],[.75,.4],[.3,.82],[.78,.8]].map(([a,b])=>`<path transform="translate(${f(w*a)} ${f(h*b)})" d="M0,-7V7M-6,-3.5L6,3.5M-6,3.5L6,-3.5" stroke="#326da7" stroke-width="2"/>`).join('')}</g>`:kind==='red'?`<g fill="#f6d47a" opacity=".45">${[[.2,.5],[.8,.55],[.25,.85],[.75,.86]].map(([a,b])=>`<circle cx="${f(w*a)}" cy="${f(h*b)}" r="3"/>`).join('')}</g>`:'';
 return`<svg viewBox="-10 -40 ${w+20} ${h+44}" class="xm-gift" aria-hidden="true"><rect x="0" y="12" width="${w}" height="${h-12}" rx="4" fill="${P[0]}"/><rect x="0" y="12" width="${w}" height="${h-12}" rx="4" fill="url(#xShade)" opacity=".35"/>${pat}
 <rect x="-5" y="0" width="${w+10}" height="18" rx="4" fill="${P[1]}"/><rect x="${f(w/2-8)}" y="0" width="16" height="${h}" fill="${P[2]}"/><rect x="-5" y="4" width="${w+10}" height="6" fill="${P[2]}" opacity=".0"/>
 <path d="M${f(w/2)},2 C${f(w/2-30)},-34 ${f(w/2-46)},-6 ${f(w/2)},2 C${f(w/2+46)},-6 ${f(w/2+30)},-34 ${f(w/2)},2Z" fill="${P[2]}"/><path d="M${f(w/2)},2 C${f(w/2-12)},-18 ${f(w/2-28)},-10 ${f(w/2)},2 M${f(w/2)},2 C${f(w/2+12)},-18 ${f(w/2+28)},-10 ${f(w/2)},2" fill="${P[3]}" opacity=".55"/>
 <path d="M${f(w/2)},4 L${f(w/2-18)},30 M${f(w/2)},4 L${f(w/2+16)},32" stroke="${P[2]}" stroke-width="7" stroke-linecap="round"/><circle cx="${f(w/2)}" cy="3" r="7" fill="${P[2]}"/></svg>`}
function ornament(c){return`<svg viewBox="-30 -46 60 80" class="xm-orn" aria-hidden="true"><path d="M0,-46V-26" stroke="#e9d9a8" stroke-width="1.4"/><rect x="-7" y="-30" width="14" height="9" rx="2" fill="url(#xGold)"/><circle r="24" fill="${c}"/><circle r="24" fill="url(#xGloss)"/><path d="M-22,-4 C-8,4 8,4 22,-4" stroke="#f6d47a" stroke-width="3" fill="none" opacity=".8"/><ellipse cx="-9" cy="-10" rx="6" ry="9" fill="#fff" opacity=".45" transform="rotate(30)"/></svg>`}
function globe(i){const id='gl'+i;return`<svg viewBox="-80 -100 160 200" class="xm-globe" aria-hidden="true"><defs><clipPath id="${id}"><circle r="62" cy="-24"/></clipPath><radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#bfe1ff" stop-opacity=".35"/><stop offset=".7" stop-color="#6fa8dc" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></radialGradient></defs>
 <g clip-path="url(#${id})"><rect x="-70" y="-90" width="140" height="140" fill="#163a6b"/><circle cx="30" cy="-60" r="10" fill="#fff6cf" opacity=".85"/>
  <path d="M-70,22 C-30,4 20,6 70,20 L70,60 L-70,60Z" fill="#eef6ff"/>
  <path d="M-34,8 L-34,-14 L-20,-28 L-6,-14 L-6,8Z" fill="#c9752f"/><path d="M-38,-12 L-20,-32 L-2,-12" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><rect x="-25" y="-8" width="9" height="10" fill="#ffd66b"/><rect x="-25" y="-8" width="9" height="10" fill="#ffd66b" filter="url(#xGlow)" opacity=".7"/>
  <path d="M22,14 L36,-30 L50,14Z" fill="#245b45"/><path d="M26,0 L36,-30 L46,0" fill="none" stroke="#fff" stroke-width="3"/><circle cx="36" cy="-32" r="3" fill="#ffe08a"/>
  <path d="M6,16 L14,-6 L22,16Z" fill="#2c6a52"/>
  <g class="gsnow" fill="#fff">${[...Array(14)].map((_,k)=>`<circle cx="${f(-56+rnd()*112)}" cy="${f(-84+rnd()*96)}" r="${f(1+rnd()*1.6)}" style="--d:${f(2.4+rnd()*2.4)}s;--o:-${f(rnd()*4)}s"/>`).join('')}</g></g>
 <circle r="62" cy="-24" fill="url(#${id}g)" stroke="#d9ecff" stroke-opacity=".7" stroke-width="2"/><path d="M-40,-62 C-30,-76 -10,-84 8,-82" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
 <path d="M-52,34 C-50,30 50,30 52,34 L60,76 C60,84 -60,84 -60,76Z" fill="url(#xWood)"/><path d="M-56,46 H56" stroke="url(#xGold)" stroke-width="4"/><path d="M-58,70 H58" stroke="url(#xGold)" stroke-width="3"/></svg>`}
const extraDefs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
 <linearGradient id="xShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
 <radialGradient id="xGloss" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
 <linearGradient id="xWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4f22"/><stop offset="1" stop-color="#4a250c"/></linearGradient>
 <filter id="xGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
 ${defs.replace(/<\/?defs>/g,'')}
</defs></svg>`;

/* ---------- the world: sky, hills, a little village with a Greedy's shop, pines, lights ---------- */
function pine(x,y,h,snow=1,c='#163d3a'){const w=h*.46,t=[[0,.34],[.24,.5],[.46,.7],[.68,1]];let d='';
 t.forEach(([a,b],k)=>{const yy=y-h+h*a,ww=w*b,hh=h*.36;d+=`<path d="M${f(x)},${f(yy)} L${f(x+ww/2)},${f(yy+hh)} L${f(x-ww/2)},${f(yy+hh)}Z" fill="${c}"/>`;
  if(snow)d+=`<path d="M${f(x)},${f(yy+1)} L${f(x+ww*.3)},${f(yy+hh*.62)} C${f(x+ww*.18)},${f(yy+hh*.7)} ${f(x+ww*.06)},${f(yy+hh*.56)} ${f(x)},${f(yy+hh*.66)} C${f(x-ww*.08)},${f(yy+hh*.56)} ${f(x-ww*.2)},${f(yy+hh*.72)} ${f(x-ww*.3)},${f(yy+hh*.62)}Z" fill="#eaf3ff" opacity=".92"/>`});
 return d+`<rect x="${f(x-h*.03)}" y="${f(y-h*.02)}" width="${f(h*.06)}" height="${f(h*.08)}" fill="#2a1a10"/>`}
function house(x,y,w,h,c,roof='#eef5ff',warm=1){return`<g><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x-6},${y-h+2} L${x+w/2},${y-h-w*.42} L${x+w+6},${y-h+2}Z" fill="${roof}"/>
 ${warm?`<rect x="${x+w*.18}" y="${y-h*.66}" width="${w*.22}" height="${h*.28}" fill="#ffcf6a"/><rect x="${x+w*.6}" y="${y-h*.66}" width="${w*.22}" height="${h*.28}" fill="#ffcf6a"/><rect x="${x+w*.18}" y="${y-h*.66}" width="${w*.64}" height="${h*.28}" fill="#ffcf6a" filter="url(#xGlow)" opacity=".5"/>`:''}</g>`}
function sky(){let st='';for(let i=0;i<130;i++){const x=rnd()*1600,y=rnd()*560,r=rnd()<.08?1.9:.5+rnd()*1.1;st+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="--d:${f(2+rnd()*4)}s;--o:-${f(rnd()*5)}s"${r>1.5?' class="big"':''}/>`}
 const sparkle=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0,-14 C2,-3 3,-2 14,0 C3,2 2,3 0,14 C-2,3 -3,2 -14,0 C-3,-2 -2,-3 0,-14Z" fill="#fff6d6"/>`;
 return`<svg class="xm-sky" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="xMoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8df" stop-opacity=".9"/><stop offset=".25" stop-color="#ffe9a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
 <circle cx="1250" cy="220" r="260" fill="url(#xMoon)"/><circle cx="1250" cy="220" r="62" fill="#fff6dc"/><circle cx="1232" cy="206" r="12" fill="#efe2bf" opacity=".6"/><circle cx="1270" cy="240" r="8" fill="#efe2bf" opacity=".5"/><circle cx="1262" cy="196" r="5" fill="#efe2bf" opacity=".5"/>
 <g class="xm-stars" fill="#fff">${st}</g>${sparkle(260,180,1.2)}${sparkle(980,120,.9)}${sparkle(560,300,.7)}${sparkle(1480,420,.8)}</svg>`}
function far(){let p='';for(let i=0;i<46;i++){const x=i*36+rnd()*20,h=60+rnd()*70;p+=pine(x,720+rnd()*24,h,1,'#1f4a62')}
 let v='';const H=[[150,'#c96b3c'],[214,'#6e88a8'],[300,'#a8562d'],[880,'#b8763b'],[960,'#5d7fa3'],[1046,'#c0503b'],[1400,'#8b6a4a'],[1470,'#6b8db2']];
 H.forEach(([x,c],k)=>v+=house(x,744,46+k%3*8,38+k%2*10,c));
 /* a tiny Greedy's in the village */
 v+=`<g transform="translate(560 748)"><rect x="0" y="-62" width="96" height="62" fill="#326da7"/><path d="M-8,-58 L48,-96 L104,-58Z" fill="#eef5ff"/><rect x="10" y="-52" width="76" height="14" rx="2" fill="#ffe08a"/><text x="48" y="-41.5" font-size="10.5" font-weight="800" text-anchor="middle" fill="#143a63" font-family="Hanken Grotesk,sans-serif">GREEDY’S</text><rect x="12" y="-32" width="26" height="22" fill="#ffcf6a"/><rect x="58" y="-32" width="26" height="32" fill="#ffcf6a"/><rect x="12" y="-32" width="72" height="32" fill="#ffcf6a" filter="url(#xGlow)" opacity=".55"/><path d="M0,-38 h96" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/></g>`;
 return`<svg class="xm-far" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <path d="M0,640 L120,560 L230,610 L380,520 L520,600 L690,530 L860,610 L1010,540 L1180,600 L1330,520 L1480,590 L1600,560 L1600,900 L0,900Z" fill="#284d7c" opacity=".75"/>
 <path d="M380,520 L420,548 L400,550 L430,566 L350,548Z M1330,520 L1366,546 L1346,548 L1372,562 L1300,546Z M690,530 L724,552 L706,556 L730,570 L660,550Z" fill="#dbe9fb" opacity=".8"/>
 <path d="M0,700 C200,660 420,690 620,670 C860,646 1100,690 1300,664 C1440,646 1540,660 1600,654 L1600,900 L0,900Z" fill="#9db9dc"/>
 <path d="M0,736 C260,712 540,744 800,728 C1060,712 1340,740 1600,722 L1600,900 L0,900Z" fill="#d6e6f8"/>
 ${p}${v}
 <g class="xm-chim" fill="#fff" opacity=".25">${[180,920,1060,1430].map(x=>`<circle cx="${x}" cy="690" r="6"/>`).join('')}</g>
 </svg>`}
function near(){let t='';[[70,900,330],[210,912,250],[1390,906,300],[1520,900,360],[-20,904,240]].forEach(([x,y,h])=>t+=pine(x,y,h,1,'#12332f'));
 return`<svg class="xm-near" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <path d="M0,820 C220,786 420,812 640,800 C900,786 1140,818 1360,796 C1480,786 1560,794 1600,790 L1600,900 L0,900Z" fill="#eef5ff"/>
 <path d="M0,852 C300,834 700,856 1000,842 C1260,830 1460,846 1600,838 L1600,900 L0,900Z" fill="#ffffff"/>
 ${t}
 <path class="xm-wire" d="M60,600 C300,700 520,690 760,640 S1240,620 1520,560" fill="none" stroke="#2a2016" stroke-width="2.5"/>
 <g class="xm-bulbs">${[...Array(24)].map((_,k)=>{const tt=k/23,x=60+tt*1460,y=600+Math.sin(tt*Math.PI)*70-tt*40+Math.sin(tt*9)*6;return`<circle cx="${f(x)}" cy="${f(y+7)}" r="6" class="b" style="--o:-${f(k*.37%3)}s"/>`}).join('')}</g>
 </svg>`}

return{defs:extraDefs,deer,sleighBack,sleighFront,present,ornament,globe,sky,far,near,santa};
})();
