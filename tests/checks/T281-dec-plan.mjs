/* [T281] 소수 계산: 가상 학생 검사에서 걸린 두 곳(선생님 2026-12-31 '전부 다', 총정리 2-3 사 10번)
   ① 0을 붙여 쓴 답(8.1 × 10 = 8.10) · 끝자리를 맞춰 뺀 답에 실수 이름을 알려 줘요 ② 한 가지 틀린 규칙만 가진 학생은 어느 별 묶음에서도 별을 못 받아요(묶음마다 그 실수가 두 문제 넘게 걸려요) */
export default function ({ sandbox, vm }) {
  const T = (sandbox.CALC || []).find(t => t.id === 'dec') || sandbox.__T?.CALC?.find(t => t.id === 'dec');
  if (!T || typeof T.plan !== 'function') return ["'dec' 칸이나 그 칸의 plan이 없어요"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), calcQ = vm.runInContext('calcQ', sandbox), txt = q => String(q.q).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), bad = new Set();
  const dp = s => (s.split('.')[1] || '').length, two = (t, re) => { const m = re.exec(t); return m ? m.slice(1) : null; };
  /* 틀린 규칙(tests/tools/vstudent-calc.mjs의 dec와 같은 생각) */
  const RULES = {
    '0 붙이기': t => { const m = two(t, /^(\d+\.\d+) × (10|100)$/); return m ? m[0] + m[1].slice(1) : null; },
    '끝자리 맞춰 더하고 빼기': t => { const m = two(t, /^(\d+(?:\.\d+)?) ([+−]) (\d+(?:\.\d+)?)$/); if (!m || dp(m[0]) === dp(m[2])) return null; const a = +m[0].replace('.', ''), b = +m[2].replace('.', ''); return String((m[1] === '+' ? a + b : Math.abs(a - b)) / 10 ** Math.max(dp(m[0]), dp(m[2]))); },
    '소수점 안 찍기': t => { const m = two(t, /^(\d+\.\d+) × (\d+)$/); return m && ![10, 100].includes(+m[1]) ? String(+m[0].replace('.', '') * +m[1]) : null; },
  };
  const need = L => L >= T.lv.length ? 7 : 4;
  for (const L of [1, 2, 3]) for (let s = 1; s <= 150; s++) {
    const r = rng(s * 977 + L), Q = T.plan(L, r).map(p => calcQ(T, p.L, r, p.kind));
    if (Q.length !== (L >= T.lv.length ? 8 : 5)) bad.add(`별 ${L} 묶음의 문제 수가 달라요(${Q.length})`);
    for (const [nm, f] of Object.entries(RULES)) {
      if (L === 1 && nm !== '0 붙이기' || L === 2 && nm !== '끝자리 맞춰 더하고 빼기') continue;
      let ok = 0;
      for (const q of Q) { const v = f(txt(q)); if (v == null || Math.abs(+v - q.ans) < 1e-9) { ok++; continue; } if (!diag(q, v)) bad.add(`'${nm}' 답에 실수 이름을 알려 주는 말이 없어요 (${txt(q)} → ${v})`); }
      if (ok >= need(L)) bad.add(`'${nm}' 학생이 별 ${L}을 받아요 (${Q.map(txt).join(' | ')})`);
    }
  }
  /* 묶음 밖(오늘의 계산 · 복습)에서 나오는 문제도 수가 맞고 종류 이름이 있어요 */
  for (const L of [1, 2, 3]) for (let s = 1; s <= 300; s++) { const q = T.gen(L, rng(s * 53 + L)); if (!q.kind || !Number.isFinite(q.ans) || q.ans <= 0 || q.errs.some(e => Math.abs(e.a - q.ans) < 1e-9)) bad.add(`문제가 이상해요 (${txt(q)})`); }
  return [...bad];
}
