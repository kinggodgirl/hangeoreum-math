/* [T78] 차시 inv — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_graph/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.inv */
(()=>{
'use strict';
const {BL,GY,HL,HLs,INK,PL_MSG,RD,SF,f1,gB,plFrameT,plSetGoal,plSlide,plTable,plTouch,playTableSlide}=window.HG_LES._graph;

const candies=x=>{let s='';for(let k=0;k<12;k++)s+=`<text x="${f1(28+k*24)}" y="50" text-anchor="middle" font-size="19" opacity="${k<x?1:0.35}">🍬</text>`;
  return s+`<text x="${f1(16+x*12)}" y="76" text-anchor="middle" font-size="11.5" font-family="${SF}" font-weight="700" fill="${HL}">형 x개</text><text x="${f1(16+x*24+(12-x)*12)}" y="76" text-anchor="middle" font-size="11.5" font-family="${SF}" font-weight="700" fill="${GY}">동생 y개</text>`};
function playCandy(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>12-x,lab:['형 x (개)','동생 y (개)'],taskBeat:1,ruleBeat:2,need:3,key:'candy',
  icon:candies,goal:'🎯 사탕 12개를 형과 동생이 나눠요. 형의 몫을 바꿔 보세요',
  okMsg:'형이 2배가 될 때 동생은 ½배가 되었나요? 1개와 2개를 비교해 봐요.',
  eq:x=>`x + y = ${x} + ${12-x} = <b class="opl-big">12</b>`,
  rule:{cols:[1,2],html:'x가 1 → 2 (2배)인데 y는 11 → 10, <b class="opl-warn">½배가 아니에요</b>. 늘 같은 건 곱이 아니라 <b>합</b>이에요'}})}

/* 넓이 12인 직사각형: 가로 x를 끌면 세로 y = 12 ÷ x. 꼭짓점 자리에 점이 남아요 */
const RC={W:300,H:206,ox:34,oy:186,u:13,xs:[1,2,3,4,6,12]};
function playRect(slot,ctl){
  const {W,H,ox,oy,u,xs}=RC;
  let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/>`;
  for(let k=1;k<=12;k++)s+=`<line x1="${ox+k*u}" y1="${oy}" x2="${ox+k*u}" y2="${oy-12*u}" stroke="#eef1f6" stroke-width="0.8"/><line x1="${ox}" y1="${oy-k*u}" x2="${ox+12*u}" y2="${oy-k*u}" stroke="#eef1f6" stroke-width="0.8"/>`;
  s+=`<line x1="${ox}" y1="${oy}" x2="${ox+12*u+10}" y2="${oy}" stroke="${INK}" stroke-width="1.6"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy-12*u-10}" stroke="${INK}" stroke-width="1.6"/>`+
    `<text x="${ox+12*u+8}" y="${oy+16}" text-anchor="end" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">가로 x</text><text x="${ox+4}" y="${oy-12*u-12}" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">세로 y</text>`;
  s+=`<g class="opl-rc"></g><g class="opl-trail"></g><g class="opl-pt"><circle r="8" fill="${RD}"/></g>`;
  const F=plFrameT(slot,gB(W,H,s,'직사각형의 가로를 끌어 보세요'));
  const rc=F.svg.querySelector('.opl-rc'),tr=F.svg.querySelector('.opl-trail'),pt=F.svg.querySelector('.opl-pt');
  let b=0,x=3;const seen=new Set();const f=v=>12/v;
  const live=()=>b===1;
  const show=()=>{const y=f(x);let r=`<rect x="${ox}" y="${oy-y*u}" width="${x*u}" height="${y*u}" fill="${HLs}" stroke="${HL}" stroke-width="2.4"/>`;
    for(let i=1;i<x;i++)r+=`<line x1="${ox+i*u}" y1="${oy}" x2="${ox+i*u}" y2="${oy-y*u}" stroke="${HL}" stroke-width="0.7" opacity=".55"/>`;
    for(let j=1;j<y;j++)r+=`<line x1="${ox}" y1="${oy-j*u}" x2="${ox+x*u}" y2="${oy-j*u}" stroke="${HL}" stroke-width="0.7" opacity=".55"/>`;
    rc.innerHTML=r;pt.setAttribute('transform',`translate(${ox+x*u},${oy-y*u})`);
    if(b>=1)seen.add(x);
    tr.innerHTML=b>=1?[...seen].map(v=>`<circle cx="${ox+v*u}" cy="${f1(oy-f(v)*u)}" r="3.5" fill="${BL}"/>`).join(''):'';
    const rule=b===2;
    F.tbl.innerHTML=plTable(xs,f,b>=1?seen:new Set([3]),rule?null:x,rule?[1,2,3]:null,['가로 x','세로 y']);
    F.read.innerHTML=b===2?'x가 1 → 2 → 3 (<b>2배, 3배</b>)이면 y는 12 → 6 → 4 (<b>½배, ⅓배</b>)':b>=3?`x × y = ${x} × ${f(x)} = <b class="opl-big">12</b> (넓이)`:`가로 ${x} · 세로 <b class="opl-big">${f(x)}</b> · 넓이 12`;
    if(b===1&&!ctl.isDone('rect')){if(seen.size>=4){ctl.log('rect',true);ctl.done('rect');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','가로가 늘면 세로는 줄었지요? 가로가 2배가 될 때 세로는 어떻게 되었나요?')}else F.msg.innerHTML=`<div class="opl-list">가 본 가로: ${seen.size} / 4가지</div>`}};
  plSlide(F.svg,live,px=>{const v=(px-ox)/u;let best=xs[0];xs.forEach(c=>{if(Math.abs(c-v)<Math.abs(best-v))best=c});return best},nx=>{x=nx;show()});
  return{beat(nb){b=nb;plTouch(F.svg,live());if(b===0){x=3;seen.clear()}if(b===2)x=2;
    plSetGoal(F,b===1&&!ctl.isDone('rect')?'🎯 빨간 꼭짓점을 좌우로 끌어 <b>가로를 바꿔</b> 보세요':'');
    if(b!==1)F.msg.innerHTML='';show();}};
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.inv={playCandy,playRect};
})();
