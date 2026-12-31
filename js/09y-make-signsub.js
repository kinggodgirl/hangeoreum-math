/* ───────── 🦉 부호가 있는 뺄셈 그림극 (T272, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강해야겠네" → "전부 다 쓰레드 개별로 열어서 각자 고쳐") ─────────
   생각 하나: 빼기는 없애기예요. 감점 카드(−1)를 없애면 점수가 올라가고, 득점 카드(+1)를 없애면 내려가요.
   (선생님이 보신 시안 '오래 남는 연산 그림극' 2판의 점수 카드 '음수 빼기' 첫날 장면. 부호가 있는 덧셈 js/09y-make-signed.js와 같은 그림: 카드 두 줄 + 점수 자 = 수직선)
   ① first: 첫날 한 번('생각하는 법' 자리). 점수 세기 → 짐작하기 → 감점 카드를 눌러 없애고 세기 → 식으로 쓰기 · 득점 받기와 같다 → 득점 없애기 → 혼자 하나
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 내 답을 점수 자에 대 보고(없앴는데 반대쪽이면 스스로 알아요), 그 문제의 수로 카드를 없애 부호와 장수 두 칸만 다시 넣어요
   문제에는 mk:{a, b}(부호가 있는 두 수, 답 = a − b)가 있어야 해요(js/05-calc-mid.js signsub). 기준은 설계 총정리 2-3 사. 말은 AI 추측 · 선생님 말투 검토 전(비유 = 점수 카드) */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, eqn, box, R, T, L } = K;

  /* ── 화면 없는 함수(자동 검사 T272) ── */
  const sg = v => v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0', par = v => `(${sg(v)})`;
  /* 학생이 넣은 글자 → 수. 수가 아니면 null */
  function parse(t) { const s = String(t == null ? '' : t).replace(/[−–]/g, '-').replace(/\s/g, ''); return /^[+-]?\d+$/.test(s) ? +s : null; }
  /* 카드로 바꾸면: 처음 점수 a가 되게 놓되, 없앨 카드(b가 음수면 감점, 양수면 득점)가 모자라면 득점 · 감점을 한 장씩 짝지어 더 놓아요(짝은 0점).
     p 득점 장수 · n 감점 장수 · take 없앨 줄(+1 득점 · −1 감점) · cnt 없앨 장수 · ans 답 · rest 남는 쪽 · left 남는 장수. 없애고 나면 늘 한쪽 카드만 남아요 */
  function cards(m) {
    const take = m.b > 0 ? 1 : -1, cnt = Math.abs(m.b), have = Math.max(take * m.a, 0), more = Math.max(0, cnt - have), ans = m.a - m.b;
    return { p: Math.max(m.a, 0) + more, n: Math.max(-m.a, 0) + more, take, cnt, ans, rest: Math.sign(ans), left: Math.abs(ans) };
  }
  /* 내 답을 점수 자에 대 보면: none 그릴 수 없음 · back 없앴는데 반대쪽(감점을 없앴는데 처음 점수 이하, 득점을 없앴는데 처음 점수 이상) · side 쪽은 맞음 */
  function judge(m, v) { return v == null || !isFinite(v) ? 'none' : (m.b < 0 ? v <= m.a : v >= m.a) ? 'back' : 'side'; }
  /* 내 답이 알려진 실수와 같은지: 'asadd' 빼는 수를 그대로 더함 · 'sign' 숫자는 맞고 부호가 반대 · 'abs' 부호를 떼고 숫자만 뺌 · 'sum' 숫자를 그냥 더함. 정답과 그 밖은 '' */
  function slip(m, v) {
    const ans = m.a - m.b, A = Math.abs(m.a), B = Math.abs(m.b);
    if (v == null || v === ans) return '';
    if (v === m.a + m.b) return 'asadd';
    if (v === -ans) return 'sign';
    return m.a * m.b < 0 ? (Math.abs(v) === Math.abs(A - B) ? 'abs' : '') : Math.abs(v) === A + B ? 'sum' : '';
  }
  K.signsub = { parse, cards, judge, slip, sg };

  const rowNm = s => s > 0 ? '득점' : '감점';

  /* ── 점수판: 득점 줄 · 감점 줄 · 점수 자(수직선). 없앨 줄을 누르면 끝에서부터 한 장씩 나가고 점수 자의 점이 한 칸씩 가요 ── */
  function Board(m) {
    const c = cards(m), up = -c.take;   /* 감점을 없애면 +1씩, 득점을 없애면 −1씩 */
    const S = { gone: 0, at: /** @type {any} */(m.a), mine: /** @type {any} */(null), mineT: '내 답', ask: false, nums: false, strike: false, take: false, cards: true, extra: 0, lo: Math.min(-2, m.a - 2, c.ans - 2), hi: Math.max(2, m.a + 2, c.ans + 2) };
    function row(s, y) {
      const cnt = s > 0 ? c.p : c.n, mine = s === c.take, full = mine ? Math.floor(S.gone + 1e-9) : 0, t = mine ? S.gone - full : 0, keep = cnt - full, ex = s > 0 ? S.extra : 0, pair = Math.min(c.p, c.n);
      const w = Math.min(27, 292 / Math.max(c.p + S.extra, c.n, 1) - 3), f = s > 0;
      let h = T(4, y + 26, rowNm(s), { a: 'start', z: 14, c: C.soft });
      if (!keep && !ex) return h + (S.gone ? T(44, y + 26, '없어요', { a: 'start', z: 14, c: C.soft }) : '');
      for (let i = 0; i < keep + ex; i++) {
        const x = 44 + i * (w + 3), going = mine && i === keep - 1 && t > 0, dy = going ? -t * 14 : 0, add = i >= keep;
        const lab = S.nums ? String(i + 1) : S.strike && i >= pair ? String(i - pair + 1) : w >= 20 ? (f ? '+1' : '−1') : (f ? '+' : '−');
        h += `<g data-c="${f ? 'p' : 'm'}"${going ? ` opacity="${(1 - t).toFixed(2)}"` : ''}>${R(x, y + dy, w, 40, add ? C.hi : f ? C.given : C.paper, { rx: 6, s: f && !add ? C.given : C.ink, sw: 2 })}${T(x + w / 2, y + dy + 26, lab, { z: w >= 20 ? 15 : 12, b: 800, c: f && !add ? C.paper : C.ink })}</g>`;
        if (S.strike && i < pair) h += L(x + 2, y + 36, x + w - 2, y + 4, { s: C.bad, sw: 3 });
      }
      return h + (mine && S.take ? `<g class="tap" data-k="take" role="button" aria-label="${rowNm(s)} 카드 한 장 없애기"><rect x="0" y="${y - 6}" width="340" height="52" fill="transparent"/></g>` : '');
    }
    const sx = v => 22 + (v - S.lo) * 296 / (S.hi - S.lo);
    function line(y) {
      const span = S.hi - S.lo, step = span <= 12 ? 1 : span <= 26 ? 2 : 5; let h = L(sx(S.lo) - 8, y, sx(S.hi) + 8, y, { sw: 2.5 });
      for (let v = Math.ceil(S.lo); v <= S.hi; v++) { const big = v === 0; if (span > 26 && v % 5) continue; h += L(sx(v), y - (big ? 9 : 5), sx(v), y + (big ? 9 : 5), { sw: big ? 2.5 : 1.8 }) + (v % step && !big ? '' : T(sx(v), y + 25, sg(v), { z: 13, b: big ? 800 : 600 })); }
      if (S.at != null && S.at !== m.a) {   /* 처음 점수에서 지금까지 뛴 자리 */
        const n = Math.abs(S.at - m.a), d = Math.sign(S.at - m.a);
        for (let i = 0; i < n - 1e-6; i++) { const t = Math.min(1, n - i), x0 = sx(m.a + d * i), x1 = sx(m.a + d * (i + 1)); h += `<path d="M${x0.toFixed(2)} ${y - 12}Q${((x0 + x1) / 2).toFixed(2)} ${y - 34} ${x1.toFixed(2)} ${y - 12}" fill="none" stroke="${C.ask}" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="${t.toFixed(3)} 1"/>`; }
        h += `<circle cx="${sx(m.a).toFixed(2)}" cy="${y}" r="5" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>`;
      }
      if (S.mine != null && S.mine >= S.lo && S.mine <= S.hi) { const w = S.mineT.length * 13 + 16; h += `<circle cx="${sx(S.mine).toFixed(2)}" cy="${y}" r="8" fill="${C.badSoft}" stroke="${C.bad}" stroke-width="2.5"/>` + R(Math.max(2, Math.min(338 - w, sx(S.mine) - w / 2)), y - 50, w, 22, C.badSoft, { s: C.bad, sw: 1.5, rx: 7 }) + T(Math.max(2 + w / 2, Math.min(338 - w / 2, sx(S.mine))), y - 34, S.mineT, { z: 13, b: 800, c: C.bad }); }
      if (S.at != null) h += `<circle cx="${sx(S.at).toFixed(2)}" cy="${y}" r="9" fill="${C.ask}" stroke="${C.ink}" stroke-width="2.5"/>` + R(sx(S.at) - 26, y + 34, 52, 24, C.ink, { s: 'none', rx: 8 }) + T(sx(S.at), y + 51, `${sg(Math.round(S.at))}점`, { z: 14, b: 800, c: C.paper });
      return h;
    }
    function draw() {
      let h = ''; if (S.cards) h += row(1, 6) + row(-1, 58);
      h += line(S.cards ? 154 : 64);
      const y0 = S.cards ? 218 : 128;
      if (S.ask) h += [['plus', '+', 40], ['minus', '−', 184]].map(([k, t, x]) => `<g class="tap" data-k="${k}" role="button" aria-label="${k === 'plus' ? '플러스' : '마이너스'}">${R(x, y0, 116, 46, C.fill, { s: C.strong, sw: 2, rx: 12 })}${T(+x + 58, y0 + 33, t, { z: 30, b: 800 })}</g>`).join('');
      fig(h, y0 + 52);   /* 부호 단추 자리를 늘 비워 둬서 그림이 위아래로 움직이지 않아요 */
    }
    /* 카드를 없애기: 처음 tapN장은 학생이 눌러요. 한 장 나갈 때마다 점이 한 칸 가요 */
    async function takeAll(tapN = 3) {
      for (let i = Math.round(S.gone); i < c.cnt; i++) {
        if (i < tapN) { S.take = true; draw(); hint(`${rowNm(c.take)} 카드를 누르면 한 장씩 없어져요`); await tap(['take']); S.take = false; }
        await tween(0, 1, i < tapN ? 380 : 220, v => { S.gone = i + v; S.at = m.a + up * (i + v); draw(); });
      }
      S.gone = c.cnt; S.at = c.ans; hint(''); draw();
    }
    /* 내 답도 보이게 자를 넓혀요(20점 밖은 그리지 않아요) */
    function showMine(v, t) { if (v == null || Math.abs(v) > 20) return false; S.lo = Math.min(S.lo, v - 2); S.hi = Math.max(S.hi, v + 2); S.mine = v; S.mineT = t || '내 답'; draw(); return true; }
    return { m, c, S, up, draw, takeAll, showMine };
  }

  /* 부호 고르기: 그림 아래 + · − 단추. want가 있으면 맞을 때까지 */
  async function sign(b, k, want, wrong) {
    b.S.ask = true; b.draw(); at(k).classList.add('now'); hint('부호를 눌러요');
    for (;;) {
      const s = await tap(['plus', 'minus']) === 'plus' ? 1 : -1; at(k).textContent = s > 0 ? '+' : '−';
      if (!want || s === want) { at(k).classList.remove('now'); at(k).classList.add('ok'); b.S.ask = false; b.draw(); hint(''); return s; }
      say(wrong);
    }
  }
  const eq = (m, ...x) => mean(eqn(`<span class="given">${par(m.a)}</span>`, '−', `<span class="given">${par(m.b)}</span>`, '=', ...x));
  const ansBox = () => `<span class="ans">${box('sg')}${box('s')}</span>`;
  /* 식 조각 밑에 작은 뜻 */
  const cap = (t, s, c) => `<span class="mk-cap${c ? ' ' + c : ''}"><b>${t}</b><small>${s}</small></span>`;
  function css() { if (document.getElementById('mk-ss-css')) return; const s = document.createElement('style'); s.id = 'mk-ss-css'; s.textContent = '.mk-cap{display:inline-flex;flex-direction:column;align-items:center;gap:4px;line-height:1.1}.mk-cap small{font-size:var(--fs-13);font-weight:700;color:var(--ink-soft);white-space:nowrap}.mk-cap.wide b{font-size:.8em}'; document.head.appendChild(s); }
  /* 남은 카드: 부호 → 장수 */
  async function count(b) {
    const { rest, left } = b.c;
    say('어느 쪽 카드가 남았나요?<br>득점은 +, 감점은 −예요.'); await sign(b, 'sg', rest, `남은 카드는 ${rowNm(rest)}이에요.<br>${rowNm(rest)}은 ${rest > 0 ? '+' : '−'}로 써요.`);
    say(`남은 ${rowNm(rest)} 카드는 몇 장인가요?`);
    await fill('s', left, () => { b.S.nums = true; b.draw(); say('카드에 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    b.S.nums = false; b.draw();
  }

  /* ── ① 첫날 ── */
  async function first(goT) {
    css();
    /* 점수 세기: 부호가 있는 덧셈에서 본 대로 짝은 지워져요 */
    const A = { a: 2, b: -3 }, ba = Board(A); ba.S.at = null; bar(0); ba.draw();
    say('득점 카드 5장, 감점 카드 3장이에요.<br>지금 몇 점일까요?'); mean(eqn(box('a'), '점'));
    await fill('a', 2, k => {
      if (k === 1) say('감점 1장은 득점 1장을 지워요.<br>남는 득점은 몇 장일까요?');
      else { ba.S.strike = true; ba.draw(); say('짝이 된 카드에 줄을 그었어요.<br>남은 득점 카드를 세요.'); }
    });
    ba.S.strike = false; await tween(0, 1, 500, v => { ba.S.at = 2 * v; ba.draw(); }); ba.S.at = 2; ba.draw();
    mean(eqn('<span class="ans">+2</span>', '점'));

    /* 짐작: 아직 배우지 않았으니 틀려도 괜찮고, 뒤에서 이 답을 점수 자에 대 봐요 */
    bar(1); say('감점 카드 3장을 없애 준대요.<br>몇 점이 될지 짐작해 봐요.'); mean(eqn(ansBox(), '점'));
    const gs = await sign(ba, 'sg'); at('s').classList.add('now');
    const gn = await num(s => { at('s').textContent = s; }, 2, { skip: '모르겠어요' }); at('s').classList.remove('now');
    const g = gn == null ? null : gs * gn;

    /* 눌러서 없애고 세기 */
    bar(2); mean(eqn(ansBox(), '점')); say('정말 그런지 해 봐요.<br>감점 카드를 눌러서 없애요.'); await ba.takeAll(3);
    await count(ba);
    if (g === 5) say('짐작이 딱 맞았어요!<br>감점을 없애니 +5점이 됐어요.');
    else if (g != null && judge(A, g) === 'back' && ba.showMine(g, '짐작')) say(g === 2 ? '점수가 그대로일 수는 없어요.<br>감점이 없어지면 올라가요.' : `짐작한 ${sg(g)}점은 처음보다 낮아요.<br>감점을 없앴는데 내려갈 수는 없어요.`);
    else if (g != null) { ba.showMine(g, '짐작'); say(`짐작한 ${sg(g)}점과 조금 달라요.<br>감점 3장만큼 올라서 +5점이에요.`); }
    else say('감점 3장을 없앴더니<br>+2점에서 +5점으로 올랐어요.');
    note('감점을 없애면 점수가 올라요'); await next();

    /* 식으로 쓰기 → 득점 3장 받기와 같아요 */
    bar(3); note(''); ba.S.mine = null; ba.draw(); say('방금 한 일을 식으로 써요.<br>빼기는 없애기예요.');
    mean(eqn(cap('(+2)', '처음 점수', 'given'), cap('−', '없애기'), cap('(−3)', '감점 3장', 'given'), '=', cap('+5', '새 점수', 'ans'))); await next();
    const bp = Board(A); bp.S.extra = 3; bp.draw();
    say('다시 +2점이에요. 이번엔 득점 카드<br>3장을 받아요. 몇 점이 될까요?');
    mean(eqn(cap('(+2)', '처음 점수', 'given'), cap('+', '받기'), cap('(+3)', '득점 3장', 'given'), '=', `<span class="ans">+${box('t')}</span>`));
    await fill('t', 5, k => { if (k > 1) { bp.S.strike = true; bp.draw(); } say(k > 1 ? '짝이 된 카드에 줄을 그었어요.<br>남은 득점 카드를 세요.' : '득점이 8장, 감점이 3장이에요.<br>짝을 지우면 득점이 몇 장 남나요?'); });
    bp.S.strike = false; await tween(0, 1, 500, v => { bp.S.at = 2 + 3 * v; bp.draw(); }); bp.S.at = 5; bp.draw();
    say('이번에도 +5점이에요.<br>감점 없애기와 득점 받기는 같아요.');
    mean(eqn(cap('− (−3)', '감점 3장 없애기', 'wide'), '=', cap('+ (+3)', '득점 3장 받기', 'wide'))); note('빼기는 부호를 바꿔 더하기'); await next();

    /* 득점을 없애면 내려가요 */
    const D = { a: -1, b: 2 }, bd = Board(D); bar(4); note(''); bd.draw();
    say('이번엔 −1점이에요. 득점 카드<br>2장을 눌러서 없애 봐요.'); eq(D, ansBox()); await bd.takeAll(3);
    await count(bd);
    say('−3점이 됐어요.<br>득점을 없애면 점수가 내려가요.'); note('득점 없애기 = 감점 받기'); await next('혼자 해 보기');

    /* 혼자: 카드 없이 먼저, 틀리면 카드로 */
    const E = { a: -1, b: -4 }, be = Board(E); be.S.cards = false; bar(5); note(''); be.draw();
    say('이번엔 혼자 해 봐요. −1점에서<br>감점 4장을 없애요. 부호부터 골라요.'); let shown = false;
    for (;;) {
      eq(E, ansBox()); const s = await sign(be, 'sg'); at('s').classList.add('now');
      const v = await num(x => { at('s').textContent = x; }); if (s * v === 3) break;
      if (!shown) { shown = true; be.S.cards = true; be.draw(); say('카드로 바꿨어요. 지금 −1점이에요.<br>감점 카드를 눌러서 없애요.'); eq(E, '?'); await be.takeAll(3); say('남은 카드를 보고<br>다시 넣어 봐요.'); }
      else { be.S.nums = true; be.draw(); say('남은 카드에 번호를 붙였어요.<br>어느 쪽이 몇 장 남았나요?'); }
    }
    at('s').classList.remove('now'); at('s').classList.add('ok'); be.S.nums = false;
    if (!shown) { be.S.cards = true; be.draw(); await be.takeAll(0); }
    be.draw(); say('+3점, 맞았어요!<br>감점 4장만큼 올라갔어요.'); await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig([0, 1, 2].map(i => R(50 + 50 * i, 20, 42, 56, C.paper, { rx: 8 }) + T(71 + 50 * i, 56, '−1', { z: 20, b: 800 }) + L(48 + 50 * i, 82, 94 + 50 * i, 14, { sw: 4, s: C.bad })).join('') + T(212, 58, '→', { z: 24 }) + T(240, 59, '+3', { a: 'start', z: 28, b: 800, c: C.ask }), 96);
    mean('<p class="big">빼기는 없애기예요<br>감점을 없애면 점수가 올라요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    css();
    const m = q.mk, b = Board(m), { take, cnt, ans, rest } = b.c, upT = b.up > 0, nm = rowNm(take), mine = v == null ? null : parse(String(v));
    bar(0); b.draw();
    if (q.type === 'choice') {   /* 계산하지 않고 고르기: 카드를 없애 보고, 될 수 없는 답을 점수 자에 대 봐요 */
      eq(m, '?'); say(`지금 ${sg(m.a)}점이에요.<br>${nm} 카드 ${cnt}장을 없애 볼게요.`); await wait(900); await b.takeAll(0); eq(m, `<span class="ans">${sg(ans)}</span>`);
      say(`${sg(ans)}점이 됐어요. ${nm}을 없애면<br>처음 ${sg(m.a)}점보다 ${upT ? '올라가요' : '내려가요'}.`); await next();
      const no = parse(q.ans); b.showMine(no, '될 수 없어요');
      say(`${sg(no)}점은 처음보다 ${upT ? '낮아요' : '높아요'}.<br>그래서 답이 될 수 없어요.`); note(upT ? '감점을 없애면 올라가요' : '득점을 없애면 내려가요'); await next('다음 문제 →'); return;
    }
    const sl = slip(m, mine);
    if (v != null) {   /* 틀린 답은 말로 고치기 전에 점수 자에 대 봐요 */
      eq(m, `<span class="bad">${mine == null ? '?' : sg(mine)}</span>`);
      if (judge(m, mine) === 'back' && b.showMine(mine)) say(`${nm}을 없앴는데 내 답 ${sg(mine)}점은<br>처음 ${sg(m.a)}점${mine === m.a ? '과 같아요' : `보다 ${upT ? '낮아요' : '높아요'}`}. ${upT ? '올라가야' : '내려가야'} 해요.`);
      else { b.showMine(mine); say('답이 달라요.<br>점수 카드로 바꿔서 세어 볼게요.'); }
      await next('그림 보고 다시 풀기'); b.S.mine = null; b.draw();
    }
    eq(m, ansBox()); say(`지금 ${sg(m.a)}점이에요. ${nm} 카드<br>${cnt}장을 눌러서 없애요.`); await b.takeAll(3);
    await count(b);
    const drawn = mine != null && mine !== ans && b.showMine(mine);
    say(mine == null || mine === ans ? `${sg(ans)}점, 맞았어요!<br>남은 카드가 답이에요.`
      : sl === 'asadd' ? `${nm}을 받은 게 아니라 없앴어요.<br>그래서 ${sg(ans)}점이에요.`
        : sl === 'sign' ? `내 답 ${sg(mine)}점은 반대쪽이에요.<br>${rowNm(rest)}이 남아서 ${sg(ans)}점이에요.`
          : sl === 'abs' ? `숫자만 빼면 안 맞아요.<br>${cnt}장을 없애서 ${cnt}점 ${upT ? '올라가요' : '내려가요'}.`
            : sl === 'sum' ? `숫자를 그냥 더하면 안 맞아요.<br>${cnt}장을 없애서 ${cnt}점만 ${upT ? '올라가요' : '내려가요'}.`
              : `카드로 세면 ${sg(ans)}점이에요.<br>내 답 ${sg(mine)}점${drawn ? '과 견줘 봐요' : '과 달라요'}.`);
    if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요');
    await next('다음 문제 →');
  }

  HG_SEE.add('signsub', { nm: '부호가 있는 뺄셈', beats: 6, fig: '점수 카드와 수직선', model: 'line', make: 1, run: first, solve });
})();
