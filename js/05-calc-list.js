/* ───────── 기초 연산: 문제 묶음 풀기·곱셈구구 표·목록 화면(viewCalc)·시험 모드·사다리·연결 지도 (T79에서 나눔) ───────── */
/* ── 문제 묶음 풀기 (연습·오늘의 계산 공통) ──
   틀리면: 오류에 맞는 피드백 → 쪼개서 같이 풀기 → 끝에 비슷한 문제로 다시 / 언제든 '쪼개서 풀기' / 두 번 연속 틀리면 도움 제안 */
/* [T128] 맞혔을 때: 무작위 칭찬 대신 그 계산의 핵심 낱말을 한 번 더 떠올리게 해요(과정 칭찬, 안내서 4-4) */
const okMsg=q=>{const K=typeof keyFor==='function'&&keyFor(q);return K?`맞았어요. 💡 ${K.w}`:'맞았어요.'};
/* 포인트는 맞힌 개수가 아니라 행동에 줘요: 끝까지 하기 · 다시 해서 맞히기(+2, 한 세트 3번까지) · 처음 도전하는 단계(+3) · 별(+5).
   이미 별을 받은 단계를 다시 하면 끝까지 포인트가 절반이에요 */
const calcFinishPts=(n,rep)=>Math.ceil((n>=10?6:4)/(rep?2:1));
const FIX_PTS=2,FIX_MAX=3;
const PTS_RULE='포인트는 맞힌 개수가 아니라 <b>끝까지 하기 · 틀린 문제 다시 맞히기 · 다음 별 도전</b>으로 받아요.';
function effortLine(fixed,fresh){return fixed?`틀린 문제 ${fixed}개를 다시 해서 맞혔어요. 실수를 고치는 게 실력이 느는 길이에요.`:fresh?'다음 별에 도전했어요. 조금 어려운 데 도전할 때 가장 많이 배워요.':'끝까지 해냈어요. 꾸준히 하면 계산이 점점 빨라져요.'}
function ptsLine(L){L=L.filter(x=>x[1]>0);return L.length?`<p class="sum-space pts-why" title="${stripTags(PTS_RULE)}"><b>받은 포인트</b> ${L.map(([t,n])=>`${t} +${n}`).join(' · ')}</p>`:''}
/* [T36] 문제 하나 = 주제·단계·seed. 같은 seed면 같은 문제라 ⚑ 신고·📍 위치 보고로 다시 만들 수 있어요(CALC 주제.gen(L, mulberry(seed))) */
/** @param {any} T @param {number} L @param {any} r @param {string} [kind] [T268] 문제 종류(q.kind). 그 종류가 나오는 번호를 찾을 때까지 다시 뽑아요(번호만 알면 같은 문제) */
function calcQ(T,L,r,kind){const mk=()=>{const sd=1+Math.floor(r()*999983),q=Object.assign({type:'num'},T.gen(L,mulberry(sd)),{tid:T.id,lv:L,seed:sd});return typeof HG_ADDF==='object'?HG_ADDF.tag(q):q};   /* [T134] 사실 꼬리표 */
  const one=()=>{let q=mk();for(let k=0;k<200&&kind&&q.kind!==kind;k++)q=mk();return q},q=one();if(T.id!=='facts')q.regen=one;return q}
/* [T36] 계산 문제 아래 ⚑ 이 문제 이상해요 + 📍 위치 보고에 주제·단계·seed (총정리 2-11) */
function calcReportMount(host,q,label){if(!host||!q)return;const T=CALC.find(t=>t.id===q.tid);
  try{if(typeof HG_LOC!=='undefined'){HG_LOC.set({calcTopic:`${q.tid}${T?'('+T.nm+')':''} ${q.lv||1}단계 · ${label} · CALC.gen(${q.lv||1}, mulberry(${q.seed??'-'}))`});
    HG_LOC.setProb({title:plainQ(q.q),seed:q.seed,ptype:'calc',mode:label,step:0,totalSteps:1})}}catch(e){}
  if(typeof HG_REPORT!=='undefined'&&HG_REPORT.mount)HG_REPORT.mount(host,{lesson:'calc',gen:null,seed:null})}
