/* ───────── 화면별 따라 보기 사용법 (T40) ─────────
   '? 어떻게 하나요?'를 누르면 지금 화면에 있는 버튼을 하나씩 비추며 설명해요.
   · 👆 하나씩 보기: 학생이 [다음]을 누르며 버튼마다 설명을 읽어요.
   · ▶ 시연 보기: 손가락이 버튼으로 움직여 누르는 모습을 보여 주며 저절로 넘어가요.
   화면에 없는 버튼(로그인 전 손들기 등)은 건너뛰어요. 이 화면의 안내가 없으면 예전 팝업(howFor)을 써요.
   전역: window.HG_TOUR = { start(hash) → true(안내 시작) | false, stepsFor(hash), screenOf(hash) } */
(() => {
  const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
  const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(e); return cs.visibility !== 'hidden' && cs.display !== 'none' };
  /* 단계 하나: {sel:'css' | ['css',…], txt:'버튼 글자(포함)', t:'제목', s:'설명'}  sel이 여러 개면 화면에 보이는 첫 번째 */
  function findEl(st) {
    const sels = Array.isArray(st.sel) ? st.sel : [st.sel || '*'];
    for (const s of sels) { const c = qa(s).filter(vis); const hit = st.txt ? c.find(e => (e.innerText || '').includes(st.txt)) : c[0]; if (hit) return hit }
    return null;
  }
  const S = (sel, t, s, txt) => ({ sel, t, s, txt });
  const TOP = [
    S('#mePill', '포인트 · 내 기록', '내 포인트예요. 누르면 내 기록.'),
    S('#helpBtn', '✋ 도움', '막히면 눌러요.'),
  ];
  const NAV = [
    S('header .brand', '처음 화면으로', '누르면 처음 화면.'),
    S('#crumbs a', '한 칸 위로', '누르면 한 칸 위로.')
  ];
  const PROB = [
    S('.keys', '화면 키패드', '숫자 누르고 <b>확인</b>.'),
    S('button', '단계로 나누어 풀기', '어려우면 눌러요.', '단계로 나누어 풀기')
  ];
  const WRONG = S('.ct-card, .prob', '틀렸을 때', '틀리면 힌트가 나와요.');

  const SCREENS = {
    home: () => [
      S('#hwWelcome', '처음 왔다면', '위에서부터 따라 해요.'),
      S('.h2-back', '‹ 홈', '홈으로 돌아가요.'),   /* [T195] 새 홈(js/09n-home-tidy.js)의 큰 칸 */
      S('.h2-grid', '큰 칸 다섯 개', '칸을 눌러요. 모르겠으면 <b>오늘의 길잡이</b>.'),
      S('#goalCard', '나의 길 고르기', '하나 골라요. 모르겠으면 🌿.'),
      S('#dailyRevBanner', '📅 [복습 추천]', '보이면 이것부터 해요.'),
      S('#gmBand', '🎯 오늘의 목표', '하루에 차시 1개, 연산 1개.'),
      S('#guide', '오늘의 길잡이', '위에서부터 하면 돼요.'),
      S(['#guide li.cur .btn', '#guide .btn'], '시작 버튼', '<b>지금 할 일</b>이에요.'),
      S('#guide .g-pts', '길잡이 포인트', '한 줄 +3, 다 하면 +10.'),
      S('.hero-go', '단원 바로 가기', '누르면 그 단원으로.'),
      S('.ct-my-track', '내 걸음', '지금 내 걸음이에요.'),
      S('.ucard .ct-pl-row', '차시 줄', '누르면 그 차시로.'),
      S('.uc-go', '이어서 하기', '다음 차시로 바로 가요.'),
      S('#bossCard', '오늘의 보스 도전', '차시 3개를 해결하면 열려요.'),
      S('.bb-strip:not(.sea-strip)', '숫자야구', '숨은 숫자 맞히기.'),
      S('.sea-strip', '⚓ 좌표 해전', '숨은 배를 좌표로 찾기.'),
      S('.calc-strip', '기초 연산', '계산 연습이에요.'),
      S('#whoChip', '로그인', '로그인하면 기록이 저장돼요.'),
      ...TOP
    ],
    unit: () => [
      S('.ct-pl-row, .card.lesson', '차시 고르기', '누르면 그 차시로.'),
      ...NAV, ...TOP
    ],
    lessonHead: () => [
      S('.ct-tr-pills', '걸음 바꾸기', '어려우면 🌱, 쉬우면 🌳.'),
      S('.ct-stamps', '유형 도장판', '다음 날 맞히면 ✓ 도장.'),
      S('.ct-tabs', '할 일 세 가지', '왼쪽부터 해요. 🏁 <b>차시 마무리</b>가 목표.'),
      S('.hw-goalbar', '🏁 이 차시의 목표', '통과하면 이 차시 끝(+15).')
    ],
    concept: () => [
      S('.ct-pass-bar', '건너뛰기', '배웠으면 건너뛰어도 돼요.'),
      S(['.owl-wrap', 'details.ct-wx', '.owl-panel'], '🦉 부엉 쌤 그림극', '<b>다음 ▶</b>을 눌러 한 줄씩 봐요.'),
      S('.owl-dot', '장면 점', '누르면 그 장면으로.'),
      S('#owlNext', '다음 버튼', '누르면 다음 줄.'),
      S('#owlSay', '🔊 듣기', '소리로 들어요.'),
      S('.cp-strat', '풀이 전략 표', '푸는 순서 정리표예요.'),
      S(['.next-row .btn.primary', '#ctBody .btn.primary'], '다음으로', '다 보면 눌러요.')
    ],
    steps: () => [
      S('.ct-subtabs', '구별하기 → 따라 풀기', '이 순서로 해요.'),
      S(['.ct-rapid .ct-stage', '.ct-schema .ct-stage'], '구별하기', '주황색이 무엇인지 골라요.'),
      S('.ct-guide', '따라 풀기', '한 단계씩 따라 풀어요.'),
      S('.tpc', '유형 고르기', '<b>유형 1</b>부터 골라요.'),
      S('.ld-prog', '계단', '목표 문제를 맞히면 끝. 틀리면 한 칸씩.'),   /* [T195] 🌿 계단(js/02l-ladder.js) */
      S('#t2Back', '🔀 다른 유형 고르기', '다른 유형으로 바꿔요.'),
      S('#t2WxToggle', '👩‍🏫 선생님 대표 예제', '막히면 펼쳐 봐요.'),
      S('#t2New', '🔄 새 숫자 문제', '숫자만 바꿔 다시 풀어요.'),
      ...PROB
    ],
    practice: () => [
      S('.ct-keyty', '📌 핵심 유형', '막히면 펼쳐 봐요.'),
      WRONG, ...PROB
    ],
    explore: () => [S('#app .card', '더 알아보기', '하고 싶을 때만 해요.'), ...NAV, ...TOP],
    calc: () => [
      S('.start-card', '시작점 찾기', '처음이면 여기부터.'),
      S('.calc-hero a.btn', '오늘의 계산', '매일 짧게 풀어요.'),
      S('button', '🎯 시험 범위', '시험에 나오는 계산만 봐요.', '시험 범위'),
      S('.ladder', '계산 갈래', '<b>지금 여기</b> 칸부터 해요.'),
      S('.lad li.now a', '계산 칸', '별을 다 모으면 끝.'),
      S('.map-link', '🗺 연결맵', '계산끼리 이어진 지도.'),
      ...NAV, ...TOP
    ],
    calcTopic: () => [
      S('.croad', '이 칸의 할 일', '노랑 줄을 눌러 시작해요.'),
      S('.kpanel', '핵심 낱말', '그림과 식을 이어 봐요.'),
      S('.wayHead', '생각하는 법', '하나 눌러서 익혀요.'),
      S('.calcGo', '연습 시작', '눌러서 연습해요.'),
      S('a.chip', '앞 칸 · 다음 칸', '앞 칸 · 다음 칸으로 가요.'),
      ...PROB, ...NAV, ...TOP
    ],
    drill: () => [
      S('.drill-way', '처음 보는 칸', '먼저 짧게 익혀요.'),
      S('button', '문제 수', '문제 수를 골라요.', '문제'),
      ...PROB, ...NAV, ...TOP
    ],
    review: () => [
      S('#app .card', '복습 노트', '틀린 문제를 다시 풀어요.'),
      ...PROB, ...NAV, ...TOP
    ],
    dailyrev: () => [
      S('#app .card', '📅 복습 추천', '한 번에 맞히면 ✓ 도장.'),
      ...PROB, ...NAV, ...TOP
    ],
    me: () => [
      S('.acct', '내 계정', '로그인 상태예요.'),
      S('#goalCard', '나의 길', '길을 고르거나 바꿔요.'),
      S('.me-av', '내 캐릭터', '끌어서 돌려 봐요.'),
      S('#app .card.panel', '포인트 · 배지', '포인트 · 연속 일수 · 배지.', '연속 공부'),
      S('.me-prog-row', '진도표', '누르면 그 차시로.'),
      S('#app .card.panel', '포인트 받는 방법', '무엇을 하면 몇 점인지.', '포인트 받는 방법'),
      ...NAV, ...TOP
    ],
    boss: () => [
      S('.raid-lobby', '이번 주 보스', '문제를 풀어 폭탄을 터뜨려요.'),
      S('.raid-lobby .btn.primary', '시작 버튼', '강함을 골라 시작해요.'),
      S('.raid-lobby a', '모은 보상', '받은 보상이에요.', '뽑기권'),
      ...NAV, ...TOP
    ],
    login: () => [
      S('.logtab', '학생 · 선생님', '<b>학생</b>을 골라요.'),
      S('.login-card', '학년 · 반 · 번호', '고르고 비밀번호 4자리.'),
      S('.login-card a', '둘러보기', '로그인 없이 써 봐요.', '둘러보기'),
      ...TOP
    ],
    scan: () => [
      S('#app .card', '점검 학습지 채점', '<b>📷 답안지 찍기</b>를 눌러요.'),
      ...NAV, ...TOP
    ]
  };
  const NAMES = { home: '처음 화면', unit: '단원', concept: '개념 보기', steps: '유형 익히기', practice: '차시 마무리', explore: '더 알아보기', calc: '기초 연산', calcTopic: '기초 연산 칸', drill: '오늘의 계산', review: '복습 노트', dailyrev: '복습 추천', me: '내 기록', boss: '오늘의 보스 도전', login: '로그인', scan: '점검 학습지 채점' };

  function screenOf(h) {
    h = String(h || '').replace('#', '');
    if (!h || h === 'home') return 'home';
    if (/^unit-/.test(h)) return 'unit';
    if (/^calc-[a-z]+$/.test(h)) return 'calcTopic';
    if (SCREENS[h]) return h;
    const [id, tab] = h.split('-'), L = typeof LESSONS !== 'undefined' && LESSONS.find(l => l.id === id);
    if (L) return ['steps', 'practice', 'explore'].includes(tab) ? tab : 'concept';
    return null;
  }
  const nextOf = h => { try { return window.HG_NEXT ? HG_NEXT.get(h) : null } catch (e) { return null } };
  function stepsFor(h) {
    const k = screenOf(h); if (!k) return [];
    const lesson = ['concept', 'steps', 'practice'].includes(k);
    const list = lesson ? [...SCREENS.lessonHead(), ...SCREENS[k](), ...NAV, ...TOP] : SCREENS[k]();
    const seen = new Set(), out = [];
    for (const st of list) { const e = findEl(st); if (e && !seen.has(e)) { seen.add(e); out.push({ ...st, el: e }) } }
    /* [T50] 마지막은 언제나 '👉 지금 할 일' (js/09w-welcome.js) */
    const nx = nextOf(h); if (nx && out.length) out.push({ t: '👉 이제 이걸 해요', s: nx.t, el: nx.el, next: 1 });
    return out;
  }

  /* ── 화면 그리기 ── */
  let T = null; // {steps,i,auto,timer,els}
  const LS = 'hg-tour-voice';
  const voiceOn = () => { try { return localStorage.getItem(LS) === '1' } catch (e) { return false } };
  const setVoice = v => { try { localStorage.setItem(LS, v ? '1' : '0') } catch (e) { } };
  const plain = s => String(s).replace(/<[^>]+>/g, '');
  function say(st) { if (!voiceOn() || typeof speak !== 'function') return; try { speechSynthesis.cancel() } catch (e) { } speak(plain(st.t + '. ' + st.s)) }
  function quiet() { try { if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel() } catch (e) { } }

  function close() {
    if (!T) return; clearTimeout(T.timer); quiet();
    Object.values(T.els).forEach(e => e && e.remove());
    removeEventListener('resize', place); removeEventListener('scroll', place, true); removeEventListener('keydown', onKey, true);
    T = null;
  }
  function onKey(e) {
    if (!T) return;
    if (e.key === 'Escape') { e.preventDefault(); close() }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); go(1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  function intro(h, steps) {
    const k = screenOf(h), nm = NAMES[k] || '이 화면', last = steps[steps.length - 1], nx = last && last.next ? last : null;
    const ov = document.createElement('div'); ov.className = 'ht-intro'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '사용법');
    ov.innerHTML = `<div class="ht-card"><div class="ht-h"><b>❓ ${nm}</b><button type="button" class="ht-x" aria-label="닫기">✕</button></div>
      ${nx ? `<div class="ht-nextbox"><span>👉 ${nx.s}</span><button type="button" class="btn primary mini ht-go">어디예요?</button></div>` : ''}
      <div class="ht-pick">
        <button type="button" class="ht-opt ht-man"><span class="ht-oi">👆</span><span><b>버튼 하나씩 보기</b></span></button>
        <button type="button" class="ht-opt ht-auto"><span class="ht-oi">▶</span><span><b>저절로 보기</b></span></button>
      </div>
      <div class="ht-foot"><label class="ht-voice"><input type="checkbox" ${voiceOn() ? 'checked' : ''}> 🔊 소리로도 듣기</label><a href="#howto" class="ht-more">📖 전체 사용법</a>${window.HG_MAP ? '<button type="button" class="ht-more ht-map">🗺️ 무엇을 왜 하나요?</button>' : ''}</div></div>`;
    document.body.appendChild(ov);
    const done = () => ov.remove();
    q('.ht-x', ov).onclick = done; ov.onclick = e => { if (e.target === ov) done() };
    q('.ht-more', ov).onclick = done;
    const mb = /** @type {any} */ (ov.querySelector('.ht-map')); if (mb) mb.onclick = () => { done(); /** @type {any} */ (window).HG_MAP.open() }; /* [T81] 한 걸음 수학 지도 */
    const gb = q('.ht-go', ov); if (gb) gb.onclick = () => { done(); HG_NEXT.show(nextOf(h) || nx) };
    q('.ht-voice input', ov).onchange = e => setVoice(e.target.checked);
    q('.ht-man', ov).onclick = () => { done(); run(steps, false) };
    q('.ht-auto', ov).onclick = () => { done(); run(steps, true) };
    q('.ht-man', ov).focus();
    const esc = e => { if (e.key === 'Escape' && ov.isConnected) { done(); removeEventListener('keydown', esc) } }; addEventListener('keydown', esc);
  }
  function run(steps, auto, at = 0) {
    close();
    const mk = (c, html = '') => { const d = document.createElement('div'); d.className = c; d.innerHTML = html; document.body.appendChild(d); return d };
    const els = { block: mk('ht-block'), spot: mk('ht-spot'), hand: mk('ht-hand', '<span>👆</span><i></i>'), tip: mk('ht-tip') };
    els.tip.setAttribute('role', 'dialog'); els.tip.setAttribute('aria-live', 'polite');
    els.block.onclick = () => { if (!T.auto) go(1) };
    els.hand.hidden = !auto;
    T = { steps, i: at, auto, timer: 0, els };
    addEventListener('resize', place); addEventListener('scroll', place, true); addEventListener('keydown', onKey, true);
    show();
  }
  function go(d) { if (!T) return; const n = T.i + d; if (n < 0) return; if (n >= T.steps.length) { const L = T.steps[T.i]; close(); if (L && L.next && window.HG_NEXT) HG_NEXT.show(L); return } T.i = n; show() }
  function show() {
    if (!T) return; clearTimeout(T.timer);
    const st = T.steps[T.i], { tip, hand } = T.els, last = T.i === T.steps.length - 1;
    if (!st.el.isConnected) { const e = findEl(st); if (e) st.el = e }
    const r0 = st.el.getBoundingClientRect(), fixed = isFixed(st.el);
    if (!fixed && (r0.top < 70 || r0.bottom > innerHeight - 200)) st.el.scrollIntoView({ block: r0.height > innerHeight * .5 ? 'start' : 'center' });
    tip.innerHTML = `<div class="ht-tn">${T.i + 1} / ${T.steps.length}${T.auto ? ' · ▶' : ''}</div><b class="ht-tt">${st.t}</b><p class="ht-ts">${st.s}</p>
      <div class="ht-tb"><button type="button" class="ht-prev btn ghost mini" ${T.i ? '' : 'disabled'}>◀ 이전</button>
      ${T.auto ? '<button type="button" class="ht-pause btn ghost mini">⏸ 멈추기</button>' : ''}
      <button type="button" class="ht-next btn primary mini">${last ? (st.next ? '알겠어요 ✓' : '다 봤어요 ✓') : '다음 ▶'}</button>
      <button type="button" class="ht-stop" aria-label="그만 보기">✕</button></div>`;
    q('.ht-prev', tip).onclick = () => go(-1);
    q('.ht-next', tip).onclick = () => go(1);
    q('.ht-stop', tip).onclick = close;
    const pz = q('.ht-pause', tip);
    if (pz) pz.onclick = () => { T.auto = !T.auto; hand.hidden = !T.auto; if (T.auto) { go(1) } else { clearTimeout(T.timer); pz.textContent = '▶ 계속'; pz.onclick = () => { T.auto = true; hand.hidden = false; go(1) } } };
    place();
    say(st);
    if (T.auto) {
      hand.classList.remove('tap'); void hand.offsetWidth;
      setTimeout(() => { if (T && T.auto) hand.classList.add('tap') }, 900);
      T.timer = setTimeout(() => go(1), Math.max(3800, 1400 + plain(st.s).length * 75));
    } else q('.ht-next', tip).focus({ preventScroll: true });
  }
  function isFixed(e) { for (let n = e; n && n !== document.body; n = n.parentElement) { const p = getComputedStyle(n).position; if (p === 'fixed' || p === 'sticky') return true } return false }
  function place() {
    if (!T) return;
    const st = T.steps[T.i], { spot, tip, hand } = T.els, r = st.el.getBoundingClientRect(), pad = 6, vw = innerWidth, vh = innerHeight;
    const top = Math.max(4, r.top - pad), left = Math.max(4, r.left - pad), w = Math.min(vw - 8, r.width + pad * 2), h = Math.min(vh - 8, r.bottom + pad - top);
    Object.assign(spot.style, { top: top + 'px', left: left + 'px', width: Math.min(w, vw - left - 4) + 'px', height: Math.max(h, 20) + 'px' });
    const tw = Math.min(360, vw - 24), th = tip.offsetHeight || 160;
    let ty = top + h + 12; if (ty + th > vh - 8) ty = top - th - 12; if (ty < 8) ty = Math.max(8, vh - th - 12); ty = Math.min(Math.max(8, ty), Math.max(8, vh - th - 8));
    const tx = Math.min(Math.max(12, r.left + r.width / 2 - tw / 2), vw - tw - 12);
    Object.assign(tip.style, { width: tw + 'px', top: ty + 'px', left: tx + 'px' });
    const hx = Math.min(Math.max(8, r.left + Math.min(r.width / 2, 120)), vw - 40), hy = Math.min(Math.max(8, r.top + Math.min(r.height / 2, 60)), vh - 40);
    Object.assign(hand.style, { left: hx + 'px', top: hy + 'px' });
  }

  function start(h) {
    h = String(h == null ? (location.hash || '') : h).replace('#', '');
    const steps = stepsFor(h);
    if (steps.length < 2) return false;
    intro(h, steps);
    return true;
  }
  addEventListener('hashchange', () => { close(); const o = q('.ht-intro'); if (o) o.remove() });
  window.HG_TOUR = { start, stepsFor, screenOf, close, _screens: SCREENS };
})();
