/* [T270] 부호가 있는 덧셈: 답을 만들어야 넘어가는 점수 카드 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(parse · left · slip) ② 문제마다 그 문제의 수(mk)가 있고, 잘 알려진 실수 답에는 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan)는 쉬운 것부터, 별 2 · 3에는 뜻 문제 하나 ④ 뜻 문제의 '될 수 없는 답'은 정말 될 수 없고, 가장 큰 수 · 가장 작은 수 고르기로는 다 못 맞혀요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'signed') || sandbox.__T?.CALC?.find(t => t.id === 'signed'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.signed, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'signed' 칸이나 HG_MAKE.signed가 없어요 — js/09y-make-signed.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), num = t => +String(t).replace('−', '-').replace('+', ''), bad = new Set();
  /* ① */
  if (F.parse('−7') !== -7 || F.parse('+3') !== 3 || F.parse('12') !== 12 || F.parse('3/4') !== null || F.parse('') !== null) E.push('parse: −7 · +3 · 12는 수, 3/4과 빈 글은 null');
  const l = F.left({ a: 2, b: -6 }), l2 = F.left({ a: -3, b: -4 });
  if (l.p !== 2 || l.n !== 6 || l.pairs !== 2 || l.rest !== -1 || l.cnt !== 4 || l2.pairs !== 0 || l2.rest !== -1 || l2.cnt !== 7) E.push('left: 득점 2 · 감점 6이면 2짝이 지워지고 감점 4장, 감점 3 · 4면 짝 없이 감점 7장');
  if (F.slip({ a: 2, b: -5 }, 3) !== 'sign' || F.slip({ a: 2, b: -5 }, 7) !== 'sum' || F.slip({ a: 2, b: -5 }, -7) !== 'sum' || F.slip({ a: -3, b: -4 }, -1) !== 'diff' || F.slip({ a: -3, b: -4 }, 7) !== 'sign' || F.slip({ a: 2, b: -5 }, -3) !== '' || F.slip({ a: 2, b: -5 }, 9) !== '') E.push('slip: 부호 반대 sign · 다른 부호인데 더함 sum · 같은 부호인데 뺌 diff · 정답과 그 밖은 빈 글');
  /* ② */
  for (const L of [1, 2, 3]) for (let s = 1; s <= 400; s++) {
    const q = T.gen(L, rng(s * 131 + L)), m = q.mk;
    if (!m || m.a + m.b !== q.ans) { bad.add(`문제에 mk(두 수)가 없거나 답과 달라요 (별 ${L})`); continue; }
    if (!q.kind) bad.add(`문제에 kind가 없어요 (별 ${L})`);
    const A = Math.abs(m.a), B = Math.abs(m.b), W = m.a * m.b < 0 ? [A + B, -(A + B), -q.ans] : m.a < 0 ? [-q.ans, -Math.abs(A - B)] : [-q.ans];
    for (const v of W) if (v !== q.ans && !diag(q, v > 0 ? '+' + v : String(v))) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 ((${m.a}) + (${m.b}) → ${v})`);
  }
  /* ③ */
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene)) E.push("signed 칸에 plan · rev · ways[0].scene이 있어야 해요(js/05-calc-mid.js)");
  else {
    const P = [1, 2, 3].map(L => T.plan(L, rng(7 + L)));
    if (P[0].length !== 5 || P[1].length !== 5 || P[2].length !== 8) E.push(`묶음 길이는 5 · 5 · 8문제예요(${P.map(p => p.length)})`);
    if (P[0].some(p => p.L !== 1) || P[0][0].kind !== 'pos') E.push('별 1은 같은 부호만, 첫 문제는 양수끼리(누구나 맞히는 문제부터)');
    if (P[1][0].kind !== 'small' || P[1].filter(p => p.kind === 'not').length !== 1 || P[2].filter(p => p.kind === 'not').length !== 1) E.push('별 2는 작은 수부터, 별 2 · 3에는 뜻 문제가 하나씩');
    const r2 = [0, 1].map(n => T.rev({ stars: 2, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r2.some(x => x.kind === 'not') || !r2.some(x => x.kind !== 'not') || r1.some(x => x.L !== 1)) E.push('복습: 별 2부터 계산과 뜻을 번갈아, 별 1만 받은 학생은 별 1 문제만');
  }
  /* ④ */
  let big = 0, small = 0, N = 300;
  for (let s = 1; s <= N; s++) {
    const q = T.gen(4, rng(s * 977 + 4)), m = q.mk, no = num(q.ans), V = q.choices.map(num);
    if (q.type !== 'choice' || q.kind !== 'not' || q.choices.length !== 3 || new Set(q.choices).size !== 3 || !q.choices.includes(q.ans)) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    if (!V.includes(m.a + m.b)) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (m.b > 0 ? no > m.a : no < m.a) bad.add(`'될 수 없는 답'이 될 수 있는 쪽에 있어요 ((${m.a}) + (${m.b}) → ${no})`);
    if (V.filter(v => (m.b > 0 ? v > m.a : v < m.a)).length !== 2) bad.add(`나머지 두 보기는 될 수 있는 쪽이어야 해요 ((${m.a}) + (${m.b}) : ${V})`);
    if (no === Math.max(...V)) big++; if (no === Math.min(...V)) small++;
  }
  if (big > N * 0.8 || small > N * 0.8) bad.add(`뜻 문제를 '늘 가장 큰 수'(${big}/${N})나 '늘 가장 작은 수'(${small}/${N})로 맞힐 수 있어요`);
  E.push(...bad);
  /* 그림극 등록과 끼울 자리 */
  const sc = S && S.SCENES && S.SCENES.signed, src = read('js/09y-make-signed.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'line') E.push('signed 장면은 make · solve가 있고 그림은 수직선 갈래(line)예요');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (!/q\.fr \|\| q\.mk/.test(read('js/09x-see.js'))) E.push('HG_SEE.solve가 mk가 있는 문제도 받아야 해요(js/09x-see.js)');
  return E;
}
