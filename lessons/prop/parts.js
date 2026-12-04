/* [T78] 차시 prop — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_graph/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.prop */
(()=>{
'use strict';
const {BL,GY,HL,INK,SF,f1,gB,neg,playTableSlide}=window.HG_LES._graph;

const apples=(x,extra)=>{let s='';for(let k=0;k<x;k++)s+=`<text x="${f1(160-(x-1)*19+k*38)}" y="52" text-anchor="middle" font-size="28">🍎</text>`;return s+(extra||'')};
const bagIcon=`<text x="300" y="30" text-anchor="end" font-size="12" font-family="${SF}" font-weight="700" fill="${HL}">+ 봉투 100원</text>`;
function playApple(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>200*x,lab:['사과 수 x (개)','값 y (원)'],taskBeat:1,ruleBeat:2,need:4,key:'apples',
  icon:x=>apples(x),goal:'🎯 빨간 점을 끌어 <b>사과 수를 바꿔</b> 보세요. 표가 채워져요',
  okMsg:'표가 채워졌어요! 사과 수가 2개, 3개로 늘 때 값은 어떻게 바뀌었나요?',
  eq:(x,b)=>b>=3?`y = 200 × ${x} = <b class="opl-big">${200*x}</b>`:`사과 ${x}개 → <b class="opl-big">${200*x}원</b>`,
  rule:{cols:[1,2,3],html:'x가 1 → 2 → 3 (<b>2배, 3배</b>)이면 y도 200 → 400 → 600 (<b>2배, 3배</b>)'}})}
function playBag(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>200*x+100,lab:['사과 수 x (개)','값 y (원)'],taskBeat:1,ruleBeat:2,need:3,key:'bag',
  icon:x=>apples(x,bagIcon),goal:'🎯 이번엔 봉투 값 100원이 더해져요. 사과 수를 바꿔 보세요',
  okMsg:'x가 2배가 될 때 y도 2배가 되었나요? 표에서 1개와 2개를 비교해 봐요.',
  eq:x=>`사과 ${x}개 + 봉투 → <b class="opl-big">${200*x+100}원</b>`,
  rule:{cols:[1,2],html:'x가 1 → 2 (2배)인데 y는 300 → 500, <b class="opl-warn">2배가 아니에요</b>'}})}

/* ── [T101] 🌿 계단 문제 (js/02l-ladder.js): 목표 문제 · 빈칸 예제 · 목표 꼴 · 거꾸로 구하기 ──
   풀이 말투는 'a = y ÷ x를 먼저'예요. 옆 칸 차이를 더하는 실수를 막으려는 거예요. */
