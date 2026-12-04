/* [T105] 원과 부채꼴 단원 🌿 계단 문제 — 부채꼴의 호의 길이와 넓이(sector 유형 1 ~ 4)
 * 틀은 js/02l-ladder.js(HG_LADDER): 목표 문제 → 직행 또는 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 거꾸로 구하기.
 * 예전 생성기(js/06c-unit-circle.js)의 숫자와 그림을 그대로 써요: 목표 · 혼자 풀기는 같은 문제를 안내 없이.
 * 거꾸로 구하기를 🌿 계단에 넣는 것은 선생님 결정(2026-12-04, 설계에서는 🌳 능력 S8이었어요).
 * 유형 5(반지름 · 호 → 중심각)는 그 자체가 거꾸로 꼴이라 계단이 없어요. 중심각과 호(cent)의 계단은 lessons/cent/parts.js.
 * 문제 글 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요.
 * 내주는 것: window.HG_LES._circleLadder = { sector }
 */
(()=>{
'use strict';
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const NJ=g=>seed=>{const P=g(seed),H=/** @type {any} */(window).HG_LADDER;return H&&typeof H.njProb==='function'?H.njProb(P):P};
const num=(t,re)=>{const m=String(t).match(re);return m?m.slice(1).map(Number):[]};
const seek=(base,seed,ok)=>{for(let s=(seed>>>0)%99991+1,i=0;i<400;i++,s=(s*7+3)%99991+1){if(ok(base(s)))return s}return seed};
const pi=v=>`${v===1?'':v}π`;
function plain(P,hint,calc){const s=P.steps[P.steps.length-1];
  const o={ptype:P.ptype,title:P.title,fig:P.fig,finalQ:P.finalQ,steps:[{q:P.finalQ,type:s.type,ans:s.ans,suffix:s.suffix,hint,ok:s.ok||''}]};
  if(calc)o.calc=calc;return o}
const lastOk=P=>{const s=P.steps[P.steps.length-1];return s.ok||`답은 ${s.type==='pi'?pi(s.ans):s.ans}`};

/* ───── 유형 1 · 원의 둘레와 넓이 (S2) ───── */
const s1Goal=seed=>plain(GEN.sectorCirc(seed),TRY_HINT);
const s1S2=seed=>{const P=GEN.sectorCirc(seed);return plain(P,'둘레는 지름 × π, 넓이는 반지름 × 반지름 × π예요. 무엇을 묻는지 먼저 봐요.',{topic:'pi',explain:`${lastOk(P)}이에요.`})};
const isCircR=P=>/^반지름의 길이가 \d+ cm인 원의 둘레/.test(P.title);
function s1Ex(seed){const P=GEN.sectorCirc(seek(GEN.sectorCirc,seed,isCircR)),[rr]=num(P.title,/반지름의 길이가 (\d+) cm/),d=rr*2;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'pi',explain:`지름은 ${rr} × 2 = ${d}, 둘레는 ${d} × π = <b>${pi(d)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','구하는 것은 원의 <b>둘레</b>']],ask:['②','둘레를 구하는 식은?'],right:'지름 × π',wrong:['반지름 × π','반지름 × 반지름 × π'],
      hint:'둘레는 지름의 π배예요. 반지름 × 반지름 × π는 넓이예요.'},
    {rows:[['③','둘레 = <b>지름 × π</b>'],['',`반지름은 ${rr} cm`]],ask:['④','지름을 구하는 식은?'],right:`${rr} × 2`,wrong:[`${rr} ÷ 2`,`${rr} × ${rr}`,`${rr} + 2`],
      hint:'지름은 반지름 두 개를 이은 길이예요.',ok:`지름 = <b>${d}</b>`}],
    {ask:['⑤',`둘레 = ${d} × π = □ (π를 붙여요)`],type:'pi',ans:d,suffix:'cm',hint:`${d}에 π를 붙여요.`,ok:`지름 ${d} × π = ${pi(d)} cm`})}}
function s1Rev(seed){const r=mulberry((seed>>>0)+419),area=seed%2===1,rr=area?ri(r,2,9):ri(r,2,12);
  return{ptype:'sector:circ',title:area?`넓이가 <b>${pi(rr*rr)} cm²</b>인 원의 <b>반지름</b>의 길이를 구하시오.`:`둘레의 길이가 <b>${pi(2*rr)} cm</b>인 원의 <b>반지름</b>의 길이를 구하시오.`,fig:null,finalQ:'원의 반지름의 길이는 몇 cm인가요?',steps:[
    {q:'원의 반지름의 길이는 몇 cm인가요?',type:'num',ans:rr,suffix:'cm',hint:`이번에는 ${area?'넓이가':'둘레가'} 주어졌고, 구하는 것은 반지름이에요.`,ok:area?`반지름 × 반지름 = ${rr*rr}, 반지름은 ${rr} cm`:`지름 × π = ${pi(2*rr)}, 지름은 ${2*rr} cm, 반지름은 ${rr} cm`}]}}

/* ───── 유형 2 · 호의 길이 (S3) / 유형 3 · 넓이 (S4) ───── */
const secOf=P=>num(P.title,/반지름의 길이가 (\d+) cm이고 중심각의 크기가 (\d+)°/);
const SEC_HINT=w=>`먼저 원 전체의 ${w}를 구하고, 이 부채꼴이 원의 몇 분의 몇인지 봐요.`;
const EASY=[90,180,60,120];   /* 빈칸 예제는 약분이 쉬운 중심각으로 */
function secEx(base,area){return seed=>{const P=base(seek(base,seed,Q=>EASY.includes(secOf(Q)[1]))),[rr,th]=secOf(P),S=P.steps,fo=S[S.length-2].ans,co=S[S.length-1].ans,full=area?rr*rr:2*rr,u=area?'cm²':'cm',w=area?'넓이':'둘레';
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'frac',explain:`${pi(full)} × ${fo} = <b>${pi(co)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`부채꼴은 원의 한 조각 → 먼저 <b>원 전체의 ${w}</b>`]],ask:['②',`원 전체의 ${w}를 구하는 식은?`],right:area?'반지름 × 반지름 × π':'지름 × π',wrong:area?['지름 × π','반지름 × π']:['반지름 × π','반지름 × 반지름 × π'],
      hint:area?'넓이는 반지름을 두 번 곱하고 π를 붙여요.':'둘레는 지름의 π배예요.',ok:area?`${rr} × ${rr} × π = <b>${pi(full)}</b>`:`지름 ${2*rr} × π = <b>${pi(full)}</b>`},
    {rows:[['③',`원 전체의 ${w} = <b>${pi(full)}</b>`],['',`중심각은 ${th}°, 한 바퀴는 360°`]],ask:['④','이 부채꼴은 원의 몇 분의 몇인가요?'],right:`${th}/360`,wrong:[`${th}/180`,`360/${th}`],
      hint:'한 바퀴 360° 가운데 중심각만큼이에요.',ok:`${th}/360 = <b>${fo}</b>`}],
    {ask:['⑤',`${pi(full)} × ${fo} = □ (π를 붙여요)`],type:'pi',ans:co,suffix:u,hint:`${full} × ${fo}를 먼저 계산하고 π를 붙여요.`,ok:`${pi(full)} × ${fo} = ${pi(co)} ${u}`})}}}
