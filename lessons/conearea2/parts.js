/* [T78] 차시 conearea2 — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.conearea2 */
(()=>{
'use strict';
const {BL,BLs,HL,HLs,INK,RD,r1,svgB,tx}=window.HG_LES._solid;

function coneNetSVG(r,l,opt={}){
  const cx=135,cy=30,thDeg=Math.min(240,Math.max(58,360*(r/l))),th=thDeg*Math.PI/180;
  const R=78,a0=Math.PI/2-th/2,a1=Math.PI/2+th/2;
  const x0=cx+R*Math.cos(a0),y0=cy+R*Math.sin(a0),x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1);
  const rc=Math.max(16,Math.min(26,R*(r/l)*1.15)),ccy=cy+R+rc;
  const large=thDeg>180?1:0;
  let g=`<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R} ${R} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${HLs}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`+
    `<circle cx="${cx}" cy="${ccy.toFixed(1)}" r="${rc.toFixed(1)}" fill="${BLs}" stroke="${INK}" stroke-width="2.1"/>`+
    `<line x1="${cx}" y1="${ccy.toFixed(1)}" x2="${(cx+rc).toFixed(1)}" y2="${ccy.toFixed(1)}" stroke="${BL}" stroke-width="1.8"/>`+
    `<circle cx="${cx}" cy="${ccy.toFixed(1)}" r="2.6" fill="${INK}"/>`+
    tx(cx+rc+16,ccy+4,`${r} cm`,BL,13)+tx((cx+x0)/2+26,(cy+y0)/2-2,`${l} cm`,HL,14);
  if(opt.askAng){
    const ar=22,ax0=cx+ar*Math.cos(a0),ay0=cy+ar*Math.sin(a0),ax1=cx+ar*Math.cos(a1),ay1=cy+ar*Math.sin(a1);
    g+=`<path d="M ${ax0.toFixed(1)} ${ay0.toFixed(1)} A ${ar} ${ar} 0 ${large} 1 ${ax1.toFixed(1)} ${ay1.toFixed(1)}" fill="none" stroke="${HL}" stroke-width="2.2"/>`+
      tx(cx,cy+ar+15,'?°',HL,15);
  }
  return svgB(270,Math.ceil(ccy+rc+14),g,'원뿔 전개도');
}

/* [T67] conearea2 장면 ① 옆면에 물감 바른 원뿔을 꼭짓점 둘레로 한 바퀴 굴리기 → 찍힌 부채꼴의 호 = 밑면의 둘레 */
function playConeRoll(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=20,L=6*k,RB=2*k,RS=RB/3,Ox=104,Oy=214,FULL=120,P=[Ox,Oy];
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#f7f9fc"/>
    <g class="opl-sec"></g><g class="opl-cn"></g>
    <circle cx="${Ox}" cy="${Oy}" r="4" fill="${INK}"/>${tx(Ox,Oy+22,'꼭짓점 (제자리)',INK,11.5,true)}`,'원뿔을 굴려 옆면 자국 보기'));
  const gs=F.svg.querySelector('.opl-sec'),gc=F.svg.querySelector('.opl-cn');
  let phi=0,b=0,moved=false;
  const pt=(r,a)=>[r1(Ox+r*Math.cos(a*Math.PI/180)),r1(Oy-r*Math.sin(a*Math.PI/180))];
  const draw=()=>{const full=phi>=FULL-0.01,psi=phi*3*Math.PI/180,cx=L-RS;
    const E=pt(L,phi),A=pt(L,0);
    let sec=phi>0.5?`<path d="M${Ox} ${Oy} L${A[0]} ${A[1]} A ${L} ${L} 0 0 0 ${E[0]} ${E[1]} Z" fill="${HLs}" stroke="${HL}" stroke-width="2"/>`:'';
    if(phi>0.5)sec+=`<path d="M${A[0]} ${A[1]} A ${L} ${L} 0 0 0 ${E[0]} ${E[1]}" fill="none" stroke="${HL}" stroke-width="5" stroke-linecap="round"/>`;
    if(b>=2&&full){const m=pt(L*0.55,FULL/2+18);sec+=tx(...pt(L*0.5,6),'모선 6 cm',BL,12,true)+tx(m[0],m[1],'부채꼴',HL,13,true)}
    if(b>=3&&full){const t=pt(L+40,22);sec+=tx(t[0],t[1],'호 = 4π cm',HL,13,true)}
    if(b>=4&&full){const c=pt(L+RB,FULL/2);sec+=`<circle cx="${c[0]}" cy="${c[1]}" r="${RB}" fill="${BLs}" stroke="${BL}" stroke-width="2"/>`+tx(c[0],c[1]+4,'밑면',BL,12,true)}
    gs.innerHTML=sec;
    const big=b===1&&!ctl.isDone('roll');
    gc.innerHTML=(b>=4&&full)?'':`<g transform="rotate(${r1(-phi)} ${Ox} ${Oy})">
      <path d="M${Ox} ${Oy} L${r1(Ox+cx)} ${Oy-RB} L${r1(Ox+cx)} ${Oy+RB} Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="${r1(Ox+cx)}" cy="${Oy}" rx="${r1(RS)}" ry="${RB}" fill="#dfe8f6" stroke="${INK}" stroke-width="2"/>
      <line x1="${Ox}" y1="${Oy}" x2="${Ox+L}" y2="${Oy}" stroke="${HL}" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="${r1(Ox+cx+RS*Math.cos(psi))}" cy="${r1(Oy+RB*Math.sin(psi))}" r="${big?9:6}" fill="${RD}"/></g>`;
    const cm=L*phi*Math.PI/180/k;
    F.read.innerHTML=b===0?'위에서 내려다본 모습: 원뿔이 옆으로 누워 있어요 (밑면 반지름 2 cm, 모선 6 cm)':
      full?`바닥에 찍힌 호의 길이 약 <b class="opl-big">12.6 cm</b> = 밑면의 둘레(지름 4 cm × π)`+(b>=3?' = <b>4π cm</b>':''):`바닥에 찍힌 호의 길이 약 <b class="opl-big">${cm.toFixed(1)} cm</b>`};
  const live=()=>b===1;
  O.plPointer(F.svg,live,p=>{let a=O.angOf(P,p);if(a>240)a=0;a=Math.min(FULL,a);if(FULL-a<7)a=FULL;if(Math.abs(a-phi)>0.2){phi=a;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('roll')){if(phi>=FULL-0.01){ctl.log('roll',true);ctl.done('roll');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','빨간 점이 다시 바닥에 닿았어요! 딱 <b>한 바퀴</b>예요. 찍힌 자국은 어떤 모양인가요?')}
      else{ctl.log('roll',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 빨간 점이 아직 바닥에 닿지 않았어요. 꼭짓점은 그대로 두고 한 바퀴를 다 돌 때까지 더 굴려 봐요.')}}});
  return{beat(nb){b=nb;if(b===0)phi=0;if(b>=2&&ctl.isDone('roll'))phi=FULL;
    O.plTouch(F.svg,live()&&!ctl.isDone('roll'));O.plSetGoal(F,b===1&&!ctl.isDone('roll')?'🎯 원뿔을 끌어서 빨간 점이 다시 바닥에 닿을 때까지 <b>한 바퀴</b> 굴려 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.conearea2={coneNetSVG,playConeRoll};
})();
