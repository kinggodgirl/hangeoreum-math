/* ───────── 🦉 덧셈 · 뺄셈(10 만들기) 그림극 (T276, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강해야겠네") ─────────
   생각 하나: 꽉 찬 달걀판 한 판은 세지 않아도 10개예요. 그래서 10을 먼저 만들고 남은 것만 세요. 뺄 때는 밖의 것부터 쓰고 모자란 만큼만 판에서 꺼내요.
   그림은 이 갈래의 그림 그대로 10칸 틀(= 10개들이 달걀판) + 밖의 낱개. 쓴 달걀은 점선으로 남아서 얼마나 썼는지 보여요.
   ① first: 첫날 한 번('생각하는 법' 자리). 판 채우기(8 + 5) → 덜 도와주고 한 번 더(7 + 6) → 짐작하고 꺼내기(13 − 6) → 혼자 하나(15 − 7)
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 달걀을 놓고 두 칸만 다시 넣어요
   문제에는 mk:{a, b, op}가 있어야 해요(js/05-calc-base.js add). 기준은 설계 총정리 2-3 사. 말은 AI 추측 · 선생님 말투 검토 전(비유 = 달걀판) */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, jo, eqn, box, R, T, L } = K;

  /* ── 화면 없는 함수(자동 검사 T276) ── */
  /* 학생이 넣은 글자 → 수. 수가 아니면 null */
  function parse(t) { const s = String(t == null ? '' : t).trim(); return /^\d+$/.test(s) ? +s : null; }
  const answer = m => m.op === '+' ? m.a + m.b : m.a - m.b;
  /* in 10을 안 넘는 덧셈 · up 10을 넘는 덧셈 · out 낱개에서 바로 빼기 · down 10 아래로 내려가는 뺄셈 */
  const kind = m => m.op === '+' ? (m.a + m.b < 10 ? 'in' : 'up') : (m.a - 10 >= m.b ? 'out' : 'down');
  /* 달걀로 바꾸면: 덧셈은 큰 수 hi를 판에, 작은 수 lo를 밖에(need 채울 개수 · rest 밖에 남는 개수). 뺄셈은 한 판과 밖에 lo개(more 판에서 더 꺼낼 개수 · left 판에 남는 개수) */
  function split(m) {
    if (m.op === '+') { const hi = Math.max(m.a, m.b), lo = Math.min(m.a, m.b), need = 10 - hi; return { hi, lo, need, rest: lo - need }; }
    const lo = m.a - 10, more = Math.max(0, m.b - lo); return { hi: 10, lo, more, left: 10 - more };
  }
  /* 내 답이 알려진 실수와 같은지: drop 10을 빠뜨림 · extra 10을 더 붙임 · keep 일의 자리에서 큰 수 − 작은 수(13 − 6 = 13) · took 거꾸로 뺀 수만(13 − 6 = 3) · off 하나 어긋남
     · less 더했는데 안 늘어남 · more 뺐는데 안 줄어듦. 정답과 그 밖은 '' */
  function slip(m, v) {
    const ans = answer(m), k = kind(m), lo = m.a - 10;
    if (v == null || v === ans) return '';
    if ((k === 'up' || k === 'out') && v === ans - 10) return 'drop';
    if (k === 'in' && v === ans + 10) return 'extra';
    if (k === 'down' && v === 10 + m.b - lo) return 'keep';
    if (k === 'down' && v === m.b - lo) return 'took';
    if (Math.abs(v - ans) === 1) return 'off';
    return m.op === '+' ? (v <= Math.max(m.a, m.b) ? 'less' : '') : (v >= m.a ? 'more' : '');
  }
  /* 달걀을 세지 않아도 이상한 답: 더했는데 큰 수보다 많지 않거나, 썼는데 처음보다 적지 않아요 */
  const odd = (m, v) => v != null && (m.op === '+' ? v <= Math.max(m.a, m.b) : v >= m.a);
  K.add = { parse, answer, kind, split, slip, odd };

  /* ── 달걀판: 10칸 판 + 밖의 낱개. 칸 값 0 빈 칸 · 1 달걀 · 2 쓴 달걀(점선) ── */
  function Board(m) {
    const sp = split(m), X = 60, Y = 10, CW = 44, YO = 132;
    const S = { I: /** @type {number[]} */(Array.from({ length: 10 }, (_, i) => i < sp.hi ? 1 : 0)), O: /** @type {number[]} */(Array.from({ length: sp.lo }, () => 1)), hl: false, nums: '', tap: '', mv: /** @type {any} */(null), fade: /** @type {any} */([]), ft: 0 };
    const cell = i => [X + (i % 5) * CW + CW / 2, Y + Math.floor(i / 5) * CW + CW / 2], out = j => [170 - (sp.lo - 1) * 17 + j * 34, YO];
    const cnt = A => A.filter(v => v === 1).length;
    const egg = (p, n, c, op = 1) => `<g data-c="${c}"${op < 1 ? ` opacity="${op.toFixed(2)}"` : ''}><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="15" fill="${C.given}" stroke="${C.ink}" stroke-width="2"/>${n ? T(p[0], p[1] + 5.5, n, { z: 15, b: 800, c: C.paper }) : ''}</g>`;
    const used = p => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="none" stroke="${C.strong}" stroke-width="1.8" stroke-dasharray="4 4"/>`;
    function draw() {
      const full = cnt(S.I) === 10; let h = R(X, Y, CW * 5, CW * 2, C.paper, { rx: 8, sw: 0, s: 'none' }), k = 0;
      if (S.hl) S.I.forEach((v, i) => { if (!v) h += R(X + (i % 5) * CW + 2, Y + Math.floor(i / 5) * CW + 2, CW - 4, CW - 4, C.hi, { s: 'none', sw: 0, rx: 4 }); });
      for (let i = 1; i < 5; i++) h += L(X + CW * i, Y, X + CW * i, Y + CW * 2, { sw: 1.5 });
      h += L(X, Y + CW, X + CW * 5, Y + CW, { sw: 1.5 }) + R(X, Y, CW * 5, CW * 2, 'none', { rx: 8, sw: full ? 5 : 3 });
      const no = (inBox) => S.nums === 'all' ? ++k : S.nums === 'out' && !inBox ? ++k : S.nums === 'on' && !inBox ? 10 + ++k : 0;
      S.I.forEach((v, i) => { const f = S.fade.find(x => x[0] === 'I' && x[1] === i); h += v === 2 || f ? used(cell(i)) : ''; if (v === 1) h += egg(cell(i), no(true), 'in'); else if (f) h += egg(cell(i), 0, 'x', 1 - S.ft); });
      S.O.forEach((v, j) => { const f = S.fade.find(x => x[0] === 'O' && x[1] === j); h += v === 2 || f ? used(out(j)) : ''; if (v === 1) h += egg(out(j), no(false), 'out'); else if (f) h += egg(out(j), 0, 'x', 1 - S.ft); });
      if (S.mv) { const a = S.mv.a, b = S.mv.b, t = S.mv.t; h += egg([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 14], 0, 'x'); }
      if (S.tap === 'loose') h += `<g class="tap" data-k="loose" role="button" aria-label="밖의 달걀"><rect x="0" y="${YO - 24}" width="340" height="48" fill="transparent"/></g>`;
      if (S.tap === 'box') h += `<g class="tap" data-k="box" role="button" aria-label="달걀판"><rect x="${X - 10}" y="${Y - 6}" width="${CW * 5 + 20}" height="${CW * 2 + 12}" fill="transparent"/></g>`;
      fig(h, 164);
    }
    const press = async (k, t) => { S.tap = k; draw(); hint(t); await tap([k]); S.tap = ''; };
    /* 밖의 달걀 n개를 판의 빈 칸으로. 처음 tapN개는 학생이 눌러요 */
    async function move(n, tapN = 0) {
      for (let i = 0; i < n; i++) {
        const j = S.O.lastIndexOf(1), c = S.I.indexOf(0); if (j < 0 || c < 0) break;
        if (i < tapN) await press('loose', '밖의 달걀을 눌러요');
        S.O[j] = 0; S.mv = { a: out(j), b: cell(c), t: 0 }; await tween(0, 1, i < tapN ? 380 : 260, v => { S.mv.t = v; draw(); });
        S.mv = null; S.I[c] = 1; draw();
      }
      if (tapN) hint('');   /* 누르게 한 때만 바닥을 비워요(숫자판이 떠 있을 수 있어요) */
    }
    async function gone(list) { list.forEach(([w, i]) => { S[w][i] = 0; }); S.fade = list; await tween(0, 1, 380, v => { S.ft = v; draw(); }); S.fade = []; list.forEach(([w, i]) => { S[w][i] = 2; }); draw(); }
    /* 밖의 달걀 n개를 한꺼번에 쓰기 */
    async function useOut(n, byTap) {
      if (byTap) await press('loose', '밖의 달걀을 눌러요');
      const list = []; for (let j = S.O.length - 1; j >= 0 && list.length < n; j--) if (S.O[j] === 1) list.push(['O', j]);
      if (byTap) hint(''); if (list.length) await gone(list);
    }
    /* 판에서 n개를 하나씩 꺼내기. 처음 tapN개는 학생이 눌러요 */
    async function useIn(n, tapN = 0) {
      for (let i = 0; i < n; i++) { const c = S.I.lastIndexOf(1); if (c < 0) break; if (i < tapN) await press('box', '판의 달걀을 눌러요'); await gone([['I', c]]); }
      if (tapN) hint('');
    }
    return { m, sp, S, draw, move, useOut, useIn, inN: () => cnt(S.I), outN: () => cnt(S.O) };
  }

  const G = v => `<span class="given">${v}</span>`, A = v => `<span class="ans">${v}</span>`;
  const eq = (m, ...x) => mean(eqn(G(m.a), m.op, G(m.b), '=', ...x));
  const IY = n => n + jo(n, '이에요', '예요');
  const LAST = '번호를 붙였어요.<br>마지막 번호를 봐요.';

  /* ── ① 첫날 ── */
  async function first(goT) {
    /* 판 채우기: 꽉 찬 한 판은 세지 않아도 10개 */
    const P = { a: 8, b: 5, op: '+' }, b1 = Board(P); bar(0); b1.draw();
    say('달걀판에 8개, 밖에 5개가 있어요.<br>판을 꽉 채우려면 몇 개를 넣어야 할까요?'); mean(eqn(box('n'), '개'));
    await fill('n', 2, () => { b1.S.hl = true; b1.draw(); say('빈 칸을 노랗게 칠했어요.<br>빈 칸은 몇 개인가요?'); });
    b1.S.hl = false; say('맞아요, 2개예요.<br>밖의 달걀을 눌러 판에 넣어요.'); await b1.move(2, 2);
    say('한 판이 꽉 찼어요. 한 판은 10개예요.<br>밖에는 몇 개가 남았나요?'); mean(eqn('10개와', box('r'), '개'));
    await fill('r', 3, () => { b1.S.nums = 'out'; b1.draw(); say(LAST); });
    b1.S.nums = ''; b1.draw(); say('10개와 3개예요.<br>달걀은 모두 몇 개인가요?'); eq(P, box('s'));
    await fill('s', 13, () => { b1.S.nums = 'on'; b1.draw(); say('꽉 찬 판은 세지 않아도 10이에요.<br>밖의 달걀은 11부터 세요.'); });
    b1.S.nums = ''; b1.draw(); say('꽉 찬 한 판은 세지 않아도 10개예요.<br>그래서 10을 먼저 만들어요.'); note('10을 만들고 남은 것을 세요'); await next();

    /* 한 번 더: 넣기 전에 밖에 남을 개수를 먼저 */
    const Q = { a: 7, b: 6, op: '+' }, b2 = Board(Q); bar(1); note(''); b2.draw(); let moved = false;
    say('이번엔 판에 7개, 밖에 6개예요.<br>판을 채우고 나면 밖에 몇 개가 남을까요?'); eq(Q, '10', '+', box('r'));
    await fill('r', 3, k => {
      if (k === 1) { b2.S.hl = true; b2.draw(); say('빈 칸은 3개예요.<br>밖의 6개에서 3개를 넣으면 몇 개 남나요?'); }
      else { say('3개를 판에 넣었어요.<br>밖에 남은 달걀을 세요.'); if (!moved) { moved = true; b2.S.hl = false; b2.move(3); } }
    });
    b2.S.hl = false; if (!moved) await b2.move(3);
    say('한 판과 3개가 됐어요.<br>7 + 6은 얼마인가요?'); eq(Q, box('s'));
    await fill('s', 13, () => { b2.S.nums = 'on'; b2.draw(); say('꽉 찬 판은 10이에요.<br>밖의 달걀은 11부터 세요.'); });
    b2.S.nums = ''; b2.draw(); say('13, 맞았어요!<br>6을 3과 3으로 갈라서 10을 만들었어요.'); note('6 = 3 + 3'); await next();

    /* 빼기: 먼저 짐작하고, 밖의 것부터 쓰고 모자란 만큼만 판에서 */
    const D = { a: 13, b: 6, op: '−' }, b3 = Board(D); bar(2); note(''); b3.draw();
    say('이번엔 달걀 13개에서 6개를 써요.<br>몇 개가 남을지 짐작해 봐요.'); eq(D, box('g')); at('g').classList.add('now');
    const g = await num(s => { at('g').textContent = s; }, 2, { skip: '모르겠어요' }); at('g').classList.remove('now');
    say('밖에 있는 3개부터 써요.<br>밖의 달걀을 눌러요.'); eq(D, '?'); await b3.useOut(3, true);
    say('6개 가운데 3개를 썼어요.<br>판에서 몇 개를 더 꺼내야 하나요?'); mean(eqn(G(6), '−', G(3), '=', box('m')));
    await fill('m', 3, () => say('6개를 써야 하는데 3개만 썼어요.<br>몇 개를 더 써야 6개가 되나요?'));
    say('맞아요, 3개 더예요.<br>판의 달걀을 눌러 꺼내요.'); await b3.useIn(3, 3);
    say('달걀이 몇 개 남았나요?'); eq(D, box('s'));
    await fill('s', 7, () => { b3.S.nums = 'all'; b3.draw(); say(LAST); });
    b3.S.nums = ''; b3.draw();
    say(g === 7 ? '짐작이 딱 맞았어요!<br>10에서 3개를 더 꺼내 7개예요.'
      : g != null && g >= 13 ? `짐작한 ${g}개는 처음 13개${g > 13 ? '보다 많아요' : '와 같아요'}.<br>달걀을 썼으니 13개보다 적어야 해요.`
        : g != null ? `짐작한 ${g}개와 달라요.<br>10에서 3개를 더 꺼내 7개예요.` : '7개가 남았어요.<br>10에서 3개를 더 꺼냈어요.');
    note('밖의 것부터 쓰고, 모자라면 판에서'); await next('혼자 해 보기');

    /* 혼자: 그림 없이 먼저, 틀리면 달걀판으로 */
    const E = { a: 15, b: 7, op: '−' }, b4 = Board(E); bar(3); note(''); fig('');
    say('이번엔 혼자 해 봐요.<br>달걀판을 떠올려요.'); let shown = false;
    for (;;) {
      eq(E, box('s')); at('s').classList.add('now');
      const v = await num(s => { at('s').textContent = s; }); if (v === 8) break;
      if (!shown) {
        shown = true; b4.draw(); eq(E, '?'); say('달걀판으로 볼게요. 한 판과 5개예요.<br>밖의 달걀부터 눌러서 써요.'); await b4.useOut(5, true);
        say('7개 가운데 5개를 썼어요.<br>판의 달걀을 눌러 2개를 더 꺼내요.'); await b4.useIn(2, 2); say('남은 달걀을 보고<br>다시 넣어 봐요.');
      } else { b4.S.nums = 'all'; b4.draw(); say('남은 달걀에 번호를 붙였어요.<br>마지막 번호를 봐요.'); }
    }
    at('s').classList.remove('now'); at('s').classList.add('ok'); b4.S.nums = '';
    if (!shown) { b4.draw(); await b4.useOut(5); await b4.useIn(2); } else b4.draw();
    say('8, 맞았어요!<br>5를 먼저 빼고 2를 더 뺐어요.'); note('7 = 5 + 2'); await next();

    /* 남길 한 문장 */
    bar(4); note(''); const b5 = Board({ a: 9, b: 1, op: '+' }); b5.S.I[9] = 1; b5.S.O = []; b5.draw(); say('오늘 남길 한 문장이에요.');
    mean('<p class="big">꽉 찬 한 판은 10<br>10을 만들고 남은 것을 세요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    const m = q.mk, b = Board(m), sp = b.sp, k = kind(m), ans = answer(m), add = m.op === '+';
    bar(0); b.draw();
    if (q.type === 'choice') {   /* '답이 될 수 없는 것은?': 처음 달걀 수와 견줘요 */
      const no = parse(q.ans); eq(m, '?');
      say(add ? `달걀 ${m.a}개에 ${m.b}개를 더 넣어요.<br>그러면 ${m.a}개보다 많아져요.` : `달걀 ${m.a}개에서 ${m.b}개를 써요.<br>그러면 ${m.a}개보다 적어져요.`); await next();
      eq(m, `<span class="bad">${no}</span>`);
      say(add ? `${no}개는 처음 ${m.a}개보다 적어요.<br>더 넣었는데 적어질 수는 없어요.` : `${no}개는 처음 ${m.a}개${no > m.a ? '보다 많아요' : '와 같아요'}.<br>썼는데 그대로일 수는 없어요.`);
      note(add ? '더하면 많아져요' : '빼면 적어져요'); await next('다음 문제 →'); return;
    }
    const mine = v == null ? null : parse(v), sl = slip(m, mine);
    if (v != null) {
      eq(m, `<span class="bad">${mine == null ? '?' : mine}</span>`);
      if (odd(m, mine)) {
        say(add ? `내 답 ${mine}개는 ${sp.hi}개${mine < sp.hi ? '보다 적어요' : '와 같아요'}.<br>더 넣었으니 ${sp.hi}개보다 많아야 해요.` : `내 답 ${mine}개는 처음 ${m.a}개${mine > m.a ? '보다 많아요' : '와 같아요'}.<br>썼으니 ${m.a}개보다 적어야 해요.`);
        await next('그림 보고 다시 풀기');
      } else { say('답이 달라요.<br>달걀판으로 세어 볼게요.'); await wait(1000); }
    }
    if (k === 'up') {
      say(`판에 ${sp.hi}개, 밖에 ${sp.lo}개예요.<br>판을 채우려면 몇 개를 넣을까요?`); mean(eqn(G(sp.hi), '+', box('n'), '=', '10'));
      await fill('n', sp.need, () => { b.S.hl = true; b.draw(); say('빈 칸을 노랗게 칠했어요.<br>빈 칸은 몇 개인가요?'); });
      b.S.hl = false; await b.move(sp.need);
      say('한 판이 꽉 찼어요.<br>밖에는 몇 개가 남았나요?'); eq(m, '10', '+', box('r'));
      await fill('r', sp.rest, () => { b.S.nums = 'out'; b.draw(); say(LAST); });
      b.S.nums = sl === 'off' ? 'on' : ''; b.draw(); eq(m, A(ans));
      say(sl === 'drop' ? `내 답 ${mine}${jo(mine, '은', '는')} 밖에 남은 것만 셌어요.<br>꽉 찬 한 판 10개도 더해서 ${IY(ans)}.`
        : sl === 'off' ? `한 판 10개 다음은 11이에요.<br>밖의 달걀까지 세면 ${IY(ans)}.` : `한 판 10개와 ${sp.rest}개,<br>그래서 ${IY(ans)}.`);
    } else if (k === 'in') {
      say(`판에 ${sp.hi}개, 밖에 ${sp.lo}개예요.<br>다 넣어도 판이 안 차요. 모두 몇 개인가요?`); eq(m, box('s')); let done = false;
      await fill('s', ans, () => { if (!done) { done = true; b.move(sp.lo).then(() => { b.S.nums = 'all'; b.draw(); }); } say('달걀을 판에 넣고 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
      if (!done) await b.move(sp.lo); b.S.nums = 'all'; b.draw();
      say(sl === 'extra' ? `판이 꽉 차지 않아서 10이 안 돼요.<br>달걀은 ${ans}개예요.` : `판이 꽉 차지 않았어요.<br>달걀은 ${ans}개예요.`);
    } else if (k === 'down') {
      say(sl === 'keep' || sl === 'took' ? `밖에는 ${sp.lo}개뿐이라 ${m.b}개를 다 못 써요.<br>먼저 밖의 ${sp.lo}개를 써요.` : `달걀 ${m.a}개에서 ${m.b}개를 써요.<br>먼저 밖의 ${sp.lo}개를 써요.`); eq(m, '?');
      await wait(700); await b.useOut(sp.lo);
      say(`${m.b}개 가운데 ${sp.lo}개를 썼어요.<br>판에서 몇 개를 더 꺼낼까요?`); mean(eqn(G(m.b), '−', G(sp.lo), '=', box('m')));
      await fill('m', sp.more, () => say(`${m.b}개를 써야 하는데 ${sp.lo}개만 썼어요.<br>몇 개를 더 써야 ${m.b}개가 되나요?`));
      await b.useIn(sp.more); say('달걀이 몇 개 남았나요?'); eq(m, box('s'));
      await fill('s', ans, () => { b.S.nums = 'all'; b.draw(); say(LAST); });
      b.S.nums = ''; b.draw();
      say(sl === 'took' ? `내 답 ${mine}${jo(mine, '은', '는')} 판에서 꺼낸 개수예요.<br>남은 달걀은 ${ans}개예요.`
        : sl === 'keep' ? `10에서 ${sp.more}개를 더 꺼내 ${ans}개예요.<br>${m.b}에서 ${sp.lo}${jo(sp.lo, '을', '를')} 빼는 게 아니에요.`
          : sl === 'off' ? `10에서 ${sp.more}개를 꺼내면 ${ans}개예요.<br>10을 거치면 세다가 어긋나지 않아요.` : `10에서 ${sp.more}개를 더 꺼내서<br>${ans}개가 남았어요.`);
    } else {
      say(`달걀 ${m.a}개에서 ${m.b}개를 써요.<br>밖의 달걀로 돼요. 밖에 몇 개 남나요?`); mean(eqn(G(sp.lo), '−', G(m.b), '=', box('l'))); let done = false;
      await fill('l', sp.lo - m.b, () => { if (!done) { done = true; b.useOut(m.b).then(() => { b.S.nums = 'out'; b.draw(); }); } say('밖의 달걀을 쓰고 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
      if (!done) await b.useOut(m.b); b.S.nums = ''; b.draw(); eq(m, A(ans));
      say(sl === 'drop' ? `한 판 10개는 그대로 있어요.<br>10개와 ${sp.lo - m.b}개라서 ${IY(ans)}.` : `한 판 10개와 ${sp.lo - m.b}개,<br>그래서 ${IY(ans)}.`);
    }
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }

  HG_SEE.add('add', { nm: '10 만들어 더하고 빼기', beats: 5, fig: '10칸 달걀판', model: 'count', make: 1, run: first, solve });
})();
