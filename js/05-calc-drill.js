/* ───────── 기초 연산: 주제 화면(viewCalcTopic)·시작점 찾기·틀린 풀이 찾기·오늘의 계산(viewDrill)·오늘의 길잡이 (T79에서 나눔) ───────── */
/* ── 화면: 주제 하나 ── */
function viewCalcTopic(id){if(id==='start'){viewCalcStart();return}if(id==='map'){viewCalcMap();return}if(id==='mix'||id.startsWith('mix-')){if(typeof HG_MIX==='object')HG_MIX.view(id.slice(4));return}const T=CALC.find(t=>t.id===id);if(!T){location.hash='#calc';return}stopSpeak();
  crumbs.innerHTML=`<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>${T.nm}</span>`;
  let L=calcMaxLv(id),mode='home',wayIdx=-1;const LV=T.lv||CALC_LV;
  const draw=()=>{const st=calcState(id),wList=T.ways.filter(Boolean),wN=wList.length,wd=T.ways.filter((w,k)=>w&&st.ways[k]).length;let wn=0;
    const nowStep=st.stars>=1?'prac':(wN>0&&wd===0)?'way':'prac';
    const steps=[];
    if(wN>0)steps.push({k:'way',nm:'생각하는 법',badge:wd>=wN?'':`${wd}/${wN}`,sub:wList.map(w=>w.t).join(' · '),done:wd>=wN,go:wd>0?'이어서 익히기 →':'익히기 시작 →',re:'다시 보기'});
    steps.push({k:'prac',nm:'연습해서 별 모으기',badge:st.stars>0?`★ ${st.stars}/${LV.length}`:'',sub:st.stars>=LV.length?`별 ${LV.length}개 완료 · 원하는 별로 다시 연습`:LV[L-1],done:st.stars>=LV.length,go:'연습하러 가기 →',re:'연습하기'});
    if(mode==='way'&&wN===0)mode='home';
    if(mode!=='home'&&mode!=='way'&&mode!=='prac')mode='home';
    if(mode==='home'){
      const wk=weakPre(id),W=calcPath(id);
      const ladMeta=W?`<div class="lad-bar lad-bar-foot"><span class="lad-where">${W.P.ic} ${W.P.nm} 갈래 · <b>${W.i+1}</b> / ${W.ids.length}칸</span><span class="lad-nav">${W.prev?`<a class="chip" href="#calc-${W.prev}">← 앞 칸 ${calcNm(W.prev)}</a>`:''}${W.next?`<a class="chip" href="#calc-${W.next}">다음 칸 ${calcNm(W.next)} →</a>`:''}<a class="chip" href="#calc-map">🗺 연결맵</a></span></div>`:'';
      app.innerHTML=`${calcBackBar()}<div class="unit-head ctop"><div class="ctop-h"><h1>${T.nm}</h1><div class="ctop-r">${starRow(st.stars,LV.length)}${typeof HG_FIRM==='object'?HG_FIRM.mark(id):''}</div></div><p class="ctop-use">${st.stars>=LV.length?`별 ${LV.length}개를 모두 모아 이 칸을 통과했어요. 언제든 다시 연습할 수 있어요.`:st.stars>0?`별 ${LV.length}개를 다 모으면 이 칸을 통과해요. (${st.stars} / ${LV.length})`:`차례대로 익히고 별 ${LV.length}개를 모아 봐요.`}${typeof HG_FIRM==='object'?HG_FIRM.note(id):''}</p></div>
       ${calcDue(id)?'<p class="calc-due">복습할 때예요! 하루 이틀 지나 다시 떠올리면 더 오래 기억해요.</p>':''}
       <ol class="croad">${steps.map((s,idx)=>{const isNow=s.k===nowStep&&!s.done;
         return`<li class="cr-item${isNow?' now':s.done?' done':''}"><span class="cr-no" aria-hidden="true">${s.done?CHECK:idx+1}</span><div class="cr-b"><div class="cr-t"><b>${s.nm}</b>${isNow?'<i class="ctag now">지금 할 일</i>':''}${s.badge?`<small class="cr-bg">${s.badge}</small>`:''}</div><p class="cr-sub">${s.sub}</p></div>${isNow?`<button type="button" class="btn primary cr-go" data-open="${s.k}">${s.go}</button>`:`<button type="button" class="btn ghost cr-open" data-open="${s.k}">${s.done?s.re:'열기'}</button>`}</li>`}).join('')}</ol>
       ${wk.length&&NUM(calcPeek(id).stars)<1?`<p class="croad-pre">막히면 먼저: ${wk.map(x=>`<a href="#calc-${x}">${calcNm(x)}</a>`).join(', ')}</p>`:''}
       ${typeof HG_SEE==='object'?HG_SEE.door(id):''}
       <details class="cmeta-fold"><summary>어디에 쓰여요? · 다른 칸 보기</summary><div class="cmeta-body"><p class="cmeta-use">어디에 쓰여요? <b>${T.use}</b></p>${ladMeta}</div></details>
       <div class="next-row" style="justify-content:flex-start"><a class="btn ghost" href="#calc">기초 연산 목록</a></div>`;
      $$('[data-open]',app).forEach(b=>b.onclick=()=>{mode=b.dataset.open;wayIdx=-1;if(mode==='way'){const k=T.ways.findIndex((w,i)=>w&&!calcState(id).ways[i]);if(k>=0&&T.ways[k].scene)wayIdx=k}/* [T278] 생각하는 법이 여럿인 칸도 첫날 그림극은 목록을 거치지 않고 바로 열어요 */stopSpeak();draw()});
      {const sg=$('.seeGo',app);if(sg)sg.onclick=()=>HG_SEE.open(id,()=>{mode='prac';wayIdx=-1;draw()})}
      return;
    }
    const curIdx=steps.findIndex(s=>s.k===mode),curStep=steps[curIdx]||steps[0];
    const validKs=T.ways.map((w,k)=>w?k:-1).filter(k=>k>=0),activeK=mode==='way'?(wN===1?validKs[0]:(wayIdx>=0&&T.ways[wayIdx]?wayIdx:-1)):-1;
    let panel='';
    if(mode==='way'){
      if(activeK>=0){
        const w=T.ways[activeK];
        panel=`<div class="card panel wfocus"><div class="wfocus-h"><h2>${w.t}</h2>${st.ways[activeK]?`<span class="wfocus-done">${CHECK} 익힘</span>`:''}</div><div class="wayBody"></div></div>`;
      }else{
        const nextUndoneK=validKs.find(k=>!st.ways[k]),K=KEYS[id];
        const keyNote=K?(K.fig?`<details class="cmeta-fold wkey-fold"><summary>💡 ${K.w} — 그림으로 뜻 보기</summary><div class="cmeta-body wkey-body">${keyCardHTML(id)}</div></details>`:`<p class="wpanel-key">💡 <b>${K.w}</b> · ${K.cue}</p>`):'';
        panel=`<div class="card panel wpanel"><p class="wpanel-sub">하나씩 눌러서 익혀요.${wd>0?` (${wd}/${wN})`:''}</p>${keyNote}
         <div class="ways">${T.ways.map((w,k)=>w?`<div class="way ${st.ways[k]?'done':k===nextUndoneK?'now':''}" data-k="${k}"><button type="button" class="wayHead" data-k="${k}"><span class="wn">${st.ways[k]?CHECK:++wn}</span><b>${w.t}</b><span class="wst">${st.ways[k]?'완료':k===nextUndoneK?'익히기 →':'보기'}</span></button></div>`:'').join('')}</div>
         <p class="calc-more ctab-skip"><button type="button" class="toPrac">바로 연습하기</button></p></div>`;
      }
    }else{
      const lvDesc=LV[L-1].replace(/^별\s*\d+\s*·\s*/,''),rule=typeof HG_AUTO==='object'?HG_AUTO.rule(id,L):{count:L>=LV.length?8:5,need:L>=LV.length?7:4,isLast:L>=LV.length},CNT=rule.count,needN=rule.need;
      const addFold=id==='add'&&typeof HG_ADDF==='object'?`<details class="cmeta-fold ptable-fold"><summary>내 덧셈 표 · 익힘 ${typeof HG_ADDF.known==='function'?HG_ADDF.known():0}/${HG_ADDF.PAIRS.length}</summary><div class="cmeta-body">${HG_ADDF.card()}</div></details>`:'';
      const factFold=id==='facts'?`<details class="cmeta-fold ptable-fold"><summary>내 구구단 표 · 익힘 ${factsKnown()}/36</summary><div class="cmeta-body">${factGridHTML()}<div class="fLearn"></div></div></details>`:'';
      const qb=st.stars>=LV.length&&typeof HG_AUTO==='object'&&HG_AUTO.isCore(id)?HG_AUTO.quickBest(id):null;
      const autoBonus=st.stars>=LV.length&&typeof HG_AUTO==='object'&&HG_AUTO.isCore(id)?`<div class="card panel auto-bonus"><p class="auto-bonus-t"><b>⚡ 바로 떠올리기 연습</b></p><p class="auto-bonus-sub">8문제를 막힘없이 떠올려 봐요. 타이머는 보이지 않아요.${qb!=null?` · 내 최고 <b>${qb}/8</b>`:''}</p><p class="ppanel-go"><button type="button" class="btn autoQuickGo">⚡ 8문제 바로 떠올리기 →</button></p></div>`:'';
      panel=`<div class="card panel ppanel"><div class="seg seg-thin calcLv" role="tablist" aria-label="별 번호">${range(LV.length).map(i=>i+1).map(k=>`<button type="button" data-l="${k}" class="${k===L?'on':''}" ${k>calcMaxLv(id)?'disabled':''}>${k>calcMaxLv(id)?'🔒 ':''}별 ${k}${k<=st.stars?' ★':''}</button>`).join('')}</div>
       <p class="ppanel-lv"><b>${lvDesc}</b>${st.best[L]!=null?` <small class="muted">· 내 최고 ${NUM(st.best[L])}%</small>`:''}</p>
       <p class="ppanel-goal">${CNT}문제 중 <b>${needN}문제 이상</b> 맞히면 별 ${L}${rule.isLast?' · 마무리 섞어 풀기':''}${L<=st.stars?' <span class="muted">(이미 받은 별)</span>':''}</p>
       ${wd===0&&L===1&&wN>0?'<p class="calc-hint">처음이라면 <button type="button" class="hint-way">생각하는 법 먼저 보기 →</button></p>':''}
       <p class="ppanel-go"><button type="button" class="btn primary calcGo">${CNT}문제 시작 →</button></p></div>${autoBonus}${factFold}${addFold}`;
    }
    const backLbl=(mode==='way'&&activeK>=0&&wN>1)?'‹ 생각하는 법':`‹ ${T.nm} 할 일`;
    const stepLbl=(mode==='way'&&activeK>=0&&wN>1)?`방법 ${validKs.indexOf(activeK)+1} / ${wN}`:`${curIdx+1} / ${steps.length} · ${curStep.nm}`;
    app.innerHTML=`${calcBackBar()}<div class="cfoc-bar"><button type="button" class="cfoc-back">${backLbl}</button><span class="cfoc-step">${stepLbl}</span></div>${panel}`;
    $('.cfoc-back',app).onclick=()=>{if(mode==='way'&&activeK>=0&&wN>1){wayIdx=-1}else{mode='home';wayIdx=-1}stopSpeak();draw()};
    const sk=$('.toPrac',app);if(sk)sk.onclick=()=>{mode='prac';wayIdx=-1;stopSpeak();draw()};
    if(mode==='way'){
      if(activeK>=0){
        wayFlow($('.wayBody',app),T,T.ways[activeK],()=>{const S=calcState(id),firstTime=!S.ways[activeK];S.ways[activeK]=1;if(!S.due)S.due=addDays(today(),1);save();if(firstTime)award(2,'calcway:'+id+':'+activeK);const h=$('.wfocus-h',app);if(h&&!$('.wfocus-done',h))h.insertAdjacentHTML('beforeend',`<span class="wfocus-done">${CHECK} 익힘</span>`)},
          {go:()=>{mode='prac';wayIdx=-1;stopSpeak();draw()},after:box=>{if(!box||$('.cWayGo',box))return;const S=calcState(id),nxK=validKs.find(k=>k!==activeK&&!S.ways[k]),canPrac=S.stars<1&&nxK!=null;
            const row=el(`<div class="next-row cWayGo" style="justify-content:flex-start;margin-top:8px;gap:8px;flex-wrap:wrap">${canPrac?'<button type="button" class="btn ghost cwMore">다음 생각하는 법</button><button type="button" class="btn primary cwPrac">연습하러 가기 →</button>':`<button type="button" class="btn primary cwMain">${nxK!=null?'다음 생각하는 법 →':'다음: 연습하러 가기 →'}</button>`}</div>`);box.appendChild(row);
            if(canPrac){$('.cwMore',row).onclick=()=>{wayIdx=nxK;stopSpeak();draw()};$('.cwPrac',row).onclick=()=>{mode='prac';wayIdx=-1;stopSpeak();draw()}}
            else{$('.cwMain',row).onclick=()=>{if(nxK!=null){wayIdx=nxK}else{mode='prac';wayIdx=-1}stopSpeak();draw()}}}});
      }else{
        $$('.wayHead',app).forEach(b=>b.onclick=()=>{wayIdx=+b.dataset.k;stopSpeak();draw()});
      }
    }else{
      const hw=$('.hint-way',app);if(hw)hw.onclick=()=>{mode='way';wayIdx=-1;stopSpeak();draw()};
      if(id==='facts')$$('.fgrid .fc',app).forEach(c=>c.onclick=()=>factLearn($('.fLearn',app),+c.dataset.a,+c.dataset.b));
      $$('.calcLv button',app).forEach(b=>b.onclick=()=>{L=+b.dataset.l;draw()});
      const aq=$('.autoQuickGo',app);if(aq)aq.onclick=()=>run(true);
      $('.calcGo',app).onclick=()=>run(false);
    }};
  function run(quick=false){stopSpeak();const r=mulberry(newSeed()),rule=typeof HG_AUTO==='object'?HG_AUTO.rule(id,L):{count:L>=LV.length?8:5,need:L>=LV.length?7:4,isLast:L>=LV.length},CNT=quick?8:rule.count,isAuto=quick||(typeof HG_AUTO==='object'&&HG_AUTO.isAuto(id,L));let Q;
    if(quick)Q=HG_AUTO.quickSet(id,r,CNT);
    else if(id==='facts')Q=factSet(L,r,CNT);
    else if(T.plan)Q=T.plan(L,r).reduce((A,p)=>{let q;for(let k=0;k<12;k++){q=calcQ(T,p.L,r,p.kind);if(!A.some(x=>x.q===q.q))break}return[...A,q]},[]);   /* [T268] 칸이 정한 차례대로(쉬운 것부터) */
    else{Q=[];const seen=new Set(),mk=()=>calcQ(T,L,r);for(let i=0;i<80&&Q.length<CNT;i++){const q=mk(),k=q.q+'|'+q.ans;if(seen.has(k))continue;seen.add(k);Q.push(q)}
      for(let i=0;i<40&&Q.length<CNT;i++){const q=mk();if(Q.slice(-3).some(x=>x.q===q.q))continue;Q.push(q)}Q=Q.slice(0,CNT)}  /* 문제가 적은 단계는 간격을 두고 다시 묻기 */
    app.innerHTML=`${calcBackBar()}<div class="cfoc-bar"><button type="button" class="cfoc-back calcStop">‹ 그만하기</button><span class="cfoc-step">${T.nm} · ${quick?'⚡ 바로 떠올리기':`별 ${L}`}</span></div>
     <div class="card panel pdr-card"><div class="drill"><div class="dbar"></div><div class="dmeta"><span class="dNo"></span></div><div class="dq"></div><div class="dflash" aria-live="polite"></div><div class="dIn"></div></div></div>`;
    $('.calcStop',app).onclick=()=>{if(id==='facts')save();draw()};
    drillRun(Q,{label:quick?`${T.nm} 바로 떠올리기`:`${T.nm} 별 ${L} 연습`,auto:isAuto,onAnswer:(q,res)=>{if(q.fact)factRecord(q.fact,res.ok,res.ms);else if(isAuto&&typeof HG_CSIG==='object')HG_CSIG.ms(id,res.ok,res.ms)},
      onFinish:(first,info)=>{const n=info.total;
        if(quick){const rec=HG_AUTO.recordFast(id,0,info.fast,n);if(first>=7&&info.fast>=6)calcSchedule(id,10);save();dayBump('calc');const fx=Math.min(NUM(info.fixed),FIX_MAX),fin=calcFinishPts(n,true);award(fin,null,'바로 떠올리기 연습');
          $('.dIn',app).innerHTML=`<div class="feedback ok" style="text-align:center"><b>⚡ 바로 떠올리기 연습 완료!</b><br>처음에 맞힌 문제 <b class="rm">${first}</b> / ${n}</div>
            ${HG_AUTO.summaryHTML(info.fast,n,info.fastFixed,rec)}
            ${ptsLine([['끝까지',fin],['다시 맞힘',fx*FIX_PTS]])}
            ${info.tip?`<p class="sum-tip"><b>자주 나온 실수</b> ${info.tip}</p>`:''}
            <div class="next-row" style="justify-content:center"><button type="button" class="btn calcBack">${T.nm}</button><button type="button" class="btn primary calcAgain">한 번 더</button></div>`;
          $('.calcBack',app).onclick=()=>{mode='home';draw()};$('.calcAgain',app).onclick=()=>run(true);return}
        const st=calcState(id),rep=L<=NUM(st.stars),prev=st.best[L]==null?null:NUM(st.best[L]);st.n++;st.last=today();const pct=Math.round(first*100/n);if(typeof HG_CSIG==='object')HG_CSIG.onPractice(id,L,pct);/*[T138]*/if(typeof HG_GROW==='object')HG_GROW.first(id,L,pct);/*[T142]*/if(st.best[L]==null||pct>NUM(st.best[L]))st.best[L]=pct;
        const need=rule.need,star=first>=need&&L>st.stars;if(star)st.stars=L;if(first<need&&typeof HG_DIAG==='object'&&HG_DIAG.onEstMiss)HG_DIAG.onEstMiss(id);calcSchedule(id,Math.round(first*10/n));const autoHtml=isAuto?HG_AUTO.summaryHTML(info.fast,n,info.fastFixed,HG_AUTO.recordFast(id,L,info.fast,n)):'';save();dayBump('calc');const fin=calcFinishPts(n,rep),fresh=!rep&&award(3,'calctry:'+id+':'+L,'다음 별 도전');award(fin,null,rep?'받은 별 다시 하기':'끝까지 했어요');if(star)award(5,'calc:'+id+':'+L,`${L}단계 별`);
        /* [T269] 별 1 묶음을 두 번 이어서 못 넘으면 '한 번 더' 대신 첫날 그림극을 다시 권해요(생각하는 법이 그림극인 칸) */
        const l3=Array.isArray(st.last3)?st.last3.slice(-2):[],twice=L===1&&first<need&&!!(T.ways[0]&&T.ways[0].scene)&&l3.length===2&&l3.every(x=>x[0]===1&&x[1]<need*100/n);
        const fx=Math.min(NUM(info.fixed),FIX_MAX),vsMe=prev==null?'':pct>prev?`<br>내 최고 기록 ${prev}% → 오늘 ${pct}%. 지난번의 나를 넘었어요!`:`<br>내 최고 기록 ${prev}% · 오늘 ${pct}%`;
        $('.dIn',app).innerHTML=`<div class="feedback ${first>=need?'ok':''}" style="text-align:center"><b>${effortLine(NUM(info.fixed),fresh)}</b><br>처음에 맞힌 문제 <b class="rm">${first}</b> / ${n}${vsMe}<br>${star?`별 ${L}을 받았어요!${L<LV.length?' 다음 별이 열렸어요.':' 이 계산은 다 익혔어요!'}`:first>=need?'한 번 더 맞혔어요. 이 별은 이미 받았어요.':twice?'두 번 해도 잘 안 됐어요. 그림으로 다시 배워 봐요.':`${need}문제 이상 맞히면 별을 받아요. 쪼개서 푼 문제를 떠올리며 한 번 더 해 봐요.`}</div>
          ${autoHtml}
          ${(()=>{const bs=calcPre(id).filter(x=>!calcDone(x));if(!(first<need&&bs.length))return'';const L=calcNm(bs[bs.length-1]);return`<p class="sum-tip lad-back"><b>바탕 다지기</b> ${bs.map(x=>`<a href="#calc-${x}">${calcNm(x)}</a>`).join(', ')}${josa(L,'을','를').slice(L.length)} 먼저 다지면 이 계산이 훨씬 쉬워져요.</p>`})()}
          ${ptsLine([[rep?'받은 별 다시 하기':'끝까지',fin],['다시 맞힘',fx*FIX_PTS],['다음 별 도전',fresh?3:0],['별',star?5:0]])}
          ${info.tip?`<p class="sum-tip"><b>자주 나온 실수</b> ${info.tip}</p>`:''}
          <p class="sum-space">${id==='facts'?`구구단 표: 빠르게 맞힘 <b>${FACTS.filter(([a,b])=>fs0(fk(a,b)).lv>=2).length}</b>칸 · 익힘 <b>${factsKnown()}</b>칸. 다른 날 한 번 더 빠르게 맞히면 익힘이 돼요.<br>`:''}내일 오늘의 계산에서 다시 만나요. 하루 지나 다시 떠올리면 더 오래 기억해요.</p>
          ${(()=>{const FL=OBJ(DB._needCalc).id===id&&calcFromLesson();if(!FL)return'';if(first>=need){delete DB._needCalc;save()}
            return`<div class="calc-ret"><b>${first>=need?'막혔던 계산을 해냈어요!':'잘 연습했어요.'}</b> 이제 하던 차시로 돌아가요.<a class="btn primary" href="#${FL.id}-steps">${FL.no}차시 ${FL.title}로 돌아가기 →</a></div>`})()}
          <div class="next-row" style="justify-content:center">${twice?'':`<button type="button" class="btn calcBack">${T.nm}</button>`}<button type="button" class="btn${twice?'':' primary'} calcAgain">${star&&L<LV.length?'다음 별':'한 번 더'}</button>${twice?'<button type="button" class="btn primary calcWay">그림으로 다시 배우기 →</button>':''}</div>`;
        if(twice)$('.calcWay',app).onclick=()=>{mode='way';wayIdx=-1;stopSpeak();draw()};
        if(star&&!$('.calc-ret',app))calcNextNudge($('.dIn',app));if(star)celebrate('');if(!twice)$('.calcBack',app).onclick=()=>{mode='home';draw()};$('.calcAgain',app).onclick=()=>{if(star&&L<LV.length)L++;run(false)}}})}
  draw()}
