// [T125] 겉넓이 4차시 유형 1 계단: 마지막 칸은 '전개도로 구하기'(거꾸로가 아님).
// 전개도에는 옆면 띠의 가로(= 밑면의 둘레)를 적지 않아요. 답은 같은 생성기의 겉넓이와 같아야 해요.
export default function ({ sandbox, T }) {
  const E = [], H = sandbox.HG_LADDER, S = T.HG_TRACKS.specs, GEN = T.GEN;
  const LIDS = ['area', 'area2', 'conearea', 'conearea2'];
  for (const lid of LIDS) {
    const L = H.ladderOf(S[lid], 1);
    if (!L) { E.push(`${lid} 유형 1: 계단이 없어요`); continue; }
    if (L.revName !== '전개도로 구하기') E.push(`${lid}: 마지막 칸 이름은 '전개도로 구하기'`);
    for (let seed = 1; seed <= 200; seed++) {
      const R = GEN[`ld_${lid}_1_rev`](seed), svg = R.fig.svg(true, 0), s = R.steps[0];
      if (!/전개도/.test(R.title) || !/전개도/.test(svg)) { E.push(`ld_${lid}_1_rev(seed ${seed}): 전개도 그림과 글`); break; }
      if (/둘레/.test(svg) || /π/.test(svg)) { E.push(`ld_${lid}_1_rev(seed ${seed}): 전개도에 둘레를 적지 않아요`); break; }
      if (/[×÷=]/.test(s.hint)) { E.push(`ld_${lid}_1_rev(seed ${seed}): 힌트에 식을 적지 않아요`); break; }
      const G = GEN[`ld_${lid}_1_goal`](seed), X = GEN[`ld_${lid}_1_ex`](seed), XL = X.steps[X.steps.length - 1], m = XL.q.match(/(\d+)π? \+ (\d+)π? = □/);
      if ((G.fig && G.fig.net) || (X.fig && X.fig.net) || GEN[`ld_${lid}_1_s20`](seed).fig.net) { E.push(`ld_${lid}_1(seed ${seed}): 계단에서는 '전개도로 펼쳐 보기'를 숨겨요(T127)`); break; }
      if (G.steps.length !== 1) { E.push(`ld_${lid}_1_goal(seed ${seed}): 안내 없이 답 하나`); break; }
      if (!m || XL.ans !== +m[1] + +m[2]) { E.push(`ld_${lid}_1_ex(seed ${seed}): 마지막 줄 '수 + 수 = □'의 답이 달라요`); break; }
    }
  }
  // 전개도 답 = 그 입체의 겉넓이
  const N = sandbox.HG_LES._solidAreaLadder.nets;
  if (!N || !/<svg/.test(N.cylNetSVG(3, 5)) || !/3 cm/.test(N.cylNetSVG(3, 5)) || !/5 cm/.test(N.cylNetSVG(3, 5))) E.push('원기둥 전개도: 반지름과 높이만 적어요');
  for (let seed = 1; seed <= 200; seed++) {
    const c = GEN.ld_area2_1_rev(seed), sv = c.fig.svg(true, 0), q = sv.match(/>(\d+) cm<[\s\S]*?>(\d+) cm</);
    if (!q || c.steps[0].ans !== 2 * q[1] * q[1] + 2 * q[1] * q[2]) { E.push(`ld_area2_1_rev(seed ${seed}): 답 = 2r² + 2rh`); break; }
    const p = GEN.ld_conearea_1_rev(seed), pv = p.fig.svg(true, 0), w = pv.match(/>(\d+) cm<[\s\S]*?>(\d+) cm</);
    if (!w || p.steps[0].ans !== w[2] * w[2] + 2 * w[2] * w[1]) { E.push(`ld_conearea_1_rev(seed ${seed}): 답 = a² + 2 × a × 삼각형 높이`); break; }
  }
  return E;
}
