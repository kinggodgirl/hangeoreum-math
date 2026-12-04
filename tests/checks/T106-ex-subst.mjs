/* [T106 · T107 · T108] 정비례 빈칸 예제: 빈칸은 계산이 아니라 '넣기'(대입)에.
   정비례 → y = ax 꼴 → (고르기) x = 1, y를 넣은 식 → (고르기) x 자리에 넣은 식 → 계산 → '몇 배' 확인 */
export default function ({ T }) {
  const E = [], GEN = T.GEN;
  for (const no of [1, 2]) {
    const g = GEN[`ld_prop_${no}_ex`];
    if (typeof g !== 'function') { E.push(`ld_prop_${no}_ex: 없어요`); continue; }
    for (let seed = 1; seed <= 200; seed++) {
      const P = g(seed), at = `ld_prop_${no}_ex(seed ${seed})`, [s1, s2, s3] = P.steps;
      if (P.steps.length !== 3 || s1.type !== 'choice' || s2.type !== 'choice' || s3.type !== 'num') { E.push(`${at}: 넣기 고르기(a) → 넣기 고르기(x) → 계산 세 칸이어야 해요`); break; }
      if (!P.exForm || !/ldx-q/.test(s3.q) || !/ldx-r/.test(s1.q) || /line-height:2/.test(s1.q + s2.q)) { E.push(`${at}: 예제 모양(T109): exForm, 읽을 줄 ldx-r · 물음 ldx-q(HG_LADDER.exHTML)`); break; }
      if (!s1.gate || !s2.gate) { E.push(`${at}: 고르기 칸은 gate(다음 줄에 답이 적혀 있어요)`); break; }
      if ([s1, s2].some(s => new Set(s.choices).size !== 3 || !s.choices.includes(s.ans))) { E.push(`${at}: 보기 3개가 서로 다르고 정답이 들어 있어야 해요`); break; }
      if (!/y = ax<\/b> 꼴/.test(s1.q) || !/정비례/.test(s1.q) || !/줄여 쓴/.test(s1.q)) { E.push(`${at}: 정비례 → y = ax 꼴(= a × x)을 먼저 보여 줘요`); break; }
      const a = +s1.ans.split(' ')[0];
      if (!s1.choices.includes(`1 = a × ${a}`)) { E.push(`${at}: 보기에 x와 y를 바꿔 넣은 식이 있어야 해요`); break; }
      if (!s2.choices.some(c => / \+ /.test(c)) || !s2.choices.some(c => /= \d+$/.test(c))) { E.push(`${at}: 보기에 흔한 실수(더하기 · 숫자 붙여 쓰기)가 있어야 해요`); break; }
      const m = s2.ans.match(/(\d+) × (\d+)/);
      if (!m || +m[1] !== a || a * +m[2] !== s3.ans) { E.push(`${at}: 고른 식과 답이 맞지 않아요`); break; }
      if (!/배/.test(s3.ok)) { E.push(`${at}: 맞힌 뒤 '몇 배'로 한 번 더 확인해요`); break; }
    }
  }
  return E;
}
