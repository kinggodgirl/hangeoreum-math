/* ───────── 🦉 분수 나누기 그림극 (T279, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강해야겠네") ─────────
   생각 하나: 나누기는 몇 번 들어가는지 세는 거예요. 이미 아는 장보기(6천 원으로 2천 원짜리를 몇 개 살까)에서 시작해요
   (선생님이 보신 시안 '오래 남는 연산 그림극' 2판의 장보기와 같은 그림: 가진 돈 막대를 물건 값만큼 잘라 세기).
   ① first: 첫날 한 번('생각하는 법' 자리). 2천 원짜리 → 천 원짜리 → 500원짜리(짐작하고 천 원을 눌러 바꿔 세기) → ÷ ½ = × 2 → 혼자 둘
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로
      내 답만큼 뒤 수를 이은 막대를 앞 수 밑에 대 보고(길이가 같아야 해요), 조각을 세어 답을 다시 만들어요
      · count 딱 떨어지는 문제: 뒤 수 조각을 대 보고 몇 번 들어가는지 · same 그 밖: 둘 다 같은 조각으로 바꿔 조각 수끼리 나누기 · share 자연수로 나누기: 조각을 더 잘라 한 묶음 세기
   문제에는 fr:{P:[[분자,분모],[분자,분모]], op:'÷'}가 있어야 해요(자연수는 분모 1, js/05-calc-mid.js fracdiv). 그림은 분수 칸의 약속대로 막대예요.
   기준은 설계 총정리 2-3 사. 말과 장보기 비유는 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, set, fig, hint, next, num, fill, tap, jo, F, eqn, box, R, T, L, SF } = K;

  /* ── 화면 없는 함수(자동 검사 T279) ── */
  const gcd = (a, b) => b ? gcd(b, a % b) : a, val = p => p[0] / p[1], low = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  /* 답(약분한 [분자, 분모]) */
  const answer = fr => { const [[a, b], [c, d]] = fr.P; return low(a * d, b * c); };
  /* 둘 다 딱 맞는 가장 큰 조각 1/n으로 바꾸면: 앞 수는 m조각, 뒤 수는 k조각 */
  const pieces = fr => { const [[a, b], [c, d]] = fr.P, n = b / gcd(b, d) * d; return { n, m: a * n / b, k: c * n / d }; };
  /* 그림으로 푸는 길: count 몇 번 들어가는지 세기 · share 자연수로 나누기 · same 같은 조각으로 바꿔 조각 수끼리 */
  const mode = fr => answer(fr)[1] === 1 ? 'count' : fr.P[1][1] === 1 ? 'share' : 'same';
  /* 학생이 넣은 글자 → {v 값, n 위, d 아래(분수가 아니면 0), s 글자}. 수가 아니면 null */
  function parse(t) {
    const s = String(t == null ? '' : t).replace(/[−–]/g, '-').replace(/[^\d./-]/g, ''), m = /^(-?)(\d*\.?\d+)(?:\/(\d+))?$/.exec(s);
    if (!m) return null;
    const v = (m[1] ? -1 : 1) * +m[2] / (m[3] ? +m[3] : 1);
    return { v, n: m[3] ? m[1].replace('-', '−') + m[2] : '', d: m[3] || 0, s: s.replace('-', '−') };
  }
  /* 내 답만큼 뒤 수를 이으면 앞 수와 길이가 같아야 해요: none 그릴 수 없음 · near 거의 같음 · less 짧음 · more 김 */
  function judge(fr, m) {
    if (!m || !isFinite(m.v) || m.v <= 0) return 'none';
    const a = val(fr.P[0]), len = m.v * val(fr.P[1]);
    return Math.abs(len - a) < 0.02 * Math.max(1, a) ? 'near' : len < a ? 'less' : 'more';
  }
  /* 내 답이 알려진 실수와 같은지: 'noflip' 뒤집지 않고 그대로 곱함 · 'front' 앞 수를 뒤집음(답이 거꾸로). 정답과 그 밖은 '' */
  function slip(fr, m) {
    const a = val(fr.P[0]), p = val(fr.P[1]), same = x => !!m && Math.abs(m.v - x) < 1e-9;
    if (!m || same(a / p)) return '';
    return same(a * p) ? 'noflip' : same(p / a) ? 'front' : '';
  }
  K.fdiv = { parse, answer, pieces, mode, judge, slip };

  /* 수 이름(자연수는 그대로) + 조사(분수는 분자를 마지막에 읽어요) */
  const X = (p, c) => p[1] === 1 ? (c ? `<span class="${c}">${p[0]}</span>` : String(p[0])) : F(p[0], p[1], c);
  const N = (p, a, b) => X(p) + jo(p[0], a, b), mineX = m => m.d ? F(m.n, m.d) : m.s, mineN = (m, a, b) => mineX(m) + jo(m.d ? m.n : m.s, a, b);
  const eq = (fr, ...x) => mean(eqn(X(fr.P[0], 'given'), '÷', X(fr.P[1], 'given'), '=', ...x));

  /* ── 막대: 위 = 앞 수(나눠지는 수), 아래 = 내 답만큼 이은 막대나 뒤 수. o.won = 장보기(한 칸이 천 원), o.rows = 줄 수 ── */
  function Bar(fr, o = /** @type {any} */({})) {
    const [A, P] = fr.P, a = val(A), p = val(P), Xo = 16, W = 308, H = 58, Y1 = o.won ? 34 : 36, Y2 = Y1 + H + 16, rows = o.rows || 1;
    const S = { full: Math.max(1, Math.ceil(a - 1e-9)), lay: 0, cnt: 0, nums: false, fine: 0, all: false, share: 0, hl: -1, row2: false, mine: /** @type {any} */(null), mineP: 1, lab: '', ok: false, cmp: false, trade: /** @type {any} */(null), per: 0 };
    /* data-c: 화면에서 셀 수 있는 것의 꼬리표(h 노란 조각 · o 주황 조각 · p 대 본 조각 · u 1 전체를 자른 조각 · w 천 원). 가상 학생 검사가 세어요 */
    const tag = (k, h) => `<g data-c="${k}">${h}</g>`, z = u => u < 20 ? 10 : u < 30 ? 13 : 17, lab = (p0, x, y, c, zz = 19) => p0[1] === 1 ? T(x, y + zz * .36, p0[0], { z: zz + 2, b: 800, c }) : SF(x, y + 1, p0[0], p0[1], zz, c);
    function top(w) {
      const mid = Y1 + H / 2; let h = '';
      if (S.trade) {   /* 장보기: 천 원을 하나씩 눌러 물건 per개로 바꿔요 */
        let no = 0; const order = S.trade.map((t, i) => [t.k, i]).filter(x => x[0]).sort((x, y) => x[0] - y[0]).map(x => x[1]), first = {}; order.forEach(i => { first[i] = no; no += S.per; });
        S.trade.forEach((t, i) => {
          const x = Xo + w * i, u = w / S.per; let g = R(x, Y1, w, H, t.p ? C.ask : C.given, { sw: 2 });
          for (let j = 1; j < S.per && t.p; j++) g += L(x + u * j, Y1, x + u * j, Y1 + H * t.p, { s: C.paper, sw: 2 });
          if (t.p >= 1) for (let j = 0; j < S.per; j++) g += tag('o', T(x + u * (j + .5), mid + 6, first[i] + j + 1, { z: z(u), b: 800, c: C.paper }));
          h += t.k ? tag('w', g) : `<g class="tap" data-k="w${i}" data-c="w" role="button" aria-label="천 원 바꾸기">${g}</g>`;
        });
        return h;
      }
      if (S.fine) {   /* 같은 조각 1/fine로 자른 앞 수. all = 1 전체도 잘라 보여요 */
        const u = w / S.fine, m = Math.round(a * S.fine), tot = S.all ? S.fine * S.full : m;
        for (let i = 0; i < tot; i++) {
          const mineI = i < m, f = i < S.share ? C.ask : !mineI ? C.paper : S.hl === 0 ? C.hi : C.tint, dark = i < S.share;
          h += tag(dark ? 'o' : S.all ? (i < S.fine ? 'u' : '') : mineI && S.hl === 0 ? 'h' : '', R(Xo + u * i, Y1, u, H, f, { sw: mineI ? 2 : 1.5, s: mineI ? C.ink : C.strong }));
          if (S.nums && (S.all || S.hl === 0 || dark)) h += T(Xo + u * (i + .5), mid + 5, i + 1, { z: z(u), b: 800, c: dark ? C.paper : C.ink });
        }
        return h;
      }
      h = R(Xo, Y1, a * w, H, C.given);
      if (!S.lay) return h + (a * w >= 30 ? lab(A, Xo + a * w / 2, mid, C.paper) : '');
      for (let i = 0; i < Math.ceil(S.lay - 1e-9); i++) {   /* 뒤 수 조각을 앞에서부터 대 보기 */
        const t = Math.min(1, S.lay - i), pw = p * w, on = i < S.cnt;
        h += tag(on ? 'o' : 'p', R(Xo + pw * i, Y1, pw * t, H, on ? C.ask : C.tint, { sw: 2 }));
        if (t >= 1 && (S.nums || on)) h += T(Xo + pw * (i + .5), mid + 6, i + 1, { z: z(pw), b: 800, c: on ? C.paper : C.ink });
      }
      return h;
    }
    function draw() {
      const w = W / S.full, g = (k, h) => S.cmp ? `<g class="tap" data-k="${k}">${h}</g>` : h; let h = '';
      for (let i = 0; i < Math.ceil(S.full - 1e-9); i++) h += R(Xo + w * i, Y1, w, H, C.paper, { s: C.strong, sw: 1.5, dash: '5 5' }) + (o.won ? T(Xo + w * (i + .5), Y1 - 10, '천 원', { z: w < 40 ? 11 : 14, c: C.soft }) : '');
      if (!o.won) h += L(Xo, 14, Xo + w, 14, { s: C.soft, sw: 1.5 }) + L(Xo, 9, Xo, 19, { s: C.soft, sw: 1.5 }) + L(Xo + w, 9, Xo + w, 19, { s: C.soft, sw: 1.5 }) + R(Xo + w / 2 - 12, 4, 24, 20, C.paper, { s: 'none' }) + T(Xo + w / 2, 20, '1', { z: 16, c: C.soft });
      h += g('part', top(w));
      if (S.mine != null) {   /* 내 답만큼 뒤 수를 이은 막대 */
        const mw = Math.max(0, S.mine) * w, y = Y2 + (1 - S.mineP) * 40, c = S.ok ? C.ink : C.bad, lx = mw < 60 ? Xo + mw + 8 : Xo + Math.min(mw, W) / 2;
        h += g('mine', R(Xo, y, mw, H, S.ok ? C.paper : C.badSoft, { s: c }) + T(lx, y + H / 2 + 6, S.lab, { z: 16, b: 800, c, a: mw < 60 ? 'start' : 'middle' }));
        if (S.mineP >= 1) h += L(Xo + a * w, Y1 + H, Xo + a * w, Y2 + H + 8, { dash: '4 4' });
      } else if (S.row2) {   /* 뒤 수도 같은 조각으로 */
        const u = w / S.fine, k = Math.round(p * S.fine);
        for (let i = 0; i < k; i++) h += tag(S.hl === 1 ? 'h' : '', R(Xo + u * i, Y2, u, H, S.hl === 1 ? C.hi : C.paper, { sw: 2 })) + (S.nums && S.hl === 1 ? T(Xo + u * (i + .5), Y2 + H / 2 + 5, i + 1, { z: z(u), b: 800 }) : '');
        h += lab(P, Xo + p * w + 20, Y2 + H / 2, C.ink, 16);
      }
      fig(h, (rows > 1 ? Y2 : Y1) + H + 14);
    }
    /* 자의 길이를 v까지 보이게 이어서 바꾸기 */
    async function zoom(v) {
      const to = Math.max(1, Math.ceil(a - 1e-9), Math.min(Math.ceil(v - 1e-9), Math.ceil(Math.max(1, a) * 2.5)));
      if (Math.abs(to - S.full) > 0.01) await tween(S.full, to, 400, x => { S.full = x; draw(); });
      S.full = to; draw();
    }
    /* 길이 len인 막대를 아래에 대 보기(t = 막대에 적을 글, ok = 될 수 있는 답이라 빨강이 아니에요) */
    async function mine(len, t, ok) {
      Object.assign(S, { lay: 0, fine: 0, row2: false, mine: null }); await zoom(len);
      Object.assign(S, { mine: Math.min(len, S.full), lab: t, ok: !!ok, mineP: 0 }); await tween(0, 1, 700, x => { S.mineP = x; draw(); });
    }
    async function clear() { Object.assign(S, { mine: null, cmp: false }); await zoom(0); }
    /* 뒤 수 조각을 끝까지 이어 대기 */
    async function lay() {
      const m = Math.round(a / p); Object.assign(S, { mine: null, fine: 0, cnt: 0 });
      for (let i = 0; i < m; i++) await tween(i, i + 1, Math.max(60, 640 / m), x => { S.lay = x; draw(); });
      S.lay = m; draw(); await wait(200);
    }
    /* 장보기: 천 원을 하나씩 눌러 물건 per개로 바꾸며 세기. on(지금까지 센 수) */
    async function trade(per, on) {
      const won = Math.round(a); S.per = per; S.trade = Array.from({ length: won }, () => ({ p: 0, k: 0 })); draw();
      for (let c = 1; c <= won; c++) {
        const i = +(await tap(S.trade.map((t, i) => t.k ? '' : 'w' + i).filter(Boolean))).slice(1), t = S.trade[i]; t.k = c;
        await tween(0.02, 1, 380, x => { t.p = x; draw(); }); on(c * per);
      }
    }
    return { S, draw, mine, clear, lay, trade };
  }
  /* 대 본 막대 둘 가운데 더 긴 쪽 누르기 */
  async function longer(b, want) {
    b.S.cmp = true; b.draw(); hint('더 긴 막대를 눌러요');
    while (await tap(['part', 'mine']) !== want) say(`끝을 맞춰 보면 달라요.<br>${want === 'part' ? '점선까지 닿는' : '점선을 넘어간'} 쪽이 더 길어요.`);
    b.S.cmp = false; b.draw(); hint('');
  }

  /* ── ① 첫날: 장보기 ── */
  async function first(goT) {
    const half = F(1, 2), M6 = n => ({ P: [[6, 1], n], op: '÷' });
    /* 한 가지 물건을 몇 개 살 수 있는지 넣기. 틀리면 돈 막대를 물건 값만큼 잘라 보여요 */
    const buy = async (b, k, want, cutSay) => {
      let cut = false; const show = async () => { if (!cut) { cut = true; await b.lay(); } };
      await fill(k, want, m => { if (m > 1) { b.S.nums = true; b.draw(); say('번호를 붙였어요.<br>마지막 번호를 봐요.'); } else { say(cutSay); show(); } });
      await show(); b.S.cnt = want; b.draw();
    };
    bar(0); let b = Bar(M6([2, 1]), { won: 1 }); b.draw(); say('6천 원이 있어요. 2천 원짜리 빵을<br>몇 개 살 수 있을까요?'); mean(eqn('6', '÷', '2', '=', box('a')));
    await buy(b, 'a', 3, '돈을 2천 원씩 잘랐어요.<br>몇 개가 나오나요?');
    say('맞아요, 3개요. 나누기는<br>몇 개 살 수 있는지 세는 거예요.'); await next();

    bar(1); b = Bar(M6([1, 1]), { won: 1 }); b.draw(); say('이번엔 천 원짜리 우유예요.<br>몇 개 살 수 있을까요?'); mean(eqn('6', '÷', '1', '=', box('a')));
    await buy(b, 'a', 6, '돈을 천 원씩 잘랐어요.<br>몇 개가 나오나요?');
    say('더 싸니까 더 많이 사요.<br>3개에서 6개가 됐어요.'); await next();

    /* 짐작: 아직 배우지 않았으니 틀려도 괜찮고, 바꿔 센 뒤에 이 답을 다시 봐요 */
    bar(2); b = Bar(M6([1, 2]), { won: 1 }); b.draw(); say(`500원은 천 원의 ${half}이에요.<br>500원짜리 사탕을 몇 개 살지 짐작해 봐요.`); mean(eqn('6', '÷', half, '=', box('g')));
    at('g').classList.add('now'); const g = await num(s => { at('g').textContent = s; }, 2, { skip: '모르겠어요' }); at('g').classList.remove('now');
    say('천 원을 사탕으로 바꿔 봐요.<br>한 장에 사탕이 몇 개 나오나요?'); mean(eqn('6', '÷', half, '=', '<span class="ans" data-m="c">0</span>')); hint('천 원을 하나씩 눌러요');
    await b.trade(2, v => set('c', v)); hint('');
    say(g === 12 ? '짐작이 딱 맞았어요!<br>나눴는데 6보다 커졌어요.' : g != null && g < 6 ? `짐작한 ${g}개는 우유 6개보다 적어요.<br>더 싼 사탕은 더 많이 살 수 있어요.` : g === 6 ? '우유와 똑같이 6개는 아니에요.<br>더 싼 사탕은 더 많이 살 수 있어요.' : '모두 12개예요.<br>나눴는데 6보다 커졌어요.');
    note('값이 싸질수록 많이 사요'); await next();

    /* 방금 한 일을 식으로: ÷ ½ = × 2 */
    bar(3); note(''); say('천 원 한 장이<br>사탕 몇 개로 바뀌었나요?'); mean(eqn('6', '÷', half, '=', '6', '×', box('k')));
    await fill('k', 2, () => say('천 원 한 칸을 봐요.<br>사탕 몇 개로 나뉘었나요?'));
    say('6장이 모두 2개씩이에요.<br>사탕은 모두 몇 개인가요?'); mean(eqn('6', '×', '2', '=', box('s')));
    await fill('s', 12, () => say('주황 칸의 마지막 번호를 봐요.'));
    say(`${half}로 나누기는 2를 곱하기와 같아요.<br>반값이면 두 배로 사니까요.`); mean(eqn('6', '÷', half, '=', '6', '×', '<span class="ans">2</span>')); note('반값이면 두 배로 사요'); await next('혼자 해 보기');

    /* 혼자: 장보기 하나, 돈 없이 분수끼리 하나 */
    bar(4); note(''); b = Bar({ P: [[3, 1], [1, 4]], op: '÷' }, { won: 1 }); b.draw();
    say(`천 원의 ${F(1, 4)}인 250원짜리 젤리예요.<br>3천 원으로 몇 개 살 수 있을까요?`); mean(eqn('3', '÷', F(1, 4), '=', box('z')));
    let seen = false;
    await fill('z', 12, () => { if (seen) { say('주황 칸을 끝까지 세어 볼까요?'); return; } seen = true; say('천 원 한 장에 몇 개인지부터 봐요.<br>천 원을 하나씩 눌러 바꿔요.'); hint(''); b.trade(4, () => {}); });
    say('맞았어요! 천 원에 4개씩,<br>3천 원이니까 3 × 4예요.'); await next();
    const fr = { P: [[1, 2], [1, 8]], op: '÷' }; b = Bar(fr); b.draw(); say(`이번엔 돈이 아니에요. ${half} 안에<br>${F(1, 8)}이 몇 번 들어갈까요?`); eq(fr, box('y'));
    await buy(b, 'y', 4, `${F(1, 8)} 조각을 대 봤어요.<br>몇 번 들어갔나요?`);
    say('맞았어요! 장보기처럼<br>몇 번 들어가는지 세면 돼요.'); await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig([['2천 원짜리', '3개'], ['천 원짜리', '6개'], ['500원짜리', '12개']].map((r, i) => T(190, 34 + 38 * i, r[0], { a: 'end', z: 19 }) + T(214, 34 + 38 * i, r[1], { a: 'start', z: 22, b: 800, c: C.ask })).join(''), 128);
    mean('<p class="big">나누기는 몇 번<br>들어가는지 세는 거예요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    if (q.type === 'choice') return sense(q, v);
    const fr = q.fr, [A, P] = fr.P, [a0, b0] = A, [c0, d0] = P, a = val(A), md = mode(fr), ans = answer(fr), b = Bar(fr, { rows: 2 }); bar(0); b.draw();
    if (v != null) {
      const m = parse(v), j = judge(fr, m), sl = slip(fr, m), nat = !!m && !m.d && Number.isInteger(m.v);
      eq(fr, m ? (m.d ? F(m.n, m.d, 'bad') : `<span class="bad">${m.s}</span>`) : '?');
      if (j === 'none') say('이 답은 막대로 그릴 수 없어요.<br>그림으로 다시 세어 볼까요?');
      else {
        say('답이 달라요.<br>내 답을 막대에 대 볼게요.'); await wait(900);
        await b.mine(m.v * val(P), md === 'share' ? `${m.s}${jo(m.d ? m.n : m.s, '이', '가')} ${c0}번` : nat ? `${c0}/${d0}${jo(c0, '이', '가')} ${m.s}번` : `${c0}/${d0}의 ${m.s}`); await wait(250);
        const how = md === 'share' ? `내 답 ${mineN(m, '을', '를')} ${c0}번 이었어요.` : nat ? `${N(P, '을', '를')} 내 답만큼 ${m.s}번 이었어요.` : `${X(P)}의 ${mineX(m)}만큼이에요.`;
        say(j === 'near' ? `${how}<br>거의 같지만 딱 맞지는 않아요.` : `${how}<br>${X(A)}보다 ${j === 'less' ? '짧아요' : '길어요'}. ${sl === 'noflip' ? '그대로 곱하면 안 맞아요.' : sl === 'front' ? '답이 거꾸로 됐어요.' : '길이가 같아야 해요.'}`);
      }
      await next('그림 보고 다시 풀기'); await b.clear();
    }
    let fin;
    if (md === 'count') {   /* 뒤 수 조각을 대 보고 몇 번 들어가는지 세기 */
      eq(fr, box('s')); say(`${N(P, '을', '를')} 앞에서부터 대 볼게요.<br>몇 번 들어가나요?`); await b.lay();
      await fill('s', ans[0], () => { b.S.nums = true; b.draw(); say('번호를 붙였어요.<br>마지막 번호를 봐요.'); });
      b.S.cnt = ans[0]; b.draw();
      fin = b0 === 1 && c0 === 1 ? `1 안에 ${d0}번씩 들어가요.<br>그래서 ${a0} × ${d0} = ${ans[0]}${jo(ans[0], '이에요', '예요')}.`
        : b0 === d0 ? `분모가 같으면 분자끼리 나눠요.<br>${a0} ÷ ${c0} = ${ans[0]}${jo(ans[0], '이에요', '예요')}.` : `${ans[0]}번 들어가니까<br>답은 ${ans[0]}${jo(ans[0], '이에요', '예요')}.`;
    } else if (md === 'share') {   /* 자연수로 나누기: 조각마다 더 잘라서 한 묶음 세기 */
      const n = b0 * c0, [ln, ld] = low(a0, n);
      Object.assign(b.S, { fine: n }); b.draw(); eq(fr, F(box('sn'), box('sd'), 'ans'));
      say(`조각마다 ${c0}개로 더 잘랐어요.<br>작은 조각은 몇 분의 1인가요?`);
      await fill('sd', n, () => { Object.assign(b.S, { all: true, nums: true }); b.draw(); say('1 전체를 똑같이 잘랐어요.<br>작은 조각이 모두 몇 개인가요?'); });
      Object.assign(b.S, { all: false, nums: false, share: a0 }); b.draw(); say(`${c0}묶음으로 나눈 한 묶음이 주황이에요.<br>작은 조각 몇 개인가요?`);
      await fill('sn', a0, () => { b.S.nums = true; b.draw(); say('주황 조각을 하나씩 세어 볼까요?'); });
      if (ld !== n) eq(fr, F(a0, n, 'ans'), '=', F(ln, ld, 'ans'));
      fin = `${ld !== n ? `약분하면 ${N([ln, ld], '이에요', '예요')}` : `답은 ${N([ln, ld], '이에요', '예요')}`}.<br>분모에 ${c0}${jo(c0, '을', '를')} 곱한 것과 같아요.`;
    } else {   /* 같은 조각으로 바꾸면 조각 수끼리 나누기 */
      const { n, m, k } = pieces(fr), [ln, ld] = low(m, k);
      Object.assign(b.S, { fine: n, row2: true, hl: 0 }); b.draw(); eq(fr, box('a'), '÷', box('b'));
      say(`${b0 === d0 ? `둘 다 ${F(1, n)} 조각이에요.` : `둘 다 ${F(1, n)} 조각으로 바꿨어요.`}<br>${N(A, '은', '는')} 몇 조각인가요?`);
      await fill('a', m, () => { b.S.nums = true; b.draw(); say('노란 조각을 하나씩 세어 볼까요?'); });
      Object.assign(b.S, { hl: 1, nums: false }); b.draw(); say(`${N(P, '은', '는')}<br>몇 조각인가요?`);
      await fill('b', k, () => { b.S.nums = true; b.draw(); say('노란 조각을 하나씩 세어 볼까요?'); });
      Object.assign(b.S, { hl: -1, nums: false }); b.draw(); eq(fr, F(box('sn'), box('sd'), 'ans'));
      say(`${m}조각 안에 ${k}조각이 몇 번 들어갈까요?<br>${m} ÷ ${k}${jo(k, '을', '를')} 분수로 써요.`);
      await fill('sn', m, () => say(`나눠지는 수 ${m}${jo(m, '이', '가')} 위로 가요.`)); await fill('sd', k, () => say(`나누는 수 ${k}${jo(k, '이', '가')} 아래로 가요.`));
      if (ld !== k) eq(fr, F(m, k, 'ans'), '=', X([ln, ld], 'ans'));
      fin = `${ld !== k ? `약분하면 ${N([ln, ld], '이에요', '예요')}` : `답은 ${N([ln, ld], '이에요', '예요')}`}.<br>뒤집어 곱한 것과 같아요.`;
    }
    say(fin); if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* '답이 될 수 없는 것은?'에서 틀렸을 때: 고른 답은 왜 될 수 있는지, 그다음 될 수 없는 답을 대 보기 */
  async function sense(q, v) {
    const fr = q.fr, [A, P] = fr.P, up = val(P) < 1, m = parse(v), no = parse(q.ans), b = Bar(fr, { rows: 2 });
    bar(0); b.draw(); eq(fr, '?'); say(`내가 고른 ${mineN(m, '을', '를')}<br>${X(A)} 밑에 대 볼게요.`); await wait(900); await b.mine(m.v, m.s, true);
    say(`${mineN(m, '은', '는')} ${X(A)}보다 ${up ? '길어요' : '짧아요'}.<br>${up ? '여러 번 들어가' : '나누면 작아지'}니까 될 수 있어요.`); await next();
    await b.mine(no.v, no.s); say(`이번엔 ${mineN(no, '을', '를')} 대 봤어요.<br>어느 쪽이 더 긴가요?`); await longer(b, up ? 'part' : 'mine');
    say(`맞아요, ${mineN(no, '은', '는')} ${X(A)}보다 ${up ? '짧아요' : '길어요'}.<br>${up ? '1보다 작은 수로 나누면 커져야 해요.' : '자연수로 나누면 작아져야 해요.'}`);
    note(up ? '작은 조각은 여러 번 들어가요' : '여럿으로 나누면 작아져요'); await next('다음 문제 →');
  }

  HG_SEE.add('fracdiv', { nm: '분수 나누기', beats: 5, fig: '장보기 돈 막대와 분수 막대 그림', model: 'bar', make: 1, run: first, solve });
})();