/** @param {any} Q @param {any} [o] */
function drillRun(Q,{onFinish,onAnswer,host=app,label='기초 연산',auto=false}={}){Q.forEach(q=>{q.state=null;q.type=q.type||'num'});
  const counted=Q.filter(q=>!q.extra),queue=Q.slice(),log=[];let first=0,fixed=0,fast=0,fastFixed=0,slowReqs=0,busy=false,missRun=0,streak=0;
  const bar=()=>{const cur=queue[0];$('.dbar',host).innerHTML=counted.map(q=>`<i class="${q.state||(q===cur?'cur':'')}"></i>`).join('')};
  const flash=(h,c)=>{const f=$('.dflash',host);f.innerHTML=h;f.className='dflash'+(c?' '+c:'')};
  const again=q=>q.regen?Object.assign(q.regen(),{retry:true,state:null}):Object.assign({},q,{retry:true,state:null,tried:false});
  const nextOf=q=>()=>{queue.shift();if(!q.retry&&!q.extra)queue.push(again(q));ask()};   /* 다음 문제로(처음 틀린 문제는 비슷한 문제가 끝에 한 번 더) */
  function ask(){busy=false;if(queue[0]&&queue[0].pre&&queue.length>1)queue.push(queue.shift());   /* ⭐ 미리 도전은 다시 풀 문제까지 다 끝난 맨 뒤에 */
    bar();const q=queue[0];window.__cq=q;window.__cs=null;if(!q){finish();return}
    $('.dNo',host).textContent=q.pre?'⭐ 미리 도전 · 점수에 안 들어가요':q.slowRetry?'⚡ 다시 떠올리기':q.extra?'한 번 더':q.retry?'다시 한 번':`${counted.indexOf(q)+1} / ${counted.length}${q.ea&&!q.eaDone?' · 틀린 풀이 찾기':''}`;
    $('.dq',host).innerHTML=q.q;flash('');keyCue(q);const io=$('.dIn',host);io.innerHTML='';stopSpeak();calcReportMount($('.drill',host),q,`${label} ${$('.dNo',host).textContent}`);const sb=$('.dSay',host);if(sb)sb.onclick=()=>speak(sayText(q.q+(q.suffix?` (단위 ${q.suffix})`:'')),sb);
    if(missRun>=2&&q.steps&&q.steps.length&&!q.extra&&!q.retry){missRun=0;
      io.innerHTML=`<div class="offer"><p>두 문제 연속 막혔어요. 이번 문제는 <b>쪼개서</b> 같이 풀까요?</p><div class="next-row" style="justify-content:center;margin:8px 0 0"><button type="button" class="btn primary oYes">쪼개서 풀기</button><button type="button" class="btn oNo">혼자 해 볼게요</button></div></div>`;
      $('.oYes',io).onclick=()=>{busy=true;q.state='hint';onAnswer&&onAnswer(q,{ok:false,ms:null,counted:true,help:true});help(q,io,true)};$('.oNo',io).onclick=()=>stage(q,io);return}
    stage(q,io)}
  function keyCue(q){let c=$('.dcue',host);if(!c){c=el('<div class="dcue"></div>');$('.dq',host).after(c)}const K=keyFor(q);c.innerHTML='';if(!K)return;
    const chip=()=>{c.innerHTML=`<button type="button" class="kchip" aria-expanded="false">💡 떠올릴 낱말: <b>${K.w}</b></button><div class="kpop" hidden>${K.fig?`<div class="kfigw">${K.fig()}</div>`:''}${K.say}<br>${M_(K.eq)}</div>`;const b=$('.kchip',c);b.onclick=()=>{const p=$('.kpop',c);p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden))}};
    c.innerHTML='<button type="button" class="kchip ask">💡 힌트 보기</button>';$('.kchip',c).onclick=chip}
  function stage(q,io){io.innerHTML='';const t0=performance.now();
    if(q.pre){preStage(q,io);return}
    io.appendChild(answerUI({type:q.type,suffix:q.suffix,choices:q.choices,mathChoices:q.mathChoices},v=>{if(busy)return true;const ms=performance.now()-t0,res=check({type:q.type,ans:q.ans},v);
      if(res==='nopi'){flash('π를 붙여서 답해요. 예) 12π','bad');return false}
      if(res==='nosign'){flash('+ 또는 − 부호를 붙여 답해요.','bad');return false}
      busy=true;const counts=!q.retry&&!q.extra;onAnswer&&onAnswer(q,{ok:res===true,ms,counted:counts});
      if(res===true){const fastLim=typeof FAST_MS==='number'?FAST_MS:4000,isFast=ms!=null&&ms<=fastLim;if(counts){q.state='ok';first++;if(isFast)fast++}if(q.slowRetry&&isFast)fastFixed++;missRun=0;streak++;queue.shift();if(auto&&counts&&!isFast&&slowReqs<2&&!q.slowRetry){slowReqs++;queue.splice(Math.min(queue.length,3),0,Object.assign({},q,{extra:true,slowRetry:true,state:null}))}const fix=q.retry&&!q.extra;if(fix){fixed++;if(fixed<=FIX_MAX)award(FIX_PTS,null,'다시 해서 맞혔어요')}flash(q.slowRetry&&isFast?'⚡ 이번엔 바로 떠올렸어요!':fix?'틀린 것을 스스로 고쳐서 맞혔어요.':streak>=3&&streak%3===0?`${streak}문제 연속 맞혔어요.`:okMsg(q),'ok');setTimeout(ask,reduced?0:450);return true}
      streak=0;if(counts){q.state='hint';missRun++}const why0=diagnose(q,v);if(why0){log.push(why0);if(counts)recordCalcErr(q.tid,why0)}const K=keyFor(q),why=(why0?`<span class="diag">${why0}</span><br>`:'')+(K?`<span class="kline">💡 ${K.w} · ${K.say}</span><br>`:'');
      if(q.steps&&q.steps.length){flash(`${why||'답이 달라요. '}<b>쪼개서</b> 같이 풀어 봐요.`,'bad');help(q,io,false)}
      else{flash(`${why}정답은 ${M_(fmtAns(q))}.${counts?' 끝에 한 번 더 나와요.':''}`,'bad');queue.shift();if(counts)queue.push(again(q));setTimeout(ask,reduced?0:2600)}
      if(typeof HG_SEE==='object')HG_SEE.afterWrong($('.dflash',host),q,v,nextOf(q));   /* [T264] 틀린 바로 그때 그림으로 다시 보기 · [T268] 내가 쓴 답을 그 문제 막대에 대 보기 */
      return true}));
    if(q.fr)$$('.choices button',io).forEach(b=>{const[n,d]=b.textContent.split('/');b.innerHTML=`<span style="font-size:1.25em">${FR(n,d)}</span>`;b.setAttribute('aria-label',`${d}분의 ${n}`)});   /* [T268] 분수 보기는 문제처럼 세로로 */
    if(q.steps&&q.steps.length){const hb=el('<p class="dhelp"><button type="button" class="t-mini">도움: 쪼개서 풀기</button></p>');hb.firstChild.onclick=()=>{if(busy)return;busy=true;const counts=!q.retry&&!q.extra;if(counts)q.state='hint';onAnswer&&onAnswer(q,{ok:false,ms:null,counted:counts,help:true});missRun=0;streak=0;flash('');help(q,io,true)};io.appendChild(hb)}}
  /* [T36] ⭐ 미리 도전: 점수에 넣지 않고, 틀려도 빨간 표시 없이 '다음에 배울 칸이에요 → 배우러 가기'만 (총정리 2-4 다) */
  function preStage(q,io){const T=CALC.find(t=>t.id===q.tid);
    io.appendChild(answerUI({type:q.type,suffix:q.suffix,choices:q.choices,mathChoices:q.mathChoices},v=>{if(busy)return true;const res=check({type:q.type,ans:q.ans},v);
      if(res==='nopi'){flash('π를 붙여서 답해요. 예) 12π');return false}
      if(res==='nosign'){flash('+ 또는 − 부호를 붙여 답해요.');return false}
      busy=true;const ok=res===true,msg=q.onPre?q.onPre(ok):'';queue.shift();
      flash(ok?`⭐ 맞았어요! 아직 배우지 않은 칸인데 해냈어요.${msg?` <span class="muted">${msg}</span>`:''}`:`다음에 배울 칸이에요. 정답은 ${M_(fmtAns(q))}. <span class="muted">배우고 나면 쉽게 풀 수 있어요.</span>`,ok?'ok':'pre');
      io.innerHTML=`<div class="next-row" style="justify-content:center">${T?`<a class="btn${ok?'':' primary'}" href="#calc-${T.id}">${T.nm} 배우러 가기</a>`:''}<button type="button" class="btn${ok?' primary':''} dNext">끝내기 →</button></div>`;$('.dNext',io).onclick=ask;return true}))}
  function help(q,io,pre){const next=nextOf(q);if(pre&&typeof HG_SEE==='object')HG_SEE.solve(q,null,next);   /* [T268] 도움도 같은 그림으로. 닫으면 아래 쪼개서 풀기가 남아 있어요 */
    stepWalk(io,q.steps,{lead:pre?'한 단계씩 계산해요.':'',onDone:()=>{const last=q.steps[q.steps.length-1],same=last.ans===q.ans&&(last.type||'num')===q.type,counts=!q.retry&&!q.extra;
      if(same){flash(`한 단계씩 나눠서 풀었어요. 정답은 ${M_(fmtAns(q))}.${counts?' <span class="muted">비슷한 문제가 끝에 한 번 더 나와요.</span>':''}`,'ok');io.insertAdjacentHTML('beforeend','<div class="next-row" style="justify-content:center"><button type="button" class="btn primary dNext">다음 문제 →</button></div>');$('.dNext',io).onclick=next}
      else{flash('이제 처음 문제의 답을 골라 보세요.');io.innerHTML='';io.appendChild(answerUI({type:q.type,suffix:q.suffix,choices:q.choices,mathChoices:q.mathChoices},v2=>{const c=check({type:q.type,ans:q.ans},v2);if(c===true){flash('맞았어요!','ok');setTimeout(next,reduced?0:600);return true}flash(c==='nopi'?'π를 붙여서 답해요.':'답이 달라요. 위의 단계를 다시 살펴봐요.');return false}))}}})}
  function finish(){bar();$('.dq',host).innerHTML='';{const rr=$('.drill > .rep-row.hgrep-free',host),dc=$('.dcue',host);if(rr)rr.remove();if(dc)dc.innerHTML=''}$('.dNo',host).textContent='끝!';flash('');const cnt={};log.forEach(m=>{cnt[m]=(cnt[m]||0)+1});const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
    onFinish&&onFinish(first,{tip:top&&top[1]>=2?top[0]:'',total:counted.length,fixed,fast,fastFixed})}
  ask()}
