/* [T103] 좌표평면과 그래프 단원 🌿 계단 문제 — 반비례의 뜻과 식(inv) · 정비례의 그래프(propg) · 반비례의 그래프(invg)
 * 틀은 js/02l-ladder.js(HG_LADDER): 목표 문제 → 직행 또는 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 거꾸로 구하기.
 * 정비례의 뜻과 식(prop)의 계단은 lessons/prop/parts.js에 있어요. 표 그림(ldTab)은 거기 것을 같이 써요.
 * 그래프의 사분면 유형(propg 1 · invg 1)은 판단형이라 계단이 없어요.
 * 문제 글 · 숫자 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요(설계 문서의 대표 문제 I2 · I3 · F5 · I5를 따랐어요).
 * 내주는 것: window.HG_LES._graphLadder = { inv, invOdd, propg, invg }
 */
(()=>{
'use strict';
const {neg}=window.HG_LES._graph;
const {ldTab}=window.HG_LES.prop;
const R_=seed=>mulberry((seed>>>0)+307);
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const tabFig=(xs,ys)=>({svg:()=>ldTab(xs,ys)});
/* 숫자 뒤 조사 맞추기는 HG_LADDER.njProb(문제를 만들 때 불러요) */
const NJ=g=>seed=>{const P=g(seed),H=/** @type {any} */(window).HG_LADDER;return H&&typeof H.njProb==='function'?H.njProb(P):P};

/* ───── 반비례의 뜻과 식 · 유형 1 표 빈칸 (I2): 온전한 한 칸에서 a = x × y를 먼저 ───── */
const INV_SETS=[[12,[2,3,4,6]],[18,[2,3,6,9]],[24,[2,3,4,6,8]],[36,[2,3,4,6,9]]];
function invNums(seed){const r=R_(seed),[a,D]=pick(r,INV_SETS),S=shuffle(r,D);return{a,d:S[0],k:S[1],m:S[2]}}
function i1Goal(seed){const{a,d,k,m}=invNums(seed),xs=[-d,1,k,'②'],ys=['①',a,a/k,a/m];
  return{ptype:'inv:table',title:'y가 x에 <b>반비례</b>할 때, 표의 빈칸 ①, ②에 알맞은 수를 구하시오.',fig:tabFig(xs,ys),finalQ:'②에 알맞은 수는?',steps:[
    {q:'①에 알맞은 수는?',type:'sn',ans:-a/d,ansText:neg(-a/d),hint:TRY_HINT,ok:`x = 1일 때 y = ${a}이니 x × y = ${a}. ① = ${a} ÷ (${neg(-d)}) = ${neg(-a/d)}`},
    {q:'②에 알맞은 수는?',type:'num',ans:m,hint:TRY_HINT,ok:`② × ${a/m} = ${a}, 그래서 ② = ${m}`}]}}
/* [T110] 마무리 · '하나 더'는 안내 단계 없이 답 하나 */
function i1Mix(seed){const{a,d,k,m}=invNums(seed),askX=seed%2===1,xs=[-d,1,k,askX?'?':m],ys=[askX?-a/d:'?',a,a/k,a/m];
  return{ptype:'inv:table',title:'y가 x에 <b>반비례</b>할 때, 표의 빈칸에 알맞은 수를 구하시오.',fig:tabFig(xs,ys),finalQ:'빈칸에 알맞은 수는?',steps:[
    askX?{q:'빈칸에 알맞은 수는?',type:'num',ans:m,hint:'먼저 x × y가 늘 얼마인지 구해 보세요.',ok:`x × y = ${a}, □ × ${a/m} = ${a}`}
        :{q:'빈칸에 알맞은 수는?',type:'sn',ans:-a/d,ansText:neg(-a/d),hint:'먼저 x × y가 늘 얼마인지 구해 보세요.',ok:`x × y = ${a}, (${neg(-d)}) × □ = ${a}`}]}}
function i1Ex(seed){const{a,k}=invNums(seed);
  return{ptype:'inv:table',exForm:true,title:`y가 x에 <b>반비례</b>하고, x = <b>1</b>일 때 y = <b>${a}</b>예요. x = <b>${k}</b>일 때 y의 값을 구하시오.`,fig:tabFig([1,k],[a,'?']),
    calc:{topic:'div',explain:`${a} ÷ ${k} = <b>${a/k}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','<b>반비례</b> → x가 2배면 y는 반(1/2배)']],ask:['②','그래서 늘 같은 것은?'],right:'x × y',wrong:['y ÷ x','x + y'],
      hint:'x가 2배, y가 반이 되면 곱은 그대로예요.',ok:`x × y = 1 × ${a} = <b>${a}</b> (늘 ${a})`},
    {rows:[['③',`x × y = <b>${a}</b>`]],ask:['④',`x 자리에 ${k}를 넣은 식은?`],right:`${k} × y = ${a}`,wrong:[`${k} + y = ${a}`,`y = ${a} × ${k}`],
      hint:`x × y = ${a}에서 x가 있던 자리에 ${k}를 그대로 넣어요.`}],
    {ask:['⑤',`y = ${a} ÷ ${k} = □`],ans:a/k,hint:`${a} ÷ ${k}의 값을 구해요.`,ok:`확인: ${k} × ${a/k} = ${a}`})}}
function i1S2(seed){const{a,d,k}=invNums(seed),x1=d,y1=a/d,x2=k,y2=a/k;
  return{ptype:'inv:table',title:`y가 x에 <b>반비례</b>하고, x = <b>${x1}</b>일 때 y = <b>${y1}</b>이에요. x = <b>${x2}</b>일 때 y의 값을 구하시오.`,fig:tabFig([x1,x2],[y1,'?']),
    calc:{topic:'div',explain:`x × y = ${x1} × ${y1} = <b>${a}</b>, 그래서 y = ${a} ÷ ${x2} = <b>${y2}</b>예요.`},steps:[
    {q:`x = ${x2}일 때 y의 값은?`,type:'num',ans:y2,hint:`먼저 늘 같은 곱을 구해요: x × y = ${x1} × ${y1}`,ok:`x × y = ${a}, y = ${a} ÷ ${x2} = ${y2}`}]}}
function i1Rev(seed){const{a,d,k}=invNums(seed+3),x1=d,y1=a/d,x2=k,y2=a/k;
  return{ptype:'inv:table',title:`y가 x에 <b>반비례</b>하고, x = <b>${x1}</b>일 때 y = <b>${y1}</b>이에요. y = <b>${y2}</b>일 때 x의 값을 구하시오.`,fig:tabFig([x1,'?'],[y1,y2]),steps:[
    {q:`y = ${y2}일 때 x의 값은?`,type:'num',ans:x2,hint:'이번에는 y가 주어졌고, 구하는 것은 x의 값이에요.',ok:`x × y = ${a}이므로 x × ${y2} = ${a}, x = ${x2}`}]}}

/* ───── 반비례의 뜻과 식 · 유형 2 식 활용 (I3): 곱이 일정한지 먼저, y = (곱)/x ───── */
const ICTX=[
  {mk:r=>{const a=pick(r,[24,36,48,60]);return{a,give:`넓이가 <b>${a}</b> cm²인 직사각형의 가로의 길이를 x cm, 세로의 길이를 y cm라 할 때`,how:`가로 × 세로 = 넓이 ${a}`}},ux:'cm',uy:'cm',askY:x=>`가로의 길이가 <b>${x}</b> cm일 때 세로의 길이`,askX:y=>`세로의 길이가 <b>${y}</b> cm일 때 가로의 길이`},
  {mk:r=>{const a=pick(r,[120,180,240]);return{a,give:`집에서 <b>${a}</b> km 떨어진 곳까지 시속 x km로 가면 y시간이 걸린다고 할 때`,how:`속력 × 시간 = 거리 ${a}`}},ux:'km',uy:'시간',askY:x=>`시속 <b>${x}</b> km로 갈 때 걸리는 시간`,askX:y=>`<b>${y}</b>시간 만에 가려면 내야 하는 시속`,xs:[20,30,40,60]},
  {mk:r=>{const n=pick(r,[3,4,6]),dd=pick(r,[4,6,8]),a=n*dd;return{a,give:`<b>${n}</b>명이 하면 <b>${dd}</b>일이 걸리는 일을 x명이 하면 y일이 걸린다고 할 때`,how:`사람 수 × 날수 = ${n} × ${dd} = ${a}`}},ux:'명',uy:'일',askY:x=>`<b>${x}</b>명이 할 때 걸리는 날수`,askX:y=>`<b>${y}</b>일 만에 끝내려면 필요한 사람 수`}];
function useInv(seed){const r=R_(seed),C=ICTX[(seed>>>0)%ICTX.length],G=C.mk(r),a=G.a;
  const cand=(C.xs||[2,3,4,6,8,12]).filter(v=>a%v===0&&a/v!==v&&a/v>1),x2=pick(r,cand);return{C,G,a,x2,y2:a/x2}}
function i2Goal(seed,hint){const{C,G,a,x2,y2}=useInv(seed);
  return{ptype:'inv:formula',title:`${G.give}, x와 y 사이의 관계식을 구하고 ${josa(C.askY(x2),'을','를')} 구하시오.`,fig:null,finalQ:`${josa(C.askY(x2),'은','는')}?`,
    calc:{topic:'div',explain:`${G.how}, 그래서 y = ${a}/x. ${a} ÷ ${x2} = <b>${y2}</b>예요.`},steps:[
    {q:'관계식 y = □/x 에서 □에 알맞은 수는?',type:'num',ans:a,hint:hint||TRY_HINT,ok:`${G.how}, 그래서 y = ${a}/x`},
    {q:`${josa(C.askY(x2),'은','는')}?`,type:'num',ans:y2,suffix:C.uy,hint:hint?`y = ${a}/x에 x = ${x2}를 넣어요: ${a} ÷ ${x2}`:TRY_HINT,ok:`y = ${a} ÷ ${x2} = ${y2}`}]}}
const i2S2=seed=>i2Goal(seed,'먼저 x와 y를 곱한 값이 늘 같은지, 같다면 얼마인지 찾아요.');
function i2Ex(seed){const r=R_(seed),a=pick(r,[24,36,48]),x=pick(r,[3,4,6]);
  return{ptype:'inv:formula',exForm:true,title:`넓이가 <b>${a}</b> cm²인 직사각형의 가로의 길이를 x cm, 세로의 길이를 y cm라 할 때, 가로의 길이가 <b>${x}</b> cm일 때 세로의 길이를 구하시오.`,fig:null,
    calc:{topic:'div',explain:`${a} ÷ ${x} = <b>${a/x}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`가로 × 세로 = 넓이 → <b>x × y = ${a}</b>`],['','곱이 늘 같으면 <b>반비례</b>']],ask:['②','관계식은?'],right:`y = ${a}/x`,wrong:[`y = ${a}x`,`y = x/${a}`],
      hint:`x × y = ${a}에서 y는 ${a}를 x로 나눈 값이에요.`,ok:`${a}/x는 <b>${a} ÷ x</b>라는 뜻이에요`},
    {rows:[['③',`<b>y = ${a} ÷ x</b>`]],ask:['④',`x 자리에 ${x}를 넣은 식은?`],right:`y = ${a} ÷ ${x}`,wrong:[`y = ${a} × ${x}`,`y = ${x} ÷ ${a}`],
      hint:`x가 있던 자리에 ${x}를 그대로 넣어요. 나누는 수가 x예요.`}],
    {ask:['⑤',`y = ${a} ÷ ${x} = □`],ans:a/x,suffix:'cm',hint:`${a} ÷ ${x}의 값을 구해요.`,ok:`확인: ${x} × ${a/x} = ${a}`})}}
