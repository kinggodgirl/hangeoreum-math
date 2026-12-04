/* [T112] 모든 계단의 빈칸 예제: 핵심 판단 고르기(1~2번) → 마지막 계산. 화면 모양은 HG_LADDER.exHTML(exForm) */
export default function ({ sandbox, T }) {
  const E = [], H = sandbox.HG_LADDER, S = T.HG_TRACKS.specs, GEN = T.GEN;
  for (const lid of Object.keys(S)) {
    const lad = S[lid] && S[lid].ladder; if (!lad) continue;
    for (const no of Object.keys(lad)) {
      if (!H.ladderOf(S[lid], no)) continue;
      const g = GEN[H.key(lid, no, 'ex')];
      for (let seed = 1; seed <= 200; seed++) {
        const P = g(seed), at = `${H.key(lid, no, 'ex')}(seed ${seed})`, ch = P.steps.slice(0, -1), last = P.steps[P.steps.length - 1];
        if (!P.exForm || !ch.length) { E.push(`${at}: 빈칸 예제는 핵심 판단을 고르는 칸이 한 번 이상(exForm)`); break; }
        if (ch.some(s => s.type !== 'choice' || !s.gate || s.choices.length !== 3 || new Set(s.choices).size !== 3 || !s.choices.includes(s.ans) || !s.hint)) { E.push(`${at}: 고르기 칸은 서로 다른 보기 3개 · 정답 포함 · 힌트 · gate`); break; }
        if (!/ldx-q/.test(last.q) || /line-height:1\.9|line-height:2/.test(JSON.stringify(P.steps))) { E.push(`${at}: 화면 모양은 HG_LADDER.exHTML로(예전 줄 간격 금지)`); break; }
        if (last.type === 'choice') { E.push(`${at}: 마지막 칸은 계산`); break; }
      }
    }
  }
  return E;
}