/* ── 화면: 기초 연산 목록 ── */
/* 이번 시험 범위: 좌표평면과 그래프 · 원과 부채꼴 · 입체도형 (구의 겉넓이·부피 제외) = 19차시 범위. 범위가 바뀌면 이 세 줄만 고쳐요
   [T36] 총정리 2-3 나: 좌표·정비례·반비례까지 넓혀 부호 계산 3칸 + 분수 나누기를 넣었어요 */
const EXAM_FOCUS=['pi','frac','fracbase','pow','area','surf','unit','ratio','sub','eq','mul','div','signed','signsub','signmul','fracdiv'];
const EXAM_TAG={pi:'부채꼴·원기둥·원뿔',frac:'부채꼴·원뿔의 겉넓이',fracbase:'뿔의 부피 ⅓',pow:'회전체·원의 넓이',area:'겉넓이',surf:'기둥·뿔의 겉넓이',unit:'부피',ratio:'중심각·호·넓이의 비',sub:'정비례·반비례 식에 넣기',eq:'다면체·정비례 a 구하기',mul:'정비례·부피',div:'그래프·반비례·뿔',
 signed:'좌표 읽기',signsub:'좌표 · 두 점 사이',signmul:'정비례·반비례에서 a 구하기',fracdiv:'반비례 그래프'};
const EXAM_NM='좌표평면과 그래프 ~ 입체도형 (구 제외)';
/* 시험 모드: 기본으로 켜져 있어요. 켜면 기초 연산 목록·오늘의 계산·홈에 시험 범위 계산만 보여요(학생마다 이 기기에 기억) */
const calcExamMode=()=>EXAM_FOCUS.length>0&&lsGet('hangeoreum-calc-exam',true)!==false;
/* 막힌 계산: 시작점 찾기에서 틀렸고 아직 별이 없거나, 연습한 단계에서 80%를 못 넘겨 별을 못 받았어요 */
const calcStruggle=id=>{const s=calcPeek(id),st=NUM(s.stars),b=OBJ(s.best),dr=OBJ(OBJ(DB._calcDiag).res);return(dr[id]===false&&st<1)||Object.keys(b).some(L=>NUM(b[L])<80&&st<+L)};
/* 시험 모드의 '바탕 다지기' 칸: 시험 범위 밖이지만, 막힌 계산의 바탕(연결맵의 앞 칸)이라 열어 두는 칸.
   막힌 칸에서 위로 거슬러 올라가며, 아직 별이 없거나 그 칸도 막혔으면 열고, 그 칸도 막혔으면 한 칸 더 올라가요 */
function examBase(){const S=new Set();if(!calcExamMode())return S;const isEx=id=>EXAM_FOCUS.includes(id),dr=OBJ(OBJ(DB._calcDiag).res);
  const Q=CALC.filter(t=>calcVisible(t)&&calcStruggle(t.id)&&(isEx(t.id)||dr[t.id]===false)).map(t=>t.id);
  const anc=new Set(),up=x=>calcPre(x).forEach(p=>{if(!anc.has(p)){anc.add(p);up(p)}});EXAM_FOCUS.forEach(up);
  Q.filter(id=>!isEx(id)).forEach(id=>{if(anc.has(id)&&!calcDone(id))S.add(id)});
  for(let i=0;i<Q.length;i++)calcPre(Q[i]).forEach(p=>{if(isEx(p)||S.has(p)||calcDone(p))return;const st=calcStruggle(p);if(st||(NUM(calcPeek(p).stars)<1&&dr[p]!==true)){S.add(p);if(st&&!Q.includes(p))Q.push(p)}});
  if(typeof HG_DIAG==='object'&&HG_DIAG.slowBaseIds)HG_DIAG.slowBaseIds().forEach(id=>{if(!isEx(id)&&!calcDone(id))S.add(id)});
  return S}
const inExam=t=>!calcExamMode()||EXAM_FOCUS.includes(t.id)||examBase().has(t.id);
const examRank=id=>{const i=EXAM_FOCUS.indexOf(id);return i<0?(calcExamMode()&&examBase().has(id)?-1:99):i};
const calcVisible=t=>!SITE.calcGroups||SITE.calcGroups.includes(t.grp);
/* ── [T36] 차시 ↔ 바탕 계산 표 (총정리 2-3 다, 19차시 id) ──
   홈 맨 앞 계산 · 오늘의 계산 '집중할 칸'과 '모자랄 때 채우기' · 미리 도전이 이 표를 봐요.
   (CALC_FOR는 옛 단원 파일들이 덧붙여 쓰는 표라 그대로 두고, 새 기준은 이 표 하나로 정해요) */
const LESSON_BASE_CALC={coord:['signed'],graph:['div'],prop:['sub','mul'],propg:['signmul','eq'],inv:['sub','div'],invg:['signmul','fracdiv'],
 arc:[],cent:['ratio','mul'],sector:['pi','frac'],
 poly:['facts','eq'],regular:['facts','div'],rotation:[],rotprop:['area','pow'],area:['area','surf'],area2:['pi','surf'],volume:['mul','pi'],conearea:['area','surf'],conearea2:['pi','frac'],cone:['fracbase','div']};
