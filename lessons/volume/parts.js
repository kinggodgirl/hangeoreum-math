/* [T78] 차시 volume — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.volume */
(()=>{
'use strict';
const {BL,BLs,GY,HL,HLs,INK,RD,oplBar,oplBtn,r1,sectorPrismMesh,svgB,tx}=window.HG_LES._solid;

function figSectorPrism3D(r,thDeg,h,opt={}){
  const sc=1.6/Math.max(r,h),rr=r*sc,hh=h*sc;
  const m=sectorPrismMesh(rr,thDeg,hh);
  return{mesh:m,hl:opt.hl,yaw:-0.42,pitch:0.44,pad:0.34,
    after:opt.noDims?undefined:(ctx,vw)=>{
      const N=m.V.length/2;
      edgeLabel(ctx,vw,m.V[N],m.V[N+1],`${r} cm`,{chip:vw.o.chip,off:12});
      edgeLabel(ctx,vw,m.V[N-1],m.V[2*N-1],`${h} cm`,{chip:vw.o.chip,off:14});
      const C=vw.proj(m.V[N]),M=vw.proj(m.V[N+Math.floor((N-1)/2)]);
      lab(ctx,`${thDeg}°`,(C[0]*0.62+M[0]*0.38),(C[1]*0.62+M[1]*0.38),{color:HL,chip:vw.o.chip,size:14});
    }};
}

function hollowCylTexSVG(R,rr,h){
  const cx=135,top=40,bot=144,rx=64,ri=30;
  const g=`<path d="M ${cx-rx} ${top} L ${cx-rx} ${bot} A ${rx} 15 0 0 0 ${cx+rx} ${bot} L ${cx+rx} ${top} Z" fill="#eef3fb" stroke="${INK}" stroke-width="2.2"/>`+
    `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="15" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="${cx}" cy="${top}" rx="${ri}" ry="7.5" fill="#fff" stroke="${RD}" stroke-width="1.9"/>`+
    `<path d="M ${cx-ri} ${top} L ${cx-ri} ${bot-7} M ${cx+ri} ${top} L ${cx+ri} ${bot-7}" stroke="${RD}" stroke-width="1.3" stroke-dasharray="4 4"/>`+
    `<path d="M ${cx-rx} ${bot} A ${rx} 15 0 0 1 ${cx+rx} ${bot}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4 4"/>`+
    tx(cx+rx+24,(top+bot)/2+4,`${h} cm`,INK,14)+tx(cx,172,`바깥 r=${R} cm · 안쪽 r=${rr} cm`,BL,13,true);
  return svgB(270,184,g,'구멍 뚫린 원기둥');
}

function rectTwoAxesSVG(a,b){
  const g=`<rect x="86" y="42" width="96" height="86" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
    `<line x1="86" y1="26" x2="86" y2="146" stroke="${RD}" stroke-width="1.9" stroke-dasharray="5 4"/>`+
    `<line x1="68" y1="128" x2="206" y2="128" stroke="${HL}" stroke-width="1.9" stroke-dasharray="5 4"/>`+
    tx(134,34,`가로 ${a} cm`,HL,14)+tx(134,148,`세로 축`,RD,13,true)+tx(206,88,`세로 ${b} cm`,INK,14);
  return svgB(260,168,g,'두 방향 회전 직사각형');
}

/* volume 장면 ② 바닥이 ㄱ자 모양(한 층 7개)인 기둥을 한 층씩 쌓기 → 🎯 부피 맞추기 → (밑넓이) × (높이) */
function playStack(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const CELLS=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2]],N=CELLS.length,S=22,cx=Math.cos(Math.PI/6)*S,sy=S/2,ox=160,oy=196;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/><g class="opl-cubes"></g>`,'쌓기나무로 기둥 쌓기'));
  const g=F.svg.querySelector('.opl-cubes'),bar=oplBar(slot);
  const P=(i,j,k)=>[ox+(i-j)*cx,oy+(i+j)*sy-k*S];
  const pts=a=>a.map(p=>`${r1(p[0])},${r1(p[1])}`).join(' ');
  let h=1,b=0,goal=4,seen=new Set([1]);const POOL=[3,4,5];
  const cube=(i,j,k,top)=>{const A=P(i,j,k+1),B=P(i+1,j,k+1),C=P(i+1,j+1,k+1),D=P(i,j+1,k+1),Bd=P(i+1,j,k),Cd=P(i+1,j+1,k),Dd=P(i,j+1,k);
    const col=top?HLs:BLs,st=top?HL:BL;
    return`<polygon points="${pts([A,B,C,D])}" fill="${top?'#fff3e0':'#eef3fb'}" stroke="${st}" stroke-width="1.2"/><polygon points="${pts([D,C,Cd,Dd])}" fill="${col}" stroke="${st}" stroke-width="1.2"/><polygon points="${pts([B,C,Cd,Bd])}" fill="${top?'#f6c98d':'#c3d3ef'}" stroke="${st}" stroke-width="1.2"/>`};
  const draw=()=>{let s='';const order=CELLS.slice().sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]));
    for(let k=0;k<h;k++)order.forEach(([i,j])=>{s+=cube(i,j,k,k===h-1&&b>=1)});
    g.innerHTML=s;
    bar.innerHTML=b>=1?oplBtn('up','▲ 한 층 쌓기')+oplBtn('dn','▼ 한 층 빼기'):'';
    F.read.innerHTML=b===0?'바닥 한 층에 쌓기나무 <b class="opl-big">7개</b> (1개 = 1 cm³)':`한 층 <b class="opl-big">7개</b> × <b class="opl-big">${h}층</b> = <b class="opl-big">${7*h}개</b> → 부피 <b class="opl-big">${7*h} cm³</b>`+(b>=3?`<br>밑넓이 7 cm² × 높이 ${h} cm = ${7*h} cm³`:'');
    if(b===1&&!ctl.isDone('free')){seen.add(h);if(seen.size>=3){ctl.log('free',true);ctl.done('free');F.msg.innerHTML=O.PL_MSG('ok','한 층 쌓을 때마다 <b>7개씩</b> 늘었지요? 층수만 알면 바로 셀 수 있어요.')}}};
  const goalTxt=()=>`🎯 부피가 <b>${goal*7} cm³</b>가 되게 쌓아 보세요`;
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t||b<1)return;e.stopPropagation();
    h=Math.max(1,Math.min(6,h+(t.dataset.k==='up'?1:-1)));draw();
    if(b===2&&!ctl.isDone('vol')){if(h===goal){ctl.log('vol',true);ctl.done('vol');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`맞아요! ${goal*7} ÷ 7 = ${goal}, 7개씩 <b>${goal}층</b>이에요.`)}
      else if(h>goal){ctl.log('vol',false,'over');F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 ${7*h} cm³라 너무 많아요. 한 층에 7개씩이니 몇 층이면 될까요?`)}
      else F.msg.innerHTML=''}});
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  return{beat(nb){b=nb;if(b===0)h=1;if(b===2&&!ctl.isDone('vol')){h=1;goal=POOL[Math.floor(Math.random()*POOL.length)]}
    O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 ▲ ▼ 버튼으로 층을 쌓았다 뺐다 해 보세요':b===2&&!ctl.isDone('vol')?goalTxt():'');
    if(b===0||b===3)F.msg.innerHTML='';draw()}};
}

/* [T73] volume 장면 ③ 원판(밑넓이 9π, 두께 1 cm)을 쌓아 원기둥 만들기 → 🎯 부피 → 구멍 뚫기(도넛 밑넓이 × 높이) */
function playDisc(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const cx=160,by=206,RX=66,RY=18,IX=22,IY=6,LH=24;
  const F=O.plFrame(slot,svgB(320,240,`<rect width="320" height="240" fill="#fff" fill-opacity="0"/><g class="opl-dk"></g>`,'원판을 쌓아 원기둥 만들기'));
  const g=F.svg.querySelector('.opl-dk'),bar=oplBar(slot);
  let h=1,b=0,goal=4,hole=false;const seen=new Set([1]),POOL=[3,4,5];
  const draw=()=>{let s='';const top=by-h*LH;
    s+=`<path d="M${cx-RX} ${top} L${cx-RX} ${by} A ${RX} ${RY} 0 0 0 ${cx+RX} ${by} L${cx+RX} ${top}" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`;
    for(let i=1;i<h;i++)s+=`<path d="M${cx-RX} ${by-i*LH} A ${RX} ${RY} 0 0 0 ${cx+RX} ${by-i*LH}" fill="none" stroke="${BL}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    s+=`<ellipse cx="${cx}" cy="${top}" rx="${RX}" ry="${RY}" fill="${b>=1&&b<3?'#fff3e0':'#dfe8f6'}" stroke="${b>=1&&b<3?HL:INK}" stroke-width="2"/>`;
    if(hole)s+=`<ellipse cx="${cx}" cy="${top}" rx="${IX}" ry="${IY}" fill="#fff" stroke="${INK}" stroke-width="1.8"/><path d="M${cx-IX} ${top} L${cx-IX} ${r1(top+Math.min(h*LH,40))}" stroke="${GY}" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M${cx+IX} ${top} L${cx+IX} ${r1(top+Math.min(h*LH,40))}" stroke="${GY}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    s+=`<line x1="${cx}" y1="${top}" x2="${cx+RX}" y2="${top}" stroke="${INK}" stroke-width="1.2"/>`+tx(cx+RX/2,top-6,'3 cm',INK,11,true)+tx(cx+RX+26,r1((top+by)/2+4),h+' cm',BL,12,true);
    g.innerHTML=s;
    bar.innerHTML=(b>=1?oplBtn('up','▲ 한 장 더')+oplBtn('dn','▼ 한 장 빼기'):'')+(b>=4?oplBtn('hole',hole?'구멍 메우기':'🕳 구멍 뚫기',hole):'');
    const base=hole?8:9;
    F.read.innerHTML=b===0?'원판 1장: 밑넓이 3 × 3 × π = <b class="opl-big">9π cm²</b>, 두께 1 cm → 부피 9π cm³':
      hole?`밑넓이 (9π − π) = <b class="opl-big">8π</b> × 높이 ${h} = <b class="opl-big">${8*h}π cm³</b>`:`원판 <b class="opl-big">${h}장</b> → 부피 9π × ${h} = <b class="opl-big">${9*h}π cm³</b>`+(b>=3?' = (밑넓이) × (높이)':'');
    void base};
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();const kk=t.dataset.k;
    if(kk==='hole'){hole=!hole;draw();if(hole&&b===4&&!ctl.isDone('hole')){ctl.log('hole',true);ctl.done('hole');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','구멍만큼 밑넓이가 줄었어요. <b>도넛 밑넓이 × 높이</b>!')}return}
    h=Math.max(1,Math.min(6,h+(kk==='up'?1:-1)));draw();
    if(b===1&&!ctl.isDone('free')){seen.add(h);if(seen.size>=3){ctl.log('free',true);ctl.done('free');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','한 장 쌓을 때마다 <b>9π씩</b> 늘었지요?')}}
    if(b===2&&!ctl.isDone('vol')){if(h===goal){ctl.log('vol',true);ctl.done('vol');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`맞아요! ${goal*9}π ÷ 9π = ${goal}, 높이 <b>${goal} cm</b>예요.`)}
      else if(h>goal){ctl.log('vol',false,'over');F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 ${9*h}π라 너무 많아요. 한 장에 9π씩이니 몇 장이면 될까요?`)}else F.msg.innerHTML=''}});
  return{beat(nb){b=nb;if(b===0){h=1;hole=false}if(b===2&&!ctl.isDone('vol')){h=1;goal=POOL[Math.floor(Math.random()*POOL.length)]}if(b===3)hole=false;
    O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 ▲ ▼ 버튼으로 원판을 쌓았다 뺐다 해 보세요':b===2&&!ctl.isDone('vol')?`🎯 부피가 <b>${goal*9}π cm³</b>가 되게 쌓아 보세요`:b===4&&!ctl.isDone('hole')?'🎯 🕳 버튼으로 가운데에 반지름 1 cm 구멍을 뚫어 보세요':'');
    if(b===0||b===3)F.msg.innerHTML='';draw()}};
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.volume={figSectorPrism3D,hollowCylTexSVG,playDisc,playStack,rectTwoAxesSVG};
})();
