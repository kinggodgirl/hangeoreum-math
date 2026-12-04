/* [T104] 입체도형 단원 🌿 계단 문제 — 기둥의 부피(volume 유형 1 · 2) · 뿔의 부피(cone 유형 1 · 2)
 * 틀은 js/02l-ladder.js(HG_LADDER): 목표 문제 → 직행 또는 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 거꾸로 구하기.
 * 예전 생성기(js/02v-solid-vol.js)의 숫자와 그림을 그대로 써요: 목표 · 혼자 풀기는 같은 문제를 안내 없이,
 * 거꾸로 구하기는 '부피를 주고 높이 구하기'(예전 volInv · coneInv와 같은 꼴).
 * 겉넓이 유형은 설계에서 거꾸로 구하기가 🌳 능력이라 넣지 않았어요. 복합 유형(유형 4)도 그대로예요.
 * 문제 글 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요.
 * 내주는 것: window.HG_LES._solidLadder = { volume, cone }
 */
(()=>{
'use strict';
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const REV_HINT='이번에는 부피가 주어졌고, 구하는 것은 높이예요.';
const NJ=g=>seed=>{const P=g(seed),H=/** @type {any} */(window).HG_LADDER;return H&&typeof H.njProb==='function'?H.njProb(P):P};
const num=(t,re)=>{const m=String(t).match(re);return m?m.slice(1).map(Number):[]};
/* 조건에 맞는 seed 찾기(같은 seed → 늘 같은 문제) */
const seek=(base,seed,ok)=>{for(let s=(seed>>>0)%99991+1,i=0;i<300;i++,s=(s*7+3)%99991+1){if(ok(base(s)))return s}return seed};
/* 예전 생성기의 문제를 안내 단계 없이(마지막 물음만) */
function plain(P,hint,calc){const s=P.steps[P.steps.length-1];
  const o={ptype:P.ptype,title:P.title,fig:P.fig,finalQ:P.finalQ,steps:[{q:P.finalQ,type:s.type,ans:s.ans,suffix:s.suffix,hint,ok:s.ok||''}]};
  if(calc)o.calc=calc;return o}
const pi=v=>`${v===1?'':v}π`;

/* ───── 기둥의 부피 · 유형 1 각기둥 (V2) ───── */
const isBox=P=>/직육면체/.test(P.title);
const boxOf=P=>num(P.title,/가로 (\d+) cm, 세로 (\d+) cm, 높이 (\d+) cm/);
const v1Goal=seed=>plain(GEN.volPrism(seed),TRY_HINT);
function v1S2(seed){const P=GEN.volPrism(seed),S=P.steps;
  return plain(P,'먼저 밑넓이를 구해요. 부피는 밑넓이 × 높이예요.',{topic:'area',explain:`밑넓이는 <b>${S[0].ans}</b> cm²이고, ${S[S.length-1].ok||`부피는 <b>${S[S.length-1].ans}</b> cm³`}예요.`})}
function v1Ex(seed){const P=GEN.volPrism(seek(GEN.volPrism,seed,isBox)),[a,b,h]=boxOf(P),B=a*b,V=B*h;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'mul',explain:`${B} × ${h} = <b>${V}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','기둥의 부피 = <b>밑넓이 × 높이</b>'],['',`밑면은 가로 ${a}, 세로 ${b}인 직사각형`]],ask:['②','밑넓이를 구하는 식은?'],right:`${a} × ${b}`,wrong:[`${a} + ${b}`,`${a} × ${h}`,`${b} × ${h}`,`(${a} + ${b}) × 2`],
      hint:'밑면(직사각형)의 가로와 세로를 곱해요. 높이는 아직 쓰지 않아요.',ok:`밑넓이 = <b>${B}</b> (cm²)`},
    {rows:[['③',`밑넓이 = <b>${B}</b>, 높이 = <b>${h}</b>`]],ask:['④','부피를 구하는 식은?'],right:`${B} × ${h}`,wrong:[`${B} + ${h}`,`${B} × ${h} ÷ 3`],
      hint:'밑넓이를 높이만큼 쌓아요.'}],
    {ask:['⑤',`부피 = ${B} × ${h} = □`],ans:V,suffix:'cm³',hint:`${B} × ${h}의 값을 구해요.`,ok:`${B} × ${h} = ${V} cm³`})}}
const isBoxInv=P=>/사각기둥/.test(P.title);
const v1Rev=seed=>plain(GEN.volInv(seek(GEN.volInv,seed+11,isBoxInv)),REV_HINT);

/* ───── 기둥의 부피 · 유형 2 원기둥 (V3) ───── */
const v2Goal=seed=>plain(GEN.volCyl(seed),TRY_HINT);
function v2S2(seed){const P=GEN.volCyl(seed),S=P.steps;
  return plain(P,'먼저 밑면인 원의 넓이를 구해요. π를 꼭 붙여요.',{topic:'pi',explain:`밑넓이는 <b>${pi(S[0].ans)}</b> cm²이고, 부피는 ${pi(S[0].ans)} × 높이 = <b>${pi(S[1].ans)}</b> cm³예요.`})}
function v2Ex(seed){const P=GEN.volCyl(seed),[rr,h]=num(P.title,/반지름이 (\d+) cm이고 높이가 (\d+) cm/),B=rr*rr,V=B*h;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'pi',explain:`${B} × ${h} = ${V}, π를 붙여 <b>${pi(V)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','기둥의 부피 = <b>밑넓이 × 높이</b>'],['',`밑면은 반지름 ${rr}인 원`]],ask:['②','밑넓이(원의 넓이)를 구하는 식은?'],right:'반지름 × 반지름 × π',wrong:['지름 × π','반지름 × π'],
      hint:'원의 넓이는 반지름을 두 번 곱하고 π를 붙여요. 지름 × π는 둘레예요.',ok:`${rr} × ${rr} × π = <b>${pi(B)}</b> (cm²)`},
    {rows:[['③',`밑넓이 = <b>${pi(B)}</b>, 높이 = <b>${h}</b>`]],ask:['④','부피를 구하는 식은?'],right:`${pi(B)} × ${h}`,wrong:[`${pi(B)} + ${h}`,`${pi(B)} × ${h} ÷ 3`],
      hint:'밑넓이를 높이만큼 쌓아요.'}],
    {ask:['⑤',`부피 = ${pi(B)} × ${h} = □ (π를 붙여요)`],type:'pi',ans:V,suffix:'cm³',hint:`${B} × ${h}에 π를 붙여요.`,ok:`${pi(B)} × ${h} = ${pi(V)} cm³`})}}