const R_=seed=>mulberry((seed>>>0)+101);
/* 표 그림: 칸이 숫자면 주어진 것(파랑), 글자(①·②·?)면 구할 것(주황) */
function ldTab(xs,ys){
  const n=xs.length,W=64+58*n,c0=58,cw=58,y0=18,rh=44,cx=i=>c0+cw*i+cw/2;
  const cell=(v,i,row)=>{const ask=typeof v==='string';
    return(ask?`<rect x="${c0+cw*i+3}" y="${y0+rh*row+3}" width="${cw-6}" height="${rh-6}" rx="6" fill="#fde3c3" fill-opacity=".6"/>`:'')+
      `<text x="${cx(i)}" y="${y0+rh*row+29}" text-anchor="middle" font-size="${ask?22:20}" font-weight="700" fill="${ask?HL:BL}">${ask?v:neg(v)}</text>`};
  let s=`<rect x="${c0-48}" y="${y0}" width="${48+cw*n}" height="${rh*2}" fill="#fff" stroke="${INK}" stroke-width="2"/>`+
    `<line x1="${c0-48}" y1="${y0+rh}" x2="${c0+cw*n}" y2="${y0+rh}" stroke="${INK}" stroke-width="1.4"/>`;
  for(let i=0;i<n;i++)s+=`<line x1="${c0+cw*i}" y1="${y0}" x2="${c0+cw*i}" y2="${y0+rh*2}" stroke="${INK}" stroke-width="${i?1.2:1.8}"/>`;
  s+=`<text x="${c0-24}" y="${y0+29}" text-anchor="middle" font-size="22" font-style="italic" fill="${INK}">x</text><text x="${c0-24}" y="${y0+rh+29}" text-anchor="middle" font-size="22" font-style="italic" fill="${INK}">y</text>`;
  xs.forEach((v,i)=>{s+=cell(v,i,0)+cell(ys[i],i,1)});
  return gB(W,y0*2+rh*2,s,'x와 y의 표');
}
const tabFig=(xs,ys)=>({svg:()=>ldTab(xs,ys)});
const A_ALL=[2,3,4,5,-2,-3];
/* 유형 1 · 표 빈칸. 목표: 4칸 표의 빈칸 두 개(① y, ② x) */
function tabNums(seed){const r=R_(seed),a=pick(r,A_ALL),p=pick(r,[2,3]),k=pick(r,[3,4]),m=pick(r,[5,6,7]);return{a,p,k,m,xs:[-p,1,k,m],ys:[a*-p,a,a*k,a*m]}}
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
function ld1Goal(seed){const{a,p,k,xs,ys}=tabNums(seed);
  return{ptype:'prop:table',title:'y가 x에 <b>정비례</b>할 때, 표의 빈칸 ①, ②에 알맞은 수를 구하시오.',fig:tabFig(xs.map((v,i)=>i===2?'②':v),ys.map((v,i)=>i===0?'①':v)),finalQ:'②에 알맞은 수는?',steps:[
    {q:'①에 알맞은 수는?',type:'sn',ans:a*-p,ansText:neg(a*-p),hint:TRY_HINT,ok:`x = 1일 때 y = ${neg(a)}이니 a = ${neg(a)}. ① = ${neg(a)} × (${neg(-p)}) = ${neg(a*-p)}`},
    {q:'②에 알맞은 수는?',type:'num',ans:k,hint:TRY_HINT,ok:`${neg(a*k)} = ${neg(a)} × ②, 그래서 ② = ${k}`}]}}
/* 차시 마무리에 섞는 꼴: 같은 표, 빈칸은 하나(y 또는 x) */
function ld1Mix(seed){const{a,p,k,xs,ys}=tabNums(seed),askX=seed%2===1;
  return askX?{ptype:'prop:table',title:'y가 x에 <b>정비례</b>할 때, 표의 빈칸에 알맞은 수를 구하시오.',fig:tabFig(xs.map((v,i)=>i===2?'?':v),ys),finalQ:'빈칸에 알맞은 수는?',steps:[
      {tag:'a 구하기',q:`x = 1일 때 y = ${neg(a)}예요. y = ax의 a는?`,type:'sn',ans:a,ansText:neg(a),hint:'x = 1일 때의 y 값이 바로 a예요.'},
      {tag:'빈칸 채우기',q:`${neg(a*k)} = ${neg(a)} × □ 에서 □는?`,type:'num',ans:k,hint:`${neg(a*k)} ÷ (${neg(a)})`,ok:`빈칸은 ${k}`}]}
    :{ptype:'prop:table',title:'y가 x에 <b>정비례</b>할 때, 표의 빈칸에 알맞은 수를 구하시오.',fig:tabFig(xs,ys.map((v,i)=>i===0?'?':v)),finalQ:'빈칸에 알맞은 수는?',steps:[
      {tag:'a 구하기',q:`x = 1일 때 y = ${neg(a)}예요. y = ax의 a는?`,type:'sn',ans:a,ansText:neg(a),hint:'x = 1일 때의 y 값이 바로 a예요.'},
      {tag:'빈칸 채우기',q:`y = ${neg(a)} × (${neg(-p)}) = ?`,type:'sn',ans:a*-p,ansText:neg(a*-p),hint:`${neg(a)} × (${neg(-p)})`,ok:`빈칸은 ${neg(a*-p)}`}]}}