/* 지금 배우는 차시: 마지막으로 공부한 차시가 아직 안 끝났으면 그 차시, 아니면 교과서 순서(단원 → 차시 번호)로 안 끝난 첫 차시 (길잡이 차시 칸과 같은 기준) */
function calcLessonOrder(){const chi=l=>{const I=typeof unitOf==='function'?unitOf(l.unit||'solid'):null;if(I&&I.guideLast)return 999+(+I.guideLast||0);/* [T132] */return typeof UNITS!=='undefined'&&I?UNITS.findIndex(z=>z[0]===I.ch):0};
  return(typeof LESSONS!=='undefined'?LESSONS:[]).filter(l=>l.ready&&!l.hidden).slice().sort((a,b)=>chi(a)-chi(b)||(a.no-b.no))}
function calcLessonDone(l){try{if(typeof window!=='undefined'&&typeof window.lessonProgressInfo==='function'&&typeof unitActiveTrack==='function')return!!window.lessonProgressInfo(l.id,DB,unitActiveTrack(l.unit||'solid')).isDone}catch(e){}
  return typeof lessonDone==='function'&&lessonDone(l.id)>=(typeof LESSON_REQ==='number'?LESSON_REQ:3)}
function calcCurLesson(){const L=calcLessonOrder();if(!L.length)return null;const last=DB._last&&L.find(l=>l.id===DB._last.id);
  return(last&&!calcLessonDone(last))?last:(L.find(l=>!calcLessonDone(l))||L[L.length-1])}
/* 지금 차시의 바탕 계산 칸. 계산이 없는 차시(호·현, 회전체)는 교과서 순서로 다음 차시 → 앞 차시의 바탕 계산을 빌려요 */
function lessonBaseIds(cur){cur=cur===undefined?calcCurLesson():cur;const ok=id=>{const t=CALC.find(c=>c.id===id);return t&&calcVisible(t)};
  const of=l=>(LESSON_BASE_CALC[l.id]||[]).filter(ok);if(!cur)return[];let ids=of(cur);if(ids.length)return ids;
  const L=calcLessonOrder(),i=L.indexOf(cur);for(let k=1;k<L.length;k++){for(const j of[i+k,i-k]){const l=L[j];if(l&&(ids=of(l)).length)return ids}}return[]}
/* 막힌 계산(차시 따라 풀기의 '계산이 어렵나요?'). 아직 다 익히지 않은 칸이면 살아 있어요 */
const needCalcT=()=>{const n=OBJ(DB._needCalc),t=n.id&&CALC.find(c=>c.id===n.id);return t&&calcVisible(t)&&!calcDone(t.id)?t:null};
/* 선생님이 지금 먼저 하게 할 기초 연산 주제(config의 SITE.calcNow). 비워 두면('' 또는 없음) 지금 배우는 차시에 맞춰 자동이에요 */
const CALC_NOW=typeof SITE.calcNow==='string'?SITE.calcNow:'';
/* [T36 · T207] 추천 칸 우선순위: ① 막힌 계산 ② 선생님이 정한 칸 ③ 시작점 찾기 흔들린 칸(plan) ④ 지금 차시 바탕 계산 ⑤ 미리 도전 틀린 칸 */
function calcNowT(){const nd=needCalcT();if(nd)return nd;
  const sel=CALC_NOW&&CALC.find(c=>c.id===CALC_NOW);if(sel&&calcVisible(sel)&&!calcDone(sel.id))return sel;
  const dg=calcPlan().map(id=>CALC.find(c=>c.id===id)).find(t=>t&&calcVisible(t)&&!calcDone(t.id)&&(!diagOk(t.id)||(typeof HG_DIAG==='object'&&HG_DIAG.isSlowNeed&&HG_DIAG.isSlowNeed(t.id))));if(dg)return dg;
  const b=lessonBaseIds().map(id=>CALC.find(c=>c.id===id)).find(t=>!calcDone(t.id)&&!diagOk(t.id));if(b)return b;
  const pm=OBJ(DB._calcPre),pt=pm.miss&&CALC.find(c=>c.id===pm.id);if(pt&&calcVisible(pt)&&!calcDone(pt.id))return pt;
  return calcNextT()}
/* [T283] ⑥ 위 다섯 가지가 다 비면: 다음에 배울 칸(총정리 2-3 라 6번). 차시를 안 하고 혼자 계산만 하는 학생도 다음 칸이 끊기지 않게.
   순서는 따로 두지 않고 연결맵(HG_CALCMAP)을 따라요(선생님 2026-12-31): 위 줄(바탕이 적은 칸)부터, 같은 줄이면 갈래 순서 · 갈래 안 순서.
   그 순서에서 아직 다 익히지 않았고(시작점 찾기에서 맞힌 칸은 건너뜀) 바로 앞 칸(바탕)을 모두 해 본 첫 칸. 없으면 null */
const calcMapOrder=(paths,pre)=>{const ids=paths.flatMap(p=>p.ids),dep={},d=id=>dep[id]!=null?dep[id]:(dep[id]=0,dep[id]=pre(id).length?1+Math.max(...pre(id).map(d)):0);ids.forEach(d);return ids.map((id,i)=>[id,i]).sort((a,b)=>dep[a[0]]-dep[b[0]]||a[1]-b[1]).map(x=>x[0])};
const calcNextPick=(order,vis,done,ok,pre,star)=>order.find(id=>vis(id)&&!done(id)&&!ok(id)&&pre(id).every(p=>star(p)||ok(p)))||null;
function calcNextT(){const id=calcNextPick(calcMapOrder(CALC_PATHS,calcPre),x=>{const t=CALC.find(c=>c.id===x);return!!t&&calcVisible(t)},calcDone,diagOk,calcPre,x=>NUM(calcPeek(x).stars)>=1);return id?CALC.find(c=>c.id===id):null}
const calcNowWhy=t=>{if(!t)return'';const nd=needCalcT(),n=OBJ(DB._needCalc),L=nd===t&&typeof LESSONS!=='undefined'&&LESSONS.find(l=>l.id===n.from);
  if(nd===t)return`${L?`${L.no}차시 ${L.title}`:'차시'}에서 막혔던 계산`;if(CALC_NOW&&t.id===CALC_NOW)return'선생님이 먼저 하자고 한 계산';
  if(typeof HG_DIAG==='object'&&HG_DIAG.isSlowNeed&&HG_DIAG.isSlowNeed(t.id)&&calcPlan().includes(t.id))return'시작점 찾기 · 빠르게 다지기';
  if(calcPlan().includes(t.id)&&!calcDone(t.id)&&!diagOk(t.id))return'시작점 찾기에서 추천한 칸';
  if(OBJ(DB._calcPre).miss&&OBJ(DB._calcPre).id===t.id&&!lessonBaseIds().includes(t.id))return'미리 도전에서 만난 다음 칸';if(!lessonBaseIds().includes(t.id)&&calcNextT()===t)return'다음에 배울 칸';const c=calcCurLesson();return c?`${c.no}차시 ${c.title}의 바탕 계산`:'지금 차시의 바탕 계산'};
