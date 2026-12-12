/* [T149] 시작점 찾기 2판: 맞았는지 + 얼마나 자동으로 풀었는지 (HG_DIAG)
   근거(설계안 문서, 선생님께 2026-12-12 보여 드림):
     · 연산 유창성 = 정확성 + 효율(속도) + 유연성. 기본 사실 자동화는 한 사실을 3초 안에 (Kling & Bay-Williams 2014, NCTM)
     · 정답과 응답시간을 함께 보는 적응형 연산 연습(Math Garden, Maris & van der Maas 2012 · Coomans 외 2016)
     · 학생마다 '숫자를 누르는 속도'를 먼저 재고 그보다 빠른 목표를 주지 않기(Rocket Math 쓰기 속도 검사)
   규칙(하위권 학생이 시간 때문에 불리하지 않게):
     1. 시간은 정답을 오답으로 바꾸지 않고, 단계 잠금(unlock)도 바꾸지 않아요. 바뀌는 것은 결과 묶음과 복습 간격뿐.
     2. 손풀기 2문제(보이는 수 그대로 누르기)로 한 번 누르는 시간 k를 재요. 생각 시간 = 걸린 시간 − (누를 횟수 × k).
     3. 화면을 떠났거나 기준의 6배보다 오래 걸린 문제는 시간을 '모름'으로 빼요.
     4. 적응형: 맞히면 그 주제 다음 단계, 처음 틀리면 같은 단계 새 숫자로 한 번 더, 같은 주제 두 번째 틀림·'모르겠어요'면 그 주제 멈춤.
     5. 세 갈래: bad 흔들림(두 번 틀림·모르겠어요) · slow 빠르게 다지기(다 맞았지만 맞힌 문제의 절반 이상이 기준보다 느림, 또는 한 번 틀린 뒤 고쳐 맞힘) · ok 탄탄.
     6. 화면에 초시계·초는 보이지 않아요.
   기록: DB._calcDiag = {d, res, lvRes, plan(흔들림만, 예전과 같은 뜻), v:2, flu{주제:'bad'|'slow'|'ok'}, slow[주제], t{주제:[생각 ms]}, k 한 번 누르는 ms, n 문항 수}
   기존 파일에는 js/05-calc-drill.js viewCalcStart 첫 줄 훅 하나만. 규칙 검사: tests/checks/T149-diag.mjs */
