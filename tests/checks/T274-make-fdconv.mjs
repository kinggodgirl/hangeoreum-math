/* [T274] 분수와 소수 바꾸기: 답을 만들어야 넘어가는 100칸 판 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(base · rects · cells · parse · amt · slip) ② 문제마다 그 문제의 수(mk)와 종류(kind), 잘 알려진 실수 답(3/4 = 3.4 · 0.3, 21/100 = 2.1)에는 실수 이름 말
   ③ 한 묶음의 차례(plan): 쉬운 것부터, 틀린 규칙 하나만 쓰는 학생은 어느 묶음에서도 별을 못 받아요 ④ 뜻 문제의 '될 수 없는 답'은 정말 될 수 없어요 ⑤ 그림극 등록과 화면 약속 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'fdconv') || sandbox.__T?.CALC?.find(t => t.id === 'fdconv'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.fdconv, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'fdconv' 칸이나 HG_MAKE.fdconv가 없어요 — js/09y-make-fdconv.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), near = (a, b) => Math.abs(a - b) < 1e-9, bad = new Set();
  /* ① */
  if (F.base(5) !== 10 || F.base(2) !== 10 || F.base(4) !== 100 || F.base(20) !== 100 || F.base(100) !== 100) E.push('base: 분모 2 · 5 · 10은 10줄, 4 · 20 · 25 · 50 · 100은 100칸');
  for (const d of [2, 4, 5, 10, 20, 25, 50, 100]) {
    const R = F.rects(d);
    if (R.length !== d || R.some(r => r[2] * r[3] !== 100 / d)) E.push(`rects(${d}): 크기가 같은 ${d}덩이여야 해요`);
    for (let n = 1; n < d; n += Math.max(1, Math.floor(d / 6))) for (const p of [0, 1]) {
      const C = F.cells(d, n, p), K = new Set(C.map(c => c[0] * 10 + c[1]));
      if (C.length !== n * 100 / d || K.size !== C.length) { E.push(`cells(${d}, ${n}, ${p}): 칠한 칸은 겹치지 않는 ${n * 100 / d}칸이어야 해요`); break; }
      if (p === 1 && Math.max(...K) !== C.length - 1) { E.push(`cells(${d}, ${n}, 1): 모으면 왼쪽 줄부터 차곡차곡 차야 해요`); break; }
    }
  }
  const P = F.parse;
  if (P('3.4').v !== 3.4 || P('0.05').s !== '0.05' || P('8/100').v !== 0.08 || P('8/100').d !== 100 || P('') !== null || P('3/0') !== null) E.push('parse: 3.4 · 0.05 · 8/100은 수, 빈 글과 3/0은 null');
  if (F.amt(3.4).t !== '판 3개' || !F.amt(3.4).over || F.amt(0.75).t !== '7줄과 5칸' || F.amt(0.3).t !== '3줄' || F.amt(0.05).t !== '5칸') E.push('amt: 3.4는 판 3개(넘음), 0.75는 7줄과 5칸, 0.3은 3줄, 0.05는 5칸');
  const sl = (n, d, v) => F.slip({ n, d }, P(v));
  if (sl(3, 4, '3.4') !== 'join' || sl(3, 4, '0.3') !== 'numdot' || sl(19, 25, '0.19') !== 'numdot' || sl(21, 100, '2.1') !== 'place' || sl(3, 4, '7.5') !== 'place' || sl(7, 10, '0.07') !== 'place' || sl(3, 4, '0.75') !== '' || sl(3, 4, '0.8') !== '') E.push('slip: 분자.분모 join · 분자를 소수점 뒤에 numdot · 자리를 잘못 옮김 place · 정답과 그 밖은 빈 글');
  /* ② */
  const kinds = { 1: new Set(), 2: new Set(), 3: new Set() };
  for (const L of [1, 2, 3]) for (let s = 1; s <= 500; s++) {
    const q = T.gen(L, rng(s * 131 + L)), m = q.mk;
    if (!m || !m.n || !m.d || !q.kind) { bad.add(`문제에 mk(분자 · 분모)나 kind가 없어요 (별 ${L})`); continue; }
    kinds[L].add(q.kind);
    if (m.to !== 'dec' || m.sense) continue;
    if (!near(q.ans, m.n / m.d)) bad.add(`답이 틀려요 ${m.n}/${m.d} → ${q.ans}`);
    const N = m.n * F.base(m.d) / m.d, plain = m.d === 10 || m.d === 100;
    const W = plain ? [m.d === 100 ? N / 10 : N / 100] : [+`${m.n}.${m.d}`, m.n / 10 ** String(m.n).length];
    for (const v of W) if (!near(v, q.ans) && !diag(q, String(Math.round(v * 1000) / 1000))) bad.add(`실수 답에 이름을 알려 주는 말이 없어요 (${m.n}/${m.d} → ${v})`);
  }
  for (const k of ['ten', 'hun', 'd10', 'd100']) if (!kinds[1].has(k)) E.push(`별 1에 '${k}' 문제가 안 나와요`);
  for (const k of ['hun', 'd10', 'd100', 'back']) if (!kinds[2].has(k)) E.push(`별 2에 '${k}' 문제가 안 나와요`);
  if (!kinds[3].has('not1') || !kinds[3].has('noth')) E.push("뜻 문제는 '1보다 큰 것'(not1)과 '절반보다 작은 것'(noth) 둘 다 있어야 해요(가장 큰 수만 고르는 요령이 안 통하게)");
  /* ③ */
  const A = sandbox.HG_AUTO;
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene)) E.push('fdconv 칸에 plan · rev · ways[0].scene이 있어야 해요(js/05-calc-mid.js)');
  else {
    /* 틀린 규칙 하나만 쓰는 학생이 틀리는 종류: 분자 · 분모를 그대로 쓰는 학생(d10 · d100), 100분의 몇을 한 자리만 옮기는 학생(hun) */
    const RULES = { '분자 · 분모를 그대로 씀': ['d10', 'd100'], '100분의 몇을 한 자리만 옮김': ['hun'] };
    for (let s = 1; s <= 40; s++) for (const L of [1, 2]) {
      const pl = T.plan(L, rng(s * 17 + L)), rule = A.rule('fdconv', L);
      if (pl.length !== rule.count) { E.push(`별 ${L} 묶음의 문제 수가 별 규칙(${rule.count})과 달라요`); break; }
      for (const [nm, K] of Object.entries(RULES)) if (pl.length - pl.filter(p => K.includes(p.kind)).length >= rule.need) { E.push(`별 ${L}: '${nm}' 학생이 별을 받을 수 있어요(${pl.map(p => p.kind)})`); break; }
      if (L === 1 && (pl[0].kind !== 'ten' || pl.some(p => p.L !== 1))) { E.push('별 1은 10분의 몇(누구나 맞히는 문제)부터 시작해요'); break; }
      if (L === 2 && pl.filter(p => p.L === 3).length !== 1) { E.push('별 2 묶음에는 뜻 문제가 하나 있어야 해요'); break; }
    }
    const st = (box, stars) => ({ box, stars }), isNot = p => p.L === 3;
    if (isNot(T.rev(st(1, 1), 0)) || !isNot(T.rev(st(2, 1), 0)) || isNot(T.rev(st(2, 1), 0)) === isNot(T.rev(st(2, 1), 1))) E.push('복습은 계산 → 뜻으로 번갈아야 해요(다음 날은 계산, 같은 날 두 문제면 하나씩)');
    if (T.rev(st(1, 1), 0).kind !== 'd100' || T.rev(st(1, 2), 0).L !== 2) E.push('복습 계산 문제: 별 1만 받은 학생은 100칸으로 바꾸는 문제, 별 2는 섞어서');
  }
  /* ④ */
  for (let s = 1; s <= 300; s++) {
    const q = T.gen(3, rng(s * 977 + 3)), m = q.mk, v = m.n / m.d, V = q.choices.map(Number), no = +q.ans, half = q.kind === 'noth';
    if (q.type !== 'choice' || q.choices.length !== 3 || new Set(V).size !== 3 || !q.choices.includes(q.ans)) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    if (!V.some(x => near(x, v))) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (half ? !(v > 0.55 && no < 0.45) : !(no > 1)) bad.add(`'될 수 없는 답'이 될 수 있는 쪽에 있어요 (${m.n}/${m.d} → ${q.ans})`);
    if (V.filter(x => (half ? x > 0.55 && x < 1 : x > 0 && x < 1)).length !== 2) bad.add(`나머지 두 보기는 될 수 있는 쪽이어야 해요 (${m.n}/${m.d} : ${q.choices})`);
    if (!q.hk || !q.hk.w || !q.steps || !q.steps.length || !q.errc) bad.add('뜻 문제에도 힌트 · 풀이 · 오답 안내가 있어야 해요');
  }
  E.push(...bad);
  /* ⑤ */
  const sc = S && S.SCENES && S.SCENES.fdconv, src = read('js/09y-make-fdconv.js').replace(/\/\*[\s\S]*?\*\//g, '');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || typeof sc.run !== 'function' || sc.model !== 'grid') E.push('fdconv 장면은 make · run · solve가 있고 그림은 모눈 갈래(grid)예요');
  if (S.door('fdconv') !== '') E.push("첫날 그림극은 '생각하는 법' 자리에 있어서 작은 한 줄을 또 두지 않아요");
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (/\bDB\b|save\(|award\(/.test(src)) E.push('그림극 파일은 기록을 직접 쓰지 않아요(부르는 쪽이 써요)');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if ((src.match(/fill\(/g) || []).length < 6) E.push('숫자를 넣어 답을 만드는 자리가 너무 적어요');
  for (const m of src.matchAll(/say\((`[^`]*`|'[^']*')/g)) if ((m[1].match(/<br>/g) || []).length > 1) E.push(`말은 두 줄 안으로: ${m[1].slice(0, 60)}`);
  if (/HG_SEE\.add\('fdconv'/.test(read('js/09x-see-more.js'))) E.push("예전 '보기 둘 고르기' 장면(js/09x-see-more.js의 fdconv)은 지워요");
  return E;
}
