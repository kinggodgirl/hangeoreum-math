/* [T90] 의미 바탕 다지기 — 계산 절차가 아니라 '뜻'을 아는지 보는 짧은 활동 (#base-칸id)
   첫 칸: mult 곱셈적 추론(몇 배). 정비례·중심각과 호의 바탕이에요(개념 지도 js/02m-map.js의 'M' 칸).
   원칙(선생님 결정 2026-12-03): 뜻은 표·그림으로 주고 말은 짧게. 계산 없이 판단하는 과제, 틀린 풀이 찾기, 까닭 고르기.
   기록: DB._base[칸id] = { d 마지막으로 한 날, ok 한 번에 맞힌 수, n 문항 수, pass 통과한 날, t 시도 횟수 }
   새 칸을 더할 땐 TOPICS에 한 묶음(nm · short · n · need · gens)을 넣고, 지도에서 그 칸이 'M'인지 확인해요. */
(()=>{
'use strict';
const R=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const tbl=(xs,ys,xl,yl)=>`<div class="tablewrap" style="margin:8px 0"><table class="t"><tr><th>${xl||'x'}</th>${xs.map(v=>`<td>${v}</td>`).join('')}</tr><tr><th>${yl||'y'}</th>${ys.map(v=>`<td>${v}</td>`).join('')}</tr></table></div>`;
const bar=(len,lab,max)=>`<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="min-width:2.5em">${lab}</span><span style="display:inline-block;height:18px;border-radius:var(--r-xs);background:var(--accent);width:${Math.round(len/max*70)}%"></span></div>`;
const nameOf=k=>['㉮','㉯'][k];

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
const TOPICS={
  mult:{nm:'몇 배일까? (곱셈적 추론)',short:'몇 배일까?',n:6,need:5,gens:MULT,why:'정비례, 중심각과 호의 바탕이에요.'},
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
function make(id,k,seed){const T=TOPICS[id];return T&&T.gens[k]&&typeof mulberry==='function'?T.gens[k](mulberry(seed)):null}

/* ── 화면 ── */
function view(id){
  const T=TOPICS[id],app=/** @type {any} */(document.querySelector('#app'));
  if(!T||!app){if(typeof location==='object')location.hash='#home';return}
  const cr=/** @type {any} */(document.querySelector('#crumbs'));
  if(cr)cr.innerHTML=`<span class="sep">›</span><span>바탕 다지기</span>`;
  const day=typeof today==='function'?today():'',seed0=typeof newSeed==='function'?newSeed():7;
  const last=obj(DB._last),backHref=last&&last.id?'#'+last.id:'#home';
  let k=0,ok=0;
  app.innerHTML=`<div class="ct-head"><div class="ct-head-top"><span class="ct-brand-tag">🌱 바탕 다지기</span></div><div class="ct-title-row"><h1>${T.short}</h1></div></div><div id="bsBody"></div>`;
  const body=/** @type {any} */(document.querySelector('#bsBody'));
  const draw=()=>{
    if(k>=T.n){finish();return}
    const seed=(seed0+k*37)%99999+1,prob=T.gens[k%T.gens.length](mulberry(seed));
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