const s2Goal=seed=>plain(GEN.sectorArc(seed),TRY_HINT);
const s2S2=seed=>{const P=GEN.sectorArc(seed);return plain(P,SEC_HINT('둘레'),{topic:'frac',explain:`${lastOk(P)}예요.`})};
const s2Ex=secEx(s=>GEN.sectorArc(s),false);
const s2Rev=seed=>plain(GEN.sectorAng(seed+23),'이번에는 호의 길이가 주어졌고, 구하는 것은 중심각의 크기예요.');
const s3Goal=seed=>plain(GEN.sectorArea(seed),TRY_HINT);
const s3S2=seed=>{const P=GEN.sectorArea(seed);return plain(P,SEC_HINT('넓이'),{topic:'frac',explain:`${lastOk(P)}예요.`})};
const s3Ex=secEx(s=>GEN.sectorArea(s),true);
function s3Rev(seed){const P=GEN.sectorArea(seed+29),[rr,th]=secOf(P),S=P.steps,co=S[S.length-1].ans,fo=S[S.length-2].ans;
  return{ptype:'sector:ang',title:`반지름의 길이가 ${rr} cm이고 넓이가 <b>${pi(co)} cm²</b>인 부채꼴의 <b>중심각</b>의 크기를 구하시오.`,fig:null,finalQ:'중심각은 몇 도인가요?',steps:[
    {q:'중심각은 몇 도인가요?',type:'num',ans:th,suffix:'°',hint:'이번에는 넓이가 주어졌고, 구하는 것은 중심각의 크기예요.',ok:`원 전체의 넓이는 ${pi(rr*rr)}, 부채꼴은 그 ${fo}이라 360 × ${fo} = ${th}°`}]}}

