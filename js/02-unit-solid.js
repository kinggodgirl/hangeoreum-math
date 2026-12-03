/* ───────── 차시 정보 ───────── */
const LESSONS=[
  {id:'poly',no:1,title:'다면체 · 각뿔대',sub:'다각형으로만 둘러싸인 입체도형, 각기둥 · 각뿔 · 각뿔대',tb:'01 다면체 · 211~212쪽',ready:true,unit:'solid'},
  {id:'types',no:1,title:'각기둥 · 각뿔 · 각뿔대',sub:'1차시 「다면체 · 각뿔대」로 합쳤어요',tb:'01 다면체 · 211~212쪽',ready:false,hidden:true,unit:'solid'},
  {id:'regular',no:2,title:'정다면체',sub:'모든 면이 합동인 정다각형',tb:'01 다면체 · 213~214쪽',ready:true,unit:'solid'},
  {id:'rotation',no:3,title:'회전체',sub:'평면도형을 한 바퀴 돌리면',tb:'02 회전체 · 217~218쪽',ready:false,unit:'solid'},
  {id:'rotprop',no:4,title:'회전체의 성질',sub:'회전체를 자른 단면',tb:'02 회전체 · 219쪽',ready:false,unit:'solid'},
  {id:'area',no:5,title:'기둥의 겉넓이',sub:'전개도를 펼쳐서 넓이 구하기',tb:'03 기둥의 겉넓이와 부피 · 221~222쪽',ready:true,unit:'solid'},
  {id:'volume',no:6,title:'기둥의 부피',sub:'밑넓이 × 높이',tb:'03 기둥의 겉넓이와 부피 · 223~225쪽',ready:false,unit:'solid'},
  {id:'conearea',no:7,title:'뿔의 겉넓이',sub:'뿔의 전개도로 넓이 구하기',tb:'04 뿔의 겉넓이와 부피 · 227~228쪽',ready:false,unit:'solid'},
  {id:'cone',no:8,title:'뿔의 부피',sub:'기둥의 1/3',tb:'04 뿔의 겉넓이와 부피 · 229~231쪽',ready:false,unit:'solid'},
  {id:'spherearea',no:9,title:'구의 겉넓이',sub:'반지름이 같은 원의 넓이 4개',tb:'05 구의 겉넓이와 부피 · 233쪽',ready:false,unit:'solid'},
  {id:'sphere',no:10,title:'구의 부피',sub:'원기둥과 비교하기',tb:'05 구의 겉넓이와 부피 · 234~235쪽',ready:false,unit:'solid'},
];
// 차시 흐름: 정규 수업 전에 '미리 보기' → 정규 수업 뒤에 '같이 풀기 · 혼자 풀기'로 다지기 → '더 알아보기'(탐구)는 수업 뒤에
// id는 예전 그대로(concept · steps · practice · explore)라서 학생 기록은 그대로 이어져요.
/* who: T = 방과후에 선생님과 함께, S = 혼자 (선생님이 다른 친구를 돕는 동안 · 집에서) */
const TABS=[{id:'concept',t:'미리 보기',s:'👩‍🏫 선생님과 · 수업 전에',who:'T'},{id:'steps',t:'같이 풀기',s:'👩‍🏫 선생님과 · 한 단계씩',who:'T'},{id:'practice',t:'혼자 풀기',s:'🙋 혼자 · 섞어서 반복',who:'S'},{id:'explore',t:'더 알아보기',s:'🙋 혼자 · 선택',who:'S'}];
const DATA_TABS=['concept','explore','steps','practice'];   // 저장된 진도 배열의 순서 (교사 화면 · 엑셀)
const TAB_NM=Object.fromEntries(TABS.map(t=>[t.id,t.t]));
const UNITS=[['소인수분해',false],['정수와 유리수',false],['문자의 사용과 식',false],['일차방정식',false],['좌표평면과 그래프',false],['기본 도형',false],['평면도형의 성질',false],['입체도형의 성질',false],['자료의 정리와 해석',false]].map(([u])=>[u,OPEN_UNITS.some(k=>unitOf(k).ch===u)]);

