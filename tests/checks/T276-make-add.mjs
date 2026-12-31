/* [T276] 덧셈 · 뺄셈(10 만들기): 답을 만들어야 넘어가는 달걀판 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(parse · kind · split · slip · odd) ② 문제마다 그 문제의 수(mk)가 있고, 잘 알려진 실수 답(10 빠뜨림 · 큰 수 − 작은 수 · 하나 어긋남)에는 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan)는 쉬운 것부터, 별 2 · 3에는 뜻 문제 하나 ④ 뜻 문제의 '될 수 없는 답'은 정말 될 수 없고, 가장 큰 수 · 가장 작은 수 고르기로는 다 못 맞혀요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'add') || sandbox.__T?.CALC?.find(t => t.id === 'add'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.add, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'add' 칸이나 HG_MAKE.add가 없어요 — js/09y-make-add.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), bad = new Set();
  /* ① */
  if (F.parse('13') !== 13 || F.parse('') !== null || F.parse('3/4') !== null || F.parse('−3') !== null) E.push('parse: 13은 수, 빈 글 · 3/4 · −3은 null');
  const K = (a, b, op) => F.kind({ a, b, op });
  if (K(2, 5, '+') !== 'in' || K(8, 5, '+') !== 'up' || K(15, 3, '−') !== 'out' || K(13, 6, '−') !== 'down') E.push('kind: 2 + 5 in · 8 + 5 up · 15 − 3 out · 13 − 6 down');
  const s1 = F.split({ a: 5, b: 8, op: '+' }), s2 = F.split({ a: 13, b: 6, op: '−' });
  if (s1.hi !== 8 || s1.lo !== 5 || s1.need !== 2 || s1.rest !== 3 || s2.lo !== 3 || s2.more !== 3 || s2.left !== 7) E.push('split: 5 + 8은 큰 수 8을 판에(2개 채우고 3개 남음), 13 − 6은 밖의 3개를 쓰고 판에서 3개 더(7개 남음)');
  const sl = (a, b, op, v) => F.slip({ a, b, op }, v);
  if (sl(8, 5, '+', 3) !== 'drop' || sl(8, 5, '+', 12) !== 'off' || sl(2, 5, '+', 17) !== 'extra' || sl(13, 6, '−', 13) !== 'keep' || sl(13, 6, '−', 3) !== 'took' || sl(13, 6, '−', 8) !== 'off' || sl(15, 3, '−', 2) !== 'drop' || sl(8, 5, '+', 13) !== '' || sl(8, 5, '+', 6) !== 'less' || sl(13, 6, '−', 15) !== 'more' || sl(13, 6, '−', 5) !== '') E.push('slip: 10 빠뜨림 drop · 10 더 붙임 extra · 큰 수 − 작은 수 keep · 거꾸로 뺀 수 took · 하나 어긋남 off · 안 늘어남 less · 안 줄어듦 more · 정답과 그 밖은 빈 글');
  if (!F.odd({ a: 8, b: 5, op: '+' }, 3) || F.odd({ a: 8, b: 5, op: '+' }, 12) || !F.odd({ a: 13, b: 6, op: '−' }, 13) || F.odd({ a: 13, b: 6, op: '−' }, 8)) E.push('odd: 더했는데 큰 수보다 많지 않거나 뺐는데 처음보다 적지 않은 답만 true');
  /* ② */
  for (const L of [1, 2, 3]) for (let s = 1; s <= 400; s++) {
    const q = T.gen(L, rng(s * 131 + L)), m = q.mk;
    if (!m || F.answer(m) !== q.ans) { bad.add(`문제에 mk(두 수와 연산)가 없거나 답과 달라요 (별 ${L})`); continue; }
    if (!q.kind) bad.add(`문제에 kind가 없어요 (별 ${L})`);
    const k = F.kind(m), lo = m.a - 10, W = [q.ans - 1, q.ans + 1, ...(k === 'up' ? [q.ans - 10] : k === 'down' ? [10 + m.b - lo, m.b - lo] : [])];
    for (const v of W) if (v !== q.ans && v >= 0 && !diag(q, String(v))) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 (${m.a} ${m.op} ${m.b} → ${v})`);
  }
  /* ③ */
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene) || T.ways.filter(Boolean).length !== 1) E.push('add 칸에 plan · rev · ways[0].scene이 있고 생각하는 법은 하나여야 해요(그림극이 바로 열려요, js/05-calc-base.js)');
  else {
    const P = [1, 2, 3].map(L => T.plan(L, rng(7 + L)));
    if (P[0].length !== 5 || P[1].length !== 5 || P[2].length !== 8) E.push(`묶음 길이는 5 · 5 · 8문제예요(${P.map(p => p.length)})`);
    if (P[0].some(p => p.L !== 1) || P[0][0].kind !== 'in' || P[0][1].kind !== 'near') E.push('별 1은 덧셈만, 10을 안 넘는 문제 → 한두 개만 채우는 문제부터');
    if (P[1][0].kind !== 'out' || P[1].filter(p => p.kind === 'not').length !== 1 || P[2].filter(p => p.kind === 'not').length !== 1) E.push('별 2는 바로 빼는 문제부터, 별 2 · 3에는 뜻 문제가 하나씩');
    for (const p of P.flat()) { const q = vm.runInContext('calcQ', sandbox)(T, p.L, rng(11), p.kind); if (q.kind !== p.kind) bad.add(`plan의 종류 '${p.kind}'(별 ${p.L}) 문제가 나오지 않아요`); }
    const r2 = [0, 1].map(n => T.rev({ stars: 2, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r2.some(x => x.kind === 'not') || !r2.some(x => x.kind !== 'not') || r1.some(x => x.L !== 1)) E.push('복습: 별 2부터 계산과 뜻을 번갈아, 별 1만 받은 학생은 별 1 문제만');
  }
  /* ④ */
  let big = 0, small = 0; const N = 300;
  for (let s = 1; s <= N; s++) {
    const q = T.gen(4, rng(s * 977 + 4)), m = q.mk, no = +q.ans, V = (q.choices || []).map(Number);
    if (q.type !== 'choice' || q.kind !== 'not' || V.length !== 3 || new Set(V).size !== 3 || !q.choices.includes(q.ans)) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    if (!V.includes(F.answer(m))) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (!F.odd(m, no)) bad.add(`'될 수 없는 답'이 될 수 있는 쪽에 있어요 (${m.a} ${m.op} ${m.b} → ${no})`);
    if (V.filter(v => !F.odd(m, v) && v > 0).length !== 2) bad.add(`나머지 두 보기는 될 수 있는 쪽이어야 해요 (${m.a} ${m.op} ${m.b} : ${V})`);
    if (no === Math.max(...V)) big++; if (no === Math.min(...V)) small++;
  }
  if (big > N * 0.8 || small > N * 0.8) bad.add(`뜻 문제를 '늘 가장 큰 수'(${big}/${N})나 '늘 가장 작은 수'(${small}/${N})로 맞힐 수 있어요`);
  E.push(...bad);
  /* 그림극 등록 */
  const sc = S && S.SCENES && S.SCENES.add, src = read('js/09y-make-add.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'count') E.push('add 장면은 make · solve가 있고 그림은 세는 갈래(count, 10칸 틀)예요');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  return E;
}