/* ① 빈칸 예제: 가장 쉬운 꼴(x = 1에서 출발). [T106] 빈칸은 계산이 아니라 '넣기'에 둬요:
   2x = 2 × x임을 보여 주고 → x 자리에 넣은 식을 고르고(25 · 2 + 5는 실제로 많이 하는 실수) → 계산 → '몇 배'로 한 번 더 확인 */
const SLOT=v=>`<b style="display:inline-block;min-width:1.5em;text-align:center;border:2px solid var(--hi);border-radius:6px;padding:0 5px;line-height:1.35">${v}</b>`;
const subChoices=(seed,a,x)=>{const c=[`y = ${a} × ${x}`,`y = ${a} + ${x}`,`y = ${a}${x}`],k=(seed>>>0)%3;return c.slice(k).concat(c.slice(0,k))};
/* [T107] 관계식이 어디서 나오는지부터: 정비례 → y = ax 꼴 → a 구하기 → 관계식 → 넣기.
   [T108] 읽기만 하지 않게 줄마다 한 번 답해요: 넣기 고르기(a) → 넣기 고르기(x) → 계산. 누르기 2번 + 숫자 1번.
   gate: 다음 줄에 답이 적혀 있어서 미리 보여 주지 않아요. pre = ① 줄, at = ② 물음 앞말(유형마다 다름) */
const rot=(c,k)=>c.slice(k%c.length).concat(c.slice(0,k%c.length));
function exSteps(seed,a,x,pre,at,sfx,okTail){const k=seed>>>0;
  return[
    {gate:true,q:`<div style="line-height:2">① ${pre}<br>　관계식은 <b>y = ax</b> 꼴<br>　ax는 <b>a × x</b>를 줄여 쓴 거예요</div>② ${at} <b>x = 1</b>, <b>y = ${a}</b>를 y = a × x에 넣은 식은?`,type:'choice',
      choices:rot([`${a} = a × 1`,`1 = a × ${a}`,`${a} = a + 1`],k>>>2),ans:`${a} = a × 1`,
      hint:`y 자리에 ${a}, x 자리에 1을 넣어요. y = a × x에서 y는 왼쪽, x는 a 옆에 있어요.`,ok:`${a} = a × 1이니까 <b>a = ${a}</b>`},
    {gate:true,q:`<div style="line-height:2">③ a = ${a}이니까 관계식은 <b>y = ${a}x</b><br>　<span style="white-space:nowrap">→ <b>y = ${a} × ${SLOT('<i>x</i>')}</b></span></div>④ ${SLOT('<i>x</i>')} 자리에 <b>${x}</b>를 넣은 식은?`,type:'choice',choices:subChoices(seed,a,x),ans:`y = ${a} × ${x}`,
      hint:`${a}x는 ${a}와 x를 곱한다는 뜻이에요. x가 있던 자리에 ${x}를 그대로 넣어요.`,ok:`${a}x = ${a} × x이니까 y = ${a} × ${x}`},
    {q:`<div style="line-height:2">y = ${a} × ${SLOT(x)} = <b>□</b></div>□에 알맞은 수는?`,type:'num',ans:a*x,suffix:sfx,hint:`${a} × ${x}를 계산해요.`,ok:`y = ${a} × ${x} = ${a*x}${sfx?' '+sfx:''}. ${okTail}`}]}
function ld1Ex(seed){const r=R_(seed),a=pick(r,[2,3,4,5]),x2=pick(r,[3,4,5]);
  return{ptype:'prop:table',title:`y가 x에 <b>정비례</b>하고, x = <b>1</b>일 때 y = <b>${a}</b>예요. x = <b>${x2}</b>일 때 y의 값을 구하시오.`,fig:tabFig([1,x2],[a,'?']),
    calc:{topic:'mul',explain:`${a} × ${x2} = <b>${a*x2}</b>예요.`},
    steps:exSteps(seed,a,x2,'<b>정비례</b> → y는 늘 x의 <b>a배</b>','','',`표로 봐도 x가 1 → ${x2}로 <b>${x2}배</b>, y도 ${a} → ${a*x2}로 <b>${x2}배</b>예요.`)}}
