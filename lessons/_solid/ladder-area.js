/* [T125] 입체도형 단원 🌿 계단 문제 — 겉넓이 4차시의 유형 1
 *   area 1 각기둥 · area2 1 원기둥 · conearea 1 정사각뿔 · conearea2 1 원뿔
 * 틀은 js/02l-ladder.js(HG_LADDER): 목표 문제 → 직행 또는 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 전개도로 구하기.
 * 마지막 칸은 '거꾸로 구하기'가 아니에요(겉넓이의 거꾸로는 🌳 능력). 선생님 결정 2026-12-05:
 *   마지막 칸 = 풀이 순서만 외워서는 못 풀고 뜻을 알아야 푸는 문제 → 입체 그림 대신 **전개도**를 줘요.
 *   전개도에는 옆면 직사각형의 가로(= 밑면의 둘레)를 적지 않아요. 그 길이가 무엇과 같은지 스스로 찾아야 해요.
 * 목표 · 혼자 풀기는 예전 생성기와 같은 문제를 안내 없이. 문제 글 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요.
 * 내주는 것: window.HG_LES._solidAreaLadder = { area, area2, conearea, conearea2 }
 */
(()=>{
'use strict';
const {BL,BLs,HL,HLs,INK,svgB,tx}=window.HG_LES._solid;
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const NJ=g=>seed=>{const P=g(seed),H=/** @type {any} */(window).HG_LADDER;return H&&typeof H.njProb==='function'?H.njProb(P):P};
const num=(t,re)=>{const m=String(t).match(re);return m?m.slice(1).map(Number):[]};
const seek=(base,seed,ok)=>{for(let s=(seed>>>0)%99991+1,i=0;i<300;i++,s=(s*7+3)%99991+1){if(ok(base(s)))return s}return seed};
/* [T127] 계단에서는 '전개도로 펼쳐 보기' 버튼을 숨겨요(펼치면 '밑면의 둘레 = …'가 보여 예제의 답이 드러나요. 선생님 결정 2026-12-05) */
const noNet=f=>{if(!f||!f.net)return f;const o=Object.assign({},f);delete o.net;return o};
function plain(P,hint,calc){const s=P.steps[P.steps.length-1];
  const o={ptype:P.ptype,title:P.title,fig:noNet(P.fig),finalQ:P.finalQ,steps:[{q:P.finalQ,type:s.type,ans:s.ans,suffix:s.suffix,hint,ok:s.ok||''}]};
  if(calc)o.calc=calc;return o}
const pi=v=>`${v===1?'':v}π`;
const f1=v=>(+v).toFixed(1);
const ty=(lid,no)=>seed=>GEN[tyKey(lid,no)](seed);
const figOf=svg=>({svg:()=>`<div class="figbox">${svg}</div>`});
const face=(d,fill)=>`<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
const rect=(x,y,w,h,fill)=>face(`M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`,fill);

/* ── 전개도 그림. 옆면 띠의 가로는 적지 않아요 ── */
/* 각기둥: 옆면 띠(가로 = 밑면의 변들, 적지 않음) + 밑면 두 개.
 * 삼각기둥은 위 밑면을 첫 칸에, 아래 밑면을 둘째 칸에 붙여요(직각인 꼭짓점이 첫 칸과 둘째 칸 사이). 세 변의 길이는 밑면에만 적어요 */
function prismNetSVG(sides,h,tri){
  const W=sides.reduce((s,v)=>s+v,0),a=sides[0],b=sides[1],H=h+b+(tri?a:b),k=Math.min(200/W,230/H),x0=Math.max(48,(300-W*k)/2-6),yS=22+b*k,x1=x0+a*k,yB=yS+h*k;
  let g='',x=x0;
  sides.forEach(w=>{g+=rect(x,yS,w*k,h*k,HLs);x+=w*k});
  if(tri){
    g+=face(`M${f1(x0)} ${f1(yS)}L${f1(x1)} ${f1(yS)}L${f1(x1)} ${f1(yS-b*k)}Z`,BLs)+face(`M${f1(x1)} ${f1(yB)}L${f1(x1+b*k)} ${f1(yB)}L${f1(x1)} ${f1(yB+a*k)}Z`,BLs);
    g+=tx(f1(x1+24),f1(yS-b*k/2+5),`${b} cm`,BL,13)+tx(f1((x0+x1)/2-22),f1(yS-b*k/2-2),`${sides[2]} cm`,BL,13)+tx(f1(x1-24),f1(yB+a*k/2+5),`${a} cm`,BL,13);
  }else{
    g+=rect(x0,yS-b*k,a*k,b*k,BLs)+rect(x0,yB,a*k,b*k,BLs);
    g+=tx(f1(x0+a*k/2),f1(yS-b*k-7),`${a} cm`,BL,13)+tx(f1(x0-24),f1(yS-b*k/2+5),`${b} cm`,BL,13);
  }
  g+=tx(f1(x0+W*k+24),f1(yS+h*k/2+5),`${h} cm`,BL,13);
  return svgB(300,Math.ceil(yB+(tri?a:b)*k+16),g,tri?'삼각기둥의 전개도':'직육면체의 전개도');
}
/* 원기둥: 직사각형(가로 = 원의 둘레, 실제 비율) + 위아래 원 */
function cylNetSVG(r,h){
  const W=2*Math.PI*r,H=h+4*r,k=Math.min(220/W,170/H),rc=r*k,x0=(300-W*k)/2-8,yS=14+2*rc,cx=x0+W*k/2;
  const g=rect(x0,yS,W*k,h*k,HLs)+
    `<circle cx="${f1(cx)}" cy="${f1(yS-rc)}" r="${f1(rc)}" fill="${BLs}" stroke="${INK}" stroke-width="2"/><circle cx="${f1(cx)}" cy="${f1(yS+h*k+rc)}" r="${f1(rc)}" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`+
    `<line x1="${f1(cx)}" y1="${f1(yS-rc)}" x2="${f1(cx+rc)}" y2="${f1(yS-rc)}" stroke="${BL}" stroke-width="1.8"/><circle cx="${f1(cx)}" cy="${f1(yS-rc)}" r="2.6" fill="${INK}"/>`+
    tx(cx+rc+24,yS-rc+5,`${r} cm`,BL,13)+tx(x0+W*k+24,yS+h*k/2+5,`${h} cm`,BL,13);
  return svgB(300,Math.ceil(yS+h*k+2*rc+14),g,'원기둥의 전개도');
}
/* 정사각뿔: 가운데 정사각형 + 네 변에 삼각형. 삼각형의 높이만 점선으로 */
function pyrNetSVG(a,sh){
  const E=a+2*sh,k=Math.min(190/E,190/E),s=a*k,t=sh*k,x0=(300-s)/2,y0=14+t,cx=x0+s/2,cy=y0+s/2;
  const tri=(p,q,ap)=>face(`M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}L${f1(ap[0])} ${f1(ap[1])}Z`,HLs);
  const g=rect(x0,y0,s,s,BLs)+tri([x0,y0],[x0+s,y0],[cx,y0-t])+tri([x0,y0+s],[x0+s,y0+s],[cx,y0+s+t])+tri([x0,y0],[x0,y0+s],[x0-t,cy])+tri([x0+s,y0],[x0+s,y0+s],[x0+s+t,cy])+
    `<line x1="${f1(x0+s)}" y1="${f1(cy)}" x2="${f1(x0+s+t)}" y2="${f1(cy)}" stroke="${BL}" stroke-width="1.6" stroke-dasharray="5 4"/>`+
    tx(x0+s+t+24,cy+5,`${sh} cm`,BL,13)+tx(cx,s<44?cy+5:y0+s-8,`${a} cm`,BL,s<44?12:13);
  return svgB(300,Math.ceil(y0+s+t+14),g,'정사각뿔의 전개도');
}
/* 원뿔: 부채꼴(반지름 = 모선, 중심각은 실제 크기) + 호에 닿은 원. 호의 길이는 적지 않아요 */
function coneNetSVG(r,l){
  const th=360*r/l,hf=th/2*Math.PI/180,R=74,rc=Math.max(11,R*r/l),up=th>180?R*Math.sin(hf-Math.PI/2):0,cx=150,cy=32+up;
  const a0=Math.PI/2-hf,a1=Math.PI/2+hf,P=a=>[cx+R*Math.cos(a),cy+R*Math.sin(a)],p0=P(a0),p1=P(a1),ccy=cy+R+rc;
  const mx=(cx+p0[0])/2,my=(cy+p0[1])/2,nx=Math.sin(a0),ny=-Math.cos(a0);   /* 오른쪽 반지름의 바깥쪽 */
  const g=face(`M${f1(cx)} ${f1(cy)}L${f1(p0[0])} ${f1(p0[1])}A${R} ${R} 0 ${th>180?1:0} 1 ${f1(p1[0])} ${f1(p1[1])}Z`,HLs)+
    `<circle cx="${cx}" cy="${f1(ccy)}" r="${f1(rc)}" fill="${BLs}" stroke="${INK}" stroke-width="2"/><line x1="${cx}" y1="${f1(ccy)}" x2="${f1(cx+rc)}" y2="${f1(ccy)}" stroke="${BL}" stroke-width="1.8"/><circle cx="${cx}" cy="${f1(ccy)}" r="2.6" fill="${INK}"/>`+
    tx(f1(cx+rc+24),f1(ccy+5),`${r} cm`,BL,13)+tx(f1(mx+nx*26),f1(my+ny*16+5),`${l} cm`,BL,13);
  return svgB(300,Math.ceil(ccy+rc+14),g,'원뿔의 전개도');
}
const coneNet=coneNetSVG;

/* ───── 각기둥의 겉넓이 · 유형 1 (K2) ───── */
const g1=ty('area',1);
const isBox=P=>P.ptype==='area:box';
const prismOf=P=>{const N=P.fig.net,a=N.P[1][0],b=N.P[N.P.length-1][1],Pm=P.steps[1].ans,tri=P.ptype==='area:tri';return{a,b,h:N.h,tri,sides:tri?[a,b,Pm-a-b]:[a,b,a,b],Pm,S:P.steps[P.steps.length-1].ans}};
const a1Goal=seed=>plain(g1(seed),TRY_HINT);
function a1S2(seed){const P=g1(seed),S=P.steps;
  return plain(P,'먼저 밑넓이를 구해요. 옆넓이는 밑면의 둘레 × 높이예요.',{topic:'surf',explain:`밑넓이 <b>${S[0].ans}</b>, 밑면의 둘레 <b>${S[1].ans}</b>, 옆넓이 <b>${S[2].ans}</b>이라서 ${S[0].ans} × 2 + ${S[2].ans} = <b>${S[3].ans}</b> cm²예요.`})}
function a1Ex(seed){const P=g1(seek(g1,seed,isBox)),{a,b,h,Pm,S}=prismOf(P),B=a*b,Lt=Pm*h;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:noNet(P.fig),calc:{topic:'surf',explain:`${2*B} + ${Lt} = <b>${S}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','기둥의 겉넓이 = <b>밑넓이 × 2 + 옆넓이</b>'],['',`밑넓이 = ${a} × ${b} = <b>${B}</b> (cm²)`]],ask:['②','옆면을 펼치면 큰 직사각형 한 장이에요. 그 <b>가로</b>를 구하는 식은?'],right:`${a} + ${b} + ${a} + ${b}`,wrong:[`${a} × ${b}`,`${a} + ${b}`,`${a} + ${b} + ${h}`],
      hint:'옆면은 밑면의 테두리를 한 바퀴 감싸요.',ok:`가로 = 밑면의 둘레 = <b>${Pm}</b> (cm), 옆넓이 = ${Pm} × ${h} = <b>${Lt}</b> (cm²)`},
    {rows:[['③',`밑넓이 = <b>${B}</b>, 옆넓이 = <b>${Lt}</b>`]],ask:['④','겉넓이를 구하는 식은?'],right:`${B} × 2 + ${Lt}`,wrong:[`${B} + ${Lt}`,`${B} × ${Lt}`],
      hint:'기둥은 밑면이 위아래로 2개예요.'}],
    {ask:['⑤',`겉넓이 = ${2*B} + ${Lt} = □`],ans:S,suffix:'cm²',hint:`${2*B} + ${Lt}의 값을 구해요.`,ok:`${B} × 2 + ${Lt} = ${S} cm²`})}}