const calcPlan=()=>{const d=OBJ(DB._calcDiag);return Array.isArray(d.plan)?d.plan.filter(id=>CALC.some(t=>t.id===id)):[]};
/* ── 기초 연산 사다리: 5갈래로 쉬운 칸부터 잇기. 앞 칸이 다음 칸의 바탕이에요(단일 원본 HG_CALCMAP) ── */
const CALC_PATHS=HG_CALCMAP.paths();
const calcPath=id=>{const P=CALC_PATHS.find(p=>p.ids.includes(id));if(!P)return null;const ids=P.ids.filter(x=>{const t=CALC.find(c=>c.id===x);return t&&calcVisible(t)}),i=ids.indexOf(id);return i<0?null:{P,ids,i,prev:ids[i-1]||null,next:ids[i+1]||null}};
const calcNm=id=>(CALC.find(t=>t.id===id)||{}).nm||'';
/* 한 갈래에서 지금 할 칸: 별을 하나도 못 받은 첫 칸(없으면 다 익히지 않은 첫 칸). 시작점 찾기에서 맞힌 칸은 건너뛰어요 */
/* [T36] 미리 도전을 이틀 연속 맞힌 칸(DB._calcSkip[id]=날짜)도 시작점 찾기에서 맞힌 칸처럼 건너뛰어요 */
const diagOk=id=>OBJ(OBJ(DB._calcDiag).res)[id]===true||!!OBJ(DB._calcSkip)[id];
const pathNow=ids=>ids.find(id=>!calcDone(id)&&!diagOk(id))||ids.find(id=>!calcDone(id))||null;
/* [T147] 화면 규칙: '지금 여기'는 목록 전체에서 한 칸만(viewCalc의 now). 갈래는 접어 두고 지금 칸·복습 칸이 있는 갈래만 펴요.
   갈래 설명·시험 범위 꼬리표는 title로만(인지 부하), 끝낸 칸은 옅게, 지금 칸만 진한 테두리(시각적 위계) */
function ladderHTML(P,dueIds,now,base=examBase()){const exam=calcExamMode(),ids=P.ids.filter(x=>{const t=CALC.find(c=>c.id===x);return t&&calcVisible(t)&&(!exam||EXAM_FOCUS.includes(x)||base.has(x))});if(!ids.length)return'';
  const done=ids.filter(calcDone).length,open=ids.includes(now)||ids.some(id=>dueIds.includes(id));
  return`<details class="ladder"${open?' open':''} aria-label="${P.nm} 갈래"><summary class="lad-h" title="${P.d}"><span class="lad-ic" aria-hidden="true">${P.ic}</span><b class="lad-nm">${P.nm}</b><small class="lad-cnt">${done} / ${ids.length}칸</small></summary>
   <ol class="lad">${ids.map((id,i)=>{const t=CALC.find(c=>c.id===id),st=calcPeek(id),N=calcLvN(id),n=Math.min(N,NUM(st.stars)),fin=n>=N,isNow=id===now,ex=EXAM_TAG[id],K=KEYS[id];
     return`<li class="${fin?'fin':isNow?'now':''}"><a href="#calc-${id}"${ex?` title="쓰이는 곳: ${ex}"`:''}><span class="lad-no" aria-hidden="true">${fin?CHECK:i+1}</span><span class="lad-b"><b>${t.nm}</b>${K?`<small class="kw">💡 ${K.w}</small>`:''}<span class="calc-tags">${isNow?'<i class="ctag now">지금 여기</i>':''}${dueIds.includes(id)?'<i class="ctag due">복습</i>':''}${base.has(id)?'<i class="ctag base">바탕 다지기</i>':''}</span></span><span class="lad-r">${starRow(n,N)}${typeof HG_FIRM==='object'?HG_FIRM.mark(id):''}</span></a></li>`}).join('')}${typeof HG_MIX==='object'?HG_MIX.ladderRow(P.k):''}</ol></details>`}
/* ── 기초 계산 연결맵: 칸마다 '먼저 알아야 하는 칸(바탕)' — 단일 원본 HG_CALCMAP에서 파생 ── */
const CALC_PRE=HG_CALCMAP.preTable();
const CALC_SH=HG_CALCMAP.shortTable();
const PATH_COL=HG_CALCMAP.pathCol();
const calcPre=id=>(CALC_PRE[id]||[]).filter(x=>{const t=CALC.find(c=>c.id===x);return t&&calcVisible(t)});
const calcNext=id=>CALC.filter(t=>calcVisible(t)&&calcPre(t.id).includes(id)).map(t=>t.id);
/* 아직 별이 없는 바탕 칸 (바로 앞 칸만) */
const weakPre=id=>calcPre(id).filter(x=>NUM(calcPeek(x).stars)<1);
function calcMapLayout(){const ids=CALC.filter(calcVisible).map(t=>t.id),dep={};
  const d=id=>dep[id]!=null?dep[id]:(dep[id]=calcPre(id).length?1+Math.max(...calcPre(id).map(d)):0);ids.forEach(d);
  const pathOf=id=>CALC_PATHS.findIndex(p=>p.ids.includes(id)),rows=[];ids.forEach(id=>{(rows[dep[id]]=rows[dep[id]]||[]).push(id)});
  const W=96,H=86,pos={};rows.forEach((row,ri)=>{if(ri===0)row.sort((a,b)=>pathOf(a)-pathOf(b));
    else row.sort((a,b)=>{const bx=x=>{const p=calcPre(x);return p.reduce((s,q)=>s+pos[q].x,0)/p.length};return bx(a)-bx(b)||pathOf(a)-pathOf(b)});
    row.forEach((id,k)=>{pos[id]={x:k,y:ri}})});
  const n=Math.max(...rows.map(r=>r.length)),vw=n*W+20;
  rows.forEach(row=>{const off=(vw-row.length*W)/2;row.forEach((id,k)=>{pos[id]={x:off+k*W+W/2,y:24+pos[id].y*H+20}})});
  return{ids,pos,vw,vh:24+rows.length*H+10,W,H}}