/* ② 목표 꼴 새 숫자: x = 1이 안 보이는 한 쌍. 막히면 첫 줄만 알려 줘요 */
function ld1S2(seed){const r=R_(seed),a=pick(r,A_ALL),x1=pick(r,[2,3,4]),x2=pick(r,[5,6,7,8]),y1=a*x1,y2=a*x2;
  return{ptype:'prop:table',title:`y가 x에 <b>정비례</b>하고, x = <b>${x1}</b>일 때 y = <b>${neg(y1)}</b>이에요. x = <b>${x2}</b>일 때 y의 값을 구하시오.`,fig:tabFig([x1,x2],[y1,'?']),
    calc:{topic:'div',explain:`a = ${neg(y1)} ÷ ${x1} = <b>${neg(a)}</b>, 그래서 y = ${neg(a)} × ${x2} = <b>${neg(y2)}</b>예요.`},steps:[
    {q:`x = ${x2}일 때 y의 값은?`,type:'sn',ans:y2,ansText:neg(y2),hint:`먼저 a를 구해요: a = y ÷ x = ${neg(y1)} ÷ ${x1}`,ok:`a = ${neg(a)}, y = ${neg(a)} × ${x2} = ${neg(y2)}`}]}}
/* ③ 거꾸로 구하기: y를 주고 x를 구해요. 안내 없음 */
function ld1Rev(seed){const r=R_(seed),a=pick(r,A_ALL),x1=pick(r,[2,3,4]),x2=pick(r,[5,6,7,8]),y1=a*x1,y2=a*x2;
  return{ptype:'prop:table',title:`y가 x에 <b>정비례</b>하고, x = <b>${x1}</b>일 때 y = <b>${neg(y1)}</b>이에요. y = <b>${neg(y2)}</b>일 때 x의 값을 구하시오.`,fig:tabFig([x1,'?'],[y1,y2]),steps:[
    {q:`y = ${neg(y2)}일 때 x의 값은?`,type:'num',ans:x2,hint:'이번에는 y가 주어졌고, 구하는 것은 x의 값이에요.',ok:`a = ${neg(a)}이므로 ${neg(y2)} = ${neg(a)} × x, x = ${x2}`}]}}

/* 유형 2 · 식 활용. 목표: 1당 양이 바로 보이지 않는 상황에서 식을 세우고 값 구하기. 상황은 네 가지를 돌려요 */
const CTX=[
  {a:[60,70,80],n:[2,3],x2:[4,5,6],ux:'시간',uy:'km',give:(n,t)=>`<b>${n}</b>시간 동안 <b>${t}</b> km를 일정한 빠르기로 달리는 기차가 x시간 동안 달린 거리를 y km라 할 때`,askY:x=>`<b>${x}</b>시간 동안 달린 거리`,askX:y=>`<b>${y}</b> km를 달리는 데 걸리는 시간`,one:'1시간에 가는 거리'},
  {a:[4,5,6],n:[3,4],x2:[6,7,8],ux:'분',uy:'L',give:(n,t)=>`<b>${n}</b>분 동안 물 <b>${t}</b> L가 일정하게 나오는 호스에서 x분 동안 나온 물의 양을 y L라 할 때`,askY:x=>`<b>${x}</b>분 동안 나온 물의 양`,askX:y=>`물 <b>${y}</b> L가 나오는 데 걸리는 시간`,one:'1분에 나오는 물의 양'},
  {a:[8,12,15],n:[2,3,4],x2:[5,6,7],ux:'m',uy:'g',give:(n,t)=>`<b>${n}</b> m의 무게가 <b>${t}</b> g인 철사 x m의 무게를 y g이라 할 때`,askY:x=>`철사 <b>${x}</b> m의 무게`,askX:y=>`무게가 <b>${y}</b> g인 철사의 길이`,one:'1 m의 무게'},
  {a:[700,800,900],n:[2,3],x2:[4,5,6],ux:'권',uy:'원',give:(n,t)=>`<b>${n}</b>권에 <b>${t}</b>원인 공책 x권의 값을 y원이라 할 때`,askY:x=>`공책 <b>${x}</b>권의 값`,askX:y=>`<b>${y}</b>원으로 살 수 있는 공책의 수`,one:'1권의 값'}];