function a1Rev(seed){const P=g1(seed+29),{h,tri,sides,S}=prismOf(P),nm=tri?'삼각기둥':'직육면체',q=`${nm}의 겉넓이는 몇 cm²인가요?`;
  return{ptype:P.ptype,title:`다음 전개도로 만들어지는 <b>${nm}</b>의 겉넓이를 구하시오.`,fig:figOf(prismNetSVG(sides,h,tri)),finalQ:q,steps:[
    {q,type:'num',ans:S,suffix:'cm²',hint:'색칠한 옆면 띠의 가로는 적혀 있지 않아요. 밑면의 어느 길이와 같을까요?',ok:`옆면 띠의 가로 = 밑면의 둘레예요. 밑넓이 × 2 + 옆넓이 = ${S} cm²`}]}}

/* ───── 원기둥의 겉넓이 · 유형 1 (K3) ───── */
const g2=ty('area2',1);
const cylOf=P=>{const S=P.steps,rr=S[2].ans/2;return{rr,h:P.fig.net.h,S:S[S.length-1].ans}};
const c1Goal=seed=>plain(g2(seed),TRY_HINT);
function c1S2(seed){const P=g2(seed),{rr,h,S}=cylOf(P);
  return plain(P,'먼저 밑넓이를 구해요. 옆면 직사각형의 가로는 밑면의 둘레예요.',{topic:'pi',explain:`밑넓이 <b>${pi(rr*rr)}</b>, 옆넓이 ${pi(2*rr)} × ${h} = <b>${pi(2*rr*h)}</b>이라서 ${pi(2*rr*rr)} + ${pi(2*rr*h)} = <b>${pi(S)}</b> cm²예요.`})}