/* ───────── 화면: 홈 ───────── */
const app=$('#app'),crumbs=$('#crumbs');
/* 더 알아보기(explore)는 선택이라 진행에 넣지 않아요: 미리 보기 · 같이 풀기 · 혼자 풀기 3가지 */
const LESSON_REQ=3;function lessonDone(id){const p=DB[id];return p?[p.concept,p.steps>0,p.prac&&p.prac.solved>=5].filter(Boolean).length:0}
function viewHome(){
  crumbs.innerHTML='';
  const done=LESSONS.filter(l=>l.ready).reduce((a,l)=>a+lessonDone(l.id),0);
  const D=DB._drill||{},drillToday=D.last===today(),due=dueReviews().length,wait=(DB._rev||[]).length-due,dueN=dueList().length;
  const last=DB._last&&LESSONS.find(l=>l.id===DB._last.id&&l.ready);const lastTab=last?TABS.find(t=>t.id===DB._last.tab)||TABS[0]:null;
  const M=me(),nb=Object.keys(M.badges).length,back=M.pts>0||LESSONS.some(l=>lessonDone(l.id));
  app.innerHTML=`
  <section class="hero ${back?'compact':''}">
    <div>
      <h1>다음 수업은 <span class="mark">한 걸음 먼저</span>,<br>배운 것은 한 걸음씩 다시.</h1>
      <p><b>개념 보기 → 유형 익히기 → 차시 마무리</b> 3단계로, 내 걸음(<b>🌱 첫걸음 · 🌿 한걸음 · 🌳 두걸음</b>)에 맞춰 한 걸음씩 익혀요. 익힌 유형은 다음 날 <b>[복습 추천]</b>으로 다시 확인해요.</p>
      <p class="hero-go">${HOME_UNITS().map((u,i)=>`<a class="btn ${i?'':'primary'}" href="#unit-${u}">${unitOf(u).start}</a>`).join('')}</p>
    </div>
    <div>${UNIT_ID==="solid"?'<div class="hero-fig"><canvas id="heroCv" aria-label="돌아가는 육각기둥"></canvas></div><div class="hero-note">끌어서 돌려 보세요</div>':`<div class="hero-fig svgfig">${typeof heroArt==="function"?heroArt():""}</div>`}</div>
  </section>
  <div class="card guide" id="guide">${guideHTML()}${typeof guidePtsNote==='function'?guidePtsNote():''}</div>
  <div class="sec-title"><h2>교과서 한 걸음</h2><span>${HOME_UNITS().length}개 단원 · 진행 ${done}/${LESSONS.filter(l=>l.ready).length*LESSON_REQ}</span></div>
  <div class="units units-big">${HOME_UNITS().map(unitCardHTML).join('')}</div>
  <div class="sec-title"><h2>포인트와 게임</h2><span>포인트 <b class="rm">${M.pts}</b> · ${liveStreak()}일 연속 · 배지 ${nb}/${BADGES.length} · <a href="#me">내 기록 보기</a></span></div>
  ${STANDALONE?'':`<div class="game-row solo"><div class="card boss-card" id="bossCard">${bossCardHTML()}</div></div>`}
  ${STANDALONE?'':`<a class="card bb-strip" href="#baseball">${BB_ICON}<span><b>숫자야구</b> · 친구와 포인트를 걸고 대결해요</span><span class="go">하러 가기 →</span></a>`}
  <div class="sec-title"><h2>기초 연산</h2><span>${dueN?`오늘 복습 <b class="rm">${dueN}</b> · `:''}별 <b class="rm">${calcStars()}</b>/${CALC.filter(calcVisible).length*3} · 구구단 ${factsKnown()}/36 · <a href="#calc">전체 보기</a></span></div>
  <div class="calc-strip">${homeCalcChips()}</div>
  <p class="units-soon">1학년 준비 중인 단원: ${UNITS.filter(x=>!x[1]).map(x=>x[0]).join(' · ')}</p>`;
  if(UNIT_ID==='solid'){const v=new Viewer($('#heroCv'),{auto:true,yaw:-0.4,pitch:0.4,pad:0.38});v.setMesh(SOLIDS.p6.mk())}
  if(isStudent())loadClass();
}
/* 홈의 단원 카드: 단원 이름 · 차시별 진행 · 이어서 하기 (최근에 공부한 단원이 앞에) */
/* 교과서(지학사 수학 1) 대단원 번호 */
const ROMAN_OF={'소인수분해':'Ⅰ','정수와 유리수':'Ⅱ','문자의 사용과 식':'Ⅲ','일차방정식':'Ⅲ','좌표평면과 그래프':'Ⅳ','기본 도형':'Ⅴ','평면도형의 성질':'Ⅵ','입체도형의 성질':'Ⅶ','자료의 정리와 해석':'Ⅷ'};
/* [T21] 교과서 단원 순서로 고정해요(최근에 공부한 단원을 앞으로 옮기지 않아요: 순서가 매번 바뀌어 헷갈렸어요) */
function HOME_UNITS(){const chi=u=>UNITS.findIndex(z=>z[0]===unitOf(u).ch);return OPEN_UNITS.slice().sort((x,y)=>chi(x)-chi(y))}
function unitCardHTML(u){const I=unitOf(u),ci=UNITS.findIndex(z=>z[0]===I.ch),L=LESSONS.filter(l=>l.ready&&!l.hidden&&(l.unit||'solid')===u);
  const d=L.reduce((a,l)=>a+lessonDone(l.id),0),tot=L.length*LESSON_REQ,nx=L.find(l=>lessonDone(l.id)<LESSON_REQ),pct=tot?Math.round(d/tot*100):0;
  return`<div class="card unit ready ucard" data-u="${u}"><a class="uc-h" href="#unit-${u}"><span class="uc-ch">${ROMAN_OF[I.ch]||''} ${I.ch}</span><b>${I.name}</b></a>
    <div class="uc-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><small class="uc-n">진행 ${d}/${tot}</small>
    <ul class="uc-ls">${L.map(l=>`<li><a href="#${l.id}"><span class="n">${l.no}</span><span class="t">${l.title}</span><span class="pips">${pipsOf(l.id)}</span></a></li>`).join('')}</ul>
    <a class="btn ${nx?'primary':''} uc-go" href="${nx?'#'+nx.id:'#unit-'+u}">${d===0?'시작하기':nx?`이어서 · ${nx.no}차시 ${nx.title}`:'모두 마쳤어요 · 다시 보기'} →</a></div>`}
function viewMe(){
  crumbs.innerHTML=`<span class="sep">›</span><span>내 기록</span>`;const M=me();setTimeout(()=>{const b=$('.meOut');if(b)b.onclick=async()=>{await studentLogout();toast('로그아웃했어요.');viewMe()}},0);
  app.innerHTML=`<div class="unit-head"><div><h1>내 기록</h1><p>포인트는 정답보다 <b>끝까지 해 본 것</b>에 더 많이 줘요.</p></div></div>
  <div class="card panel acct">${isStudent()?`<div><b>${whoLabel(AUTH)}</b>으로 로그인했어요. 기록은 서버에 저장돼요.<br><span class="muted syncNow">${syncText()}</span></div><button type="button" class="btn meOut">로그아웃</button>`:`<div><b>로그인하지 않았어요.</b> 지금 기록은 이 기기에만 저장돼요.<br><span class="muted">로그인하면 다른 기기에서도 이어서 하고, 선생님이 진도를 볼 수 있어요.</span></div><a class="btn primary" href="#login">로그인</a>`}</div>
  <div class="card panel me-av"><div class="av-stage" id="avMe"></div><div><h2 style="margin:0 0 4px">내 캐릭터</h2><p class="muted" style="margin:0 0 12px">쓸 수 있는 포인트 <b class="rm meBal">${balance()}</b> · 모은 포인트 <b class="rm">${M.pts}</b></p><a class="btn primary" href="#shop">꾸미기 상점 →</a></div></div>
  <div class="card panel"><div class="bigstats"><div class="stat"><small>포인트</small><b>${M.pts}</b></div><div class="stat"><small>연속 공부</small><b>${liveStreak()}일</b></div><div class="stat"><small>배지</small><b>${Object.keys(M.badges).length}/${BADGES.length}</b></div><div class="stat"><small>숙달 ✓ 유형</small><b>${typeof HG_TRACKS==='object'&&HG_TRACKS&&HG_TRACKS.stampCount?LESSONS.filter(l=>l.ready).reduce((a,l)=>a+HG_TRACKS.stampCount(OBJ(DB[l.id]),l.id).ok,0):0}개</b></div></div>
   <h2>배지</h2><div class="badges">${BADGES.map((b,i)=>{const on=!!M.badges[b.k];return`<div class="badge ${on?'':'off'}">${badgeIcon(i,on)}<span><b>${b.nm}</b><small>${on?M.badges[b.k]+' 받음':b.d}</small></span></div>`}).join('')}</div></div>
  <div class="card panel"><h2>차시별 진행</h2><div class="lessons">${LESSONS.filter(l=>l.ready).map(l=>`<a class="card lesson ready" href="#${l.id}"><span class="n">${l.no}</span><span><b>${l.title}</b><small>${(DB[l.id]&&DB[l.id].prac?`연습 ${DB[l.id].prac.solved}문제 · `:'')}단계 문제 ${(DB[l.id]&&DB[l.id].steps)||0}번</small></span><span class="pips">${pipsOf(l.id)}</span></a>`).join('')}</div></div>
  <div class="card panel"><h2>포인트 받는 방법</h2><table class="t pts-how"><tbody>
   <tr><th class="l" colspan="2">교과서 한 걸음</th></tr>
   <tr><td class="l">🦉 부엉 쌤 개념 그림극 끝까지 보기</td><td class="rm">+5</td></tr><tr><td class="l">🌱 구별하기 다 하기</td><td class="rm">+5</td></tr>
   <tr><td class="l">🌱 선생님 풀이 따라 풀기 (유형마다)</td><td class="rm">+3</td></tr><tr><td class="l">🌱 도움 없이 혼자 확인 1문제 (유형마다)</td><td class="rm">+5</td></tr>
   <tr><td class="l">🌿 유형 익히기 혼자 풀기 1문제</td><td class="rm">+10</td></tr><tr><td class="l">🌳 복합 문제 단계별로 풀기</td><td class="rm">+8</td></tr>
   <tr><td class="l">차시 마무리 통과 (🌱·🌿·🌳 모두 같아요)</td><td class="rm">+15</td></tr>
   <tr><th class="l" colspan="2">날마다</th></tr>
   <tr><td class="l">오늘의 길잡이 한 줄 끝내기 (다 하면 보너스 +10)</td><td class="rm">+3</td></tr><tr><td class="l">[복습 추천] 끝내기 (하루 한 번)</td><td class="rm">+2</td></tr>
   <tr><td class="l">오늘의 계산 첫 완료 (하루 한 번) + 끝까지 하면 더</td><td class="rm">+5</td></tr><tr><td class="l">기초 연산 새 단계 도전 · 별 받기</td><td class="rm">+3 · +5</td></tr>
   <tr><td class="l">복습 노트 문제 다시 풀어 처음 맞히기</td><td class="rm">+5</td></tr>
   <tr><th class="l" colspan="2">게임</th></tr>
   <tr><td class="l">오늘의 보스 도전 끝까지 하기 (하루 한 번)</td><td class="rm">+5</td></tr><tr><td class="l">우리 반이 보스를 물리쳤을 때 (이번 주에 데미지를 줬다면)</td><td class="rm">+10 ~</td></tr></tbody></table>
   <p class="muted" style="margin-bottom:0">로그인하면 받은 포인트만큼 우리 반 보스에게 데미지가 들어가요.</p></div>`;
  mountSpin($('#avMe',app),y=>avatarSVG(myEq(),150,y));refreshLedger().then(L=>{const b=$('.meBal');if(L&&b)b.textContent=balance()});
}
/* [T37] 복습 노트 = 차시별 틀린 문제 모음 + 다시 풀어 보기 (설계 총정리 2-5). 일정·졸업 없음.
   옛 기록(due·stage가 있는 것)도 모음에 그대로 보여 줘요. */
