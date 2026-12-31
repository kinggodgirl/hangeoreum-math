/* ───────── 🦉 두 자리 덧셈 · 뺄셈 그림극 (T275, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강" → "전부 다 쓰레드 개별로 열어서 각자 고쳐") ─────────
   생각 하나: 10개가 모이면 윗자리 1개로 바꾸고, 모자라면 윗자리 1개를 10개로 바꿔요. 이미 아는 돈(천 원 10장 = 만 원 1장)에서 시작해요.
   ① first: 첫날 한 번('생각하는 법' 자리). 돈 바꾸기 → 47 + 25 짐작 → 일 모형 10개를 묶어 올리기 → 짐작한 답과 '이어 쓴 답 612'를 모형으로 놓아 보기 → 52 − 27 십 모형 하나를 바꿔서 덜기 → 혼자 하나
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 모형을 놓고 두세 칸만 다시 넣은 뒤, 내 답을 모형으로 놓아 견줘요
   그림은 늘 수 모형(자연수 갈래): 십 모형(막대) · 일 모형(낱개) · 백 모형(큰 네모, 이어 쓴 답에만). 문제에는 mk:{a, b, op}가 있어야 해요(js/05-calc-base.js add2).
   기준은 설계 총정리 2-3 사. 말은 AI 추측 · 선생님 말투 검토 전(비유 = 돈 바꾸기) */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, jo, eqn, box, R, T, L } = K;

  /* ── 화면 없는 함수(자동 검사 T275) ── */
  /* 학생이 넣은 글자 → 수. 자연수가 아니면 null */
  function parse(t) { const s = String(t == null ? '' : t).replace(/\s/g, ''); return /^\d+$/.test(s) ? +s : null; }
  /* 자리로 나누면: swap = 10개를 묶어 올리거나(더하기) 십 모형 하나를 바꿔야 하는(빼기) 문제 */
  function parts(m) {
    const add = m.op === '+', aT = Math.floor(m.a / 10), a1 = m.a % 10, bT = Math.floor(m.b / 10), b1 = m.b % 10, ans = add ? m.a + m.b : m.a - m.b;
    return { add, aT, a1, bT, b1, ans, swap: add ? a1 + b1 >= 10 : a1 < b1, tens: Math.floor(ans / 10), ones: ans % 10 };
  }
  /* 내 답이 알려진 실수와 같은지: 'nocarry' 올린 10을 빠뜨림 · 'concat' 자리마다 더해 이어 씀(612) · 'sfl' 자리마다 큰 수 − 작은 수 · 'keep' 바꿔 오고 십의 자리는 그대로 · 'op' 더하기와 빼기를 바꿈. 정답과 그 밖은 '' */
  function slip(m, v) {
    const p = parts(m); if (v == null || v === p.ans) return '';
    if (p.swap && p.add) { if (v === (p.aT + p.bT) * 10 + (p.a1 + p.b1) % 10) return 'nocarry'; if (String(v) === `${p.aT + p.bT}${p.a1 + p.b1}`) return 'concat'; }
    if (p.swap && !p.add) { if (v === Math.abs(p.aT - p.bT) * 10 + p.b1 - p.a1) return 'sfl'; if (v === (p.aT - p.bT) * 10 + 10 + p.a1 - p.b1) return 'keep'; }
    return v === (p.add ? m.a - m.b : m.a + m.b) ? 'op' : '';
  }
  K.add2 = { parse, parts, slip };

  /* ── 수 모형 판: 왼쪽 십 모형 · 오른쪽 일 모형. 더하기는 두 줄(위 a · 아래 b), 빼기는 a 한 줄에서 덜어 내요 ── */
  const RX = i => 12 + i * 16, UX = i => 186 + i * 15, RW = 12, RH = 46, U = 13, YA = 30;
  const mix = (a, b, t) => a + (b - a) * t;
  function Board(m) {
    const p = parts(m), { add, aT, a1, bT, b1 } = p, YB = 92;
    /* g 묶어 올린 만큼 · brk 십 모형 하나를 일 모형으로 바꾼 만큼 · out 덜어 낸 만큼(0~1) · nums 번호 붙일 것 · tapK 누를 곳 · mine 내 답 · cmp 견주기 · hide 모형 숨김 · boxes 세어서 채울 칸 */
    const S = { g: 0, brk: 0, out: 0, nums: '', tapK: '', mine: /** @type {any} */(null), cmp: false, hide: false, boxes: '' };
    const rod = (x, y, o = /** @type {any} */({})) => `<g${o.n ? ` data-n="${o.n}"` : ''}>${R(x, y, RW, RH, o.f || C.given, { rx: 2, sw: 2, s: o.s })}${o.lab ? T(x + RW / 2, y + RH / 2 + 5, o.lab, { z: 13, b: 800, c: o.f ? C.ink : C.paper }) : ''}</g>`;
    const unit = (x, y, o = /** @type {any} */({})) => `<g${o.n ? ` data-n="${o.n}"` : ''}>${R(x, y, U, U, o.f || C.given, { rx: 2, sw: 2, s: o.s })}${o.lab ? T(x + U / 2, y + U + 13, o.lab, { z: 13, b: 700 }) : ''}</g>`;
    const ghost = (x, y, w, h) => R(x, y, w, h, C.paper, { rx: 2, sw: 1.5, s: C.strong, dash: '3 3' });
    const head = () => T(84, 18, '십 모형', { z: 14, c: C.soft }) + T(256, 18, '일 모형', { z: 14, c: C.soft }) + L(170, 8, 170, (add ? YB : YA) + RH + 4, { s: C.strong, sw: 1.5 });
    const zone = (k, x, w, lab) => `<g class="tap" data-k="${k}" role="button" aria-label="${lab}"><rect x="${x}" y="24" width="${w}" height="${(add ? YB : YA) + RH}" fill="transparent"/></g>`;
    function drawAdd() {
      let h = '', r = 0, u = 0; const done = S.g >= 1, mv = p.swap ? 10 : 0, nb = mv - a1;   /* 묶는 10개 = 위 줄 전부 + 아래 줄 앞 nb개 */
      for (let i = 0; i < aT; i++) h += rod(RX(i), YA, { n: 't', lab: S.nums === 'rod' ? ++r : '' });
      for (let i = 0; i < bT; i++) h += rod(RX(i), YB, { n: 't', lab: S.nums === 'rod' ? ++r : '' });
      const U0 = [...Array(a1)].map((_, i) => [UX(i), YA + 4]).concat([...Array(b1)].map((_, i) => [UX(i), YB + 4]));
      U0.forEach(([x, y], i) => {
        const moving = p.swap && (i < a1 || i - a1 < nb), k = i < a1 ? i : i;
        if (!moving) { h += unit(x, y, { n: done || !p.swap ? 'u o' : 'u', lab: S.nums === 'unit' ? (done ? ++u : i + 1) : '' }); return; }
        if (done) return;
        h += S.g ? R(mix(x, RX(bT), S.g), mix(y, YB + k * RH / 10, S.g), mix(U, RW, S.g), mix(U, RH / 10, S.g), C.hi, { rx: 2, sw: 1.5 }) : unit(x, y, { n: 'u', lab: S.nums === 'unit' ? i + 1 : '' });
      });
      if (done) h += rod(RX(bT), YB, { n: 't', f: C.hi, lab: S.nums === 'rod' ? ++r : '' });
      return h;
    }
    function drawSub() {
      let h = '', r = 0, u = 0; const keep = aT - (p.swap ? 1 : 0), gone = S.out >= 1, fade = (s, x, y, w, hh) => S.out > 0 ? ghost(x, y, w, hh) + (gone ? '' : `<g opacity="${(1 - S.out).toFixed(2)}">${s}</g>`) : s;
      for (let i = 0; i < keep; i++) { const rm = i >= keep - bT; h += rm ? fade(rod(RX(i), YA, { n: S.out ? '' : 't' }), RX(i), YA, RW, RH) : rod(RX(i), YA, { n: 't', lab: S.nums === 'rod' ? ++r : '' }); }
      if (p.swap) {
        if (!S.brk) h += rod(RX(keep), YA, { n: 't' });
        else for (let k = 0; k < 10; k++) {   /* 바꾼 십 모형의 10조각 → 일 모형 둘째 줄 */
          const x = mix(RX(keep), UX(k), S.brk), y = mix(YA + k * RH / 10, YA + 33, S.brk), w = mix(RW, U, S.brk), hh = mix(RH / 10, U, S.brk), rm = k >= 10 - (b1 - a1);
          h += S.brk < 1 ? R(x, y, w, hh, C.hi, { rx: 2, sw: 1.5 }) : rm ? fade(unit(x, y, { f: C.hi, n: S.out ? '' : 'o' }), x, y, U, U) : unit(x, y, { f: C.hi, n: 'o', lab: S.nums === 'unit' ? ++u : '' });
        }
        if (S.brk >= 1 && !S.out) h += ghost(RX(keep), YA, RW, RH);
      }
      for (let i = 0; i < a1; i++) { const rm = p.swap || i >= a1 - b1; h += rm ? fade(unit(UX(i), YA + 4, { n: S.out ? '' : 'o' }), UX(i), YA + 4, U, U) : unit(UX(i), YA + 4, { n: 'o', lab: S.nums === 'unit' ? ++u : '' }); }
      return h + T(12, YA + RH + 34, `덜어 낼 것: ${bT ? `십 모형 ${bT}개 · ` : ''}일 모형 ${b1}개`, { a: 'start', z: 14, c: C.given });
    }
    /* 내 답을 모형으로: 100보다 작으면 위와 같은 크기, 크면 백 모형(큰 네모)까지 작게 */
    function mineRow(y) {
      const v = S.mine, hN = Math.floor(v / 100), tN = Math.floor(v / 10) % 10, oN = v % 10, o = { f: C.badSoft, s: C.bad }; let h = T(12, y, `내 답 ${v}${hN ? ' · 큰 네모는 백 모형' : ''}`, { a: 'start', z: 14, b: 800, c: C.bad }), x = 12;
      if (!hN) { for (let i = 0; i < tN; i++) h += R(RX(i), y + 8, RW, 30, o.f, { rx: 2, sw: 2, s: o.s }); for (let i = 0; i < oN; i++) h += R(UX(i), y + 8, U, U, o.f, { rx: 2, sw: 2, s: o.s }); return h; }
      const F = [30, 26, 22].find(f => hN * (f + 3) + tN * (f / 3 + 3) + f + 24 <= 328) || 22, w = Math.round(F / 3.4);
      for (let i = 0; i < hN; i++, x += F + 3) h += R(x, y + 8, F, F, o.f, { rx: 2, sw: 2, s: o.s });
      x += 6; for (let i = 0; i < tN; i++, x += w + 3) h += R(x, y + 8, w, F, o.f, { rx: 1, sw: 1.5, s: o.s });
      x += 6; for (let i = 0; i < oN; i++) h += R(x + (i % 3) * (w + 2), y + 8 + Math.floor(i / 3) * (w + 2), w, w, o.f, { rx: 1, sw: 1.5, s: o.s });
      return h;
    }
    function draw() {
      if (S.hide) { fig(''); return; }
      const base = add ? YB + RH + 22 : YA + RH + 52, g = (k, h) => S.cmp ? `<g class="tap" data-k="${k}" role="button">${h}<rect x="0" y="${k === 'real' ? 0 : base}" width="340" height="${k === 'real' ? base - 4 : 46}" fill="transparent"/></g>` : h;
      let h = `<g data-boxes="${S.boxes}"></g>` + g('real', head() + (add ? drawAdd() : drawSub()));
      if (S.mine != null) h += g('mine', mineRow(base + 8));
      if (S.tapK === 'unit') h += zone('unit', 174, 166, '일 모형'); if (S.tapK === 'rod') h += zone('rod', 0, 170, '십 모형'); if (S.tapK === 'all') h += zone('all', 0, 340, '모형');
      fig(h, base + (S.mine != null ? 52 : 0));
    }
    const run = (k, ms) => tween(0, 1, ms, v => { S[k] = v; draw(); }).then(() => { S[k] = 1; draw(); });
    /* 내 답을 아래에 모형으로 놓기(1000 이상은 놓을 수 없어요) */
    function showMine(v) { if (v == null || v < 1 || v > 999) return false; S.mine = v; draw(); return true; }
    async function press(k, t) { S.tapK = k; draw(); hint(t); await tap([k]); S.tapK = ''; hint(''); }
    return { m, p, S, draw, showMine, press, regroup: () => run('g', 700), brk: () => run('brk', 700), takeOut: () => run('out', 600) };
  }

  const eq = (m, ...x) => mean(eqn(`<span class="given">${m.a}</span>`, m.op, `<span class="given">${m.b}</span>`, '=', ...x));
  const ansBox = one => `<span class="ans">${one ? '' : box('t')}${box('o')}</span>`, ansTxt = v => `<span class="ans">${v}</span>`;
  /* 빈칸을 세어서 채우기: 틀리면 번호를 붙여 줘요(first = 첫 번째 틀림에 할 말) */
  async function count(b, k, want, what, first) {
    b.S.boxes = k; b.draw();
    await fill(k, want, n => { if (n > 1 || !first) { b.S.nums = what; b.draw(); } say(n > 1 || !first ? `${what === 'rod' ? '십 모형' : '일 모형'}에 번호를 붙였어요.<br>${want ? '마지막 번호를 봐요.' : '하나도 없으면 0을 넣어요.'}` : first); });
    b.S.nums = ''; b.S.boxes = ''; b.draw();
  }
  /* 더하기: 일 모형 세기 → 10개 묶어 올리기 → 십 모형 · 남은 일 모형 */
  async function makeAdd(b) {
    const { p, m } = b;
    if (p.swap) {
      mean(eqn('일 모형', box('u'), '개')); say('일 모형부터 세요.<br>모두 몇 개인가요?'); await count(b, 'u', p.a1 + p.b1, 'unit', '');
      say('일의 자리 한 칸에는 9까지만 써요.<br>10개를 묶어서 십 모형으로 바꿔요.'); await b.press('unit', '일 모형을 눌러요'); await b.regroup();
      eq(m, ansBox()); say('일 모형 10개가 십 모형 1개가 됐어요.<br>십 모형은 모두 몇 개인가요?'); await count(b, 't', p.tens, 'rod', '노란 십 모형도 세요.<br>일 모형 10개를 묶은 거예요.');
      say('남은 일 모형은 몇 개인가요?'); await count(b, 'o', p.ones, 'unit', '');
    } else {
      eq(m, ansBox()); say('묶을 10개가 없어요.<br>십 모형은 모두 몇 개인가요?'); await count(b, 't', p.tens, 'rod', '');
      say('일 모형은 모두 몇 개인가요?'); await count(b, 'o', p.ones, 'unit', '');
    }
  }
  /* 빼기: (모자라면) 십 모형 하나를 일 모형 10개로 → 덜어 내기 → 남은 십 모형 · 일 모형 */
  async function makeSub(b) {
    const { p, m } = b, one = !p.tens; eq(m, '?');
    if (p.swap) {
      say(`${p.a1 ? `일 모형 ${p.a1}개에서` : '일 모형이 없어서'} ${p.b1}개를 덜 수 없어요.<br>십 모형 하나를 일 모형으로 바꿔요.`); await b.press('rod', '십 모형을 눌러요'); await b.brk();
      say(`십 모형 1개가 일 모형 10개가 됐어요.<br>이제 ${m.b}${jo(m.b, '을', '를')} 덜어 내요.`);
    } else say(`일 모형이 넉넉해요.<br>${m.b}${jo(m.b, '을', '를')} 바로 덜어 내요.`);
    await b.press('all', '모형을 눌러 덜어 내요'); await b.takeOut(); eq(m, ansBox(one));
    if (!one) { say('남은 십 모형은 몇 개인가요?'); await count(b, 't', p.tens, 'rod', p.swap ? '바꾼 십 모형은 이제 없어요.<br>남은 십 모형만 세요.' : ''); }
    say('남은 일 모형은 몇 개인가요?'); await count(b, 'o', p.ones, 'unit', '');
  }

  /* ── ① 첫날 ── */
  /* 천 원 12장. t = 앞의 10장이 만 원 1장으로 모인 만큼 */
  function money(t, press) {
    let h = `<g data-boxes="${t >= 1 ? 'a b' : 'b'}"></g>`;
    if (t >= 1) h += `<g data-n="a">${R(8, 20, 76, 46, C.given, { rx: 6, s: C.given })}${T(46, 49, '만 원', { z: 17, b: 800, c: C.paper })}</g>`;
    else for (let i = 9; i >= 0; i--) h += R(mix(8 + i * 32, 8, t), 20, mix(28, 76, t), 46, C.tint, { rx: 5, s: C.given, sw: 2 }) + (t ? '' : T(22 + i * 32, 49, '천', { z: 15, b: 800, c: C.given }));
    for (let i = 0; i < 2; i++) h += `<g data-n="b">${R(8 + i * 32, 78, 28, 46, C.tint, { rx: 5, s: C.given, sw: 2 })}${T(22 + i * 32, 107, '천', { z: 15, b: 800, c: C.given })}</g>`;
    fig(h + (!press ? '' : '<g class="tap" data-k="bills" role="button" aria-label="천 원 10장"><rect x="0" y="12" width="340" height="60" fill="transparent"/></g>'), 136);
  }
  const swapBills = () => tween(0.02, 1, 700, v => money(v)).then(() => money(1));

  async function first(goT) {
    /* 돈: 10장이 모이면 윗돈 1장으로 바꿔요 */
    bar(0); money(0); say('천 원짜리가 12장 있어요.<br>만 원짜리로 바꾸면 몇 장이 될까요?'); mean(`<p class="big" style="white-space:nowrap">만 원 ${box('a')}장, 천 원 ${box('b')}장</p>`);
    /** @type {any} */ let auto = null;
    await fill('a', 1, k => { if (k === 1) say('천 원 10장이 만 원 1장이에요.<br>만 원짜리는 몇 장 나올까요?'); else { say('윗줄 10장을 만 원으로 바꿨어요.<br>만 원짜리가 몇 장인가요?'); if (!auto) auto = swapBills(); } });
    if (auto) await auto; else { say('맞아요, 만 원은 1장이에요.<br>윗줄 천 원을 눌러 바꿔 봐요.'); money(0, true); hint('천 원을 눌러요'); await tap(['bills']); hint(''); await swapBills(); }
    say('바꾸고 남은 천 원은 몇 장인가요?'); await fill('b', 2, () => say('아랫줄에 남은 천 원을 세요.'));
    say('천 원 10장은 만 원 1장으로 바꿔요.<br>돈은 그대로 만 2천 원이에요.'); note('10개가 모이면 윗자리 1개'); await next();

    /* 짐작 → 일 모형 10개를 묶어 올리기 */
    const A = { a: 47, b: 25, op: '+' }, ba = Board(A); bar(1); note(''); ba.draw();
    say('이번엔 47 + 25를 수 모형으로 놓았어요.<br>얼마일지 짐작해 봐요.'); eq(A, box('g')); at('g').classList.add('now');
    const g = await num(s => { at('g').textContent = s; }, 3, { skip: '모르겠어요' });
    await makeAdd(ba); eq(A, ansTxt(72)); say('십 모형 7개, 일 모형 2개라서 72예요.<br>천 원 10장을 만 원으로 바꾼 것과 같아요.'); note('10개 묶어 올리기 = 받아올림'); await next();

    /* 대 보기: 내가 짐작한 답 → 자리마다 더해 이어 쓴 612 */
    bar(2); note('');
    if (g === 72) { say('짐작이 딱 맞았어요!<br>이런 답은 어떨지도 볼까요?'); await next(); }
    else if (g != null && g !== 612 && ba.showMine(g)) {
      say(g === 62 ? '짐작한 62는 십 모형이 6개예요.<br>묶어서 올린 십 모형 하나가 빠졌어요.' : `짐작한 ${g}${jo(g, '을', '를')} 모형으로 놓았어요.<br>위와 견줘 봐요. 진짜는 72예요.`); await next();
    }
    ba.showMine(612); ba.S.cmp = true; ba.draw(); say(`${g === 612 ? '짐작한' : '자리마다 더해서 이어 쓴'} 612를 놓았어요.<br>어느 쪽이 더 많은가요?`); hint('더 많은 쪽을 눌러요');
    while (await tap(['real', 'mine']) !== 'mine') say('큰 네모 하나가 100이에요.<br>백 모형이 있는 쪽이 훨씬 많아요.');
    ba.S.cmp = false; ba.draw(); hint(''); say('맞아요, 612는 백 모형이 6개나 돼요.<br>47과 25에는 백 모형이 하나도 없어요.'); note('일의 자리 한 칸에는 9까지만'); await next();

    /* 빼기: 모자라면 십 모형 하나를 일 모형 10개로 */
    const B = { a: 52, b: 27, op: '−' }, bb = Board(B); bar(3); note(''); bb.draw();
    await makeSub(bb); eq(B, ansTxt(25)); say('십 모형 2개, 일 모형 5개라서 25예요.<br>만 원을 천 원 10장으로 바꾼 것과 같아요.'); note('모자라면 윗자리 1개를 10개로'); await next('혼자 해 보기');

    /* 혼자: 모형 없이 먼저, 틀리면 모형으로 */
    const E = { a: 38, b: 26, op: '+' }, be = Board(E); be.S.hide = true; bar(4); note(''); be.draw();
    say('이번엔 혼자 해 봐요.<br>수 모형을 떠올리고 답을 넣어요.'); eq(E, box('g')); at('g').classList.add('now');
    const v = await num(s => { at('g').textContent = s; }, 3); be.S.hide = false; be.draw();
    if (v === 64) { eq(E, ansTxt(64)); await be.regroup(); say('64, 맞았어요!<br>일 모형 10개를 묶어서 올렸어요.'); }
    else { say('수 모형으로 확인해 볼게요.'); await wait(700); await makeAdd(be); eq(E, ansTxt(64)); say('십 모형 6개, 일 모형 4개라서 64예요.<br>10개를 묶어 올리면 돼요.'); }
    await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig([...Array(10)].map((_, i) => R(40 + (i % 5) * 16, 24 + Math.floor(i / 5) * 18, U, U, C.given, { rx: 2, sw: 2 })).join('') + T(150, 46, '↔', { z: 26 }) + R(196, 12, 14, 56, C.given, { rx: 2, sw: 2 }) + T(246, 46, '10', { z: 20, b: 800 }), 80);
    mean('<p class="big">10개가 모이면 윗자리 1개,<br>모자라면 윗자리 1개를 10개로</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    const m = q.mk, b = Board(m), p = b.p; bar(0); b.draw();
    if (q.type === 'choice') return sense(q, v, b);
    const mine = v == null ? null : parse(v), sl = slip(m, mine);
    if (v != null) { eq(m, `<span class="bad">${mine == null ? '?' : mine}</span>`); say('답이 달라요.<br>수 모형으로 세어 볼까요?'); await wait(1100); }
    await (p.add ? makeAdd(b) : makeSub(b)); eq(m, ansTxt(p.ans));
    const drawn = mine != null && mine !== p.ans && b.showMine(mine), is = `${p.ans}${jo(p.ans, '이에요', '예요')}`, N = mine == null ? '' : `내 답 ${mine}${jo(mine, '은', '는')}`;
    say(mine == null || mine === p.ans ? `답은 ${is}.<br>${!p.swap ? '자리끼리 세면 돼요.' : p.add ? '일 모형 10개를 묶어서 올렸어요.' : '십 모형 하나를 바꿔서 덜었어요.'}`
      : sl === 'nocarry' ? `${N} 십 모형이 ${Math.floor(mine / 10)}개예요.<br>묶어서 올린 십 모형 하나가 빠졌어요.`
        : sl === 'concat' ? `${N} 백 모형이 ${Math.floor(mine / 100)}개나 돼요.<br>일 모형 10개는 십 모형으로 올려요.`
          : sl === 'sfl' ? `${p.a1 ? `일 모형 ${p.a1}개에서` : '일 모형이 없어서'} ${p.b1}개는 못 덜어요.<br>거꾸로 빼지 않고 십 모형을 바꿔요.`
            : sl === 'keep' ? `${N} 십 모형이 하나 더 많아요.<br>바꾼 십 모형은 십의 자리에서 빠져요.`
              : sl === 'op' ? `${p.add ? '빼지 않고 더하는' : '더하지 않고 빼는'} 문제예요.<br>모형으로 세면 ${is}.`
                : `모형으로 세면 ${is}.<br>${N.slice(0, -1)}${drawn ? `${jo(mine, '과', '와')} 견줘 봐요` : `${jo(mine, '과', '와')} 달라요`}.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }
  /* '답이 될 수 없는 것은?'에서 틀렸을 때: 고른 답은 왜 될 수 있는지, 그다음 될 수 없는 답을 모형으로 놓아 보기 */
  async function sense(q, v, b) {
    const m = q.mk, p = b.p, pick = parse(v), no = parse(q.ans); eq(m, '?');
    say(`내가 고른 ${pick}${jo(pick, '은', '는')} 답이 될 수 있어요.<br>${p.add ? '더하면 처음보다 많아져요' : '빼면 처음보다 적어져요'}.`); await next();
    b.showMine(no);
    say(no >= 200 ? `${no}${jo(no, '은', '는')} 백 모형이 ${Math.floor(no / 100)}개나 돼요.<br>${m.a}${jo(m.a, '과', '와')} ${m.b}에는 백 모형이 없어요.`
      : `${no}${jo(no, '은', '는')} 처음 ${m.a}보다 ${p.add ? '적어요' : '많아요'}.<br>${p.add ? '더했는데 적어질' : '뺐는데 많아질'} 수는 없어요.`);
    note(p.add ? '더하면 많아져야 해요' : '빼면 적어져야 해요'); await next('다음 문제 →');
  }

  HG_SEE.add('add2', { nm: '두 자리 덧셈·뺄셈', beats: 5, fig: '돈과 수 모형 그림', model: 'count', make: 1, run: first, solve });
})();
