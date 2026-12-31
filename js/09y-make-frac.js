/* ───────── 🦉 분수 더하기 · 빼기 그림극 (T268, 선생님이 보신 시안 '오래 남는 연산 그림극' 2판 → 2026-12-29 "일단 순서대로 다 고쳐") ─────────
   생각 하나: 크기가 다르면 같은 조각으로 바꿔서 세요. 이미 아는 돈(5천 원 한 장 = 천 원 다섯 장)에서 시작해요.
   ① first: 첫날 한 번('생각하는 법' 자리). 돈 세기 → 짐작하기 → 맞는 조각 찾아 세기 → 짐작한 답과 '위끼리 아래끼리' 답을 대 보기 → 혼자 하나
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 내 답을 막대에 대 보고 두 칸만 다시 넣어요
   위끼리 아래끼리 더한 답은 긴 쪽 분수보다 늘 짧아요(두 분수가 같지 않을 때). 그래서 규칙을 잊어도 막대에 대 보면 이상한 걸 스스로 알아요.
   그림은 늘 같은 막대: 위 = 문제(파랑), 아래 = 내 답(빨강) 또는 조각(센 것은 주황). 말은 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, set, fig, hint, next, num, fill, tap, jo, ro, F, eqn, box, R, T, L, SF } = K;

  /* ── 화면 없는 함수(자동 검사 T268) ── */
  const gcd = (a, b) => b ? gcd(b, a % b) : a, val = p => p[0] / p[1], fit1 = (p, n) => p[0] * n % p[1] === 0;
  /* 둘 다 딱 맞는 가장 큰 조각 1/n의 n */
  const least = fr => { const [b, d] = fr.P.map(p => p[1]); return b / gcd(b, d) * d; };
  const fits = (fr, n) => fr.P.map(p => fit1(p, n));
  const answer = fr => { const n = least(fr), [a, b] = fr.P.map(p => p[0] * n / p[1]); return [fr.op === '+' ? a + b : a - b, n]; };
  /* 학생이 넣은 글자 → {v 값, n 위, d 아래(분수가 아니면 0), s 글자}. 수가 아니면 null */
  function parse(t) {
    const s = String(t == null ? '' : t).replace(/[−–]/g, '-').replace(/[^\d./-]/g, ''), m = /^(-?)(\d*\.?\d+)(?:\/(\d+))?$/.exec(s);
    if (!m) return null;
    const v = (m[1] ? -1 : 1) * +m[2] / (m[3] ? +m[3] : 1);
    return { v, n: m[3] ? m[1].replace('-', '−') + m[2] : '', d: m[3] || 0, s: s.replace('-', '−') };
  }
  /* 내 답을 막대에 대 보면: none 그릴 수 없음 · zero 0 이하 · short 더했는데 처음보다 짧음 · long 뺐는데 처음보다 김 · near 거의 같음 · less 짧음 · more 김 */
  function judge(fr, m) {
    if (!m || !isFinite(m.v)) return 'none';
    if (m.v <= 0) return 'zero';
    const add = fr.op === '+', big = add ? Math.max(...fr.P.map(val)) : val(fr.P[0]), right = val(answer(fr));
    if (add ? m.v < big - 1e-9 : m.v > big + 1e-9) return add ? 'short' : 'long';
    return Math.abs(m.v - right) < 0.02 ? 'near' : m.v < right ? 'less' : 'more';
  }
  /* [T269] 내 답이 알려진 실수와 같은지: 'noconv' 분모만 통분하고 분자는 그대로 · 'indep' 위끼리 아래끼리. 분모가 같은 문제와 정답은 '' */
  function slip(fr, m) {
    const [[a, b], [c, d]] = fr.P, add = fr.op === '+', n = least(fr), same = x => !!m && isFinite(x) && Math.abs(m.v - x) < 1e-9;
    if (b === d || !m || !(m.v > 0) || same(val(answer(fr)))) return '';   /* 0은 어느 실수인지 알 수 없어요 */
    return same(Math.abs(add ? a + c : a - c) / n) ? 'noconv' : same(add ? (a + c) / (b + d) : Math.abs(a - c) / Math.abs(b - d)) ? 'indep' : '';
  }
  K.frac = { parse, judge, least, fits, answer, slip };

  /* 분수 이름 + 조사(분자를 마지막에 읽어요) */
  const N = (p, a, b) => F(p[0], p[1]) + jo(p[0], a, b), mineN = (m, a, b) => (m.d ? F(m.n, m.d) : m.s) + jo(m.d ? m.n : m.s, a, b);

  /* ── 막대 자: 위 = 문제, 아래 = 내 답이나 조각. 더하기는 긴 막대 뒤에 짧은 막대를 이어 붙이고, 빼기는 처음 막대 끝에서 떼어 내요 ── */
  function Ruler(fr) {
    const add = fr.op === '+', V = add ? [...fr.P].sort((a, b) => val(b) - val(a)) : fr.P, [v0, v1] = V.map(val), right = add ? v0 + v1 : v0 - v1;
    const edges = add ? [v0, right] : [right, v0], total = edges[1], X = 16, W = 308, H = add ? 66 : 58, Y1 = add ? 32 : 64, Y2 = Y1 + H + 18, YT = Y2 + H + 28;
    const S = { full: Math.max(1, total), join: 1, cut: 0, only: false, cmp: false, mine: /** @type {any} */(null), mineP: 1, fine: false, n: 0, m: 0, cnt: 0, fit: false, done: false, hl: -1, nums: false, tray: /** @type {any} */(null), on: 0, rows: 0, room: 0 };
    const span = (x0, x1, y, t, half) => L(x0, y, x1, y, { s: C.soft, sw: 1.5 }) + L(x0, y - 5, x0, y + 5, { s: C.soft, sw: 1.5 }) + L(x1, y - 5, x1, y + 5, { s: C.soft, sw: 1.5 }) + R((x0 + x1) / 2 - half, y - 10, half * 2, 20, C.paper, { s: 'none' }) + t;
    /* 위 막대 */
    function top(w) {
      const mid = Y1 + H / 2 + 1;
      if (add) return V.map((p, i) => { if (S.only && i) return ''; const x = X + (i ? v0 * w + (1 - S.join) * (W + 10 - v0 * w) : 0), pw = val(p) * w; return R(x, Y1, pw, H, C.given) + SF(x + pw / 2, mid, p[0], p[1], 19, C.paper); }).join('');
      const r = v0 - v1 * S.cut, rw = r * w, whole = !S.cut;
      return span(X, X + v0 * w, Y1 - 19, SF(X + v0 * w / 2, Y1 - 19, V[0][0], V[0][1], 14, C.given), 13)
        + (whole ? '' : R(X + rw, Y1, (v0 - r) * w, H, C.paper, { sw: 2, dash: '5 4' })) + R(X, Y1, rw, H, C.given)
        + (S.cut < 1 ? '' : SF(X + (r + v0) / 2 * w, mid, V[1][0], V[1][1], 18)
          + (rw >= 58 ? T(X + rw / 2, mid + 5, '남은 것', { z: 15, c: C.paper }) : rw >= 32 ? T(X + rw / 2, mid - 4, '남은', { z: 14, c: C.paper }) + T(X + rw / 2, mid + 14, '것', { z: 14, c: C.paper }) : ''));
    }
    /* 아래: 내 답 막대 */
    function mineBar(w) {
      const m = S.mine, mw = Math.max(0, m.v) * w, y = Y2 + (1 - S.mineP) * 70, c = S.fine ? C.ink : C.bad, lx = mw < 40 ? X + mw + 22 : X + Math.min(mw, W) / 2;
      return R(X, y, mw, H, S.fine ? C.paper : C.badSoft, { s: c }) + (m.d ? SF(lx, y + H / 2 + 1, m.n, m.d, 19, c) : T(lx, y + H / 2 + 7, m.s, { z: 20, b: 800, c }));
    }
    /* 아래: 1/n 조각들 */
    function pieces(w) {
      const u = w / S.n, k0 = Math.round(edges[0] * S.n); let h = '';
      for (let i = 0; i < Math.ceil(S.m - 1e-9); i++) {
        const t = Math.min(1, S.m - i), y = Y2 + (1 - t) * 26, cx = X + u * (i + .5), my = y + H / 2, part = i < edges[0] * S.n - 1e-6 ? 0 : i < total * S.n - 1e-6 ? 1 : -1;
        if (!add && S.fit && part === 1 && S.hl < 0) { h += R(X + u * i, y, u, H, C.paper, { s: C.strong, sw: 1.5, dash: '4 4' }); continue; }   /* 떼어 낸 조각 */
        const counted = i < S.cnt, hot = S.hl === part || (S.hl === 2 && part >= 0);
        h += R(X + u * i, y, u, H, counted ? C.ask : hot ? C.hi : C.paper);
        if (counted) h += T(cx, my + 7, i + 1, { z: u < 30 ? 15 : 19, b: 800, c: C.paper });
        else if (S.nums && hot) h += T(cx, my + 6, i + 1 - (part && S.hl !== 2 ? k0 : 0), { z: u < 30 ? 15 : 18, b: 800 });
        else if (u >= 34 && t >= 1) h += SF(cx, my + 1, 1, S.n, 15, C.soft);
      }
      const over = S.m / S.n - total;
      if (!S.fit && S.done && over > 1e-6) h += R(X + total * w, Y2, over * w, H, C.badSoft, { s: C.bad, dash: '4 3' });
      edges.forEach(e => { h += L(X + e * w, Y1 + H, X + e * w, Y2 + H + 8, { dash: S.fit ? '' : '4 4', sw: S.fit ? 4 : 2 }); });
      return h + (S.fit ? `<g class="tap" data-k="row"><rect x="${X}" y="${Y2 - 8}" width="${W}" height="${H + 16}" fill="transparent"/></g>` : '');
    }
    function draw() {
      const w = W / S.full, g = (k, h) => S.cmp ? `<g class="tap" data-k="${k}">${h}</g>` : h;
      let h = span(X, X + w, 14, T(X + w / 2, 20, '1', { z: 16, c: C.soft }), 12) + R(X, Y1, w, H, C.paper, { s: C.strong, sw: 1.5, dash: '5 5' }) + g('part', top(w));
      if (S.mine) { const gx = X + (S.only ? v0 : right) * w; h += g('mine', mineBar(w)) + (S.mineP < 1 ? '' : L(gx, Y1 + H, gx, Y2 + H + 8, { dash: '4 4' })); }
      if (S.n) h += pieces(w);
      if (S.tray) S.tray.forEach((n, i) => {
        const x = 12 + i * 108, pw = W / n, on = S.on === n;
        h += `<g class="tap" data-k="t${n}" role="button" aria-label="${n}분의 1 조각 대 보기">${R(x, YT, 100, 66, on ? C.hi : C.fill, { s: on ? C.ink : 'transparent', sw: 2, rx: 12 })}${R(x + (100 - pw) / 2, YT + 9, pw, 18, C.paper, { sw: 2, rx: 2 })}${SF(x + 50, YT + 47, 1, n, 16)}</g>`;
      });
      if (S.rows) V.forEach((p, i) => {   /* 이 막대에 딱 맞는 수들을 한 줄로. rows = 2면 둘 다 있는 수를 노랗게 */
        const y = YT + 16 + i * 42, n0 = least(fr); h += SF(X + 16, y, p[0], p[1], 16, C.given);
        for (let m = p[1], j = 0; m <= n0 + p[1] && j < 8; m += p[1], j++) h += (S.rows > 1 && m === n0 ? R(X + 42 + j * 34, y - 14, 32, 28, C.hi, { s: C.ink, sw: 1.5, rx: 8 }) : '') + T(X + 58 + j * 34, y + 6, m, { z: 18, b: 800 });
      });
      const h0 = Y2 + H + 16; fig(h, h0 + (YT + 70 - h0) * S.room);
    }
    /* 그림 아래 자리(조각 셋 · 맞는 수 두 줄)를 이어서 늘리고 줄이기 */
    async function room(to) { if (S.room !== to) await tween(S.room, to, 300, v => { S.room = v; draw(); }); S.room = to; draw(); }
    /* 더하기: 짧은 막대를 옆으로 빼거나 다시 이어 붙이기 */
    const join = (a, b) => tween(a, b, 450, v => { S.join = v; draw(); });
    /* 자의 길이를 내 답까지 보이게 이어서 바꾸기(2까지) */
    async function zoom() {
      const to = Math.max(1, total, Math.min(2, S.mine ? S.mine.v : 0));
      if (Math.abs(to - S.full) > 0.01) await tween(S.full, to, 400, v => { S.full = v; draw(); });
      S.full = to; draw();
    }
    /* 내 답 m을 아래에 대 보기. o.only = 처음 막대하고만, o.fine = 될 수 있는 답(빨강이 아니에요) */
    async function mine(m, o = /** @type {any} */({})) {
      Object.assign(S, { n: 0, mine: null }); if (add && o.only && !S.only) await join(1, 0);
      Object.assign(S, { only: !!o.only, join: 1, fine: !!o.fine, mine: m, mineP: 0 }); await zoom();
      await tween(0, 1, 700, v => { S.mineP = v; draw(); });
    }
    /* 내 답을 치우고 문제 막대로 돌아오기 */
    async function clear() {
      const back = add && S.only; Object.assign(S, { mine: null, only: false, cmp: false }); await zoom();
      if (back) await join(0, 1);
    }
    /* 빼기: 처음 막대 끝에서 떼어 내기 */
    async function cut() { if (!add && S.cut < 1) await tween(0, 1, 700, v => { S.cut = v; draw(); }); }
    /* 1/n 조각을 끝까지 이어 대기. 딱 맞으면 true */
    async function lay(n) {
      Object.assign(S, { n, m: 0, cnt: 0, fit: false, done: false, on: n, mine: null, only: false, cmp: false, hl: -1 });
      const m = Math.ceil(total * n - 1e-6);
      for (let i = 0; i < m; i++) await tween(i, i + 1, Math.max(60, 640 / m), v => { S.m = v; draw(); });
      S.m = m; S.fit = !fits(fr, n).includes(false); S.done = true; draw(); await wait(200); return S.fit;
    }
    return { fr, S, V, draw, room, mine, clear, cut, lay };
  }

  /* 답 두 칸 넣기(위 → 아래). '모르겠어요'를 누르면 null */
  async function guess(skip) {
    const put = async k => { at(k).classList.add('now'); const v = await num(s => { at(k).textContent = s; }, 2, { skip }); at(k).classList.remove('now'); return v; };
    const n = await put('gn'); if (n === null) return null;
    let d = await put('gd'); while (d === 0) { at('gd').textContent = ''; say('아래 칸에 0은 쓸 수 없어요.<br>다시 넣어 볼까요?'); d = await put('gd'); }
    return d === null ? null : parse(`${n}/${d}`);
  }
  /* 대 본 막대 둘 가운데 더 긴 쪽 누르기 */
  async function longer(ru, want) {
    ru.S.cmp = true; ru.draw(); hint('더 긴 막대를 눌러요');
    while (await tap(['part', 'mine']) !== want) say(`끝을 맞춰 보면 달라요.<br>${want === 'part' ? '점선까지 닿는' : '점선을 넘어간'} 쪽이 더 길어요.`);
    ru.S.cmp = false; ru.draw(); hint('');
  }
  /* 몇 분의 1 조각이면 둘 다 맞을지 수를 정해 대 보기. 두 번 안 맞으면 맞는 수를 두 줄로 적어 주고, 더 막히면 그 수를 노랗게 */
  async function pick(ru, k) {
    const V = ru.V, n0 = least(ru.fr); let miss = 0, more = false; const again = h => { say(h); at(k).textContent = ''; };
    at(k).classList.add('now');
    for (;;) {
      const n = await num(s => { at(k).textContent = s; });
      if (!n) { again('0 말고 다른 수를 넣어 볼까요?'); continue; }
      if (n > 24) { again('조각이 너무 작아서 세기 힘들어요.<br>더 작은 수를 넣어 볼까요?'); continue; }
      if (await ru.lay(n)) {
        if (n !== n0 && !more) { more = true; again(`${F(1, n)} 조각도 딱 맞아요!<br>더 작은 수로도 될까요?`); continue; }
        ru.S.rows = 0; await ru.room(0); return n;
      }
      const f = V.map(p => fit1(p, n)); miss++;
      if (miss > 1) { ru.S.rows = miss > 3 ? 2 : 1; ru.draw(); await ru.room(1); again(miss > 3 ? '두 줄에 다 있는 수를 노랗게 칠했어요.<br>이 수를 넣어 봐요.' : '딱 맞는 수를 줄로 적었어요.<br>두 줄에 다 있는 수는 뭘까요?'); }
      else again(f[0] === f[1] ? `${F(1, n)} 조각은 둘 다 안 맞아요.<br>다른 수를 넣어 볼까요?` : `${F(...V[f[0] ? 0 : 1])}에는 맞고 ${F(...V[f[0] ? 1 : 0])}에는 안 맞아요.<br>둘 다 맞는 수를 찾아요.`);
    }
  }
  const eq = (fr, ...x) => mean(eqn(F(...fr.P[0], 'given'), fr.op, F(...fr.P[1], 'given'), '=', ...x));

  /* ── ① 첫날 ── */
  const bill = (x, y, t, o = /** @type {any} */({})) => `<g${o.k ? ` class="tap" data-k="${o.k}" role="button" aria-label="${t}"` : ''}>${R(x, y, 62, 62, o.big ? C.given : o.n ? C.ask : C.tint, { s: o.n ? C.ink : C.given, rx: 7 })}${T(x + 31, y + 38, o.n || t, { z: o.n ? 24 : 17, b: 800, c: o.big || o.n ? C.paper : C.given })}</g>`;
  /* 돈: p = 5천 원이 천 원 다섯 장으로 펼쳐진 만큼(0 = 아직 한 장), cnt = 센 장수 */
  function money(p, cnt = 0) {
    let h = '';
    if (!p) h += bill(3, 20, '5천 원', { big: 1, k: 'five' });
    else for (let i = 4; i >= 0; i--) h += bill(3 + 68 * i * p, 20, '천 원', { n: i < cnt ? i + 1 : 0 });
    for (let i = 0; i < 3; i++) h += bill(3 + 68 * i, 104, '천 원', { n: i + 5 < cnt ? i + 6 : 0 });
    fig(h, 186);
  }
  const breakFive = () => tween(0.02, 1, 700, v => money(v));

  async function first(goT) {
    const A = { P: [[1, 2], [1, 3]], op: '+' }, B = { P: [[1, 3], [1, 4]], op: '+' }, half = F(1, 2), third = F(1, 3);
    /* 돈: 장수가 아니라 같은 돈으로 바꿔서 세요 */
    bar(0); money(0); say('돈이 모두 4장 있어요.<br>그럼 4천 원일까요? 얼마인지 넣어요.'); mean(eqn(box('a'), '천 원'));
    let broke = false;
    await fill('a', 8, m => {
      if (m === 1) say('장수 말고 돈을 세요.<br>5천 원은 천 원 몇 장과 같을까요?');
      else { say('5천 원을 천 원으로 바꿨어요.<br>천 원이 모두 몇 장인가요?'); if (!broke) { broke = true; breakFive(); } }
    });
    if (!broke) { say('맞아요, 4장이지만 8천 원이에요.<br>5천 원을 천 원으로 바꿔 봐요.'); hint('5천 원을 눌러요'); await tap(['five']); hint(''); await breakFive(); }
    hint(''); for (let i = 1; i <= 8; i++) { money(1, i); await wait(140); }
    mean(eqn('5장', '+', '3장', '=', '<span class="ans">8장</span>')); say('천 원으로 바꾸니 셀 수 있어요.<br>돈은 그대로 8천 원이에요.'); note('같은 돈이라야 셀 수 있어요'); await next();

    /* 짐작: 아직 배우지 않았으니 틀려도 괜찮고, 뒤에서 이 답을 막대에 대 봐요 */
    bar(1); note(''); const ru = Ruler(A); ru.draw();
    say(`이번엔 ${half}과 ${third}을 이어 붙였어요.<br>합이 얼마일지 짐작해 봐요.`); eq(A, F(box('gn'), box('gd')));
    const g = await guess('모르겠어요');

    /* 맞는 조각 찾기 → 하나씩 세기 */
    bar(2); say(`${half} 조각과 ${third} 조각은 크기가 달라요.<br>천 원처럼, 둘 다 딱 맞는 조각을 찾아요.`); eq(A, '?');
    ru.S.tray = [4, 5, 6]; await ru.room(1); hint('조각을 누르면 대 볼 수 있어요');
    for (;;) {
      const n = +(await tap(['t4', 't5', 't6'])).slice(1); if (await ru.lay(n)) break;
      say(fit1(A.P[0], n) ? `${half}에는 맞는데 끝이 안 맞아요.<br>다른 조각을 대 볼까요?` : `${F(1, n)} 조각은 ${half} 끝에서 안 맞아요.<br>다른 조각을 대 볼까요?`);
    }
    ru.S.tray = null; ru.room(0); say(`딱 맞아요! 전부 ${F(1, 6)} 조각이 됐어요.<br>모두 몇 조각일까요?`); eq(A, F('<span data-m="sn">0</span>', 6, 'ans'));
    hint('조각을 하나씩 눌러 세어요'); for (let i = 1; i <= 5; i++) { await tap(['row']); ru.S.cnt = i; ru.draw(); set('sn', i); }
    hint(''); await wait(350);
    say(`${F(1, 6)} 조각이 5개라서 ${F(5, 6)}예요.<br>천 원으로 바꿔 센 것과 똑같아요.`); mean(eqn(F(3, 6, 'given'), '+', F(2, 6, 'given'), '=', F(5, 6, 'ans')));
    note('같은 조각으로 바꾸기 = 통분'); await next();

    /* 대 보기: 내가 짐작한 답 → 위끼리 아래끼리 더한 답 */
    bar(3); note(''); eq(A, F(5, 6, 'ans'));
    const naive = parse('2/5'), j = g ? judge(A, g) : '', hit = !!g && Math.abs(g.v - 5 / 6) < 1e-9, same = !!g && Math.abs(g.v - 0.4) < 1e-9;
    if (hit) { say('짐작이 딱 맞았어요!<br>이런 답은 어떨지도 볼까요?'); await next(); }
    else if (g && !same) {
      const only = g.v < 0.5; await ru.mine(g, { only });
      if (j === 'near') say(`짐작이 아주 가까웠어요.<br>진짜는 ${F(5, 6)}예요.`);
      else {
        say(`짐작한 ${mineN(g, '을', '를')} ${only ? half + ' ' : ''}밑에 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(ru, g.v > 5 / 6 ? 'mine' : 'part');
        say(only ? `맞아요, ${half}보다도 짧아요.<br>더했는데 처음보다 짧아질 수는 없어요.` : `맞아요, 짐작이 조금 ${g.v < 5 / 6 ? '짧았어요' : '길었어요'}.<br>진짜는 ${F(5, 6)}예요.`);
      }
      await next();
    }
    await ru.mine(naive, { only: true }); say(`${same ? '짐작한' : '위끼리, 아래끼리 더한'} ${F(2, 5)}를 ${half} 밑에 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(ru, 'part');
    say(`맞아요, ${half}보다도 짧아요.<br>더했는데 처음보다 짧아질 수는 없어요.`); note('더하면 길어져야 해요'); await next('혼자 해 보기');

    /* 혼자: 조각 크기를 스스로 정하고 세어서 답까지 */
    bar(4); note(''); const rb = Ruler(B); rb.draw(); say('이번엔 혼자 해 봐요.<br>몇 분의 1 조각이면 둘 다 맞을까요?'); eq(B, F('?', box('pn')));
    const n = await pick(rb, 'pn'), a = rb.V.map(p => p[0] * n / p[1]), all = a[0] + a[1];
    note(`${n}${jo(n, '은', '는')} ${ro(3)}도 ${ro(4)}도 나눠져요`); mean(eqn(F(box('a'), n, 'given'), '+', F(box('b'), n, 'given'), '=', F(box('s'), n, 'ans')));
    for (const [i, k] of [[0, 'a'], [1, 'b']]) {
      Object.assign(rb.S, { hl: i, nums: false }); rb.draw(); say(`${N(rb.V[i], '은', '는')} ${F(1, n)} 조각<br>몇 개인가요?`);
      await fill(k, a[i], () => { rb.S.nums = true; rb.draw(); say('노란 조각을 하나씩 세어 볼까요?'); });
    }
    Object.assign(rb.S, { hl: -1, nums: false }); rb.draw(); say('크기가 같으니 이제 셀 수 있어요.<br>모두 몇 조각인가요?');
    await fill('s', all, m => { if (m > 1) { rb.S.cnt = all; rb.draw(); } say(m > 1 ? '번호를 붙였어요.<br>마지막 번호를 봐요.' : `${a[0]}조각과 ${a[1]}조각을 모아요.`); });
    rb.S.cnt = all; rb.draw(); note(''); say(`${F(all, n)}, 맞았어요!<br>${third}보다 길어졌으니 말이 돼요.`); await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig(bill(20, 20, '5천 원', { big: 1 }) + T(103, 58, '→', { z: 22 }) + [0, 1, 2, 3, 4].map(i => R(124 + i * 40, 20, 34, 62, C.tint, { s: C.given, rx: 6 })).join('')
      + R(20, 104, 62, 62, C.given) + SF(51, 136, 1, 2, 18, C.paper) + T(103, 142, '→', { z: 22 }) + [0, 1, 2].map(i => R(124 + i * 62 / 3, 104, 62 / 3, 62, C.tint, { s: C.given })).join(''), 180);
    mean('<p class="big">크기가 다르면<br>같은 조각으로 바꿔서 세요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    if (q.type === 'choice') return sense(q, v);
    const fr = q.fr, add = fr.op === '+', ru = Ruler(fr), big = ru.V[0], [s, n0] = answer(fr), how = `${add ? '모두' : '남은 것은'} 몇 조각인가요?`; bar(0); ru.draw();
    let sl = '';
    if (v != null) {
      const m = parse(v), j = judge(fr, m), only = j === 'short' || j === 'long'; sl = slip(fr, m);
      eq(fr, m ? (m.d ? F(m.n, m.d, 'bad') : `<span class="bad">${m.s}</span>`) : '?');
      if (j === 'none' || j === 'zero') {
        say(j === 'none' ? '이 답은 막대로 그릴 수 없어요.<br>조각으로 바꿔서 세어 볼까요?' : add ? '답이 달라요.<br>이어 붙이면 이만큼 길어져요.' : '답이 달라요.<br>떼어 내도 이만큼 남아요.'); await ru.cut();
      } else {
        say('답이 달라요.<br>내 답을 막대에 대 볼게요.'); if (!only) await ru.cut(); await wait(900); await ru.mine(m, { only }); await wait(250);
        say(j === 'near' ? '거의 같지만 딱 맞지는 않아요.<br>조각으로 바꿔서 세어 볼까요?'
          : only ? `내 답 ${mineN(m, '은', '는')} ${F(...big)}보다도 ${add ? '짧아요' : '길어요'}.<br>${add ? '더했는데 처음보다 짧아질' : '뺐는데 처음보다 길어질'} 수는 없어요.`
            : `내 답 ${mineN(m, '은', '는')} ${add ? '이어 붙인' : '남은'} 것보다 ${j === 'less' ? '짧아요' : '길어요'}.<br>${sl === 'indep' ? '위끼리, 아래끼리 빼면 안 맞아요.' : '길이가 같아야 해요.'}`);
      }
      await next('그림 보고 다시 풀기'); await ru.clear();
    }
    await ru.cut(); let n = n0;
    if (fr.P[0][1] === fr.P[1][1]) { eq(fr, F(box('s'), n, 'ans')); say(`조각 크기가 벌써 같아요.<br>${how}`); await ru.lay(n); }
    else {
      say('몇 분의 1 조각이면<br>둘 다 딱 맞을까요?'); eq(fr, F('?', box('pn'))); n = await pick(ru, 'pn');
      if (sl === 'noconv') {   /* [T269] 분모만 바꾼 학생: 분수마다 조각이 몇 개인지 먼저 세게 해요(분자도 같이 바뀌어요) */
        mean(eqn(F(box('a'), n, 'given'), fr.op, F(box('b'), n, 'given'), '=', F(box('s'), n, 'ans')));
        for (const [i, k] of [[0, 'a'], [1, 'b']]) {
          Object.assign(ru.S, { hl: add ? i : i ? 1 : 2, nums: false }); ru.draw();
          say(i ? `${N(ru.V[i], '은', '는')} ${F(1, n)} 조각<br>몇 개인가요?` : `분모만 ${ro(n)} 바꾸면 안 맞아요.<br>${N(ru.V[i], '은', '는')} ${F(1, n)} 조각 몇 개인가요?`);
          await fill(k, ru.V[i][0] * n / ru.V[i][1], () => { ru.S.nums = true; ru.draw(); say('노란 조각을 하나씩 세어 볼까요?'); });
        }
        Object.assign(ru.S, { hl: -1, nums: false }); ru.draw(); say(`분자도 같이 바뀌었어요.<br>${how}`);
      } else { eq(fr, F(box('s'), n, 'ans')); say(`크기가 같으니 이제 셀 수 있어요.<br>${how}`); }
    }
    const m = s * n / n0, g = gcd(m, n), low = [m / g, n / g];
    await fill('s', m, () => { ru.S.cnt = m; ru.draw(); say('번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    ru.S.cnt = m; ru.draw();
    if (g > 1) { eq(fr, F(m, n, 'ans'), '=', F(...low, 'ans')); say(`${m}조각이니까 ${F(m, n)},<br>약분하면 ${N(low, '이에요', '예요')}.`); }
    else say(`${m}조각이니까<br>답은 ${N(low, '이에요', '예요')}.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* '답이 될 수 없는 것은?'에서 틀렸을 때: 고른 답은 왜 될 수 있는지, 그다음 될 수 없는 답을 대 보기 */
  async function sense(q, v) {
    const fr = q.fr, add = fr.op === '+', ru = Ruler(fr), big = ru.V[0], m = parse(v), no = parse(q.ans);
    bar(0); ru.S.only = true; ru.draw(); eq(fr, '?'); say(`내가 고른 ${mineN(m, '을', '를')}<br>${F(...big)} 밑에 대 볼게요.`); await wait(900); await ru.mine(m, { only: true, fine: true });
    say(`${mineN(m, '은', '는')} ${F(...big)}보다 ${add ? '길어요' : '짧아요'}.<br>${add ? '더하면 길어지' : '빼면 짧아지'}니까 답이 될 수 있어요.`); await next();
    await ru.mine(no, { only: true }); say(`이번엔 ${mineN(no, '을', '를')} 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(ru, add ? 'part' : 'mine');
    say(`맞아요, ${mineN(no, '은', '는')} ${F(...big)}보다 ${add ? '짧아요' : '길어요'}.<br>${add ? '더했는데 짧아질' : '뺐는데 길어질'} 수는 없어요.`); note(add ? '더하면 길어져야 해요' : '빼면 짧아져야 해요'); await next('다음 문제 →');
  }

  HG_SEE.add('fracop', { nm: '분수 더하기', beats: 5, fig: '돈과 분수 막대 그림', model: 'bar', make: 1, run: first, solve });
})();