/* ───── 유형 4 · 반지름 · 호의 길이 → 넓이 (S5) ───── */
const laOf=P=>num(P.title,/반지름의 길이가 (\d+) cm이고 호의 길이가 (\d+)π cm/);
const s4Goal=seed=>plain(GEN.sectorLA(seed),TRY_HINT);
const s4S2=seed=>{const P=GEN.sectorLA(seed);return plain(P,'부채꼴을 직사각형으로 바꿔요: 가로는 호의 반, 세로는 반지름이에요.',{topic:'pi',explain:`${lastOk(P)}예요.`})};
function s4Ex(seed){const P=GEN.sectorLA(seed),[rr,k]=laOf(P),h=k/2,S=h*rr;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'pi',explain:`${h} × ${rr} = ${S}, π를 붙여 <b>${pi(S)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','부채꼴을 잘게 잘라 붙이면 <b>직사각형</b>'],['',`세로 = 반지름 = <b>${rr}</b>`]],ask:['②','가로는 무엇인가요?'],right:`호의 반 (${pi(k)} ÷ 2)`,wrong:[`호 전체 (${pi(k)})`,`반지름 (${rr})`],
      hint:'조각을 위아래로 엇갈려 붙여서, 호는 위와 아래에 반씩 놓여요.',ok:`가로 = <b>${pi(h)}</b>`}],
    {ask:['③',`넓이 = ${pi(h)} × ${rr} = □ (π를 붙여요)`],type:'pi',ans:S,suffix:'cm²',hint:`${h} × ${rr}를 계산하고 π를 붙여요.`,ok:`${pi(h)} × ${rr} = ${pi(S)} cm²`})}}
function s4Rev(seed){const P=GEN.sectorLA(seed+31),[rr,k]=laOf(P),S=k/2*rr;
  return{ptype:'sector:la',title:`반지름의 길이가 ${rr} cm이고 넓이가 <b>${pi(S)} cm²</b>인 부채꼴의 <b>호의 길이</b>를 구하시오.`,fig:null,finalQ:'부채꼴의 호의 길이는?',steps:[
    {q:'부채꼴의 호의 길이는? (π를 붙여 답해요)',type:'pi',ans:k,suffix:'cm',hint:'이번에는 넓이가 주어졌고, 구하는 것은 호의 길이예요.',ok:`(호의 반) × ${rr} = ${pi(S)}, 호의 반은 ${pi(k/2)}, 호의 길이는 ${pi(k)} cm`}]}}

window.HG_LES=window.HG_LES||{};
window.HG_LES._circleLadder={sector:{
  1:{goal:NJ(s1Goal),mix:false,ex:NJ(s1Ex),s2:[NJ(s1S2)],rev:NJ(s1Rev)},
  2:{goal:NJ(s2Goal),mix:false,ex:NJ(s2Ex),s2:[NJ(s2S2)],rev:NJ(s2Rev)},
  3:{goal:NJ(s3Goal),mix:false,ex:NJ(s3Ex),s2:[NJ(s3S2)],rev:NJ(s3Rev)},
  4:{goal:NJ(s4Goal),mix:false,ex:NJ(s4Ex),s2:[NJ(s4S2)],rev:NJ(s4Rev)}}};
})();
