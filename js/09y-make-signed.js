/* ───────── 🦉 부호가 있는 덧셈 그림극 (T270, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강해야겠네") ─────────
   생각 하나: 득점 카드(+1) 한 장과 감점 카드(−1) 한 장은 짝이 돼서 지워져요. 남은 카드가 답이에요. 이미 아는 게임 점수에서 시작해요
   (선생님이 보신 시안 '오래 남는 연산 그림극' 2판의 점수 카드와 같은 그림: 카드 두 줄 + 점수 자 = 수직선).
   ① first: 첫날 한 번('생각하는 법' 자리). 점수 세기 → 짐작하기 → 짝을 지워 세기 → 짐작한 답을 점수 자에 대 보기 → 같은 부호(지울 짝이 없어요) → 혼자 하나
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 카드를 놓고 부호와 장수 두 칸만 다시 넣어요
   문제에는 mk:{a, b}(부호가 있는 두 수)가 있어야 해요(js/05-calc-mid.js signed). 기준은 설계 총정리 2-3 사. 말은 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K) return;
  const { C, at, wait, tween, say, bar, mean, note, fig, hint, next, num, fill, tap, eqn, box, R, T, L } = K;

  /* ── 화면 없는 함수(자동 검사 T270) ── */
  const sg = v => v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0', par = v => `(${sg(v)})`;
  /* 학생이 넣은 글자 → 수. 수가 아니면 null */
  function parse(t) { const s = String(t == null ? '' : t).replace(/[−–]/g, '-').replace(/\s/g, ''); return /^[+-]?\d+$/.test(s) ? +s : null; }
  /* 카드로 바꾸면: p 득점 장수 · n 감점 장수 · pairs 지워지는 짝 · rest 남는 쪽(+1 득점 · −1 감점 · 0 없음) · cnt 남는 장수 */
  function left(m) { const p = Math.max(m.a, 0) + Math.max(m.b, 0), n = Math.max(-m.a, 0) + Math.max(-m.b, 0); return { p, n, pairs: Math.min(p, n), rest: Math.sign(p - n), cnt: Math.abs(p - n) }; }
  /* 내 답이 알려진 실수와 같은지: 'sign' 숫자는 맞고 부호가 반대 · 'sum' 부호가 다른데 숫자를 더함 · 'diff' 부호가 같은데 숫자를 뺌. 정답과 그 밖은 '' */
  function slip(m, v) {
    const ans = m.a + m.b, A = Math.abs(m.a), B = Math.abs(m.b);
    if (v == null || v === ans) return '';
    if (v === -ans && ans) return 'sign';
    if (m.a * m.b < 0) return Math.abs(v) === A + B ? 'sum' : '';
    return Math.abs(v) === Math.abs(A - B) ? 'diff' : '';
  }
  K.signed = { parse, left, slip, sg };

  /* ── 점수판: 득점 줄 · 감점 줄 · 점수 자(수직선). 짝은 줄 끝에서부터 한 쌍씩 지워져요 ── */
  function Board(m) {
    const { p, n, pairs } = left(m), ans = m.a + m.b;
    const S = { gone: 0, at: /** @type {any} */(null), mine: /** @type {any} */(null), ask: false, nums: false, pair: false, cards: true, lo: Math.min(-2, ans - 2), hi: Math.max(2, ans + 2) };
    const groups = s => [m.a, m.b].filter(v => s > 0 ? v > 0 : v < 0).map(Math.abs);
    function row(s, y) {
      const G = groups(s), cnt = s > 0 ? p : n; if (!cnt) return T(4, y + 26, s > 0 ? '득점' : '감점', { a: 'start', z: 14, c: C.soft }) + T(44, y + 26, '없어요', { a: 'start', z: 14, c: C.soft });
      const w = Math.min(27, (292 - (G.length - 1) * 8) / cnt - 3), full = Math.floor(S.gone + 1e-9), t = S.gone - full, keep = cnt - full;
      let x = 44, i = 0, h = T(4, y + 26, s > 0 ? '득점' : '감점', { a: 'start', z: 14, c: C.soft });
      G.forEach(g => {
        for (let k = 0; k < g; k++, i++, x += w + 3) {
          if (i >= keep) continue;
          const going = i === keep - 1 && t > 0, dy = going ? t * (s > 0 ? 12 : -12) : 0, f = s > 0;
          const lab = S.nums ? String(i + 1) : w >= 20 ? (f ? '+1' : '−1') : (f ? '+' : '−');
          h += `<g data-c="${f ? 'p' : 'm'}"${going ? ` opacity="${(1 - t).toFixed(2)}"` : ''}>${R(x, y + dy, w, 40, f ? C.given : C.paper, { rx: 6, s: f ? C.given : C.ink, sw: 2 })}${T(x + w / 2, y + dy + 26, lab, { z: w >= 20 ? 15 : 12, b: 800, c: f ? C.paper : C.ink })}</g>`;
        }
        x += 8;
      });
      return h;
    }
    const sx = v => 22 + (v - S.lo) * 296 / (S.hi - S.lo);
    function line(y) {
      const span = S.hi - S.lo, step = span <= 12 ? 1 : span <= 26 ? 2 : 5; let h = L(sx(S.lo) - 8, y, sx(S.hi) + 8, y, { sw: 2.5 });
      for (let v = Math.ceil(S.lo); v <= S.hi; v++) { const big = v === 0; if (span > 26 && v % 5) continue; h += L(sx(v), y - (big ? 9 : 5), sx(v), y + (big ? 9 : 5), { sw: big ? 2.5 : 1.8 }) + (v % step && !big ? '' : T(sx(v), y + 25, sg(v), { z: 13, b: big ? 800 : 600 })); }
      if (S.mine != null && S.mine >= S.lo && S.mine <= S.hi) h += `<circle cx="${sx(S.mine).toFixed(2)}" cy="${y}" r="8" fill="${C.badSoft}" stroke="${C.bad}" stroke-width="2.5"/>` + R(sx(S.mine) - 24, y - 42, 48, 22, C.badSoft, { s: C.bad, sw: 1.5, rx: 7 }) + T(sx(S.mine), y - 26, '내 답', { z: 13, b: 800, c: C.bad });
      if (S.at != null) h += `<circle cx="${sx(S.at).toFixed(2)}" cy="${y}" r="9" fill="${C.ask}" stroke="${C.ink}" stroke-width="2.5"/>` + R(sx(S.at) - 26, y + 34, 52, 24, C.ink, { s: 'none', rx: 8 }) + T(sx(S.at), y + 51, `${sg(Math.round(S.at))}점`, { z: 14, b: 800, c: C.paper });
      return h;
    }
    function draw() {
      let h = '';
      if (S.cards) h += row(1, 6) + row(-1, 58) + (S.pair ? `<g class="tap" data-k="pair" role="button" aria-label="짝 지우기"><rect x="0" y="0" width="340" height="104" fill="transparent"/></g>` : '');
      h += line(S.cards ? 142 : 60);
      const y0 = S.cards ? 206 : 124;
      if (S.ask) h += [['plus', '+', 40], ['minus', '−', 184]].map(([k, t, x]) => `<g class="tap" data-k="${k}" role="button" aria-label="${k === 'plus' ? '플러스' : '마이너스'}">${R(x, y0, 116, 46, C.fill, { s: C.strong, sw: 2, rx: 12 })}${T(+x + 58, y0 + 33, t, { z: 30, b: 800 })}</g>`).join('');
      fig(h, y0 + (S.ask ? 52 : 0));
    }
    /* 짝을 지우기: 처음 tapN쌍은 학생이 눌러요 */
    async function pairAll(tapN = 3) {
      for (let i = S.gone; i < pairs; i++) {
        if (i < tapN) { S.pair = true; draw(); hint('카드를 누르면 짝이 지워져요'); await tap(['pair']); S.pair = false; }
        await tween(0, 1, i < tapN ? 360 : 200, v => { S.gone = i + v; draw(); });
      }
      S.gone = pairs; hint(''); draw();
    }
    /* 점수 자에서 0부터 답까지 점이 가요 */
    async function dot(to = ans) { await tween(0, 1, 500, v => { S.at = to * v; draw(); }); S.at = to; draw(); }
    /* 내 답도 보이게 자를 넓혀요(20점 밖은 그리지 않아요) */
    function showMine(v) { if (v == null || Math.abs(v) > 20) return false; S.lo = Math.min(S.lo, v - 2); S.hi = Math.max(S.hi, v + 2); S.mine = v; draw(); return true; }
    return { m, S, p, n, pairs, ans, draw, pairAll, dot, showMine };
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
  const eq = (m, ...x) => mean(eqn(`<span class="given">${par(m.a)}</span>`, '+', `<span class="given">${par(m.b)}</span>`, '=', ...x));
  const ansBox = () => `<span class="ans">${box('sg')}${box('s')}</span>`;
  const rowNm = s => s > 0 ? '득점' : '감점';

  /* ── ① 첫날 ── */
  async function first(goT) {
    /* 게임 점수: 득점과 감점은 서로 지워요 */
    const A = { a: 5, b: -3 }, ba = Board(A); bar(0); ba.draw();
    say('게임에서 득점 카드 5장과<br>감점 카드 3장을 받았어요. 몇 점일까요?'); mean(eqn(box('a'), '점'));
    /** @type {any} */ let auto = null;
    await fill('a', 2, k => {
      if (k === 1) say('감점 1장은 득점 1장을 지워요.<br>지우고 남는 득점은 몇 장일까요?');
      else { say('짝을 지워 볼게요.<br>남은 득점 카드를 세요.'); if (!auto) auto = ba.pairAll(0); }
    });
    if (auto) await auto; else { say('맞아요, 2점이에요.<br>카드를 눌러 짝을 지워 봐요.'); await ba.pairAll(3); }
    await ba.dot(); eq(A, '<span class="ans">+2</span>');
    say('득점 1장과 감점 1장은 짝이 돼서 지워져요.<br>남은 득점 2장이 점수예요.'); note('짝을 지우고 남은 카드가 답'); await next();

    /* 짐작: 감점이 더 많을 때 */
    const B = { a: 2, b: -6 }, bb = Board(B); bar(1); note(''); bb.draw();
    say('이번엔 득점 2장, 감점 6장이에요.<br>몇 점일지 짐작해 봐요. 부호부터 골라요.'); eq(B, ansBox());
    const gs = await sign(bb, 'sg'); at('s').classList.add('now');
    const gn = await num(s => { at('s').textContent = s; }, 2, { skip: '모르겠어요' }); at('s').classList.remove('now');
    const g = gn == null ? null : gs * gn;

    /* 짝을 지워서 확인 */
    bar(2); eq(B, ansBox()); say('짝을 지워서 확인해 봐요.<br>득점 1장과 감점 1장이 짝이에요.'); await bb.pairAll(3);
    say('어느 쪽 카드가 남았나요?<br>득점은 +, 감점은 −예요.'); await sign(bb, 'sg', -1, '남은 카드는 감점이에요.<br>감점은 −로 써요.');
    say('남은 감점 카드는 몇 장인가요?');
    await fill('s', 4, () => { bb.S.nums = true; bb.draw(); say('카드에 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    bb.S.nums = false; await bb.dot();
    if (g === -4) say('짐작이 딱 맞았어요!<br>감점이 4장 남아서 −4점이에요.');
    else if (g != null && bb.showMine(g)) say(g === 4 ? '짐작한 +4점은 반대쪽이에요.<br>감점이 남았으니 0보다 아래예요.' : Math.abs(g) === 8 ? `짐작한 ${sg(g)}점은 너무 멀어요.<br>서로 지워져서 차이만 남아요.` : `짐작한 ${sg(g)}점과 조금 달라요.<br>감점이 4장 남아서 −4점이에요.`);
    else say('감점이 4장 남았어요.<br>그래서 −4점이에요.');
    note('많은 쪽이 남아요'); await next();

    /* 같은 부호: 지울 짝이 없어요 */
    const D = { a: -3, b: -4 }, bd = Board(D); bar(3); note(''); bd.draw();
    say('이번엔 감점 3장에 감점 4장을<br>더 받았어요. 부호부터 골라요.'); eq(D, ansBox());
    await sign(bd, 'sg', -1, '득점 카드가 한 장도 없어요.<br>감점은 −로 써요.');
    say('지울 짝이 있나요?<br>점수를 넣어요.');
    await fill('s', 7, (k, v) => { if (k > 1) { bd.S.nums = true; bd.draw(); } say(v === 1 ? '득점 카드가 없어서 지울 수 없어요.<br>감점 카드를 모두 세요.' : k > 1 ? '카드에 번호를 붙였어요.<br>마지막 번호를 봐요.' : '지울 짝이 없어요.<br>감점 카드를 모두 세요.'); });
    bd.S.nums = false; await bd.dot(); say('감점만 7장이라 −7점이에요.<br>같은 카드끼리는 모으기만 해요.'); note('같은 쪽이면 모아요'); await next('혼자 해 보기');

    /* 혼자: 카드 없이 먼저, 틀리면 카드로 */
    const E = { a: -7, b: 3 }, be = Board(E); be.S.cards = false; bar(4); note(''); be.draw();
    say('이번엔 혼자 해 봐요.<br>카드를 떠올리고 부호부터 골라요.'); let shown = false;
    for (;;) {
      eq(E, ansBox()); const s = await sign(be, 'sg'); at('s').classList.add('now');
      const v = await num(x => { at('s').textContent = x; }); if (s * v === -4) break;
      if (!shown) { shown = true; be.S.cards = true; be.draw(); say('카드로 바꿔 볼게요. 감점 7장, 득점 3장이에요.<br>카드를 눌러 짝을 지워요.'); eq(E, '?'); await be.pairAll(3); say('남은 카드를 보고<br>다시 넣어 봐요.'); }
      else { be.S.nums = true; be.draw(); say('남은 카드에 번호를 붙였어요.<br>어느 쪽이 몇 장 남았나요?'); }
    }
    at('s').classList.remove('now'); at('s').classList.add('ok'); be.S.nums = false; if (!shown) { be.S.cards = true; be.draw(); await be.pairAll(0); }
    await be.dot(); say('−4점, 맞았어요!<br>감점이 4장 더 많아서 그래요.'); await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig(R(96, 20, 44, 56, C.given, { rx: 8, s: C.given }) + T(118, 56, '+1', { z: 20, b: 800, c: C.paper }) + R(150, 20, 44, 56, C.paper, { rx: 8 }) + T(172, 56, '−1', { z: 20, b: 800 }) + L(90, 84, 200, 12, { sw: 4, s: C.bad }) + T(222, 58, '→ 0', { a: 'start', z: 24, b: 800 }), 96);
    mean('<p class="big">득점과 감점은 짝지어 지우고<br>남은 카드를 세요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  async function solve(q, v) {
    const m = q.mk, b = Board(m), { p, n, pairs, ans } = b, r = left(m), mine = v == null ? null : parse(q.type === 'choice' ? String(v) : v), sl = q.type === 'choice' ? '' : slip(m, mine);
    bar(0); b.draw();
    const cards = pairs ? `득점 ${p}장, 감점 ${n}장이에요.` : `${rowNm(p ? 1 : -1)} 카드만 ${Math.abs(m.a)}장, ${Math.abs(m.b)}장이에요.`;
    if (q.type === 'choice') {   /* 계산하지 않고 고르기: 카드로 보여 주고 끝 */
      eq(m, '?'); say(`${cards}<br>${pairs ? '짝을 지워 볼게요.' : '지울 짝이 없어요.'}`); await wait(700); await b.pairAll(0); await b.dot(); eq(m, `<span class="ans">${sg(ans)}</span>`);
      const up = m.b > 0; b.showMine(parse(q.ans));
      say(`${sg(ans)}점이에요. ${rowNm(up ? 1 : -1)}을 받으면<br>처음 ${sg(m.a)}점보다 ${up ? '올라가요' : '내려가요'}.`); await next('다음 문제 →'); return;
    }
    eq(m, v == null ? ansBox() : `<span class="bad">${mine == null ? '?' : sg(mine)}</span>`);
    say(`${v == null ? '' : '답이 달라요. '}점수 카드로 바꿨어요.<br>${cards}`);
    if (v != null) { await wait(1100); eq(m, ansBox()); }
    if (pairs) {
      say(`${cards}<br>카드를 눌러 짝을 지워요.`); await b.pairAll(3);
      say('어느 쪽 카드가 남았나요?<br>득점은 +, 감점은 −예요.'); await sign(b, 'sg', r.rest, `남은 카드는 ${rowNm(r.rest)}이에요.<br>${rowNm(r.rest)}은 ${r.rest > 0 ? '+' : '−'}로 써요.`);
      say(`남은 ${rowNm(r.rest)} 카드는 몇 장인가요?`);
    } else {
      say(`${cards}<br>지울 짝이 없어요. 부호를 골라요.`); await sign(b, 'sg', r.rest, `${rowNm(r.rest)} 카드만 있어요.<br>${rowNm(r.rest)}은 ${r.rest > 0 ? '+' : '−'}로 써요.`);
      say(`${rowNm(r.rest)} 카드는 모두 몇 장인가요?`);
    }
    await fill('s', r.cnt, () => { b.S.nums = true; b.draw(); say('카드에 번호를 붙였어요.<br>마지막 번호를 봐요.'); });
    b.S.nums = false; await b.dot();
    const drawn = mine != null && mine !== ans && b.showMine(mine);
    say(mine == null || mine === ans ? `${sg(ans)}점, 맞았어요!<br>남은 카드가 답이에요.`
      : sl === 'sign' ? `내 답 ${sg(mine)}점은 반대쪽이에요.<br>${rowNm(r.rest)}이 남아서 ${sg(ans)}점이에요.`
        : sl === 'sum' ? `내 답 ${sg(mine)}점은 너무 멀어요.<br>짝을 지우면 차이만 남아요.`
          : sl === 'diff' ? `지울 짝이 없으니 모두 모아요.<br>내 답 ${sg(mine)}점이 아니라 ${sg(ans)}점이에요.`
            : `카드로 세면 ${sg(ans)}점이에요.<br>내 답 ${sg(mine)}점${drawn ? '과 견줘 봐요' : '과 달라요'}.`);
    await next('다음 문제 →');
  }

  HG_SEE.add('signed', { nm: '부호가 있는 덧셈', beats: 5, fig: '점수 카드와 수직선', model: 'line', make: 1, run: first, solve });
})();