const isCylInv=P=>/원기둥/.test(P.title);
const v2Rev=seed=>plain(GEN.volInv(seek(GEN.volInv,seed+13,isCylInv)),REV_HINT);

/* ───── 뿔의 부피 · 유형 1 각뿔 (N2) ───── */
const pyrOf=P=>num(P.title,/가로 (\d+) cm, 세로 (\d+) cm인 직사각형이고 높이가 (\d+) cm/);
const n1Goal=seed=>plain(GEN.conePyrVol(seed),TRY_HINT);
function n1S2(seed){const P=GEN.conePyrVol(seed),[a,b,h]=pyrOf(P),B=a*b;
  return plain(P,'먼저 밑넓이를 구해요. 뿔의 부피는 밑넓이 × 높이 ÷ 3이에요.',{topic:'div',explain:`밑넓이 ${a} × ${b} = ${B}, 같은 기둥의 부피 ${B} × ${h} = ${B*h}, 뿔은 ÷ 3이라 <b>${B*h/3}</b>이에요.`})}
function n1Ex(seed){const P=GEN.conePyrVol(seed),[a,b,h]=pyrOf(P),B=a*b,V=B*h/3;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'div',explain:`${B*h} ÷ 3 = <b>${V}</b>이에요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`밑넓이 = ${a} × ${b} = <b>${B}</b> (cm²)`],['',`높이 = <b>${h}</b>`]],ask:['②','밑면과 높이가 같은 <b>기둥</b>의 부피는?'],right:`${B} × ${h}`,wrong:[`${B} + ${h}`,`${B} × 3`,`${B} ÷ ${h}`],
      hint:'기둥의 부피는 밑넓이 × 높이예요.',ok:`기둥의 부피 = <b>${B*h}</b>`},
    {rows:[['③',`같은 기둥의 부피 = <b>${B*h}</b>`]],ask:['④','뿔의 부피를 구하는 식은?'],right:`${B*h} ÷ 3`,wrong:[`${B*h} × 3`,`${B*h} ÷ 2`],
      hint:'뿔에 물을 가득 담아 기둥에 부으면 세 번 만에 차요.'}],
    {ask:['⑤',`부피 = ${B*h} ÷ 3 = □`],ans:V,suffix:'cm³',hint:`${B*h} ÷ 3의 값을 구해요.`,ok:`${B} × ${h} ÷ 3 = ${V} cm³`})}}
function n1Rev(seed){const P=GEN.conePyrVol(seed+17),[a,b,h]=pyrOf(P),B=a*b,V=B*h/3;
  return{ptype:'cone:inv',title:`밑면이 가로 ${a} cm, 세로 ${b} cm인 직사각형이고 부피가 <b>${V} cm³</b>인 사각뿔의 <b>높이</b>를 구하시오.`,fig:null,finalQ:'사각뿔의 높이는 몇 cm인가요?',steps:[
    {q:'사각뿔의 높이는 몇 cm인가요?',type:'num',ans:h,suffix:'cm',hint:REV_HINT,ok:`부피 × 3 = ${V*3}(같은 기둥의 부피), ${V*3} ÷ 밑넓이 ${B} = ${h} cm`}]}}

/* ───── 뿔의 부피 · 유형 2 원뿔 (N3) ───── */
const coneOf=P=>num(P.title,/반지름이 (\d+) cm이고 높이가 (\d+) cm/);
const n2Goal=seed=>plain(GEN.coneVol(seed),TRY_HINT);
function n2S2(seed){const P=GEN.coneVol(seed),[rr,h]=coneOf(P),B=rr*rr;
  return plain(P,'먼저 밑면인 원의 넓이를 구해요. 뿔의 부피는 밑넓이 × 높이 ÷ 3이에요.',{topic:'pi',explain:`밑넓이 ${pi(B)}, 같은 기둥의 부피 ${pi(B)} × ${h} = ${pi(B*h)}, 뿔은 ÷ 3이라 <b>${pi(B*h/3)}</b>예요.`})}
function n2Ex(seed){const P=GEN.coneVol(seed),[rr,h]=coneOf(P),B=rr*rr,V=B*h/3;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'div',explain:`${B*h} ÷ 3 = ${V}, π를 붙여 <b>${pi(V)}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`밑넓이 = ${rr} × ${rr} × π = <b>${pi(B)}</b> (cm²)`],['',`높이 = <b>${h}</b>`]],ask:['②','밑면과 높이가 같은 <b>기둥</b>의 부피는?'],right:`${pi(B)} × ${h}`,wrong:[`${pi(B)} + ${h}`,`${pi(B)} × 3`,`${pi(B)} ÷ ${h}`],
      hint:'기둥의 부피는 밑넓이 × 높이예요.',ok:`기둥의 부피 = <b>${pi(B*h)}</b>`},
    {rows:[['③',`같은 기둥의 부피 = <b>${pi(B*h)}</b>`]],ask:['④','뿔의 부피를 구하는 식은?'],right:`${pi(B*h)} ÷ 3`,wrong:[`${pi(B*h)} × 3`,`${pi(B*h)} ÷ 2`],
      hint:'뿔에 물을 가득 담아 기둥에 부으면 세 번 만에 차요.'}],
    {ask:['⑤',`부피 = ${pi(B*h)} ÷ 3 = □ (π를 붙여요)`],type:'pi',ans:V,suffix:'cm³',hint:`${B*h} ÷ 3에 π를 붙여요.`,ok:`${pi(B*h)} ÷ 3 = ${pi(V)} cm³`})}}
const n2Rev=seed=>plain(GEN.coneInv(seed+19),REV_HINT);

window.HG_LES=window.HG_LES||{};
window.HG_LES._solidLadder={
  volume:{
    1:{goal:NJ(v1Goal),mix:false,ex:NJ(v1Ex),s2:[NJ(v1S2)],rev:NJ(v1Rev)},
    2:{goal:NJ(v2Goal),mix:false,ex:NJ(v2Ex),s2:[NJ(v2S2)],rev:NJ(v2Rev)}},
  cone:{
    1:{goal:NJ(n1Goal),mix:false,ex:NJ(n1Ex),s2:[NJ(n1S2)],rev:NJ(n1Rev)},
    2:{goal:NJ(n2Goal),mix:false,ex:NJ(n2Ex),s2:[NJ(n2S2)],rev:NJ(n2Rev)}}};
})();
