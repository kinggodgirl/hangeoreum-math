/* ───────── 처음 온 학생 길 안내 (T50) ─────────
   ① 처음 화면 맨 위 '👋 처음 왔나요?' 카드: 로그인 → 나의 길 고르기 → 오늘의 길잡이 ①번 시작, 지금 할 단계 하나만 큰 버튼.
      차시를 하나라도 시작하면(또는 '다 알아요'를 누르면) 사라져요.
   ② 화면마다 처음 들어오면 아래쪽에 말풍선: 이 화면이 무엇인지 한 줄 + '👉 다음에 할 일' + [어디예요?](그 버튼을 비춰요).
      화면 종류마다 이 기기에서 한 번만(localStorage 'hg-tips', 차시 화면은 걸음마다·계산 화면은 나의 길마다 따로), 차시를 4개 이상 시작한 학생에게는 안 보여요.
      설명은 나의 길(🌱 계산부터 · 🌿 기본 유형 · 🌳 복합 문제)과 그 차시 걸음에 맞춰 달라져요.
   ③ window.HG_NEXT.get(hash) → {t:'다음에 할 일(HTML)', el} | null : '? 어떻게 하나요?' 둘러보기(js/09h-howtour.js) 맨 위·맨 끝에도 써요.
      HG_NEXT.show(next) : 그 버튼으로 화면을 옮기고 주황 테두리로 깜빡여요.
   DB는 건드리지 않아요(새 DB 필드 없음). */
