// [T104] 입체도형 단원 계단: 기둥의 부피(유형 1·2) · 뿔의 부피(유형 1·2)
// 문제 모양은 tests/checks/T101-ladder.mjs가 등록된 모든 계단을 200 seed씩 봐요. 여기는 이 단원의 규칙만.
export default function ({ sandbox, T }) {
  const E = [];
  const H = sandbox.HG_LADDER, S = T.HG_TRACKS.specs, GEN = T.GEN;
  const has = (lid, no) => !!H.ladderOf(S[lid], no);
  if (!has('volume', 1) || !has('volume', 2) || !has('cone', 1) || !has('cone', 2)) E.push('계단: volume 1·2, cone 1·2');
  if (has('volume', 3) || has('volume', 4) || has('cone', 3) || has('cone', 4) || has('area', 1) || has('conearea', 1)) E.push('거꾸로 유형 · 복합 유형 · 겉넓이 유형에는 계단을 두지 않았어요');
  const PAIRS = [['ld_volume_1', 'volPrism', /각기둥|직육면체|삼각기둥|사각기둥|기둥/], ['ld_volume_2', 'volCyl', /원기둥/], ['ld_cone_1', 'conePyrVol', /사각뿔/], ['ld_cone_2', 'coneVol', /원뿔/]];
  for (let seed = 1; seed <= 200; seed++) {
    for (const [k, g, shape] of PAIRS) {
      const A = GEN[k + '_goal'](seed), B = GEN[g](seed), lastB = B.steps[B.steps.length - 1];
      if (A.title !== B.title || A.steps.length !== 1 || A.steps[0].ans !== lastB.ans || A.steps[0].type !== lastB.type) { E.push(`${k}_goal(seed ${seed}): 예전 생성기와 같은 문제를 안내 없이`); return E; }
      const X = GEN[k + '_ex'](seed), XL = X.steps[X.steps.length - 1], m = XL.q.match(/(\d+)π? [×÷] (\d+) = □/);   /* [T112] 마지막 칸이 계산 */
      if (!m) { E.push(`${k}_ex(seed ${seed}): 마지막 줄이 '수 × 수 = □' 또는 '수 ÷ 3 = □' 꼴이어야 해요`); return E; }
      const want = /÷/.test(XL.q.match(/\d+π? [×÷] \d+ = □/)[0]) ? +m[1] / +m[2] : +m[1] * +m[2];
      if (XL.ans !== want) { E.push(`${k}_ex(seed ${seed}): 빈칸의 답(${XL.ans})이 마지막 줄 계산(${want})과 달라요`); return E; }
      const Rv = GEN[k + '_rev'](seed);
      if (!/높이/.test(Rv.title) || !/부피가/.test(Rv.title) || Rv.steps[0].suffix !== 'cm' || !shape.test(Rv.title)) { E.push(`${k}_rev(seed ${seed}): 거꾸로는 같은 입체의 부피를 주고 높이(cm)를 구해요`); return E; }
    }
    // 각뿔 거꾸로: 부피 × 3 ÷ 밑넓이 = 높이
    const R1 = GEN.ld_cone_1_rev(seed), q = R1.title.match(/가로 (\d+) cm, 세로 (\d+) cm[\s\S]*?<b>(\d+) cm³/);
    if (!q || R1.steps[0].ans !== (+q[3]) * 3 / ((+q[1]) * (+q[2]))) { E.push(`ld_cone_1_rev(seed ${seed}): 높이 = 부피 × 3 ÷ 밑넓이`); return E; }
  }
  const mk = lid => (T.PTYPES[lid] || []).map(t => ({ key: 'ty' + t.no, tyNo: t.no, genKey: T.tyKey(lid, t.no), seed: 5, makeProb: sd => GEN[T.tyKey(lid, t.no)](sd) }));
  for (const lid of ['volume', 'cone']) { const it = H.practice(lid, S[lid], mk(lid)); if (it.length !== T.PTYPES[lid].length || it.some(x => /^ld_/.test(x.genKey))) E.push(`${lid} 마무리: 예전 생성기 그대로`); }
  return E;
}