function useNums(seed){const r=R_(seed),C=CTX[(seed>>>0)%CTX.length],a=pick(r,C.a),n=pick(r,C.n),x2=pick(r,C.x2);return{C,a,n,x2,t:a*n,y2:a*x2}}
function ld2Goal(seed,hint){const{C,a,n,x2,t,y2}=useNums(seed);
  return{ptype:'prop:formula',title:`${C.give(n,t)}, x와 y 사이의 관계식을 구하고 ${josa(C.askY(x2),'을','를')} 구하시오.`,fig:null,finalQ:`${josa(C.askY(x2),'은','는')} 몇 ${C.uy}인가요?`,
    calc:{topic:'div',explain:`${C.one}: ${t} ÷ ${n} = <b>${a}</b>, 그래서 y = ${a}x. ${a} × ${x2} = <b>${y2}</b>예요.`},steps:[
    {q:'관계식 y = □x 에서 □에 알맞은 수는?',type:'num',ans:a,hint:hint||TRY_HINT,ok:`${C.one}: ${t} ÷ ${n} = ${a}, 그래서 y = ${a}x`},
    {q:`${josa(C.askY(x2),'은','는')}?`,type:'num',ans:y2,suffix:C.uy,hint:hint?`y = ${a}x에 x = ${x2}를 넣어요.`:TRY_HINT,ok:`y = ${a} × ${x2} = ${y2}`}]}}
function ld2S2(seed){const{C,t,n}=useNums(seed);return ld2Goal(seed,`먼저 ${C.one}를 구해요: ${t} ÷ ${n}`)}
function ld2Ex(seed){const r=R_(seed),a=pick(r,[4,5,6,7]),x=pick(r,[6,7,8,9]);
  return{ptype:'prop:formula',title:`한 권에 <b>${a}</b> cm 두께의 책 x권을 쌓은 전체 높이를 y cm라 할 때, <b>${x}</b>권의 전체 높이를 구하시오.`,fig:null,
    calc:{topic:'mul',explain:`${a} × ${x} = <b>${a*x}</b>예요.`},
    steps:exSteps(seed,a,x,'책이 2배면 높이도 2배<br>　→ <b>정비례</b>',`책 1권에 ${a} cm예요.`,'cm',`책이 1권 → ${x}권으로 <b>${x}배</b>, 높이도 ${a} → ${a*x}로 <b>${x}배</b>예요.`)}}
function ld2Rev(seed){const{C,a,n,x2,t,y2}=useNums(seed+3);
  return{ptype:'prop:formula',title:`${C.give(n,t)}, ${josa(C.askX(y2),'을','를')} 구하시오.`,fig:null,steps:[
    {q:`${josa(C.askX(y2),'은','는')}?`,type:'num',ans:x2,suffix:C.ux,hint:`이번에는 y(${C.uy})가 주어졌고, 구하는 것은 x(${C.ux})예요.`,ok:`y = ${a}x이므로 ${y2} = ${a} × x, x = ${x2}`}]}}

/* 차시 마무리에 한 문제만: 정비례가 아닌 관계. 보이는 수를 곱하기만 하면 틀려요 */
const ODD=[
  {give:(a,b,k)=>`사과 한 개에 <b>${a}</b>원이고, 봉투 값 <b>${b}</b>원을 따로 내요. 사과 <b>${k}</b>개를 사면 모두 <b>${a*k+b}</b>원일 때`,ask:m=>`사과 <b>${m}</b>개를 사면 모두 얼마인지`,fq:m=>`사과 ${m}개를 사면 모두 얼마인가요?`,a:[200,300],b:[100],u:'원',one:'사과 한 개 값',add:'봉투 값'},
  {give:(a,b,k)=>`택시 요금은 기본요금 <b>${b}</b>원에 1 km마다 <b>${a}</b>원씩 더 내요. <b>${k}</b> km를 가면 <b>${a*k+b}</b>원일 때`,ask:m=>`<b>${m}</b> km를 가면 요금은 얼마인지`,fq:m=>`${m} km를 가면 요금은 얼마인가요?`,a:[500,600],b:[3000,4000],u:'원',one:'1 km마다 더 내는 요금',add:'기본요금'},
  {give:(a,b,k)=>`물 <b>${b}</b> L가 들어 있는 물통에 1분마다 <b>${a}</b> L씩 물을 더 넣어요. <b>${k}</b>분 뒤 물이 <b>${a*k+b}</b> L일 때`,ask:m=>`<b>${m}</b>분 뒤 물은 몇 L인지`,fq:m=>`${m}분 뒤 물은 몇 L인가요?`,a:[3,4,5],b:[10,20],u:'L',one:'1분마다 넣는 물',add:'처음 들어 있던 물'}];
