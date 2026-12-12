/* ───────── 화면별 따라 보기 사용법 (T40) ─────────
   '? 어떻게 하나요?'를 누르면 지금 화면에서 꼭 눌러야 할 버튼만(많아야 세 개) 비추며 한마디씩 알려 줘요.
   · 고르는 창 없이 바로 시작해요(T225). 마지막은 '👉 이제 이걸 해요'(js/09w-welcome.js). 🔊를 누르면 소리로도 들어요.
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
  /* [T225] 선생님 2026-12-12 "각 페이지마다 모든 버튼을 다 설명하려고 해. 중요한 게 뭔지를 모르나 봐"
     → 화면마다 '여기서 무엇을 누르면 공부가 이어지는지'만 남겨요(많아야 세 개). 넣지 않는 것: 보면 아는 것(뒤로 · 포인트 · 키패드 · 점 · 듣기),
     꾸밈 · 보상 · 놀이 설명, 고를 수 있는 곁길. 새 화면을 만들어도 버튼마다 한 줄씩 더하지 않아요(자동 검사 tests/checks/T225-tour-few.mjs). */
  const HELP = S('#helpBtn', '✋ 도움', '막히면 눌러요.');
  const EASY = S('button', '단계로 나누어 풀기', '어려우면 눌러요.', '단계로 나누어 풀기');

  const SCREENS = {
    home: () => [
      S('.h2-grid', '큰 칸 다섯 개', '모르겠으면 <b>오늘의 길잡이</b>.'),   /* [T195] 새 홈(js/09n-home-tidy.js)의 큰 칸 */
      S('#dailyRevBanner', '📅 복습 추천', '보이면 이것부터 해요.'),
      S(['#guide li.cur .btn', '#guide .btn'], '오늘의 길잡이', '위에서부터 눌러요.'),
      HELP
    ],
    unit: () => [],
    lessonHead: () => [
      S('.ct-tabs', '할 일 세 가지', '왼쪽부터 해요. 🏁 <b>차시 마무리</b>가 목표.')
    ],
    concept: () => [],
    steps: () => [
      S(['.ct-rapid .ct-stage', '.ct-schema .ct-stage'], '구별하기', '주황색이 무엇인지 골라요.'),
      S('.tpc', '유형 고르기', '<b>유형 1</b>부터 골라요.'),
      S('.ld-prog', '계단', '목표 문제를 맞히면 끝. 틀리면 한 칸씩.'),   /* [T195] 🌿 계단(js/02l-ladder.js) */
      EASY
    ],
    practice: () => [EASY],
    explore: () => [S('#app .card', '더 알아보기', '하고 싶을 때만 해요.')],
    calc: () => [
      S('.start-card', '시작점 찾기', '처음이면 여기부터.'),
      S('.calc-hero a.btn', '오늘의 계산', '매일 짧게 풀어요.')
    ],
    calcTopic: () => [
      S('.croad', '이 칸의 할 일', '노랑 줄을 눌러 시작해요.')
    ],
    drill: () => [
      S('.drill-way', '처음 보는 칸', '먼저 짧게 익혀요.')
    ],
    review: () => [
      S('#app .card', '복습 노트', '틀린 문제를 다시 풀어요.')
    ],
    dailyrev: () => [
      S('#app .card', '📅 복습 추천', '한 번에 맞히면 ✓ 도장.')
    ],
    me: () => [
      S('#goalCard', '나의 길', '길을 고르거나 바꿔요.')
    ],
    boss: () => [
      S('.raid-lobby .btn.primary', '시작 버튼', '강함을 골라 시작해요.')
    ],
    login: () => [
      S('.login-card', '학년 · 반 · 번호', '고르고 비밀번호 4자리.'),
      S('.login-card a', '둘러보기', '로그인 없이 써 봐요.', '둘러보기')
    ],
    scan: () => [
      S('#app .card', '점검 학습지 채점', '<b>📷 답안지 찍기</b>를 눌러요.')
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
    const list = lesson ? [...SCREENS.lessonHead(), ...SCREENS[k]()] : SCREENS[k]();
    const seen = new Set(), out = [];
    for (const st of list) { const e = findEl(st); if (e && !seen.has(e)) { seen.add(e); out.push({ ...st, el: e }) } }
    /* [T50] 마지막은 언제나 '👉 지금 할 일' (js/09w-welcome.js) */
    const nx = nextOf(h); if (nx) { const same = out.findIndex(o => o.el === nx.el); if (same >= 0) out.splice(same, 1) } /* [T225] 같은 버튼을 두 번 비추지 않아요 */
    if (nx) out.push({ t: '👉 이제 이걸 해요', s: nx.t, el: nx.el, next: 1 });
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
    const one = T.steps.length === 1;   /* [T225] 하나뿐이면 번호 · 이전 단추도 빼요 */
    tip.innerHTML = `${one ? '' : `<div class="ht-tn">${T.i + 1} / ${T.steps.length}</div>`}<b class="ht-tt">${st.t}</b><p class="ht-ts">${st.s}</p>
      <div class="ht-tb">${one ? '' : `<button type="button" class="ht-prev btn ghost mini" ${T.i ? '' : 'disabled'}>◀ 이전</button>`}
      <button type="button" class="ht-x ht-snd" aria-label="소리로 듣기" aria-pressed="${voiceOn()}">${voiceOn() ? '🔊' : '🔇'}</button>
      <button type="button" class="ht-next btn primary mini">${last ? '알겠어요 ✓' : '다음 ▶'}</button>
      <button type="button" class="ht-stop" aria-label="그만 보기">✕</button></div>${last ? '<a href="#howto" class="ht-more">📖 전체 사용법</a>' : ''}`;
    const pv = q('.ht-prev', tip); if (pv) pv.onclick = () => go(-1);
    q('.ht-snd', tip).onclick = e => { const on = !voiceOn(); setVoice(on); e.currentTarget.textContent = on ? '🔊' : '🔇'; e.currentTarget.setAttribute('aria-pressed', String(on)); if (on) say(st); else quiet() };
    q('.ht-next', tip).onclick = () => go(1);
    q('.ht-stop', tip).onclick = close;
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
    if (!steps.length) return false;
    /* [T225] 고르는 창 없이 바로 비춰요. 비출 것이 '지금 할 일' 하나뿐이면 그 버튼만 깜빡여요 */
    if (steps.length === 1 && steps[0].next && window.HG_NEXT) HG_NEXT.show(nextOf(h) || steps[0]); else run(steps, false);
    return true;
  }
  addEventListener('hashchange', close);
  window.HG_TOUR = { start, stepsFor, screenOf, close, _screens: SCREENS };
})();