(() => {
  const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
  const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden' };
  const pick = (...sels) => { for (const s of sels) { const e = qa(s).find(vis); if (e) return e } return null };
  const hashNow = () => (location.hash || '').replace('#', '');
  const LS_TIPS = 'hg-tips', LS_OFF = 'hg-welcome-off', LS_NOLOGIN = 'hg-welcome-nologin';
  const lsGet = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } };
  const tipsSeen = () => { try { return JSON.parse(lsGet(LS_TIPS) || '[]') } catch (e) { return [] } };
  const markSeen = k => { const s = tipsSeen(); if (!s.includes(k)) { s.push(k); lsSet(LS_TIPS, JSON.stringify(s)) } };

  const lessonOf = id => (typeof LESSONS !== 'undefined' && Array.isArray(LESSONS)) ? LESSONS.find(l => l.id === id) : null;
  const infoOf = id => { try { return typeof window.lessonProgressInfo === 'function' ? window.lessonProgressInfo(id) : null } catch (e) { return null } };
  function startedCount() {
    if (typeof LESSONS === 'undefined' || typeof DB !== 'object' || !DB) return 0;
    return LESSONS.filter(l => l.ready).filter(l => { const i = infoOf(l.id); if (i) return i.started; const p = DB[l.id]; return p && typeof p === 'object' && (p.concept || Number(p.steps) > 0) }).length;
  }
  const loggedIn = () => typeof isStudent === 'function' && isStudent();
  const standalone = () => typeof STANDALONE !== 'undefined' && STANDALONE;
  const hasGoal = () => typeof myGoal === 'function' && !!myGoal();

  /* 화면 종류 (09h-howtour.js의 screenOf와 같은 이름) */
  function screenOf(h) {
    if (window.HG_TOUR && HG_TOUR.screenOf) return HG_TOUR.screenOf(h);
    if (!h || h === 'home') return 'home';
    return null;
  }

  /* ── 나의 길 · 걸음 (T50 후속: 길에 맞춰 설명이 달라져요) ── */
  const TG = ['', '🌱 첫걸음', '🌿 한걸음', '🌳 두걸음'];
  const goalK = () => { try { const g = typeof myGoal === 'function' && myGoal(); return g ? g.k : '' } catch (e) { return '' } };
  const GOAL_TXT = {
    calc: { ic: '🌱', nm: '첫걸음', home: '🌱 첫걸음 길은 <b>계산부터</b> 탄탄히 해요.', plan: '🌱 첫걸음 길은 계산을 먼저 하고, 차시는 <b>그림 보고 구별하기 → 선생님과 따라 풀기</b>부터 해요.' },
    base: { ic: '🌿', nm: '한걸음', home: '🌿 한걸음 길은 <b>기본 유형</b>을 확실히 익혀요.', plan: '🌿 한걸음 길은 차시마다 <b>기본 유형을 하나씩 익히고 차시 마무리</b>까지 해요.' },
    up: { ic: '🌳', nm: '두걸음', home: '🌳 두걸음 길은 <b>시험 복합 문제</b>까지 도전해요.', plan: '🌳 두걸음 길은 차시를 먼저 하고, <b>복합 문제와 실전 마무리</b>까지 도전해요.' }
  };
  /* 차시 화면이면 지금 켜진 탭(① ② ③)과 걸음 */
  function lessonCtx(h) {
    const id = String(h).split('-')[0], L = lessonOf(id); if (!L) return null;
    const I = infoOf(id), tabs = qa('.ct-tabs .ct-tab'), on = tabs.find(t => t.classList.contains('on'));
    /* [T62] 개념형 차시는 탭 순서가 ① 유형 익히기 · ② 개념 보기라 자리 대신 data-tab으로 읽어요 */
    return { id, L, I, tr: (I && I.track) || 2, tab: on ? (on.dataset.tab || null) : null };
  }
  /* [T62] 글 속 '① 개념 보기'·'② 유형 익히기' 번호를 화면의 실제 탭 순서에 맞춰요 */
  const CIRC = ['', '①', '②', '③'];
  function tabNo(id) { const i = qa('.ct-tabs .ct-tab').findIndex(t => t.dataset.tab === id); return i >= 0 ? i + 1 : 0 }
  function fixNum(h) {
    return String(h).replace(/[①②③](\s*(?:<\/?b>)?\s*)(개념 보기|유형 익히기|차시 마무리)/g, (m, sp, nm) => {
      const n = tabNo({ '개념 보기': 'concept', '유형 익히기': 'steps', '차시 마무리': 'practice' }[nm]); return n ? CIRC[n] + sp + nm : m;
    });
  }

  /* ── 다음에 할 일 ── */
  function get(h) {
    h = String(h == null ? hashNow() : h).replace('#', '');
    let k = screenOf(h);
    const C = ['concept', 'steps', 'practice'].includes(k) ? lessonCtx(h) : null;
    if (C && C.tab) k = C.tab;
    const I = C && C.I, tr = C ? C.tr : 2, G = GOAL_TXT[goalK()];
    const N = (t, el) => el ? { t: fixNum(t), el } : null;
    const tab = n => pick(`.ct-tabs .ct-tab[data-tab="${['', 'concept', 'steps', 'practice'][n]}"]`);
    switch (k) {
      case 'home': {
        if (!hasGoal() && q('#goalCard')) return N('<b>나의 길</b>을 골라요. 모르겠으면 🌿.', pick('#goalCard .goal-pick', '#goalCard'));
        const dr = pick('#dailyRevBanner'); if (dr) return N('📅 <b>복습 추천</b>부터 해요.', dr);
        const g = pick('#guide li.cur .btn'), gt = q('#guide li.cur .gt b'), gn = gt ? gt.textContent.trim() : '';
        if (g) return N(`<b>시작</b>을 눌러요${gn ? ` · ${gn}` : ''}.`, g);
        return N('오늘 할 일 끝! 더 하고 싶으면 <b>놀이</b>.', pick('#bossCard', '.bb-strip'));
      }
      case 'unit': return N('<b>시작하기</b>를 눌러요.', pick('.uc-go', '.card.lesson.ready', '.ct-pl-row'));
      case 'concept': {
        /* [T227] 🌱는 탭이 네 개(구별하기 · 개념 보기 · 따라 풀기 · 차시 마무리)라, 지금 탭의 바로 다음 탭 이름으로 말해요 */
        const nt = tr === 1 ? q('.ct-tabs .ct-tab.on + .ct-tab') : null, nb = nt && nt.querySelector('b');
        if (I && I.tabs && I.tabs.concept) return nt && nb ? N(`위쪽 <b>${nb.textContent}</b>를 눌러요.`, nt) : N('위쪽 <b>유형 익히기</b>를 눌러요.', tab(2));
        const det = q('details.ct-wx'), sum = pick('details.ct-wx summary'), ow = pick('.owl-wrap');
        if (tr === 1) {
          if (det && !det.open) return N('🦉 <b>부엉 쌤 그림극</b>을 끝까지 봐요.', sum);
          return N('<b>다음 ▶</b>을 눌러 끝까지 봐요.', ow || tab(2));
        }
        if (tr === 3) return N('헷갈리는 곳만 보고 넘어가요.', pick('#ctBody a.btn.primary', '#app a.btn.primary') || tab(2));
        if (det && !det.open) return N('헷갈리면 🦉 <b>부엉 쌤 그림극</b>을 펼쳐 봐요.', sum);
        if (ow) return N('헷갈리는 곳만 보고 위쪽 <b>유형 익히기</b>로 가요.', tab(2));   /* [T227] 🌿 그림극은 접는 줄 없이 바로 보여요(복습용) */
        return N('위쪽 <b>유형 익히기</b>를 눌러요.', tab(2));
      }
      case 'steps': {
        if (I && I.tabs && I.tabs.steps) return N('위쪽 <b>차시 마무리</b>를 눌러요.', tab(3));
        if (tr === 1) {
          const bOn = !!q('.ct-tabs .ct-tab[data-sub="guide"].on');
          if (!bOn) return N('그림을 보고 골라요.', pick('#ctBody .ct-hit', '.ct-tabs .ct-tab.on'));
          return N('<b>한 줄씩</b> 따라 풀어요.', pick('#ctBody .choices', '#ctBody .answer', '#ctBody .ct-hit', '#ctBody'));
        }
        if (tr === 3) return N('막히면 <b>📌 핵심 유형</b>을 펼쳐 봐요.', pick('details.ct-keyty summary', 'details.ct-keyty', '#ctBody .chip', '#ctBody'));
        const c = pick('.tpick .tpc');
        if (c) return N('<b>유형 1</b>부터 골라요.', c);
        return N('이 문제를 풀어요.', pick('#ctBody .choices', '#ctBody .answer', '#ctBody .btn.primary', '#ctBody'));
      }
      case 'practice': {
        if (I && I.isDone) return N('이 차시 끝! 맨 위 <b>한 걸음 수학</b>을 눌러요.', pick('header .brand'));
        const where = pick('#ctBody .choices', '#ctBody .answer', '#ctBody .ct-hit', '#ctBody', '.ct-card');
        if (tr === 1) return N('<b>끝까지</b> 풀면 이 차시 끝(+15).', where);
        if (tr === 3) return N('<b>끝까지</b> 풀면 이 차시 끝(+15).', where);
        return N('<b>끝까지</b> 풀면 이 차시 끝(+15).', where);
      }
      case 'explore': return N('하고 싶을 때만 해요.', tab(2));
      case 'calc': {
        const st = pick('.start-card'); if (st && !(typeof DB === 'object' && DB && DB._calcDiag)) return N('<b>시작점 찾기</b>부터 해요.', st);
        const now = pick('.ctag.now'), nowEl = now && (now.closest('a, .card, li') || now), ex = pick('.ctag.exam'), exEl = ex && (ex.closest('a, .card, li') || ex);
        if (goalK() === 'calc' && nowEl) return N('<b>지금 여기</b> 칸부터 해요.', nowEl);
        if (goalK() === 'up' && exEl) return N('시험 범위 칸을 <b>별 3개</b>까지.', exEl);
        if (nowEl) return N('<b>지금 여기</b> 칸부터 해요.', nowEl);
        return N('<b>오늘의 계산</b>을 눌러요.', pick('a.btn[href="#drill"]'));
      }
      case 'calcTopic': return N('<b>생각하는 법</b>을 보고 연습해요.', pick('#app .btn.primary', '#app .card'));
      case 'drill': return N('하나씩 <b>정확하게</b> 풀어요.', pick('#app .answer', '#app .choices', '#app .card'));
      case 'dailyrev': return N('<b>한 번에 맞히면</b> ✓ 도장.', pick('#app .answer', '#app .choices', '#app .card'));
      case 'review': return N('<b>다시 풀어 보기</b>를 눌러요.', pick('#app .card .btn', '#app .card'));
      case 'me': return N('<b>나의 길</b>을 여기서 바꿔요.', pick('#goalCard', 'header .brand'));
      case 'login': return N('학년 · 반 · 번호와 <b>비밀번호 4자리</b>.', pick('#app select', '#app input', '#app .card'));
      case 'boss': return N('강함을 골라 시작해요.', pick('#app .btn.primary', '#app .card'));
      case 'scan': return N('<b>📷 답안지 찍기</b>를 눌러요.', pick('#app .btn.primary', '#app .card'));
    }
    return null;
  }
  function show(n) {
    if (!n || !n.el) return;
    const e = n.el; e.scrollIntoView({ block: 'center', behavior: 'smooth' });
    e.classList.remove('hw-pulse'); void e.offsetWidth; e.classList.add('hw-pulse');
    clearTimeout(e._hwT); e._hwT = setTimeout(() => e.classList.remove('hw-pulse'), 4200);
  }

  /* ── ① 처음 화면 '처음 왔나요?' 카드 ── */
  function welcomeSteps() {
    const S = [];
    if (!standalone()) S.push({ k: 'login', t: '로그인하기', s: '학년 · 반 · 번호와 선생님께 받은 <b>비밀번호 4자리</b>로 들어가요. 그래야 기록이 저장되고 선생님이 봐 줄 수 있어요.', done: loggedIn() || lsGet(LS_NOLOGIN) === '1', go: '로그인하러 가기' });
    const GK = GOAL_TXT[goalK()];
    S.push({ k: 'goal', t: GK ? `나의 길 고르기 · ${GK.ic} ${GK.nm}` : '나의 길 고르기', s: '🌱 첫걸음 · 🌿 한걸음 · 🌳 두걸음 중 하나를 골라요. 잘 모르겠으면 🌿 한걸음이면 돼요. 나중에 바꿀 수 있어요.', done: hasGoal(), go: '길 고르러 가기' });
    const gt = q('#guide li.cur .gt b'), gn = gt ? gt.textContent.trim() : '';
    S.push({ k: 'lesson', t: '오늘의 길잡이 시작', s: `${GK ? GK.plan + ' ' : ''}길잡이에 오늘 할 일이 순서대로 있어요.${gn ? ` 지금은 <b>${gn}</b> 차례예요.` : ''} 하나 끝나면 길잡이가 다음 할 일을 알려 줘요. 막히면 오른쪽 아래 <b>✋ 도움</b>을 눌러요.`, done: startedCount() > 0, go: gn ? `${gn} 하러 가기` : '길잡이 시작하기' });
    return S;
  }
  function mountWelcome() {
    if (hashNow() && hashNow() !== 'home') return;
    const app = q('#app'); if (!app || q('#hwWelcome')) return;
    if (lsGet(LS_OFF) === '1' || startedCount() > 0) return;
    const S = welcomeSteps(), ci = S.findIndex(x => !x.done); if (ci < 0) return;
    const c = document.createElement('section'); c.className = 'card hw-welcome'; c.id = 'hwWelcome'; c.dataset.k = S[ci].k;
    /* [T185] 화면 규칙 1 · 11 · 14: 상자 한 겹, 소개 문장 빼기. 마지막 단계(길잡이 시작)는 바로 아래 길잡이의 '시작'이 같은 일을 하니 버튼을 두지 않아요 */
    const goBtn = x => x.k === 'lesson' ? '' : `<div class="hw-wb"><button type="button" class="btn primary hw-wgo">${x.go} →</button>${x.k === 'login' ? '<button type="button" class="btn ghost mini hw-wskip">비밀번호가 없어요 · 나중에</button>' : ''}</div>`;
    c.innerHTML = `<div class="hw-wh"><span class="hw-wi">👋</span><div><b>처음 왔나요? 이 순서로 시작해요</b></div></div>
      <ol class="hw-ws">${S.map((x, i) => `<li class="${x.done ? 'done' : i === ci ? 'cur' : ''}" data-k="${x.k}"><span class="hw-wn">${x.done ? '✓' : i + 1}</span><div class="hw-wt"><b>${x.t}</b>${i === ci ? `<p>${x.k === 'lesson' ? '아래 길잡이 맨 위 줄부터 <b>시작</b>을 눌러요. 막히면 <b>✋ 도움</b>을 눌러요.' : x.s}</p>${goBtn(x)}` : ''}</div></li>`).join('')}</ol>
      <div class="hw-wf"><button type="button" class="hw-wtour">👆 처음 화면 버튼 둘러보기</button><button type="button" class="hw-woff">다 알아요, 숨기기</button></div>`;
    app.insertBefore(c, app.firstChild);
    const cur = S[ci];
    const wgo = q('.hw-wgo', c); if (wgo) wgo.onclick = () => {
      if (cur.k === 'login') { location.hash = '#login'; return }
      if (cur.k === 'goal') {   /* [T150] 새 홈(09n)에서는 홈의 나의 길 카드가 가려져 있어요 → 내 기록의 나의 길로 가요 */
        const g = pick('#goalCard .goal-pick', '#goalCard'); if (g) { show({ el: g }); return }
        location.hash = '#me'; let n = 0; const t = setInterval(() => { const e = pick('#goalCard .goal-pick', '#goalCard'); if (e || ++n > 20) { clearInterval(t); if (e) show({ el: e }) } }, 100); return
      }
      const a = pick('#guide li.cur a.btn', '#guide a.btn'); if (a) location.hash = a.getAttribute('href'); else show(get('home'));
    };
    const sk = q('.hw-wskip', c); if (sk) sk.onclick = () => { lsSet(LS_NOLOGIN, '1'); c.remove(); mountWelcome() };
    q('.hw-wtour', c).onclick = () => { if (window.HG_TOUR) HG_TOUR.start('home') };
    q('.hw-woff', c).onclick = () => { lsSet(LS_OFF, '1'); c.remove(); if (typeof toast === 'function') toast('숨겼어요. 막히면 맨 위 ? 버튼을 눌러요.') };
  }
  HG_HOOKS.on('home', () => mountWelcome(), 40);

  /* ── ② 화면마다 처음 들어오면 말풍선 ── */
  const WHAT = {
    unit: '여기는 <b>단원</b> 화면이에요. 이 단원의 차시가 교과서 순서대로 있어요.',
    concept: '여기는 차시의 <b>개념 보기</b>예요. 차시의 목표는 <b>차시 마무리 통과</b>이고, 개념 보기와 유형 익히기는 그 준비예요.',
    steps: '여기는 <b>유형 익히기</b>예요. 목표인 <b>차시 마무리</b>를 위해 문제 모양(유형)을 하나씩 연습해요.',
    practice: '여기는 <b>차시 마무리</b>, 이 차시의 <b>🏁 목표</b>예요. 여기를 통과하면 이 차시를 해낸 거예요.',
    explore: '여기는 <b>더 알아보기</b>예요. 도형을 돌리고 펼쳐 보는 선택 활동이에요.',
    calc: '여기는 <b>기초 연산</b>이에요. 시험에 필요한 계산을 칸마다 연습해요.',
    calcTopic: '여기는 <b>기초 연산 칸</b> 하나예요.',
    drill: '여기는 <b>오늘의 계산</b>이에요. 매일 3~4분이면 돼요.',
    dailyrev: '여기는 <b>📅 [복습 추천]</b>이에요.',
    review: '여기는 <b>복습 노트</b>예요.',
    me: '여기는 <b>내 기록</b>이에요.',
    login: '여기는 <b>로그인</b> 화면이에요.',
    boss: '여기는 <b>오늘의 보스 도전</b>이에요.',
    scan: '여기는 <b>점검 학습지 채점</b> 화면이에요.'
  };
  let bub = null;
  function closeBub() { if (bub) { bub.remove(); bub = null } }
  function maybeBubble() {
    closeBub();
    const h = hashNow(); let k = screenOf(h);
    const C = ['concept', 'steps', 'practice'].includes(k) ? lessonCtx(h) : null; if (C && C.tab) k = C.tab;
    if (!k || k === 'home' || !WHAT[k]) return;
    const what = k === 'steps' && C && C.tr === 1 ? '여기는 <b>구별하기 · 따라 풀기</b>예요. 그림을 보고 고른 뒤, 선생님과 한 줄씩 따라 풀어요.' : WHAT[k];   /* [T227] 🌱 탭 이름 */
    const seenK = C ? k + ':' + C.tr : ['calc', 'drill'].includes(k) && goalK() ? k + ':' + goalK() : k;
    if (/^(teacher|bossview|print|howto|calc-start$|calc-map$)/.test(h) || q('#app .drill .dIn')) return;   /* [T187] 시작점 찾기 · 연결맵은 칸 안내가 아니에요 · 키패드 문제가 보이면 가리지 않아요 */
    if (tipsSeen().includes(seenK) || startedCount() > 3) return;
    if (q('.ht-intro, .ht-tip, #howPop')) return;
    if (k === 'concept' && q('#app .owl-wrap')) return;
    if (q('.pf-fs, .ld, #plHost')) return;   /* [T128] 문제를 푸는 화면에서도 띄우지 않아요: 아래 고정 막대와 정답 확인 버튼을 가려요 */   /* [T97] 부엉극장에서는 띄우지 않아요: 무대를 가리고, '다음 ▶' 버튼이 이미 할 일을 알려 줘요 */
    const n = get(h);
    markSeen(seenK);
    const tag = C ? ` <span class="hw-btag">${TG[C.tr]}</span>` : '';
    bub = document.createElement('div'); bub.className = 'hw-bub'; bub.setAttribute('role', 'dialog'); bub.setAttribute('aria-live', 'polite');
    bub.innerHTML = `<div class="hw-bh"><span>🦉</span><b>처음 왔네요!</b><button type="button" class="hw-bx" aria-label="닫기">✕</button></div>
      ${n ? `<p class="hw-bn">👉 ${n.t}${tag}</p>` : `<p class="hw-bw">${C ? fixNum(what) : what}${tag}</p>`}
      <div class="hw-bb">${n ? '<button type="button" class="btn primary mini hw-bwhere">어디예요?</button>' : ''}<button type="button" class="btn ghost mini hw-btour">👆 둘러보기</button><button type="button" class="btn ghost mini hw-bok">알겠어요</button></div>`;
    document.body.appendChild(bub);
    q('.hw-bx', bub).onclick = closeBub; q('.hw-bok', bub).onclick = closeBub;
    const w = q('.hw-bwhere', bub); if (w) w.onclick = () => { closeBub(); show(get(h) || n) };
    q('.hw-btour', bub).onclick = () => { closeBub(); if (window.HG_TOUR && HG_TOUR.start(h)) return; if (typeof howOpen === 'function') howOpen() };
  }
  let tm = 0;
  const later = () => { clearTimeout(tm); closeBub(); tm = setTimeout(() => { try { maybeBubble() } catch (e) { } }, 700) };
  addEventListener('hashchange', later);
  document.addEventListener('click', e => { const t = /** @type {any} */ (e.target); if (bub && t && t.closest && t.closest('#app button')) closeBub() }, true);   /* [T187] 학생이 화면 단추를 누르면(연습 시작 등) 말풍선을 닫아요: 아래 키패드를 가리지 않게 */
  if (document.readyState === 'complete') later(); else addEventListener('load', later);

  /* ── ④ 차시 마무리 = 이 차시의 목표 (T54) ──
     차시 화면 탭 ③에 '🎯 목표' 표시, 탭 아래에 목표 띠(①·② 탭: 마무리를 위한 준비 + 바로 가기 / ③ 탭: 여기가 목표 / 다 했으면 목표 달성).
     엔진(02t-track-engine.js)은 건드리지 않고 화면을 그린 뒤 덧붙여요. */
  function goalBar() {
    const tabs = q('#app .ct-tabs'); if (!tabs) return;
    const C = lessonCtx(hashNow()); if (!C || !C.tab) return;
    const t3 = q('.ct-tab[data-tab="practice"]', tabs);
    if (t3 && !t3.classList.contains('hw-goal-tab')) {
      t3.classList.add('hw-goal-tab');
      const sm = q('.ct-tab-lbl small', t3); if (sm) sm.textContent = '🏁 이 차시의 목표';
    }
    /* [T144] 목표 띠는 ③ 차시 마무리 탭에서만. ①·② 탭에서는 ③ 탭의 🎯 표시로 충분해요(첫 화면이 번잡해서) */
    if (C.tab !== 'practice') { const old = q('#app .hw-goalbar'); if (old) old.remove(); return; }
    const done = !!(C.I && C.I.isDone), key = C.tab + ':' + C.tr + ':' + (done ? 1 : 0) + ':' + C.id;
    let bar = q('#app .hw-goalbar');
    if (bar && bar.dataset.k === key && bar.previousElementSibling === tabs) return;
    if (bar) bar.remove();
    const L = C.L, tg = TG[C.tr], goal = `<b>${L.no}차시 ${L.title}</b>${typeof jo === 'function' ? jo(L.title, '을', '를').slice(L.title.length) : '을(를)'}`;
    let html;
    if (done) html = `<span class="hw-gi">🏆</span><span class="hw-gt"><b>${tg} 목표 달성!</b> 차시 마무리를 통과해서 이 차시를 해냈어요.</span>`;
    else if (C.tab === 'practice') html = `<span class="hw-gi">🏁</span><span class="hw-gt"><b>여기가 이 차시의 목표예요.</b> 끝까지 통과하면 ${goal} 해낸 거예요 (+15).</span>`;
    else html = `<span class="hw-gi">🏁</span><span class="hw-gt"><b>이 차시의 목표 = 차시 마무리 통과</b> · 여기는 목표를 위한 준비예요.</span><button type="button" class="btn ghost mini hw-ggo">차시 마무리로 →</button>`;
    bar = document.createElement('div'); bar.className = 'hw-goalbar' + (C.tab === 'practice' && !done ? ' on' : '') + (done ? ' done' : ''); bar.dataset.k = key; bar.innerHTML = html;
    tabs.insertAdjacentElement('afterend', bar);
    const g = q('.hw-ggo', bar); if (g && q('#app .lh-now')) g.remove(); else if (g && t3) g.onclick = () => t3.click();   /* [T128] '지금 할 일' 상자가 있으면 버튼은 그것 하나만 */
  }
  let gbT = 0;
  const gbLater = () => { cancelAnimationFrame(gbT); gbT = requestAnimationFrame(() => { try { goalBar() } catch (e) { } }) };
  if (typeof MutationObserver === 'function' && typeof document.getElementById === 'function') {
    const start = () => { const app = document.getElementById('app'); if (app) { new MutationObserver(gbLater).observe(app, { childList: true, subtree: true }); gbLater() } };
    if (document.readyState === 'complete' || document.readyState === 'interactive') start(); else addEventListener('DOMContentLoaded', start);
  }

  window.HG_NEXT = { get, show, screenOf, goalBar, _welcomeSteps: welcomeSteps, _goalTxt: GOAL_TXT };
})();
