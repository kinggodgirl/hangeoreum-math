/* ───────── 🦉 대분수와 가분수 그림극 (T273, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강" · 총정리 2-3 사) ─────────
   생각 하나: 통째 하나는 분모만큼 조각이에요. 이미 아는 돈(천 원 한 장 = 500원 2개)에서 시작해요.
   ① first: 첫날 한 번('생각하는 법' 자리). 돈 바꾸기 → 짐작하기 → 통째를 잘라 세기 → 짐작한 답과 '이어 쓴' 답을 놓아 보기 → 혼자 하나 → 거꾸로(묶기)
   ② solve: 연습 · 오늘의 계산에서 틀렸을 때(v = 내가 쓴 답)와 도움을 눌렀을 때(v = null). 그 문제의 수 그대로 내 답을 조각으로 놓아 보고 두 칸만 다시 넣어요
   1과 2/3을 12/3으로 이어 쓰면 조각이 12개라서 통째가 4개나 돼요. 그래서 규칙을 잊어도 조각을 놓아 보면 이상한 걸 스스로 알아요.
   그림은 늘 같은 막대: 한 줄 = 통째 하나(파랑 = 문제, 빨강 = 내 답, 주황 = 센 조각). 말은 AI 추측 · 선생님 말투 검토 전(비유: 돈 바꾸기) */
