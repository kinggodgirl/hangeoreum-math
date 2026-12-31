/* [T280] 부호가 있는 곱셈·나눗셈: 틀린 규칙 하나로는 별을 못 받는 묶음 · 틀렸을 때 그 실수에 맞는 말(가상 학생 검사 2026-12-31, 선생님 '전부 다 고쳐', 총정리 1-5 · 2-3) */
export default function ({ sandbox, vm }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'signmul') || sandbox.__T?.CALC?.find(t => t.id === 'signmul');
  if (!T) return ["기초 연산 칸 'signmul'을 못 찾았어요"];
  if (typeof T.plan !== 'function') return ['signmul에 한 묶음의 차례(plan)가 있어야 해요'];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox);
  const nums = q => [...String(q).replace(/<[^>]+>/g, '').matchAll(/\(([+−])(\d+)\)/g)].map(m => (m[1] === '−' ? -1 : 1) * +m[2]);
  /* 잘 알려진 틀린 규칙: 답의 크기는 맞고 부호만 그 규칙대로 */
  const RULES = {
    '음수가 있으면 답도 −': v => v.some(x => x < 0) ? -1 : 1,
    '부호는 앞 수를 따라감': v => Math.sign(v[0]),
    '부호를 안 봄(늘 +)': () => 1,
    '음수가 둘 넘으면 늘 +': v => v.filter(x => x < 0).length >= 2 ? 1 : v.some(x => x < 0) ? -1 : 1,
  };
  const bad = new Set();
  for (const L of [1, 2]) {
    const need = L === 1 ? 4 : 7, cnt = L === 1 ? 5 : 8;
    for (let s = 1; s <= 300; s++) {
      const r = rng(s * 131 + L), Q = [];
      for (const p of T.plan(L, r)) { let q; for (let k = 0; k < 12; k++) { q = T.gen(p.L, r); for (let j = 0; j < 400 && q.kind !== p.kind; j++) q = T.gen(p.L, r); if (!Q.some(x => x.q === q.q)) break; } Q.push(q); }
      if (Q.length !== cnt) { bad.add(`별 ${L} 묶음은 ${cnt}문제여야 해요(${Q.length})`); break; }
      if (Q.some((q, i) => q.kind !== T.plan(L, rng(s * 131 + L))[i].kind)) bad.add(`별 ${L}: 차례가 바라는 꼴(kind)의 문제가 안 나와요`);
      for (const q of Q) {
        const v = nums(q.q), div = /÷/.test(q.q), right = div ? v[0] / v[1] : v.reduce((a, c) => a * c, 1);
        if (right !== q.ans) bad.add(`답이 틀려요 ${q.q} → ${q.ans}`);
        const e = (q.errs || []).find(x => x.a === -q.ans);
        if (!e) bad.add(`부호만 틀린 답에 말이 없어요(${q.kind})`);
        else if (v.every(x => x < 0) && v.length === 2 && !/늘 −는 아니/.test(e.m)) bad.add('음수끼리 문제에 −를 쓰면 "음수가 있다고 답이 늘 −는 아니에요"라고 말해 줘요');
        if ((q.errs || []).some(x => x.a === q.ans)) bad.add(`정답과 같은 오답 말이 있어요 ${q.q}`);
        if (L === 1 && q.steps[0].t !== '두 수의 부호는?') bad.add('쪼개서 풀기는 부호부터 물어요(부호 먼저)');
      }
      if (Q.filter(q => /^nn/.test(q.kind)).length < 2) bad.add(`별 ${L} 묶음에 음수끼리 문제가 둘 이상 있어야 해요`);
      for (const nm in RULES) {
        if (L === 1 && /둘 넘으면/.test(nm)) continue;   /* 두 수에서는 맞는 생각이에요. 셋 곱하기(별 2)에서 걸러요 */
        const ok = Q.filter(q => RULES[nm](nums(q.q)) * Math.abs(q.ans) === q.ans).length;
        if (ok >= need) bad.add(`'${nm}' 학생이 별 ${L}을 받아요(${ok}/${cnt})`);
      }
    }
  }
  /* 한 문제씩 낼 때(오늘의 계산 · 복습)도 음수끼리가 3분의 1은 넘게 */
  let nn = 0; const N = 600;
  for (let s = 1; s <= N; s++) if (/^nn/.test(T.gen(1, rng(s * 17)).kind)) nn++;
  if (nn / N < 1 / 3) bad.add(`별 1 문제에서 음수끼리가 너무 적어요(${nn}/${N})`);
  return [...E, ...bad];
}