function i2Rev(seed){const{C,G,a,x2,y2}=useInv(seed+5);
  return{ptype:'inv:formula',title:`${G.give}, ${josa(C.askX(y2),'을','를')} 구하시오.`,fig:null,steps:[
    {q:`${josa(C.askX(y2),'은','는')}?`,type:'num',ans:x2,suffix:C.ux,hint:`이번에는 y(${C.uy})가 주어졌고, 구하는 것은 x예요.`,ok:`x × y = ${a}이므로 x × ${y2} = ${a}, x = ${x2}`}]}}
/* 차시 마무리에 한 문제만: 반비례가 아닌(정비례) 관계. 곱이 일정하다고 보고 나누면 틀려요 */
function iOdd(seed){const P=GEN.ld_prop_2_mix(seed);return Object.assign({},P,{ptype:'inv:formula'})}

/* ───── 그래프가 지나는 한 점으로 a 구하기 (F5 · I5): 예전 생성기의 숫자와 그림을 그대로 써요 ───── */
function pointProb(base,seed,hint,calcOf){const P=base(seed),s=P.steps[P.steps.length-1];
  const o={ptype:P.ptype,title:P.title,fig:P.fig,finalQ:P.finalQ,steps:[{q:'a의 값은?',type:'sn',ans:s.ans,ansText:s.ansText,hint,ok:s.ok}]};
  if(calcOf)o.calc=calcOf(P,s);return o}