(() => {
  const K = /** @type {any} */(window).HG_MAKE; if (!K || !K.frac) return;
  const { C, at, wait, tween, say, bar, mean, note, set, fig, hint, next, num, fill, tap, jo, F, eqn, box, R, T, L } = K, parse = K.frac.parse;

  /* ── 화면 없는 함수(자동 검사 T273). m = 문제의 수 {w 통째, n 남은 조각, d 분모, ask} ── */
  const total = m => m.w * m.d + m.n;
  /* 내 답(parse 결과)을 1/d 조각 몇 개로 놓을 수 있나. 못 놓으면 0 */
  const pcs = (m, p) => { const k = p ? p.v * m.d : 0; return k > 0 && Math.abs(k - Math.round(k)) < 1e-9 ? Math.round(k) : 0; };
  /* 내 답이 알려진 실수와 같은지: 'concat' 통째 수와 분자를 이어 씀(1과 2/3 → 12/3) · 'addw' 통째를 1조각으로 셈 · 'den' 분모까지 바꿈. 정답과 그 밖은 '' */
  function slip(m, p) {
    if (!p || !isFinite(p.v)) return '';
    const N = total(m), same = x => Math.abs(p.v - x) < 1e-9;
    return same(N / m.d) ? '' : same((m.w * 10 + m.n) / m.d) ? 'concat' : same((m.w + m.n) / m.d) ? 'addw' : same(N / (m.w * m.d)) ? 'den' : '';
  }
  K.mixed = { total, pcs, slip };

  const CSS = '.mk-mx{display:inline-flex;align-items:center;gap:3px}.see-mean .mk-mx.ans{color:var(--ask)}';
  function css() { if (document.getElementById('mkx-css')) return; const s = document.createElement('style'); s.id = 'mkx-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* 대분수: 식(mean)용 · 말(say)용 */
  const MX = (w, n, d, c) => `<span class="mk-mx${c ? ' ' + c : ''}">${w}${F(n, d, c)}</span>`, MS = (w, n, d) => `${w}${F(n, d)}`;
  /* 가상 학생 검사(tests/tools/vstudent-calc.mjs)가 읽는 표시: 지금 넣을 수나 누를 곳. 화면에는 안 보여요 */
  const want = v => { const s = /** @type {any} */(document.querySelector('.see-fs.mk svg')); if (s) s.dataset.want = v == null ? '' : String(v); };

  /* ── 막대: 한 줄이 통째 하나(1/d 조각 d개). 기둥(col)을 하나나 둘 그려요 ──
     N 조각 수 · unc 처음에 안 자른 통째 줄 수 · done 그 가운데 자른 줄 수 · cnt 센 조각 · nums 번호 붙일 조각 수 · bund 통째로 묶은 줄 수
     tapRow 'w' 안 자른 통째 누르기 · 'r' 다 찬 줄 누르기 · key 기둥 전체 누르기 */
  function Fig(d, tall) {
    const cols = [];
    const col = o => { const c = Object.assign({ x: 20, W: 300, H: 30, G: 8, y: 14, N: 0, unc: 0, done: 0, cutRow: -1, cutP: 0, cnt: 0, nums: 0, bund: 0, kind: 'given', tapRow: '', key: '', cap: 9, label: '' }, o); cols.push(c); return c; };
    function one(c) {
      const u = c.W / d, rows = Math.ceil(c.N / d), show = Math.min(rows, c.cap), mine = c.kind === 'mine'; let h = '';
      for (let i = 0; i < show; i++) {
        const y = c.y + i * (c.H + c.G), k = Math.min(d, c.N - i * d), mid = y + c.H / 2 + 6; let g = '';
        if (k < d) g += R(c.x, y, c.W, c.H, C.paper, { s: C.strong, sw: 1.5, dash: '5 5' });
        if (i >= c.done && i < c.unc) {
          g += R(c.x, y, c.W, c.H, C.given);
          if (i === c.cutRow) for (let j = 1; j < d; j++) g += L(c.x + u * j, y + 2, c.x + u * j, y + 2 + (c.H - 4) * c.cutP, { s: C.paper, sw: 2.5 });
          else g += T(c.x + c.W / 2, mid, '통째', { z: c.H < 26 ? 13 : 16, c: C.paper });
        } else for (let j = 0; j < k; j++) {
          const idx = i * d + j, on = idx < c.cnt;
          g += R(c.x + u * j, y, u, c.H, mine ? C.badSoft : on ? C.ask : C.given, { s: mine ? C.bad : C.ink, sw: 2 });
          if ((on || idx < c.nums) && u >= 26) g += T(c.x + u * (j + .5), mid, idx + 1, { z: u < 34 ? 14 : 17, b: 800, c: C.paper });
        }
        if (i < c.bund) g += R(c.x, y, c.W, c.H, 'none', { sw: 5 }) + R(c.x + c.W / 2 - 36, y + 4, 72, c.H - 8, C.paper, { s: 'none', rx: 11 }) + T(c.x + c.W / 2, mid, '통째 1', { z: 15, b: 800 });
        const key = c.tapRow === 'w' && i >= c.done && i < c.unc ? 'w' : c.tapRow === 'r' && k === d && i >= c.bund ? 'r' : '';
        h += key ? `<g class="tap" data-k="${key}" role="button" aria-label="${key === 'w' ? '통째 막대 자르기' : '통째로 묶기'}">${g}</g>` : g;
      }
      if (rows > show) h += T(c.x + c.W / 2, c.y + show * (c.H + c.G) + 12, '⋮ 조각이 더 있어요', { z: 14, c: mine ? C.bad : C.soft });
      if (c.label) h += T(c.x + c.W / 2, c.y - 9, c.label, { z: 14, c: mine ? C.bad : C.soft });
      return c.key ? `<g class="tap" data-k="${c.key}">${h}<rect x="${c.x - 6}" y="0" width="${c.W + 12}" height="${tall}" fill="transparent"/></g>` : h;
    }
    const draw = () => fig(cols.map(one).join(''), tall);
    /* 안 자른 통째 한 줄을 조각으로 자르기 */
    async function cut(c) { if (c.done >= c.unc) return; c.cutRow = c.done; await tween(0, 1, 520, v => { c.cutP = v; draw(); }); c.done++; c.cutRow = -1; draw(); }
    async function cutAll(c) { while (c.done < c.unc) await cut(c); }
    /* 조각을 하나씩 놓기(내 답) */
    async function lay(c, k) { const m = Math.min(k, c.cap * d + 1); for (let i = 1; i <= m; i++) { c.N = i; draw(); await wait(Math.max(24, 520 / m)); } c.N = k; draw(); }
    return { col, draw, cut, cutAll, lay };
  }
  const tallOf = (rows, H = 30, G = 8, y = 14) => y + rows * (H + G) + 6;
  /* 두 기둥 가운데 조각이 더 많은 쪽 누르기 */
  async function more(key, d) {
    hint('조각이 더 많은 쪽을 눌러요'); want(key);
    while (await tap(['part', 'mine']) !== key) say(`한 줄에 ${d}조각씩이에요.<br>줄이 더 많은 쪽을 눌러요.`);
    hint('');
  }
  /* 다 찬 줄을 눌러 통째로 묶기 */
  async function bundle(f, c, w) { c.tapRow = 'r'; f.draw(); hint('조각이 다 찬 줄을 눌러요'); want('r'); for (let i = 0; i < w; i++) { await tap(['r']); c.bund++; f.draw(); } c.tapRow = ''; f.draw(); hint(''); }
  /* 통째 하나가 몇 조각인지 넣기. 틀리면 한 줄을 잘라 번호를 붙여요 */
  async function unit(f, c, d) {
    say(`통째 하나는 ${F(1, d)} 조각<br>몇 개인가요?`); mean(eqn('통째 1개', '=', box('u'), '조각')); want(d);
    await fill('u', d, () => {
      if (c.done) { c.nums = d; f.draw(); say('번호를 붙였어요.<br>통째 하나의 마지막 번호를 봐요.'); }
      else { say('통째 하나를 잘라 봤어요.<br>조각을 세어 볼까요?'); f.cut(c).then(() => { c.nums = d; f.draw(); }); }
    });
    c.nums = 0; await f.cutAll(c);
  }

  /* ── ① 첫날 ── */
  /* 돈: p = 천 원이 500원 두 개로 펼쳐진 만큼(0 = 아직 천 원), cnt = 센 개수 */
  function money(p, cnt = 0) {
    const coin = (cx, i) => `<circle cx="${cx.toFixed(1)}" cy="62" r="27" fill="${i < cnt ? C.ask : C.tint}" stroke="${i < cnt ? C.ink : C.given}" stroke-width="2.5"/>` + T(cx, 68, i < cnt ? i + 1 : '500', { z: i < cnt ? 22 : 15, b: 800, c: i < cnt ? C.paper : C.given });
    let h = '';
    for (let i = 0; i < 2; i++) h += p ? coin(14 + 132 * i + 30 + 60 * p, i * 2 + 1) + coin(14 + 132 * i + 30, i * 2)
      : `<g class="tap" data-k="bill" role="button" aria-label="천 원">${R(14 + 132 * i, 34, 120, 56, C.given, { rx: 8 })}${T(74 + 132 * i, 69, '천 원', { z: 18, b: 800, c: C.paper })}</g>`;
    fig(h + coin(308, 4), 124);
  }
  const breakBills = () => tween(0.02, 1, 700, v => money(v));

  async function first(goT) {
    css();
    /* 돈: 큰 돈 하나는 작은 돈 여러 개 */
    bar(0); money(0); say('천 원 2장과 500원 1개가 있어요.<br>500원짜리로 바꾸면 모두 몇 개일까요?'); mean(eqn('500원', box('a'), '개')); want(5);
    let broke = false;
    await fill('a', 5, m => {
      if (m === 1) say('천 원 한 장은<br>500원 몇 개와 같을까요?');
      else { say('천 원을 500원으로 바꿨어요.<br>500원이 모두 몇 개인가요?'); if (!broke) { broke = true; breakBills(); } }
    });
    if (!broke) { say('맞아요, 5개예요.<br>천 원을 눌러 500원으로 바꿔 봐요.'); hint('천 원을 눌러요'); want('bill'); await tap(['bill']); hint(''); await breakBills(); }
    hint(''); for (let i = 1; i <= 5; i++) { money(1, i); await wait(160); }
    mean(eqn('2개', '+', '2개', '+', '1개', '=', '<span class="ans">5개</span>')); say('천 원 한 장은 500원 2개예요.<br>작은 돈으로 바꾸니 셀 수 있어요.'); note('큰 것 하나 = 작은 것 여러 개'); await next();

    /* 짐작: 아직 배우지 않았으니 틀려도 괜찮고, 뒤에서 이 답을 조각으로 놓아 봐요 */
    bar(1); note(''); const third = F(1, 3), A = MX(1, 2, 3, 'given');
    let f = Fig(3, tallOf(2)), c = f.col({ N: 5, unc: 1 }); f.draw();
    say(`통째 1개와 ${third} 조각 2개예요.<br>${third} 조각으로 모두 몇 개일지 짐작해요.`); mean(eqn(A, '=', F(box('g'), 3))); want(12);
    at('g').classList.add('now'); const g = await num(s => { at('g').textContent = s; }, 2, { skip: '모르겠어요' });

    /* 통째를 잘라서 하나씩 세기 */
    bar(2); mean(eqn(A, '=', '?')); say('통째는 아직 안 잘랐어요.<br>통째 막대를 눌러 잘라 봐요.'); c.tapRow = 'w'; f.draw(); hint('통째 막대를 눌러요'); want('w');
    await tap(['w']); hint(''); c.tapRow = ''; await f.cut(c);
    await unit(f, c, 3);
    say('이제 모두 같은 조각이에요.<br>조각을 하나씩 눌러 세어요.'); mean(eqn(A, '=', F('<span data-m="sn">0</span>', 3, 'ans'))); c.key = 'row'; f.draw(); hint('조각을 눌러 세어요'); want('row');
    for (let i = 1; i <= 5; i++) { await tap(['row']); c.cnt = i; f.draw(); set('sn', i); }
    c.key = ''; f.draw(); hint(''); await wait(350);
    say(`${third} 조각이 5개라서 ${F(5, 3)}예요.<br>돈을 바꿔 센 것과 똑같아요.`); note('통째 하나 = 분모만큼 조각'); await next();

    /* 놓아 보기: 내가 짐작한 답 → 통째 수와 분자를 이어 쓴 답 */
    bar(3); note(''); mean(eqn(A, '=', F(5, 3, 'ans')));
    const put = async (k, who) => {
      const f2 = Fig(3, 232), o = { W: 150, H: 22, G: 6, y: 30 }; f2.col(Object.assign({ x: 12, N: 5, label: '통째 1개와 2조각', key: 'part' }, o));
      const b = f2.col(Object.assign({ x: 178, kind: 'mine', label: who, key: 'mine', cap: 6 }, o)); await f2.lay(b, k);
    };
    if (g === 5) { say('짐작이 딱 맞았어요!<br>이런 답은 어떨지도 볼까요?'); await next(); }
    else if (g && g !== 12) {
      await put(g, '내 짐작'); say(`짐작한 ${F(g, 3)}${jo(g, '은', '는')} 조각이 ${g}개예요.<br>조각이 더 많은 쪽을 눌러요.`); await more(g > 5 ? 'mine' : 'part', 3);
      say(`맞아요, 짐작이 ${g < 5 ? '모자랐어요' : '넘쳤어요'}.<br>진짜는 5조각, ${F(5, 3)}예요.`); await next();
    }
    await put(12, g === 12 ? '내 짐작' : '이어 쓴 답'); say(`${g === 12 ? '짐작한' : '1과 2를 이어 쓴'} ${F(12, 3)}를 놓아 봤어요.<br>조각이 더 많은 쪽을 눌러요.`); await more('mine', 3);
    say('맞아요, 12조각이면 통째가 4개예요.<br>통째 1개와 2조각이 아니에요.'); note('이어 쓰지 말고 조각을 세요'); await next('혼자 해 보기');

    /* 혼자: 통째 하나의 조각 수 → 통째 모두 → 남은 조각까지 */
    bar(4); note(''); f = Fig(4, tallOf(3)); c = f.col({ N: 9, unc: 2 }); f.draw();
    await unit(f, c, 4);
    say('통째 2개는<br>모두 몇 조각인가요?'); mean(eqn('통째 2개', '=', box('v'), '조각')); want(8);
    await fill('v', 8, () => { c.nums = 8; f.draw(); say('번호를 붙였어요.<br>통째 2개의 마지막 번호를 봐요.'); });
    c.nums = 0; f.draw(); say('남은 1조각까지 더하면<br>모두 몇 조각인가요?'); mean(eqn(MX(2, 1, 4, 'given'), '=', F(box('s'), 4, 'ans'))); want(9);
    await fill('s', 9, m => { if (m > 1) { c.nums = 9; f.draw(); } say(m > 1 ? '번호를 붙였어요.<br>마지막 번호를 봐요.' : '8조각에 1조각을 더해요.'); });
    c.cnt = 9; f.draw(); say(`${F(9, 4)}, 맞았어요!<br>8조각에 1조각, 모두 9조각이에요.`); await next();

    /* 거꾸로: 조각을 분모만큼씩 묶으면 통째 */
    bar(5); f = Fig(3, tallOf(3)); c = f.col({ N: 7 }); f.draw();
    say(`거꾸로도 해 봐요. ${third} 조각이 7개예요.<br>3조각이 찬 줄을 눌러 통째로 묶어요.`); mean(eqn(F(7, 3, 'given'), '=', `<span class="mk-mx ans">${box('w')}${F(box('r'), 3)}</span>`));
    await bundle(f, c, 2);
    say('통째는 몇 개인가요?'); want(2); await fill('w', 2, () => say('굵은 테두리 하나가 통째예요.<br>몇 개인가요?'));
    say('남은 조각은 몇 개인가요?'); want(1); await fill('r', 1, () => say('묶지 못한 조각을 세어요.'));
    say(`통째 2개와 1조각,<br>${MS(2, 1, 3)}이에요.`); note('분모만큼 모이면 통째 하나'); await next();

    /* 남길 한 문장 */
    say('오늘 남길 한 문장이에요.');
    fig(R(20, 30, 126, 44, C.given) + T(83, 59, '통째', { z: 17, c: C.paper }) + T(170, 60, '→', { z: 24 }) + [0, 1, 2].map(i => R(194 + i * 42, 30, 42, 44, C.given)).join(''), 104);
    mean('<p class="big">통째 하나는<br>분모만큼 조각이에요</p>'); note('내일부터는 문제로 다시 만나요'); await next(goT + ' →');
  }

  /* ── ② 틀렸을 때 · 도움 ── */
  const badF = p => !p ? '?' : p.d ? F(p.n, p.d, 'bad') : `<span class="bad">${p.s}</span>`;
  const last = q => { if (!q.retry && !q.extra) note('비슷한 문제가 끝에 한 번 더 나와요'); return next('다음 문제 →'); };
  async function solve(q, v) {
    css(); bar(0); const m = q.mk;
    return m.ask === 'imp' ? toImp(q, m, v) : m.ask === 'cmp' ? compare(q, m) : toMix(q, m, v);
  }
  /* 대분수 → 가분수: 내 답을 조각으로 놓아 보고, 통째를 잘라 다시 세기 */
  async function toImp(q, m, v) {
    const { w, n, d } = m, N = total(m), A = MX(w, n, d, 'given');
    if (v != null) {
      const p = parse(v), k = pcs(m, p), sl = slip(m, p); mean(eqn(A, '=', badF(p)));
      if (!k) { const f0 = Fig(d, tallOf(w + 1)); f0.col({ N, unc: w }); f0.draw(); say('답이 달라요.<br>통째를 조각으로 바꿔 세어 볼까요?'); }
      else {
        const f2 = Fig(d, 30 + Math.max(w + 1, Math.min(7, Math.ceil(k / d))) * 28 + 8), o = { W: 150, H: 22, G: 6, y: 30 }; f2.col(Object.assign({ x: 12, N, unc: w, label: `통째 ${w}개와 ${n}조각` }, o));
        const b = f2.col(Object.assign({ x: 178, kind: 'mine', label: '내 답', cap: 6 }, o)); f2.draw();
        say('답이 달라요.<br>내 답을 조각으로 놓아 볼게요.'); await wait(900); await f2.lay(b, k); await wait(250);
        say(sl === 'concat' ? `${w}${jo(w, '과', '와')} ${n}${jo(n, '을', '를')} 이어 쓰면 ${k}조각이에요.<br>통째 ${w}개와 ${n}조각보다 훨씬 많아요.`
          : `내 답은 조각이 ${k}개예요.<br>통째 ${w}개와 ${n}조각보다 ${k < N ? '적어요' : '많아요'}.`);
      }
      await next('그림 보고 다시 풀기');
    }
    const f = Fig(d, tallOf(w + 1)), c = f.col({ N, unc: w }); f.draw();
    await unit(f, c, d);
    say('이제 모두 같은 조각이에요.<br>모두 몇 조각인가요?'); mean(eqn(A, '=', F(box('s'), d, 'ans'))); want(N);
    await fill('s', N, k => { if (k > 1) { c.nums = N; f.draw(); } say(k > 1 ? '번호를 붙였어요.<br>마지막 번호를 봐요.' : `한 줄에 ${d}조각씩 ${w}줄,<br>그리고 ${n}조각이에요.`); });
    c.cnt = N; f.draw(); say(`${N}조각이니까<br>답은 ${F(N, d)}${jo(N, '이에요', '예요')}.`); await last(q);
  }
  /* 가분수 → 대분수(□ · △ 묻기)와 '어디에 있을까요': 조각을 분모만큼씩 묶어 통째와 남은 조각 세기 */
  async function toMix(q, m, v) {
    const { w, n, d } = m, N = total(m), f = Fig(d, tallOf(w + 1)), c = f.col({ N }), x = +String(v), B = F(N, d, 'given'); f.draw();
    if (v != null) {
      const bad = `<span class="bad">${v}</span>`;
      mean(m.ask === 'mean' ? eqn(B, '=', '?') : eqn(B, '=', `<span class="mk-mx">${m.ask === 'w' ? bad : '□'}${F(m.ask === 'r' ? bad : '△', d)}</span>`));
      say(m.ask === 'w' && x > w ? `답이 달라요. 통째 ${x}개면<br>${x * d}조각이 있어야 해요.` : m.ask === 'w' && x >= 0 && x < w ? `답이 달라요. 통째 ${x}개를 묶어도<br>${d}조각이 넘게 남아요.`
        : m.ask === 'r' && x >= d ? `답이 달라요. ${x}조각이 남으면<br>한 번 더 묶을 수 있어요.` : '답이 달라요.<br>조각을 통째로 묶어 볼까요?');
      await next('그림 보고 다시 풀기');
    }
    say(`${F(1, d)} 조각이 ${N}개예요.<br>${d}조각이 찬 줄을 눌러 통째로 묶어요.`); mean(eqn(B, '=', `<span class="mk-mx ans">${box('w')}${F(box('r'), d)}</span>`));
    await bundle(f, c, w);
    say('통째는 몇 개인가요?'); want(w); await fill('w', w, () => say('굵은 테두리 하나가 통째예요.<br>몇 개인가요?'));
    say('남은 조각은 몇 개인가요?'); want(n); await fill('r', n, () => say('묶지 못한 조각을 세어요.'));
    say(m.ask === 'mean' ? `통째 ${w}개보다 많고 ${w + 1}개보다 적어요.<br>${w}${jo(w, '과', '와')} ${w + 1} 사이예요.` : `통째 ${w}개와 ${n}조각,<br>${MS(w, n, d)}${jo(n, '이에요', '예요')}.`); await last(q);
  }
  /* 크기 비교: 왼쪽 통째를 조각으로 바꿔 같은 조각끼리 견주기 */
  async function compare(q, m) {
    const { w, n, d, N2 } = m, N = total(m), f = Fig(d, 30 + 6 * 28 + 6), o = { W: 150, H: 22, G: 6, y: 30 };
    const a = f.col(Object.assign({ x: 12, N, unc: w, label: '왼쪽' }, o)), b = f.col(Object.assign({ x: 178, N: N2, label: `오른쪽 ${N2}조각` }, o)); f.draw();
    mean(eqn(MX(w, n, d, 'given'), '○', F(N2, d, 'given'))); say('답이 달라요.<br>왼쪽 통째를 조각으로 바꿔 볼게요.'); await wait(900); await f.cutAll(a);
    say('이제 같은 조각이에요.<br>왼쪽은 모두 몇 조각인가요?'); mean(eqn(MX(w, n, d, 'given'), '=', F(box('s'), d, 'given'))); want(N);
    await fill('s', N, () => say(`한 줄에 ${d}조각씩 ${w}줄,<br>그리고 ${n}조각이에요.`));
    if (N === N2) say(`왼쪽도 ${N}조각, 오른쪽도 ${N2}조각이에요.<br>둘은 같아요.`);
    else {
      a.key = 'part'; b.key = 'mine'; f.draw(); say(`왼쪽 ${N}조각, 오른쪽 ${N2}조각이에요.<br>조각이 더 많은 쪽을 눌러요.`); await more(N > N2 ? 'part' : 'mine', d);
      a.key = b.key = ''; f.draw(); say(`맞아요, ${N > N2 ? '왼쪽' : '오른쪽'}이 커요.<br>같은 조각으로 바꾸면 견줄 수 있어요.`);
    }
    await last(q);
  }

  HG_SEE.add('mixed', { nm: '대분수와 가분수', beats: 6, fig: '돈과 분수 막대 그림', model: 'bar', make: 1, run: first, solve });
})();
