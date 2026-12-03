/* [T78] 차시 area2 — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.area2 */
(()=>{
'use strict';
const {BL,BLs,GY,HL,HLs,INK,RD,r1,svgB,tx}=window.HG_LES._solid;

function twoCansSVG(d1,h1,d2,h2){
  const g=`<path d="M 48 40 L 48 138 A 28 8 0 0 0 104 138 L 104 40 Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="76" cy="40" rx="28" ry="8" fill="#f4f7fd" stroke="${INK}" stroke-width="2"/>`+
    tx(76,160,`A: 지름 ${d1}, h=${h1}`,BL,13,true)+
    `<path d="M 142 94 L 142 138 A 48 11 0 0 0 238 138 L 238 94 Z" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="190" cy="94" rx="48" ry="11" fill="#fff7ea" stroke="${INK}" stroke-width="2"/>`+
    tx(190,160,`B: 지름 ${d2}, h=${h2}`,HL,13,true);
  return svgB(270,174,g,'두 원기둥 캔 비교');
}

/* [T66] area2 장면 ② 옆면에 물감 바른 원기둥을 한 바퀴 굴리기 → 찍힌 직사각형의 가로 = 밑면의 둘레 */
function playRoll(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=12,R=3*k,HT=5*k,x0=44,gy=118,cy=gy-R,FULL=2*Math.PI*R,ry0=150;
  const F=O.plFrame(slot,svgB(320,236,`<rect width="320" height="236" fill="#fff" fill-opacity="0"/>
    <line x1="${x0-R-4}" y1="${gy}" x2="${r1(x0+FULL+R)}" y2="${gy}" stroke="${INK}" stroke-width="1.6"/>
    <line x1="${x0}" y1="${gy+4}" x2="${x0}" y2="${ry0+HT+6}" stroke="${GY}" stroke-width="1" stroke-dasharray="3 4"/>
    <line x1="${r1(x0+FULL)}" y1="${gy+4}" x2="${r1(x0+FULL)}" y2="${ry0+HT+6}" stroke="${GY}" stroke-width="1" stroke-dasharray="3 4" class="opl-endl" style="display:none"/>
    <g class="opl-trk"></g><g class="opl-rl"></g>
    ${tx(26,ry0+HT/2+4,'5 cm',BL,12,true)}`,'원기둥을 굴려 옆면 자국 보기'));
  const gt=F.svg.querySelector('.opl-trk'),gr=F.svg.querySelector('.opl-rl'),endl=F.svg.querySelector('.opl-endl');
  let d=0,b=0,moved=false;
  const draw=()=>{const cx=x0+d,th=d/R,mx=cx-R*Math.sin(th),my=cy+R*Math.cos(th),full=d>=FULL-0.5;
    gt.innerHTML=(d>0?`<line x1="${x0}" y1="${gy}" x2="${r1(cx)}" y2="${gy}" stroke="${HL}" stroke-width="5" stroke-linecap="round"/><rect x="${x0}" y="${ry0}" width="${r1(d)}" height="${HT}" fill="${HLs}" stroke="${HL}" stroke-width="2"/>`:'')+
      (b>=2&&full?tx(r1(x0+FULL/2),ry0+HT/2+5,'밑면의 둘레 = 6π cm',HL,13,true):'');
    gr.innerHTML=`<circle cx="${r1(cx)}" cy="${cy}" r="${R}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/><line x1="${r1(cx)}" y1="${cy}" x2="${r1(mx)}" y2="${r1(my)}" stroke="${INK}" stroke-width="1.6"/><circle cx="${r1(cx)}" cy="${cy}" r="3" fill="${INK}"/><circle cx="${r1(mx)}" cy="${r1(my)}" r="${b===1&&!ctl.isDone('roll')?9:6}" fill="${RD}"/>`+(d<4?tx(r1(cx),cy-R-8,'반지름 3 cm',INK,11,true):'');
    endl.style.display=full?'':'none';
    const cm=d/k;
    F.read.innerHTML=b===0?'위: 옆에서 본 원기둥(밑면 원) · 아래: 바닥에 찍히는 자국':
      full?`한 바퀴 굴린 거리 약 <b class="opl-big">18.8 cm</b> = 지름 6 cm의 약 <b class="opl-big">3.14배</b>`+(b>=2?' = <b>6π cm</b>':''):`굴린 거리 약 <b class="opl-big">${(Math.round(cm*10)/10).toFixed(1)} cm</b>`};
  const live=()=>b>=1;
  const done=()=>{if(b===1&&!ctl.isDone('roll')&&d>=FULL-0.5){ctl.log('roll',true);ctl.done('roll');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','빨간 점이 다시 바닥에 닿았어요! 딱 <b>한 바퀴</b>예요. 찍힌 자국은 어떤 모양인가요?')}};
  O.plPointer(F.svg,live,p=>{let nd=Math.max(0,Math.min(FULL,p.x-x0));if(FULL-nd<10)nd=FULL;if(Math.abs(nd-d)>0.2){d=nd;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('roll')){if(d>=FULL-0.5)done();else{ctl.log('roll',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 빨간 점이 아직 바닥에 닿지 않았어요. 한 바퀴를 다 돌 때까지 더 굴려 봐요.')}}});
  return{beat(nb){b=nb;if(b===0)d=0;if(b>=2&&ctl.isDone('roll'))d=FULL;
    O.plTouch(F.svg,live());O.plSetGoal(F,b===1&&!ctl.isDone('roll')?'🎯 원기둥을 끌어서 빨간 점이 다시 바닥에 닿을 때까지 <b>한 바퀴</b> 굴려 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.area2={playRoll,twoCansSVG};
})();