const nums=t=>(String(t).match(/\(([−\d]+), ([−\d]+)\)/)||[]).slice(1).map(v=>Number(v.replace('−','-')));
const posSeed=(base,seed)=>{for(let s=seed,i=0;i<400;i++,s=(s*7+3)%99991){const[px,py]=nums(base(s).title);if(px>0&&py>0&&py<=5)return s}return seed};   /* 그림 눈금(±5) 안의 양수 점 */
/* 정비례의 그래프 · 유형 2 */
const pgGoal=seed=>pointProb(GEN.propFindA,seed,TRY_HINT);
const pgS2=seed=>pointProb(GEN.propFindA,seed,'점의 좌표를 y = ax에 넣어요. 앞의 수가 x, 뒤의 수가 y예요.',(P,s)=>{const[px,py]=nums(P.title);return{topic:'signmul',explain:`${neg(py)} = a × (${neg(px)}), 그래서 a = (${neg(py)}) ÷ (${neg(px)}) = <b>${neg(s.ans)}</b>예요.`}});
function pgEx(seed){const P=GEN.propFindA(posSeed(GEN.propFindA,seed)),[px,py]=nums(P.title),a=py/px;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'div',explain:`${py} ÷ ${px} = <b>${a}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`점 (${px}, ${py})를 지나요`],['',`→ <b>x = ${px}, y = ${py}</b>`],['','정비례 식 y = ax는 <b>y = a × x</b>']],ask:['②','이 점을 넣은 식은?'],right:`${py} = a × ${px}`,wrong:[`${px} = a × ${py}`,`${py} = a + ${px}`,`a = ${px} × ${py}`],
      hint:`점 (${px}, ${py})에서 앞의 수가 x, 뒤의 수가 y예요. y는 식의 왼쪽이에요.`},
    {rows:[['③',`<b>${py} = a × ${px}</b>`]],ask:['④','a를 구하는 식은?'],right:`a = ${py} ÷ ${px}`,wrong:[`a = ${px} ÷ ${py}`,`a = ${py} × ${px}`,`a = ${py} − ${px}`],
      hint:`a에 ${px}를 곱해서 ${py}가 됐어요. 거꾸로 ${py}를 ${px}로 나눠요.`}],
    {ask:['⑤',`a = ${py} ÷ ${px} = □`],ans:a,hint:`${py} ÷ ${px}의 값을 구해요.`,ok:`관계식은 y = ${a}x`})}}
function pgRev(seed){const r=R_(seed),a=pick(r,[-4,-3,-2,2,3,4]),p=pick(r,[-3,-2,2,3]),q=a*p,askX=seed%2===1;
  return{ptype:'propg:findA',title:`정비례 관계 y = ${neg(a)}x의 그래프가 점 <b>(${askX?'□':neg(p)}, ${askX?neg(q):'□'})</b>를 지날 때, □에 알맞은 수를 구하시오.`,fig:null,steps:[
    {q:'□에 알맞은 수는?',type:'sn',ans:askX?p:q,ansText:neg(askX?p:q),hint:`이번에는 a가 주어졌고, 구하는 것은 점의 ${askX?'x':'y'}좌표예요.`,ok:askX?`${neg(q)} = ${neg(a)} × □, □ = ${neg(p)}`:`y = ${neg(a)} × (${neg(p)}) = ${neg(q)}`}]}}
/* 반비례의 그래프 · 유형 2 */
const igGoal=seed=>pointProb(GEN.invFindA,seed,TRY_HINT);
const igS2=seed=>pointProb(GEN.invFindA,seed,'점의 좌표를 y = a/x에 넣어요. a는 x와 y를 곱한 값이에요.',(P,s)=>{const[px,py]=nums(P.title);return{topic:'signmul',explain:`a = x × y = (${neg(px)}) × (${neg(py)}) = <b>${neg(s.ans)}</b>예요.`}});
function igEx(seed){const P=GEN.invFindA(posSeed(GEN.invFindA,seed)),[px,py]=nums(P.title),a=px*py;
  return{ptype:P.ptype,exForm:true,title:P.title,fig:P.fig,calc:{topic:'mul',explain:`${px} × ${py} = <b>${a}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`점 (${px}, ${py})를 지나요`],['',`→ <b>x = ${px}, y = ${py}</b>`],['','반비례 y = a/x는 <b>x × y = a</b>']],ask:['②','a를 구하는 식은?'],right:`a = ${px} × ${py}`,wrong:[`a = ${py} ÷ ${px}`,`a = ${px} + ${py}`],
      hint:'반비례는 x와 y를 곱한 값이 늘 a예요.'}],
    {ask:['③',`a = ${px} × ${py} = □`],ans:a,hint:`${px} × ${py}의 값을 구해요.`,ok:`관계식은 y = ${a}/x`})}}