/* [T21·T128] 기초 연산 한 단계를 끝내면(별을 받으면) 오늘의 길잡이에서 아직 안 한 다음 할 일로 안내해요 */
function calcNextNudge(box){if(!box)return;const first=NUM(dayState().c.calc)===1,S=typeof guideSteps==='function'?guideSteps():[],nx=S.find(x=>!x.done&&!/^기초 연산 · /.test(x.t));
  box.insertAdjacentHTML('afterbegin',`<div class="calc-nudge"><b>🎉 ${first?'오늘의 할 일 하나를 끝냈어요!':'하나 더 해냈어요!'}</b><span>${nx?`다른 것을 하러 가 볼까요? 다음 할 일은 <b>${nx.t}</b>예요.`:'오늘의 길잡이에 있는 할 일을 모두 했어요.'}</span>
    <span class="cn-go">${nx?`<a class="btn ghost" href="${nx.href}">${nx.t} →</a>`:''}<a class="btn ghost" href="#home">오늘의 길잡이 보기</a></span></div>`);}
/* ── 시작점 찾기: 맞았는지 하나씩 알려 주지 않고, 끝나고 추천 순서만 ── */
const DIAG=[['add',1],['add2',2],['facts',1],['facts',2],['facts',3],['div',1],['div',2],['order',1],['order',2],['fracbase',1],['fracbase',2]];
const DIAG_ORDER=['add','add2','facts','div','order','fracbase'];
const DIAG_WHY={add:'10 만들기는 모든 계산의 바탕이에요.',add2:'두 자리 계산은 넓이와 겉넓이를 더할 때 꼭 필요해요.',facts:'곱셈구구가 빨라지면 다른 계산이 훨씬 쉬워져요.',div:'나눗셈은 곱셈을 거꾸로 하는 거예요.',order:'계산 순서를 알면 긴 식도 풀 수 있어요.',fracbase:'뿔과 구의 부피에 분수가 나와요.'};
function viewCalcStart(){if(/** @type {any} */(window).HG_DIAG){/** @type {any} */(window).HG_DIAG.view();return}/*[T149] 응답시간 반영 2판*/stopSpeak();crumbs.innerHTML=`<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>시작점 찾기</span>`;
  app.innerHTML=`<div class="unit-head"><div><h1>시작점 찾기</h1><p>시험이 아니에요. ${DIAG.length}문제로 <b>어디서부터</b> 하면 좋을지 찾아요.</p></div></div>
   <div class="card panel"><ul class="calm"><li>모르면 <b>모르겠어요</b>를 눌러도 괜찮아요. 찍지 않는 게 더 도움이 돼요.</li><li>맞았는지는 끝나고 한꺼번에 알려 줘요.</li><li>시간은 재지 않아요. 천천히 해요.</li></ul><p style="margin:16px 0 0"><button type="button" class="btn primary dgGo">시작하기</button></p></div>`;
  $('.dgGo',app).onclick=()=>{const r=mulberry(newSeed()),Q=DIAG.map(([id,L])=>{const T=CALC.find(t=>t.id===id);return Object.assign({type:'num'},id==='facts'?T.gen(L,r,true):T.gen(L,r),{tid:id,lv:L})}),res={},lvRes={};let i=0;
    app.innerHTML=`<div class="unit-head"><div><h1>시작점 찾기</h1><p>천천히, 아는 만큼만 풀어요.</p></div></div><div class="card panel"><div class="drill"><div class="dbar"></div><div class="dmeta"><span class="dNo"></span></div><div class="dq"></div><div class="dflash" aria-live="polite"></div><div class="dIn"></div></div></div>`;
    const rec=(q,ok,ms)=>{res[q.tid]=res[q.tid]!==false&&ok;(lvRes[q.tid]=lvRes[q.tid]||{})[q.lv]=ok;if(q.fact)factRecord(q.fact,ok,ms);i++;const f=$('.dflash',app);f.textContent=i<Q.length?'좋아요, 다음 문제예요.':'';f.className='dflash';setTimeout(ask,reduced?0:500)};
    function ask(){$('.dbar',app).innerHTML=Q.map((q,k)=>`<i class="${k<i?'seen':k===i?'cur':''}"></i>`).join('');if(i>=Q.length){done();return}
      const q=Q[i];window.__cq=q;$('.dNo',app).textContent=`${i+1} / ${Q.length}`;$('.dq',app).innerHTML=q.q;const io=$('.dIn',app);io.innerHTML='';const t0=performance.now();let busy=false;
      io.appendChild(answerUI({type:q.type,suffix:q.suffix,choices:q.choices,mathChoices:q.mathChoices},v=>{if(busy)return true;const c=check({type:q.type,ans:q.ans},v);if(c==='nopi'){$('.dflash',app).textContent='π를 붙여서 답해요.';return false}busy=true;rec(q,c===true,performance.now()-t0);return true}));
      const sk=el('<p class="dhelp"><button type="button" class="t-mini">모르겠어요</button></p>');/** @type {any} */(sk.firstChild).onclick=()=>{if(busy)return;busy=true;rec(q,false,null)};io.appendChild(sk)}
    function done(){const plan=DIAG_ORDER.filter(id=>res[id]===false),good=DIAG_ORDER.filter(id=>res[id]),nm=id=>CALC.find(t=>t.id===id).nm;DB._calcDiag={d:today(),res,lvRes,plan};
      DIAG_ORDER.forEach(id=>{const s=calcState(id),lr=lvRes[id]||{};if(res[id]){s.unlock=calcLvN(id);if(!s.due){s.box=Math.max(s.box,1);s.due=addDays(today(),2)}}else if(lr[1]&&!lr[2]&&!lr[3]){s.unlock=Math.max(s.unlock,2)}else if(lr[1]&&lr[2]&&lr[3]===false){s.unlock=calcLvN(id)}});save();dayBump('diag');award(5,'calcdiag');
      app.innerHTML=`<div class="unit-head"><div><h1>시작점을 찾았어요</h1><p>잘하는 것은 지키고, 흔들리는 것부터 다져요.</p></div></div>
       ${good.length?`<div class="card panel"><h2 style="margin-top:0">잘하고 있어요</h2><p>${good.map(id=>`<span class="chip">${nm(id)}</span>`).join(' ')}</p><p class="muted" style="margin-bottom:0">이 칸들은 오늘의 계산에서 가끔 복습해요.</p></div>`:''}
       <div class="card panel"><h2 style="margin-top:0">${plan.length?'여기부터 해요':'시작점 찾기 문제를 모두 맞혔어요'}</h2>
        ${plan.length?`<ol class="dg-plan">${plan.map(id=>`<li><a href="#calc-${id}"><b>${nm(id)}</b><span>${DIAG_WHY[id]}</span></a></li>`).join('')}</ol><p class="muted">하루에 한 칸씩, 생각하는 법부터 익혀요.</p><p style="margin:0"><a class="btn primary" href="#calc-${plan[0]}">${nm(plan[0])} 시작하기</a></p>`
          :'<p>이번 시험 핵심 연산(원과 부채꼴, 입체도형)으로 바로 넘어가요.</p><p style="margin:0"><a class="btn primary" href="#calc-pi">π가 있는 계산 시작하기</a></p>'}</div>
       <div class="next-row" style="justify-content:flex-start"><a class="btn ghost" href="#calc">기초 연산 목록</a></div>`}
    ask()}}
