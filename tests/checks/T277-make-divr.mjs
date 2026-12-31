/* [T277] 나머지가 있는 나눗셈: 답을 만들어야 넘어가는 구슬 묶기 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(parse · judge · implied) ② 문제마다 그 문제의 수(mk)가 있고, 한 묶음 덜 묶은 답 · 몫과 나머지를 바꿔 쓴 답 · 나머지를 안 더한 □에 실수 이름 말이 있어요
   ③ 한 묶음의 차례(plan)는 작은 수부터, 별 2 묶음에는 뜻 문제 하나 ④ 뜻 문제는 '될 수 없는 것'과 '될 수 있는 것'이 섞여서 가장 큰 수 · 가장 작은 수 고르기로는 다 못 맞혀요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'divr') || sandbox.__T?.CALC?.find(t => t.id === 'divr'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.divr, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.judge !== 'function') return ["'divr' 칸이나 HG_MAKE.divr가 없어요 — js/09y-make-divr.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), bad = new Set();
  /* ① */
  if (F.parse('7') !== 7 || F.parse(' 12 ') !== 12 || F.parse('−3') !== null || F.parse('3/4') !== null || F.parse('') !== null) E.push('parse: 7 · 12는 수, −3 · 3/4 · 빈 글은 null');
  if (F.judge(25, 3, 8) !== 'ok' || F.judge(25, 3, 7) !== 'under' || F.judge(25, 3, 9) !== 'over') E.push('judge: 25 ÷ 3은 8묶음이 딱, 7묶음은 덜 묶음, 9묶음은 구슬이 모자람');
  if (F.implied({ n: 25, d: 3, ask: 'q' }, 7) !== 7 || F.implied({ n: 25, d: 3, ask: 'r' }, 4) !== 7 || F.implied({ n: 25, d: 3, ask: 'r' }, 2) !== null || F.implied({ n: 25, d: 3, ask: 'r' }, 28) !== null || F.implied({ n: 25, d: 3, ask: 'box' }, 24) !== null) E.push('implied: 나머지 4라고 쓰면 7묶음을 만든 것, 묶음 수로 안 떨어지는 답과 □ 문제는 null');
  /* ② */
  const kinds = { 1: new Set(), 2: new Set(), 3: new Set() };
  for (const L of [1, 2]) for (let s = 1; s <= 500; s++) {
    const q = T.gen(L, rng(s * 131 + L)), m = q.mk; kinds[L].add(q.kind);
    if (!m || !(m.d >= 2) || !(m.n % m.d >= 1) || !['q', 'r', 'box'].includes(m.ask)) { bad.add(`문제에 mk{n, d, ask}가 없거나 나누어떨어져요 (별 ${L})`); continue; }
    const Q = Math.floor(m.n / m.d), R = m.n % m.d, right = m.ask === 'q' ? Q : m.ask === 'r' ? R : m.n;
    if (q.ans !== right) bad.add(`답이 달라요 (${m.n} ÷ ${m.d}, ${m.ask})`);
    const W = m.ask === 'q' ? [Q - 1, R] : m.ask === 'r' ? [R + m.d, Q] : [m.d * Q];
    for (const v of W) if (v !== right && !diag(q, String(v))) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 (${m.n} ÷ ${m.d}의 ${m.ask} → ${v})`);
    if (L === 1 && m.ask === 'box') bad.add('별 1에는 □ 문제가 안 나와요');
  }
  for (const k of ['q1', 'r1', 'q', 'r']) if (!kinds[1].has(k)) E.push(`별 1에 '${k}' 문제가 안 나와요`);
  for (const k of ['q', 'r', 'box']) if (!kinds[2].has(k)) E.push(`별 2에 '${k}' 문제가 안 나와요`);
  /* ③ */
  const A = sandbox.HG_AUTO;
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene)) E.push('divr 칸에 plan · rev · ways[0].scene이 있어야 해요(js/05-calc-base.js)');
  else for (let s = 1; s <= 30; s++) {
    const one = T.plan(1, rng(s)), two = T.plan(2, rng(s));
    if (A && (one.length !== A.rule('divr', 1).count || two.length !== A.rule('divr', 2).count)) { E.push('차례의 문제 수가 별 규칙(HG_AUTO.rule)과 달라요'); break; }
    if (one[0].kind !== 'q1' || one[1].kind !== 'r1' || one.some(p => p.L !== 1)) { E.push('별 1은 작은 수(q1 · r1)부터 나와야 해요'); break; }
    if (two.filter(p => p.L === 3).length !== 1) { E.push('별 2 묶음에는 뜻 문제가 하나 있어야 해요'); break; }
  }
  if (typeof T.rev === 'function') {
    const r2 = [0, 1].map(n => T.rev({ stars: 2, box: 1 }, n)), r1 = [0, 1].map(n => T.rev({ stars: 1, box: 1 }, n));
    if (!r2.some(x => x.L === 3) || !r2.some(x => x.L === 2) || !r1.some(x => x.L === 3) || !r1.some(x => x.L === 1)) E.push('복습: 계산과 뜻을 번갈아 내요');
  }
  /* ④ */
  let big = 0, small = 0; const N = 300;
  for (let s = 1; s <= N; s++) {
    const q = T.gen(3, rng(s * 977 + 3)), d = q.mk && q.mk.d, V = (q.choices || []).map(Number), a = +q.ans; kinds[3].add(q.kind);
    if (q.type !== 'choice' || V.length !== 3 || new Set(q.choices).size !== 3 || !q.choices.includes(q.ans) || !['not', 'can'].includes(q.kind) || q.mk.ask !== q.kind) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기(not · can)예요'); continue; }
    const can = V.filter(v => v >= 1 && v < d);
    if (q.kind === 'not' ? (a < d || can.length !== 2) : (a >= d || can.length !== 1)) bad.add(`뜻 문제의 정답이 하나가 아니에요 (÷ ${d} : ${V} → ${a})`);
    if (!V.includes(d)) bad.add('뜻 문제 보기에는 나누는 수와 같은 수가 있어야 해요(딱 한 묶음이 되는 경계)');
    if (!q.hk || !q.hk.w || !q.steps || !q.steps.length || !q.errc || Object.keys(q.errc).length !== 2) bad.add('뜻 문제에도 힌트 · 풀이 · 오답 안내가 있어야 해요');
    if (a === Math.max(...V)) big++; if (a === Math.min(...V)) small++;
  }
  if (!kinds[3].has('not') || !kinds[3].has('can')) bad.add("뜻 문제는 '될 수 없는 것'과 '될 수 있는 것' 둘 다 나와야 해요");
  if (big > N * 0.8 || small > N * 0.8) bad.add(`뜻 문제를 '늘 가장 큰 수'(${big}/${N})나 '늘 가장 작은 수'(${small}/${N})로 맞힐 수 있어요`);
  E.push(...bad);
  /* 그림극 등록 */
  const sc = S && S.SCENES && S.SCENES.divr, src = read('js/09y-make-divr.js');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || sc.model !== 'count') E.push('divr 장면은 make · solve가 있고 그림은 구슬 갈래(count)예요');
  if (S && S.door('divr') !== '') E.push("답을 만드는 그림극 칸에는 '그림으로 먼저 보기' 문을 두지 않아요");
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if (/HG_SEE\.add\('divr'/.test(read('js/09x-see-more.js'))) E.push('예전 divr 장면(js/09x-see-more.js)은 지워요');
  return E;
}
