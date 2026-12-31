/* ───────── 🦉 분수 곱하기 그림극 (T278, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강해야겠네" · 설계 총정리 2-3 사) ─────────
   생각 하나: 분수를 곱하면 똑같이 나눠서 그중 몇 묶음만 가져요. 이미 아는 '절반'(초콜릿 12칸의 절반)에서 시작해요.
   ① first: 첫날 한 번('생각하는 법' 자리). 12칸의 절반 → ⅓ × 12(몇 묶음으로 나눌지 스스로) → 절반의 절반(짐작 → 조각을 잘라 세기 → 짐작을 막대에 대 보기)
      → ⅘의 ⅔(조각을 잘라 셋으로 묶고 두 묶음) → 혼자 ⅓의 ⅔ + '분모를 그대로 둔 답'을 대 보기
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 내 답을 막대에 대 보고 두 칸만 다시 넣어요
   진분수를 곱한 답은 처음 막대보다 늘 짧아요. 그래서 규칙을 잊어도 막대에 대 보면 이상한 걸 스스로 알아요(통분하고 분자만 곱한 8/5 같은 답).
   그림은 늘 같은 막대: 파랑 = 처음 막대(뒤 분수), 주황 = 가진 조각, 아래 빨강 = 내 답. 자연수는 초콜릿 칸. 말은 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K || !K.frac) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, jo, F, eqn, box, R, T, L, SF } = K, parse = K.frac.parse;

  /* ── 화면 없는 함수(자동 검사 T278) ── */
  const gcd = (a, b) => b ? gcd(b, a % b) : a, near = (x, y) => Math.abs(x - y) < 1e-9;
  /* 뒤 분수(처음 막대)의 조각마다 앞 분모만큼 자르면: [가진 조각 수, 전체 1의 조각 수] */
  const product = fr => { const [[a, b], [c, d]] = fr.P; return [a * c, b * d]; };
  /* 내 답을 막대에 대 보면: none 그릴 수 없음 · zero 0 이하 · long 일부만 가졌는데 처음 막대보다 짧지 않음 · near 거의 같음 · less 짧음 · more 김 */
  function judge(fr, m) {
    if (!m || !isFinite(m.v)) return 'none';
    if (m.v <= 0) return 'zero';
    const [[a, b], [c, d]] = fr.P, right = a * c / (b * d);
    if (m.v > c / d - 1e-9) return 'long';
    return Math.abs(m.v - right) < 0.02 ? 'near' : m.v < right ? 'less' : 'more';
  }
  /* 내 답이 알려진 실수와 같은지: 'keep' 더하기처럼 분모를 맞추거나 그대로 두고 분자만 곱함 · 'add' 위끼리 아래끼리 더함 · 'cross' 엇갈려 곱함(뒤집어 곱함). 정답은 '' */
  function slip(fr, m) {
    const [[a, b], [c, d]] = fr.P, l = b / gcd(b, d) * d, same = x => !!m && isFinite(x) && near(m.v, x);
    if (!m || !(m.v > 0) || same(a * c / (b * d))) return '';
    return [a * c / b, a * c / d, (a * l / b) * (c * l / d) / l, a * c].some(same) ? 'keep' : same((a + c) / (b + d)) ? 'add' : same(a * d / (b * c)) ? 'cross' : '';
  }
  /* 초콜릿 A칸을 n묶음으로 나눌 때 줄 수: 한 줄에 14칸까지, 묶음이 세로로 끊기게 */
  const rowsOf = (A, n) => [1, 2, 3].find(r => A % r === 0 && A / r <= 14 && (A / r) % n === 0) || 1;
  K.fracmul = { product, judge, slip, rowsOf };

  const mineN = (m, a, b) => (m.d ? F(m.n, m.d) : m.s) + jo(m.d ? m.n : m.s, a, b);
  const X = 16, W = 308;
  const span = (x0, x1, y, t, half) => L(x0, y, x1, y, { s: C.soft, sw: 1.5 }) + L(x0, y - 5, x0, y + 5, { s: C.soft, sw: 1.5 }) + L(x1, y - 5, x1, y + 5, { s: C.soft, sw: 1.5 }) + R((x0 + x1) / 2 - half, y - 10, half * 2, 20, C.paper, { s: 'none' }) + t;
  const px = v => (+v).toFixed(2);

  /* ── 초콜릿 칸: A칸을 n묶음으로. 첫 묶음이 '가진 것'(주황) ── */
  function Cells(A, n) {
    const rows = rowsOf(A, n), cols = A / rows, per = cols / n, GAP = 14, u = Math.min(30, (W - GAP * (n - 1)) / cols), ch = rows === 1 ? 52 : rows === 2 ? 32 : 24, Y = 44;
    const S = { t: 0, hot: false, nums: false };
    function draw() {
      const x0 = X + (W - cols * u - GAP * (n - 1) * S.t) / 2; let h = T(170, 26, `${A}칸`, { z: 16, c: C.soft });
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
        const g = Math.floor(k / per), x = x0 + k * u + g * GAP * S.t, y = Y + r * ch, hot = S.hot && !g;
        h += `<rect data-c="${hot ? 'hot' : 'cell'}" x="${px(x)}" y="${px(y)}" width="${px(u)}" height="${ch}" rx="3" fill="${hot ? C.ask : C.tint}" stroke="${hot ? C.ink : C.given}" stroke-width="2"/>`;
        if (hot && S.nums) h += T(x + u / 2, y + ch / 2 + (u < 18 ? 4 : 5), r * per + k + 1, { z: u < 18 ? 10 : 14, b: 800, c: C.paper });
      }
      fig(h, 140);
    }
    /* 묶음 사이를 이어서 벌리기 */
    async function split() { if (S.t < 1) await tween(S.t, 1, 600, v => { S.t = v; draw(); }); S.t = 1; draw(); }
    return { S, draw, split };
  }

  /* ── 막대 자: 위 = 전체 1과 처음 막대(뒤 분수, 파랑). 조각마다 앞 분모만큼 자르고 앞 분모 묶음으로 나눠 앞 분자 묶음을 가져요(주황). 아래 = 내 답 ── */
  function Bar(fr) {
    const [[a, b], [c, d]] = fr.P, start = c / d, n = b * d, H = 62, Y1 = 60, Y2 = Y1 + H + 18;
    const S = { full: 1, cut: 0, tk: 0, nums: '', mine: /** @type {any} */(null), mineP: 1, fine: false, vs: 'start', cmp: false, tapk: '' };
    const piece = (x, w, kind, sw) => `<rect data-c="${kind}" x="${px(x)}" y="${Y1}" width="${px(w)}" height="${H}" rx="${w < 14 ? 1 : 3}" fill="${kind === 'took' ? C.ask : kind === 'sub' ? C.given : C.paper}" stroke="${kind === 'rest' ? C.strong : C.ink}" stroke-width="${sw}"${kind === 'rest' ? ' stroke-dasharray="4 4"' : ''}/>`;
    function top(w) {
      const u = w / n, pw = w / d; let h = '';
      if (S.cut < 1) {
        for (let i = 0; i < d; i++) h += i < c ? piece(X + i * pw, pw, 'sub', 2.5) : i ? L(X + i * pw, Y1, X + i * pw, Y1 + H, { s: C.strong, sw: 1.5, dash: '4 4' }) : '';
        if (S.cut > 0) for (let j = 1; j < n; j++) if (j % b) h += L(X + j * u, Y1 + 2, X + j * u, Y1 + 2 + (H - 4) * S.cut, { s: j < c * b ? C.paper : C.strong, sw: 1.5 });
        return h;
      }
      const sw = u < 14 ? 1.5 : 2.5, z = u < 22 ? 11 : 15;
      for (let s = n - 1; s >= c * b; s--) h += piece(X + s * u, u, 'rest', 1.5) + (S.nums === 'all' ? T(X + (s + .5) * u, Y1 + H / 2 + 5, s + 1, { z, b: 800, c: C.soft }) : '');
      for (let s = 0; s < c * b; s++) {
        const took = Math.floor(s / c) < S.tk;
        h += piece(X + s * u, u, took ? 'took' : 'sub', sw) + (S.nums === 'all' || (S.nums === 'took' && took) ? T(X + (s + .5) * u, Y1 + H / 2 + 5, s + 1, { z, b: 800, c: C.paper }) : '');
      }
      for (let g = 1; g < b; g++) h += L(X + g * c * u, Y1 - 6, X + g * c * u, Y1 + H + 6, { sw: Math.max(2.5, Math.min(4.5, c * u / 6)) });   /* 묶음 금 */
      return h;
    }
    function mineBar(w, gx) {
      const m = S.mine, mw = Math.max(0, m.v) * w, y = Y2 + (1 - S.mineP) * 70, col = S.fine ? C.ink : C.bad; let lx = mw < 40 ? X + mw + 22 : X + Math.min(mw, W) / 2;
      if (Math.abs(lx - gx) < 18) lx = gx + (mw < 40 || gx - X > 60 ? -26 : 26);   /* 점선과 글자가 겹치지 않게 */
      return R(X, y, mw, H, S.fine ? C.paper : C.badSoft, { s: col }) + (m.d ? SF(lx, y + H / 2 + 1, m.n, m.d, 19, col) : T(lx, y + H / 2 + 7, m.s, { z: 20, b: 800, c: col }));
    }
    function draw() {
      const w = W / S.full, g = (k, h) => S.cmp ? `<g class="tap" data-k="${k}">${h}</g>` : h;
      let h = span(X, X + w, 14, T(X + w / 2, 20, '1', { z: 16, c: C.soft }), 12) + span(X, X + start * w, 40, SF(X + start * w / 2, 40, c, d, 14, C.given), 13)
        + R(X, Y1, w, H, C.paper, { s: C.strong, sw: 1.5, dash: '5 5' }) + g('part', top(w));
      if (S.tapk) h += `<g class="tap" data-k="${S.tapk}" role="button" aria-label="파란 막대"><rect x="${X}" y="${Y1 - 8}" width="${px(start * w)}" height="${H + 16}" fill="transparent"/></g>`;
      if (S.mine) { const gx = X + (S.vs === 'took' ? a * c / n : start) * w; h += g('mine', mineBar(w, gx)) + (S.mineP < 1 ? '' : L(gx, Y1 + H, gx, Y2 + H + 8, { dash: '4 4' })); }
      fig(h, Y2 + H + 16);
    }
    async function zoom() {
      const to = Math.max(1, Math.min(2, S.mine ? S.mine.v : 0));
      if (Math.abs(to - S.full) > 0.01) await tween(S.full, to, 400, v => { S.full = v; draw(); });
      S.full = to; draw();
    }
    /* 조각마다 앞 분모만큼 자르기(금이 위에서 아래로) */
    async function cut() { if (S.cut < 1) await tween(0, 1, 600, v => { S.cut = v; draw(); }); S.cut = 1; draw(); }
    /* 앞 분자만큼 묶음을 하나씩 가져오기 */
    async function takeAll() { while (S.tk < a) { S.tk++; draw(); await wait(260); } }
    /* 내 답 m을 아래에 대 보기. o.vs = 'took'이면 가진 조각 끝에, o.fine = 될 수 있는 답(빨강이 아니에요) */
    async function mine(m, o = /** @type {any} */({})) {
      Object.assign(S, { vs: o.vs || 'start', fine: !!o.fine, mine: m, mineP: 0 }); await zoom();
      await tween(0, 1, 700, v => { S.mineP = v; draw(); });
    }
    async function clear() { Object.assign(S, { mine: null, cmp: false }); await zoom(); }
    return { fr, S, draw, cut, takeAll, mine, clear, canNum: W / n >= 15 };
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
  /* 파란 막대를 눌러 자르기 */
  async function tapCut(ru) { ru.S.tapk = 'cut'; ru.draw(); hint('파란 막대를 눌러요'); await tap(['cut']); ru.S.tapk = ''; hint(''); await ru.cut(); }
  /* 묶음을 하나씩 눌러 가져오기 */
  async function tapTake(ru) {
    const a = ru.fr.P[0][0]; ru.S.tapk = 'row'; ru.draw(); hint(a > 1 ? `파란 막대를 ${a}번 눌러요` : '파란 막대를 눌러요');
    while (ru.S.tk < a) { await tap(['row']); ru.S.tk++; ru.draw(); }
    ru.S.tapk = ''; ru.draw(); hint('');
  }
  /* 전체 1의 조각 수(아래 칸) → 가진 조각 수(위 칸). 틀리면 한 칸씩 더 도와요: 몇 개씩 몇 번인지 → 번호 붙이기 */
  async function count(ru, o = /** @type {any} */({})) {
    const fr = ru.fr, [[a, b], [c, d]] = fr.P, [pn, pd] = product(fr);
    eq(fr, F('?', box('gd')));
    await fill('gd', pd, (m, v) => {
      if (m > 1 && ru.canNum) { ru.S.nums = 'all'; ru.draw(); say('조각에 번호를 붙였어요.<br>마지막 번호를 봐요.'); }
      else say(v === d || v === b ? `조각을 잘라서 더 작아졌어요.<br>${d}조각을 ${b}개씩 잘랐어요.` : `${d}조각을 ${b}개씩 잘랐어요.<br>${b}개씩 ${d}번이에요.`);
    });
    ru.S.nums = ''; ru.draw();
    if (o.take) await o.take();
    eq(fr, F(box('gn'), pd, 'ans')); say(o.ask || '주황 조각은<br>모두 몇 개인가요?');
    await fill('gn', pn, m => {
      if (m > 1 && ru.canNum) { ru.S.nums = 'took'; ru.draw(); say('주황 조각에 번호를 붙였어요.<br>마지막 번호를 봐요.'); }
      else say(`한 묶음이 ${c}조각이에요.<br>${c}조각씩 ${a}묶음이에요.`);
    });
    ru.S.nums = ''; ru.draw();
  }
  const eq = (fr, ...x) => mean(eqn(F(...fr.P[0], 'given'), '×', F(...fr.P[1], 'given'), '=', ...x));

  /* ── ① 첫날 ── */
  async function first(goT) {
    const half = F(1, 2), third = F(1, 3), quarter = F(1, 4);
    /* 절반: 누구나 아는 말에서 시작해요 */
    bar(0); const c2 = Cells(12, 2); c2.draw(); say('초콜릿이 12칸 있어요.<br>절반은 몇 칸일까요?'); mean(eqn('12칸의 절반', '=', box('a'), '칸'));
    await fill('a', 6, m => {
      if (m === 1) { say('절반은 둘로 똑같이 나눈 한 묶음이에요.<br>초콜릿을 둘로 나눴어요.'); c2.split(); }
      else { Object.assign(c2.S, { t: 1, hot: true, nums: true }); c2.draw(); say('한 묶음에 번호를 붙였어요.<br>마지막 번호를 봐요.'); }
    });
    await c2.split(); Object.assign(c2.S, { hot: true, nums: false }); c2.draw();
    mean(eqn(F(1, 2, 'given'), '×', '12', '=', '<span class="ans">6</span>')); say(`맞아요. 절반을 수로 쓰면 ${half}이에요.<br>${half} × 12는 12의 절반이에요.`); note('½ × 는 둘로 나눈 한 묶음'); await next();

    /* ⅓ × 12: 몇 묶음으로 나눌지 스스로 정해요 */
    bar(1); note(''); const c3 = Cells(12, 3); c3.draw(); say(`이번엔 ${third} × 12예요.<br>초콜릿을 몇 묶음으로 나눌까요?`); mean(eqn(F(1, 3, 'given'), '×', '12', '=', '12', '÷', box('n')));
    await fill('n', 3, () => say(`${third}의 아래 수를 봐요.<br>그 수만큼 똑같이 나눠요.`));
    await c3.split(); c3.S.hot = true; c3.draw(); say('셋으로 나눴어요.<br>한 묶음은 몇 칸인가요?'); mean(eqn(F(1, 3, 'given'), '×', '12', '=', box('s')));
    await fill('s', 4, (m, v) => {
      if (v >= 12) say(`${v}칸은 처음 12칸보다 적지 않아요.<br>나눠 가졌는데 늘어날 수는 없어요.`);
      else { c3.S.nums = true; c3.draw(); say('주황 칸에 번호를 붙였어요.<br>마지막 번호를 봐요.'); }
    });
    c3.S.nums = false; c3.draw(); say(`${third} × 12는 4예요.<br>곱했는데 12보다 작아졌어요.`); note('⅓ × 는 셋으로 나눈 한 묶음'); await next();

    /* 절반의 절반: 짐작 → 잘라서 세기 → 짐작을 막대에 대 보기 */
    bar(2); note(''); const A = { P: [[1, 2], [1, 2]], op: '×' }, ra = Bar(A); ra.draw();
    say(`남은 ${half}에서 절반만 먹을래요.<br>${half} × ${half}을 짐작해 봐요.`); eq(A, F(box('gn'), box('gd')));
    const g = await guess('모르겠어요');
    say(`${half} 조각을 다시 둘로 잘라요.<br>파란 막대를 눌러요.`); eq(A, '?'); await tapCut(ra);
    say('전체도 똑같이 잘랐어요.<br>전체 1은 이 조각 몇 개인가요?');
    await count(ra, { take: async () => { say('절반만 먹어요.<br>파란 막대를 눌러 한 묶음을 가져요.'); eq(A, F('?', 4)); await tapTake(ra); }, ask: '주황 조각은<br>몇 개인가요?' });
    eq(A, F(1, 4, 'ans')); say(`절반의 절반은 ${quarter}이에요.<br>조각을 또 잘라서 더 작아졌어요.`); note('자르면 아래 수가 커져요: 2 × 2 = 4'); await next();
    if (g) {
      note('');
      if (near(g.v, 0.25)) { say('짐작이 딱 맞았어요!<br>다음은 조금 더 큰 분수예요.'); await next(); }
      else {
        const j = judge(A, g); await ra.mine(g, { vs: j === 'long' ? 'start' : 'took' });
        if (j === 'long' && g.v > 0.5 + 1e-9) { say(`짐작한 ${mineN(g, '을', '를')} ${half} 밑에 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(ra, 'mine'); say(`맞아요, 처음 ${half}보다도 길어요.<br>절반만 먹는데 늘어날 수는 없어요.`); }
        else if (j === 'long') say(`짐작한 ${mineN(g, '은', '는')} 처음 ${half}과 길이가 같아요.<br>절반만 먹으면 처음보다 짧아져요.`);
        else say(j === 'near' ? `짐작이 아주 가까웠어요.<br>진짜는 ${quarter}이에요.` : `짐작이 조금 ${g.v < 0.25 ? '짧았어요' : '길었어요'}.<br>진짜는 ${quarter}이에요.`);
        note('일부만 가지면 처음보다 짧아져요'); await next(); await ra.clear();
      }
    }

    /* ⅘의 ⅔: 셋으로 묶을 수 있게 자르고 두 묶음 */
    bar(3); note(''); const B = { P: [[2, 3], [4, 5]], op: '×' }, rb = Bar(B); rb.draw();
    say(`이번엔 ${F(4, 5)}의 ${F(2, 3)}만 가져요.<br>셋으로 묶게 조각마다 3개로 잘라요.`); eq(B, '?'); await tapCut(rb);
    say('전체도 똑같이 잘랐어요.<br>전체 1은 모두 몇 조각인가요?');
    await count(rb, { take: async () => { say('굵은 금으로 세 묶음이 됐어요.<br>그중 두 묶음을 가져요.'); eq(B, F('?', 15)); await tapTake(rb); } });
    mean(eqn(F(2, 3, 'given'), '×', F(4, 5, 'given'), '=', F('2 × 4', '3 × 5', 'ans'), '=', F(8, 15, 'ans')));
    say('위는 4조각씩 2묶음, 아래는 3개씩 5번.<br>위끼리, 아래끼리 곱한 것과 같아요.'); note('위끼리 곱하고, 아래끼리 곱해요'); await next('혼자 해 보기');

    /* 혼자 + 분모를 그대로 둔 답을 막대에 대 보기 */
    bar(4); note(''); const D = { P: [[2, 3], [1, 3]], op: '×' }, rd = Bar(D); rd.draw();
    say(`혼자 해 봐요. ${third}의 ${F(2, 3)}예요.<br>파란 막대를 눌러 조각을 잘라요.`); eq(D, '?'); await tapCut(rd);
    say('전체 1은<br>모두 몇 조각인가요?');
    await count(rd, { take: async () => { say('세 묶음 가운데<br>두 묶음을 가져요.'); eq(D, F('?', 9)); await tapTake(rd); } });
    eq(D, F(2, 9, 'ans')); say(`${F(2, 9)}, 맞았어요!<br>처음 ${third}보다 짧아졌으니 말이 돼요.`); await next();
    await rd.mine(parse('2/3')); say(`분모를 그대로 둔 ${F(2, 3)}를 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(rd, 'mine');
    say(`맞아요, 처음 ${third}보다도 길어요.<br>일부만 가졌는데 늘어날 수는 없어요.`); note('일부만 가지면 처음보다 짧아져요'); await next();

    /* 남길 한 문장 */
    note(''); say('오늘 남길 한 문장이에요.'); Object.assign(rb.S, { cut: 1, tk: 2, nums: '', mine: null, full: 1 }); rb.draw();
    mean('<p class="big">분수를 곱하면<br>잘라서 몇 묶음만 가져요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  /* ½ × 12, ⅓ × 5 × 9, 각뿔의 부피: 나누어떨어지는 수를 초콜릿 칸으로 */
  async function unit(q, v) {
    const { u: n, cells: A, rest = [], t } = q.fr, k = rest.reduce((x, y) => x * y, 1), one = A / n, uf = F(1, n), ch = Cells(A, n), whole = `<span class="given">${t}</span>`;
    bar(0); ch.draw();
    if (v != null) {
      const m = parse(v); mean(eqn(whole, '=', `<span class="bad">${m ? m.s : '?'}</span>`));
      say(!m || m.v < A * k ? '답이 달라요.<br>초콜릿 칸으로 나눠서 세어 볼까요?'
        : rest.length ? `${m.v > A * k ? `내 답 ${m.s}${jo(m.s, '은', '는')} ${[...rest, A].join(' × ')}보다도 커요` : `${[...rest, A].join(' × ')}만 곱하면 ${A * k}${jo(A * k, '이에요', '예요')}`}.<br>${uf}만 가지면 그보다 작아져요.`
          : `내 답 ${m.s}${jo(m.s, '은', '는')} 처음 ${A}${m.v > A ? '보다 커요' : jo(A, '과', '와') + ' 같아요'}.<br>${uf}만 가졌는데 늘어날 수는 없어요.`);
      await next('그림 보고 다시 풀기');
    }
    say(`${rest.length ? `${A}${jo(A, '을', '를')} 먼저 나눠요.<br>` : ''}${uf} × 는 몇 묶음으로${rest.length ? ' ' : '<br>'}나눌까요?`); mean(eqn(`${A}`, '÷', box('n')));
    await fill('n', n, () => say(`${uf}의 아래 수를 봐요.<br>그 수만큼 똑같이 나눠요.`));
    await ch.split(); ch.S.hot = true; ch.draw(); say(`${n}묶음으로 나눴어요.<br>한 묶음은 몇 칸인가요?`); mean(eqn(uf, '×', `${A}`, '=', box('s')));
    await fill('s', one, () => { ch.S.nums = true; ch.draw(); say('주황 칸에 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    ch.S.nums = false; ch.draw();
    if (rest.length) {
      say(`${uf} × ${A}${jo(A, '은', '는')} ${one}${jo(one, '이', '가')} 됐어요.<br>이제 남은 수와 곱해요.`); mean(eqn(`${one}`, ...rest.flatMap(x => ['×', `${x}`]), '=', box('p')));
      await fill('p', one * k, () => say(`${[one, ...rest].join(' × ')}${jo(rest[rest.length - 1], '을', '를')}<br>앞에서부터 차례로 곱해요.`));
    }
    mean(eqn(whole, '=', `<span class="ans">${one * k}</span>`)); say(`답은 ${one * k}${jo(one * k, '이에요', '예요')}.<br>${uf} × 는 ${n}묶음 중 한 묶음이에요.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  async function solve(q, v) {
    if (q.type === 'choice') return sense(q, v);
    const fr = q.fr; if (fr.u) return unit(q, v);
    const [[a, b], [c, d]] = fr.P, ru = Bar(fr), [pn, pd] = product(fr), st = F(c, d); bar(0); ru.draw();
    let sl = '', shown = false;
    if (v != null) {
      const m = parse(v), j = judge(fr, m); sl = slip(fr, m);
      eq(fr, m ? (m.d ? F(m.n, m.d, 'bad') : `<span class="bad">${m.s}</span>`) : '?');
      if (j === 'none' || j === 'zero') say(j === 'none' ? '이 답은 막대로 그릴 수 없어요.<br>조각을 잘라서 세어 볼까요?' : '답이 달라요.<br>조각을 잘라서 세어 볼까요?');
      else if (j === 'long') {
        say('답이 달라요.<br>내 답을 막대에 대 볼게요.'); await wait(900); await ru.mine(m); await wait(250);
        say(m.v > c / d + 1e-9 ? `내 답 ${mineN(m, '은', '는')} 처음 ${st}보다도 길어요.<br>일부만 가졌는데 늘어날 수는 없어요.` : `내 답 ${mineN(m, '은', '는')} 처음 ${st}${jo(c, '과', '와')} 길이가 같아요.<br>일부만 가지면 처음보다 짧아져요.`);
      } else {
        say(`답이 달라요. ${st}의 ${F(a, b)}만큼<br>주황으로 가져와 볼게요.`); await wait(700); await ru.cut(); await ru.takeAll(); shown = true; await ru.mine(m, { vs: 'took' }); await wait(250);
        say(j === 'near' ? '거의 같지만 딱 맞지는 않아요.<br>조각을 세어 볼까요?'
          : `내 답 ${mineN(m, '은', '는')} 주황보다 ${j === 'less' ? '짧아요' : '길어요'}.<br>${sl === 'add' ? '위끼리, 아래끼리 더하면 안 맞아요.' : sl === 'cross' ? '엇갈려 곱하면 안 맞아요.' : '길이가 같아야 해요.'}`);
      }
      await next('그림 보고 다시 풀기'); await ru.clear();
    }
    if (!shown) { say(`${st}의 ${F(a, b)}만 가져요.<br>조각마다 ${b}개로 잘라 ${a}묶음을 가져요.`); eq(fr, '?'); await ru.cut(); await ru.takeAll(); }
    say(sl === 'keep' ? `조각을 잘라서 더 작아졌어요.<br>전체 1은 모두 몇 조각인가요?` : `조각마다 ${b}개로 잘랐어요.<br>전체 1은 모두 몇 조각인가요?`);
    await count(ru, { ask: `${b}묶음 가운데 ${a}묶음이 주황이에요.<br>주황 조각은 모두 몇 개인가요?` });
    const g = gcd(pn, pd), low = [pn / g, pd / g];
    if (g > 1) { eq(fr, F(pn, pd, 'ans'), '=', F(...low, 'ans')); say(`${pn}조각이니까 ${F(pn, pd)},<br>약분하면 ${F(...low)}${jo(low[0], '이에요', '예요')}.`); }
    else say(`${pn}조각이니까<br>답은 ${F(...low)}${jo(low[0], '이에요', '예요')}.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* '답이 될 수 없는 것은?'에서 틀렸을 때: 고른 답은 왜 될 수 있는지, 그다음 될 수 없는 답을 대 보기 */
  async function sense(q, v) {
    const fr = q.fr, ru = Bar(fr), st = F(...fr.P[1]), m = parse(v), no = parse(q.ans);
    bar(0); ru.draw(); eq(fr, '?'); say(`내가 고른 ${mineN(m, '을', '를')}<br>처음 ${st} 밑에 대 볼게요.`); await wait(900); await ru.mine(m, { fine: true });
    say(`${mineN(m, '은', '는')} 처음 ${st}보다 짧아요.<br>짧아졌으니 답이 될 수 있어요.`); await next();
    await ru.mine(no); say(`이번엔 ${mineN(no, '을', '를')} 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(ru, 'mine');
    say(`맞아요, ${mineN(no, '은', '는')} 처음 ${st}보다 길어요.<br>일부만 가졌는데 늘어날 수는 없어요.`); note('일부만 가지면 처음보다 짧아져요'); await next('다음 문제 →');
  }

  HG_SEE.add('frac', { nm: '분수 곱하기', beats: 5, fig: '초콜릿 칸과 분수 막대 그림', model: 'bar', make: 1, run: first, solve });
})();