/* ── [T36] 오늘의 계산 (총정리 2-4): ① 집중할 칸 2문제 + ② 섞기(복습 날이 된 칸 → 해 본 칸) · ③ 모자라면 지금 차시 바탕 계산 · 끝에 ⭐ 미리 도전 1문제
   길잡이에서 오면 6문제 고정(집중 2 + 섞기 4), 메뉴에서 오면 5/10문제를 고를 수 있어요. 같은 칸이 연달아 나오지 않게 섞어요. */
const DRILL_FOCUS=2,DRILL_GUIDE_N=6;
const lvOfT=t=>Math.max(1,Math.min(calcLvN(t.id),NUM(calcPeek(t.id).stars)||1));
/* ⭐ 미리 도전 기록 DB._calcPre = {id, n:맞힌 날 수(1), d:맞힌 날, miss:틀린 날, day:마지막으로 미리 도전을 한 날} */
function preCandidate(focus){const P=OBJ(DB._calcPre),t0=today();if(P.day===t0)return null;   /* 하루 1문제 */
  const fresh=t=>t&&calcVisible(t)&&!calcStarted(t.id)&&!diagOk(t.id);
  if(P.id&&!P.miss&&NUM(P.n)===1&&P.d<t0){const t=CALC.find(c=>c.id===P.id);if(fresh(t))return t}   /* 맞힌 다음 날 같은 칸 한 번 더 */
  const ready=t=>fresh(t)&&t!==focus&&!(P.miss&&P.id===t.id)&&calcPre(t.id).length>0&&calcPre(t.id).every(x=>calcDone(x));
  const lad=CALC_PATHS.flatMap(p=>p.ids).map(id=>CALC.find(c=>c.id===id)).filter(Boolean),base=lessonBaseIds();
  return lad.find(t=>base.includes(t.id)&&ready(t))||lad.find(t=>inExam(t)&&ready(t))||lad.find(ready)||null}
