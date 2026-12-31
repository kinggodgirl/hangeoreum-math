/* [T278] 분수 곱하기: 답을 만들어야 넘어가는 초콜릿 · 막대 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(product · judge · slip · rowsOf) ② 문제마다 그 문제의 수(fr)와 종류(kind)가 있고, 잘 알려진 실수 답에는 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan)는 쉬운 것부터, 별 3에는 뜻 문제 하나 · 복습은 별 3을 받은 뒤 계산과 뜻을 번갈아 ④ 뜻 문제의 '될 수 없는 답'은 처음 분수보다 길고 나머지 둘은 짧아요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'frac') || sandbox.__T?.CALC?.find(t => t.id === 'frac'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.fracmul, P = sandbox.HG_MAKE && sandbox.HG_MAKE.frac, S = sandbox.HG_SEE;
  if (!T || !F || !P || typeof F.slip !== 'function') return ["'frac' 칸이나 HG_MAKE.fracmul이 없어요 — js/09y-make-fracmul.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), near = (a, b) => Math.abs(a - b) < 1e-9, bad = new Set(), kinds = { 1: new Set(), 2: new Set(), 3: new Set() };
  const val = t => { const [n, d] = String(t).split('/').map(Number); return d ? n / d : n; }, gcd = (a, b) => b ? gcd(b, a % b) : a;
  /* ① */
  const fr = { P: [[4, 5], [2, 5]], op: '×' }, p = F.product(fr);
  if (p[0] !== 8 || p[1] !== 25) E.push('product: 4/5 × 2/5는 25조각 가운데 8조각');
  if (F.judge(fr, P.parse('8/5')) !== 'long' || F.judge(fr, P.parse('2/5')) !== 'long' || F.judge(fr, P.parse('6/10')) !== 'long' || F.judge(fr, P.parse('1/10')) !== 'less' || F.judge(fr, P.parse('9/25')) !== 'more' || F.judge(fr, P.parse('0')) !== 'zero' || F.judge(fr, null) !== 'none') E.push('judge: 처음 분수보다 짧지 않으면 long, 그 밖은 less · more · zero · none');
  if (F.slip(fr, P.parse('8/5')) !== 'keep' || F.slip({ P: [[2, 3], [4, 5]], op: '×' }, P.parse('8')) !== 'keep' || F.slip(fr, P.parse('6/10')) !== 'add' || F.slip({ P: [[3, 4], [2, 3]], op: '×' }, P.parse('9/8')) !== 'cross' || F.slip(fr, P.parse('8/25')) !== '' || F.slip(fr, P.parse('1/7')) !== '') E.push('slip: 분모를 그대로 두고 분자만 곱함 keep · 위끼리 아래끼리 더함 add · 엇갈려 곱함 cross · 정답과 그 밖은 빈 글');
  if (F.rowsOf(12, 3) !== 1 || F.rowsOf(24, 2) !== 2 || F.rowsOf(27, 3) !== 3 || F.rowsOf(18, 2) !== 3 || F.rowsOf(22, 2) !== 1) E.push('rowsOf: 한 줄에 14칸까지, 묶음이 세로로 끊기는 줄 수');
  /* ② */
  for (const L of [1, 2, 3]) for (let s = 1; s <= 500; s++) {
    const q = T.gen(L, rng(s * 131 + L)), f = q.fr;
    if (!f || !q.kind) { bad.add(`문제에 fr(그 문제의 수)이나 kind가 없어요 (별 ${L})`); continue; }
    kinds[L].add(q.kind);
    if (f.u) {
      const k = (f.rest || []).reduce((x, y) => x * y, 1);
      if (f.cells % f.u || !near(f.cells / f.u * k, q.ans) || !f.t || f.cells > 27) bad.add(`초콜릿 칸 문제의 수가 답과 달라요 (${f.t})`);
      if (!diag(q, String(f.rest ? f.cells * k : f.cells * f.u))) bad.add(`분수를 빠뜨리거나 분모를 곱한 답에 이름을 알려 주는 말이 없어요 (${f.t})`);
    } else {
      const [[a, b], [c, d]] = f.P;
      if (f.op !== '×' || !near(a * c / (b * d), q.ans) || a >= b || c >= d || gcd(a, b) > 1 || gcd(c, d) > 1 || b * d > 36) bad.add(`분수 × 분수 문제의 수가 답과 다르거나 약분된 진분수가 아니에요 (${JSON.stringify(f.P)})`);
      for (const v of [b === d ? `${a * c}/${b}` : `${a * d * c * b}/${b * d}`, `${a * c}/${d}`, `${a + c}/${b + d}`, `${a * d}/${b * c}`]) if (!near(val(v), q.ans) && !diag(q, v)) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 (${a}/${b} × ${c}/${d} → ${v})`);
    }
  }
  for (const [L, K] of [[1, ['half', 'third']], [2, ['half3', 'third3']], [3, ['unitf', 'ff', 'cone']]]) for (const k of K) if (!kinds[L].has(k)) E.push(`별 ${L}에 '${k}' 문제가 안 나와요`);
  /* ③ */
  const A = sandbox.HG_AUTO;
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene)) E.push('frac 칸에 plan · rev · ways[0].scene이 있어야 해요(js/05-calc-solid.js)');
  else {
    for (let s = 1; s <= 30; s++) {
      const Pn = [1, 2, 3].map(L => T.plan(L, rng(s * 7 + L)));
      if (A && Pn.some((x, i) => x.length !== A.rule('frac', i + 1).count)) { E.push(`차례의 문제 수가 별 규칙(HG_AUTO.rule)과 달라요(${Pn.map(x => x.length)})`); break; }
      if (Pn[0][0].kind !== 'half' || Pn[1][0].kind !== 'half3' || Pn[2][0].kind !== 'unitf' || Pn[0].some(x => x.L !== 1) || Pn[1].some(x => x.L !== 2)) { E.push('묶음은 쉬운 것부터(½ × → ⅓ ×, 별 3은 분자가 1인 분수끼리부터)'); break; }
      if (Pn[2].filter(x => x.kind === 'not').length !== 1 || Pn[2].filter(x => x.kind === 'cone').length !== 2) { E.push('별 3 묶음에는 뜻 문제 하나와 각뿔의 부피 둘'); break; }
    }
    const r3 = [0, 1].map(n => T.rev({ stars: 3, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r3.some(x => x.kind === 'not') || !r3.some(x => x.kind !== 'not') || r1.some(x => x.L !== 1 || x.kind)) E.push('복습: 별 3을 받은 뒤 계산과 뜻을 번갈아, 그 전에는 받은 별의 문제만');
    const cq = vm.runInContext('calcQ', sandbox);
    for (const [L, kind] of [[1, 'third'], [3, 'unitf'], [3, 'cone'], [4, 'not']]) { const q = cq(T, L, rng(77 + L), kind); if (q.kind !== kind || q.regen().kind !== kind) E.push(`고른 종류(${kind})의 문제와, 틀린 뒤 비슷한 문제가 같은 종류여야 해요`); }
  }
  /* ④ */
  for (let s = 1; s <= 300; s++) {
    const q = T.gen(4, rng(s * 977 + 4)), f = q.fr;
    if (q.type !== 'choice' || q.kind !== 'not' || !f || q.choices.length !== 3 || new Set(q.choices).size !== 3 || !q.choices.includes(q.ans)) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    const [[a, b], [c, d]] = f.P, st = c / d, V = q.choices.map(val);
    if (q.choices.some(c => !/^\d+\/\d+$/.test(c))) bad.add(`뜻 문제의 보기는 모두 분수 꼴이어야 해요(${q.choices})`);
    if (!V.some(v => near(v, a * c / (b * d)))) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (!(val(q.ans) > st + 0.03) || V.filter(v => v < st - 0.03).length !== 2) bad.add(`'될 수 없는 답'만 처음 분수보다 길고 나머지 둘은 눈에 띄게 짧아야 해요 (${a}/${b} × ${c}/${d} : ${q.choices})`);
    if (!q.hk || !q.hk.w || !q.steps || !q.steps.length || !q.errc) bad.add('고르기 문제에도 힌트 · 풀이 · 오답 안내가 있어야 해요');
  }
  E.push(...bad);
  /* 그림극 등록과 끼울 자리 */
  const sc = S && S.SCENES && S.SCENES.frac, src = read('js/09y-make-fracmul.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'bar') E.push('frac 장면은 make · solve가 있고 그림은 막대 갈래(bar)예요');
  if (S && S.door('frac') !== '') E.push('답을 만드는 그림극 칸에는 고르는 문(그림으로 먼저 보기)을 두지 않아요');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if (/HG_SEE\.add\('frac'/.test(read('js/09x-see-more.js'))) E.push('예전 분수 곱하기 장면(js/09x-see-more.js)은 지워요. 장면은 칸마다 하나예요');
  return E;
}
