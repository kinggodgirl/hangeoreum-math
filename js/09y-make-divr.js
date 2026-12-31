/* ───────── 🦉 나머지가 있는 나눗셈 그림극 (T277, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강해야겠네") ─────────
   생각 하나: 묶을 수 있는 만큼 다 묶고, 못 묶고 남은 것이 나머지예요. 그래서 나머지는 늘 나누는 수보다 작아요(같거나 크면 한 묶음을 더 만들어요).
   ① first: 첫날 한 번('생각하는 법' 자리). 구슬 더미를 눌러 묶기 → 덜 묶고 멈춘 답을 더 묶어 보기 → 묶음 수를 짐작해 구슬로 대 보기(넘지 않는 가장 큰 곱) → 혼자 하나
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 내 답만큼 묶어 보고(덜 묶었으면 남은 구슬을 눌러 더 묶어요) 묶음 수와 남은 수 두 칸만 다시 넣어요
   그림은 늘 같은 구슬: 위 = 묶은 줄(한 줄이 한 묶음), 아래 = 아직 안 묶은 더미(남은 것은 주황).
   문제에는 mk:{n 나누어지는 수, d 나누는 수, ask 'q' 몫 | 'r' 나머지 | 'box' □ | 'not' · 'can' 뜻 문제}가 있어야 해요(js/05-calc-base.js divr). 기준은 설계 총정리 2-3 사. 말은 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, jo, eqn, box, T } = K;

  /* ── 화면 없는 함수(자동 검사 T277) ── */
  /* 학생이 넣은 글자 → 0 이상의 정수. 아니면 null */
  function parse(t) { const s = String(t == null ? '' : t).trim(); return /^\d+$/.test(s) ? +s : null; }
  /* k묶음을 만들어 보면: ok 딱 다 묶음 · under 더 묶을 수 있음 · over 구슬이 모자람 */
  function judge(n, d, k) { const q = Math.floor(n / d); return k === q ? 'ok' : k < q ? 'under' : 'over'; }
  /* 내 답 v가 말하는 묶음 수: 몫을 물었으면 v, 나머지를 물었으면 (n − v) ÷ d가 딱 떨어질 때 그 수. 알 수 없으면 null */
  function implied(m, v) {
    if (v == null || (m.ask !== 'q' && m.ask !== 'r')) return null;
    if (m.ask === 'q') return v;
    return v <= m.n && (m.n - v) % m.d === 0 ? (m.n - v) / m.d : null;
  }
  K.divr = { parse, judge, implied };

  /* ── 구슬판: 묶은 줄은 위에 한 줄씩, 안 묶은 구슬은 그 아래 더미(10개씩 한 줄)로. 한 묶음을 만들면 더미 앞 d개가 줄로 올라가요 ── */
  function Board(n, d) {
    const Q = Math.floor(n / d), big = n <= 30 && Q <= 7, pc = Math.min(big ? 32 : 26, 228 / d), gr = Math.min(big ? 12.5 : 10, pc / 2 - 2), X = 14, Y = 8, RH = big ? 33 : 27, PP = big ? 27 : 21, PR = big ? 11 : 8.5;   /* 구슬이 적으면 크게 */
    const S = { g: 0, hot: false, lab: 0, nums: false, short: false, dx: 0, tap: false };
    const pileY = G => Y + G * RH + (G ? 12 : 0), pos = (i, G) => { const j = i - G * d; return [X + 4 + (j % 10) * PP + PR, pileY(G) + Math.floor(j / 10) * PP + PR + 2]; };
    const gpos = i => [X + 6 + (i % d) * pc + pc / 2, Y + Math.floor(i / d) * RH + RH / 2];
    let tall = 0; for (let G = 0; G <= Q; G++) tall = Math.max(tall, pileY(G) + Math.ceil((n - G * d) / 10) * PP); tall = Math.max(tall, Y + (Q + 1) * RH) + 16;
    const done = () => Math.floor(S.g + 1e-9), rest = () => n - done() * d;
    const cap = (k, c, dash) => `<rect data-c="${dash ? 'x' : 'g'}" x="${X}" y="${Y + k * RH + 2}" width="${(d * pc + 12).toFixed(1)}" height="${RH - 4}" rx="${(RH - 4) / 2}" fill="none" stroke="${c}" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    function draw() {
      const G = done(), t = S.g - G, lx = X + d * pc + 22; let h = '';
      for (let k = 0; k < G; k++) {
        h += cap(k, C.ink);
        if (S.lab) h += T(lx, Y + k * RH + RH / 2 + 5, S.lab > 1 ? `${d} × ${k + 1} = ${d * (k + 1)}` : `${k + 1}묶음`, { a: 'start', z: 13, c: k === G - 1 ? C.ink : C.soft });
      }
      if (S.short) {
        h += cap(G, C.bad, 1);
        for (let c = n - G * d; c < d; c++) { const p = gpos(G * d + c); h += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${gr.toFixed(1)}" fill="${C.badSoft}" stroke="${C.bad}" stroke-width="1.5" stroke-dasharray="3 3"/>`; }
      }
      for (let i = 0; i < n; i++) {
        const tied = i < G * d, a = tied || S.short ? gpos(i) : pos(i, G), b = tied || S.short || !t ? a : i < (G + 1) * d ? gpos(i) : pos(i, G + 1);
        const x = a[0] + (b[0] - a[0]) * t + (tied ? 0 : S.dx), y = a[1] + (b[1] - a[1]) * t, rr = tied || S.short ? gr : PR + (i < (G + 1) * d ? (gr - PR) * t : 0);
        h += `<circle data-c="${tied ? 'b' : 'r'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${!tied && S.hot ? C.ask : C.given}" stroke="${C.ink}" stroke-width="1.5"/>`;
        if (S.nums && !tied) h += T(x, y + (big ? 5 : 4), i - G * d + 1, { z: big ? 14 : 11, b: 800, c: C.paper });
      }
      if (S.tap && !S.short && rest() > 0) h += `<g class="tap" data-k="pile" role="button" aria-label="안 묶은 구슬 ${rest()}개"><rect x="${X}" y="${pileY(G) - 6}" width="${10 * PP + 12}" height="${Math.max(44, Math.ceil(rest() / 10) * PP + 14)}" fill="transparent"/></g>`;
      fig(h, tall);
    }
    /* 한 묶음 더 만들기. 구슬이 모자라면 false */
    async function group(ms = 450) { if (rest() < d) return false; const G = done(); await tween(0, 1, ms, v => { S.g = G + v; draw(); }); S.g = G + 1; draw(); return true; }
    const quick = k => Math.max(90, Math.min(320, 1300 / Math.max(1, k)));
    async function all() { const ms = quick(Q); while (await group(ms)); await wait(200); }
    /* 못 묶는 구슬을 눌렀을 때: 흔들리기만 해요 */
    async function shake() { await tween(0, 1, 420, v => { S.dx = Math.sin(v * Math.PI * 4) * 5; draw(); }); S.dx = 0; draw(); }
    function reset() { Object.assign(S, { g: 0, hot: false, lab: 0, nums: false, short: false, dx: 0 }); draw(); }
    /* k묶음을 만들어 보기 → 'ok' | 'under'(남은 구슬이 주황) | 'over'(모자란 자리가 빨간 점선) */
    async function tryK(k) {
      reset(); const ms = quick(Math.min(k, Q)); for (let i = 0; i < Math.min(k, Q); i++) await group(ms);
      const j = judge(n, d, k); S.hot = true; if (j === 'over') S.short = true; draw(); await wait(250); return j;
    }
    /* 남은 구슬을 눌러 다 묶을 때까지 */
    async function more() { S.tap = true; draw(); hint('남은 구슬을 눌러 더 묶어요'); while (rest() >= d) { await tap(['pile']); await group(); } S.tap = false; draw(); hint(''); }
    return { S, Q, m: n % d, draw, rest, group, all, shake, reset, tryK, more };
  }

  const G = t => `<span class="given">${t}</span>`, B = t => `<span class="bad">${t}</span>`, A = t => `<span class="ans">${t}</span>`;
  /* 묶음 수 칸을 맞을 때까지: 넣은 수만큼 구슬로 묶어 봐요(덜 묶으면 주황이 남고, 넘치면 빨간 자리가 비어요) */
  async function quotient(bd, n, d, k) {
    at(k).classList.add('now');
    for (;;) {
      const v = await num(s => { at(k).textContent = s; }), j = await bd.tryK(v);
      if (j === 'ok') { bd.S.lab = 2; bd.draw(); at(k).classList.remove('now'); at(k).classList.add('ok'); return; }
      at(k).textContent = '';
      say(j === 'under' ? `${v}묶음이면 ${bd.rest()}개가 남아요.<br>${d}개씩 더 묶을 수 있어요.` : `${v}묶음은 구슬이 ${d * v}개 있어야 해요.<br>${n}개라서 모자라요.`);
    }
  }
  /* 묶음 수와 남은 수 두 칸(다 묶은 구슬판에서 세기) */
  async function both(bd) {
    say('묶음은 모두 몇 개인가요?');
    await fill('q', bd.Q, () => { bd.S.lab = 1; bd.draw(); say('묶음마다 번호를 적었어요.<br>마지막 번호를 봐요.'); });
    bd.S.hot = true; bd.draw(); say('묶고 남은 구슬은 몇 개인가요?');
    await fill('r', bd.m, () => { bd.S.nums = true; bd.draw(); say('주황 구슬에 번호를 적었어요.<br>마지막 번호를 봐요.'); });
  }

  /* ── ① 첫날 ── */
  async function first(goT) {
    /* 묶기: 다 묶고 남은 것 */
    bar(0); let bd = Board(14, 4); bd.S.tap = true; bd.draw();
    say('구슬 14개를 4개씩 묶어요.<br>구슬 더미를 눌러 묶어 봐요.'); mean(eqn(G('14 ÷ 4'), '=', box('q'), '…', box('r'))); hint('구슬 더미를 눌러요');
    while (bd.rest() >= 4) { await tap(['pile']); await bd.group(); }
    say('한 번 더 묶을 수 있을까요?<br>남은 구슬을 눌러 봐요.'); await tap(['pile']); bd.S.hot = true; await bd.shake(); bd.S.tap = false; bd.draw(); hint('');
    say('2개로는 4개 묶음이 안 돼요.<br>그럼 묶음은 모두 몇 개인가요?');
    await fill('q', 3, () => { bd.S.lab = 1; bd.draw(); say('묶음마다 번호를 적었어요.<br>마지막 번호를 봐요.'); });
    say('묶고 남은 구슬은 몇 개인가요?'); await fill('r', 2, () => { bd.S.nums = true; bd.draw(); say('주황 구슬에 번호를 적었어요.<br>마지막 번호를 봐요.'); });
    say('3묶음을 만들고 2개가 남았어요.<br>묶음 수가 몫, 남은 수가 나머지예요.'); note('몫 3 · 나머지 2'); await next();

    /* 덜 묶고 멈춘 답: 남은 구슬을 세고, 더 묶어 봐요 */
    bar(1); note(''); bd = Board(14, 4); bd.S.g = 2; bd.S.hot = true; bd.draw();
    say('이번엔 2묶음만 만들고 멈췄어요.<br>남은 구슬은 몇 개인가요?'); mean(eqn(G('14 ÷ 4'), '=', '2', '…', box('r')));
    await fill('r', 6, () => { bd.S.nums = true; bd.draw(); say('주황 구슬에 번호를 적었어요.<br>마지막 번호를 봐요.'); });
    bd.S.nums = false; say('6개가 남았어요.<br>더 묶을 수 있으면 구슬을 눌러요.'); await bd.more();
    mean(eqn(G('14 ÷ 4'), '=', '3', '…', A('2'))); say('한 묶음이 더 생겼어요.<br>2 … 6은 다 묶지 않은 답이에요.'); await next();
    mean(`<p class="big">4개씩 묶을 때<br>가장 많이 남으면 ${box('mx')}개</p>`); say('4개씩 묶을 때 구슬은<br>가장 많이 몇 개까지 남을까요?');
    await fill('mx', 3, m => say(m > 1 ? '4개보다 하나 적은 수를 넣어요.' : '4개가 남으면 한 묶음을 더 만들어요.<br>그보다 적어야 해요.'));
    say('맞아요. 나머지는 늘<br>나누는 수보다 작아요.'); note('나머지는 나누는 수보다 작아요'); await next();

    /* 하나씩 묶지 않고 묶음 수를 짐작해서 구슬로 대 보기 */
    bar(2); note(''); bd = Board(23, 5); bd.draw();
    say('구슬 23개를 5개씩 묶으면<br>몇 묶음까지 만들 수 있을까요?'); mean(eqn(G('23 ÷ 5'), '=', box('q'), '…', box('r')));
    await quotient(bd, 23, 5, 'q');
    say('5 × 4 = 20, 23을 넘지 않는<br>가장 큰 곱이에요. 남은 구슬은요?'); await fill('r', 3, () => say('23개에서 묶은 20개를 빼요.'));
    say('23에서 20을 빼면 3이에요.<br>몫은 4, 나머지는 3이에요.'); note('넘지 않는 가장 큰 곱을 찾아요'); await next('혼자 해 보기');

    /* 혼자 */
    bar(3); note(''); bd = Board(19, 3); bd.draw();
    say('이번엔 혼자 해 봐요.<br>19 ÷ 3의 몫은 얼마인가요?'); mean(eqn(G('19 ÷ 3'), '=', box('q'), '…', box('r')));
    await quotient(bd, 19, 3, 'q');
    say('3 × 6 = 18이에요.<br>나머지는 얼마인가요?'); await fill('r', 1, () => { bd.S.nums = true; bd.draw(); say('19개에서 묶은 18개를 빼요.'); });
    say('6묶음에 1개 남음, 맞았어요!<br>1은 3보다 작으니 다 묶은 거예요.'); await next();

    /* 남길 한 문장 */
    bar(4); bd = Board(14, 4); bd.S.g = 3; bd.S.hot = true; bd.draw(); say('오늘 남길 한 문장이에요.');
    mean('<p class="big">묶을 수 있는 만큼 다 묶고<br>남은 것이 나머지예요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v0) {
    const m = q.mk, { n, d } = m; if (m.ask === 'not' || m.ask === 'can') return sense(q, v0);
    const bd = Board(n, d), Q = bd.Q, r = bd.m, v = parse(v0); bar(0);
    if (m.ask === 'box') {   /* □ ÷ d = Q … r: 묶은 구슬과 남은 구슬을 다 세요 */
      bd.S.g = Q; bd.S.hot = true; bd.draw(); mean(eqn(G(`□ ÷ ${d}`), '=', Q, '…', r));
      if (v0 != null) { say(v === d * Q ? '남은 구슬을 빠뜨렸어요.<br>묶은 것과 남은 것을 다 세요.' : '답이 달라요.<br>구슬로 놓아 볼게요.'); await next('그림 보고 다시 풀기'); }
      mean(eqn(G(`${d} × ${Q}`), '=', box('a'))); say(`${d}개씩 ${Q}묶음이에요.<br>묶은 구슬은 몇 개인가요?`);
      await fill('a', d * Q, () => { bd.S.lab = 2; bd.draw(); say('묶음 옆에 곱을 적었어요.<br>마지막 줄을 봐요.'); });
      mean(eqn(G(`${d * Q} + ${r}`), '=', box('s'))); say(`남은 ${r}개도 더해요.<br>구슬은 모두 몇 개인가요?`);
      await fill('s', n, () => say(`${d * Q}에서 ${r}만큼 더 세요.`));
      say(`□는 ${n}${jo(n, '이에요', '예요')}.<br>묶은 것에 남은 것을 더해요.`);
    } else {
      const k = implied(m, v), mine = v0 == null ? box(m.ask) : B(v == null ? '?' : v), slot = a => a === m.ask ? mine : box(a);
      bd.draw(); mean(eqn(G(`${n} ÷ ${d}`), '=', slot('q'), '…', slot('r')));
      if (k != null && k !== Q) {   /* 내 답대로 묶어 보면 덜 묶었는지 · 구슬이 모자란지 보여요 */
        say('답이 달라요.<br>내 답대로 묶어 볼게요.'); await wait(900); const j = await bd.tryK(k);
        say(j === 'under' ? `${k}묶음이면 ${bd.rest()}개가 남아요.<br>${d}개씩 더 묶을 수 있어요.` : `${k}묶음은 구슬이 ${d * k}개 있어야 해요.<br>${n}개라서 모자라요.`);
        await next('그림 보고 다시 풀기');
        if (j === 'under') { say('남은 구슬을 눌러<br>묶을 수 있는 만큼 다 묶어요.'); await bd.more(); } else { bd.reset(); say(`${d}개씩 다시 묶어 볼게요.`); await bd.all(); }
      } else {
        say(v0 == null ? `${d}개씩 묶어 볼게요.` : m.ask === 'r' && v === Q ? '몫을 썼어요. 나머지는<br>묶고 남은 구슬이에요.' : m.ask === 'q' && v === r ? '나머지를 썼어요. 몫은<br>묶음이 몇 개인지예요.' : '답이 달라요.<br>구슬을 묶어 볼게요.');
        await wait(v0 == null ? 300 : 900); await bd.all();
      }
      mean(eqn(G(`${n} ÷ ${d}`), '=', box('q'), '…', box('r'))); await both(bd);
      bd.S.lab = 2; bd.S.nums = false; bd.draw();
      say(`${d} × ${Q} = ${d * Q}, 남은 것은 ${r}개.<br>${m.ask === 'q' ? `몫은 ${Q}${jo(Q, '이에요', '예요')}` : `나머지는 ${r}${jo(r, '이에요', '예요')}`}.`);
    }
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* 뜻 문제(나머지가 될 수 없는 · 있는 것)에서 틀렸을 때: 내가 고른 수만큼 남겨 보고, 그다음 정답만큼 남겨 봐요. 더 묶이면 나머지가 될 수 없어요 */
  async function sense(q, v0) {
    const d = q.mk.d, mine = parse(v0), right = parse(q.ans); bar(0);
    for (const [x, me] of [[mine, 1], [right, 0]]) {
      if (x == null) continue;
      const bd = Board(x, d); bd.S.hot = true; bd.S.tap = true; bd.draw(); note('');
      mean(`<p class="big">${d}개씩 묶을 때<br>${x}개가 남을 수 있을까요?</p>`);
      say(`${me ? '내가 고른 ' : '이번엔 '}${x}개가 남았다고 해 봐요.<br>더 묶을 수 있으면 구슬을 눌러요.`); hint('구슬 더미를 눌러요'); await tap(['pile']); hint('');
      if (x < d) { await bd.shake(); bd.S.tap = false; bd.draw(); say(`${x}개로는 ${d}개 묶음이 안 돼요.<br>${x}${jo(x, '은', '는')} 나머지가 될 수 있어요.`); }
      else { await bd.group(); bd.S.tap = false; bd.draw(); say(`한 묶음이 더 생겼어요.<br>${x}${jo(x, '은', '는')} 나머지가 될 수 없어요.`); }
      if (me) await next();
    }
    note('나머지는 나누는 수보다 작아요'); await next('다음 문제 →');
  }

  HG_SEE.add('divr', { nm: '나머지가 있는 나눗셈', beats: 5, fig: '구슬 그림', model: 'count', make: 1, run: first, solve });
})();