function preResult(id,ok){const P=OBJ(DB._calcPre),t0=today();let msg='';
  if(!ok){DB._calcPre={id,miss:t0,day:t0};if(typeof HG_DIAG==='object'&&HG_DIAG.onEstMiss)HG_DIAG.onEstMiss(id)}
  else if(P.id===id&&!P.miss&&NUM(P.n)===1&&P.d===addDays(t0,-1)){DB._calcSkip=OBJ(DB._calcSkip);DB._calcSkip[id]=t0;DB._calcPre={day:t0};msg='이틀 연속 맞혔어요! 이 칸은 건너뛰어도 돼요.'}
  else{DB._calcPre={id,n:1,d:t0,day:t0};msg='내일 미리 도전에서 한 번 더 확인해요.'}
  save();return msg}
function drillPlan(r,count=DRILL_GUIDE_N,opt={}){const out=[],focus=(typeof HG_ASSIGN==='object'&&HG_ASSIGN.focus())||calcNowT(),/*[T137] 선생님이 고른 계산 먼저*/nf=focus?Math.min(DRILL_FOCUS,count):0;
  const add=(t,L)=>{let q;const R=t.rev&&calcStarted(t.id)?t.rev(calcPeek(t.id),out.filter(x=>x.tid===t.id).length):{L};   /* [T268] 복습 때 낼 문제를 칸이 정해요(계산 ↔ 뜻) */
    for(let k=0;k<6;k++){q=calcQ(t,R.L,r,R.kind);if(!out.some(x=>x.q===q.q))break}out.push(q)};
  for(let i=0;i<nf;i++)add(focus,lvOfT(focus));
  const allDue=dueList().filter(t=>inExam(t)&&t!==focus),due=allDue.slice(0,Math.max(0,count-nf));
  due.forEach(t=>add(t,lvOfT(t)));
  const base=lessonBaseIds(),started=shuffle(r,CALC.filter(t=>calcVisible(t)&&t!==focus&&!due.includes(t)&&calcStarted(t.id)&&inExam(t))).sort((a,b)=>base.includes(b.id)-base.includes(a.id));
  for(const t of started){if(out.length>=count)break;add(t,lvOfT(t))}
  /* 모자랄 때: 지금 차시 바탕 계산으로(시험 범위 전체에서 아무거나 채우지 않아요). 처음 보는 칸이면 1단계라 💡 핵심 낱말이 바로 보여요 */
  const fill=base.map(id=>CALC.find(c=>c.id===id));let i=0;
  while(out.length<count&&fill.length&&i<60){const t=fill[i%fill.length];add(t,calcStarted(t.id)?lvOfT(t):1);i++}
  const again=[...new Set(out.map(q=>q.tid))].map(id=>CALC.find(c=>c.id===id)).filter(Boolean);i=0;
  while(out.length<count&&again.length&&i<60){const t=again[i%again.length];add(t,lvOfT(t));i++}
  const basics=EXAM_FOCUS.map(id=>CALC.find(t=>t.id===id)).filter(t=>t&&calcVisible(t));i=0;   /* 차시가 하나도 없는 사이트에서만 */
  while(out.length<count&&basics.length&&i<60){const t=basics[i%basics.length];add(t,lvOfT(t));i++}
  if(typeof HG_ADDF==='object')HG_ADDF.mix(out,r,count,nf,due.length,focus);   /* [T134] 덧셈 표 1~2문제 */
  if(typeof HG_DIAG==='object'&&HG_DIAG.mixSlow)HG_DIAG.mixSlow(out,r,count,nf,due,focus);   /* [T237] 시작점 찾기 빠르게 다지기 */
  const Q=shuffle(r,out.slice(0,count));for(let pass=0;pass<4;pass++)for(let j=1;j<Q.length;j++)if(Q[j].tid===Q[j-1].tid){const k=Q.findIndex((x,m)=>m>j&&x.tid!==Q[j].tid&&Q[m-1].tid!==Q[j].tid&&(m+1>=Q.length||Q[m+1].tid!==Q[j].tid));if(k>0)[Q[j],Q[k]]=[Q[k],Q[j]]}
  /* [T33] '친구의 틀린 풀이 찾기' · [T36] '이 계산에 떠올릴 낱말은?'(keyQuiz)은 넣지 않아요(선생님 결정) */
  const pt=opt.noPre?null:preCandidate(focus);
  if(pt){const q=calcQ(pt,1,r);q.extra=true;q.pre=true;q.onPre=ok=>preResult(pt.id,ok);Q.push(q)}
  return{Q,due,totalDue:allDue.length,focus:nf?focus:null,pre:pt}}