function c1Ex(seed){const P=g2(seed),{rr,h,S}=cylOf(P),B=rr*rr,Lt=2*rr*h;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:noNet(P.fig),calc:{topic:'pi',explain:`${2*B} + ${Lt} = ${S}, π를 붙여 <b>${pi(S)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','기둥의 겉넓이 = <b>밑넓이 × 2 + 옆넓이</b>'],['',`밑넓이 = ${rr} × ${rr} × π = <b>${pi(B)}</b> (cm²)`]],ask:['②','옆면을 펼친 직사각형의 <b>가로</b>를 구하는 식은?'],right:`${rr} × 2 × π`,wrong:[`${rr} × π`,`${rr} × ${rr} × π`,`${rr} × ${h}`],
      hint:'옆면은 밑면인 원을 한 바퀴 감싸요. 원의 둘레는 지름 × π예요.',ok:`가로 = 밑면의 둘레 = <b>${pi(2*rr)}</b> (cm), 옆넓이 = ${pi(2*rr)} × ${h} = <b>${pi(Lt)}</b> (cm²)`},
    {rows:[['③',`밑넓이 = <b>${pi(B)}</b>, 옆넓이 = <b>${pi(Lt)}</b>`]],ask:['④','겉넓이를 구하는 식은?'],right:`${pi(B)} × 2 + ${pi(Lt)}`,wrong:[`${pi(B)} + ${pi(Lt)}`,`${pi(B)} × ${Lt}`],
      hint:'기둥은 밑면이 위아래로 2개예요.'}],
    {ask:['⑤',`겉넓이 = ${pi(2*B)} + ${pi(Lt)} = □ (π를 붙여요)`],type:'pi',ans:S,suffix:'cm²',hint:`${2*B} + ${Lt}에 π를 붙여요.`,ok:`${pi(B)} × 2 + ${pi(Lt)} = ${pi(S)} cm²`})}}
function c1Rev(seed){const P=g2(seed+31),{rr,h,S}=cylOf(P),q='원기둥의 겉넓이는 몇 cm²인가요?';
  return{ptype:P.ptype,title:'다음 전개도로 만들어지는 <b>원기둥</b>의 겉넓이를 구하시오.',fig:figOf(cylNetSVG(rr,h)),finalQ:q,steps:[
    {q,type:'pi',ans:S,suffix:'cm²',hint:'직사각형의 가로는 적혀 있지 않아요. 원의 어느 길이와 같을까요?',ok:`직사각형의 가로 = 원의 둘레 ${pi(2*rr)}예요. ${pi(rr*rr)} × 2 + ${pi(2*rr)} × ${h} = ${pi(S)} cm²`}]}}

/* ───── 정사각뿔의 겉넓이 · 유형 1 (K4) ───── */
const pyrOf=P=>num(P.title,/한 변 (\d+) cm[\s\S]*?높이가 (\d+) cm/);
const p1Goal=seed=>plain(GEN.conePyrArea(seed),TRY_HINT);
function p1S2(seed){const P=GEN.conePyrArea(seed),[a,sh]=pyrOf(P),B=a*a,tri=a*sh/2;
  return plain(P,'먼저 밑넓이를 구해요. 옆면은 삼각형 4개예요.',{topic:'area',explain:`밑넓이 <b>${B}</b>, 삼각형 1개 ${a} × ${sh} ÷ 2 = <b>${tri}</b>, 4개면 ${tri*4}이라서 ${B} + ${tri*4} = <b>${B+tri*4}</b> cm²예요.`})}
function p1Ex(seed){const P=GEN.conePyrArea(seed),[a,sh]=pyrOf(P),B=a*a,tri=a*sh/2,side=tri*4,S=B+side;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:noNet(P.fig),calc:{topic:'area',explain:`${B} + ${side} = <b>${S}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','뿔의 겉넓이 = <b>밑넓이 + 옆넓이</b>'],['',`밑넓이 = ${a} × ${a} = <b>${B}</b> (cm²)`]],ask:['②','옆면 삼각형 <b>1개</b>의 넓이를 구하는 식은?'],right:`${a} × ${sh} ÷ 2`,wrong:[`${a} × ${sh}`,`${a} × ${a} ÷ 2`,`${a} + ${sh}`,`${a} × ${sh} × 2`],
      hint:'삼각형의 넓이는 밑변 × 높이 ÷ 2예요.',ok:`삼각형 1개 = <b>${tri}</b> (cm²)`},
    {rows:[['③',`밑넓이 = <b>${B}</b>, 삼각형 1개 = <b>${tri}</b>`]],ask:['④','겉넓이를 구하는 식은?'],right:`${B} + ${tri} × 4`,wrong:[`${B} × 2 + ${tri} × 4`,`${B} + ${tri}`],
      hint:'옆면 삼각형은 4개, 밑면은 1개예요.'}],
    {ask:['⑤',`겉넓이 = ${B} + ${side} = □`],ans:S,suffix:'cm²',hint:`${B} + ${side}의 값을 구해요.`,ok:`${B} + ${tri} × 4 = ${S} cm²`})}}