function viewCalcMap(){stopSpeak();crumbs.innerHTML=`<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>연결맵</span>`;
  const{ids,pos,vw,vh}=calcMapLayout(),exam=calcExamMode(),B=examBase(),nw=84,nh=40;let sel=null,mode=exam?'exam':'all';
  const CM=typeof HG_CALCMAP==='object'&&HG_CALCMAP?HG_CALCMAP:null;
  const HB=typeof HG_BASE==='object'&&HG_BASE?HG_BASE:null;
  const col=id=>PATH_COL[(CALC_PATHS.find(p=>p.ids.includes(id))||{}).k]||'#5a6377';
  const nodeDim=(id,m)=>m==='exam'?!EXAM_FOCUS.includes(id)&&!B.has(id):m==='all'?false:!(CM&&CM.inGrade(id,m));
  const edges=[];ids.forEach(id=>calcPre(id).forEach(p=>edges.push([p,id])));
  const edgeSvg=edges.map(([a,b])=>{const A=pos[a],B2=pos[b],y1=A.y+nh/2,y2=B2.y-nh/2,m=(y1+y2)/2;return`<path class="me" data-a="${a}" data-b="${b}" d="M${A.x} ${y1} C${A.x} ${m} ${B2.x} ${m} ${B2.x} ${y2}" marker-end="url(#mArr)"/>`}).join('');
  const sibSvg=(CM?CM.siblingPairs():[]).filter(([a,b])=>pos[a]&&pos[b]).map(([a,b])=>{const A=pos[a],B2=pos[b];let cx,cy;
    if(Math.abs(A.y-B2.y)<5){cx=(A.x+B2.x)/2;const arc=Math.min(34,18+Math.abs(A.x-B2.x)*.08);cy=A.y<60?A.y+arc:A.y-arc}
    else{cx=Math.max(12,Math.min(vw-12,(A.x+B2.x)/2+(A.x<=B2.x?26:-26)));cy=(A.y+B2.y)/2}
    return`<path class="msib" data-a="${a}" data-b="${b}" d="M${A.x} ${A.y} Q${cx} ${cy} ${B2.x} ${B2.y}"/>`}).join('');
  const nodeSvg=ids.map(id=>{const P=pos[id],st=calcPeek(id),N=calcLvN(id),n=Math.min(N,NUM(st.stars)),fin=n>=N,ex=EXAM_FOCUS.includes(id),bs=B.has(id),dim=nodeDim(id,mode);
    const meta=CM&&CM.get(id),rts=CM?CM.roots(id).filter(r=>HB&&HB.has(r)):[],rDone=rts.length>0&&rts.every(r=>HB.passed(DB,r));
    const gTxt=meta&&meta.gLabel?`, ${meta.gLabel}`:'';
    const rBadge=rts.length?`<g class="m-rt"><circle cx="4" cy="4" r="7" class="mr${rDone?'':' need'}"/><text x="4" y="7.5" text-anchor="middle" class="mrt">뜻</text></g>`:'';
    const eBadge=ex?`<g class="m-ex"><circle cx="${nw-4}" cy="4" r="7" class="mx"/><text x="${nw-4}" y="7.5" text-anchor="middle" class="mxt">시</text></g>`:'';
    return`<g class="mn${fin?' fin':n?' part':''}${dim?' dim':''}${mode==='exam'&&bs?' base':''}" data-id="${id}" tabindex="0" role="button" aria-label="${calcNm(id)}${gTxt}, 별 ${n}/${N}${ex?', 시험 범위':''}${rts.length?', 뜻부터 보기':''}" transform="translate(${P.x-nw/2} ${P.y-nh/2})">
      <rect width="${nw}" height="${nh}" rx="10" style="stroke:${col(id)}"/><rect width="${nw}" height="6" rx="3" style="fill:${col(id)}"/>
      <text x="${nw/2}" y="${n?22:26}" text-anchor="middle" class="mt">${CALC_SH[id]||calcNm(id)}</text>${n?`<text x="${nw/2}" y="35" text-anchor="middle" class="ms">${'★'.repeat(n)}${'☆'.repeat(N-n)}</text>`:''}${rBadge}${eBadge}</g>`}).join('');
  const filters=EXAM_FOCUS.length?[{k:'exam',nm:'🎯 시험 범위'},{k:'elem',nm:'초등 기초'},{k:'mid1',nm:'중1'},{k:'all',nm:'전체'}]:[{k:'elem',nm:'초등 기초'},{k:'mid1',nm:'중1'},{k:'all',nm:'전체'}];
  const filterHtml=`<div class="seg seg-thin map-filter" role="tablist" aria-label="연결맵 보기">${filters.map(f=>`<button type="button" role="tab" aria-selected="${f.k===mode}" data-f="${f.k}" class="${f.k===mode?'on':''}">${f.nm}</button>`).join('')}</div>`;
  app.innerHTML=`<div class="unit-head"><div><h1>연결맵</h1><p>위에 있는 칸이 아래 칸의 <b>바탕</b>이에요. 칸을 누르면 무엇을 먼저 알아야 하고, 다음에 어디로 이어지는지 보여요.</p></div></div>
   <div class="card panel map-card">${filterHtml}<p class="map-legend">${CALC_PATHS.map(p=>`<span><i style="background:${PATH_COL[p.k]||'#5a6377'}"></i>${p.nm}</span>`).join('')}${EXAM_FOCUS.length?`<span class="lg-exam-only"${mode==='exam'?'':' hidden'}><i class="lg-ex">시</i>시험 범위</span>${B.size?`<span class="lg-exam-only"${mode==='exam'?'':' hidden'}><i class="lg-base"></i>바탕 다지기(열림)</span>`:''}`:''}<span><i class="lg-root">뜻</i>뜻부터 보기</span><span><i class="lg-sib" aria-hidden="true"></i>헷갈리기 쉬운 짝</span><span><i class="lg-fin"></i>다 익힘</span></p>
    <p class="map-swipe">옆으로 밀면 다른 칸도 보여요.</p><div class="map-scroll"><svg class="cmap${mode==='exam'?' f-exam':''}" viewBox="0 0 ${vw} ${vh}" width="${vw}" role="group" aria-label="기초 계산 연결맵"><defs><marker id="mArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ma"/></marker></defs>${edgeSvg}${sibSvg}${nodeSvg}</svg></div>
    <div class="map-info" aria-live="polite"><p class="muted" style="margin:0">칸을 하나 눌러 보세요.</p></div></div>
   <div class="next-row" style="justify-content:flex-start"><a class="btn ghost" href="#calc">기초 연산 목록</a></div>`;
  const svg=app.querySelector('.cmap'),info=app.querySelector('.map-info');
  const anc=id=>{const s=new Set(),go=x=>calcPre(x).forEach(p=>{if(!s.has(p)){s.add(p);go(p)}});go(id);return s};
  const chips=a=>a.length?a.map(x=>`<a class="chip" href="#calc-${x}">${calcNm(x)}${calcDone(x)?' ✓':NUM(calcPeek(x).stars)<1?' · 아직':''}</a>`).join(' '):'<span class="muted">없어요. 여기서 바로 시작해요.</span>';
  function pick(id){sel=sel===id?null:id;const A=sel?anc(sel):new Set(),Nx=sel?calcNext(sel):[],Sb=sel&&CM?CM.siblings(sel):[];
    svg.classList.toggle('focus',!!sel);
    svg.querySelectorAll('.mn').forEach(g=>{const x=g.dataset.id;g.classList.toggle('on',x===sel);g.classList.toggle('up',A.has(x));g.classList.toggle('down',Nx.includes(x));g.classList.toggle('sib',Sb.includes(x))});
    svg.querySelectorAll('.me').forEach(e=>{const a=e.dataset.a,b=e.dataset.b;e.classList.toggle('up',!!sel&&(b===sel||A.has(b))&&(A.has(a)));e.classList.toggle('down',a===sel&&Nx.includes(b))});
    svg.querySelectorAll('.msib').forEach(e=>{const a=e.dataset.a,b=e.dataset.b;e.classList.toggle('sib',!!sel&&((a===sel&&Sb.includes(b))||(b===sel&&Sb.includes(a))))});
    if(!sel){info.innerHTML='<p class="muted" style="margin:0">칸을 하나 눌러 보세요.</p>';return}
    const K=KEYS[sel],meta=CM&&CM.get(sel),pre=calcPre(sel),wk=weakPre(sel);
    const rts=CM?CM.roots(sel).filter(r=>HB&&HB.has(r)):[];
    const mixPack=CM?CM.mixPackOf(sel):null,hasMix=mixPack&&typeof HG_MIX==='object';
    const sibChips=Sb.length?`${chips(Sb)}${hasMix?` <a class="chip mi-mix" href="#calc-mix-${mixPack}">🔀 구별 연습하기</a>`:''}`:'';
    const rootChips=rts.map(r=>`<a class="chip mi-root" href="#base-${r}">🌱 ${HB.TOPICS[r].short}${HB.passed(DB,r)?' ✓':''}</a>`).join(' ');
    info.innerHTML=`<h2 style="margin:0 0 4px">${calcNm(sel)}${meta?` <span class="mi-grade">${meta.gLabel}</span>`:''} ${K?`<small class="kw">💡 ${K.w}</small>`:''}</h2>
      <p class="mi-row"><b>먼저 알아야 해요</b> ${chips(pre)}</p><p class="mi-row"><b>다음으로 이어져요</b> ${chips(Nx)}</p>
      ${Sb.length?`<p class="mi-row"><b>헷갈리기 쉬운 짝</b> ${sibChips}</p>`:hasMix?`<p class="mi-row"><b>헷갈리기 쉬운 계산 구별</b> <a class="chip mi-mix" href="#calc-mix-${mixPack}">🔀 구별 연습하기</a></p>`:''}
      ${rts.length?`<p class="mi-row"><b>뜻부터 보기</b> ${rootChips}</p>`:''}
      ${wk.length?`<p class="lad-tip" style="margin:6px 0 0">아직 별이 없는 바탕이 있어요: <b>${wk.map(calcNm).join(', ')}</b>. 어려우면 그 칸부터 해도 좋아요.</p>`:''}
      <p style="margin:10px 0 0"><a class="btn primary" href="#calc-${sel}">${calcNm(sel)} 연습하기</a></p>`}
  function applyFilter(m){mode=m;svg.classList.toggle('f-exam',mode==='exam');
    app.querySelectorAll('.map-filter button').forEach(b=>{const on=b.dataset.f===mode;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on))});
    app.querySelectorAll('.lg-exam-only').forEach(el2=>{el2.hidden=mode!=='exam'});
    svg.querySelectorAll('.mn').forEach(g=>{const id=g.dataset.id;g.classList.toggle('dim',nodeDim(id,mode));g.classList.toggle('base',mode==='exam'&&B.has(id))})}
  app.querySelectorAll('.map-filter button').forEach(b=>{b.onclick=()=>applyFilter(b.dataset.f)});
  svg.querySelectorAll('.mn').forEach(g=>{g.onclick=()=>pick(g.dataset.id);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(g.dataset.id)}}});
  /* 좁은 화면: 조금 줄이고, 고른 칸(없으면 가운데)이 보이게 옆으로 밀어 둬요 */
  const box=app.querySelector('.map-scroll'),narrow=box.clientWidth<vw;if(narrow)svg.setAttribute('width',Math.round(Math.max(box.clientWidth,vw*.82)));
  const centerOn=id=>{if(!narrow)return;const k=svg.getBoundingClientRect().width/vw,x=id&&pos[id]?pos[id].x*k:box.scrollWidth/2;box.scrollLeft=Math.max(0,x-box.clientWidth/2)};
  svg.querySelectorAll('.mn').forEach(g=>g.addEventListener('click',()=>centerOn(sel)));
  const start=ids.find(id=>EXAM_FOCUS.includes(id)&&weakPre(id).length===0&&NUM(calcPeek(id).stars)<1)||null;if(start&&exam)pick(start);centerOn(sel)}
