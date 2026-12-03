/* [T78] 차시 area — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.area */
(()=>{
'use strict';
const {BL,BLs,GY,HL,HLs,INK,RD,r1,svgB,tx}=window.HG_LES._solid;

function lPrismSVG(W,D,wCut,dCut,h,opt={}){
  const g=`<polygon points="44,146 168,146 168,100 116,100 116,52 44,52" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
    `<polygon points="116,52 146,30 74,30 44,52" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="116,52 146,30 146,78 116,100" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="116,100 146,78 198,78 168,100" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="168,100 198,78 198,124 168,146" fill="#f7cf9c" stroke="${INK}" stroke-width="2"/>`+
    (opt.hlPerim?`<polyline points="116,52 116,100 168,100" fill="none" stroke="${HL}" stroke-width="3.6"/>`:'')+
    (opt.noLabels?'':tx(106,166,`${W}×${D} (잘린 ${wCut}×${dCut}) · 높이 ${h}`,INK,13,true));
  return svgB(250,180,g,'잘라 낸 L자 기둥');
}

function cubeGridSVG(n){
  const x0=76,y0=58,s=88,dx=34,dy=-22;let g='';
  g+=`<polygon points="${x0},${y0} ${x0+s},${y0} ${x0+s},${y0+s} ${x0},${y0+s}" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`;
  g+=`<polygon points="${x0},${y0} ${x0+dx},${y0+dy} ${x0+s+dx},${y0+dy} ${x0+s},${y0}" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`;
  g+=`<polygon points="${x0+s},${y0} ${x0+s+dx},${y0+dy} ${x0+s+dx},${y0+s+dy} ${x0+s},${y0+s}" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`;
  for(let i=1;i<n;i++){const t=i/n;
    g+=`<line x1="${x0+s*t}" y1="${y0}" x2="${x0+s*t}" y2="${y0+s}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0}" y1="${y0+s*t}" x2="${x0+s}" y2="${y0+s*t}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+s*t}" y1="${y0}" x2="${x0+s*t+dx}" y2="${y0+dy}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+dx*t}" y1="${y0+dy*t}" x2="${x0+s+dx*t}" y2="${y0+dy*t}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+s+dx*t}" y1="${y0+dy*t}" x2="${x0+s+dx*t}" y2="${y0+s+dy*t}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+s}" y1="${y0+s*t}" x2="${x0+s+dx}" y2="${y0+s*t+dy}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  g+=tx(x0+s/2,y0+s+22,`한 모서리 ${n}개`,INK,14,true);
  return svgB(250,180,g,'연결큐브 정육면체');
}

/* [T71] area 장면 ② 옆면에 물감 바른 삼각기둥을 한 바퀴 굴리기 → 찍힌 옆면 3개 = 가로가 밑면 둘레인 직사각형 */
function playPrismRoll(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=17,x0=22,fy=104,sy=124,HT=5,V=[[0,0],[4,0],[0,3]],E=[4,5,3],S=[0,4,9],TOT=12;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/>
    <line x1="${x0-6}" y1="${fy}" x2="314" y2="${fy}" stroke="${INK}" stroke-width="1.6"/><g class="opl-st"></g><g class="opl-tr"></g>`,'삼각기둥을 굴려 옆면 자국 보기'));
  const gs=F.svg.querySelector('.opl-st'),gt=F.svg.querySelector('.opl-tr');
  let d=0,b=0,moved=false;
  const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],rot=(p,a,c)=>{const x=p[0]-c[0],y=p[1]-c[1],C=Math.cos(a),Sn=Math.sin(a);return[c[0]+x*C-y*Sn,c[1]+x*Sn+y*C]};
  const pose=(j,sx)=>{const a=V[j%3],e=sub(V[(j+1)%3],a),ang=Math.atan2(e[1],e[0]);return V.map(p=>{const q=rot(p,-ang,a);return[q[0]-a[0]+sx,q[1]-a[1]]})};
  const ext=j=>{const e1=sub(V[(j+1)%3],V[j%3]),e2=sub(V[(j+2)%3],V[(j+1)%3]);return Math.atan2(e1[0]*e2[1]-e1[1]*e2[0],e1[0]*e2[0]+e1[1]*e2[1])};
  const SX=x=>r1(x0+x*k),SY=y=>r1(fy-y*k);
  const draw=()=>{const full=d>=TOT-0.01;let j=d>=TOT?2:(d>=S[2]?2:d>=S[1]?1:0),f=Math.min(1,(d-S[j])/E[j]);
    const P=pose(j,S[j]).map(p=>rot(p,-ext(j)*f,[S[j]+E[j],0]));
    let st='';const W=['4 cm','5 cm','3 cm'];
    for(let i=0;i<3;i++)if(d>=S[i]-0.001&&(i>0||true)){const w=E[i];st+=`<rect x="${SX(S[i])}" y="${sy}" width="${r1(w*k)}" height="${HT*k}" fill="${i===0?'#f9d4cf':HLs}" stroke="${i===0?RD:HL}" stroke-width="2"/>`+tx(r1(x0+(S[i]+w/2)*k),sy+HT*k/2+5,W[i],i===0?RD:HL,12,true)}
    if(full)st+=`<rect x="${SX(12)}" y="${sy}" width="${4*k}" height="${HT*k}" fill="none" stroke="${RD}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    if(b>=2&&full)st+=`<line x1="${SX(0)}" y1="${sy+HT*k+12}" x2="${SX(12)}" y2="${sy+HT*k+12}" stroke="${INK}" stroke-width="1.3"/>`+tx(SX(6),sy+HT*k+28,'밑면의 둘레 4 + 5 + 3 = 12 cm',INK,12.5,true)+tx(x0-10,sy+HT*k/2+4,'5',BL,12,true);
    gs.innerHTML=st;
    const big=b===1&&!ctl.isDone('roll'),pts=P.map(p=>SX(p[0])+','+SY(p[1])).join(' ');
    gt.innerHTML=`<polygon points="${pts}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/><line x1="${SX(P[0][0])}" y1="${SY(P[0][1])}" x2="${SX(P[1][0])}" y2="${SY(P[1][1])}" stroke="${RD}" stroke-width="${big?6:4}" stroke-linecap="round"/>`;
    F.read.innerHTML=b===0?'위: 옆에서 본 삼각기둥(밑면 = 세 변 3, 4, 5 cm 직각삼각형) · 아래: 바닥에 찍히는 옆면':
      full?`찍힌 옆면 3개를 이으면 가로 <b class="opl-big">12 cm</b>, 세로 <b class="opl-big">5 cm</b>인 직사각형`+(b>=3?`<br>옆넓이 12 × 5 = 60 cm² · 겉넓이 = 6 × 2 + 60 = <b>72 cm²</b>`:''):`굴린 거리 <b class="opl-big">${d.toFixed(1)} cm</b>`};
  const live=()=>b===1&&!ctl.isDone('roll');
  O.plPointer(F.svg,live,p=>{let nd=Math.max(0,Math.min(TOT,(p.x-x0)/k-2));if(TOT-nd<0.5)nd=TOT;if(Math.abs(nd-d)>0.02){d=nd;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('roll')){if(d>=TOT-0.01){ctl.log('roll',true);ctl.done('roll');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','빨간 옆면이 다시 바닥에 닿았어요! 딱 <b>한 바퀴</b>예요. 찍힌 옆면들을 보세요.')}
      else{ctl.log('roll',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 빨간 옆면이 아직 다시 닿지 않았어요. 더 오른쪽으로 굴려 봐요.')}}});
  return{beat(nb){b=nb;if(b===0)d=0;if(b>=2&&ctl.isDone('roll'))d=TOT;
    O.plTouch(F.svg,live());O.plSetGoal(F,live()?'🎯 삼각기둥을 오른쪽으로 끌어 <b>빨간 옆면</b>이 다시 바닥에 닿을 때까지 굴려 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T71] area 장면 ③ L자 밑면: 잘라 낸 모서리 크기를 바꿔도 둘레는 그대로 */
function playLNotch(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=28,W=6,H=5,X=74,Y=50;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/><g class="opl-ln"></g>`,'L자 밑면의 둘레 보기'));
  const g=F.svg.querySelector('.opl-ln');let a=2,c=2,b=0,moved=false;const seen=new Set();
  const draw=()=>{const xs=X+(W-a)*k,yc=Y+c*k,R=X+W*k,B=Y+H*k;
    let h=`<polygon points="${X},${Y} ${xs},${Y} ${xs},${yc} ${R},${yc} ${R},${B} ${X},${B}" fill="${BLs}" stroke="${INK}" stroke-width="2.4"/>`;
    h+=`<polyline points="${xs},${Y} ${xs},${yc} ${R},${yc}" fill="none" stroke="${HL}" stroke-width="4" stroke-linecap="round"/>`;
    if(b>=2){h+=`<polyline points="${xs},${Y} ${R},${Y} ${R},${yc}" fill="none" stroke="${GY}" stroke-width="2" stroke-dasharray="5 4"/>`+
      `<line x1="${xs+4}" y1="${(Y+yc)/2}" x2="${R-6}" y2="${(Y+yc)/2}" stroke="${HL}" stroke-width="1.6" marker-end="url(#oplArr)"/><line x1="${(xs+R)/2}" y1="${yc-4}" x2="${(xs+R)/2}" y2="${Y+6}" stroke="${HL}" stroke-width="1.6" marker-end="url(#oplArr)"/>`}
    h+=`<defs><marker id="oplArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${HL}"/></marker></defs>`;
    h+=tx((X+R)/2,B+20,'6 cm',INK,12,true)+tx(X-18,(Y+B)/2+4,'5 cm',INK,12,true)+`<circle cx="${xs}" cy="${yc}" r="${b===1&&!ctl.isDone('free')?10:7}" fill="${HL}"/>`;
    g.innerHTML=h;
    F.read.innerHTML=b===0?'잘라 낸 부분: 가로 2 cm, 세로 2 cm':`잘라 낸 부분 ${a} × ${c} · 밑넓이 <b class="opl-big">${W*H-a*c} cm²</b> · 밑면의 둘레 <b class="opl-big">22 cm</b>`+(b>=3?' → 옆넓이 = 22 × (높이)':'')};
  const live=()=>b===1;
  O.plPointer(F.svg,live,p=>{const na=Math.max(1,Math.min(W-1,Math.round((X+W*k-p.x)/k))),nc=Math.max(1,Math.min(H-1,Math.round((p.y-Y)/k)));if(na!==a||nc!==c){a=na;c=nc;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('free')){seen.add(a+'x'+c);if(seen.size>=3){ctl.log('free',true);ctl.done('free');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','세 가지로 잘라 봤어요. 넓이는 바뀌었는데 둘레는 어땠나요?')}}});
  return{beat(nb){b=nb;if(b===0){a=2;c=2}
    O.plTouch(F.svg,live());O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 주황 점을 끌어 잘라 낸 크기를 <b>세 가지</b>로 바꿔 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.area={cubeGridSVG,lPrismSVG,playLNotch,playPrismRoll};
})();