function ldOdd(seed){const r=R_(seed),O=ODD[(seed>>>0)%ODD.length],a=pick(r,O.a),b=pick(r,O.b),k=2,m=pick(r,[4,6]),ans=a*m+b,y1=a*k+b;
  return{ptype:'prop:formula',title:`${O.give(a,b,k)}, ${O.ask(m)} 구하시오.`,fig:null,finalQ:O.fq(m),steps:[
    {q:`x가 ${k}에서 ${m===4?'4로':'6으로'} ${m/k}배가 되면 y도 ${m/k}배가 되나요?`,type:'choice',choices:['아니요, 더해지는 값이 있어서 안 돼요','네, 정비례니까 돼요'],ans:'아니요, 더해지는 값이 있어서 안 돼요',hint:`${O.add}(${b}${O.u})은 늘 한 번만 더해져요.`,ok:`${O.add}이 더해져서 정비례가 아니에요.`},
    {q:O.fq(m),type:'num',ans,suffix:O.u,hint:`${y1} × ${m/k}로 계산하면 ${O.add}까지 ${m/k}배가 돼요. ${O.one} × ${m}에 ${O.add}을 한 번만 더해요.`,ok:`${a} × ${m} + ${b} = ${ans}`}]}}

/* 숫자 뒤 조사 맞추기: 12이에요 → 12예요, 3를 → 3을 (숫자를 읽었을 때 받침이 있는지로) */
const nj=s=>String(s).replace(/(\d)((?:<\/b>)?)(이에요|예요|으로|로|을|를|은|는|이|가)(?![가-힣])/g,(m,d,t,p)=>{const bat=/[013678]/.test(d),rl=/[178]/.test(d);
  const o=/요$/.test(p)?(bat?'이에요':'예요'):/로$/.test(p)?(bat&&!rl?'으로':'로'):/[을를]/.test(p)?(bat?'을':'를'):/[은는]/.test(p)?(bat?'은':'는'):(bat?'이':'가');return d+t+o});
const njProb=P=>{if(!P)return P;P.title=nj(P.title);if(P.finalQ)P.finalQ=nj(P.finalQ);P.steps.forEach(s=>{s.q=nj(s.q);if(s.hint)s.hint=nj(s.hint);if(s.ok)s.ok=nj(s.ok)});if(P.calc&&P.calc.explain)P.calc.explain=nj(P.calc.explain);return P};
const NJ=g=>seed=>njProb(g(seed));
const LADDER={
  1:{goal:NJ(ld1Goal),mix:NJ(ld1Mix),ex:NJ(ld1Ex),s2:[NJ(ld1S2)],rev:NJ(ld1Rev)},
  2:{goal:NJ(ld2Goal),ex:NJ(ld2Ex),s2:[NJ(ld2S2)],rev:NJ(ld2Rev)}};
const LADDER_ODD={label:'정비례가 맞는지 먼저 보기',gen:NJ(ldOdd),rescue:'곱하기 전에 <b>정비례가 맞는지</b> 먼저 봐요. 늘 한 번만 더해지는 값이 있으면 2배, 3배가 되지 않아요. 부엉 쌤의 봉투 장면을 다시 보고 오면 좋아요.'};

window.HG_LES=window.HG_LES||{};
window.HG_LES.prop={playApple,playBag,LADDER,LADDER_ODD,ldTab};
})();
