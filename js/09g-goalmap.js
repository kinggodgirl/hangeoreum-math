/* ───────── 목표별 활동 안내 · 한 걸음 수학 지도 (T81) ─────────
   이 앱의 세 목표에 맞춰 활동을 학생 말투로 알려 줘요.
     ① 스스로 공부해요(자기 주도) ② 나에게 맞는 길(🌱 🌿 🌳 수준별 목표) ③ 재미있게 반복해요(게임·포인트)
   · 처음 화면 '오늘의 길잡이' 맨 위 목표 띠: "매일 접속해서 차시 1개, 연산 1개를 푸는 게 목표예요!" + 오늘 한 것 ✓ + 연속 일수
     + [🗺️ 무엇을 왜 하나요?] → 지도. (끼울 자리 home 45번, 처음 왔나요?(40) 다음)
   · 지도(겹쳐 뜨는 창): 목표 세 칸 × 활동, 지금 있는 화면에 📍 지금 여기, 활동을 누르면 그 화면으로 가요.
     '? 어떻게 하나요?' 창(js/09h-howtour.js) 아래에서도 열려요.
   · 처음 왔나요? 카드·화면 말풍선(js/09w-welcome.js)·차시 목표 띠(hw-goalbar)는 그대로 두고 겹치지 않아요.
   전역: window.HG_MAP = { open(), close(), today() → {les, calc, streak} }. DB는 읽기만 해요(새 DB 필드 없음). */
