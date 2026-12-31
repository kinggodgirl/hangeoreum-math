/* ───────── 🦉 분수와 소수 바꾸기 그림극 (T274, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강" · 기준은 설계 총정리 2-3 사) ─────────
   생각 하나: 소수는 10줄이나 100칸으로 센 수예요. 분수를 칠한 판을 10줄이나 100칸으로 바꿔 세면 소수가 돼요(분모를 10 · 100으로 = 덩이를 줄 · 칸으로 쪼개기).
   ① first: 첫날 한 번('생각하는 법' 자리). 10줄 판에서 줄 세기 → 100칸 → 4분의 3 짐작 → 10줄 · 100칸을 대 보고 세기 → 짐작한 답과 '3.4'를 판에 칠해 대 보기 → 혼자 하나
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 내 답을 판에 칠해 대 보고 두세 칸만 다시 넣어요
   3/4을 3.4로 쓰면 판 3개가 넘고, 0.3으로 쓰면 3줄뿐이라 규칙을 잊어도 칠한 넓이를 대 보면 이상한 걸 스스로 알아요.
   그림은 늘 같은 100칸 판(소수 갈래 = 모눈): 파랑 = 문제, 빨강 = 내 답. 말은 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, jo, F, eqn, box, R, T, L, SF } = K;

  /* ── 화면 없는 함수(자동 검사 T274) ── */
  const gcd = (a, b) => b ? gcd(b, a % b) : a, near = (a, b) => Math.abs(a - b) < 1e-9;
  /* 분모 d인 분수가 딱 맞는 판: 10줄(10) 또는 100칸(100) */
  const base = d => 10 % d === 0 ? 10 : 100;
  /* 판을 d덩이로 나눈 네모들 [가로 칸, 세로 칸, 너비, 높이] — 왼쪽 줄부터 위에서 아래로 */
  function rects(d) {
    const w = d === 2 || d === 4 ? 5 : d === 5 || d === 25 ? 2 : 1, h = 100 / d / w, out = [];
    for (let c = 0; c < 10; c += w) for (let r = 0; r < 10; r += h) out.push([c, r, w, h]);
    return out;
  }
  /* 학생이 넣은 글자 → {v 값, s 글자, n 위, d 아래(분수가 아니면 0)}. 수가 아니면 null */
  function parse(t) {
    const s = String(t == null ? '' : t).replace(/[^\d./]/g, ''), m = /^(\d*\.?\d+)(?:\/(\d+))?$/.exec(s);
    if (!m || (m[2] && !+m[2])) return null;
    return { v: +m[1] / (m[2] ? +m[2] : 1), s, n: m[2] ? m[1] : '', d: m[2] ? +m[2] : 0 };
  }
  /* 칠한 양을 말로: 판 3개 · 7줄과 5칸 · 3줄 · 5칸. over = 판을 넘는 나머지가 있어요 */
  function amt(v) {
    if (v >= 1 - 1e-9) { const w = Math.floor(v + 1e-9); return { t: `판 ${w}개`, over: v - w > 1e-9, big: true }; }
    const c = Math.round(v * 100), a = Math.floor(c / 10), b = c % 10;
    return { t: a && b ? `${a}줄과 ${b}칸` : a ? `${a}줄` : `${b}칸`, over: false, big: false };
  }
  /* 분수 → 소수에서 내 답이 알려진 실수와 같은지: 'join' 분자.분모(3/4 = 3.4) · 'numdot' 분자를 소수점 뒤에(3/4 = 0.3) · 'place' 자리를 잘못 옮김(21/100 = 2.1) */
  function slip(mk, m) {
    if (!m || m.d || near(m.v, mk.n / mk.d)) return '';
    const T = base(mk.d), N = mk.n * T / mk.d;
    if (near(m.v, +`${mk.n}.${mk.d}`)) return 'join';
    if (mk.d !== 10 && mk.d !== 100 && near(m.v, mk.n / 10 ** String(mk.n).length)) return 'numdot';
    return (T === 100 ? [N / 10, N / 1000] : [N / 100]).some(x => near(m.v, x)) ? 'place' : '';
  }
  /* 칠한 칸의 자리 [가로, 세로]들: p = 0 덩이 모양 그대로 … 1 왼쪽 줄부터 차곡차곡 */
  function cells(d, n, p) {
    const A = [], N = Math.round(n * 100 / d), key = c => c[0] * 10 + c[1];
    rects(d).slice(0, n).forEach(([c, r, w, h]) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) A.push([c + i, r + j]); });
    const inB = c => key(c) < N, inA = new Set(A.map(key)), from = A.filter(c => !inB(c)).sort((x, y) => key(x) - key(y)), to = [];
    for (let k = 0; k < N; k++) if (!inA.has(k)) to.push([Math.floor(k / 10), k % 10]);
    return [...A.filter(inB), ...from.map((f, i) => [f[0] + (to[i][0] - f[0]) * p, f[1] + (to[i][1] - f[1]) * p])];
  }
  K.fdconv = { parse, base, rects, cells, amt, slip };

  const dec = (v, T) => (+v).toFixed(T === 100 ? 2 : 1), iy = s => jo(s, '이에요', '예요');
  const mineT = m => m.d ? F(m.n, m.d) : m.s, mineJ = (m, a, b) => mineT(m) + jo(m.d ? m.n : m.s, a, b);

  /* ── 판: 왼쪽 = 문제(파랑), 오른쪽 = 내 답(빨강). 한 판만 있을 때는 가운데 크게 ── */
  function Stage(n, d, o = /** @type {any} */({})) {
    const S = { n, d, pack: o.pack || 0, g10: 0, g100: 0, chunks: !o.pack, two: 0, mine: /** @type {any} */(null), mineP: 1, fine: false, cmp: false, cols: 0, ones: false, chN: 0, hl: false, tray: false, on: 0, room: 0, cap: o.cap || '' };
    /* data-c: 가상 학생 검사(tests/tools/vs-fdconv.mjs)가 화면에서 칠한 칸(p 문제 · m 내 답)과 덩이(ch)를 세는 표시 */
    function board(x, y, u, P, color, q, who = 'p') {
      let h = R(x, y, 10 * u, 10 * u, C.paper, { s: 'none', rx: 0 });
      P.forEach(([c, r]) => { h += `<rect x="${(x + c * u).toFixed(2)}" y="${(y + r * u).toFixed(2)}" width="${u.toFixed(2)}" height="${u.toFixed(2)}" fill="${color}" stroke="${color}" stroke-width=".6" data-c="${who}"/>`; });
      for (let i = 1; i < 10; i++) {
        if (q.g10 > 0) h += L(x + i * u, y, x + i * u, y + 10 * u * q.g10, { sw: 1 });
        if (q.g100 > 0) h += L(x, y + i * u, x + 10 * u * q.g100, y + i * u, { sw: 1 });
      }
      const RC = q.chunks ? rects(q.d) : [];
      if (q.chunks && q.d < 100) RC.forEach(([c, r, w, hh]) => { h += R(x + c * u, y + r * u, w * u, hh * u, 'none', { sw: 2.5, rx: 0 }).replace('<rect', '<rect data-c="ch"'); });
      if (q.hl && RC[0]) { const [c, r, w, hh] = RC[0]; h += R(x + c * u, y + r * u, w * u, hh * u, 'none', { s: C.ink, sw: 7, rx: 0 }) + R(x + c * u, y + r * u, w * u, hh * u, 'none', { s: C.hi, sw: 4, rx: 0 }); }
      if (q.chN) RC.forEach(([c, r, w, hh], i) => { h += T(x + (c + w / 2) * u, y + (r + hh / 2) * u + 5, i + 1, { z: Math.min(15, w * u * .62, hh * u * .62), b: 800, c: i < q.n ? C.paper : C.ink }); });
      for (let i = 0; i < q.cols; i++) h += T(x + (i + .5) * u, y - 6, i + 1, { z: 13, b: 800 });
      if (q.ones) { const N = Math.round(q.n * 100 / q.d), a = Math.floor(N / 10); for (let j = 0; j < N % 10; j++) h += T(x + (a + .5) * u, y + (j + .76) * u, j + 1, { z: u * .6, b: 800, c: C.paper }); }
      return h + R(x, y, 10 * u, 10 * u, 'none', { sw: 3, rx: 0 });
    }
    function draw() {
      const t = S.two, u = 20 - 5 * t, X = 70 - 58 * t, Y = 22 + 6 * t, g = (k, h) => S.cmp ? `<g class="tap" data-k="${k}" role="button" aria-label="${k === 'part' ? '문제' : '내 답'} 판">${h}</g>` : h;
      let h = g('part', board(X, Y, u, cells(S.d, S.n, S.pack), C.given, S)), tall = 232;
      if (S.mine) {
        const m = S.mine, c = S.fine ? C.soft : C.bad, k = Math.round(Math.min(1, m.v) * 100 * S.mineP), P = []; for (let i = 0; i < k; i++) P.push([Math.floor(i / 10), i % 10]);
        let b = ''; if (m.v > 1 + 1e-9 && S.mineP >= 1) b += R(186, 20, 150, 150, C.badSoft, { s: C.bad, sw: 2, rx: 0 }) + R(182, 24, 150, 150, C.badSoft, { s: C.bad, sw: 2, rx: 0 });
        h += g('mine', b + board(178, 28, 15, P, c, { g10: 1, g100: 1, d: 100, n: k }, 'm') + (m.v > 1 + 1e-9 ? '<g data-c="over"></g>' : ''));
        h += (S.cap.n ? SF(87, 204, S.cap.n, S.cap.d, 15, C.given) : T(87, 210, S.cap, { z: 17, b: 800, c: C.given })) + (m.d ? SF(253, 204, m.n, m.d, 15, c) : T(253, 210, m.s, { z: 17, b: 800, c }));
      }
      if (S.tray) [[10, '10줄', 44], [100, '100칸', 180]].forEach(([k, t2, x]) => {
        const on = S.on === k; h += `<g class="tap" data-k="t${k}" role="button" aria-label="${t2}로 나눠 보기">${R(x, 240, 116, 46, on ? C.hi : C.fill, { s: on ? C.ink : C.strong, sw: 2, rx: 12 })}${T(+x + 58, 269, t2, { z: 17, b: 800 })}</g>`;
      });
      fig(h, tall + 62 * S.room);
    }
    const tw = (k, to, ms) => tween(S[k], to, ms, v => { S[k] = v; draw(); });
    /* 10줄(10)이나 100칸(100) 선을 이어서 긋기 */
    async function grid(N) {
      S.on = N; if (N === 10 && S.g100 > 0) { S.g100 = 0; draw(); }
      if (S.g10 < 1) await tw('g10', 1, 450); if (N === 100 && S.g100 < 1) await tw('g100', 1, 450); draw();
    }
    /* 내 답 m을 오른쪽 판에 칠하기. o.fine = 될 수 있는 답(빨강이 아니에요) */
    async function mine(m, o2 = /** @type {any} */({})) {
      S.mine = null; if (S.two < 1) await tw('two', 1, 400);
      Object.assign(S, { mine: m, fine: !!o2.fine, mineP: 0 }); await tw('mineP', 1, 700);
    }
    async function clear() { Object.assign(S, { mine: null, cmp: false }); if (S.two > 0) await tw('two', 0, 400); draw(); }
    return { S, draw, grid, mine, clear, tw };
  }

  /* 대 본 판 둘 가운데 더 많이 칠한 쪽 누르기 */
  async function more(st, want) {
    st.S.cmp = true; st.draw(); hint('더 많이 칠한 판을 눌러요');
    while (await tap(['part', 'mine']) !== want) say('칠한 곳을 견줘 봐요.<br>어느 판이 더 많이 칠해졌나요?');
    st.S.cmp = false; st.draw(); hint('');
  }
  /* 10줄과 100칸 가운데 딱 맞는 쪽을 수로 넣기. 100도 맞지만 10줄이면 되는 분수는 10을 찾게 해요 */
  async function pickT(st, T2, k) {
    at(k).classList.add('now');
    for (let miss = 0; ;) {
      const v = await num(s => { at(k).textContent = s; }, 3); at(k).textContent = '';
      if (v !== 10 && v !== 100) { say('소수는 10줄이나 100칸으로 세요.<br>10이나 100을 넣어 볼까요?'); continue; }
      await st.grid(v); if (v === T2) break;
      if (v === 100) say('100칸도 딱 맞아요!<br>더 크게, 10줄로도 될까요?');
      else say(++miss > 1 ? '10줄로는 안 맞았어요.<br>100을 넣어 봐요.' : '10줄로는 끝이 줄 가운데서 끊겨요.<br>더 잘게 나눠 볼까요?');
    }
    at(k).textContent = T2; at(k).classList.remove('now'); at(k).classList.add('ok');
  }
  /* 꽉 찬 줄 수(a)와 낱칸 수(b)를 넣어 소수 만들기 */
  async function digits(st, N, T2, lead = '줄로 세어요.') {
    const a = T2 === 100 ? Math.floor(N / 10) : N, b = N % 10;
    say(`${lead}<br>${T2 === 100 ? '꽉 찬 줄은 몇 줄인가요?' : '색칠한 건 몇 줄인가요?'}`);
    await fill('a', a, () => { st.S.cols = a; st.draw(); say(a ? '줄마다 번호를 붙였어요.<br>마지막 번호를 봐요.' : '꽉 찬 줄이 하나도 없어요.<br>그럴 땐 0을 넣어요.'); });
    st.S.cols = a; st.draw();
    if (T2 === 100) { say('남은 낱칸은 몇 칸인가요?'); await fill('b', b, () => { st.S.ones = true; st.draw(); say('낱칸에 번호를 붙였어요.<br>마지막 번호를 봐요.'); }); st.S.ones = true; st.draw(); }
    return [a, b];
  }
  const boxes = T2 => `0.${box('a')}${T2 === 100 ? box('b') : ''}`;

  /* ── ① 첫날 ── */
  async function first(goT) {
    /* 아는 것에서: 10줄 가운데 3줄 = 0.3, 100칸 가운데 34칸 = 0.34 */
    bar(0); let st = Stage(3, 10); st.S.g10 = 1; st.draw();
    say('판 하나가 1이에요. 10줄로 나눴어요.<br>색칠한 건 몇 줄인가요?'); mean(eqn(F(box('a'), 10, 'given')));
    await fill('a', 3, () => { st.S.cols = 3; st.draw(); say('줄마다 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    mean(eqn(F(3, 10, 'given'), '=', '<span class="ans">0.3</span>')); say('10줄 가운데 3줄이에요.<br>소수로는 0.3이라고 써요.'); note('한 줄 = 0.1'); await next();
    note(''); st.S.cols = 0; await st.grid(100); st.S.d = 100; st.S.n = 34; st.S.pack = 1; st.S.chunks = false; st.draw();
    say('한 줄을 10칸씩 나누고 4칸을 더 칠했어요.<br>색칠한 건 모두 몇 칸인가요?'); mean(eqn(F(box('a'), 100, 'given')));
    await fill('a', 34, () => { st.S.cols = 3; st.S.ones = true; st.draw(); say('한 줄은 10칸이에요.<br>3줄이면 30칸, 거기에 4칸 더예요.'); });
    mean(eqn(F(34, 100, 'given'), '=', '<span class="ans">0.34</span>')); say('100칸 가운데 34칸이에요.<br>3줄과 4칸이라서 0.34예요.'); note('한 칸 = 0.01'); await next();

    /* 짐작: 틀려도 괜찮고, 뒤에서 이 답을 판에 칠해 대 봐요 */
    bar(1); note(''); st = Stage(3, 4, { cap: { n: 3, d: 4 } }); st.draw();
    say(`이번엔 4덩이로 나눠 3덩이를 칠했어요.<br>${F(3, 4)}은 소수로 얼마일지 짐작해 봐요.`); mean(eqn(F(3, 4, 'given'), '=', `${box('gi')}.${box('gf')}`));
    const put = async (k) => { at(k).classList.add('now'); let s0 = ''; const v = await num(s => { s0 = s; at(k).textContent = s; }, 2, { skip: '모르겠어요' }); at(k).classList.remove('now'); return v === null ? null : s0; };
    const gi = await put('gi'), gf = gi === null ? null : await put('gf'), g = gf === null ? null : parse(`${+gi}.${gf}`);

    /* 10줄 · 100칸을 대 보고 세기 */
    bar(2); say('소수는 10줄이나 100칸으로 세요.<br>어느 쪽이 딱 맞는지 대 봐요.'); mean(eqn(F(3, 4, 'given'), '=', '?'));
    st.S.tray = true; await st.tw('room', 1, 300); hint('10줄이나 100칸을 눌러요');
    for (;;) { const k = +(await tap(['t10', 't100'])).slice(1); await st.grid(k); if (k === 100) break; say('10줄로는 끝이 줄 가운데서 끊겨요.<br>100칸을 대 볼까요?'); }
    hint(''); st.S.tray = false; st.tw('room', 0, 300); st.S.hl = true; st.draw();
    say('딱 맞아요! 노란 테두리가 한 덩이예요.<br>한 덩이는 몇 칸인가요?'); mean(eqn('한 덩이', '=', box('m'), '칸'));
    await fill('m', 25, m => say(m > 1 ? '5칸씩 다섯 줄이에요.<br>5, 10, 15, 20, 다음은?' : '가로로 5칸, 세로로 5칸이에요.<br>모두 몇 칸일까요?'));
    st.S.hl = false; st.draw(); say('세 덩이를 왼쪽 줄부터<br>차곡차곡 모아 볼게요.'); mean(eqn(F(3, 4, 'given'), '=', boxes(100))); await wait(700);
    st.S.chunks = false; await st.tw('pack', 1, 900);
    await digits(st, 75, 100);
    mean(eqn(F(3, 4, 'given'), '=', F(75, 100, 'given'), '=', '<span class="ans">0.75</span>')); say(`7줄과 5칸, 100칸 가운데 75칸이에요.<br>그래서 ${F(3, 4)}은 0.75예요.`);
    note('100칸으로 바꾸기 = 분모를 100으로'); await next();

    /* 대 보기: 내가 짐작한 답 → 분자와 분모를 이어 쓴 3.4 */
    bar(3); note(''); Object.assign(st.S, { cols: 0, ones: false }); st.draw();
    const hit = !!g && near(g.v, 0.75), same = !!g && near(g.v, 3.4);
    if (hit) { say('짐작이 딱 맞았어요!<br>이런 답은 어떨지도 볼까요?'); await next(); }
    else if (g && !same && g.v > 0) {
      const A = amt(g.v); await st.mine(g);
      say(`짐작한 ${g.s}${jo(g.s, '은', '는')} ${A.t}${A.over ? '가 넘어요' : iy(A.big ? '2' : '1')}.<br>어느 쪽을 더 많이 칠했나요?`); await more(st, g.v > 0.75 ? 'mine' : 'part');
      say(g.v > 1 ? `맞아요, ${g.s}${jo(g.s, '은', '는')} 판 하나가 넘어요.<br>${F(3, 4)}은 판 하나도 안 돼요.` : `맞아요, 짐작이 조금 ${g.v < 0.75 ? '적었어요' : '많았어요'}.<br>진짜는 7줄과 5칸, 0.75예요.`);
      await next();
    }
    await st.mine(parse('3.4')); say(`${same ? '짐작한' : '3과 4를 이어 쓴'} 3.4를 칠했어요.<br>어느 쪽을 더 많이 칠했나요?`); await more(st, 'mine');
    say(`맞아요, 3.4는 판 3개도 넘어요.<br>${F(3, 4)}은 판 하나도 안 돼요.`); note('1보다 작은 분수는 0.□'); await next('혼자 해 보기');

    /* 혼자: 10줄인지 100칸인지 스스로 정하고 세어서 답까지 */
    bar(4); note(''); st = Stage(2, 5); st.draw(); say('혼자 해 봐요. 10줄과 100칸 가운데<br>무엇으로 나누면 딱 맞을까요?'); mean(eqn(F(2, 5, 'given'), '=', F('?', box('pn'))));
    await pickT(st, 10, 'pn'); mean(eqn(F(2, 5, 'given'), '=', boxes(10)));
    await digits(st, 4, 10);
    mean(eqn(F(2, 5, 'given'), '=', F(4, 10, 'given'), '=', '<span class="ans">0.4</span>')); say('0.4, 맞았어요!<br>판 절반(0.5)보다 조금 적으니 말이 돼요.'); await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig(mini(30, 20, 12, cells(4, 3, 0), 4) + T(170, 88, '→', { z: 24 }) + mini(190, 20, 12, cells(4, 3, 1), 0), 160);
    mean('<p class="big">분수를 10줄이나 100칸으로<br>바꿔 세면 소수예요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }
  /* 마지막 장의 작은 판: d > 0이면 덩이 선, 0이면 100칸 선 */
  function mini(x, y, u, P, d) {
    let h = R(x, y, 10 * u, 10 * u, C.paper, { s: 'none', rx: 0 });
    P.forEach(([c, r]) => { h += `<rect x="${x + c * u}" y="${y + r * u}" width="${u}" height="${u}" fill="${C.given}" stroke="${C.given}" stroke-width=".6"/>`; });
    if (d) rects(d).forEach(([c, r, w, hh]) => { h += R(x + c * u, y + r * u, w * u, hh * u, 'none', { sw: 2, rx: 0 }); });
    else for (let i = 1; i < 10; i++) h += L(x + i * u, y, x + i * u, y + 10 * u, { sw: 1 }) + L(x, y + i * u, x + 10 * u, y + i * u, { sw: 1 });
    return h + R(x, y, 10 * u, 10 * u, 'none', { sw: 3, rx: 0 });
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    const mk = q.mk; if (mk.sense) return sense(q, v); if (mk.to === 'frac') return back(q, v);
    const { n, d } = mk, T2 = base(d), N = n * T2 / d, ready = d === 10 || d === 100, st = Stage(n, d, { cap: { n, d }, pack: ready ? 1 : 0 }), fr = F(n, d, 'given');
    if (ready) { st.S.g10 = 1; st.S.g100 = d === 100 ? 1 : 0; } bar(0); st.draw();
    let sl = '';
    if (v != null) {
      const m = parse(v); sl = slip(mk, m); mean(eqn(fr, '=', `<span class="bad">${m ? mineT(m) : '?'}</span>`));
      if (!m || !(m.v > 0)) say('이 답은 판에 칠할 수 없어요.<br>줄과 칸으로 세어 볼까요?');
      else {
        say('답이 달라요.<br>내 답을 판에 칠해 볼게요.'); await wait(900); await st.mine(m); await wait(250); const A = amt(m.v);
        say(Math.abs(m.v - n / d) < 0.012 ? '거의 같지만 딱 맞지는 않아요.<br>줄과 칸으로 세어 볼까요?'
          : A.big ? `내 답 ${mineJ(m, '은', '는')} ${A.t}${A.over ? '가 넘어요' : '예요'}.<br>${F(n, d)}${jo(n, '은', '는')} 판 하나도 안 돼요.`
            : `내 답 ${mineJ(m, '은', '는')} ${A.t}이에요.<br>색칠한 것보다 ${m.v < n / d ? '적어요' : '많아요'}.`);
      }
      await next('그림 보고 다시 풀기'); await st.clear();
    }
    if (!ready) {
      say('10줄과 100칸 가운데<br>무엇으로 나누면 딱 맞을까요?'); mean(eqn(fr, '=', F('?', box('pn')))); await pickT(st, T2, 'pn');
      if (sl === 'numdot' || sl === 'join') {   /* 분자 · 분모를 그대로 쓴 학생: 한 덩이가 몇 줄 · 몇 칸인지 먼저 물어요(덩이 수가 줄 수는 아니에요) */
        const u = T2 === 10 ? '줄' : '칸'; st.S.hl = true; st.draw(); mean(eqn('한 덩이', '=', box('m'), u));
        say(`${n}덩이가 ${n}${u}은 아니에요.<br>노란 테두리 한 덩이는 몇 ${u}인가요?`);
        await fill('m', T2 / d, () => say(`노란 테두리 안의 ${u}을 세어 봐요.`)); st.S.hl = false; st.draw();
      }
      st.S.chunks = false; await st.tw('pack', 1, 700);
    }
    mean(eqn(fr, '=', boxes(T2)));
    const [a, b] = await digits(st, N, T2, ready ? `벌써 ${d === 10 ? '10줄' : '100칸'}으로 나뉘어 있어요.` : undefined), x = dec(N / T2, T2);
    mean(eqn(fr, '=', `<span class="ans">${x}</span>`));
    say(T2 === 10 ? `10줄 가운데 ${a}줄이라서<br>답은 ${x}${iy(x)}.` : a ? `${a}줄과 ${b}칸이라서<br>답은 ${x}${iy(x)}.` : `꽉 찬 줄이 없고 ${b}칸이라서<br>답은 ${x}${iy(x)}.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* 소수 → 기약분수 고르기에서 틀렸을 때: 고른 분수를 판에 칠해 대 보고, 몇 칸인지 → 묶으면 몇 덩이인지 */
  async function back(q, v) {
    const { n: N, d: T2 } = q.mk, g = gcd(N, T2), p = N / g, qd = T2 / g, x = dec(N / T2, T2), u = T2 === 10 ? '줄' : '칸', m = parse(v), X = `<span class="given">${x}</span>`;
    const st = Stage(N, T2, { pack: 1, cap: x }); st.S.g10 = 1; st.S.g100 = T2 === 100 ? 1 : 0; bar(0); st.draw();
    const same = !!m && near(m.v, N / T2);
    mean(eqn(X, '=', m ? F(m.n || m.s, m.d || 1, same ? '' : 'bad') : '?'));
    if (m && m.v > 0) {
      say(same ? '내가 고른 분수를 판에 칠해 볼게요.' : '답이 달라요.<br>내가 고른 분수를 판에 칠해 볼게요.'); await wait(900); await st.mine(m, { fine: same }); await wait(250); const A = amt(m.v);
      say(same ? '크기는 같아요!<br>그런데 더 큰 덩이로 묶을 수 있어요.' : A.big ? `내가 고른 ${mineJ(m, '은', '는')} ${A.t}${A.over ? '가 넘어요' : '예요'}.<br>${x}${jo(x, '은', '는')} 판 하나도 안 돼요.` : `내가 고른 ${mineJ(m, '은', '는')} ${Math.abs(m.v * 100 - Math.round(m.v * 100)) > 1e-6 ? `${Math.ceil(m.v * 100)}칸도 안 돼요` : A.t + '이에요'}.<br>${x}${jo(x, '은', '는')} ${amt(N / T2).t}이에요.`);
      await next('그림 보고 다시 풀기'); await st.clear();
    }
    if (!same) {
      mean(eqn(X, '=', F(box('a'), T2, 'given'))); say(`${x}${jo(x, '은', '는')} ${T2 === 10 ? '10줄' : '100칸'} 가운데<br>몇 ${u}인가요?`);
      await fill('a', N, () => { if (T2 === 10) st.S.cols = N; else { st.S.cols = Math.floor(N / 10); st.S.ones = true; } st.draw(); say(T2 === 10 ? '줄마다 번호를 붙였어요.<br>마지막 번호를 봐요.' : `한 줄은 10칸이에요.<br>${amt(N / 100).t}은 모두 몇 칸일까요?`); });
    }
    Object.assign(st.S, { cols: 0, ones: false, d: qd, n: p, chunks: true }); st.S.pack = 1; st.draw(); await st.tw('pack', 0, 700);
    mean(eqn(X, '=', F(N, T2, 'given'), '=', F(box('p'), box('q'), 'ans')));
    say(`${g}${u}씩 한 덩이로 묶었어요.<br>판은 모두 몇 덩이인가요?`); await fill('q', qd, () => { st.S.chN = 1; st.draw(); say('덩이마다 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    say('색칠한 건 몇 덩이인가요?'); await fill('p', p, () => { st.S.chN = 1; st.draw(); say('색칠한 덩이의 번호를 봐요.<br>마지막 번호가 답이에요.'); });
    say(`${qd}덩이 가운데 ${p}덩이라서<br>${x}${jo(x, '은', '는')} ${F(p, qd)}${iy(p)}.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* '답이 될 수 없는 것은?'에서 틀렸을 때: 고른 답은 왜 될 수 있는지, 그다음 될 수 없는 답을 칠해 대 보기 */
  async function sense(q, v) {
    const { n, d } = q.mk, half = q.kind === 'noth', st = Stage(n, d, { cap: { n, d } }), m = parse(v), no = parse(q.ans), fr = F(n, d);
    bar(0); st.draw(); mean(eqn(F(n, d, 'given'), '=', '?')); say(`내가 고른 ${mineJ(m, '을', '를')}<br>판에 칠해 볼게요.`); await wait(900); await st.mine(m, { fine: true });
    say(half ? `${mineJ(m, '은', '는')} 절반보다 많아요.<br>${fr}도 절반보다 많으니 답이 될 수 있어요.` : `${mineJ(m, '은', '는')} 판 하나가 안 돼요.<br>${fr}도 그러니 답이 될 수 있어요.`); await next();
    await st.mine(no); say(`이번엔 ${mineJ(no, '을', '를')} 칠했어요.<br>어느 쪽을 더 많이 칠했나요?`); await more(st, half ? 'part' : 'mine');
    say(half ? `맞아요, ${mineJ(no, '은', '는')} 절반도 안 돼요.<br>${fr}${jo(n, '은', '는')} 절반보다 많아요.` : `맞아요, ${mineJ(no, '은', '는')} 판 하나가 넘어요.<br>${fr}${jo(n, '은', '는')} 판 하나도 안 돼요.`);
    note(half ? '절반보다 많으면 0.5보다 커요' : '1보다 작은 분수는 0.□'); await next('다음 문제 →');
  }

  HG_SEE.add('fdconv', { nm: '분수와 소수 바꾸기', beats: 5, fig: '100칸 판 그림', model: 'grid', make: 1, run: first, solve });
})();
