/* [T273] 대분수와 가분수: 답을 만들어야 넘어가는 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(total · pcs · slip) ② 문제마다 그 문제의 수(mk)가 있고, 잘 알려진 실수 답(이어 쓰기 등)에는 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan)는 쉬운 것부터 · 첫 연습이 그림극과 같은 방향(대분수 → 가분수) · 별 2 · 3에는 뜻 문제 하나 ④ 뜻 문제는 '늘 가장 큰 · 작은 · 가운데 보기'로 못 맞혀요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'mixed') || sandbox.__T?.CALC?.find(t => t.id === 'mixed'), K = sandbox.HG_MAKE, F = K && K.mixed, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'mixed' 칸이나 HG_MAKE.mixed가 없어요 — js/09y-make-mixed.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), P = K.frac.parse, bad = new Set();
  /* ① */
  const m = { w: 1, n: 2, d: 3 };
  if (F.total(m) !== 5 || F.pcs(m, P('12/3')) !== 12 || F.pcs(m, P('4')) !== 12 || F.pcs(m, P('5/2')) !== 0 || F.pcs(m, P('0')) !== 0) E.push('pcs: 12/3과 4는 3분의 1 조각 12개, 5/2와 0은 놓을 수 없어요');
  if (F.slip(m, P('12/3')) !== 'concat' || F.slip(m, P('3/3')) !== 'addw' || F.slip(m, P('5/3')) !== '' || F.slip(m, P('7/3')) !== '' || F.slip({ w: 2, n: 1, d: 4 }, P('9/8')) !== 'den') E.push('slip: 이어 쓰기 concat · 통째를 1조각으로 addw · 분모까지 바꿈 den · 정답과 그 밖은 빈 글');
  /* ② */
  const kinds = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set() };
  for (const L of [1, 2, 3, 4]) for (let s = 1; s <= 400; s++) {
    const q = T.gen(L, rng(s * 131 + L)), k = q.mk; kinds[L].add(q.kind);
    if (!k || !k.ask || !q.kind || !(k.n >= 1 && k.n < k.d && k.w >= 1)) { bad.add(`문제에 mk(통째 · 남은 조각 · 분모 · 묻는 것)나 kind가 없어요 (별 ${L})`); continue; }
    const N = k.w * k.d + k.n;
    if (L === 1) {
      if (k.ask !== 'imp' || Math.abs(q.ans - N / k.d) > 1e-9) bad.add('별 1은 대분수 → 가분수예요(그림극과 같은 방향)');
      for (const v of [`${k.w}${k.n}/${k.d}`, `${k.w + k.n}/${k.d}`]) if (!diag(q, v)) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 (${k.w}과 ${k.n}/${k.d} → ${v})`);
      if (!/이어 썼/.test(diag(q, `${k.w}${k.n}/${k.d}`))) bad.add('이어 쓴 답(1과 2/3 → 12/3)에는 이어 썼다고 알려 줘요');
    }
    if (L === 2 && k.w > 1 && !diag(q, String(k.ask === 'w' ? 1 : N - k.d))) bad.add(`한 번만 묶은 답에 이름 말이 없어요 (${N}/${k.d} ${k.ask})`);
    if (L === 3 && (k.ask !== 'cmp' || !Number.isInteger(k.N2))) bad.add('크기 비교 문제의 mk에 오른쪽 조각 수(N2)가 있어야 해요');
  }
  if (!kinds[1].has('one') || !kinds[1].has('imp') || !kinds[2].has('w') || !kinds[2].has('r')) E.push('별 1에는 one · imp, 별 2에는 w · r 문제가 나와야 해요');
  /* ③ */
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || T.ways.length !== 1 || !T.ways[0].scene) E.push('mixed 칸에 plan · rev가 있고 생각하는 법은 그림극 하나(ways[0].scene)예요(js/05-calc-base.js)');
  else {
    const A = sandbox.HG_AUTO, PL = [1, 2, 3].map(L => T.plan(L, rng(7 + L)));
    if (PL.some((p, i) => p.length !== A.rule('mixed', i + 1).count)) E.push(`묶음의 문제 수가 별 규칙(HG_AUTO.rule)과 달라요(${PL.map(p => p.length)})`);
    if (PL[0].some(p => p.L !== 1) || PL[0][0].kind !== 'one') E.push('별 1은 대분수 → 가분수만, 첫 문제는 통째 1개(그림극에서 본 것과 같은 꼴)');
    if (PL[1].filter(p => p.kind === 'mean').length !== 1 || PL[2].filter(p => p.kind === 'mean').length !== 1) E.push('별 2 · 3 묶음에는 뜻 문제가 하나씩 있어야 해요');
    const r2 = [0, 1].map(n => T.rev({ stars: 2, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r2.some(x => x.kind === 'mean') || !r2.some(x => x.kind !== 'mean') || r1.some(x => x.L !== 1)) E.push('복습: 별 2부터 계산과 뜻을 번갈아, 별 1만 받은 학생은 별 1 문제만');
  }
  /* ④ */
  const N = 300, at = [0, 0, 0];
  for (let s = 1; s <= N; s++) {
    const q = T.gen(4, rng(s * 977 + 4)), k = q.mk, lo = c => +/^\d+/.exec(c)[0];
    if (q.type !== 'choice' || q.kind !== 'mean' || q.choices.length !== 3 || new Set(q.choices).size !== 3 || lo(q.ans) !== k.w) { bad.add('뜻 문제는 서로 다른 보기 셋, 정답은 통째 수와 그다음 수 사이예요'); continue; }
    if (q.choices.some(c => c !== q.ans && !(q.errc || {})[c])) bad.add('뜻 문제의 오답 보기마다 까닭 한 줄이 있어야 해요');
    if (!q.steps || !q.steps.length || !q.hk) bad.add('뜻 문제에도 힌트 · 풀이가 있어야 해요');
    at[q.choices.map(lo).sort((a, b) => a - b).indexOf(k.w)]++;
  }
  if (at.some(n => n > N * 0.8)) bad.add(`뜻 문제를 '늘 가장 작은 · 가운데 · 큰 보기'(${at})로 맞힐 수 있어요`);
  E.push(...bad);
  /* 그림극 등록 */
  const sc = S && S.SCENES && S.SCENES.mixed, src = read('js/09y-make-mixed.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'bar') E.push('mixed 장면은 make · solve가 있고 그림은 막대 갈래(bar)예요');
  if (S && S.door('mixed') !== '') E.push('답을 만드는 그림극 칸에는 고르는 문(그림으로 먼저 보기)이 없어요');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (/HG_SEE\.add\('mixed'/.test(read('js/09x-see-more.js'))) E.push('예전 대분수 장면(js/09x-see-more.js)이 남아 있어요');
  return E;
}
