/* [T269] 분수 더하기 · 빼기: 가상 학생 검사에서 걸린 세 곳(선생님 2026-12-31 '세 곳 다 고치기', 총정리 2-3 사 10번)
   ① 분모만 맞추고 분자는 그대로 둔 답 · 빼기에서 위끼리 아래끼리 뺀 답에 실수 이름을 알려 줘요 ② 그림은 분모만 맞춘 학생에게 분수마다 조각 수를 먼저 물어요 ③ 별 1 묶음을 두 번 못 넘으면 첫날 그림극을 다시 권해요 */
export default function ({ sandbox, vm, read }) {
  const E = [], T = (sandbox.CALC || []).find(t => t.id === 'fracop') || sandbox.__T?.CALC?.find(t => t.id === 'fracop'), F = sandbox.HG_MAKE && sandbox.HG_MAKE.frac;
  if (!T || !F || typeof F.slip !== 'function') return ["'fracop' 칸이나 HG_MAKE.frac.slip이 없어요"];
  const rng = s => vm.runInContext(`mulberry(${s})`, sandbox), diag = vm.runInContext('diagnose', sandbox), gcd = (a, b) => b ? gcd(b, a % b) : a, bad = new Set();
  for (const L of [1, 2]) for (let s = 1; s <= 500; s++) {
    const q = T.gen(L, rng(s * 131 + L)), [[a, b], [c, d]] = q.fr.P, add = q.fr.op === '+', n = b / gcd(b, d) * d;
    if (b === d) continue;
    const nc = `${Math.abs(add ? a + c : a - c)}/${n}`, ind = add ? `${a + c}/${b + d}` : `${Math.abs(a - c)}/${Math.abs(b - d)}`, right = v => Math.abs(F.parse(v).v - q.ans) < 1e-9;
    for (const [v, nm, want] of [[nc, '분모만 맞춘 답', 'noconv'], [ind, '위끼리 아래끼리 답', 'indep']]) {
      if (right(v)) { if (F.slip(q.fr, F.parse(v))) bad.add('정답을 실수로 보면 안 돼요'); continue; }
      if (!diag(q, v)) bad.add(`${nm}에 실수 이름을 알려 주는 말이 없어요 (${JSON.stringify(q.fr)} → ${v})`);
      if (a !== c || add) { if (F.slip(q.fr, F.parse(v)) !== want) bad.add(`slip: ${nm}을 못 알아봐요 (${JSON.stringify(q.fr)} → ${v})`); }
      else if (F.slip(q.fr, F.parse(v))) bad.add('답 0은 어느 실수인지 알 수 없으니 정하지 않아요');
    }
  }
  E.push(...bad);
  const src = read('js/09y-make-frac.js'), dr = read('js/05-calc-drill.js');
  if (!/sl === 'noconv'[\s\S]{0,400}box\('a'\)[\s\S]{0,200}box\('b'\)/.test(src)) E.push('분모만 맞춘 학생에게는 그림에서 분수마다 조각 수(a · b)를 먼저 물어야 해요(js/09y-make-frac.js solve)');
  if (!/twice[\s\S]{0,400}calcWay/.test(dr) || !/calcWay[^;]*onclick=\(\)=>\{mode='way'/.test(dr)) E.push("별 1 묶음을 두 번 못 넘으면 '그림으로 다시 배우기'가 주 단추여야 해요(js/05-calc-drill.js)");
  return E;
}
