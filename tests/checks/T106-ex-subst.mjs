/* [T106] 정비례 빈칸 예제: 빈칸은 계산이 아니라 '넣기'(대입)에. 고르기 → 계산 → '몇 배' 확인 */
export default function ({ T }) {
  const E = [], GEN = T.GEN;
  for (const no of [1, 2]) {
    const g = GEN[`ld_prop_${no}_ex`];
    if (typeof g !== 'function') { E.push(`ld_prop_${no}_ex: 없어요`); continue; }
    for (let seed = 1; seed <= 200; seed++) {
      const P = g(seed), at = `ld_prop_${no}_ex(seed ${seed})`, [s1, s2] = P.steps;
      if (P.steps.length !== 2 || s1.type !== 'choice') { E.push(`${at}: 넣은 식 고르기 → 계산 두 칸이어야 해요`); break; }
      if (new Set(s1.choices).size !== 3 || !s1.choices.includes(s1.ans)) { E.push(`${at}: 보기 3개가 서로 다르고 정답이 들어 있어야 해요`); break; }
      if (!s1.choices.some(c => / \+ /.test(c)) || !s1.choices.some(c => /= \d+$/.test(c))) { E.push(`${at}: 보기에 흔한 실수(더하기 · 숫자 붙여 쓰기)가 있어야 해요`); break; }
      if (!/y = ax<\/b> 꼴/.test(s1.q) || !/정비례/.test(s1.q)) { E.push(`${at}: 관계식 y = ax가 어디서 나오는지(정비례 → y = ax 꼴) 먼저 보여 줘요(T107)`); break; }
      if (!/줄여 쓴/.test(s1.q)) { E.push(`${at}: 생략된 곱하기를 보여 줘야 해요`); break; }
      const m = s1.ans.match(/(\d+) × (\d+)/);
      if (!m || +m[1] * +m[2] !== s2.ans) { E.push(`${at}: 고른 식과 답이 맞지 않아요`); break; }
      if (!/배/.test(s2.ok)) { E.push(`${at}: 맞힌 뒤 '몇 배'로 한 번 더 확인해요`); break; }
    }
  }
  return E;
}
