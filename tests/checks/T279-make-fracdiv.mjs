/* [T279] 분수 나누기: 답을 만들어야 넘어가는 장보기 그림극(선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강", 총정리 2-3 사)
   ① 화면 없는 함수(parse · answer · pieces · mode · judge · slip) ② 문제마다 그 문제의 수(fr)가 있고, 잘 알려진 실수 답에는 실수 이름 말이 있어요
   ③ 별 1은 그림극의 생각(몇 번 들어가는지 세기)을 쓰는 문제, 한 묶음의 차례(plan)는 쉬운 것부터, 별 3에는 뜻 문제 하나, 복습은 계산과 뜻을 번갈아
   ④ 뜻 문제의 '될 수 없는 답'은 정말 될 수 없고, 가장 큰 수 · 가장 작은 수 고르기로는 다 못 맞혀요 ⑤ 그림극 등록과 끼울 자리 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'fracdiv') || sandbox.__T?.CALC?.find(t => t.id === 'fracdiv'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.fdiv, S = sandbox.HG_SEE;
  if (!T || !F || typeof F.slip !== 'function') return ["'fracdiv' 칸이나 HG_MAKE.fdiv가 없어요 — js/09y-make-fracdiv.js"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), val = p => p[0] / p[1], gcd = (a, b) => b ? gcd(b, a % b) : a, near = (a, b) => Math.abs(a - b) < 1e-9, bad = new Set();
  const fr = (a, b, c, d) => ({ P: [[a, b], [c, d]], op: '÷' }), txt = v => { const [n, d] = String(v).split('/').map(Number); return d ? n / d : n; };
  /* ① */
  if (String(F.answer(fr(1, 2, 3, 4))) !== '2,3' || String(F.answer(fr(3, 1, 1, 4))) !== '12,1' || String(F.answer(fr(2, 3, 4, 1))) !== '1,6') E.push('answer: 1/2 ÷ 3/4 = 2/3 · 3 ÷ 1/4 = 12 · 2/3 ÷ 4 = 1/6');
  const p = F.pieces(fr(1, 2, 3, 4));
  if (p.n !== 4 || p.m !== 2 || p.k !== 3) E.push('pieces: 1/2 ÷ 3/4는 1/4 조각으로 2조각 ÷ 3조각');
  if (F.mode(fr(3, 1, 1, 4)) !== 'count' || F.mode(fr(4, 5, 2, 5)) !== 'count' || F.mode(fr(2, 3, 4, 1)) !== 'share' || F.mode(fr(1, 2, 3, 4)) !== 'same') E.push('mode: 딱 떨어지면 count · 자연수로 나누면 share · 그 밖은 same');
  const J = (f, v) => F.judge(f, F.parse(v)), SL = (f, v) => F.slip(f, F.parse(v));
  if (J(fr(1, 2, 1, 4), '1/8') !== 'less' || J(fr(1, 2, 1, 4), '4') !== 'more' || J(fr(1, 2, 1, 4), '0') !== 'none' || J(fr(1, 2, 1, 4), 'x') !== 'none' || J(fr(1, 2, 1, 4), '2.01') !== 'near') E.push('judge: 내 답만큼 뒤 수를 이은 길이가 앞 수보다 짧으면 less · 길면 more · 그릴 수 없으면 none');
  if (SL(fr(1, 3, 3, 4), '3/12') !== 'noflip' || SL(fr(1, 3, 3, 4), '9/4') !== 'front' || SL(fr(1, 3, 3, 4), '4/9') !== '' || SL(fr(1, 3, 3, 4), '5') !== '' || SL(fr(5, 7, 3, 1), '15/7') !== 'noflip') E.push('slip: 그대로 곱함 noflip · 앞 수를 뒤집음 front · 정답과 그 밖은 빈 글');
  /* ② */
  const kinds = { 1: new Set(), 2: new Set(), 3: new Set() };
  for (const L of [1, 2, 3]) for (let s = 1; s <= 500; s++) {
    const q = T.gen(L, rng(s * 131 + L)), f = q.fr; kinds[L].add(q.kind);
    if (!q.kind) bad.add(`문제에 kind가 없어요 (별 ${L})`);
    if (q.kind === 'rec') { if (L !== 2 || q.type !== 'choice' || !q.errc) bad.add('역수 고르기는 별 2에만, 오답마다 까닭이 있어야 해요'); continue; }
    if (!f || f.op !== '÷' || !Array.isArray(f.P) || f.P.length !== 2) { bad.add(`문제에 그림을 그릴 수(fr)가 없어요 (별 ${L})`); continue; }
    const [A, P] = f.P, a = val(A), d = val(P), right = a / d;
    if (!near(q.ans, right)) bad.add(`답이 틀려요 ${JSON.stringify(f)} → ${q.ans}`);
    if (f.P.some(x => gcd(x[0], x[1]) !== 1)) bad.add(`문제에 나오는 분수는 약분돼 있어야 해요 ${JSON.stringify(f.P)}`);
    if (L === 1 && (!near(right, Math.round(right)) || F.mode(f) !== 'count' || !(d < 1) || right > 16)) bad.add(`별 1은 1보다 작은 수로 나눠 몇 번 들어가는지 세면 되는 문제예요(답이 16까지의 자연수) ${JSON.stringify(f)}`);
    const pc = F.pieces(f);
    if (F.mode(f) === 'same' && (pc.n > 12 || pc.m > 36 || pc.k > 18)) bad.add(`조각이 너무 잘아서 그림에서 셀 수 없어요 ${JSON.stringify(f)}`);
    if (F.mode(f) === 'share' && A[1] * P[0] > 24) bad.add(`조각이 너무 잘아서 그림에서 셀 수 없어요 ${JSON.stringify(f)}`);
    /* 잘 알려진 실수: 뒤집지 않고 그대로 곱함 · 앞 수를 뒤집음 */
    for (const [n, m, nm] of [[A[0] * P[0], A[1] * P[1], '그대로 곱한'], [A[1] * P[0], A[0] * P[1], '앞 수를 뒤집은']]) if (!near(n / m, right) && !diag(q, `${n}/${m}`)) bad.add(`${nm} 답에 이름을 알려 주는 말이 없어요 (${q.kind} ${JSON.stringify(f.P)})`);
  }
  for (const k of ['nu', 'su', 'fu', 'nn']) if (!kinds[1].has(k)) E.push(`별 1에 '${k}' 문제가 안 나와요`);
  for (const k of ['rec', 'uf', 'ff']) if (!kinds[2].has(k)) E.push(`별 2에 '${k}' 문제가 안 나와요`);
  for (const k of ['ff', 'fn', 'uf']) if (!kinds[3].has(k)) E.push(`별 3에 '${k}' 문제가 안 나와요`);
  /* ③ */
  if (T.lv.length !== 3 || !/몇 번/.test(T.lv[0]) || /역수/.test(T.lv[0])) E.push(`별 1은 그림극의 생각(몇 번 들어가는지 세기)을 쓰는 문제여야 해요(${T.lv[0]})`);
  if (typeof T.plan !== 'function' || typeof T.rev !== 'function' || !(T.ways[0] && T.ways[0].scene)) E.push("fracdiv 칸에 plan · rev · ways[0].scene이 있어야 해요(js/05-calc-mid.js)");
  else {
    const A = sandbox.HG_AUTO, cq = vm.runInContext('calcQ', sandbox);
    for (let s = 1; s <= 30; s++) {
      const P = [1, 2, 3].map(L => T.plan(L, rng(s * 17 + L)));
      if (P.some((x, i) => x.length !== A.rule('fracdiv', i + 1).count)) { E.push(`차례의 문제 수가 별 규칙(HG_AUTO.rule)과 달라요(${P.map(x => x.length)})`); break; }
      if (P[0].some(x => x.L !== 1) || P[0][0].kind !== 'nu' || P[0][4].kind !== 'nn') { E.push('별 1은 쉬운 것부터(자연수 ÷ 단위분수 → … → 자연수 ÷ 분수)'); break; }
      if (P[1].filter(x => x.kind === 'rec').length !== 1 || P[2].filter(x => x.L === 4).length !== 1 || P[0].concat(P[1]).some(x => x.L === 4)) { E.push('별 2에는 역수 고르기가 하나, 뜻 문제는 별 3 묶음에만 하나'); break; }
    }
    for (const [L, kind] of [[1, 'nn'], [2, 'ff'], [3, 'fn'], [4, 'notn']]) {
      const q = cq(T, L, rng(77 + L), kind);
      if (q.kind !== kind || q.regen().kind !== kind) E.push(`고른 종류(${kind})의 문제와, 틀린 뒤 비슷한 문제가 같은 종류여야 해요`);
    }
    const isNot = x => x.L === 4, st = (box, stars) => ({ box, stars });
    if (isNot(T.rev(st(1, 1), 0)) || !isNot(T.rev(st(2, 1), 0)) || isNot(T.rev(st(3, 3), 0)) || !isNot(T.rev(st(4, 3), 0)) || isNot(T.rev(st(0, 0), 0))) E.push('복습은 계산 → 뜻 → 계산 → 뜻으로 번갈아야 해요(다음 날은 계산)');
    if (isNot(T.rev(st(2, 1), 0)) === isNot(T.rev(st(2, 1), 1))) E.push('같은 날 두 문제면 하나는 계산, 하나는 뜻이어야 해요');
    if (T.rev(st(1, 1), 0).L !== 1 || T.rev(st(2, 1), 0).kind !== 'not') E.push('별 1만 받은 학생에게는 별 1 문제와 1보다 작은 수로 나누는 뜻 문제만 물어요');
  }
  /* ④ */
  let big = 0, small = 0; const N = 300, seen = new Set();
  for (let s = 1; s <= N; s++) {
    const q = T.gen(4, rng(s * 977 + 4)), f = q.fr;
    if (q.type !== 'choice' || !['not', 'notn'].includes(q.kind) || q.choices.length !== 3 || new Set(q.choices).size !== 3 || !q.choices.includes(q.ans) || !f) { bad.add('뜻 문제는 서로 다른 보기 셋에서 고르기예요'); continue; }
    seen.add(q.kind);
    const a = val(f.P[0]), d = val(f.P[1]), V = q.choices.map(txt), no = txt(q.ans), up = d < 1;
    if ((q.kind === 'not') !== up) bad.add('not은 1보다 작은 수로, notn은 자연수로 나누는 문제예요');
    if (!V.some(v => near(v, a / d))) bad.add('뜻 문제 보기에 진짜 답이 있어야 해요');
    if (up ? !(no < a) : !(no > a)) bad.add(`'될 수 없는 답'이 될 수 있는 쪽에 있어요 ${JSON.stringify(f.P)} → ${q.ans}`);
    if (V.filter(v => (up ? v > a : v < a)).length !== 2) bad.add(`나머지 두 보기는 될 수 있는 쪽이어야 해요 ${JSON.stringify(f.P)} : ${q.choices}`);
    if (V.some(v => Math.abs(v - a) < 0.03 * Math.max(1, a))) bad.add(`보기가 처음 수와 너무 비슷해서 눈으로 견줄 수 없어요 ${JSON.stringify(f.P)} : ${q.choices}`);
    if (!q.hk || !q.hk.w || !q.steps || !q.steps.length || !q.errc) bad.add('고르기 문제에도 힌트 · 풀이 · 오답 안내가 있어야 해요');
    if (no === Math.max(...V)) big++; if (no === Math.min(...V)) small++;
  }
  if (seen.size !== 2) bad.add('뜻 문제는 1보다 작은 수로 나누기와 자연수로 나누기 둘 다 있어야 해요');
  if (big > N * 0.8 || small > N * 0.8) bad.add(`뜻 문제를 '늘 가장 큰 수'(${big}/${N})나 '늘 가장 작은 수'(${small}/${N})로 맞힐 수 있어요`);
  E.push(...bad);
  /* ⑤ */
  const sc = S && S.SCENES && S.SCENES.fracdiv, src = read('js/09y-make-fracdiv.js').replace(/\/\*[\s\S]*?\*\//g, '');
  if (!sc || !sc.make || typeof sc.solve !== 'function' || typeof sc.run !== 'function' || sc.model !== 'bar') E.push('fracdiv 장면은 make · solve가 있고 그림은 분수 갈래(막대 bar)예요');
  if (S.door('fracdiv') !== '') E.push("첫날 그림극은 '생각하는 법' 자리에 있어서 작은 한 줄을 또 두지 않아요");
  if (S.wrongLine({ tid: 'fracdiv', kind: 'rec' }) !== '' || !/seeAgain/.test(S.wrongLine({ tid: 'fracdiv', fr: {} }))) E.push('그 문제의 수(fr)가 없는 문제(역수 고르기)에는 그림으로 다시 보기 줄을 두지 않아요(누르면 첫날 그림극이 통째로 열려요)');
  if (/\bask\(|why:/.test(src)) E.push('답을 만드는 장면에는 보기 둘 고르기(ask · why)를 두지 않아요(총정리 2-3 사 2번)');
  if (/\bDB\b|save\(|award\(/.test(src)) E.push('그림극 파일은 기록을 직접 쓰지 않아요(부르는 쪽이 써요)');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if ((src.match(/fill\(/g) || []).length < 8) E.push('숫자를 넣어 답을 만드는 자리가 너무 적어요');
  for (const m of src.matchAll(/say\((`[^`]*`|'[^']*')/g)) if ((m[1].match(/<br>/g) || []).length > 1) E.push(`말은 두 줄 안으로: ${m[1].slice(0, 60)}`);
  return E;
}