function viewReview(){
  crumbs.innerHTML=`<span class="sep">›</span><span>복습 노트</span>`;
  const all=(Array.isArray(DB._rev)?DB._rev:[]).filter(x=>x&&x.g&&GEN[x.g]);
  const lidOf=x=>x.lid||LESSON_OF[x.g]||'';
  const order=LESSONS.map(l=>l.id),groups={};
  all.forEach(x=>{const k=lidOf(x);(groups[k]=groups[k]||[]).push(x)});
  const keys=Object.keys(groups).sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);return(ia<0?999:ia)-(ib<0?999:ib)});
  const redo=all.filter(x=>x.redo).length;
  const head=k=>{const L=LESSONS.find(l=>l.id===k);return L?`${L.no}차시 ${L.title}`:'다른 문제'};
  const qTxt=x=>{try{return String(GEN[x.g](x.seed).title||'').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;|&#\d+;/g,' ').replace(/\s+/g,' ').trim().slice(0,60)}catch(e){return''}};
  app.innerHTML=`<div class="unit-head"><div><h1>복습 노트</h1><p>틀렸거나 헤맸던 문제가 차시별로 모여 있어요. 시험 전에 <b>다시 풀어 보기</b>로 하나씩 확인해요.</p></div></div>
   <div class="card panel"><div class="statbar"><div class="stat"><small>모인 문제</small><b>${all.length}</b></div><div class="stat"><small>다시 풀어 맞힌 문제</small><b class="rvRedo">${redo}</b></div><div class="stat"><small>차시</small><b>${keys.filter(k=>k).length}</b></div></div>
   ${all.length?keys.map(k=>`<div class="rv-grp"><h2 class="rv-grp-h">${esc(head(k))} <small class="muted">${groups[k].length}문제</small></h2><ol class="rv-list">${groups[k].map(x=>{const i=all.indexOf(x);return`<li class="rv-item" data-i="${i}"><div class="rv-row"><span class="rv-q">${esc(qTxt(x))||'문제'}</span>${x.redo?'<span class="rv-ok">✓ 다시 풀어 맞혔어요</span>':''}<button type="button" class="btn mini rv-go">다시 풀어 보기</button></div><div class="rv-box"></div></li>`}).join('')}</ol></div>`).join('')
     :`<div class="feedback ok">아직 모인 문제가 없어요. 문제를 틀리거나 헤매면 여기에 차시별로 모여요.</div>`}
   <div class="next-row" style="justify-content:flex-start"><a class="btn" href="#home">처음 화면으로</a></div></div>`;
  $$('.rv-item',app).forEach(li=>{const item=all[+li.dataset.i],go=$('.rv-go',li),host=$('.rv-box',li);
    go.onclick=()=>{go.hidden=true;const lid=lidOf(item)||'review',prob=GEN[item.g](item.seed);
      renderProblem(host,prob,{mode:'final',rep:{lesson:lid,gen:item.g,seed:item.seed},onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{const ok=good&&wrongs===0,first=!item.redo;
        reviewResult(item,ok);dayBump('review');logAttempt({lesson:lid,kind:'review',good,wrongs,mode,gen:item.g,seed:item.seed,ptype:prob.ptype,stepWrongs,revealed});
        if(ok){bump('review');if(first)award(5,null,'복습 노트 문제를 다시 풀어 맞혔어요')}else award(1,null,'복습 노트 문제를 다시 풀었어요');
        box.insertAdjacentHTML('afterbegin',`<span style="flex-basis:100%">${ok?'한 번에 맞혔어요! 이 문제는 노트에 그대로 남아 있어서 시험 전에 또 볼 수 있어요.':'헷갈렸던 문제예요. 단계 풀이를 보고 다음에 다시 풀어 봐요.'}</span>`);
        const r=$('.rvRedo',app);if(r)r.textContent=all.filter(x=>x.redo).length;
        if(ok&&!$('.rv-ok',li))$('.rv-row',li).insertAdjacentHTML('beforeend','<span class="rv-ok">✓ 다시 풀어 맞혔어요</span>')}})}})
}
/* 화면: 단원 */
function pipsOf(id){const p=DB[id];const v=p?{concept:p.concept,explore:p.explore,steps:p.steps>0,practice:p.prac&&p.prac.solved>=5}:{};return TABS.map(t=>`<span class="pip ${v[t.id]?'on':''}" title="${t.t}"></span>`).join('')}
function homeCalcChips(){const due=dueList(),dg=OBJ(DB._calcDiag),exam=EXAM_FOCUS.map(id=>CALC.find(t=>t.id===id)).filter(t=>t&&calcVisible(t)&&!calcDone(t.id)),plan=calcPlan().map(id=>CALC.find(t=>t.id===id)),rest=CALC.filter(calcVisible).sort((a,b)=>examRank(a.id)-examRank(b.id)||NUM(calcPeek(a.id).stars)-NUM(calcPeek(b.id).stars));
  const nowT=(typeof goalCalcFirst==='function'&&goalCalcFirst())||calcNowT(),list=[nowT,...due,...exam,...plan,...rest].filter((t,i,a)=>t&&a.indexOf(t)===i&&inExam(t)).slice(0,dg.d?4:3);
  const chip=t=>`<a class="calc-chip${t===nowT?' now':''}" href="#calc-${t.id}"><b>${t.nm}</b>${t===nowT?'<small class="now">먼저 해요</small>':''}${calcDue(t.id)?'<small class="due">복습할 때</small>':starRow(Math.min(calcLvN(t.id),NUM(calcPeek(t.id).stars)),calcLvN(t.id))}</a>`;
  return(nowT?chip(nowT):'')+(dg.d?'':`<a class="calc-chip start" href="#calc-start"><b>시작점 찾기</b><small>처음이면 여기부터</small></a>`)+list.filter(t=>t!==nowT).map(chip).join('')}
function viewUnit(u=UNIT_ID){const I=unitOf(u);
  crumbs.innerHTML=`<span class="sep">›</span><span>${I.name}</span>`;
  app.innerHTML=`<div class="unit-head"><div><h1>${I.name}</h1><p>${I.sub}</p></div>
    <div class="legend"><span><i class="on"></i>미리 보기(수업 전) → 같이 풀기 → 혼자 풀기 5문제 · 더 알아보기는 선택</span></div></div>
  <div class="lessons">${LESSONS.filter(l=>!l.hidden&&(l.unit||'solid')===u).map(l=>l.ready?`<a class="card lesson ready" href="#${l.id}"><span class="n">${l.no}</span><span><b>${l.title}</b><small>${l.sub}</small><small class="tbref">교과서 ${l.tb}</small></span><span class="pips" aria-label="진행 상황">${pipsOf(l.id)}</span></a>`
    :`<div class="card lesson soon"><span class="n">${l.no}</span><span><b>${l.title}</b><small>${l.sub}</small><small class="tbref">교과서 ${l.tb}</small></span><span class="soon-tag">준비 중</span></div>`).join('')}</div>`;
}
/* 미리 보기 상자: 정규 수업 전에 「오늘의 핵심」만 크게 (교과서: 지학사 중학교 수학 1) */
const n_='<span class="math">n</span>';
const PREVIEW={
  poly:{tb:'211~212쪽',core:[
      {h:'다면체와 ○면체',b:`<b>다면체</b>는 <u>다각형인 면으로만</u> 둘러싸인 입체도형이에요. 면이 <b>○개</b>이면 <b>○면체</b>.<small>굽은 면이 있으면 다면체가 아니에요. (원기둥 ✗, 원뿔 ✗, 구 ✗)</small>`},
      {h:'각뿔대',b:`각뿔을 <u>밑면에 평행한 평면</u>으로 잘라 생긴 것 중 각뿔이 아닌 쪽이 <b>각뿔대</b>예요.<small>옆면은 모두 사다리꼴 · 두 밑면은 평행하지만 크기가 달라요(합동 ✗).</small>`},
      {h:'개수 세기',b:`밑면이 ${n_}각형이면
       <table class="pv-t"><tr><th></th><th>꼭짓점</th><th>모서리</th><th>면</th></tr>
       <tr><th>${n_}각기둥</th><td>2${n_}</td><td>3${n_}</td><td>${n_} + 2</td></tr>
       <tr><th>${n_}각뿔</th><td>${n_} + 1</td><td>2${n_}</td><td>${n_} + 1</td></tr>
       <tr><th>${n_}각뿔대</th><td>2${n_}</td><td>3${n_}</td><td>${n_} + 2</td></tr></table><small>외우지 않아도 1층 · 2층 · 층 사이로 세면 나와요.</small>`}],
    words:['다면체','면','모서리','꼭짓점','○면체','각뿔대','밑면','옆면','사다리꼴'],
    ex:'<b>오각뿔</b> (211쪽 1번) → 면 1 + 5 = <b>6개 → 육면체</b> · 모서리 5 + 5 = <b>10개</b> · 꼭짓점 5 + 1 = <b>6개</b><br><b>삼각뿔대</b> (212쪽 2번) → 꼭짓점 <b>3 × 2 = 6</b> · 모서리 <b>3 × 3 = 9</b> · 면 <b>3 + 2 = 5</b>'},
  regular:{tb:'213~214쪽',core:[
      {h:'다섯 가지',b:`정다면체는 <b>다섯 가지</b>뿐이에요. <small>정사면체 · 정육면체 · 정팔면체 · 정십이면체 · 정이십면체</small>`},
      {h:'구별하는 방법',b:`<b>면의 모양</b>과 <b>한 꼭짓점에 모인 면의 개수</b>로 구별해요.
       <table class="pv-t"><tr><th>면의 모양</th><th>모인 면 3개</th><th>4개</th><th>5개</th></tr>
       <tr><th>정삼각형</th><td>정사면체</td><td>정팔면체</td><td>정이십면체</td></tr>
       <tr><th>정사각형</th><td>정육면체</td><td>—</td><td>—</td></tr>
       <tr><th>정오각형</th><td>정십이면체</td><td>—</td><td>—</td></tr></table>`}],
    words:['정다각형','합동','한 꼭짓점에 모인 면','정다면체'],
    ex:'<b>정육면체</b> → 면은 모두 <b>정사각형</b>, 어느 꼭짓점에서나 모인 면은 <b>3개</b>'}};
const PV_FIG={
  ok:(m,hl,cap,o={})=>({m,hl,cap,o}),
};
const PV_CARDS={poly:[
  {h:'다면체일까?',t:'면이 모두 <b>다각형</b>이면 다면체 ○<br><b>굽은 면</b>이 있으면 ✕',figs:()=>[[TYPE.prism.mk(3),null,'삼각기둥 ○'],[TYPE.frustum.mk(4),null,'사각뿔대 ○'],[SOLIDS.cyl.mk(),null,'원기둥 ✕'],[SOLIDS.cone.mk(),null,'원뿔 ✕']]},
  {h:'면 · 모서리 · 꼭짓점',t:'<b>면</b>: 둘러싼 다각형 · <b>모서리</b>: 다각형의 변 · <b>꼭짓점</b>: 다각형의 꼭짓점',figs:()=>{const c=()=>SOLIDS.cube.mk();return[[c(),'one','면'],[c(),'E','모서리'],[c(),'allV','꼭짓점']]}},
  {h:'각기둥 · 각뿔대 · 각뿔',t:'<span class="sw b"></span>밑면 <span class="sw o"></span>옆면 — <b>밑면 개수 · 크기</b>와 <b>옆면 모양</b>으로 구별',figs:()=>[[TYPE.prism.mk(5),'all','각기둥<br><small>밑면 2개 같음 · 직사각형</small>'],[TYPE.frustum.mk(5),'all','각뿔대<br><small>밑면 2개 크기 다름 · 사다리꼴</small>'],[TYPE.pyramid.mk(5),'all','각뿔<br><small>밑면 1개 · 삼각형</small>']]},
  {h:'이름은 두 가지',t:'면의 개수로 <b>칠면체</b> · 모양으로 <b>오각뿔대</b><br><small>이름의 앞부분이 밑면의 모양</small>',figs:()=>[[TYPE.frustum.mk(5),'all','면 7개 → 칠면체<br>밑면 오각형 → 오각뿔대']]},
  {h:'층으로 보기',t:'같은 높이의 꼭짓점끼리 한 층 — <b>1층 · 2층 · 층 사이</b>',figs:()=>[[TYPE.prism.mk(5),'Fv','오각기둥<br><small>1층 5 · 2층 5</small>'],[TYPE.pyramid.mk(5),'Fv','오각뿔<br><small>1층 5 · 2층 1(꼭대기)</small>']]}]};
const pgSVG=(pts,ok)=>`<svg viewBox="0 0 100 100" width="96" height="96" role="img"><polygon points="${pts}" fill="${ok?'#c9d6f2':'#efe3c4'}" stroke="#1d2640" stroke-width="3" stroke-linejoin="round"/></svg>`;
PV_CARDS.regular=[
  {h:'정다각형',t:'<b>변의 길이</b>와 <b>각의 크기</b>가 모두 같은 다각형<br><small>직사각형은 변이, 마름모는 각이 달라서 정다각형이 아니에요.</small>',figs:()=>[[pgSVG('50,12 92,84 8,84',1),null,'정삼각형 ○'],[pgSVG('15,15 85,15 85,85 15,85',1),null,'정사각형 ○'],[pgSVG('5,28 95,28 95,72 5,72',0),null,'직사각형 ✕'],[pgSVG('50,8 80,50 50,92 20,50',0),null,'마름모 ✕']]},
  {h:'정다면체의 두 조건',t:'① 모든 면이 <b>합동인 정다각형</b> ② <b>꼭짓점마다</b> 모인 면의 개수가 같다<br><small>둘 중 하나라도 아니면 정다면체가 아니에요.</small>',figs:()=>[[SOLIDS.cube.mk(),'A','정육면체 ○<br><small>정사각형 · 모두 3개</small>'],[cuboid(),'A','직육면체 ✕<br><small>면이 직사각형</small>'],[bipyramid(),'V:3','삼각쌍뿔 ✕<br><small>3개인 곳, 4개인 곳</small>']]},
  {h:'정다면체는 다섯 가지',t:'면의 모양은 <b>정삼각형 · 정사각형 · 정오각형</b> 세 가지뿐<br><small>정삼각형으로 된 것이 세 가지예요.</small>',figs:()=>REG.map(R=>[SOLIDS[R.k].mk(),null,`${R.nm}<br><small>${R.face.slice(1)} · ${R.deg}개</small>`])},
  {h:'이름은 면의 개수로',t:'면이 <b>8개</b>면 정<b>팔</b>면체, <b>12개</b>면 정<b>십이</b>면체<br><small>이름만 보면 면의 개수를 알 수 있어요.</small>',figs:()=>[[SOLIDS.oct.mk(),'A','정팔면체<br><small>면 8개</small>'],[SOLIDS.dod.mk(),'A','정십이면체<br><small>면 12개</small>']]},
  {h:'층으로 세기',t:'같은 높이의 꼭짓점끼리 한 층 — <b>층마다 세어 더해요</b>',figs:()=>[[SOLIDS.oct.mk(),'Fv','정팔면체<br><small>1 + 4 + 1 = 6</small>'],[SOLIDS.ico.mk(),'Fv','정이십면체<br><small>1 + 5 + 5 + 1 = 12</small>']]}];
function pvCardHTML(c,i){return`<div class="pvh2"><span class="pvn">${i+1}</span><b>${c.h}</b></div><div class="pvfigs">${c.figs().map((f,k)=>`<figure>${typeof f[0]==='string'?`<div class="pvsvg">${f[0]}</div>`:`<canvas data-k="${k}"></canvas>`}<figcaption>${f[2]}</figcaption></figure>`).join('')}</div><div class="pvt">${c.t}</div>`}
function pvMount(host,c){const F=c.figs();$$('canvas',host).forEach(cv=>{const f=F[+cv.dataset.k],v=figure(cv,Object.assign(solidFig(f[0]),{visual:true}));
  if(f[1]==='one'){const b=f[0].base||[0],t=b.length>1?b[1]:b[0];v.fcol=i=>i===t?HL_SIDE:null;v.dirty=true}else if(f[1]==='allV'){v.mode='v';v.vcol=()=>'#e08a1e';v.dirty=true}else if(f[1])applyHl(v,f[0],f[1])})}
function pvWire(body,id){const C=PV_CARDS[id];if(!C)return;$$('.pvcard',body).forEach(b=>{const c=C[+b.dataset.i];pvMount(b,c);
  b.onclick=()=>{const bg=el('<div class="zoom-bg"></div>'),cd=el(`<div class="zoom-card pvz" role="dialog" aria-modal="true"><button type="button" class="zoom-x" aria-label="닫기">✕</button>${pvCardHTML(c,+b.dataset.i)}<p class="muted" style="margin:8px 0 0;font-size:15px">그림을 끌어서 돌려 볼 수 있어요.</p></div>`);
    const close=()=>{bg.remove();cd.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};bg.onclick=close;$('.zoom-x',cd).onclick=close;document.addEventListener('keydown',esc);document.body.append(bg,cd);pvMount(cd,c)}})}
function previewBox(id){const P=PREVIEW[id];if(!P)return'';
  if(PV_CARDS[id]){const TL=PTYPES[id]||[];return`<div class="card panel pv"><div class="pv-h"><b>미리 보기</b><span>정규 수업 전에 · 그림으로 먼저 만나요 · 카드를 누르면 크게 보여요</span></div>
    <div class="pv-cards2">${PV_CARDS[id].map((c,i)=>`<button type="button" class="pvcard" data-i="${i}">${pvCardHTML(c,i)}</button>`).join('')}</div>
    ${TL.length?`<div class="pv-row"><span class="pv-l">수업 뒤 연습할 유형</span>${TL.map(t=>`<span class="pv-ty">유형 ${t.no} · ${t.nm}</span>`).join('')}</div>`:''}</div>`}const TL=PTYPES[id]||[];return`<div class="card panel pv"><div class="pv-h"><b>미리 보기</b><span>정규 수업 전에 · 교과서 ${P.tb} · 카드를 누르면 크게 보여요</span></div>
  <div class="pv-ct">오늘의 핵심 <small>이것만은 꼭!</small></div>
  <div class="pv-cards">${P.core.map((c,i)=>`<button type="button" class="pvc zc"><span class="pvn">${i+1}</span><b class="pvh">${c.h}</b><div class="pvb">${c.b}</div></button>`).join('')}
   <button type="button" class="pvc ex zc"><span class="pvn">예</span><b class="pvh">예시로 확인</b><div class="pvb">${P.ex}</div></button></div>
  <div class="pv-row"><span class="pv-l">낱말</span>${P.words.map(w=>`<span class="pv-w">${w}</span>`).join('')}</div>
  ${TL.length?`<div class="pv-row"><span class="pv-l">수업 뒤 연습할 유형</span>${TL.map(t=>`<span class="pv-ty">유형 ${t.no} · ${t.nm}</span>`).join('')}</div>`:''}
  </div>`}
/* 카드 확대: .zc 카드를 누르면 화면 가운데 크게 */
function zoomOpen(node){const bg=el('<div class="zoom-bg"></div>'),cd=el(`<div class="zoom-card" role="dialog" aria-modal="true"><button type="button" class="zoom-x" aria-label="닫기">✕</button><div class="zoom-in">${node.innerHTML}</div></div>`);
  const close=()=>{bg.remove();cd.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};
  bg.onclick=close;$('.zoom-x',cd).onclick=close;document.addEventListener('keydown',esc);document.body.append(bg,cd)}
document.addEventListener('click',e=>{const c=e.target.closest('.zc');if(c&&!e.target.closest('.term'))zoomOpen(c)});
/* 화면: 차시 */
function viewLesson(id,tab){
  const L=LESSONS.find(l=>l.id===id);const p=prog(id);
  crumbs.innerHTML=`<span class="sep">›</span><a href="#unit-${L.unit||'solid'}">${unitOf(L.unit||'solid').name}</a><span class="sep">›</span><span>${L.title}</span>`;
  const doneOf={concept:p.concept,explore:p.explore,steps:p.steps>0,practice:p.prac.solved>=5};
  app.innerHTML=`<div class="lesson-head"><div class="kicker">${L.no}차시${L.tb?` · <span class="tbref">교과서 ${L.tb}</span>`:''}</div><h1>${L.title}</h1></div>
   <div class="tabs" role="tablist">${TABS.map((t,i)=>`<button type="button" role="tab" class="tab ${t.id===tab?'on':''} ${doneOf[t.id]?'done':''}" data-tab="${t.id}" aria-selected="${t.id===tab}"><span class="num">${doneOf[t.id]&&t.id!==tab?CHECK:i+1}</span><span class="twho" title="${t.who==='T'?'선생님과 함께':'혼자 하기'}">${t.who==='T'?'👩‍🏫':'🙋'}</span><span class="tl">${t.t}<small>${t.s}</small></span></button>`).join('')}</div>
   <div id="tabBody"></div>`;
  $$('.tab',app).forEach(b=>b.onclick=()=>{location.hash=id+(b.dataset.tab==='concept'?'':'-'+b.dataset.tab)});
  const body=$('#tabBody');
  const nextBtn=(label,to)=>`<div class="next-row"><a class="btn primary" href="#${id}-${to}">${label} →</a></div>`;
  if(tab==='concept'){CONCEPT[id](body);body.insertAdjacentHTML('afterbegin',previewBox(id));pvWire(body,id);body.insertAdjacentHTML('beforeend',nextBtn('같이 풀기 (정규 수업 뒤에)','steps'));if(typeof mountConceptPlus==='function')mountConceptPlus(body,id);if(!(window.CONCEPT_QUIZ&&window.CONCEPT_QUIZ[id])){p.concept=true;save();award(5,'concept:'+id)}}
  if(tab==='explore'){EXPLORE[id](body);body.insertAdjacentHTML('beforeend',nextBtn('혼자 풀기','practice'));p.explore=true;save()}
  DB._last={id,tab};save();
  if(tab==='steps')viewSteps(body,id);
  if(tab==='practice'){viewPractice(body,id);body.insertAdjacentHTML('beforeend',`<div class="card panel pw-cta"><b>🖨 마지막 점검</b> · 배운 유형을 섞은 <b>인쇄용 학습지</b>로 시험처럼 풀어 봐요. <a class="btn ghost" href="#print-${id}">점검 학습지 만들기 →</a></div>`)}
}
const STEPGEN={poly:GEN.polyStep,types:GEN.typesStep,area:GEN.areaStep};
/* 유형 고르기 화면 (대청 수학 「기초 연습」처럼 카드에서 유형을 골라 들어가요) */
function tyPicker(host,{TL,head,mix,stat,rec,onPick}){
  host.innerHTML=`<div class="tp-h">${head}</div><div class="tpick">${mix?`<button type="button" class="tpc mix" data-no="0"><span class="tpn">섞어서</span><b>유형 섞어 풀기</b><div class="d">${mix}</div></button>`:''}${TL.map(t=>`<button type="button" class="tpc${rec(t)?' rec':''}" data-no="${t.no}"><span class="tpn">유형 ${t.no}</span>${rec(t)?'<span class="tprec">추천</span>':''}<b>${t.nm}</b><div class="d">${t.key}</div><div class="s"><span>${/쪽/.test(t.tb)?'교과서 ':''}${t.tb}</span><span>${stat(t)}</span></div></button>`).join('')}</div>`;
  $$('.tpc',host).forEach(b=>b.onclick=()=>onPick(+b.dataset.no));
}
const tyBar=(T_,label)=>`<div class="tybar"><span class="tyn">${T_?'유형 '+T_.no:'섞어서'}</span><b>${T_?T_.nm:'유형 섞어 풀기'}</b>${T_?`<span class="tytb">${/쪽/.test(T_.tb)?'교과서 ':''}${T_.tb}</span>`:''}<button type="button" class="btn tyback">🔀 다른 유형 고르기</button></div>`;
function viewSteps(body,id){
  const p=prog(id),TL=PTYPES[id];p.tyS=p.tyS||{};
  const wrap=el(`<div><div class="card panel"><div class="statbar stS"><div class="stat"><small>단계 문제를 끝까지 푼 횟수</small><b>${p.steps}</b></div>
    <span class="muted" style="font-size:15px">왼쪽은 선생님 풀이, 오른쪽은 내가 푸는 같은 유형 문제예요. 막히면 왼쪽의 같은 단계를 보세요.</span></div><div id="tyHost"></div><div id="probHost"></div></div></div>`);
  body.appendChild(wrap);
  const SG0=GEN[id+'Step2']?id+'Step2':({poly:'polyStep',types:'typesStep',area:'areaStep',regular:'regularStep'}[id]||(GEN[id+'Step']?id+'Step':id));
  const nextUndone=()=>TL.find(t=>!p.tyS[t.no]);
  const pickScreen=()=>{$('#probHost',wrap).innerHTML='';tyPicker($('#tyHost',wrap),{TL,head:'<b>유형 고르기</b><span>왼쪽에서 선생님이 풀어 주는 <b>풀이 예시</b>를 보고, 오른쪽에서 같은 유형 문제를 직접 풀어요. 유형 1부터 차례로 하면 좋아요.</span>',
    stat:t=>p.tyS[t.no]?`✓ ${p.tyS[t.no]}번 풀었어요`:'아직 안 풀었어요',rec:t=>t===nextUndone(),onPick:no=>pair(no)})};
  const ansOf=P=>P.title+JSON.stringify(P.steps.map(st=>st.ans)),sigOf=P=>P.ptype+'|'+(P.sig||'')+'|'+P.steps.map(st=>(st.tag||'')+st.type).join(',');
  /* 한 쌍: 왼쪽 풀이 예시(교사) + 오른쪽 같은 모양의 문제(학생) */
  const pair=(cur,exSeed)=>{const T_=TL.find(t=>t.no===cur),key=tyKey(id,cur);exSeed=exSeed||newSeed();
    const ex=GEN[key](exSeed);let seed,prob;for(let t=0;t<300;t++){seed=newSeed();prob=GEN[key](seed);if(sigOf(prob)===sigOf(ex)&&ansOf(prob)!==ansOf(ex))break}
    $('#tyHost',wrap).innerHTML=tyBar(T_,'유형 고르기');$('.tyback',wrap).onclick=()=>{if(!subLeave())pickScreen()};subEnter(pickScreen);liveSub(`유형 ${T_.no} · ${T_.nm}`);
    const host=$('#probHost',wrap);host.innerHTML=`<div class="tykey"><span>핵심</span>${T_.key}</div><div class="pair">
      <section class="pl"><div class="ph"><span class="wktag">선생님 풀이</span><span>「풀이 보기 ▶」로 한 단계씩</span><button type="button" class="btn ghost mini exAll">모두 펼치기</button></div><div class="exHost"></div></section>
      <section class="pr"><div class="ph"><span class="trytag">내가 풀기</span><span>같은 유형 · 숫자만 달라요</span><button type="button" class="btn ghost mini exShow">선생님 풀이 전체 보기</button></div><div class="tryHost"></div></section></div>`;
    ex.title=stripTB(ex.title);prob.title=stripTB(prob.title);
    let rc=0;renderProblem($('.exHost',host),ex,{mode:'steps',visual:true,worked:true,onStep:()=>setTimeout(()=>sync(rc))});
    $('.exShow',host).onclick=e=>{const pr=$('.pair',host),on=pr.classList.toggle('showex');e.target.textContent=on?'선생님 풀이 접기':'선생님 풀이 전체 보기';if(on){let g=0;while($('.exHost .wkbtn',host)&&g++<20)$('.exHost .wkbtn',host).click();$('.pl',host).scrollIntoView({behavior:'smooth',block:'start'})}};
    $('.exAll',host).onclick=()=>{let g=0;while($('.exHost .wkbtn',host)&&g++<20)$('.exHost .wkbtn',host).click()};
    const sync=i=>{rc=i;$$('.exHost .step',host).forEach((li,k)=>li.classList.toggle('sync',k===i));
      const cl=$('.tryHost .step.cur',host),es=ex.steps[i];if(!cl||!es||$('.mstep',cl))return;
      cl.insertBefore(el(`<details class="mstep"><summary>선생님 풀이 · 같은 단계 보기</summary><div class="mq">${es.q}</div><div class="wk"><span class="wka">${fmtAns(es)}</span>${(es.why||es.hint||es.ok)?`<span class="wkw">${es.why||es.hint||es.ok}</span>`:''}</div></details>`),cl.firstChild)};
    renderProblem($('.tryHost',host),prob,{mode:'steps',visual:true,rep:{lesson:id,gen:key,seed},onStep:i=>setTimeout(()=>sync(i)),onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{sync(-1);logAttempt({lesson:id,kind:'steps',good,wrongs,mode,gen:key,seed,ptype:prob.ptype,stepWrongs,revealed});dayBump('steps');
      if(good){p.steps++;p.tyS[cur]=(p.tyS[cur]||0)+1;save();$('.stat b',wrap).textContent=p.steps;award(10,null,'단계 문제를 끝까지 풀었어요')}else{award(4,null,'틀려도 끝까지 했어요');addReview(key,seed,id);box.insertAdjacentHTML('afterbegin','<span style="flex-basis:100%;font-size:15px">이 문제는 복습 노트에 넣었어요.</span>')}
      const nx=TL.find(t=>t.no>cur);
      const nb=el(`<span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-k="same">같은 유형 하나 더</button><button type="button" class="btn ghost" data-k="ex">새 풀이 예시로</button>${nx?`<button type="button" class="btn primary" data-k="next">유형 ${nx.no} · ${nx.nm} →</button>`:`<a class="btn primary" href="#${id}-practice">혼자 풀러 가기 →</a>`}</span>`);
      $('[data-k=same]',nb).onclick=()=>pair(cur,exSeed);$('[data-k=ex]',nb).onclick=()=>pair(cur);if(nx)$('[data-k=next]',nb).onclick=()=>pair(nx.no);box.appendChild(nb)}})};
  const go=()=>{const seed=newSeed(),prob=GEN[SG0](seed);
    renderProblem($('#probHost',wrap),prob,{mode:'steps',visual:true,rep:{lesson:id,gen:SG0,seed},onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{logAttempt({lesson:id,kind:'steps',good,wrongs,mode,gen:SG0,seed,ptype:prob.ptype,stepWrongs,revealed});dayBump('steps');
      if(good){p.steps++;save();$('.stat b',wrap).textContent=p.steps;award(10,null,'단계 문제를 끝까지 풀었어요')}else{award(4,null,'틀려도 끝까지 했어요');addReview(SG0,seed,id)}
      const nb=el(`<span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn">하나 더</button><a class="btn primary" href="#${id}-practice">혼자 풀러 가기 →</a></span>`);$('button',nb).onclick=go;box.appendChild(nb)}})};
  if(TL)pickScreen();else go();
}
function viewPractice(body,id){
  const p=prog(id),P=p.prac,curL=LESSONS.find(l=>l.id===id)||{};
  const wrap=el(`<div class="card panel"><div class="statbar">
     <div class="stat"><small>푼 문제</small><b id="sSolved">${P.solved}</b></div>
     <div class="stat"><small>연속 정답</small><b id="sStreak">${P.streak}</b></div>
     <span class="lvl" id="sLvl"></span>${(DB._rev||[]).length?`<a class="lvl" style="margin-left:0;background:#fff" href="#review">복습 노트 · ${(DB._rev||[]).length}문제</a>`:''}</div><div id="tyHost"></div><div id="practHost"></div></div>`);
  body.appendChild(wrap);
  const TL=PTYPES[id];P.ty=P.ty||{};
  /* 유형 별: ★1 한 번에 맞힌 문제 2개 · ★2 연속 3개 · ★3 연속 5개 → 별 3개면 그 유형 완성 */
  const tyStars=x=>x?(x.best>=5?3:x.best>=3?2:x.ok>=2?1:0):0;
  const starStr=k=>'★'.repeat(k)+'☆'.repeat(3-k);
  const nextGoal=x=>{const k=tyStars(x),ok=x?x.ok:0,run=x?x.run||0:0;return k===0?`한 번에 맞히기 ${ok}/2`:k===1?`연속 정답 ${run}/3`:k===2?`연속 정답 ${run}/5`:'이 유형 완성!'};
  const progHTML=T_=>{if(!T_)return'';const x=P.ty[T_.no],k=tyStars(x),run=x?x.run||0:0;
    return`<div class="typrog"><span class="tystar s${k}" aria-label="별 ${k}개">${starStr(k)}</span><span class="tyrun">🔥 연속 정답 <b>${run}</b></span><span class="tygoal">${k<3?'다음 별: ':''}<b>${nextGoal(x)}</b></span>${k===3?'<span class="tydone">다른 유형도 도전해 봐요</span>':''}</div>`};
  const acc=t=>{const x=P.ty[t.no];return x?`<span class="tystar s${tyStars(x)}">${starStr(tyStars(x))}</span> ${x.ok} / ${x.n} 맞힘`:'<span class="tystar s0">☆☆☆</span> 아직 안 풀었어요'};
  const weak=t=>{const x=P.ty[t.no];return x&&x.n>=2&&x.ok/x.n<0.6};
  const pickScreen=()=>{$('#practHost',wrap).innerHTML='';tyPicker($('#tyHost',wrap),{TL,head:'<b>유형 고르기</b><span>한 유형씩 연습하거나, 섞어서 풀며 어떤 유형인지 스스로 알아봐요. 많이 틀린 유형에는 <b>추천</b>이 붙어요.</span>',
    mix:'모든 유형이 섞여 나와요. 풀고 나면 어떤 유형이었는지 알려 주고, 맞힌 문제는 그 유형 별에도 똑같이 쌓여요.',stat:acc,rec:weak,onPick:no=>{P.mode=no;save();next()}})};
  const upd=()=>{$('#sSolved',wrap).textContent=P.solved;$('#sStreak',wrap).textContent=P.streak;$('#sLvl',wrap).textContent=P.level>=2?'단계 없이 도전 중':'단계 따라 풀기';save()};
  function next(){
    let seed,isRetry=false;
    P.retry.forEach(x=>x.due--);const ri_=P.retry.findIndex(x=>x.due<=0);
    let rg=null;if(ri_>=0){seed=P.retry[ri_].seed;rg=P.retry[ri_].g||null;P.retry.splice(ri_,1);isRetry=true}else seed=newSeed();
    const TM=TL&&P.mode?TL.find(t=>t.no===P.mode):null;
    if(TL){$('#tyHost',wrap).innerHTML=tyBar(TM,'유형 고르기')+progHTML(TM);$('.tyback',wrap).onclick=()=>{if(!subLeave())pickScreen()};subEnter(pickScreen);liveSub(TM?`유형 ${TM.no} · ${TM.nm}`:'섞어서')}
    // 섞어 풀기: 지난 차시(이미 공부를 시작한 차시) 문제를 열에 셋쯤 섞어요. 다시 도전 문제는 섞지 않아요.
    const mk=x=>GEN['mix_'+x]?'mix_'+x:GEN[x+'2']?x+'2':x;
    const prevL=LESSONS.filter(l=>l.ready&&l.unit===curL.unit&&l.no<curL.no&&GEN[l.id]&&OBJ(DB[l.id]).concept);
    const mixL=!isRetry&&!TM&&prevL.length&&Math.random()<0.3?prevL[Math.floor(Math.random()*prevL.length)]:null,gid=rg||(TM?tyKey(id,TM.no):mk(mixL?mixL.id:id));
    const prob=GEN[gid](seed),TY=TM?{lid:id,T:TM}:typeOf(prob.ptype,mixL?mixL.id:id);
    if(TM)prob.title=`<details class="tykey"><summary>핵심 보기</summary>${TM.key}</details>`+stripTB(prob.title);
    if(isRetry)prob.title+='<span class="retry-tag">다시 도전</span>';
    if(mixL)prob.title='<span class="rv-from">섞어 풀기 · '+mixL.no+'차시 '+mixL.title+'</span><br>'+prob.title;
    renderProblem($('#practHost',wrap),prob,{mode:P.level>=2?'final':'steps',rep:{lesson:id,gen:gid,seed},onDone:({good,usedSteps,mode,wrongs,stepWrongs,revealed,box})=>{
      const lid=LESSON_OF[gid]||id;
      logAttempt({lesson:lid,kind:'practice',good,wrongs,mode,gen:gid,seed,ptype:prob.ptype,stepWrongs,revealed,mixed:!!mixL});
      let gained=0;if(TY&&TY.lid===id){const x=P.ty[TY.T.no]=P.ty[TY.T.no]||{n:0,ok:0};const k0=tyStars(x);x.n++;if(good&&wrongs===0){x.ok++;x.run=(x.run||0)+1;x.best=Math.max(x.best||0,x.run)}else x.run=0;gained=tyStars(x)-k0;
        if(gained>0){const k=tyStars(x);award(k*5,null,`유형 별 ${k}개`);toast(`유형 ${TY.T.no} 별 ${k}개! ${starStr(k)}${k===3?' 이 유형 완성이에요!':''}`)}}
      if(TY&&!TM)box.insertAdjacentHTML('afterbegin',`<div class="tyafter">이 문제는 <b>${TY.lid===id?'':(LESSONS.find(l=>l.id===TY.lid)||{}).title+' · '}유형 ${TY.T.no} · ${TY.T.nm}</b>${TY.lid===id?` <span class="tystar s${tyStars(P.ty[TY.T.no])}">${starStr(tyStars(P.ty[TY.T.no]))}</span> <small>${nextGoal(P.ty[TY.T.no])}</small>`:''}<span>${TY.T.key}</span></div>`);dayBump('prac');if(good&&wrongs===0)dayBump('clean');
      P.solved++;{const solo=mode==='final'&&!usedSteps&&prob.steps.length>1;award(good?(solo?5:3):1,null,good?(solo?'단계 없이 혼자 풀었어요':'연습 문제를 풀었어요'):'끝까지 도전했어요')}if(!good||wrongs>=2){addReview(gid,seed,lid);box.insertAdjacentHTML('afterbegin','<span style="flex-basis:100%;font-size:15px">헷갈린 문제라 복습 노트에 넣었어요.</span>')}
      if(good){P.fails=0;if(prob.steps.length>1&&P.level<2){P.streak++;if(P.streak>=3){P.level=2;toast('3번 연속 성공! 이제 단계 없이 도전해요.')}}else P.streak++}
      else{P.streak=0;P.fails++;if(!mixL)P.retry.push({seed,due:2,g:gid});if(P.level>=2&&P.fails>=2){P.level=1;P.fails=0;toast('다시 단계를 따라 풀어 봐요.')}}
      if(TL&&TM){const pg=$('.typrog',wrap);if(pg)pg.outerHTML=progHTML(TM);const x=P.ty[TM.no],k=tyStars(x);
        if(k===3&&gained>0||k===3&&(x.n%5===0)){const nx=TL.find(t=>t.no!==TM.no&&tyStars(P.ty[t.no])<3);const s=el(`<div class="tyswitch">🎉 <b>유형 ${TM.no}</b> 별 3개 완성! ${nx?`다음은 <b>유형 ${nx.no} · ${nx.nm}</b> 어때요?`:'모든 유형을 완성했어요. 섞어서 풀어 봐요!'} <button type="button" class="btn">🔀 다른 유형 고르기</button></div>`);$('button',s).onclick=()=>{if(!subLeave())pickScreen()};box.appendChild(s)}}
      upd();const nb=el('<button type="button" class="btn primary">다음 문제 →</button>');nb.onclick=next;box.appendChild(nb);nb.focus()}});
  }
  upd();if(TL&&PW_GO&&PW_GO.lid===id&&TL.some(t=>t.no===PW_GO.no)){P.mode=PW_GO.no;PW_GO=null;save();next()}else if(TL)pickScreen();else next();
}

