/* [T272] 부호가 있는 뺄셈: 답을 만들어야 넘어가는 점수 카드 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강" → "전부 다 쓰레드 개별로 열어서 각자 고쳐", 총정리 2-3 사)
   ① 화면 없는 함수(parse · cards · judge · slip) ② 문제마다 그 문제의 수(mk, 답 = a − b)가 있고, 잘 알려진 실수 답에는 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan): 그림극에서 본 음수 빼기부터, 틀린 규칙 하나로 우연히 맞는 문제는 별을 받을 만큼 나오지 않아요 ④ 뜻 문제의 '될 수 없는 답'은 정말 될 수 없고, 가장 큰 수 · 가장 작은 수 고르기로는 다 못 맞혀요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'signsub') || sandbox.__T?.CALC?.find(t => t.id === 'signsub'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.signsub, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'signsub' 칸이나 HG_MAKE.signsub가 없어요 — js/09y-make-signsub.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), rule = vm.runInContext('HG_AUTO.rule', sandbox), num = t => +String(t).replace('−', '-').replace('+', ''), bad = new Set();
  /* 잘 알려진 틀린 규칙 셋(tests/tools/vstudent-calc.mjs와 같아요): 부호를 떼고 큰 수 − 작은 수 · 뒤 수 부호를 안 바꾸고 더함 · 숫자는 빼고 부호는 앞 수 */
  const RULES = { nat: m => Math.abs(Math.abs(m.a) - Math.abs(m.b)), asadd: m => m.a + m.b, first: m => Math.sign(m.a) * Math.abs(Math.abs(m.a) - Math.abs(m.b)) };
  /* ① */
  if (F.parse('−7') !== -7 || F.parse('+3') !== 3 || F.parse('12') !== 12 || F.parse('3/4') !== null || F.parse('') !== null) E.push('parse: −7 · +3 · 12는 수, 3/4과 빈 글은 null');
  const c1 = F.cards({ a: 3, b: -5 }), c2 = F.cards({ a: -7, b: -4 }), c3 = F.cards({ a: 2, b: 8 });
  if (c1.p !== 8 || c1.n !== 5 || c1.take !== -1 || c1.cnt !== 5 || c1.ans !== 8 || c1.rest !== 1 || c1.left !== 8) E.push('cards: (+3) − (−5)는 득점 8 · 감점 5로 놓고 감점 5장을 없애면 득점 8장');
  if (c2.p !== 0 || c2.n !== 7 || c2.cnt !== 4 || c2.ans !== -3 || c3.p !== 8 || c3.n !== 6 || c3.take !== 1 || c3.ans !== -6 || c3.rest !== -1 || c3.left !== 6) E.push('cards: (−7) − (−4)는 감점 7장에서 4장, (+2) − (+8)은 득점 8 · 감점 6에서 득점 8장을 없애요');
  for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) { if (!a || !b) continue; const c = F.cards({ a, b }); if (c.p - c.n !== a || (c.take > 0 ? c.p : c.n) < c.cnt || (c.take > 0 ? c.p - c.cnt : c.p) * (c.take < 0 ? c.n - c.cnt : c.n) !== 0) { E.push(`cards: 처음 점수가 a이고, 없앨 카드가 모자라지 않고, 없앤 뒤에는 한쪽만 남아야 해요 (${a}, ${b})`); a = b = 10; } }
  if (F.judge({ a: 3, b: -5 }, 2) !== 'back' || F.judge({ a: 3, b: -5 }, 3) !== 'back' || F.judge({ a: 3, b: -5 }, 9) !== 'side' || F.judge({ a: 2, b: 8 }, 6) !== 'back' || F.judge({ a: 2, b: 8 }, -5) !== 'side' || F.judge({ a: 2, b: 8 }, null) !== 'none') E.push('judge: 감점을 없앴는데 처음 점수 이하 · 득점을 없앴는데 처음 점수 이상이면 back');
  if (F.slip({ a: 3, b: -5 }, -2) !== 'asadd' || F.slip({ a: 3, b: -5 }, -8) !== 'sign' || F.slip({ a: 3, b: -5 }, 2) !== 'abs' || F.slip({ a: -4, b: -7 }, 11) !== 'sum' || F.slip({ a: -4, b: -7 }, -3) !== 'sign' || F.slip({ a: 3, b: -5 }, 8) !== '' || F.slip({ a: 3, b: -5 }, 9) !== '') E.push('slip: 그대로 더함 asadd · 부호 반대 sign · 숫자만 뺌 abs · 숫자를 더함 sum · 정답과 그 밖은 빈 글');
  /* ② */
  const luck = { 1: {}, 2: {} }, cnt = { 1: 0, 2: 0 };
  for (const L of [1, 2]) for (let s = 1; s <= 500; s++) {
    const q = T.gen(L, rng(s * 131 + L)), m = q.mk;
    if (!m || m.a - m.b !== q.ans || !m.a || !m.b || !q.ans) { bad.add(`문제에 mk(두 수)가 없거나 답과 달라요 (별 ${L})`); continue; }
    if (!q.kind) bad.add(`문제에 kind가 없어요 (별 ${L})`);
    if (Math.abs(m.a) + Math.abs(m.b) > 12) bad.add('두 수의 숫자 합은 12까지예요(카드로 셀 수 있게)');
    cnt[L]++;
    for (const [k, f] of Object.entries(RULES)) { const v = f(m); if (v === q.ans) luck[L][k] = (luck[L][k] || 0) + 1; else if (!diag(q, v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0')) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 ((${m.a}) − (${m.b}) → ${v})`); }
    const A = Math.abs(m.a), B = Math.abs(m.b);
    for (const v of [-q.ans, A + B, -(A + B), A - B, B - A]) if (v !== q.ans && v && !diag(q, v > 0 ? '+' + v : '−' + (-v))) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 ((${m.a}) − (${m.b}) → ${v})`);
  }
  for (const L of [1, 2]) for (const [k, n] of Object.entries(luck[L])) if (n > cnt[L] * 0.3) bad.add(`틀린 규칙 '${k}'가 별 ${L} 문제의 ${Math.round(n * 100 / cnt[L])}%를 우연히 맞혀요(30%까지)`);
  /* ③ */
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene)) E.push("signsub 칸에 plan · rev · ways[0].scene이 있어야 해요(js/05-calc-mid.js)");
  else {
    for (let s = 1; s <= 40; s++) for (const L of [1, 2]) {
      const P = T.plan(L, rng(s * 17 + L)), R = rule('signsub', L), Q = P.map(p => { let q; for (let k = 0; k < 400; k++) { q = T.gen(p.L, rng(s * 1009 + k * 31 + p.L)); if (!p.kind || q.kind === p.kind) break; } return q; });
      if (P.length !== R.count) bad.add(`별 ${L} 묶음은 ${R.count}문제예요(${P.length})`);
      if (Q.some((q, i) => q.kind !== P[i].kind)) bad.add(`묶음이 바라는 문제 종류를 만들 수 없어요 (별 ${L})`);
      if (L === 1 && (P[0].kind !== 'pn' || P[1].kind !== 'pn' || P.some(p => p.L !== 1))) bad.add('별 1은 그림극에서 본 양수 − 음수 두 문제부터');
      if (L === 2 && P.filter(p => p.kind === 'not').length !== 1) bad.add('별 2에는 뜻 문제가 하나');
      /* 틀린 규칙 하나만 쓰는 학생은 그 묶음에서 별을 받을 수 없어요(뜻 문제는 맞혔다고 쳐도) */
      for (const [k, f] of Object.entries(RULES)) { const ok = Q.filter(q => q.type === 'choice' || f(q.mk) === q.ans).length; if (ok >= R.need) bad.add(`틀린 규칙 '${k}'만으로 별 ${L}을 받을 수 있어요(${ok}/${R.count})`); }
    }
    const r2 = [0, 1].map(n => T.rev({ stars: 2, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r2.some(x => x.kind === 'not') || !r2.some(x => x.L === 2) || !r1.some(x => x.kind === 'not') || !r1.some(x => x.L === 1)) E.push('복습: 계산과 뜻을 번갈아, 별 1만 받은 학생의 계산 문제는 별 1');
  }
  /* ④ */
  let big = 0, small = 0, N = 300;
  for (let s = 1; s <= N; s++) {
    const q = T.gen(3, rng(s * 977 + 3)), m = q.mk, no = num(q.ans), V = (q.choices || []).map(num), can = v => (m.b < 0 ? v > m.a : v < m.a);
    if (q.type !== 'choice' || q.kind !== 'not' || q.choices.length !== 3 || new Set(q.choices).size !== 3 || !q.choices.includes(q.ans)) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    if (!V.includes(m.a - m.b)) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (can(no)) bad.add(`'될 수 없는 답'이 될 수 있는 쪽에 있어요 ((${m.a}) − (${m.b}) → ${no})`);
    if (V.filter(can).length !== 2) bad.add(`나머지 두 보기는 될 수 있는 쪽이어야 해요 ((${m.a}) − (${m.b}) : ${V})`);
    if (V.includes(0)) bad.add('뜻 문제 보기에 0은 두지 않아요');
    if (no === Math.max(...V)) big++; if (no === Math.min(...V)) small++;
  }
  if (big > N * 0.8 || small > N * 0.8) bad.add(`뜻 문제를 '늘 가장 큰 수'(${big}/${N})나 '늘 가장 작은 수'(${small}/${N})로 맞힐 수 있어요`);
  E.push(...bad);
  /* 그림극 등록과 끼울 자리 */
  const sc = S && S.SCENES && S.SCENES.signsub, src = read('js/09y-make-signsub.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'line') E.push('signsub 장면은 make · solve가 있고 그림은 수직선 갈래(line)예요');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (S.door('signsub') !== '') E.push('답을 만드는 그림극 칸에는 고르는 문(그림으로 먼저 보기)이 없어요');
  return E;
}
