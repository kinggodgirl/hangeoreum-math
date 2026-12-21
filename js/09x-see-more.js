/* ───────── 🦉 그림으로 먼저 보기 — 장면 여덟 개 더 (T263, 선생님 2026-12-21 "1순위들 다 넣어줘") ─────────
   기초 연산 칸: 분수 나누기 · 분수 곱하기 · 분수와 소수 바꾸기 · 대분수와 가분수 · 부호가 있는 뺄셈 · 나머지가 있는 나눗셈 · 10 만들기 · 받아올림.
   틀과 도구(ctl)는 js/09x-see.js. 장면마다: 학생이 눌러 그림을 바꾸고 → 먼저 예상하고 → 그림이 까닭을 보여 주고 → 그림 아래 큰 식.
   말은 AI 추측 · 선생님 말투 검토 전. 기록(DB)은 쓰지 않아요.
   그림 약속(T264): 분수 = 막대 · 소수 = 100칸 모눈 · 부호 = 수직선 · 자연수 = 구슬과 수 모형. 장면마다 model과 why(끝에서 '왜 그럴까요?' 고르기)를 줘요. */
(() => {
  if (typeof HG_SEE !== 'object' || typeof HG_SEE.add !== 'function') return;
  /* ── 화면 없는 함수 ── */
  /* n개를 d개씩 묶으면: 몫 q, 나머지 r */
  function groups(n, d) { return { q: Math.floor(n / d), r: n % d }; }
  /* a + b에서 10 만들기: a가 10이 되려면 need, b에서 쓰고 남은 rest */
  function tenSplit(a, b) { const need = 10 - a; return { need, rest: b - need, sum: a + b }; }
  /* 두 자리 덧셈 받아올림: 일의 자리 합 ones, 올린 뒤 남는 일 모형 left, 십 모형 수 tens */
  function carry(a, b) { const ones = a % 10 + b % 10, up = ones >= 10 ? 1 : 0; return { ones, up, left: ones - 10 * up, tens: Math.floor(a / 10) + Math.floor(b / 10) + up, sum: a + b }; }
  /* 가분수 n/d → 통째 w개와 남은 조각 r */
  function mixedOf(n, d) { return { w: Math.floor(n / d), r: n % d }; }
  const sp = (k, cls, t, hid) => `<span class="${cls || ''}${hid ? ' hid' : ''}" data-s="${k}">${t}</span>`;
  const showAll = (c, ks) => ks.forEach(k => { const x = c.part(k); if (x && x.classList.contains('hid')) { x.classList.remove('hid'); x.classList.add('mv-roll'); } });
  const dot = (x, y, fill, C, r) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r || 9}" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>`;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ───── 분수 나누기: 2분의 1 ÷ 8분의 1 ───── */
  HG_SEE.add('fracdiv', { nm: '분수 나누기', beats: 2, fig: '막대 그림', model: 'bar', why: { q: '왜 2분의 1보다 큰 수가 나왔을까요?', opts: ['작은 조각이 여러 번 들어가서', '나누면 늘 커져서'], ans: 0, ok: '1보다 작은 조각으로 나누면 여러 번 들어가요.' }, run(c) {
    const { M, C } = c, X = 30, W = 280, H = 60, Y = 60;
    const S = { cut: 0, n: 0 }; let beat = 0, busy = false, done = false;
    const draw = () => {
      if (!c.live()) return;
      let h = `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#fff"/><rect x="${X}" y="${Y}" width="${W / 2}" height="${H}" fill="${C.ask}"/>`;
      for (let i = 1; i < 8; i++) { const len = i === 4 ? H : H * S.cut; if (len > 0) h += `<line x1="${X + W / 8 * i}" y1="${Y}" x2="${X + W / 8 * i}" y2="${(Y + len).toFixed(2)}" stroke="${C.ink}" stroke-width="2.5"/>`; }
      for (let i = 0; i < S.n; i++) h += `<text x="${X + W / 8 * (i + 0.5)}" y="${Y + H / 2 + 8}" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${i + 1}</text>`;
      c.fig(h + `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
    };
    function start(b) {
      beat = b; busy = false; done = false; c.bar(b);
      if (b === 0) {
        S.cut = 0; S.n = 0; draw(); c.note('');
        c.mean(c.fr('a', 1, 2) + '<span>÷</span>' + c.fr('b', 1, 8) + sp('eq', '', '=', 1) + sp('ans', 'ans', '4', 1));
        c.say('2분의 1 안에 8분의 1이 몇 번 들어갈까요? 막대를 눌러 나눠 보세요.');
        c.wait('막대를 누르면 나뉘어요');
      } else { c.say('2분의 1 ÷ 8분의 1은 2분의 1보다 클까요, 작을까요?'); c.ask('작아요', '커요', pick); }
    }
    async function pick(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 1 ? '좋아요. 몇 번 들어가는지 세어 볼게요.' : '나누면 늘 작아질까요? 몇 번 들어가는지 세어 볼게요.');
      await M.wait(900);
      for (let i = 1; i <= 4; i++) { if (!c.live()) return; S.n = i; draw(); await M.wait(450); }
      if (!c.live()) return;
      showAll(c, ['eq', 'ans']); c.note('작은 조각으로 나누면 여러 번 들어가요');
      c.say('8분의 1이 4번 들어가요. 그래서 4예요. 2분의 1 × 8과 같아요.');
      done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0) return; busy = true;
      await M.tween(0, 1, 600, v => { S.cut = v; draw(); }); if (!c.live()) return;
      c.say('8분의 1 조각으로 나눴어요.'); done = true; busy = false; c.next(() => start(1));
    };
    start(0);
  } });

  /* ───── 분수 곱하기: 3분의 1 × 12 (12칸 막대를 셋으로) ───── */
HG_SEE.add('frac', { nm: '분수 곱하기', beats: 2, fig: '막대 그림', model: 'bar', why: { q: '3분의 1 × 12는 왜 12보다 작을까요?', opts: ['곱하면 늘 작아져서', '셋으로 나눈 한 도막이라서'], ans: 1, ok: '3분의 1 × 는 셋으로 나눈 것 중 하나예요.' }, run(c) {
    const { M, C } = c, CW = 22, H = 56, Y = 62, GAP = 16, X0 = (340 - 12 * CW) / 2, S = { t: 0, on: 0 }; let beat = 0, busy = false, done = false;
    const draw = () => {
      if (!c.live()) return; let h = '';
      for (let g = 0; g < 3; g++) {
        const x = X0 + g * 4 * CW + (g - 1) * GAP * S.t, col = g === 0 && S.on ? C.ask : C.given;
        h += `<rect x="${x.toFixed(2)}" y="${Y}" width="${4 * CW}" height="${H}" fill="${col}"/>`;
        for (let k = 1; k < 4; k++) h += `<line x1="${(x + k * CW).toFixed(2)}" y1="${Y}" x2="${(x + k * CW).toFixed(2)}" y2="${Y + H}" stroke="#fff" stroke-width="1.5"/>`;
        h += `<rect x="${x.toFixed(2)}" y="${Y}" width="${4 * CW}" height="${H}" fill="none" stroke="${C.ink}" stroke-width="${g === 0 && S.on ? 4 : 2.5}"/>`;
      }
      c.fig(h);
    };
    function start(b) {
      beat = b; busy = false; done = false; c.bar(b);
      if (b === 0) {
        S.t = 0; S.on = 0; draw(); c.note('');
        c.mean(sp('a', 'given', '⅓ × 12') + sp('b', '', '= 12 ÷ 3', 1) + sp('eq', '', '=', 1) + sp('ans', 'ans', '4', 1));
        c.say('12칸짜리 막대예요. 막대를 눌러 셋으로 똑같이 나눠 보세요.');
        c.wait('막대를 누르면 나뉘어요');
      } else { c.say('3분의 1 × 12는 얼마일까요?'); c.ask('4', '36', pick); }
    }
    async function pick(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 0 ? '맞아요. 세 도막 중 한 도막이에요.' : '3을 곱한 게 아니에요. 세 도막 중 한 도막만 봐요.');
      await M.wait(900); if (!c.live()) return;
      S.on = 1; draw(); showAll(c, ['eq', 'ans']); c.note('⅓ × 는 ÷ 3과 같아요');
      c.say('3분의 1 × 12는 세 도막 중 한 도막, 4칸이에요.');
      done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0) return; busy = true;
      await M.tween(0, 1, 800, v => { S.t = v; draw(); }); if (!c.live()) return;
      showAll(c, ['b']); c.say('똑같이 세 도막이 됐어요. 한 도막은 4칸이에요.'); done = true; busy = false; c.next(() => start(1));
    };
    start(0);
  } });

  /* ───── 분수와 소수 바꾸기: 4분의 1 = 0.25 ───── */
  HG_SEE.add('fdconv', { nm: '분수와 소수 바꾸기', beats: 2, fig: '모눈 그림', model: 'grid', why: { q: '4분의 1은 왜 0.4가 아닐까요?', opts: ['100칸 중 25칸이라서', '분모가 4라서'], ans: 0, ok: '0.4는 100칸 중 40칸이에요. 4분의 1은 25칸이에요.' }, run(c) {
    const { M, C } = c, X = 90, Y = 20, W = 160, S = { cut: 0, fill: 0, grid: 0 }; let beat = 0, busy = false, done = false;
    const draw = () => {
      if (!c.live()) return;
      let h = `<rect x="${X}" y="${Y}" width="${W}" height="${W}" fill="#fff"/>`;
      if (S.fill > 0) h += `<rect x="${X}" y="${Y}" width="${W / 2}" height="${(W / 2 * S.fill).toFixed(2)}" fill="${C.ask}"/>`;
      if (S.grid > 0) for (let i = 1; i < 10; i++) if (i !== 5) { const d = W / 10 * i, len = (W * S.grid).toFixed(2); h += `<line x1="${X + d}" y1="${Y}" x2="${X + d}" y2="${Y + +len}" stroke="${C.ink}" stroke-width="1"/><line x1="${X}" y1="${Y + d}" x2="${X + +len}" y2="${Y + d}" stroke="${C.ink}" stroke-width="1"/>`; }
      const v = Math.min(1, S.cut), w = Math.max(0, S.cut - 1);
      if (v > 0) h += `<line x1="${X + W / 2}" y1="${Y}" x2="${X + W / 2}" y2="${(Y + W * v).toFixed(2)}" stroke="${C.ink}" stroke-width="3"/>`;
      if (w > 0) h += `<line x1="${X}" y1="${Y + W / 2}" x2="${(X + W * w).toFixed(2)}" y2="${Y + W / 2}" stroke="${C.ink}" stroke-width="3"/>`;
      c.fig(h + `<rect x="${X}" y="${Y}" width="${W}" height="${W}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
    };
    function start(b) {
      beat = b; busy = false; done = false; c.bar(b);
      if (b === 0) {
        Object.assign(S, { cut: 0, fill: 0, grid: 0 }); draw(); c.note('');
        c.mean(c.fr('a', 1, 4) + sp('eq1', '', '=', 1) + `<span class="hid" data-s="mid">${c.fr('m', 25, 100)}</span>` + sp('eq2', '', '=', 1) + sp('ans', 'ans', '0.25', 1));
        c.say('네모 하나를 똑같이 4칸으로 나누고 한 칸을 칠할게요. 네모를 눌러 보세요.');
        c.wait('네모를 누르면 나뉘어요');
      } else { c.say('4분의 1을 소수로 쓰면 얼마일까요?'); c.ask('0.4', '0.25', pick); }
    }
    async function pick(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 1 ? '좋아요. 100칸으로 나눠서 확인해 볼게요.' : '분모 4를 그대로 쓴 건 아닐까요? 100칸으로 나눠 볼게요.');
      await M.wait(900); if (!c.live()) return;
      await M.tween(0, 1, 900, v => { S.grid = v; draw(); }); if (!c.live()) return;
      showAll(c, ['eq1', 'mid', 'eq2', 'ans']); c.note('분모를 100으로 만들면 소수가 보여요');
      c.say('전체는 100칸, 칠한 칸은 25칸이에요. 100분의 25, 0.25예요.');
      done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0) return; busy = true;
      await M.tween(0, 2, 800, v => { S.cut = v; draw(); });
      await M.tween(0, 1, 450, v => { S.fill = v; draw(); }); if (!c.live()) return;
      c.say('4칸 중 1칸, 4분의 1이에요.'); done = true; busy = false; c.next(() => start(1));
    };
    start(0);
  } });

  /* ───── 대분수와 가분수: 3분의 7 = 2와 3분의 1 ───── */
  HG_SEE.add('mixed', { nm: '대분수와 가분수', beats: 2, fig: '막대 그림', model: 'bar', why: { q: '통째가 왜 2개일까요?', opts: ['7이 2보다 커서', '3조각이 통째 하나라서'], ans: 1, ok: '3조각씩 모으면 통째 2개, 1조각이 남아요.' }, run(c) {
    const { M, C } = c, X = 40, W = 260, H = 38, YS = [18, 76, 134], S = { f: [0, 0, 0, 0, 0, 0, 0], n: 0, whole: 0 }; let beat = 0, busy = false, done = false;
    const draw = () => {
      if (!c.live()) return; let h = '';
      YS.forEach((y, k) => {
        h += `<rect x="${X}" y="${y}" width="${W}" height="${H}" fill="#fff"/>`;
        for (let j = 0; j < 3; j++) { const f = S.f[k * 3 + j] || 0; if (f > 0) h += `<rect x="${(X + W / 3 * j).toFixed(2)}" y="${y}" width="${(W / 3 * f).toFixed(2)}" height="${H}" fill="${C.ask}"/>`; }
        for (let j = 1; j < 3; j++) h += `<line x1="${(X + W / 3 * j).toFixed(2)}" y1="${y}" x2="${(X + W / 3 * j).toFixed(2)}" y2="${y + H}" stroke="${C.ink}" stroke-width="2.5"/>`;
        h += `<rect x="${X}" y="${y}" width="${W}" height="${H}" fill="none" stroke="${C.ink}" stroke-width="${S.whole && k < 2 ? 5 : 3}"/>`;
        if (S.whole && k < 2) h += `<rect x="${X + W / 2 - 38}" y="${y + 6}" width="76" height="${H - 12}" rx="13" fill="#fff"/><text x="${X + W / 2}" y="${y + H / 2 + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="${C.ink}">통째 1</text>`;
      });
      c.fig(h);
    };
    function start(b) {
      beat = b; busy = false; done = false; c.bar(b);
      if (b === 0) {
        Object.assign(S, { f: [0, 0, 0, 0, 0, 0, 0], n: 0, whole: 0 }); draw(); c.note('');
        c.mean(c.fr('a', 0, 3) + sp('eq', '', '=', 1) + sp('w', 'ans', '2', 1) + `<span class="hid" data-s="r">${c.fr('r', 1, 3)}</span>`);
        c.say('3분의 1 조각을 7개 모아 볼게요. 그림을 눌러 한 조각씩 칠해 보세요.');
        c.wait('그림을 누르면 한 조각씩 칠해져요');
      } else { c.say('3분의 7을 대분수로 쓰면 어떻게 될까요?'); c.ask('2와 3분의 1', '7과 3분의 1', pick); }
    }
    async function pick(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 0 ? '맞아요. 통째로 몇 개인지 볼게요.' : '7은 조각 수예요. 통째로 몇 개인지 볼게요.');
      await M.wait(900); if (!c.live()) return;
      const m = mixedOf(7, 3); S.whole = 1; draw(); showAll(c, ['eq', 'w', 'r']); c.note('통째 하나 = 3조각');
      c.say(`통째 ${m.w}개와 남은 ${m.r}조각이에요. 2와 3분의 1이에요.`);
      done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0) return; busy = true;
      const i = S.n; S.n++; c.set('an', S.n);
      await M.tween(0, 1, 380, v => { S.f[i] = v; draw(); }); if (!c.live()) return;
      if (S.n === 7) { c.say('7조각, 3분의 7이에요.'); done = true; c.next(() => start(1)); }
      else if (S.n % 3 === 0) c.say(`3조각이 모이면 통째 하나예요. 지금 통째 ${S.n / 3}개예요.`);
      busy = false;
    };
    start(0);
  } });

  /* ───── 나머지가 있는 나눗셈: 14 ÷ 4 ───── */
  HG_SEE.add('divr', { nm: '나머지가 있는 나눗셈', beats: 2, fig: '구슬 그림', model: 'count', why: { q: '나머지는 왜 4보다 작을까요?', opts: ['4개면 한 묶음을 더 만들어서', '나머지는 늘 2라서'], ans: 0, ok: '4개가 남으면 한 묶음을 더 만들 수 있어요.' }, run(c) {
    const { M, C } = c, N = 14, D = 4, G = groups(N, D), S = { t: [0, 0, 0], g: 0, rest: 0 }; let beat = 0, busy = false, done = false;
    const from = i => [27 + i * 22, 50], to = i => { const g = Math.floor(i / D), j = i % D; return [45 + g * 104 + j * 22, 140]; };
    const draw = () => {
      if (!c.live()) return; let h = '';
      for (let g = 0; g < G.q; g++) if (S.t[g] >= 1) h += `<rect x="${30 + g * 104}" y="122" width="96" height="36" rx="18" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
      for (let i = 0; i < N; i++) { const g = Math.floor(i / D), a = from(i), b = to(i), t = g < G.q ? S.t[g] : 0; h += dot(lerp(a[0], b[0], t), lerp(a[1], b[1], t), g >= G.q && S.rest ? C.ask : C.given, C); }
      c.fig(h);
    };
    function start(b) {
      beat = b; busy = false; done = false; c.bar(b);
      if (b === 0) {
        Object.assign(S, { t: [0, 0, 0], g: 0, rest: 0 }); draw(); c.note('');
        c.mean(sp('a', 'given', `${N} ÷ ${D}`) + sp('eq', '', '=', 1) + sp('q', '', String(G.q), 1) + sp('dots', '', '···', 1) + sp('ans', 'ans', String(G.r), 1));
        c.say(`구슬 ${N}개를 ${D}개씩 묶어 볼게요. 구슬을 눌러 한 묶음씩 만들어 보세요.`);
        c.wait(`구슬을 누르면 ${D}개씩 묶여요`);
      } else { c.say(`${N} ÷ ${D}의 몫과 나머지는 얼마일까요?`); c.ask(`몫 ${G.q}, 나머지 ${G.r}`, `몫 ${G.q - 1}, 나머지 ${G.r + D}`, pick); }
    }
    async function pick(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 0 ? '맞아요. 묶음 수가 몫, 남은 구슬이 나머지예요.' : `남은 구슬이 ${G.r + D}개라면 ${D}개 묶음을 하나 더 만들 수 있어요.`);
      await M.wait(1100); if (!c.live()) return;
      S.rest = 1; draw(); showAll(c, ['eq', 'q', 'dots', 'ans']); c.note(`나머지는 나누는 수 ${D}보다 작아요`);
      c.say(`${G.q}묶음을 만들고 ${G.r}개가 남아요. 몫 ${G.q}, 나머지 ${G.r}예요.`);
      done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0) return; busy = true;
      const g = S.g; S.g++;
      await M.tween(0, 1, 520, v => { S.t[g] = v; draw(); }); if (!c.live()) return;
      if (S.g === G.q) { c.say(`${G.q}묶음을 만들었어요. 남은 ${G.r}개로는 ${D}개 묶음을 못 만들어요.`); done = true; c.next(() => start(1)); }
      else c.wait(`${S.g}묶음 만들었어요`);
      busy = false;
    };
    start(0);
  } });

  /* ───── 덧셈 (10 만들기): 8 + 5 ───── */
  HG_SEE.add('add', { nm: '10 만들어 더하기', beats: 2, fig: '10칸 틀', model: 'count', why: { q: '왜 10을 먼저 만들까요?', opts: ['8이 5보다 커서', '10과 몇은 바로 보여서'], ans: 1, ok: '10 + 3처럼 10과 몇은 바로 알 수 있어요.' }, run(c) {
    const { M, C } = c, A = 8, B = 5, T = tenSplit(A, B), X = 70, Y = 22, CW = 40, S = { m: [0, 0], n: 0 }; let beat = 0, phase = 0, busy = false, done = false;
    const cell = i => [X + (i % 5) * CW + CW / 2, Y + Math.floor(i / 5) * CW + CW / 2], low = j => [X + 20 + j * 40, 158];
    const draw = () => {
      if (!c.live()) return; const full = S.n >= T.need && S.m[T.need - 1] >= 1;
      let h = `<rect x="${X}" y="${Y}" width="${CW * 5}" height="${CW * 2}" fill="#fff"/>`;
      for (let i = 1; i < 5; i++) h += `<line x1="${X + CW * i}" y1="${Y}" x2="${X + CW * i}" y2="${Y + CW * 2}" stroke="${C.ink}" stroke-width="1.5"/>`;
      h += `<line x1="${X}" y1="${Y + CW}" x2="${X + CW * 5}" y2="${Y + CW}" stroke="${C.ink}" stroke-width="1.5"/><rect x="${X}" y="${Y}" width="${CW * 5}" height="${CW * 2}" fill="none" stroke="${C.ink}" stroke-width="${full ? 5 : 3}"/>`;
      for (let i = 0; i < A; i++) { const p = cell(i); h += dot(p[0], p[1], C.given, C, 13); }
      for (let j = 0; j < B; j++) { const a = low(j), b = j < T.need ? cell(A + j) : a, t = j < T.need ? S.m[j] : 0; h += dot(lerp(a[0], b[0], t), lerp(a[1], b[1], t), C.given, C, 13); }
      c.fig(h);
    };
    function start(b) {
      beat = b; busy = false; done = false; phase = 0; c.bar(b);
      if (b === 0) {
        Object.assign(S, { m: [0, 0], n: 0 }); draw(); c.note('');
        c.mean(sp('a', 'given', `${A} + ${B}`) + sp('b', '', `= 10 + ${T.rest}`, 1) + sp('eq', '', '=', 1) + sp('ans', 'ans', String(T.sum), 1));
        c.say(`틀에 ${A}개가 있어요. 10이 되려면 몇 개가 더 필요할까요?`);
        c.ask(`${T.need}개`, `${B}개`, pick0);
      } else { c.say(`10과 ${T.rest}, 모두 얼마일까요?`); c.ask(String(T.sum), String(T.sum + 2), pick1); }
    }
    async function pick0(k, btn) {
      if (busy || phase) return; busy = true; btn.classList.add('on');
      c.say(k === 0 ? `맞아요. 아래 구슬을 눌러 빈칸 ${T.need}개를 채워 보세요.` : `빈칸은 ${T.need}개예요. 아래 구슬을 눌러 채워 보세요.`);
      await M.wait(500); if (!c.live()) return; phase = 1; busy = false; c.wait('아래 구슬을 누르면 틀로 올라가요');
    }
    async function pick1(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 0 ? `맞아요. 10과 ${T.rest}이라서 ${T.sum}이에요.` : `10에 ${T.rest}을 더해요. ${T.sum}이에요.`);
      await M.wait(600); if (!c.live()) return;
      showAll(c, ['eq', 'ans']); c.note('10을 먼저 만들면 쉬워요'); done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0 || phase !== 1) return; busy = true;
      const j = S.n; S.n++;
      await M.tween(0, 1, 480, v => { S.m[j] = v; draw(); }); if (!c.live()) return; draw();
      if (S.n === T.need) { showAll(c, ['b']); c.say(`10이 됐어요. 아래에 ${T.rest}개가 남았어요.`); done = true; c.next(() => start(1)); }
      busy = false;
    };
    start(0);
  } });

  /* ───── 두 자리 덧셈 (받아올림): 27 + 15 ───── */
  HG_SEE.add('add2', { nm: '받아올림', beats: 2, fig: '수 모형', model: 'count', why: { q: '일 모형 10개는 왜 옮겼을까요?', opts: ['십 모형 1개와 같아서', '일 모형이 너무 많아서'], ans: 0, ok: '일 모형 10개는 십 모형 1개와 같아요.' }, run(c) {
    const { M, C } = c, A = 27, B = 15, K = carry(A, B), S = { g: 0, mv: 0 }; let beat = 0, busy = false, done = false;
    const TX = k => 44 + k * 22, RY = 40, RH = 80, U = 14;
    const unitFrom = i => i < 7 ? [176 + i * 20, 46] : [176 + (i - 7) * 20, 74];
    const draw = () => {
      if (!c.live()) return;
      let h = `<text x="88" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">십 모형</text><text x="246" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">일 모형</text><line x1="160" y1="8" x2="160" y2="170" stroke="${C.ink}" stroke-width="1.5"/>`;
      for (let k = 0; k < 3; k++) h += `<rect x="${TX(k)}" y="${RY}" width="${U}" height="${RH}" fill="${C.given}" stroke="${C.ink}" stroke-width="2"/>`;
      const sx = lerp(306, TX(3), S.mv);
      for (let i = 0; i < K.ones; i++) {
        const a = unitFrom(i);
        if (i < 10) { const x = lerp(a[0], sx, S.g), y = lerp(a[1], RY + i * (RH / 10), S.g), hh = lerp(U, RH / 10, S.g); h += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${U}" height="${hh.toFixed(2)}" fill="${C.given}" stroke="${C.ink}" stroke-width="${S.g >= 1 ? 1 : 2}"/>`; }
        else h += `<rect x="${a[0]}" y="${a[1]}" width="${U}" height="${U}" fill="${C.given}" stroke="${C.ink}" stroke-width="2"/>`;
      }
      if (S.g >= 1) h += `<rect x="${sx.toFixed(2)}" y="${RY}" width="${U}" height="${RH}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`;
      c.fig(h);
    };
    function start(b) {
      beat = b; busy = false; done = false; c.bar(b);
      if (b === 0) {
        S.g = 0; S.mv = 0; draw(); c.note('');
        c.mean(sp('a', 'given', `${A} + ${B}`) + sp('eq', '', '=', 1) + sp('ans', 'ans', String(K.sum), 1));
        c.say(`일 모형이 7개와 5개, 모두 ${K.ones}개예요. 일 모형을 눌러 10개를 모아 보세요.`);
        c.wait('일 모형을 누르면 10개가 모여요');
      } else { c.say(`${A} + ${B}는 얼마일까요?`); c.ask(String(K.sum), `${K.tens - 1}${K.ones}`, pick); }
    }
    async function pick(k, btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      c.say(k === 0 ? '맞아요. 모은 10개를 십 모형 자리로 올려 볼게요.' : `일의 자리에 ${K.ones}를 그대로 쓸 수 없어요. 모은 10개를 올려 볼게요.`);
      await M.wait(1000); if (!c.live()) return;
      await M.tween(0, 1, 900, v => { S.mv = v; draw(); }); if (!c.live()) return;
      showAll(c, ['eq', 'ans']); c.note('일 모형 10개는 십 모형 1개로 올려요');
      c.say(`십 모형 ${K.tens}개와 일 모형 ${K.left}개, ${K.sum}이에요.`);
      done = true; busy = false; c.end(() => start(0));
    }
    c.onTap = async () => {
      if (busy || done || beat !== 0) return; busy = true;
      await M.tween(0, 1, 900, v => { S.g = v; draw(); }); if (!c.live()) return; draw();
      c.say(`10개가 모여 십 모형 하나가 됐어요. 일 모형은 ${K.left}개 남았어요.`); done = true; busy = false; c.next(() => start(1));
    };
    start(0);
  } });

  /* ───── 부호가 있는 뺄셈: (+2) − (−3) ───── */
  HG_SEE.add('signsub', { nm: '부호가 있는 뺄셈', beats: 2, fig: '수직선', model: 'line', why: { q: '−3을 빼면 왜 오른쪽일까요?', opts: ['음수는 늘 오른쪽이라서', '더할 때의 반대쪽이라서'], ans: 1, ok: '−3을 더하면 왼쪽, 빼면 그 반대인 오른쪽이에요.' }, run(c) {
    const { M, C } = c, Y = 130, px = n => 170 + n * 24, S = { pos: 0, dot: 0, A: [], B: [] }; let beat = 0, phase = 0, busy = false, done = false;
    const arc = (h, hgt, col) => { const x0 = px(h.a), x1 = px(h.b); return `<path d="M${x0} ${Y}Q${(x0 + x1) / 2} ${Y - hgt} ${x1} ${Y}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="${h.p.toFixed(3)} 1"/>`; };
    const draw = () => {
      if (!c.live()) return;
      let h = `<line x1="${px(-6) - 12}" y1="${Y}" x2="${px(6) + 12}" y2="${Y}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
      for (let n = -6; n <= 6; n++) h += `<line x1="${px(n)}" y1="${Y - (n === 0 ? 9 : 6)}" x2="${px(n)}" y2="${Y + (n === 0 ? 9 : 6)}" stroke="${C.ink}" stroke-width="${n === 0 ? 3 : 2}"/><text x="${px(n)}" y="${Y + 28}" text-anchor="middle" font-size="14" font-weight="${n === 0 ? 800 : 500}" fill="${C.ink}">${n < 0 ? '−' + (-n) : n}</text>`;
      S.A.forEach(a => { if (a.p > 0.01) h += arc(a, 34, C.given); }); S.B.forEach(b => { if (b.p > 0.01) h += arc(b, 34, C.given); });
      c.fig(h + `<circle cx="${px(S.dot).toFixed(2)}" cy="${Y}" r="8" fill="${C.ask}" stroke="${C.ink}" stroke-width="2.5"/>`);
    };
    async function hop(list, dir) { const h = { a: S.pos, b: S.pos + dir, p: 0 }; list.push(h); S.pos += dir; await M.tween(0, 1, 380, v => { h.p = v; S.dot = h.a + (h.b - h.a) * v; draw(); }); }
    async function unhop(list) { const h = list.pop(); S.pos = h.a; await M.tween(1, 0, 220, v => { h.p = v; S.dot = h.a + (h.b - h.a) * v; draw(); }); }
    const cnt = n => c.wait(`${n}칸 뛰었어요`);
    function start(b) {
      beat = b; busy = false; done = false; phase = 0; c.bar(b);
      if (b === 0) {
        Object.assign(S, { pos: 0, dot: 0, A: [], B: [] }); draw(); c.note('');
        c.mean(sp('e1', 'given', '(+2)', 1) + sp('e2', '', '−', 1) + sp('e3', 'given', '(−3)', 1) + sp('e4', '', '=', 1) + sp('e5', 'ans', '+5', 1));
        c.show('e1'); c.say('0에서 시작해요. +2만큼 가 볼게요. 가고 싶은 쪽 수직선을 눌러 한 칸씩 뛰어 보세요.'); cnt(0);
      } else {
        c.show('e2'); c.show('e3');
        c.say('−3을 더하면 왼쪽으로 3칸이에요. 그럼 −3을 빼면 어느 쪽으로 뛸까요?');
        c.ask('왼쪽', '오른쪽', pick);
      }
    }
    async function pick(k, btn) {
      if (busy || phase) return; busy = true; btn.classList.add('on');
      c.say(k === 1 ? '맞아요. 빼기는 더하기의 반대쪽이에요. 오른쪽으로 3칸 뛰어 보세요.' : '빼기는 더하기의 반대쪽이에요. 오른쪽으로 3칸 뛰어 보세요.');
      await M.wait(500); if (!c.live()) return; phase = 1; busy = false; cnt(0);
    }
    c.onTap = async x => {
      if (busy || done || (beat === 1 && phase !== 1)) return;
      const dir = x >= px(S.dot) ? 1 : -1, list = beat === 0 ? S.A : S.B, need = beat === 0 ? 2 : 3, act = HG_SEE.hopAct(list.length, 1, dir);
      busy = true;
      if (act === 'hop') await hop(list, dir); else if (act === 'undo') await unhop(list);
      else c.say(beat === 0 ? '+2는 오른쪽이에요. 점의 오른쪽을 눌러 보세요.' : '빼기는 반대쪽, 오른쪽이에요. 점의 오른쪽을 눌러 보세요.');
      if (!c.live()) return; busy = false;
      if (list.length === need) {
        done = true;
        if (beat === 0) { c.say('오른쪽으로 2칸, +2에 왔어요.'); c.next(() => start(1)); }
        else { c.show('e4'); c.show('e5'); c.note('− (−3)은 + (+3)과 같아요'); c.say('오른쪽으로 3칸 뛰어서 +5에 왔어요. (+2) − (−3) = +5예요.'); c.end(() => start(0)); }
      } else cnt(list.length);
    };
    start(0);
  } });

  HG_SEE.calc = { groups, tenSplit, carry, mixedOf };
})();