/* [T36] 차시에서 '계산이 어렵나요?'로 왔으면 기초 연산 화면 위에 '← ○차시로 돌아가기' (총정리 2-3 마). 하루가 지나면 숨겨요 */
function calcFromLesson(){const n=OBJ(DB._needCalc);if(!n.from||!(Date.now()-NUM(n.at)<864e5))return null;return(typeof LESSONS!=='undefined'&&LESSONS.find(l=>l.id===n.from))||null}
function calcBackBar(){const L=calcFromLesson();return L?`<a class="calc-back" href="#${L.id}-steps">← ${L.no}차시 ${L.title}로 돌아가기</a>`:''}
function viewCalc(){crumbs.innerHTML=`<span class="sep">›</span><span>기초 연산</span>`;stopSpeak();
  /* [T147] 화면 규칙: 주 버튼은 하나(처음이면 시작점 찾기, 그다음부터는 오늘의 계산) · 고를 수 있는 길(연결맵 · 시작점 다시 찾기)은 작은 한 줄 ·
     별·구구단은 제목 밑 한 줄 · '지금 여기'는 한 칸 · 갈래는 접어 두기 */
  const dueIds=dueList().map(t=>t.id),dg=OBJ(DB._calcDiag),B=examBase(),exam=calcExamMode();
  /* '지금 여기' 한 칸 = 오늘의 계산 집중할 칸(calcNowT·HG_ASSIGN)과 같게. 사다리에 없으면 시작점 찾기 추천 순서 → 첫 갈래의 지금 칸 */
  const inL=id=>CALC_PATHS.some(P=>P.ids.includes(id))&&calcVisible(CALC.find(c=>c.id===id)||{})&&(!exam||EXAM_FOCUS.includes(id)||B.has(id));
  const focus=(typeof HG_ASSIGN==='object'&&HG_ASSIGN.focus())||calcNowT();
  const now=(()=>{if(focus&&inL(focus.id))return focus.id;const p=calcPlan().find(id=>inL(id)&&((NUM(calcPeek(id).stars)<1&&!diagOk(id))||(typeof HG_DIAG==='object'&&HG_DIAG.isSlowNeed&&HG_DIAG.isSlowNeed(id))));if(p)return p;
    for(const P of CALC_PATHS){const n=pathNow(P.ids.filter(inL));if(n)return n}return null})(),fresh=!dg.d&&!CALC.some(t=>calcStarted(t.id));
  const vis=CALC.filter(t=>calcVisible(t)&&inExam(t)),stars=vis.reduce((n,t)=>n+Math.min(calcLvN(t.id),NUM(calcPeek(t.id).stars)),0),starAll=vis.reduce((n,t)=>n+calcLvN(t.id),0),fk=factsKnown();
  const dueN=Math.min(2,dueIds.length);
  app.innerHTML=`${calcBackBar()}<div class="unit-head"><div><h1>기초 연산</h1><p class="calc-sum">⭐ 모은 별 <b>${stars}</b>/${starAll}${fk?` · 구구단 <b>${fk}</b>/36`:''}</p></div></div>
   ${fresh?`<a class="card calc-hero start-card" href="#calc-start"><span class="ch-b"><b>처음이라면 시작점 찾기</b><small>최대 20문제로 어디서부터 하면 좋을지 찾아 줘요. 시험이 아니에요.</small></span><span class="ch-go">시작하기 →</span></a>`
     :`<div class="card calc-hero"><span class="ch-b"><b>오늘의 계산</b><small>${calcLenPref()}문제${focus?` · 집중할 칸 <b>${focus.nm}</b>`:''}${dueN?` · 복습 ${dueN}개`:''}</small></span><a class="btn primary" href="#drill">시작하기 →</a></div>`}
   ${dueIds.length>2?`<p class="calc-due">밀린 복습 ${dueIds.length}개 가운데 오늘은 <b>2개만</b> 해요.</p>`:''}
   ${!fresh&&typeof HG_DIAG==='object'&&HG_DIAG.retestDue&&HG_DIAG.retestDue()?'<p class="calc-due">시작점 찾기를 한 지 4주가 지났어요. <a href="#calc-start">시작점 다시 찾기 →</a></p>':''}
   <p class="calc-more">${fresh?'<a href="#drill">바로 오늘의 계산</a>':!dg.d?'<a class="start-card" href="#calc-start">시작점 찾기</a>':'<a href="#calc-start">시작점 다시 찾기</a>'}<a class="map-link" href="#calc-map">🗺 연결맵</a><a class="mix-link" href="#calc-mix">🔀 헷갈리는 계산 구별</a></p>
   <div class="lad-top"><h2>계산 갈래</h2>${EXAM_FOCUS.length?`<div class="seg seg-thin exam-mode" role="tablist" aria-label="보기 방식"><button type="button" data-m="1" class="${calcExamMode()?'on':''}" title="${EXAM_NM}">🎯 시험 범위</button><button type="button" data-m="0" class="${calcExamMode()?'':'on'}">전체</button></div>`:''}</div>
   <div class="ladders">${CALC_PATHS.map(P=>ladderHTML(P,dueIds,now,B)).join('')}</div>`;
  app.querySelectorAll('.exam-mode button').forEach(b=>b.onclick=()=>{lsSet('hangeoreum-calc-exam',b.dataset.m==='1');viewCalc()})}
