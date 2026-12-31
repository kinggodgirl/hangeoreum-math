/* [T282] 계산 순서 칸: 가상 학생 검사(T270)에서 걸린 곳 — 앞에서부터 차례로 계산하는 학생이 별 2(괄호 먼저)를 받을 수 있었어요(선생님 2026-12-31 '전부 다 고쳐')
   ① 묶음의 차례(plan)대로 낸 문제를 앞에서부터만 계산하면 어느 별도 못 받아요 ② 괄호를 못 본 척 곱셈부터 하는 학생도 별 2를 못 받아요 ③ 별 2에서 그 두 가지 틀린 답에는 실수 이름을 알려 주는 말이 나와요 */
export default function ({ sandbox, vm }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'order') || sandbox.__T?.CALC?.find(t => t.id === 'order');
  if (!T || typeof T.plan !== 'function') return ["'order' 칸이나 그 칸의 plan이 없어요"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), calcQ = vm.runInContext('calcQ', sandbox), diag = vm.runInContext('diagnose', sandbox);
  const txt = q => String(q.q).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const op = (v, o, b) => o === '+' ? v + b : o === '−' ? v - b : o === '×' ? v * b : v / b;
  const ltr = t => { const k = t.replace(/[()]/g, '').split(' '); let v = +k[0]; for (let i = 1; i < k.length; i += 2) v = op(v, k[i], +k[i + 1]); return v; };   // 앞에서부터 차례로
  const mul = t => { const k = t.replace(/[()]/g, '').split(' ').map(x => /\d/.test(x) ? +x : x); for (let i = 1; i < k.length;) { if (k[i] === '×' || k[i] === '÷') k.splice(i - 1, 3, op(k[i - 1], k[i], k[i + 1])); else i += 2; } let v = k[0]; for (let i = 1; i < k.length; i += 2) v = op(v, k[i], k[i + 1]); return v; };   // 괄호를 못 본 척 곱셈 · 나눗셈부터
  const bad = new Set(), need = L => L >= T.lv.length ? 7 : 4, cnt = L => L >= T.lv.length ? 8 : 5;
  for (let L = 1; L <= T.lv.length; L++) for (let s = 1; s <= 300; s++) {
    const r = rng(s * 97 + L), P = T.plan(L, r), Q = P.map(p => calcQ(T, p.L, r, p.kind));
    if (P.length !== cnt(L)) bad.add(`별 ${L} 묶음은 ${cnt(L)}문제여야 해요(${P.length})`);
    Q.forEach((q, i) => { if (q.kind !== P[i].kind) bad.add(`별 ${L}: plan의 종류 '${P[i].kind}' 문제가 안 나와요`); });
    for (const [nm, f, from] of [['앞에서부터 차례로 계산', ltr, 1], ['괄호를 못 본 척 곱셈부터', mul, 2]]) {
      if (L < from) continue;
      const ok = Q.filter(q => Math.abs(f(txt(q)) - q.ans) < 1e-9).length;
      if (ok >= need(L)) bad.add(`별 ${L}: '${nm}'만 하는 학생이 ${ok}/${Q.length}로 별을 받아요`);
      if (L === 2) for (const q of Q) { const v = f(txt(q)); if (Math.abs(v - q.ans) > 1e-9 && v > 0 && Number.isInteger(v) && !diag(q, String(v))) bad.add(`별 2: '${nm}' 답에 실수 이름을 알려 주는 말이 없어요 (${txt(q)} → ${v})`); }
    }
  }
  return [...E, ...bad];
}
