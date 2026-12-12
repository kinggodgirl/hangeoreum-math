/* ───────── [T134] 덧셈·뺄셈 사실 표 HG_ADDF ─────────
 * 받아올림 있는 한 자리 덧셈 a + b (2 ≤ a ≤ b ≤ 9, a + b ≥ 11) 20칸을 구구단 36칸처럼 칸마다 봐요.
 * 뺄셈 (a+b) − a 도 같은 칸에 기록해요(수 가족).
 *  - 단계(lv): 0 아직 · 1 연습 중 · 2 빠르게 맞힘 · 3 익힘(다른 날 또 빠르게) · 4 오래 기억(7일 뒤에도 빠르게)
 *  - 틀리면 3 이상 → 2, 아니면 1. 빠르지 않게 맞히면 1에 머물러요. (구구단 factRecord와 같은 규칙)
 *  - 빠르기 기준 FAST_MS: 기본안 4초(구구단과 같음). 선생님 결정이 오면 여기 한 줄만 바꿔요.
 *  - 기록: DB._addFacts['8+5'] = {lv, d, n, w} (작은 수 먼저)
 * 문제 꼬리표 tag(q): 기초 연산 문제 글이 'a + b' / 'n − b'(덧셈 표 칸)이면 q.fact='a+b'를 붙여요.
 *   factRecord(…)가 '+'가 든 꼬리표를 여기로 넘겨요. [T135] 'n ÷ d'(구구단의 역)는 구구단 칸 fk(d, 몫)을 붙여요.
 * 오늘의 계산 mix(): 덧셈을 시작했거나 시작점 찾기를 한 학생에게 덧셈 표 1~2문제(모르는 칸을 더 자주, 처음 보는 칸은 2개까지).
 */