/* ── 곱셈구구 표 ── */
const FLV_NM=['아직','연습 중','빠르게 맞힘','익힘','오래 기억'];
function factGridHTML(){let h='<div class="fgrid-wrap"><table class="fgrid" aria-label="내 구구단 표"><thead><tr><th scope="col">×</th>';for(let b=2;b<=9;b++)h+=`<th scope="col">${b}</th>`;h+='</tr></thead><tbody>';
  for(let a=2;a<=9;a++){h+=`<tr><th scope="row">${a}</th>`;for(let b=2;b<=9;b++){const lv=fs0(fk(a,b)).lv;h+=`<td><button type="button" class="fc f${lv}" data-a="${a}" data-b="${b}" aria-label="${a} 곱하기 ${b}, ${FLV_NM[lv]}">${lv>=2?a*b:''}</button></td>`}h+='</tr>'}
  return h+`</tbody></table></div><p class="flegend">${FLV_NM.map((n,i)=>`<span><i class="fc f${i}"></i>${n}</span>`).join('')}</p><p class="muted" style="font-size:14px;margin:4px 0 0">칸을 누르면 그 곱을 쪼개서 익혀요. 연습에서 <b>빠르고 정확하게</b> 맞힌 날이 쌓이면 칸 색이 진해져요.</p>`}
function factLearn(box,a,b){const x=Math.min(a,b),y=Math.max(a,b),fig=x>=6&&y<=8?svgArray(x,y,{split:5}):y===9&&x!==5?svgArray(x,10,{cross:true}):svgArray(x,y);
  box.innerHTML=`<div class="fl-card"><div class="wayEx"><div class="wayQ">${M_(`${a} × ${b}`)}</div>${fig}</div><div class="flWalk"></div></div>`;
  stepWalk($('.flWalk',box),factSteps(x,y),{lead:'쪼개서 계산해요.',onDone:()=>{const F=DB._facts=OBJ(DB._facts),k=fk(x,y),s=F[k]=OBJ(F[k]);if(!NUM(s.lv)){s.lv=1;save();$$(`.fgrid .fc[data-a="${a}"][data-b="${b}"],.fgrid .fc[data-a="${b}"][data-b="${a}"]`).forEach(c=>{c.className='fc f1'})}
    $('.flWalk',box).insertAdjacentHTML('beforeend',`<div class="feedback ok" style="margin-top:10px">${M_(`${a} × ${b} = ${a*b}`)}. 연습에서 만나면 바로 떠올려 봐요.</div>`)}});
  if(box.scrollIntoView)box.scrollIntoView({block:'nearest',behavior:reduced?'auto':'smooth'})}
