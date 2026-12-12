/* ───────── [T139] 학생이 고르는 주간 목표 HG_WEEK ─────────
 * 월요일에 시작하는 주마다 '오늘의 계산을 끝낸 날' 목표를 2·3·4·5일 중에서 스스로 골라요(안 고르면 3일).
 *  - 끝낸 날: 오늘의 계산을 마칠 때 done() (js/05-calc-drill.js 1줄), 홈을 그릴 때 그날 DB._day.c.drill도 한 번 더 봐요.
 *  - 달성하면 글자 도장 '이번 주 목표 달성' 하나. 포인트는 주지 않아요(길잡이 포인트와 겹치지 않게).
 *  - 기록 DB._wgoal = {w 이번 주 월요일, n 목표 일수, c 직접 골랐는지, dd 끝낸 날들, h 최근 8주 [{w, n, k 끝낸 날 수, done}]}
 *  - 홈: 오늘의 길잡이 카드 끝에 한 줄(home 38번) · 내 기록: 지난 4주(me 45번)
 */
(() => {
  const O = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const N = v => Number.isFinite(+v) ? +v : 0;
  const CHOICES = [2, 3, 4, 5], DEF = 3, KEEP = 8;
  const db = () => /** @type {any} */ ((typeof DB === 'object' && DB) ? DB : {});
  const day = () => (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10));
  const z = n => String(n).padStart(2, '0');
  const ymd = t => t.getFullYear() + '-' + z(t.getMonth() + 1) + '-' + z(t.getDate());
  const dt = ds => { const [y, m, d] = String(ds).split('-').map(Number); return new Date(y, m - 1, d); };
  const weekOf = ds => { const t = dt(ds); t.setDate(t.getDate() - (t.getDay() + 6) % 7); return ymd(t); };
  const plus = (ds, n) => { const t = dt(ds); t.setDate(t.getDate() + n); return ymd(t); };
  /* 규칙(화면 없음) */
  function state(D = db(), t = day()) {
    const w = weekOf(t);
    let G = O(D._wgoal);
    const h = (Array.isArray(G.h) ? G.h : []).filter(x => x && typeof x.w === 'string');
    if (G.w !== w) {
      if (G.w && G.w < w) { const k = (Array.isArray(G.dd) ? G.dd : []).length, n = CHOICES.includes(N(G.n)) ? N(G.n) : DEF; h.push({ w: G.w, n, k, done: k >= n ? 1 : 0 }); }
      G = { w, n: DEF, c: 0, dd: [] };
    }
    G.n = CHOICES.includes(N(G.n)) ? N(G.n) : DEF;
    G.dd = (Array.isArray(G.dd) ? G.dd : []).filter(x => typeof x === 'string' && weekOf(x) === w);
    G.h = h.slice(-KEEP);
    D._wgoal = G;
    return G;
  }
  function done(D = db(), t = day()) { const G = state(D, t); if (!G.dd.includes(t)) G.dd.push(t); return G; }
  function setN(n, D = db(), t = day()) { const G = state(D, t); if (CHOICES.includes(N(n))) { G.n = N(n); G.c = 1; } return G; }
  const met = (D = db(), t = day()) => { const G = state(D, t); return G.dd.length >= G.n; };
  function sync(D = db(), t = day()) { const d = O(D._day); if (d.d === t && N(O(d.c).drill) > 0) done(D, t); return state(D, t); }
  /* 지난 4주(이번 주 앞): [{w, n, k, done} | {w, none:1}] */
  function past(D = db(), t = day(), k = 4) {
    const G = state(D, t), out = [];
    for (let i = k; i >= 1; i--) { const w = plus(G.w, -7 * i), r = G.h.find(x => x.w === w); out.push(r || { w, none: 1 }); }
    return out;
  }
  const md = d => { const m = /^\d{4}-(\d\d)-(\d\d)$/.exec(String(d || '')); return m ? `${+m[1]}/${+m[2]}` : ''; };
  const save_ = () => { if (typeof save === 'function') save(); };
  /* 화면: 홈 한 줄 */
  function barHTML(D = db(), t = day()) {
    const G = state(D, t), k = G.dd.length, ok = k >= G.n;
    const pick = `<span class="seg seg-thin wkPick" role="group" aria-label="이번 주 목표 일수">${CHOICES.map(n => `<button type="button" data-n="${n}" class="${n === G.n && G.c ? 'on' : ''}">${n}일</button>`).join('')}</span>`;
    return `<b>이번 주 목표</b> 오늘의 계산 <b class="rm">${k}</b> / ${G.n}일${ok ? ' · <b class="wk-stamp">이번 주 목표 달성</b>' : ''}
      ${G.c ? ` <button type="button" class="t-mini wkEdit">목표 바꾸기</button><span class="wkPickBox" hidden> ${pick}</span>` : `<br><span class="muted">이번 주에 며칠 할까요? 직접 골라요.</span> ${pick}`}`;
  }
  function mountBar(root) {
    const g = root && root.querySelector && root.querySelector('#guide');
    if (!g) return;
    let b = g.querySelector('#wkGoal');
    if (!b) { b = document.createElement('p'); b.id = 'wkGoal'; b.className = 'wk-goal'; b.style.margin = '12px 0 0'; g.appendChild(b); }
    b.innerHTML = barHTML();
    b.querySelectorAll('.wkPick button').forEach(x => { x.onclick = () => { setN(+x.dataset.n); save_(); mountBar(root); }; });
    const e = b.querySelector('.wkEdit');
    if (e) e.onclick = () => { const p = b.querySelector('.wkPickBox'); if (p) p.hidden = !p.hidden; };
  }
  if (typeof HG_HOOKS !== 'undefined') {
    HG_HOOKS.on('home', a => {
      const root = a || (typeof app !== 'undefined' ? app : null);
      if (!root || !root.querySelector) return;
      const before = JSON.stringify(O(db()._wgoal));
      sync();
      if (JSON.stringify(db()._wgoal) !== before) save_();
      mountBar(root);
    }, 38);
    HG_HOOKS.on('me', () => {
      if (typeof app === 'undefined' || !app || !app.querySelector || app.querySelector('#wkCard')) return;
      const P = past(), G = state();
      if (!G.c && !G.dd.length && P.every(x => x.none)) return;
      const after = app.querySelector('#growCard') || app.querySelector('#askCard') || app.querySelector('#goalCard') || app.querySelector('.acct');
      if (!after) return;
      const c = document.createElement('div'); c.className = 'card panel'; c.id = 'wkCard';
      c.innerHTML = `<h2 style="margin-top:0">주간 목표</h2><p class="muted" style="margin-top:-4px">이번 주 ${G.dd.length} / ${G.n}일 · 지난 4주</p>
        <ul style="margin:6px 0 0;padding-left:20px;line-height:1.7">${P.map(x => `<li>${md(x.w)} 주 · ${x.none ? '<span class="muted">기록 없음</span>' : `${x.k} / ${x.n}일${x.done ? ' · <b>달성</b>' : ''}`}</li>`).join('')}</ul>`;
      after.insertAdjacentElement('afterend', c);
    }, 45);
  }
  window.HG_WEEK = { CHOICES, DEF, weekOf, state, done, setN, met, sync, past, barHTML };
})();