function p1Rev(seed){const P=GEN.conePyrArea(seed+37),[a,sh]=pyrOf(P),S=a*a+a*sh*2,q='정사각뿔의 겉넓이는 몇 cm²인가요?';
  return{ptype:P.ptype,title:'다음 전개도로 만들어지는 <b>정사각뿔</b>의 겉넓이를 구하시오.',fig:figOf(pyrNetSVG(a,sh)),finalQ:q,steps:[
    {q,type:'num',ans:S,suffix:'cm²',hint:'전개도에서 사각형은 몇 개, 삼각형은 몇 개인지 먼저 세어 보세요.',ok:`사각형 1개 ${a*a}, 삼각형 4개 ${a*sh*2}이라서 ${S} cm²`}]}}

/* ───── 원뿔의 겉넓이 · 유형 1 (K5) ───── */
const coneOf=P=>num(P.title,/반지름이 (\d+) cm이고 모선의 길이가 (\d+) cm/);
const n1Goal=seed=>plain(GEN.coneSideArea(seed),TRY_HINT);
function n1S2(seed){const P=GEN.coneSideArea(seed),[rr,l]=coneOf(P),B=rr*rr,lat=rr*l;
  return plain(P,'먼저 밑넓이를 구해요. 옆면은 반지름이 모선인 부채꼴이에요.',{topic:'pi',explain:`밑넓이 <b>${pi(B)}</b>, 옆넓이 ${pi(rr)} × ${l} = <b>${pi(lat)}</b>이라서 ${pi(B)} + ${pi(lat)} = <b>${pi(B+lat)}</b> cm²예요.`})}
