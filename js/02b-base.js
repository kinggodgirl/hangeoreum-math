/* [T90] 의미 바탕 다지기 — 계산 절차가 아니라 '뜻'을 아는지 보는 짧은 활동 (#base-칸id)
   칸: mult 곱셈적 추론(몇 배) · eqsign 등호의 의미 · fracmag 분수의 크기 · boxvar □를 쓴 식(T98). 개념 지도 js/02m-map.js의 'M' 칸과 짝.
   원칙(선생님 결정 2026-12-03): 뜻은 표·그림으로 주고 말은 짧게. 계산 없이 판단하는 과제, 틀린 풀이 찾기, 까닭 고르기.
   기록: DB._base[칸id] = { d 마지막으로 한 날, ok 한 번에 맞힌 수, n 문항 수, pass 통과한 날, t 시도 횟수 }
   새 칸을 더할 땐 TOPICS에 한 묶음(nm · short · n · need · gens)을 넣고, 지도에서 그 칸이 'M'인지 확인해요. */
(()=>{
'use strict';
const R=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const tbl=(xs,ys,xl,yl)=>`<div class="tablewrap" style="margin:8px 0"><table class="t"><tr><th>${xl||'x'}</th>${xs.map(v=>`<td>${v}</td>`).join('')}</tr><tr><th>${yl||'y'}</th>${ys.map(v=>`<td>${v}</td>`).join('')}</tr></table></div>`;
const bar=(len,lab,max)=>`<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="min-width:2.5em">${lab}</span><span style="display:inline-block;height:18px;border-radius:var(--r-xs);background:var(--accent);width:${Math.round(len/max*70)}%"></span></div>`;
const nameOf=k=>['㉮','㉯'][k];
/** 수 뒤 조사 맞추기: '8를' → '8을', '3가' → '3이', '13예요' → '13이에요' (끝자리 0·1·3·6·7·8은 받침이 있어요) */
const josa=str=>String(str).replace(/(\d)(을|를|이|가|은|는|과|와|이에요|예요|으로|로)(?![가-힣])/g,(m,d,p)=>{
  const bat='013678'.includes(d),rieul='178'.includes(d);
  const P={'을':['을','를'],'를':['을','를'],'이':['이','가'],'가':['이','가'],'은':['은','는'],'는':['은','는'],'과':['과','와'],'와':['과','와'],'이에요':['이에요','예요'],'예요':['이에요','예요']}[p];
  if(P)return d+(bat?P[0]:P[1]);
  return d+(bat&&!rieul?'으로':'로')});
const fixP=p=>{if(!p)return p;p.title=josa(p.title);p.steps.forEach(st=>{['q','hint','ok','ans'].forEach(k=>{if(typeof st[k]==='string')st[k]=josa(st[k])});if(st.choices)st.choices=st.choices.map(josa)});return p};
/** 보기 순서를 문제마다 돌려요(정답이 늘 첫째가 되지 않게) */
const rot=(a,r)=>{const k=Math.floor(r()*a.length);return a.slice(k).concat(a.slice(0,k))};

/* ── 곱셈적 추론(몇 배) 문제 6가지. 모두 { title, steps:[…], ptype } (js/01-core.js renderProblem 모양) ── */
const MULT=[
  /* 1. 막대: 몇 배인지 눈으로 */
  r=>{const a=R(r,2,4),k=R(r,2,4);
    return{ptype:'base:mult:bar',title:`<b>긴 막대는 짧은 막대의 몇 배일까요?</b>${bar(a,'짧은',a*k)}${bar(a*k,'긴',a*k)}`,
      steps:[{q:'몇 배인지 골라요.',type:'choice',choices:['2배','3배','4배','5배'],ans:k+'배',hint:'짧은 막대를 긴 막대 위에 차례로 놓는다고 생각해요. 몇 번 들어가나요?',ok:`짧은 막대가 ${k}번 들어가요. 그래서 ${k}배예요.`}]}},
  /* 2. 표 구별: 같은 수를 곱한 표 / 같은 수를 더한 표 */
  r=>{const a=R(r,2,5),d=R(r,2,4),xs=[1,2,3,4],mul=xs.map(x=>a*x),add=xs.map(x=>a+d*(x-1)+(d===a?1:0)),m=R(r,0,1);
    const T=m===0?[mul,add]:[add,mul];
    return{ptype:'base:mult:table',title:`<b>x가 2배, 3배가 될 때 y도 2배, 3배가 되는 표는 어느 것일까요?</b><div>㉮</div>${tbl(xs,T[0])}<div>㉯</div>${tbl(xs,T[1])}`,
      steps:[{q:'표를 골라요.',type:'choice',choices:['㉮','㉯'],ans:nameOf(m),hint:'x가 1에서 2로 2배가 될 때, y도 2배가 되는지 봐요. 같은 수만큼 늘어나는 것과는 달라요.',ok:`${nameOf(m)}는 x가 2배, 3배가 되면 y도 2배, 3배가 돼요. 다른 표는 y가 같은 수만큼씩 더해져요.`}]}},
  /* 3. 빈칸: 더하지 않고 곱하기 */
  r=>{const x1=R(r,2,3),k=R(r,2,4),x2=x1*k;let y1=R(r,3,6);if(y1+(x2-x1)===y1*k)y1++;   /* 더해도 곱해도 같은 수가 되는 경우는 피해요 */
    const ans=y1*k,addWrong=y1+(x2-x1);
    return{ptype:'base:mult:fill',title:`<b>x가 몇 배가 되면 y도 같은 배가 돼요. 빈칸에 알맞은 수는?</b>${tbl([x1,x2],[y1,'□'])}`,
      steps:[{q:'□에 들어갈 수를 써요.',type:'num',ans,hint:`x는 ${x1}에서 ${x2}로 <b>몇 배</b>가 됐나요? ${x2-x1}을 더하면 ${addWrong}이 되지만, 그건 '배'가 아니에요. y에도 같은 수를 곱해요.`,ok:`x가 ${k}배가 됐으니 y도 ${k}배. ${y1} × ${k} = ${ans}`}]}},
  /* 4. 틀린 풀이 찾기 + 까닭 고르기 */
  r=>{const x1=2,k=R(r,2,4),y1=R(r,4,7),x2=x1*k,good=y1*k,bad=y1+(x2-x1),who=R(r,0,1),N=['민수','지아'];
    const says=who===0?[good,bad]:[bad,good];
    return{ptype:'base:mult:who',title:`<b>x가 몇 배가 되면 y도 같은 배가 돼요.</b> x가 ${x1}일 때 y는 ${y1}이에요. x가 ${x2}일 때 y를 두 친구가 구했어요.<div style="margin:8px 0">${N[0]}: <b>${says[0]}</b><br>${N[1]}: <b>${says[1]}</b></div>`,
      steps:[{q:'누가 맞았을까요?',type:'choice',choices:N,ans:N[who],hint:`x는 ${x1}에서 ${x2}로 몇 배가 됐는지 먼저 봐요.`,ok:`x가 ${k}배가 됐으니 y도 ${k}배인 ${good}이에요.`},
        {q:'틀린 친구는 어떻게 생각했을까요?',type:'choice',choices:[`x가 ${x2-x1}만큼 늘어서 y에도 ${x2-x1}을 더했어요`,`x가 ${k}배가 돼서 y에도 ${k}를 곱했어요`],ans:`x가 ${x2-x1}만큼 늘어서 y에도 ${x2-x1}을 더했어요`,hint:`${bad}는 ${y1}에 얼마를 더한 수인지 봐요.`,ok:"'얼마만큼 늘었나'가 아니라 '몇 배가 됐나'를 봐야 해요."}]}},
  /* 5. 거꾸로: 절반이 되면 */
  r=>{const k=R(r,2,5);
    return{ptype:'base:mult:half',title:`<b>y는 언제나 x의 ${k}배예요.</b> x가 절반으로 줄면 y는 어떻게 될까요?`,
      steps:[{q:'알맞은 것을 골라요.',type:'choice',choices:['y도 절반이 돼요','y는 그대로예요',`y는 ${k}만큼 줄어요`],ans:'y도 절반이 돼요',hint:`x가 4이면 y는 ${4*k}, x가 2이면 y는 ${2*k}예요. 비교해 봐요.`,ok:`x가 절반이면 y도 절반이에요. 몇 배, 몇 분의 몇이 함께 움직여요.`}]}},
  /* 6. 상황: 같은 묶음이 몇 개 */
  r=>{const a=R(r,3,6),n1=R(r,2,3),k=R(r,2,3),n2=n1*k,ans=a*n2;
    return{ptype:'base:mult:pack',title:`<b>똑같은 상자 ${n1}개에 사탕이 모두 ${a*n1}개 들어 있어요.</b> 같은 상자 ${n2}개에는 사탕이 모두 몇 개일까요?`,
      steps:[{q:'사탕 수를 써요.',type:'num',ans,suffix:'개',hint:`상자가 ${n1}개에서 ${n2}개로 몇 배가 됐나요? 사탕도 같은 배가 돼요.`,ok:`상자가 ${k}배가 됐으니 사탕도 ${k}배. ${a*n1} × ${k} = ${ans}`}]}},
];

/* ── [T98] 등호의 의미: '답을 쓰라는 표시'가 아니라 '양쪽 값이 같다' ── */
const fr=(n,d)=>`<span class="frs"><span>${n}</span><span>${d}</span></span>`;
const pan=(l,r2)=>`<div style="display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:10px 0;font-size:var(--fs-18)"><span style="padding:6px 12px;border-bottom:4px solid var(--ink);border-radius:var(--r-xs)">${l}</span><b>⚖️</b><span style="padding:6px 12px;border-bottom:4px solid var(--ink);border-radius:var(--r-xs)">${r2}</span></div>`;
const EQS=[
  /* 1. □가 오른쪽 가운데: 8 + 4 = □ + 5 */
  r=>{const a=R(r,5,9),b=R(r,3,7),c=R(r,2,a+b-2),ans=a+b-c;
    return{ptype:'base:eqsign:mid',title:`<b>□에 알맞은 수는?</b><div style="font-size:var(--fs-20);margin:10px 0;text-align:center">${a} + ${b} = □ + ${c}</div>`,
      steps:[{q:'□에 들어갈 수를 써요.',type:'num',ans,hint:`= 는 '양쪽 값이 같다'는 뜻이에요. 왼쪽은 ${a+b}예요. 오른쪽도 ${a+b}가 되려면 □는?`,ok:`왼쪽이 ${a+b}이니까 □ + ${c} = ${a+b}, □ = ${ans}예요.`}]}},
  /* 2. 거꾸로 쓴 등식도 옳을까 */
  r=>{const a=R(r,2,8),b=R(r,2,8),t=R(r,0,1),rhs=t?a+b:a+b+R(r,1,3);
    return{ptype:'base:eqsign:flip',title:`<b>이 식은 옳을까요?</b><div style="font-size:var(--fs-20);margin:10px 0;text-align:center">${rhs} = ${a} + ${b}</div>`,
      steps:[{q:'골라요.',type:'choice',choices:['옳아요','틀려요'],ans:t?'옳아요':'틀려요',hint:`답이 꼭 오른쪽에 있어야 하는 건 아니에요. 양쪽 값이 같은지만 봐요. ${a} + ${b}는 얼마인가요?`,ok:t?`${a} + ${b} = ${a+b}이니까 양쪽이 같아요. 옳아요.`:`${a} + ${b} = ${a+b}이고 왼쪽은 ${rhs}예요. 양쪽이 달라서 틀려요.`}]}},
  /* 3. 저울: 양쪽이 같아요 */
  r=>{const a=R(r,3,9),b=R(r,3,9),c=R(r,2,a+b-2),ans=a+b-c;
    return{ptype:'base:eqsign:scale',title:`<b>저울이 평평해요. □에 알맞은 수는?</b>${pan(`${a} + ${b}`,`${c} + □`)}`,
      steps:[{q:'□에 들어갈 수를 써요.',type:'num',ans,hint:`저울이 평평하면 양쪽 무게가 같아요. 왼쪽은 ${a+b}예요.`,ok:`${c} + ${ans} = ${a+b}. 양쪽이 같아요.`}]}},
  /* 4. 틀린 풀이 찾기 + 까닭 */
  r=>{const a=R(r,4,8),b=R(r,2,6),c=R(r,2,a-1),good=a+b-c,bad=a+b,who=R(r,0,1),N=['민수','지아'],says=who===0?[good,bad]:[bad,good];
    return{ptype:'base:eqsign:who',title:`<b>${a} + ${b} = □ + ${c}</b>에서 □를 두 친구가 구했어요.<div style="margin:8px 0">${N[0]}: <b>${says[0]}</b><br>${N[1]}: <b>${says[1]}</b></div>`,
      steps:[{q:'누가 맞았을까요?',type:'choice',choices:N,ans:N[who],hint:`□에 넣어 오른쪽을 계산해 봐요. 왼쪽 ${a+b}와 같아지나요?`,ok:`□ = ${good}이면 ${good} + ${c} = ${a+b}. 양쪽이 같아요.`},
        {q:'틀린 친구는 어떻게 생각했을까요?',type:'choice',choices:rot(['= 뒤에는 앞의 계산 답을 쓴다고 생각했어요','양쪽 값이 같아야 한다고 생각했어요'],r),ans:'= 뒤에는 앞의 계산 답을 쓴다고 생각했어요',hint:`${bad}는 ${a} + ${b}의 답이에요.`,ok:"= 는 '답을 써라'가 아니라 '양쪽이 같다'는 뜻이에요."}]}},
  /* 5. 등호의 뜻 고르기 */
  r=>{const a=R(r,2,6),b=R(r,2,6);
    return{ptype:'base:eqsign:mean',title:`<b>${a} × ${b} = ${a*b}</b>에서 = 는 무슨 뜻일까요?`,
      steps:[{q:'알맞은 것을 골라요.',type:'choice',choices:rot(['양쪽의 값이 같아요','이제 답을 써요','오른쪽이 더 커요'],r),ans:'양쪽의 값이 같아요',hint:`${a*b} = ${a} × ${b}라고 거꾸로 써도 옳아요. 그렇다면 = 는 어떤 뜻일까요?`,ok:'= 는 양쪽의 값이 같다는 뜻이에요. 그래서 거꾸로 써도 옳아요.'}]}},
  /* 6. 이어 쓴 등식의 잘못 */
  r=>{const a=R(r,2,6),b=R(r,2,6),k=R(r,2,3),s2=a+b;
    return{ptype:'base:eqsign:chain',title:`<b>'${a}에 ${b}를 더하고 ${k}를 곱하기'</b>를 이렇게 썼어요.<div style="font-size:var(--fs-18);margin:10px 0;text-align:center">${a} + ${b} = ${s2} × ${k} = ${s2*k}</div>`,
      steps:[{q:'이 식은 옳을까요?',type:'choice',choices:['옳아요','틀려요'],ans:'틀려요',hint:`= 로 이어진 것은 모두 값이 같아야 해요. ${a} + ${b}와 ${s2} × ${k}는 같나요?`,ok:`${a} + ${b} = ${s2}인데 ${s2} × ${k} = ${s2*k}예요. 값이 달라서 = 로 이으면 안 돼요. 따로 나눠 써요.`}]}},
];
/* ── [T98] 분수의 크기: 분모가 크면 조각이 작아요 ── */
const fbar=(n,d,lab)=>`<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="min-width:1.5em">${lab}</span><span style="display:flex;width:72%;height:20px;border:2px solid var(--ink);border-radius:var(--r-xs);overflow:hidden">${Array.from({length:d},(_,i)=>`<span style="flex:1;border-right:${i<d-1?'1px solid var(--ink)':'0'};background:${i<n?'var(--accent)':'transparent'}"></span>`).join('')}</span></div>`;
const FRS=[
  /* 1. 막대 그림으로 비교 */
  r=>{let a,b,c,d;do{b=R(r,3,8);d=R(r,3,8);a=R(r,1,b-1);c=R(r,1,d-1)}while(a*d===b*c||b===d);
    const big=a*d>b*c?'㉮':'㉯';
    return{ptype:'base:fracmag:bar',title:`<b>칠한 부분이 더 큰 것은 어느 쪽일까요?</b>${fbar(a,b,'㉮')}${fbar(c,d,'㉯')}<div class="muted">㉮ ${fr(a,b)} · ㉯ ${fr(c,d)}</div>`,
      steps:[{q:'골라요.',type:'choice',choices:['㉮','㉯'],ans:big,hint:'두 막대는 길이가 같아요. 칠한 길이를 눈으로 비교해 봐요.',ok:`${big}의 칠한 부분이 더 길어요.`}]}},
  /* 2. 단위분수: 분모가 크면 더 작아요 */
  r=>{const a=R(r,2,5),b=a+R(r,2,5);
    return{ptype:'base:fracmag:unit',title:`<b>${fr(1,a)}, ${fr(1,b)} 중 더 큰 수는?</b><div class="muted">피자 한 판을 ${a}명이 나눌 때와 ${b}명이 나눌 때를 떠올려요.</div>`,
      steps:[{q:'골라요.',type:'choice',choices:rot([`1/${a}`,`1/${b}`],r),ans:`1/${a}`,hint:`똑같이 나누는 사람이 많을수록 한 조각은 어떻게 될까요?`,ok:`${a}명이 나누면 한 조각이 더 커요. 분모가 작을수록 단위분수는 커요.`}]}},
  /* 3. 절반과 비교 */
  r=>{let n,d;do{d=R(r,5,11);n=R(r,1,d-1)}while(n*2===d);const big=n*2>d;
    return{ptype:'base:fracmag:half',title:`<b>이 분수를 ${fr(1,2)}과 비교하면?</b><div style="margin:6px 0">${fr(n,d)}</div>${fbar(n,d,'')}`,
      steps:[{q:'골라요.',type:'choice',choices:['1/2보다 커요','1/2보다 작아요'],ans:big?'1/2보다 커요':'1/2보다 작아요',hint:`${n}조각을 두 번 모으면 ${2*n}조각이에요. 한 판(${d}조각)보다 많나요?`,ok:`${n}조각을 두 번 모으면 ${2*n}조각, 한 판(${d}조각)보다 ${big?'많아요. 그래서 절반보다 커요':'적어요. 그래서 절반보다 작아요'}.`}]}},
  /* 4. 1보다 큰가 */
  r=>{const d=R(r,3,8),t=R(r,0,2),n=t===0?d-R(r,1,2):t===1?d:d+R(r,1,3);
    const ans=t===0?'1보다 작아요':t===1?'1과 같아요':'1보다 커요';
    return{ptype:'base:fracmag:one',title:`<b>이 분수를 1과 비교하면?</b><div style="margin:6px 0">${fr(n,d)}</div><div class="muted">한 판을 ${d}조각으로 나눈 것 중 ${n}조각이에요.</div>`,
      steps:[{q:'골라요.',type:'choice',choices:['1보다 작아요','1과 같아요','1보다 커요'],ans,hint:`한 판이 ${d}조각이에요. ${n}조각은 한 판보다 많나요?`,ok:t===1?`${d}조각이면 딱 한 판이에요.`:`한 판은 ${d}조각이에요. ${n}조각은 한 판보다 ${t===0?'적어요':'많아요'}.`}]}},
  /* 5. 분모가 같으면 / 분자가 같으면 */
  r=>{const n=R(r,2,4),a=n+R(r,1,3),b=a+R(r,2,4);
    return{ptype:'base:fracmag:samenum',title:`<b>${fr(n,a)}, ${fr(n,b)} 중 더 큰 수는?</b><div class="muted">둘 다 ${n}조각이에요. 한 조각의 크기를 생각해요.</div>`,
      steps:[{q:'골라요.',type:'choice',choices:rot([`${n}/${a}`,`${n}/${b}`],r),ans:`${n}/${a}`,hint:`${a}조각으로 나눈 한 조각과 ${b}조각으로 나눈 한 조각 중 어느 것이 클까요?`,ok:`조각 수(분자)가 같으면 한 조각이 큰 쪽이 커요. ${fr(n,a)} 쪽이 더 커요.`}]}},
  /* 6. 틀린 생각 찾기 + 까닭 */
  r=>{const a=R(r,2,4),b=a+R(r,2,4);
    return{ptype:'base:fracmag:who',title:`민수가 말했어요. <b>"${b}가 ${a}보다 크니까 ${fr(1,b)} 이 ${fr(1,a)} 보다 커요."</b>`,
      steps:[{q:'민수 말은 옳을까요?',type:'choice',choices:['옳아요','틀려요'],ans:'틀려요',hint:`${b}조각으로 나눈 한 조각과 ${a}조각으로 나눈 한 조각을 떠올려요.`,ok:`${fr(1,a)} 쪽이 더 커요.`},
        {q:'민수는 어떻게 잘못 생각했을까요?',type:'choice',choices:rot(['분모가 크면 분수도 크다고 생각했어요','분자가 같은 것을 못 봤어요'],r),ans:'분모가 크면 분수도 크다고 생각했어요',hint:'분모는 몇 조각으로 나눴는지예요.',ok:'분모가 크면 더 잘게 나눈 거라서 한 조각은 작아져요.'}]}},
];
/* ── [T98] □를 쓴 식: □는 아직 모르는 수, 같은 □는 같은 수 ── */
const BOX=[
  /* 1. 문장을 식으로 */
  r=>{const a=R(r,3,9),t=a+R(r,5,12),C=['□ + '+a+' = '+t,a+' + '+t+' = □','□ - '+a+' = '+t];
    return{ptype:'base:boxvar:say',title:`<b>"어떤 수에 ${a}를 더하면 ${t}예요."</b> 어떤 수를 □로 하여 식으로 나타내면?`,
      steps:[{q:'알맞은 식을 골라요.',type:'choice',choices:rot(C,r),ans:C[0],hint:'어떤 수 = □. □에 무엇을 했나요? 그 결과가 얼마인가요?',ok:`□에 ${a}를 더한 것이 ${t}이니까 □ + ${a} = ${t}예요.`}]}},
  /* 2. 같은 □는 같은 수 */
  r=>{const a=R(r,3,9);
    return{ptype:'base:boxvar:same',title:`<b>□ + □ = ${2*a}</b><div class="muted">같은 식 안의 □에는 같은 수가 들어가요.</div>`,
      steps:[{q:'□에 들어갈 수를 써요.',type:'num',ans:a,hint:`같은 수 두 개를 더해 ${2*a}가 되려면?`,ok:`${a} + ${a} = ${2*a}예요.`}]}},
  /* 3. 바뀌는 양을 □로 */
  r=>{const a=R(r,3,8),C=[`${a} × □`,`${a} + □`,`□ ÷ ${a}`];
    return{ptype:'base:boxvar:qty',title:`<b>한 봉지에 사탕이 ${a}개씩 있어요.</b> 봉지가 □개일 때 사탕은 모두 몇 개일까요?`,
      steps:[{q:'알맞은 식을 골라요.',type:'choice',choices:rot(C,r),ans:C[0],hint:`봉지가 2개면 ${a} × 2, 3개면 ${a} × 3이에요. 봉지 수를 □로 바꿔요.`,ok:`봉지 수가 □이면 사탕은 ${a} × □개예요. □에 어떤 수를 넣어도 맞아요.`}]}},
  /* 4. 표에서 규칙을 □로 */
  r=>{const a=R(r,3,7),xs=[1,2,3],C=[`□ × ${a}`,`□ + ${a-1}`,`□ × ${a+1}`];
    return{ptype:'base:boxvar:table',title:`<b>상자 수가 □일 때 연필 수를 식으로 나타내면?</b>${tbl(xs,xs.map(x=>x*a),'상자','연필')}`,
      steps:[{q:'알맞은 식을 골라요.',type:'choice',choices:rot(C,r),ans:C[0],hint:'세 칸 모두에 맞아야 해요. 상자 2개, 3개에도 넣어 봐요.',ok:`상자 1, 2, 3개에 모두 ${a}를 곱하면 연필 수예요. 그래서 □ × ${a}.`}]}},
  /* 5. 덧셈을 되돌려 □ 찾기(뜻: 무엇을 더하면) */
  r=>{const a=R(r,4,9),b=R(r,3,9);
    return{ptype:'base:boxvar:undo',title:`<b>□ − ${a} = ${b}</b><div class="muted">□에서 ${a}를 뺐더니 ${b}가 됐어요.</div>`,
      steps:[{q:'□에 들어갈 수를 써요.',type:'num',ans:a+b,hint:`빼기 전으로 되돌리려면 ${b}에 ${a}를 어떻게 할까요?`,ok:`${b}에 ${a}를 다시 더하면 ${a+b}. 넣어 보면 ${a+b} − ${a} = ${b} 맞아요.`}]}},
  /* 6. 틀린 풀이 + 까닭 */
  r=>{const a=R(r,2,5),b=a+R(r,3,8),good=a+b,bad=b-a,who=R(r,0,1),N=['민수','지아'],says=who===0?[good,bad]:[bad,good];
    return{ptype:'base:boxvar:who',title:`<b>□ − ${a} = ${b}</b>에서 □를 두 친구가 구했어요.<div style="margin:8px 0">${N[0]}: <b>${says[0]}</b><br>${N[1]}: <b>${says[1]}</b></div>`,
      steps:[{q:'누가 맞았을까요?',type:'choice',choices:N,ans:N[who],hint:'구한 수를 □에 넣어 식이 맞는지 봐요.',ok:`${good} − ${a} = ${b}. 맞아요.`},
        {q:'틀린 친구는 어떻게 했을까요?',type:'choice',choices:rot([`식에 보이는 −를 그대로 따라 ${b} − ${a}를 했어요`,`${b}에 ${a}를 더했어요`],r),ans:`식에 보이는 −를 그대로 따라 ${b} − ${a}를 했어요`,hint:`${bad}는 ${b} − ${a}예요.`,ok:'□를 찾을 땐 □에 한 일을 거꾸로 되돌려요. 구한 뒤 넣어 확인해요.'}]}},
];
const TOPICS={
  mult:{nm:'몇 배일까? (곱셈적 추론)',short:'몇 배일까?',n:6,need:5,gens:MULT,why:'정비례, 중심각과 호의 바탕이에요.'},
  eqsign:{nm:'= 는 무슨 뜻일까? (등호의 의미)',short:'= 는 무슨 뜻일까?',n:6,need:5,gens:EQS,why:'방정식과 등식의 성질의 바탕이에요.'},
  fracmag:{nm:'어느 분수가 더 클까? (분수의 크기)',short:'어느 분수가 더 클까?',n:6,need:5,gens:FRS,why:'수직선에 수 나타내기, 유리수의 대소의 바탕이에요.'},
  boxvar:{nm:'□는 어떤 수일까? (□를 쓴 식)',short:'□는 어떤 수일까?',n:6,need:5,gens:BOX,why:'문자로 식 나타내기와 방정식의 바탕이에요.'},
};

/* ── 기록(화면 없이) ── */
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:null;
function has(id){return!!TOPICS[id]}
function passed(dbObj,id){const b=obj(obj(dbObj)&&dbObj._base);return!!(b&&obj(b[id])&&b[id].pass)}
/** 한 판을 마쳤을 때. need개 이상 한 번에 맞히면 통과 */
function record(dbObj,id,ok,n,d){
  const T=TOPICS[id];if(!T||!obj(dbObj))return false;
  dbObj._base=obj(dbObj._base)||{};
  const b=obj(dbObj._base[id])||{};
  b.d=d;b.ok=ok;b.n=n;b.t=(Number(b.t)||0)+1;
  const pass=ok>=T.need;
  if(pass&&!b.pass)b.pass=d;
  dbObj._base[id]=b;
  return pass;
}
/** 문제 한 개 만들기(검사·교사 화면에서 다시 열어 볼 때도 써요) */
function make(id,k,seed){const T=TOPICS[id];return T&&T.gens[k]&&typeof mulberry==='function'?fixP(T.gens[k](mulberry(seed))):null}

/* ── 화면 ── */
function view(id){
  const T=TOPICS[id],app=/** @type {any} */(document.querySelector('#app'));
  if(!T||!app){if(typeof location==='object')location.hash='#home';return}
  const cr=/** @type {any} */(document.querySelector('#crumbs'));
  if(cr)cr.innerHTML=`<span class="sep">›</span><span>바탕 다지기</span>`;
  const day=typeof today==='function'?today():'',seed0=typeof newSeed==='function'?newSeed():7;
  const last=obj(DB._last),backHref=last&&last.id?'#'+last.id+(/^(concept|steps|practice)$/.test(last.tab)?'-'+last.tab:''):'#home';   /* [T102] 하던 탭으로 */
  let k=0,ok=0;
  app.innerHTML=`<div class="ct-head"><div class="ct-head-top"><span class="ct-brand-tag">🌱 바탕 다지기</span>${last&&last.id?`<a class="chip" href="${backHref}">← 하던 공부로 돌아가기</a>`:''}</div><div class="ct-title-row"><h1>${T.short}</h1></div></div><div id="bsBody"></div>`;
  const body=/** @type {any} */(document.querySelector('#bsBody'));
  const draw=()=>{
    if(k>=T.n){finish();return}
    const seed=(seed0+k*37)%99999+1,prob=fixP(T.gens[k%T.gens.length](mulberry(seed)));
    body.innerHTML=`<div class="ct-chk-bar"><b>${T.short}</b><span>${k+1} / ${T.n}</span></div><div class="ct-card" id="bsHost"></div>`;
    renderProblem(document.querySelector('#bsHost'),prob,{mode:'steps',visual:true,onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{
      const first=good&&wrongs===0;if(first)ok++;
      if(typeof logAttempt==='function')logAttempt({lesson:'base',kind:'practice',good,wrongs,mode,gen:'base:'+id+':'+(k%T.gens.length),seed,ptype:prob.ptype,stepWrongs,revealed});
      const nb=document.createElement('button');nb.type='button';nb.className='btn primary';
      nb.textContent=k+1<T.n?'다음 →':'결과 보기 →';nb.onclick=()=>{k++;draw()};
      box.appendChild(nb);
    }});
  };
  const finish=()=>{
    const pass=record(DB,id,ok,T.n,day);
    if(typeof save==='function')save();
    if(pass&&typeof award==='function')award(10,'base:'+id,'바탕을 다졌어요');
    body.innerHTML=`<div class="ct-card"><div class="feedback ${pass?'ok':''}"><b>${pass?'🌱 바탕을 다졌어요!':'조금만 더 해 봐요'}</b><br>${T.n}문제 중 ${ok}문제를 한 번에 맞혔어요.${pass?'':` ${T.need}문제를 한 번에 맞히면 통과예요.`}</div>
      <div class="next-row" style="justify-content:flex-start">${pass?`<a class="btn primary" href="${backHref}">하던 공부로 돌아가기 →</a>`:`<button type="button" class="btn primary" id="bsAgain">한 번 더 하기 →</button><a class="btn ghost" href="${backHref}">돌아가기</a>`}</div></div>`;
    const ag=/** @type {any} */(document.querySelector('#bsAgain'));if(ag)ag.onclick=()=>view(id);
  };
  draw();
}
/** 교사 화면용: 학생 기록에서 의미 바탕 상태 {칸id:{pass, ok, n, t}} */
function summary(dbObj){const b=obj(obj(dbObj)&&dbObj._base)||{},out={};Object.keys(TOPICS).forEach(id=>{if(obj(b[id]))out[id]=b[id]});return out}
window.HG_BASE={TOPICS,has,passed,record,make,view,summary};
})();
