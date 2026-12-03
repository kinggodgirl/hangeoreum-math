/* [T78] 차시 cone — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.cone */
(()=>{
'use strict';
const {BL,BLs,GY,HL,HLs,INK,RD,SF,oplBar,oplBtn,r1,svgB,tx}=window.HG_LES._solid;

function twoGlassesSVG(dCone,dCyl,h){
  const r1=dCone>=10?42:28,r2=dCyl>=8?34:22;
  const g=`<path d="M ${72-r1} 44 L 72 138 L ${72+r1} 44 Z" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="72" cy="44" rx="${r1}" ry="9" fill="#fff7ea" stroke="${INK}" stroke-width="2"/>`+
    tx(72,158,`원뿔 지름 ${dCone}`,HL,13,true)+
    `<path d="M ${188-r2} 44 L ${188-r2} 138 A ${r2} 8 0 0 0 ${188+r2} 138 L ${188+r2} 44 Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="188" cy="44" rx="${r2}" ry="8" fill="#f4f7fd" stroke="${INK}" stroke-width="2"/>`+
    tx(188,158,`원기둥 지름 ${dCyl}`,BL,13,true)+tx(130,94,`높이 ${h}`,INK,13,true);
  return svgB(260,174,g,'원뿔 잔과 원기둥 잔');
}

/* cone 장면 ① 밑면·높이가 같은 원뿔 컵으로 원기둥 그릇에 물 붓기: 먼저 짐작 → 부어 보기 → ⅓ */
function playPour(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const L=46,R=126,T=56,Bt=206,H=Bt-T,ry=11,cl=190,cr=270;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/>
    <g class="opl-wat"></g>
    <path d="M${L} ${T} L${L} ${Bt}" stroke="${INK}" stroke-width="2.2"/><path d="M${R} ${T} L${R} ${Bt}" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="${(L+R)/2}" cy="${T}" rx="${(R-L)/2}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M${L} ${Bt} A ${(R-L)/2} ${ry} 0 0 0 ${R} ${Bt}" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <g class="opl-cone"></g>
    ${tx((L+R)/2,236,'원기둥 그릇',INK,13,true)}${tx((cl+cr)/2,236,'원뿔 컵',INK,13,true)}
<line x1="${L}" y1="${T-24}" x2="${cr}" y2="${T-24}" stroke="${GY}" stroke-width="0"/>${tx(158,T-26,'밑면도 높이도 같아요',GY,12,true)}`,'원뿔 컵으로 원기둥 그릇에 물 붓기'));
  const gw=F.svg.querySelector('.opl-wat'),gc=F.svg.querySelector('.opl-cone'),bar=oplBar(slot);
  let lv=0,b=0,guess=0,busy=false,coneFull=1;
  const drawW=fr=>{const y=Bt-H*fr;gw.innerHTML=fr<=0?'':`<path d="M${L} ${y} L${L} ${Bt} A ${(R-L)/2} ${ry} 0 0 0 ${R} ${Bt} L${R} ${y} Z" fill="#9cc3f0" opacity=".85"/><ellipse cx="${(L+R)/2}" cy="${y}" rx="${(R-L)/2}" ry="${ry}" fill="#c6dcf6" stroke="#6d9fd8" stroke-width="1.2"/>`+[1,2].map(k=>`<line x1="${L}" y1="${r1(Bt-H*k/3)}" x2="${L+10}" y2="${r1(Bt-H*k/3)}" stroke="${GY}" stroke-width="1.4"/>`).join('')};
  const drawC=f=>{const m=(cl+cr)/2,hw=(cr-cl)/2,yt=Bt-H*f,xw=hw*(yt-T)/H;
    gc.innerHTML=(f>0?`<path d="M${cl} ${Bt} L${r1(m-xw)} ${r1(yt)} L${r1(m+xw)} ${r1(yt)} L${cr} ${Bt} A ${hw} ${ry} 0 0 1 ${cl} ${Bt} Z" fill="#9cc3f0" opacity=".85"/>`:'')+
      `<path d="M${cl} ${Bt} L${m} ${T} L${cr} ${Bt}" fill="none" stroke="${INK}" stroke-width="2.2"/><ellipse cx="${m}" cy="${Bt}" rx="${hw}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2"/>`};
  const anim=(ms,fn,done)=>{if(ctl.reduce){fn(1);done();return}const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms);fn(k);if(k<1)requestAnimationFrame(st);else done()};requestAnimationFrame(st)};
  const paint=()=>{drawW(lv/3);drawC(coneFull);
    bar.innerHTML=b===1&&!ctl.isDone('guess')?'<span style="font:600 14px '+SF+'">몇 번?</span>'+[2,3,4,6].map(n=>oplBtn('g'+n,n+'번')).join(''):b>=2?oplBtn('pour','🥤 한 번 붓기',false)+(lv>0?oplBtn('reset','↺ 비우기'):''):'';
    F.read.innerHTML=b>=2?`부은 횟수 <b class="opl-big">${lv}번</b> · 그릇 ${lv>=3?'<b>가득!</b>':`${lv}/3만큼`}`:''};
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();const k=t.dataset.k;
    if(k[0]==='g'&&b===1){guess=+k.slice(1);ctl.log('guess',guess===3,guess===3?null:'g'+guess);ctl.done('guess');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`<b>${guess}번</b>이라고 짐작했어요. 이제 직접 부어서 확인해 봐요!`);paint();return}
    if(k==='reset'&&!busy){lv=0;coneFull=1;F.msg.innerHTML='';paint();return}
    if(k==='pour'&&!busy&&b>=2){if(lv>=3){F.msg.innerHTML=O.PL_MSG('bad','그릇이 벌써 가득 찼어요. ↺ 비우기를 누르면 다시 부을 수 있어요.');return}
      busy=true;const a=lv;
      anim(700,q=>{drawW((a+q)/3);drawC(1-q)},()=>{lv=a+1;anim(350,q=>drawC(q),()=>{coneFull=1;busy=false;paint();
        if(lv===3&&b===2&&!ctl.isDone('pour')){ctl.log('pour',true);ctl.done('pour');O.plSetGoal(F,'');
          F.msg.innerHTML=O.PL_MSG('ok',guess===3?'딱 <b>3번</b>에 가득 찼어요! 짐작이 맞았어요.':`딱 <b>3번</b>에 가득 찼어요! 짐작한 ${guess||'?'}번이 아니라 3번이에요.`)}})})}});
  return{beat(nb){b=nb;if(b<=1){lv=0;coneFull=1}
    O.plSetGoal(F,b===1&&!ctl.isDone('guess')?'🎯 원뿔 컵으로 몇 번 부으면 가득 찰까요? 먼저 짐작해서 골라요':b===2&&!ctl.isDone('pour')?'🎯 🥤 버튼으로 물을 부어 보세요':'');
    if(b===0)F.msg.innerHTML='';paint()}};
}

/* [T73] cone 장면 ② 부피에 쓰는 높이 고르기(모선 ✕) → 원뿔을 평행하게 잘라 뿔대 = 큰 원뿔 − 작은 원뿔 */
function playFrust(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=18,R=6,H=8,ax=130,ay=34,by=ay+H*k;
  const F=O.plFrame(slot,svgB(320,240,`<rect width="320" height="240" fill="#fff" fill-opacity="0"/><g class="opl-fc"></g>`,'원뿔 높이와 뿔대'));
  const g=F.svg.querySelector('.opl-fc');let b=0,hs=0,moved=false,picked='';
  const draw=()=>{let s='';const pick=b===1&&!ctl.isDone('h');
    const rs=R*hs/H,cy=ay+hs*k;
    if(hs>0&&b>=3){s+=`<path d="M${ax} ${ay} L${r1(ax-rs*k)} ${r1(cy)} L${r1(ax+rs*k)} ${r1(cy)} Z" fill="#f2f2f2" stroke="${GY}" stroke-width="1.6"/>`;
      s+=`<path d="M${r1(ax-rs*k)} ${r1(cy)} L${ax-R*k} ${by} A ${R*k} 20 0 0 0 ${ax+R*k} ${by} L${r1(ax+rs*k)} ${r1(cy)} Z" fill="${HLs}" stroke="${HL}" stroke-width="2"/><ellipse cx="${ax}" cy="${r1(cy)}" rx="${r1(rs*k)}" ry="${r1(20*rs/R)}" fill="#fde3c4" stroke="${HL}" stroke-width="1.8"/>`}
    else s+=`<path d="M${ax} ${ay} L${ax-R*k} ${by} A ${R*k} 20 0 0 0 ${ax+R*k} ${by} Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`;
    s+=`<ellipse cx="${ax}" cy="${by}" rx="${R*k}" ry="20" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="${hs>0&&b>=3?'':'0'}"/>`;
    const hOn=picked==='h'||b>=2,sOn=picked==='s';
    s+=`<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${by}" stroke="${hOn?HL:GY}" stroke-width="${pick?8:hOn?3:2}" stroke-dasharray="${hOn?'':'5 4'}" data-seg="h" style="${pick?'cursor:pointer':''}" stroke-opacity="${pick?0.55:1}"/>`;
    s+=`<line x1="${ax}" y1="${ay}" x2="${ax+R*k}" y2="${by}" stroke="${sOn?RD:INK}" stroke-width="${pick?8:2}" data-seg="s" style="${pick?'cursor:pointer':''}" stroke-opacity="${pick?0.35:1}"/>`;
    if(pick)s+=`<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${by}" stroke="${GY}" stroke-width="2" stroke-dasharray="5 4" pointer-events="none"/><line x1="${ax}" y1="${ay}" x2="${ax+R*k}" y2="${by}" stroke="${INK}" stroke-width="2" pointer-events="none"/>`;
    s+=`<line x1="${ax}" y1="${by}" x2="${ax+R*k}" y2="${by}" stroke="${INK}" stroke-width="1.3"/>`+tx(ax+R*k/2,by+16,'6 cm',INK,11.5,true)+tx(ax-14,r1((ay+by)/2+28),'8 cm',hOn?HL:GY,12,true)+tx(r1(ax+R*k*0.7+18),r1(ay+H*k*0.7),'10 cm',sOn?RD:INK,12,true);
    if(b>=3)s+=`<line x1="10" y1="${r1(cy)}" x2="300" y2="${r1(cy)}" stroke="${RD}" stroke-width="${b===3&&!ctl.isDone('cut')?3:2}"/><circle cx="292" cy="${r1(cy)}" r="${b===3&&!ctl.isDone('cut')?10:6}" fill="${RD}"/>`;
    g.innerHTML=s;
    const vs=rs*rs*hs/3;
    F.read.innerHTML=b<=1?'밑면의 반지름 6 cm · 선분 두 개: 8 cm, 10 cm':
      b===2?'큰 원뿔 부피 = 36π × <b class="opl-big">8</b> ÷ 3 = <b class="opl-big">96π cm³</b>':
      hs<=0?'큰 원뿔 96π cm³ · 빨간 칼을 끌어 잘라 보세요':`위 작은 원뿔: 높이 <b>${hs}</b> cm, 반지름 <b>${r1(rs)}</b> cm → <b class="opl-big">${r1(vs)}π</b> · 뿔대 = 96π − ${r1(vs)}π = <b class="opl-big">${r1(96-vs)}π cm³</b>`};
  F.svg.addEventListener('click',e=>{const sg=e.target.closest('[data-seg]');if(!sg||b!==1||ctl.isDone('h'))return;e.stopPropagation();picked=sg.dataset.seg;
    if(picked==='h'){ctl.log('h',true);ctl.done('h');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','맞아요! 꼭짓점에서 밑면에 <b>수직</b>으로 내린 8 cm가 높이예요.')}
    else{ctl.log('h',false,'slant');F.msg.innerHTML=O.PL_MSG('bad','💡 그건 비스듬한 <b>모선</b>이에요. 꼭짓점에서 밑면에 수직으로 내린 선을 찾아요.')}draw()});
  const live=()=>b===3&&!ctl.isDone('cut');
  O.plPointer(F.svg,live,p=>{const v=Math.max(1,Math.min(7,Math.round((p.y-ay)/k)));if(v!==hs){hs=v;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===3&&!ctl.isDone('cut')){if(hs===4){ctl.log('cut',true);ctl.done('cut');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','딱 높이 4 cm! 작은 원뿔은 반지름 3 cm, 높이 4 cm예요.')}
      else{ctl.log('cut',false,hs<4?'high':'low');F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 작은 원뿔의 높이는 ${hs} cm예요. 꼭짓점에서 4칸(4 cm) 내려온 곳을 찾아요.`)}}});
  return{beat(nb){b=nb;if(b<=2){hs=0}if(b===3&&!ctl.isDone('cut'))hs=2;if(b>=4)hs=4;if(b>=2&&!picked)picked='h';
    O.plTouch(F.svg,live());O.plSetGoal(F,b===1&&!ctl.isDone('h')?'🎯 부피에 쓰는 <b>높이</b>는 어느 선일까요? 선을 눌러 보세요':live()?'🎯 빨간 칼을 끌어 위의 작은 원뿔이 <b>높이 4 cm</b>가 되게 잘라 보세요':'');
    if(b===0){picked='';F.msg.innerHTML=''}draw()}};
}
function pick_(r,arr){return arr[r%arr.length]}

window.HG_LES=window.HG_LES||{};
window.HG_LES.cone={pick_,playFrust,playPour,twoGlassesSVG};
})();