function n1Ex(seed){const P=GEN.coneSideArea(seed),[rr,l]=coneOf(P),B=rr*rr,lat=rr*l,S=B+lat;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:noNet(P.fig),calc:{topic:'pi',explain:`${B} + ${lat} = ${S}, π를 붙여 <b>${pi(S)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','뿔의 겉넓이 = <b>밑넓이 + 옆넓이</b>'],['',`밑넓이 = ${rr} × ${rr} × π = <b>${pi(B)}</b> (cm²)`],['',`옆면은 부채꼴이에요. 호의 길이 = 밑면의 둘레 = <b>${pi(2*rr)}</b>`]],ask:['②','부채꼴의 넓이 = <b>호의 반 × 반지름</b>이에요. 옆넓이를 구하는 식은?'],right:`${pi(rr)} × ${l}`,wrong:[`${pi(2*rr)} × ${l}`,`${pi(rr)} × ${rr}`],
      hint:'부채꼴의 반지름은 원뿔의 모선이에요. 호는 반만 써요.',ok:`옆넓이 = <b>${pi(lat)}</b> (cm²)`},
    {rows:[['③',`밑넓이 = <b>${pi(B)}</b>, 옆넓이 = <b>${pi(lat)}</b>`]],ask:['④','겉넓이를 구하는 식은?'],right:`${pi(B)} + ${pi(lat)}`,wrong:[`${pi(B)} × 2 + ${pi(lat)}`,`${pi(B)} × ${lat}`],
      hint:'뿔은 밑면이 1개뿐이에요.'}],
    {ask:['⑤',`겉넓이 = ${pi(B)} + ${pi(lat)} = □ (π를 붙여요)`],type:'pi',ans:S,suffix:'cm²',hint:`${B} + ${lat}에 π를 붙여요.`,ok:`${pi(B)} + ${pi(lat)} = ${pi(S)} cm²`})}}
function n1Rev(seed){const P=GEN.coneSideArea(seed+41),[rr,l]=coneOf(P),S=rr*rr+rr*l,q='원뿔의 겉넓이는 몇 cm²인가요?';
  return{ptype:P.ptype,title:'다음 전개도로 만들어지는 <b>원뿔</b>의 겉넓이를 구하시오.',fig:figOf(coneNet(rr,l)),finalQ:q,steps:[
    {q,type:'pi',ans:S,suffix:'cm²',hint:'부채꼴의 호의 길이는 적혀 있지 않아요. 원의 어느 길이와 같을까요?',ok:`부채꼴의 호 = 원의 둘레 ${pi(2*rr)}, 옆넓이 = ${pi(rr)} × ${l} = ${pi(rr*l)}예요. ${pi(rr*rr)} + ${pi(rr*l)} = ${pi(S)} cm²`}]}}

const NET={revName:'전개도로 구하기',revShort:'전개도'};
const mk=(goal,ex,s2,rev)=>({1:Object.assign({goal:NJ(goal),mix:false,ex:NJ(ex),s2:[NJ(s2)],rev:NJ(rev)},NET)});
window.HG_LES=window.HG_LES||{};
window.HG_LES._solidAreaLadder={area:mk(a1Goal,a1Ex,a1S2,a1Rev),area2:mk(c1Goal,c1Ex,c1S2,c1Rev),conearea:mk(p1Goal,p1Ex,p1S2,p1Rev),conearea2:mk(n1Goal,n1Ex,n1S2,n1Rev),
  nets:{prismNetSVG,cylNetSVG,pyrNetSVG,coneNetSVG}};
})();