function igRev(seed){const r=R_(seed),p=pick(r,[-3,-2,2,3]),q=pick(r,[-4,-2,2,4]),a=p*q,askX=seed%2===1;
  return{ptype:'invg:findA',title:`반비례 관계 y = ${neg(a)}/x의 그래프가 점 <b>(${askX?'□':neg(p)}, ${askX?neg(q):'□'})</b>를 지날 때, □에 알맞은 수를 구하시오.`,fig:null,steps:[
    {q:'□에 알맞은 수는?',type:'sn',ans:askX?p:q,ansText:neg(askX?p:q),hint:`이번에는 a가 주어졌고, 구하는 것은 점의 ${askX?'x':'y'}좌표예요.`,ok:`x × y = ${neg(a)}이므로 □ = (${neg(a)}) ÷ (${neg(askX?q:p)}) = ${neg(askX?p:q)}`}]}}

window.HG_LES=window.HG_LES||{};
window.HG_LES._graphLadder={
  inv:{
    1:{goal:NJ(i1Goal),mix:NJ(i1Mix),ex:NJ(i1Ex),s2:[NJ(i1S2)],rev:NJ(i1Rev)},
    2:{goal:NJ(i2Goal),ex:NJ(i2Ex),s2:[NJ(i2S2)],rev:NJ(i2Rev)}},
  invOdd:{label:'반비례가 맞는지 먼저 보기',gen:NJ(iOdd),rescue:'나누기 전에 <b>반비례가 맞는지</b> 먼저 봐요. x가 2배가 될 때 y도 2배가 되면 곱이 일정하지 않아요. 그건 정비례예요.'},
  propg:{2:{goal:NJ(pgGoal),mix:false,ex:NJ(pgEx),s2:[NJ(pgS2)],rev:NJ(pgRev)}},
  invg:{2:{goal:NJ(igGoal),mix:false,ex:NJ(igEx),s2:[NJ(igS2)],rev:NJ(igRev)}}};
})();