(()=>{
'use strict';
const W=/** @type {any} */(window);
/* 주제 순서와 주제마다 내는 단계(예전 시작점 찾기와 같아요) */
/** @type {[string, number[]][]} */
const TOPICS=[['add',[1]],['add2',[2]],['facts',[1,2,3]],['div',[1,2]],['order',[1,2]],['fracbase',[1,2]]];
const ORDER=TOPICS.map(x=>x[0]);
/* 생각 시간 기준(ms). 3초는 기본 사실 자동화 기준, 나머지는 출발값(반 기록이 쌓이면 다시 맞춰요) */
const LIMIT={add:{1:3000,2:3000,3:5000},add2:{1:6000,2:10000,3:10000},facts:{1:3000,2:3000,3:3000},div:{1:5000,2:5000,3:10000},order:{1:15000,2:15000,3:20000},fracbase:{1:15000,2:15000,3:20000}};
const AWAY_X=6,K_DEF=700,K_MIN=250,K_MAX=2500;

/* ── 화면 없는 규칙 ── */
const limitOf=(tid,lv)=>(LIMIT[tid]&&LIMIT[tid][lv])||10000;
/** 한 번 누르는 시간: 손풀기 [{ms, presses}]의 평균, 너무 작거나 크면 잘라요 */
function keyMs(warm){const v=(warm||[]).filter(w=>w&&w.ms>0&&w.presses>0).map(w=>w.ms/w.presses);
  if(!v.length)return K_DEF;return Math.round(Math.min(K_MAX,Math.max(K_MIN,v.reduce((a,b)=>a+b,0)/v.length)))}
/** 답을 넣는 데 누를 횟수: 보기 고르기는 1번, 수는 글자 수 + 확인 1번 */
const presses=q=>q&&q.type==='choice'?1:String(q&&q.ans!=null?q.ans:'').replace(/^-/,'').length+1;
/** 생각 시간(ms). 화면을 떠났거나 너무 오래면 null(시간 모름) */
function think(ms,q,k,away){if(away||!(ms>0))return null;const t=Math.max(0,Math.round(ms-presses(q)*k));return t>limitOf(q.tid,q.lv)*AWAY_X?null:t}
/** 다음에 낼 문제 {tid, lv} 또는 null(끝). log = [{tid, lv, ok, skip}] */
function next(log){log=log||[];
  for(const[tid,lvs]of TOPICS){const es=log.filter(e=>e.tid===tid);
    if(es.some(e=>e.skip)||es.filter(e=>!e.ok).length>=2)continue;
    const passed=new Set(es.filter(e=>e.ok).map(e=>e.lv)),lv=lvs.find(l=>!passed.has(l));
    if(lv!=null)return{tid,lv}}
  return null}
/** 주제마다 갈래. log 항목의 t = 생각 시간(null이면 모름) */
function classify(log){const out={};
  for(const tid of ORDER){const es=(log||[]).filter(e=>e.tid===tid);if(!es.length)continue;
    const wrong=es.filter(e=>!e.ok).length;
    if(es.some(e=>e.skip)||wrong>=2){out[tid]='bad';continue}
    if(wrong===1){out[tid]='slow';continue}
    const tv=es.filter(e=>e.ok&&e.t!=null),slow=tv.filter(e=>e.t>limitOf(tid,e.lv)).length;
    out[tid]=tv.length&&slow*2>=tv.length?'slow':'ok'}
  return out}
/** 주제마다 단계별 마지막 결과 {주제:{단계:맞음}} */
function lvResOf(log){const o={};(log||[]).forEach(e=>{(o[e.tid]=o[e.tid]||{})[e.lv]=!!e.ok});return o}
/** 기록 한 덩어리 만들기(화면 없음) */
function result(log,k,d){const flu=classify(log),res={},t={};
  ORDER.forEach(id=>{if(flu[id])res[id]=flu[id]!=='bad'});
  (log||[]).forEach(e=>{if(e.ok&&e.t!=null)(t[e.tid]=t[e.tid]||[]).push(e.t)});
  return{d,res,lvRes:lvResOf(log),plan:ORDER.filter(id=>flu[id]==='bad'),v:2,flu,slow:ORDER.filter(id=>flu[id]==='slow'),t,k,n:(log||[]).length}}
/** 주제 기록에 반영: 잠금은 정답만으로(예전 규칙 그대로), 시간은 복습 간격만 (탄탄 이틀 뒤 · 빠르게 다지기 내일) */
function apply(R,stateOf,lvN,dayAfter){ORDER.forEach(id=>{const f=R.flu[id];if(!f)return;const s=stateOf(id),lr=R.lvRes[id]||{};
  if(f==='bad'){if(lr[1]&&!lr[2]&&!lr[3])s.unlock=Math.max(s.unlock,2);else if(lr[1]&&lr[2]&&lr[3]===false)s.unlock=lvN(id);return}
  s.unlock=lvN(id);
  if(f==='ok'){if(!s.due){s.box=Math.max(NUM(s.box),1);s.due=dayAfter(2)}return}
  const tm=dayAfter(1);s.box=Math.max(NUM(s.box),1);if(!s.due||s.due>tm)s.due=tm})}
function NUM(x){return typeof x==='number'&&isFinite(x)?x:0}

/* ── 화면 ── */
const WHY={add:'10 만들기는 모든 계산의 바탕이에요.',add2:'두 자리 계산은 넓이와 겉넓이를 더할 때 꼭 필요해요.',facts:'곱셈구구가 빨라지면 다른 계산이 훨씬 쉬워져요.',div:'나눗셈은 곱셈을 거꾸로 하는 거예요.',order:'계산 순서를 알면 긴 식도 풀 수 있어요.',fracbase:'뿔과 구의 부피에 분수가 나와요.'};
const nm=id=>(CALC.find(t=>t.id===id)||{}).nm||id;
function head(t,p){return`<div class="unit-head"><div><h1>${t}</h1>${p?`<p>${p}</p>`:''}</div></div>`}
function view(){stopSpeak();crumbs.innerHTML=`<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>시작점 찾기</span>`;
  app.innerHTML=head('시작점 찾기','시험이 아니에요. <b>어디서부터</b> 하면 좋을지 찾아요.')+`<div class="card panel"><ul class="calm"><li>모르면 <b>모르겠어요</b>를 눌러도 괜찮아요. 찍지 않는 게 더 도움이 돼요.</li><li>맞았는지는 끝나고 한꺼번에 알려 줘요.</li><li>시간 제한은 없어요. 천천히 해요.</li></ul><p style="margin:16px 0 0"><button type="button" class="btn primary dgGo">시작하기</button></p></div>`;
  $('.dgGo',app).onclick=run}
function frame(sub){app.innerHTML=head('시작점 찾기',sub)+`<div class="card panel"><div class="drill"><div class="dbar"></div><div class="dmeta"><span class="dNo"></span></div><div class="dq"></div><div class="dflash" aria-live="polite"></div><div class="dIn"></div></div></div>`}
/* 화면을 떠난 적이 있는지(다른 앱·탭) */
let away=false;document.addEventListener('visibilitychange',()=>{if(document.hidden)away=true});
function run(){const r=mulberry(newSeed()),warm=[],log=[];let k=K_DEF;
  /* 손풀기: 보이는 수를 그대로 눌러요 (두 자리 하나, 세 자리 하나) */
  const W2=[String(ri(r,21,98)),String(ri(r,102,987))];
  frame('먼저 손풀기예요. 보이는 수를 그대로 눌러요.');
  const warmUp=i=>{if(i>=W2.length){k=keyMs(warm);frame('천천히, 아는 만큼만 풀어요.');ask();return}
    $('.dbar',app).innerHTML='';$('.dNo',app).textContent=`손풀기 ${i+1} / ${W2.length}`;$('.dq',app).innerHTML=`<b style="font-size:var(--fs-24)">${W2[i]}</b>`;
    const io=$('.dIn',app);io.innerHTML='';away=false;const t0=performance.now();
    io.appendChild(answerUI({type:'num'},v=>{if(String(v)!==W2[i])return false;if(!away)warm.push({ms:performance.now()-t0,presses:W2[i].length+1});setTimeout(()=>warmUp(i+1),0);return true}))};
  warmUp(0);
  function ask(){const nx=next(log),seen=new Set(log.map(e=>e.tid));
    $('.dbar',app).innerHTML=ORDER.map(id=>`<i class="${nx&&nx.tid===id?'cur':seen.has(id)?'seen':''}"></i>`).join('');
    if(!nx){done();return}
    const T=CALC.find(t=>t.id===nx.tid),q=Object.assign({type:'num'},nx.tid==='facts'?T.gen(nx.lv,r,true):T.gen(nx.lv,r),{tid:nx.tid,lv:nx.lv});W.__cq=q;
    $('.dNo',app).textContent=`${ORDER.indexOf(nx.tid)+1}번째 주제 / ${ORDER.length}`;$('.dflash',app).textContent='';$('.dq',app).innerHTML=q.q;
    const io=$('.dIn',app);io.innerHTML='';away=false;const t0=performance.now();let busy=false;
    const rec=(ok,ms,skip)=>{const e={tid:q.tid,lv:q.lv,ok,t:ok?think(ms,q,k,away):null};if(skip)e.skip=1;log.push(e);
      if(q.fact)factRecord(q.fact,ok,skip?null:ms);const f=$('.dflash',app);f.textContent=next(log)?'좋아요, 다음 문제예요.':'';f.className='dflash';setTimeout(ask,reduced?0:500)};
    io.appendChild(answerUI({type:q.type,suffix:q.suffix,choices:q.choices,mathChoices:q.mathChoices},v=>{if(busy)return true;const c=check({type:q.type,ans:q.ans},v);if(c==='nopi'){$('.dflash',app).textContent='π를 붙여서 답해요.';return false}busy=true;rec(c===true,performance.now()-t0,false);return true}));
    const sk=el('<p class="dhelp"><button type="button" class="t-mini">모르겠어요</button></p>');/** @type {any} */(sk.firstChild).onclick=()=>{if(busy)return;busy=true;rec(false,null,true)};io.appendChild(sk)}
  function done(){const R=result(log,k,today());DB._calcDiag=R;apply(R,calcState,calcLvN,n=>addDays(today(),n));save();dayBump('diag');award(5,'calcdiag');
    const good=ORDER.filter(id=>R.flu[id]==='ok'),chips=a=>a.map(id=>`<span class="chip">${nm(id)}</span>`).join(' ');
    app.innerHTML=head('시작점을 찾았어요','잘하는 것은 지키고, 흔들리는 것부터 다져요.')+
      `<div class="card panel"><h2 style="margin-top:0">${R.plan.length?'여기부터 해요':'기초가 튼튼해요!'}</h2>
        ${R.plan.length?`<ol class="dg-plan">${R.plan.map(id=>`<li><a href="#calc-${id}"><b>${nm(id)}</b><span>${WHY[id]}</span></a></li>`).join('')}</ol><p style="margin:0"><a class="btn primary" href="#calc-${R.plan[0]}">${nm(R.plan[0])} 시작하기</a></p>`
          :`<p>이번 시험 핵심 연산(원과 부채꼴, 입체도형)으로 바로 넘어가요.</p><p style="margin:0"><a class="btn primary" href="#calc-pi">π가 있는 계산 시작하기</a></p>`}</div>`+
      (R.slow.length?`<div class="card panel dg-slow"><h2 style="margin-top:0">빠르게 다지기</h2><p>${chips(R.slow)}</p><p class="muted" style="margin-bottom:0">정확해요. 조금 더 빨라지면 긴 식이 쉬워져요. 내일 오늘의 계산에 먼저 나와요.</p></div>`:'')+
      (good.length?`<div class="card panel"><h2 style="margin-top:0">잘하고 있어요</h2><p>${chips(good)}</p><p class="muted" style="margin-bottom:0">오늘의 계산에서 가끔 복습해요.</p></div>`:'')+
      `<div class="next-row" style="justify-content:flex-start"><a class="btn ghost" href="#calc">기초 연산 목록</a></div>`}}

W.HG_DIAG={TOPICS,ORDER,LIMIT,limitOf,keyMs,presses,think,next,classify,lvResOf,result,apply,view};
})();