let DRILL_G=false;   /* 길잡이의 '오늘의 계산'으로 들어왔어요 → 6문제 고정 */
if(typeof document==='object'&&document&&document.addEventListener)document.addEventListener('click',e=>{const a=e.target&&e.target.closest&&e.target.closest('a[data-drill6]');if(a)DRILL_G=true},true);
function viewDrill(){crumbs.innerHTML=`<span class="sep">›</span><span>오늘의 계산</span>`;stopSpeak();
  const g6=DRILL_G;DRILL_G=false;
  const D=DB._drill=DB._drill||{},CNT=g6?DRILL_GUIDE_N:calcLenPref(),tm=!!lsGet('hangeoreum-drill-timer',false),{Q,due,totalDue,focus}=drillPlan(mulberry(newSeed()),CNT);
  const nQ=Q.filter(q=>!q.extra).length,hasPre=Q.some(q=>q.pre),firstWay=focus&&!calcStarted(focus.id)&&focus.ways&&focus.ways.length;
  app.innerHTML=`${calcBackBar()}<div class="unit-head drill-head"><div><h1>오늘의 계산</h1><p>${g6?`길잡이 ${nQ}문제 · <b>집중할 칸 ${focus?DRILL_FOCUS:0}</b> + 섞기 ${nQ-(focus?DRILL_FOCUS:0)}`:`섞어서 ${nQ}문제`}${hasPre?' + ⭐ 미리 도전 1':''}. 빠르기보다 <b>정확하게</b>가 먼저예요.</p></div>
    ${g6?'':`<div class="seg seg-thin drillCnt" role="tablist" aria-label="문제 수"><button type="button" data-n="5" class="${CNT===5?'on':''}">5문제</button><button type="button" data-n="10" class="${CNT===10?'on':''}">10문제</button></div>`}</div>
   ${focus||due.length?`<div class="drill-meta">${focus?`<p class="drill-due drill-focus"><b>집중할 칸</b> <a href="#calc-${focus.id}">${focus.nm}</a> <small class="muted">${typeof HG_ASSIGN==='object'&&HG_ASSIGN.isFocus(focus)?'선생님이 고른 계산이에요.':calcNowWhy(focus)}</small></p>`:''}${due.length?`<p class="drill-due"${totalDue>due.length?` title="밀린 복습 ${totalDue}개 중 부담 없이 ${due.length}개만 먼저 해요"`:''}><b>오늘 복습</b> ${due.map(t=>`<span class="chip">${t.nm}</span>`).join(' ')}</p>`:''}</div>`:''}${!OBJ(DB._calcDiag).d&&!CALC.some(t=>calcStarted(t.id))?'<p class="drill-hint">처음이라면 <a href="#calc-start">시작점 찾기</a>부터 해도 좋아요.</p>':''}
   <div class="drillHost"></div>
   <p class="drill-opt"><label><input type="checkbox" class="tmT"${tm?' checked':''}> 시간 재기</label> <span class="muted">· 시간은 내 기록과 비교할 때만 써요.</span></p>`;
  const hostBox=$('.drillHost',app);let t0=performance.now(),timer=null;const fmt=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  $$('.drillCnt button',app).forEach(b=>b.onclick=()=>{lsSet('hangeoreum-calc-len',+b.dataset.n);viewDrill()});
  $('.tmT',app).onchange=e=>{lsSet('hangeoreum-drill-timer',e.target.checked);const tt=$('.dTime',app);if(tt)tt.hidden=!e.target.checked};
  /* 집중할 칸을 처음 보면: 그 칸의 '생각하는 법'을 보기 → 혼자로 짧게 하고 문제로 들어가요(처음 배울 땐 한 가지, 익힐 땐 섞기) */
  if(firstWay){const w=focus.ways[0];
    hostBox.innerHTML=`<div class="card panel drill-way"><h2 style="margin-top:0">${focus.nm}</h2><p class="muted" style="margin-top:-4px">처음 보는 칸이에요. 생각하는 법을 짧게 익히고 ${nQ}문제로 들어가요.</p><div class="wayBody"></div><p class="calc-more dw-skip"><button type="button" class="dwSkip">건너뛰고 바로 풀기</button></p></div>`;
    $('.dwSkip',hostBox).onclick=start;
    wayFlow($('.wayBody',hostBox),focus,w,()=>{const S=calcState(focus.id),firstTime=!S.ways[0];S.ways[0]=1;if(!S.due)S.due=addDays(today(),1);save();if(firstTime)award(2,'calcway:'+focus.id+':0')},
      {short:true,go:start,goT:`이제 ${nQ}문제 시작`,after:box=>{if(!box||$('.dwGo',box))return;const b=el(`<div class="next-row" style="justify-content:center;margin-top:8px"><button type="button" class="btn primary dwGo">이제 ${nQ}문제 시작 →</button></div>`);box.appendChild(b);$('.dwGo',b).onclick=start}})}
  else start();
  function start(){stopSpeak();{const h=$('.drill-hint',app);if(h)h.hidden=true}   /*[T187] 문제를 풀 땐 문제와 키패드가 휴대폰 첫 화면에(규칙 2)*/
    hostBox.innerHTML=`<div class="card panel"><div class="drill"><div class="dbar"></div><div class="dmeta"><span class="dNo"></span><span class="dmr"><span class="dTime"${$('.tmT',app).checked?'':' hidden'}>0:00</span></span></div><div class="dq"></div><div class="dflash" aria-live="polite"></div><div class="dIn"></div></div></div>`;
    t0=performance.now();if(timer)clearInterval(timer);
    timer=setInterval(()=>{const tt=$('.dTime',app);if(!tt){clearInterval(timer);return}tt.textContent=fmt(performance.now()-t0)},500);
    const res={};
    drillRun(Q,{host:hostBox,label:'오늘의 계산',onAnswer:(q,a)=>{if(q.fact)factRecord(q.fact,a.ok,a.ms);if(a.counted&&q.tid)res[q.tid]=(res[q.tid]==='bad'||!a.ok)?'bad':'ok'},
      onFinish:(first,info)=>{clearInterval(timer);const ms=performance.now()-t0,timed=$('.tmT',app)&&$('.tmT',app).checked,up=[],again=[];
        Object.keys(res).forEach(tid=>{if(tid==='facts')return;const s=calcState(tid),nm=CALC.find(t=>t.id===tid).nm;
          if(res[tid]==='bad'){s.box=Math.max(1,s.box-1);s.due=addDays(today(),1);again.push(nm)}else if(calcDue(tid)){s.box=Math.min(5,s.box+1);s.due=addDays(today(),BOX_DAYS[s.box]);up.push(nm)}});
        if(typeof HG_DIAG==='object'&&HG_DIAG.onDrillDone)HG_DIAG.onDrillDone(res);
        const need8=Math.ceil(info.total*0.8),isBest=timed&&first>=need8&&(!D.best||ms<D.best);if(isBest)D.best=ms;
        D.last=today();D.lastScore=first;D.runs=(D.runs||0)+1;save();bump('drill');dayBump('drill');if(typeof HG_WEEK==='object')HG_WEEK.done();/*[T139]*/if(first>=need8)dayBump('drill8');const fin=calcFinishPts(info.total,false),dayFirst=award(5,'drill:'+today(),'오늘의 계산 첫 완료');award(fin,null,'끝까지 했어요');const fx=Math.min(NUM(info.fixed),FIX_MAX);
        $('.dIn',hostBox).innerHTML=`<div class="feedback ok" style="text-align:center"><b>${effortLine(NUM(info.fixed),false)}</b><br>처음에 맞힌 문제 <b class="rm">${first}</b> / ${info.total}${timed?` · 걸린 시간 <b class="rm">${fmt(ms)}</b>`:''}${isBest?'<br>최고 기록이에요!':''}</div>
          ${up.length?`<p class="sum-space"><b>오래 기억 쪽으로 한 칸</b> ${up.join(', ')} · 다음 복습은 며칠 뒤예요.</p>`:''}${again.length?`<p class="sum-space"><b>내일 한 번 더</b> ${again.join(', ')}</p>`:''}
          ${ptsLine([['끝까지',fin],['다시 맞힘',fx*FIX_PTS],['오늘 첫 완료',dayFirst?5:0]])}
          ${info.tip?`<p class="sum-tip"><b>자주 나온 실수</b> ${info.tip}</p>`:''}
          ${(()=>{const FL=calcFromLesson();return FL?`<div class="calc-ret">이제 하던 차시로 돌아가요.<a class="btn primary" href="#${FL.id}-steps">${FL.no}차시 ${FL.title}로 돌아가기 →</a></div>`:''})()}
          ${(()=>{const go=drillNextCell(focus,calcFromLesson());/*[T283] 집중할 칸을 아직 다 못 익혔으면 주 단추가 그 칸 연습(별은 칸 연습에서만 받아요)*/return`<div class="next-row" style="justify-content:center"><a class="btn" href="#calc">기초 연산</a><button type="button" class="btn${go?'':' primary'} dAgain">한 번 더</button>${go?`<a class="btn primary dCell" href="#calc-${go.id}">${go.nm} 연습하기 →</a>`:''}</div>`})()}`;
        $('.dAgain',hostBox).onclick=()=>{DRILL_G=g6;viewDrill()}}})}}