(() => {
  /** @param {string} s @param {ParentNode} [r] @returns {any} */
  const q = (s, r = document) => r.querySelector(s);
  const W = /** @type {any} */ (window);
  const hashNow = () => (location.hash || '').replace('#', '');
  const safe = (f, d) => { try { const v = f(); return v == null ? d : v } catch (e) { return d } };

  /* 스타일은 이 파일이 직접 붙여요(index.html은 고치지 않아요) */
  if (typeof document === 'object' && document.head && !q('link[href="goalmap.css"]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'goalmap.css'; document.head.appendChild(l);
  }

  const goalK = () => safe(() => { const g = typeof myGoal === 'function' && myGoal(); return g ? g.k : '' }, '');
  const GOAL_NM = { calc: '🌱 첫걸음', base: '🌿 한걸음', up: '🌳 두걸음' };
  const GOAL_WHY = {
    calc: '계산부터 탄탄히 하고, 차시는 그림 보고 구별하기 → 선생님과 따라 풀기부터 해요.',
    base: '차시마다 기본 유형을 하나씩 익히고 차시 마무리까지 해요.',
    up: '차시를 먼저 하고, 시험에 나오는 복합 문제까지 도전해요.'
  };

  /* 오늘의 길잡이 줄로 오늘 한 것을 봐요: 차시 줄 · 오늘의 계산 줄(#drill) */
  function todayState() {
    const S = safe(() => typeof guideSteps === 'function' ? guideSteps() : [], []);
    const calc = S.find(x => x.href === '#drill'), les = S.find(x => x.href !== '#drill');
    return {
      les: !!(les && les.done), calc: !!(calc && calc.done),
      lesHref: les ? les.href : '', lesName: les ? les.t : '',
      calcFirst: S.indexOf(calc) === 0,
      streak: safe(() => typeof missionStreak === 'function' ? missionStreak() : 0, 0)
    };
  }

  /* ── ① 처음 화면 목표 띠 ── */
  function mountBand() {
    if (hashNow() && hashNow() !== 'home') return;
    const g = q('#guide'); if (!g || q('#gmBand', g)) return;
    const T = todayState();
    const chip = (ok, ic, nm) => `<span class="gm-chip${ok ? ' ok' : ''}">${ok ? '✓' : ic} ${nm}</span>`;
    const chips = [chip(T.les, '📘', '차시 1개'), chip(T.calc, '➗', '연산 1개')];
    if (T.calcFirst) chips.reverse();
    const all = T.les && T.calc;
    const b = document.createElement('div'); b.className = 'gm-band' + (all ? ' done' : ''); b.id = 'gmBand';
    b.innerHTML = `<div class="gm-bt"><span class="gm-bi" aria-hidden="true">🎯</span><p>${all ? '오늘 목표를 해냈어요! 내일도 <b>차시 1개, 연산 1개</b>예요.' : '매일 접속해서 <b>차시 1개, 연산 1개</b>를 푸는 게 목표예요!'}</p></div>
      <div class="gm-bc">${chips.join('')}${T.streak ? `<span class="gm-chip fire">🔥 연속 ${T.streak}일</span>` : ''}<button type="button" class="gm-open">🗺️ 무엇을 왜 하나요?</button></div>`;
    const head = q('.g-head', g);
    if (head && head.nextSibling) g.insertBefore(b, head.nextSibling); else g.appendChild(b);
    q('.gm-open', b).onclick = open;
  }
  if (typeof HG_HOOKS === 'object' && HG_HOOKS) HG_HOOKS.on('home', () => mountBand(), 45);

  /* ── ② 한 걸음 수학 지도 ── */
  /* 지금 있는 화면 → 지도 칸 id */
  function hereOf(h) {
    if (['shop', 'baseball', 'sea', 'boss'].includes(h)) return h === 'sea' ? 'baseball' : h;
    const k = safe(() => W.HG_TOUR ? W.HG_TOUR.screenOf(h) : (!h || h === 'home' ? 'home' : null), null);
    return ({ home: 'guide', unit: 'lesson', concept: 'lesson', steps: 'lesson', practice: 'lesson', explore: 'lesson', drill: 'drill', calc: 'calc', calcTopic: 'calc', dailyrev: 'rev', review: 'rev', me: 'me', boss: 'boss' })[k] || '';
  }
  function lessonHere(h) {
    const [id, tab] = String(h).split('-'), L = safe(() => LESSONS.find(l => l.id === id), null);
    if (!L) return '';
    const nm = { steps: '유형 익히기', practice: '🏁 차시 마무리', explore: '더 알아보기' }[tab] || '개념 보기';
    return `지금: ${L.no}차시 ${L.title} · ${nm}`;
  }
  function sections() {
    const T = todayState(), gk = goalK(), h = hashNow();
    const lesHref = T.lesHref || '#home';
    return [
      {
        k: 'self', ic: '🧭', t: '스스로 공부해요', lead: '매일 접속해서 <b>차시 1개, 연산 1개</b>를 푸는 게 목표예요! 무엇을 할지는 길잡이가 알려 줘요.',
        items: [
          { id: 'guide', ic: '🧭', t: '오늘의 길잡이', s: '오늘 할 차시 1개와 계산 1개가 순서대로 있어요. 색칠된 <b>시작</b>만 누르면 돼요.', href: '#home' },
          { id: 'lesson', ic: '📘', t: '차시 공부 (하루 1개)', s: '개념 보기 · 유형 익히기로 준비하고, 🏁 <b>차시 마무리</b>를 통과하면 그 차시를 해낸 거예요.', href: lesHref, go: T.lesName || '' },
          { id: 'owl', ic: '🦉', t: '부엉 쌤 그림극', s: '그림을 직접 움직여 보며 개념을 <b>스스로 알아내요</b>. 차시의 개념 보기 안에 있어요.' },
          { id: 'drill', ic: '➗', t: '오늘의 계산', s: '하루 3~4분이면 돼요. 차시에 필요한 계산을 <b>매일 조금씩</b> 해요.', href: '#drill' },
          { id: 'me', ic: '📊', t: '내 기록', s: '어디까지 했는지 진도표로 보고, 다음에 할 것을 스스로 정해요.', href: '#me' }
        ]
      },
      {
        k: 'level', ic: '🌿', t: '나에게 맞는 길', lead: '친구와 같은 문제를 풀지 않아도 돼요. <b>내 수준에 맞는 목표</b>로 한 걸음씩 올라가요.',
        items: [
          { id: 'goal', ic: '🌱', t: `나의 길${gk ? ` · 지금 ${GOAL_NM[gk]}` : ''}`, s: gk ? GOAL_WHY[gk] : '🌱 첫걸음(계산부터) · 🌿 한걸음(기본 유형) · 🌳 두걸음(시험 복합 문제) 중에 골라요. 모르겠으면 🌿 한걸음이면 돼요.', href: gk ? '#me' : '#home' },
          { id: 'track', ic: '🪜', t: '걸음 바꾸기', s: '차시 위쪽에서 어려우면 🌱, 쉬우면 🌿·🌳로 바꿔요. 단원을 다 하면 <b>한 걸음 올려 볼</b> 수 있어요.' },
          { id: 'calc', ic: '🔢', t: '기초 연산 · 시작점 찾기', s: '최대 20문제로 나에게 맞는 계산 칸을 찾아 줘요. <b>지금 여기</b> 칸부터 별을 모아요.', href: '#calc' }
        ]
      },
      {
        k: 'game', ic: '🎮', t: '재미있게 반복해요', lead: '여러 번 다시 풀어야 오래 기억해요. <b>모으고, 도전하고, 이기면서</b> 저절로 복습해요.',
        items: [
          { id: 'rev', ic: '📅', t: '복습 추천 · ✓ 도장', s: '어제 익힌 유형을 숫자만 바꿔 다시 풀어요. <b>한 번에 맞히면</b> 오래 기억 도장이 찍혀요. 처음 화면에 카드가 뜨면 가장 먼저 해요.' },
          { id: 'pts', ic: '⭐', t: '포인트 · 연속 일수', s: '길잡이 한 줄 +3, 다 하면 +10, 차시 마무리 +15. 매일 하면 <b>🔥 연속 일수</b>가 늘어요.' + (T.streak ? ` 지금 <b>${T.streak}일</b>째예요!` : '') },
          { id: 'boss', ic: '👾', t: '오늘의 보스 도전', s: '배운 차시 문제로 보스를 물리쳐요. 예전에 배운 문제도 섞여 나와서 <b>저절로 복습</b>돼요.', href: '#boss' },
          { id: 'baseball', ic: '⚾', t: '숫자야구 · ⚓ 좌표 해전', s: '친구와 대결해요. 숫자 추리와 <b>좌표 (x, y) 연습</b>이 돼요.', href: '#baseball' },
          { id: 'shop', ic: '🎁', t: '꾸미기 상점', s: '모은 포인트로 아바타를 꾸미고 캡슐을 뽑아요.', href: '#shop' }
        ]
      }
    ].map(S => ({ ...S, items: S.items.map(it => ({ ...it, here: it.id === hereOf(h), now: it.id === 'lesson' && hereOf(h) === 'lesson' ? lessonHere(h) : '' })) }));
  }

  let ov = null;
  function close() { if (ov) { ov.remove(); ov = null; removeEventListener('keydown', onKey, true) } }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close() } }
  function open() {
    close();
    const SS = sections(), T = todayState();
    ov = document.createElement('div'); ov.className = 'gm-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '한 걸음 수학 지도');
    ov.innerHTML = `<div class="gm-card">
      <div class="gm-h"><div><b>🗺️ 한 걸음 수학 지도</b><small>무엇을, 왜 하는지 한눈에 봐요</small></div><button type="button" class="gm-x" aria-label="닫기">✕</button></div>
      <div class="gm-today"><span>🎯 오늘 목표</span>${T.calcFirst ? '' : `<b class="${T.les ? 'ok' : ''}">${T.les ? '✓' : '○'} 차시 1개</b>`}<b class="${T.calc ? 'ok' : ''}">${T.calc ? '✓' : '○'} 연산 1개</b>${T.calcFirst ? `<b class="${T.les ? 'ok' : ''}">${T.les ? '✓' : '○'} 차시 1개</b>` : ''}</div>
      <nav class="gm-jump">${SS.map((S, i) => `<button type="button" data-i="${i}" class="gm-j ${S.k}"><span>${'①②③'[i]}</span> ${S.t}</button>`).join('')}</nav>
      ${SS.map((S, i) => `<section class="gm-sec ${S.k}" data-i="${i}">
        <h3><span class="gm-no">${'①②③'[i]}</span>${S.ic} ${S.t}</h3><p class="gm-lead">${S.lead}</p>
        <ul>${S.items.map(it => `<li class="${it.here ? 'here' : ''}">${it.href ? `<a href="${it.href}" class="gm-it">` : '<div class="gm-it">'}
          <span class="gm-ic" aria-hidden="true">${it.ic}</span><span class="gm-tx"><b>${it.t}</b>${it.here ? '<em class="gm-pin">📍 지금 여기</em>' : ''}<small>${it.s}</small>${it.now ? `<small class="gm-now">${it.now}</small>` : ''}</span>
          ${it.href ? `<span class="gm-go">${it.go && it.id === 'lesson' ? '이어서' : '가기'} ›</span></a>` : '</div>'}</li>`).join('')}</ul></section>`).join('')}
      <p class="gm-foot">막히면 언제든 맨 위 <b>?</b> 버튼을 눌러요. 지금 화면의 버튼을 하나씩 알려 줘요.</p></div>`;
    document.body.appendChild(ov);
    q('.gm-x', ov).onclick = close;
    ov.onclick = e => { const t = /** @type {any} */ (e.target); if (t === ov) close(); else if (t && t.closest && t.closest('a.gm-it')) close() };
    ov.querySelectorAll('.gm-j').forEach((/** @type {any} */ b) => b.onclick = () => { const s = q(`.gm-sec[data-i="${b.dataset.i}"]`, ov); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }) });
    addEventListener('keydown', onKey, true);
    const here = q('li.here', ov); if (here) setTimeout(() => { if (ov) here.scrollIntoView({ block: 'center' }) }, 30);
    q('.gm-x', ov).focus({ preventScroll: true });
  }
  if (typeof addEventListener === 'function') addEventListener('hashchange', close);
  window.HG_MAP = { open, close, today: todayState };
})();
