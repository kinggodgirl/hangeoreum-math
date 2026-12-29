/* [T268] 분수 더하기 · 빼기: 답을 만들어야 넘어가는 그림극 · 이어지는 연습이 그 생각을 쓰기 · 틀리면 내 답으로 그림 · 뜻을 묻는 복습(선생님 2026-12-29, 총정리 2-3 사) */
export default function ({ sandbox, vm, read }) {
  const E = [], S = sandbox.HG_SEE, K = sandbox.HG_MAKE, T = (sandbox.CALC || []).find(t => t.id === 'fracop') || sandbox.__T?.CALC?.find(t => t.id === 'fracop');
  if (!T) return ["기초 연산 칸 'fracop'을 못 찾았어요"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), val = f => f[0] / f[1], gcd = (a, b) => b ? gcd(b, a % b) : a, near = (a, b) => Math.abs(a - b) < 1e-9;
  const key = q => q.q + '|' + q.ans;

  /* ① 이어지는 연습이 방금 본 생각을 써요: 별 1 = 통분해서 더하기, 별 2 = 더하기 · 빼기 섞기 */
  if (T.lv.length !== 2 || !/통분/.test(T.lv[0]) || /분모가 같은/.test(T.lv[0]) || !/섞/.test(T.lv[1])) E.push(`별 1은 통분해서 더하기, 별 2는 섞어서여야 해요(${T.lv.join(' / ')})`);
  const kinds = { 1: new Set(), 2: new Set(), 3: new Set() }, bad = new Set();
  for (const L of [1, 2, 3]) for (let s = 1; s <= 600; s++) {
    const q = T.gen(L, rng(s * 7919 + L)), fr = q.fr;
    if (!fr || !Array.isArray(fr.P) || fr.P.length !== 2 || !['+', '−'].includes(fr.op)) { bad.add(`별 ${L}: 문제에 그림을 그릴 수(fr)가 없어요`); break; }
    kinds[L].add(q.kind);
    const [a, b] = fr.P.map(val), right = fr.op === '+' ? a + b : a - b, big = fr.op === '+' ? Math.max(a, b) : a;
    if (fr.P.some(p => gcd(p[0], p[1]) !== 1 || p[0] < 1 || p[0] >= p[1])) bad.add(`별 ${L}: 문제에 나오는 분수는 약분된 진분수여야 해요(${JSON.stringify(fr.P)})`);
    if (!(right > 0)) bad.add(`별 ${L}: 답이 0이거나 0보다 작아요(${JSON.stringify(fr)})`);
    if (L === 1 && (fr.op !== '+' || !(right < 1))) bad.add('별 1은 합이 1보다 작은 더하기만 나와요');
    if (L === 2 && fr.P[0][1] === fr.P[1][1]) bad.add('별 2에는 분모가 다른 문제만 나와요(시작점 찾기가 통분을 보는 문제예요)');
    if (L < 3) {
      if (!near(q.ans, right)) bad.add(`별 ${L}: 답이 틀려요 ${JSON.stringify(fr)} → ${q.ans}`);
      if (fr.op === '+' && !near(val(fr.P[0]), val(fr.P[1]))) {   /* 위끼리 아래끼리 더한 답은 늘 긴 쪽보다 짧아요 → 막대에 대 보면 스스로 알아요 */
        const w = (fr.P[0][0] + fr.P[1][0]) / (fr.P[0][1] + fr.P[1][1]);
        if (!(q.errs || []).some(e => near(e.a, w))) bad.add('위끼리 아래끼리 더한 오답을 못 알아봐요');
      }
    } else {   /* ④ 계산하지 않고 고르기: 될 수 없는 것이 딱 하나 */
      const V = q.choices.map(c => val(c.split('/').map(Number))), no = V.map(v => fr.op === '+' ? v <= big : v >= big);
      if (q.type !== 'choice' || new Set(q.choices).size !== 3) bad.add('답이 될 수 없는 것 고르기는 서로 다른 보기 셋이어야 해요');
      else if (no.filter(Boolean).length !== 1 || q.choices[no.indexOf(true)] !== q.ans) bad.add(`될 수 없는 답이 하나가 아니거나 정답이 달라요 ${JSON.stringify(fr)} ${q.choices} → ${q.ans}`);
      if (!V.some(v => near(v, right))) bad.add('보기 가운데 하나는 진짜 답이어야 해요');
      if (V.some(v => Math.abs(v - big) < 0.03)) bad.add(`보기가 처음 막대와 너무 비슷해서 눈으로 견줄 수 없어요 ${JSON.stringify(fr)} ${q.choices}`);
      if (!q.hk || !q.hk.w || !q.steps || !q.steps.length || !q.errc) bad.add('고르기 문제에도 힌트 · 풀이 · 오답 안내가 있어야 해요');
    }
  }
  E.push(...bad);
  for (const k of ['same', 'multi', 'unlike']) if (!kinds[1].has(k)) E.push(`별 1에 '${k}' 문제가 안 나와요`);
  for (const k of ['add', 'sub']) if (!kinds[2].has(k)) E.push(`별 2에 '${k}' 문제가 안 나와요`);
  if (!kinds[3].has('not') || !kinds[3].has('notm')) E.push('답이 될 수 없는 것 고르기는 더하기와 빼기 둘 다 있어야 해요(가장 작은 것만 고르는 요령이 안 통하게)');

  /* ② 한 묶음의 차례: 별 1은 같은 분모 → 배수 → 서로 다른 분모, 별 2에는 뜻을 묻는 문제가 하나 */
  const A = sandbox.HG_AUTO, order = { same: 0, multi: 1, unlike: 2 };
  if (typeof T.plan !== 'function') E.push('칸이 정한 차례(plan)가 없어요');
  else for (let s = 1; s <= 40; s++) {
    const one = T.plan(1, rng(s)), two = T.plan(2, rng(s));
    if (one.length !== A.rule('fracop', 1).count || two.length !== A.rule('fracop', 2).count) { E.push('차례의 문제 수가 별 규칙(HG_AUTO.rule)과 달라요'); break; }
    if (one.some((p, i) => i && order[p.kind] < order[one[i - 1].kind]) || one[0].kind !== 'same' || one.filter(p => p.kind === 'unlike').length < 2) { E.push('별 1은 쉬운 것부터(같은 분모 → 배수 → 서로 다른 분모) 나와야 해요'); break; }
    if (two.filter(p => p.L === 3).length !== 1) { E.push('별 2 묶음에는 답이 될 수 없는 것 고르기가 하나 있어야 해요'); break; }
  }
  const cq = vm.runInContext('calcQ', sandbox);
  for (const [L, kind] of [[1, 'unlike'], [2, 'sub'], [3, 'not']]) {
    const q = cq(T, L, rng(77 + L), kind);
    if (q.kind !== kind || q.regen().kind !== kind) E.push(`고른 종류(${kind})의 문제와, 틀린 뒤 비슷한 문제가 같은 종류여야 해요`);
    if (key(T.gen(q.lv, rng(q.seed))) !== key(q)) E.push('⚑ 신고에 적힌 단계와 번호로 같은 문제를 다시 만들 수 있어야 해요');
  }

  /* ③ 오늘의 계산: 그림극이 아니라 문제로. 뜻을 묻는 문제와 계산 문제가 번갈아 */
  const day = (box, stars) => vm.runInContext(`(()=>{const keep=JSON.stringify(DB);try{for(const k of Object.keys(DB))delete DB[k];DB._calc={fracop:{stars:${stars},box:${box},n:3,due:'2020-01-01',ways:{0:1}}};localStorage.setItem('hangeoreum-calc-exam','false');
    const out=[];for(let s=1;s<=12;s++)drillPlan(mulberry(s*31),6,{noPre:1}).Q.filter(q=>q.tid==='fracop').forEach(q=>out.push({kind:q.kind,lv:q.lv}));return JSON.stringify(out)}
    finally{for(const k of Object.keys(DB))delete DB[k];Object.assign(DB,JSON.parse(keep));localStorage.removeItem('hangeoreum-calc-exam')}})()`, sandbox);
  if (typeof T.rev !== 'function') E.push('복습 문제를 고르는 규칙(rev)이 없어요');
  else {
    const isNot = p => p.L === 3, st = (box, stars) => ({ box, stars });
    if (isNot(T.rev(st(1, 1), 0)) || !isNot(T.rev(st(2, 1), 0)) || isNot(T.rev(st(3, 2), 0)) || !isNot(T.rev(st(4, 2), 0)) || isNot(T.rev(st(0, 0), 0))) E.push('복습은 계산 → 뜻 → 계산 → 뜻으로 번갈아야 해요(다음 날은 계산)');
    if (isNot(T.rev(st(2, 1), 0)) === isNot(T.rev(st(2, 1), 1))) E.push('같은 날 두 문제면 하나는 계산, 하나는 뜻이어야 해요');
    if (T.rev(st(2, 1), 0).kind !== 'not') E.push('빼기를 아직 안 배운 학생(별 1)에게는 더하기로만 물어요');
    if (T.rev(st(1, 1), 0).kind === 'same') E.push('복습은 통분이 필요한 문제여야 해요');
    const d1 = JSON.parse(day(1, 1)), d2 = JSON.parse(day(2, 1));
    if (!d1.length || !d2.length || !d2.some(q => q.lv === 3) || !d1.some(q => q.lv !== 3)) E.push(`오늘의 계산이 복습 규칙을 안 써요(다음 날 ${JSON.stringify(d1.slice(0, 3))} · 그다음 ${JSON.stringify(d2.slice(0, 3))})`);
  }

  /* ⑤ 틀렸을 때 그림: 내 답을 그 문제 막대에 대 보기 */
  const F = K && K.frac;
  if (!F) return E.concat('HG_MAKE.frac이 없어요 — js/09y-make.js · js/09y-make-frac.js');
  const add = { P: [[3, 4], [1, 6]], op: '+' }, sub = { P: [[3, 4], [1, 6]], op: '−' }, J = (fr, v) => F.judge(fr, F.parse(v));
  const want = [[add, '4/10', 'short'], [add, '5/6', 'less'], [add, '1', 'more'], [add, '0.92', 'near'], [add, '−1/6', 'zero'], [add, '3/0', 'none'], [sub, '11/12', 'long'], [sub, '2/3', 'more'], [sub, '1/2', 'less'], [sub, '0', 'zero']];
  for (const [fr, v, w] of want) if (J(fr, v) !== w) E.push(`judge: 3/4 ${fr.op} 1/6에 ${v} → ${J(fr, v)} (기대: ${w})`);
  for (let s = 1; s <= 300; s++) {
    const q = T.gen(1 + s % 2, rng(s * 13)), fr = q.fr, n = F.least(fr);
    if (fr.op === '+' && J(fr, `${fr.P[0][0] + fr.P[1][0]}/${fr.P[0][1] + fr.P[1][1]}`) !== 'short') { E.push(`위끼리 아래끼리 더한 답이 긴 쪽보다 짧지 않아요 ${JSON.stringify(fr)}`); break; }
    if (F.fits(fr, n).includes(false) || Array.from({ length: n - 1 }, (_, i) => i + 1).some(m => !F.fits(fr, m).includes(false))) { E.push(`least: 둘 다 딱 맞는 가장 큰 조각이 아니에요 ${JSON.stringify(fr)} → ${n}`); break; }
    if (n > 24) { E.push(`조각이 너무 잘아서 그림에서 셀 수 없어요(1/${n})`); break; }
  }

  /* ⑥ 끼울 자리와 화면 약속 */
  const sc = S && S.SCENES.fracop;
  if (!sc || !sc.make || typeof sc.solve !== 'function' || typeof sc.run !== 'function') E.push("'fracop' 장면은 답을 만드는 장면(make)이고, 틀렸을 때 그림(solve)도 있어야 해요");
  if (S.door('fracop') !== '') E.push("첫날 그림극은 '생각하는 법' 자리에 있어서 작은 한 줄을 또 두지 않아요");
  if (!T.ways[0].scene) E.push("분수 더하기 · 빼기의 '생각하는 법'은 그림극이어야 해요");
  if (!/HG_SEE\.way\(/.test(read('js/05-calc-keys.js'))) E.push("'생각하는 법'에서 그림극을 여는 자리가 없어요(js/05-calc-keys.js wayFlow)");
  const list = read('js/05-calc-list.js');
  if (!/HG_SEE\.afterWrong\([^)]*\),q,v,/.test(list)) E.push('틀렸을 때 학생이 쓴 답(v)과 다음 문제로 가는 길을 그림에 넘겨야 해요(js/05-calc-list.js)');
  if (!/HG_SEE\.solve\(q,null,/.test(list)) E.push("'도움: 쪼개서 풀기'도 같은 그림이어야 해요(js/05-calc-list.js)");
  const src = [read('js/09y-make.js'), read('js/09y-make-frac.js')].map(s => s.replace(/\/\*[\s\S]*?\*\//g, ''));
  if (/\bDB\b|save\(|award\(/.test(src.join('\n'))) E.push('그림극 파일은 기록을 직접 쓰지 않아요(부르는 쪽이 써요)');
  if (/opacity/.test(src.join('\n'))) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if (!/prefers-reduced-motion/.test(src[0])) E.push('움직임 줄이기 기기에서는 바로 바뀌어야 해요');
  if ((src[1].match(/fill\(/g) || []).length < 4) E.push('숫자를 넣어 답을 만드는 자리가 너무 적어요');
  if (/['"`](짧|길)['"`]/.test(src[1])) E.push("'짧'과 '길'에 같은 끝말을 붙이면 '짧어요'가 돼요. '짧아요' · '길어요'로 통째로 써요");
  for (const m of src[1].matchAll(/say\((`[^`]*`|'[^']*')/g)) if ((m[1].match(/<br>/g) || []).length > 1) E.push(`말은 두 줄 안으로: ${m[1].slice(0, 60)}`);
  return E;
}