/* ───────── 오늘의 길잡이: 집에서 혼자 해도 순서를 잃지 않게 ───────── */
const CALC_FOR={poly:['add','mul','sub'],types:['sub','eq'],regular:['facts','mul','div'],area:['area','pi','surf','frac','unit']};
const TAB_DO={concept:'미리 보기 (정규 수업 전에)',explore:'더 알아보기 · 탐구 활동',steps:'같이 풀기 1문제',practice:'혼자 풀기 5문제'};
/* [T36] 길잡이: 복습 노트 줄은 빼요(총정리 2-5 — 복습은 [복습 추천] 카드 한 곳). 계산은 '오늘의 계산' 한 줄(2-4 가, 길잡이에서는 6문제 고정).
   막힌 계산·지금 차시 바탕 계산은 오늘의 계산의 '집중할 칸'으로 들어가요. 🌱·🌿 길은 계산 → 차시, 🌳 길은 차시 → 계산(2-6 나) */
/* [T283] 오늘의 계산을 끝낸 화면의 주 단추: 집중할 칸을 아직 다 못 익혔으면 그 칸(차시에서 온 학생은 차시로 돌아가기가 먼저라 없음) */
const drillNextCell=(focus,fromLesson)=>focus&&!fromLesson&&!calcDone(focus.id)?focus:null;
function guideSteps(){const S=[],D=dayState();
  const lu=DB._last&&(LESSONS.find(l=>l.id===DB._last.id)||{}).unit,L=LESSONS.filter(l=>l.ready).sort((x,y)=>(y.unit===lu)-(x.unit===lu)),cur=L.find(l=>lessonDone(l.id)<LESSON_REQ),moved=NUM(D.c.steps)+NUM(D.c.prac)+NUM(D.c.explore)>0;
  if(cur){const p=OBJ(DB[cur.id]),tab=!p.concept?'concept':!(NUM(p.steps)>0)?'steps':!(NUM(OBJ(p.prac).solved)>=5)?'practice':'explore';
    S.push({who:(tab==='concept'||tab==='steps')?'T':'S',done:moved,more:true,t:`${cur.no}차시 ${cur.title}`,s:TAB_DO[tab]+(tab==='practice'?` (지금 ${NUM(OBJ(p.prac).solved)}개)`:''),href:'#'+cur.id+(tab==='concept'?'':'-'+tab)})}
  else if(L.length)S.push({done:moved,more:true,t:'열린 차시를 모두 마쳤어요',s:'연습 문제로 실력을 다져요',href:'#'+L[L.length-1].id+'-practice'});
  const dd=OBJ(DB._drill).last===today(),F=calcNowT(),nd=F&&F===needCalcT();
  const row={done:dd,more:true,d6:true,t:'오늘의 계산',s:dd?'오늘 끝냈어요 · 더 하고 싶으면 한 번 더':F?`${nd?calcNowWhy(F)+' · ':''}집중할 칸 ${F.nm} 2 + 섞기 4 · 3~4분`:`섞어서 ${DRILL_GUIDE_N}문제 · 3~4분`,href:'#drill'};
  const G=typeof myGoal==='function'?myGoal():null;if(G&&G.k!=='up')S.unshift(row);else S.push(row);
  return S}
/* [T21] '선생님과 함께 / 혼자 하기' 나누기는 뺐어요(선생님 의견: 혼자 하나 같이 하나 비슷해요). 위에서부터 한 줄로 보여요 */
function guideHTML(){const S=guideSteps(),ci=S.findIndex(x=>!x.done),n=S.filter(x=>x.done).length;
  return`<div class="g-head"><b class="t">오늘의 길잡이</b><span class="k">${n===S.length?'오늘 할 일을 다 했어요!':'위에서부터 하나씩 해 봐요'} · ${n}/${S.length}</span></div>
  <ol class="gsteps">${S.map((x,i)=>`<li class="${x.done?'done':i===ci?'cur':''}"><span class="gn">${x.done?CHECK:i+1}</span><span class="gt"><b>${x.t}</b><small>${x.s}</small></span>${x.done&&!x.more?'':`<a class="btn ${i===ci?'primary':'ghost'}" href="${x.href}"${x.d6?' data-drill6="1"':''}>${x.done?'더 하기':i===ci?'시작':'하기'}</a>`}</li>`).join('')}</ol>`}

