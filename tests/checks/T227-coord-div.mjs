// [T227] 🌿 좌표 유형 1 '한 칸 나누기'(선생님 2026-12-14): 값으로 채점 · 분자 · 분모 혼동 까닭 · 고르는 수로 A 자리를 찍을 수 있는지
export default function ({ sandbox }) {
  const N = sandbox.HG_LES && sandbox.HG_LES._coordNL;
  if (!N) return ['HG_LES._coordNL이 없어요 — lessons/coord/ladder.js'];
  const E = [];
  let mixSeen = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const F = N.fv(seed);
    if (!N.DIVS.includes(F.d)) E.push(`seed ${seed}: 분모 ${F.d}를 고르는 줄에서 고를 수 없어요`);
    if (!N.DIVS.some(d => Math.abs(F.v * d - Math.round(F.v * d)) < 1e-9)) E.push(`seed ${seed}: 어떤 나눔으로도 A 자리를 찍을 수 없어요`);
    if (!F.dec && F.n !== F.d && N.DIVS.includes(F.n)) {
      mixSeen++;
      const m = N.nlMiss(F, F.lo + 1 / F.n, F.n);
      if (!/분모/.test(m)) E.push(`seed ${seed}: 분자만큼 나눴을 때 분모 까닭이 아니에요: ${m}`);
    }
    if (!/방향/.test(N.nlMiss(F, -F.v, F.d))) E.push(`seed ${seed}: 반대쪽을 찍었을 때 방향 까닭이 아니에요`);
  }
  if (!mixSeen) E.push('분자 · 분모 혼동이 생길 수 있는 문제가 하나도 없어요');
  return E;
}