(() => {
  const PAIRS = [];
  for (let a = 2; a <= 9; a++) for (let b = a; b <= 9; b++) if (a + b >= 11) PAIRS.push([a, b]);
  const FAST_MS = 4000, W = [3, 4, 3, 1, 0.5], NEW_MAX = 2;
  const LV_NM = ['아직', '연습 중', '빠르게 맞힘', '익힘', '오래 기억'];
  const O = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const N = v => Number.isFinite(+v) ? +v : 0;
  const db = () => /** @type {any} */ ((typeof DB === 'object' && DB) ? DB : {});
  const day = () => (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10));
  const ak = (a, b) => a < b ? a + '+' + b : b + '+' + a;
  const isKey = k => PAIRS.some(([a, b]) => ak(a, b) === k);
  const peek = (k, D = db()) => { const s = O(O(D._addFacts)[k]); return { lv: Math.min(4, N(s.lv)), d: typeof s.d === 'string' ? s.d : '', n: N(s.n), w: N(s.w) }; };
  const gap = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

  /* 규칙(화면 없음): 한 칸의 기록 s를 고쳐요 */
  function step(s, ok, ms, t) {
    s.lv = Math.min(4, N(s.lv)); s.n = N(s.n) + 1;
    if (!ok) { s.lv = s.lv >= 3 ? 2 : 1; s.w = N(s.w) + 1; return s; }
    if (!(ms <= FAST_MS)) { if (s.lv < 1) s.lv = 1; return s; }
    if (s.lv <= 1) { s.lv = 2; s.d = t; }
    else if (s.lv === 2 && s.d !== t) { s.lv = 3; s.d = t; }
    else if (s.lv === 3 && s.d && gap(s.d, t) >= 7) { s.lv = 4; s.d = t; }
    return s;
  }
  function record(k, ok, ms, D = db(), t = day()) {
    if (!isKey(k)) return;
    const F = D._addFacts = O(D._addFacts); F[k] = step(O(F[k]), ok, ms, t);
  }
  const known = (D = db()) => PAIRS.filter(([a, b]) => peek(ak(a, b), D).lv >= 3).length;

  /* 문제 글에서 사실 꼬리표 붙이기 */
  function tag(q) {
    if (!q || q.fact || typeof q.q !== 'string') return q;
    const m = /^(\d+) ([+−÷]) (\d+)$/.exec(q.q.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim());
    if (!m) return q;
    const x = +m[1], y = +m[3];
    if (m[2] === '+' && x >= 2 && y >= 2 && x <= 9 && y <= 9 && x + y >= 11) q.fact = ak(x, y);
    else if (m[2] === '−' && x >= 11 && x <= 18 && y >= 2 && y <= 9 && x - y >= 2 && x - y <= 9) q.fact = ak(y, x - y);
    else if (m[2] === '÷' && y >= 2 && y <= 9 && x % y === 0 && x / y >= 2 && x / y <= 9 && typeof fk === 'function') q.fact = fk(y, x / y);   /* [T135] 나눗셈은 구구단의 역 */
    return q;
  }

  /* 고르기: 가중치 [3,4,3,1,0.5], 처음 보는 칸(lv 0)은 NEW_MAX개까지 */
  function pickSet(r, n, D = db()) {
    const out = [], pool = PAIRS.slice();
    let fresh = 0;
    while (out.length < n && pool.length) {
      const ok = pool.filter(p => fresh < NEW_MAX || peek(ak(...p), D).lv > 0);
      if (!ok.length) break;
      const ws = ok.map(p => W[peek(ak(...p), D).lv]);
      let t = r() * ws.reduce((x, y) => x + y, 0), got = ok[ok.length - 1];
      for (let i = 0; i < ok.length; i++) { t -= ws[i]; if (t <= 0) { got = ok[i]; break; } }
      if (peek(ak(...got), D).lv === 0) fresh++;
      out.push(got); pool.splice(pool.indexOf(got), 1);
    }
    return out;
  }

  /* 문제 하나: 덧셈 또는 그 역인 뺄셈 */
  const R = v => `<span class="rm">${v}</span>`;
  const S = (t, q, ans) => ({ t, q, ans, type: 'num' });
  const Jo = (n, a, b) => n + ([0, 1, 3, 6, 7, 8].includes(n % 10) ? a : b);
  function item([a, b], r) {
    const k = ak(a, b), sum = a + b;
    if (r() < 0.5) {
      const [x, y] = r() < 0.5 ? [a, b] : [b, a], need = 10 - x, rest = y - need;
      return { q: R(`${x} + ${y}`), ans: sum, type: 'num', fact: k, tid: 'add', lv: 1,
        steps: [S(`${Jo(x, '이', '가')} 10이 되려면?`, R(`10 − ${x}`), need), S(`${y}에서 ${Jo(need, '을', '를')} 쓰고 남은 수`, R(`${y} − ${need}`), rest), S('10과 남은 수', R(`10 + ${rest}`), sum)],
        errs: [{ a: sum - 10, m: '10을 빠뜨렸어요. 10을 만들고 남은 수를 더해요.' }, { a: sum + 1, m: '하나 차이예요. 10을 만들어서 다시 세어 봐요.' }, { a: sum - 1, m: '하나 차이예요. 10을 만들어서 다시 세어 봐요.' }] };
    }
    const y = r() < 0.5 ? a : b, d = sum - y, a1 = sum - 10, rest = y - a1;
    return { q: R(`${sum} − ${y}`), ans: d, type: 'num', fact: k, tid: 'add', lv: 2,
      steps: [S(`${sum}에서 ${Jo(a1, '을', '를')} 빼면`, R(`${sum} − ${a1}`), 10), S(`${y}에서 ${Jo(a1, '을', '를')} 썼으니 남은 수`, R(`${y} − ${a1}`), rest), S('10에서 남은 수를 빼요', R(`10 − ${rest}`), d)],
      errs: [{ a: Math.abs(y - a1), m: `일의 자리에서 거꾸로 뺐어요. ${sum}에서 ${Jo(y, '을', '를')} 빼야 해요. 10을 이용해요.` }, { a: d + 1, m: '하나 차이예요. 10을 이용해서 다시 해 봐요.' }, { a: d - 1, m: '하나 차이예요. 10을 이용해서 다시 해 봐요.' }].filter(e => e.a !== d) };
  }

  /* 오늘의 계산에 섞을지 · 섞기 (out 순서: 집중 nf개 → 복습 dueN개 → 나머지) */
  function wants(D = db()) {
    const T = typeof CALC !== 'undefined' && CALC.find(t => t.id === 'add');
    if (!T || (typeof calcVisible === 'function' && !calcVisible(T))) return false;
    const s = O(O(D._calc).add);
    return N(s.stars) > 0 || N(s.n) > 0 || N(s.box) > 0 || !!O(D._calcDiag).d;
  }
  function mix(out, r, count, nf = 0, dueN = 0, focus = null, D = db()) {
    if (!Array.isArray(out) || (focus && focus.id === 'add') || !wants(D)) return out;
    const n = count >= 10 ? 2 : 1, picks = pickSet(r, n, D);
    picks.forEach((p, j) => {
      const q = item(p, r);
      const at = out.length - 1 - j;
      if (out.length < count) out.push(q);
      else if (at >= nf + dueN) out[at] = q;
    });
    return out;
  }

  /* 화면: 덧셈 주제의 '내 덧셈 표' (구구단 표와 같은 모양, 칸은 보기만) */
  function card(D = db()) {
    let h = '<div class="fgrid-wrap"><table class="fgrid" aria-label="내 덧셈 표"><thead><tr><th scope="col">+</th>';
    for (let b = 2; b <= 9; b++) h += `<th scope="col">${b}</th>`;
    h += '</tr></thead><tbody>';
    for (let a = 2; a <= 9; a++) {
      h += `<tr><th scope="row">${a}</th>`;
      for (let b = 2; b <= 9; b++) {
        if (a + b < 11) { h += '<td></td>'; continue; }
        const lv = peek(ak(a, b), D).lv;
        h += `<td><span class="fc f${lv}" role="img" style="display:inline-flex;align-items:center;justify-content:center;cursor:default" aria-label="${a} 더하기 ${b}, ${LV_NM[lv]}">${lv >= 2 ? a + b : ''}</span></td>`;
      }
      h += '</tr>';
    }
    h += `</tbody></table></div><p class="flegend">${LV_NM.map((nm, i) => `<span><i class="fc f${i}"></i>${nm}</span>`).join('')}</p>`;
    return `<div class="card panel addf-card"><h2 style="margin-top:0">내 덧셈 표 <small class="muted" style="font-size:15px">익힘 ${known(D)}/${PAIRS.length}</small></h2>${h}<p class="muted" style="font-size:14px;margin:4px 0 0">받아올림이 있는 덧셈 ${PAIRS.length}칸이에요. 뺄셈 ${R('13 − 5')}를 맞혀도 ${R('5 + 8')} 칸에 쌓여요. 연습에서 <b>빠르고 정확하게</b> 맞힌 날이 쌓이면 칸 색이 진해져요.</p></div>`;
  }

  /* 교사 화면: 취약 덧셈 칸 */
  function weak(D) {
    return Object.entries(O(O(D)._addFacts)).filter(([k, v]) => isKey(k) && v && (N(v.w) > 0 || N(v.lv) <= 1))
      .sort((x, y) => N(y[1].w) - N(x[1].w) || N(x[1].lv) - N(y[1].lv)).slice(0, 6).map(([k, v]) => ({ k: k.replace('+', ' + '), w: N(v.w), lv: N(v.lv) }));
  }
  function teacherHTML(D) {
    const has = Object.keys(O(O(D)._addFacts)).length;
    if (!has) return '';
    const w = weak(D), e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return `<div style="margin-top:6px"><b>덧셈 표</b> 익힘 <b class="rm">${known(D)}/${PAIRS.length}</b>${w.length ? ` · 취약 ${w.map(f => `<span class="t-wchip">${e(f.k)}${f.w ? ` · 틀림 ${f.w}` : ''}</span>`).join('')}` : ''}</div>`;
  }

  window.HG_ADDF = { PAIRS, FAST_MS, NEW_MAX, ak, isKey, peek, step, record, known, tag, pickSet, item, wants, mix, card, weak, teacherHTML };
})();
