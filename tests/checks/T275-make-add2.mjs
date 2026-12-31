/* [T275] 두 자리 덧셈 · 뺄셈: 답을 만들어야 넘어가는 수 모형 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(parse · parts · slip) ② 문제마다 그 문제의 수(mk)와 종류(kind)가 있고, 잘 알려진 실수 답 네 가지에는 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan)는 쉬운 것부터, 별 2 · 3에는 뜻 문제 하나 ④ 뜻 문제의 '될 수 없는 답'은 정말 될 수 없고, 가장 큰 수 고르기만으로는 다 못 맞혀요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'add2') || sandbox.__T?.CALC?.find(t => t.id === 'add2'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.add2, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'add2' 칸이나 HG_MAKE.add2가 없어요 — js/09y-make-add2.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), bad = new Set();
  /* ① */
  if (F.parse('612') !== 612 || F.parse(' 72 ') !== 72 || F.parse('−7') !== null || F.parse('3/4') !== null || F.parse('') !== null) E.push('parse: 612 · 72는 수, −7 · 3/4 · 빈 글은 null');
  const pa = F.parts({ a: 47, b: 25, op: '+' }), ps = F.parts({ a: 75, b: 28, op: '−' }), pn = F.parts({ a: 23, b: 45, op: '+' });
  if (!pa.swap || pa.ans !== 72 || pa.tens !== 7 || pa.ones !== 2 || !ps.swap || ps.ans !== 47 || ps.tens !== 4 || ps.ones !== 7 || pn.swap) E.push('parts: 47 + 25는 묶어 올리는 문제(십 7 · 일 2), 75 − 28은 바꿔 오는 문제(십 4 · 일 7), 23 + 45는 바꿀 것이 없어요');
  const A = { a: 47, b: 25, op: '+' }, B = { a: 75, b: 28, op: '−' };
  if (F.slip(A, 62) !== 'nocarry' || F.slip(A, 612) !== 'concat' || F.slip(A, 22) !== 'op' || F.slip(A, 72) !== '' || F.slip(A, 70) !== '' || F.slip(B, 53) !== 'sfl' || F.slip(B, 57) !== 'keep' || F.slip(B, 103) !== 'op' || F.slip(B, 47) !== '' || F.slip({ a: 68, b: 6, op: '+' }, 614) !== 'concat' || F.slip({ a: 95, b: 7, op: '−' }, 98) !== 'keep')
    E.push('slip: 올린 10을 빠뜨림 nocarry · 이어 씀 concat · 큰 수 − 작은 수 sfl · 십의 자리 그대로 keep · 더하기와 빼기를 바꿈 op · 정답과 그 밖은 빈 글');
  /* ② */
  const kinds = { 1: new Set(), 2: new Set() };
  for (const L of [1, 2, 3]) for (let s = 1; s <= 400; s++) {
    const q = T.gen(L, rng(s * 131 + L)), m = q.mk;
    if (!m || (m.op === '+' ? m.a + m.b : m.a - m.b) !== q.ans) { bad.add(`문제에 mk(두 수와 연산)가 없거나 답과 달라요 (별 ${L})`); continue; }
    if (!q.kind) bad.add(`문제에 kind가 없어요 (별 ${L})`); else if (L < 3) kinds[L].add(q.kind);
    const p = F.parts(m); if (!p.swap) continue;
    const W = p.add ? [(p.aT + p.bT) * 10 + (p.a1 + p.b1) % 10, +`${p.aT + p.bT}${p.a1 + p.b1}`] : [Math.abs(p.aT - p.bT) * 10 + p.b1 - p.a1, (p.aT - p.bT) * 10 + 10 + p.a1 - p.b1];
    for (const v of W) if (v !== q.ans && !diag(q, String(v))) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 (${m.a} ${m.op} ${m.b} → ${v})`);
  }
  for (const [L, K] of [[1, ['a0', 'a1', 'a2']], [2, ['s0', 's1', 's2']]]) for (const k of K) if (!kinds[L].has(k)) E.push(`별 ${L}에 '${k}' 문제가 안 나와요`);
  /* ③ */
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || T.ways.length !== 1 || !T.ways[0].scene) E.push('add2 칸에 plan · rev가 있고, 생각하는 법은 그림극 하나(ways[0].scene)예요(js/05-calc-base.js)');
  else {
    const P = [1, 2, 3].map(L => T.plan(L, rng(7 + L)));
    if (P[0].length !== 5 || P[1].length !== 5 || P[2].length !== 8) E.push(`묶음 길이는 5 · 5 · 8문제예요(${P.map(p => p.length)})`);
    if (P[0][0].kind !== 'a0' || P[1][0].kind !== 's0' || P[0].some(p => p.L !== 1)) E.push('별 1 · 별 2의 첫 문제는 바꿀 것이 없는 문제(누구나 맞히는 문제부터), 별 1은 덧셈만');
    if (P[0].some(p => p.kind === 'not') || P[1].filter(p => p.kind === 'not').length !== 1 || P[2].filter(p => p.kind === 'not').length !== 1) E.push('별 2 · 3에는 뜻 문제가 하나씩, 별 1에는 없어요');
    const r2 = [0, 1].map(n => T.rev({ stars: 2, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r2.some(x => x.kind === 'not') || !r2.some(x => x.kind !== 'not') || r1.some(x => x.L !== 1)) E.push('복습: 별 2부터 계산과 뜻을 번갈아, 별 1만 받은 학생은 별 1 문제만');
  }
  /* ④ */
  let big = 0, N = 300;
  for (let s = 1; s <= N; s++) {
    const q = T.gen(4, rng(s * 977 + 4)), m = q.mk, no = +q.ans, V = (q.choices || []).map(Number), add = m.op === '+', ans = add ? m.a + m.b : m.a - m.b;
    if (q.type !== 'choice' || q.kind !== 'not' || V.length !== 3 || new Set(V).size !== 3 || !q.choices.includes(q.ans)) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    if (!V.includes(ans)) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (add ? no > m.a && no < 200 : no <= m.a) bad.add(`'될 수 없는 답'이 될 수 있는 쪽에 있어요 (${m.a} ${m.op} ${m.b} → ${no})`);
    if (V.filter(v => (add ? v > m.a && v < 200 : v < m.a && v >= 0)).length !== 2) bad.add(`나머지 두 보기는 될 수 있는 쪽이어야 해요 (${m.a} ${m.op} ${m.b} : ${V})`);
    if (!q.steps || !q.steps.length || !q.errc) bad.add('뜻 문제에도 풀이 단계와 오답 안내가 있어야 해요');
    if (no === Math.max(...V)) big++;
  }
  if (big > N * 0.8 || big < N * 0.2) bad.add(`뜻 문제를 '늘 가장 큰 수'나 '늘 가장 작은 수'로 맞힐 수 있어요(가장 큰 수가 답 ${big}/${N})`);
  E.push(...bad);
  /* 그림극 등록과 끼울 자리 */
  const sc = S && S.SCENES && S.SCENES.add2, src = read('js/09y-make-add2.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'count') E.push('add2 장면은 make · solve가 있고 그림은 자연수 갈래(count, 수 모형)예요');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (!/q\.fr \|\| q\.mk/.test(read('js/09x-see.js'))) E.push('HG_SEE.solve가 mk가 있는 문제도 받아야 해요(js/09x-see.js)');
  return E;
}
