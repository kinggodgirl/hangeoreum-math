// [T103] 좌표평면과 그래프 단원 계단: 반비례의 뜻과 식(유형 1·2) · 정비례/반비례 그래프의 '지나는 점으로 a'(유형 2)
// 문제 모양(답·힌트·그림·계산 도움)은 tests/checks/T101-ladder.mjs가 등록된 모든 계단을 200 seed씩 봐요. 여기는 이 단원의 규칙만.
export default function ({ sandbox, T }) {
  const E = [];
  const H = sandbox.HG_LADDER, S = T.HG_TRACKS.specs, GEN = T.GEN;
  if (!H || typeof H.njProb !== 'function') return ['HG_LADDER.njProb가 없어요 — js/02l-ladder.js'];
  const has = (lid, no) => !!H.ladderOf(S[lid], no);
  if (!has('inv', 1) || !has('inv', 2) || !has('propg', 2) || !has('invg', 2)) E.push('계단: inv 1·2, propg 2, invg 2');
  if (has('propg', 1) || has('invg', 1)) E.push('사분면 유형(propg 1 · invg 1)은 판단형이라 계단을 두지 않아요');
  if (H.njProb({ title: 'y = <b>12</b>이에요. 3를 6로', steps: [{ q: '5은?' }] }).title !== 'y = <b>12</b>예요. 3을 6으로') E.push('njProb: 숫자 뒤 조사 맞추기');
  for (let seed = 1; seed <= 200; seed++) {
    // 반비례 표: 두 빈칸이 같은 곱에서 나오고, 정비례로 계산한 답과 달라야 해요
    const P = GEN.ld_inv_1_goal(seed), svg = P.fig.svg(true, 0);
    const m = svg.match(/>(−?\d+)<\/text>/g).map(t => Number(t.replace(/[^−\d]/g, '').replace('−', '-')));
    if (!/①/.test(svg) || !/②/.test(svg) || P.steps.length !== 2) { E.push(`ld_inv_1_goal(seed ${seed}): 표에 ①(y) · ②(x) 두 빈칸`); break; }
    const a = m.includes(1) ? null : 0;
    if (a === 0 || !(P.steps[0].ans < 0) || !(P.steps[1].ans > 1)) { E.push(`ld_inv_1_goal(seed ${seed}): x = 1 칸이 있고 ①은 음수, ②는 자연수`); break; }
    // 식 활용: 관계식의 a와 값이 맞는지(x × y = a)
    const Q = GEN.ld_inv_2_goal(seed), x2 = Number((Q.steps[1].ok.match(/÷ (\d+) =/) || [])[1]);
    if (!(Q.steps[0].ans === x2 * Q.steps[1].ans)) { E.push(`ld_inv_2_goal(seed ${seed}): x × y = a가 아니에요`); break; }
    const Rv = GEN.ld_inv_2_rev(seed);
    if (!/x × \d+ = \d+/.test(Rv.steps[0].ok)) { E.push(`ld_inv_2_rev(seed ${seed}): 거꾸로는 y를 주고 x를 구해요`); break; }
    // 지나는 점: 목표는 예전 생성기와 같은 문제(같은 seed → 같은 답), 거꾸로는 a를 주고 좌표를 구해요
    for (const [k, g] of [['ld_propg_2_goal', 'propFindA'], ['ld_invg_2_goal', 'invFindA']]) {
      const A = GEN[k](seed), B = GEN[g](seed);
      if (A.title !== B.title || A.steps.length !== 1 || A.steps[0].ans !== B.steps[B.steps.length - 1].ans) { E.push(`${k}(seed ${seed}): 예전 생성기와 같은 문제여야 해요`); break; }
    }
    for (const k of ['ld_propg_2_ex', 'ld_invg_2_ex']) { const X = GEN[k](seed); if (/−/.test(X.title.replace(/<[^>]+>/g, '').replace(/y = a.*?에서|y = a\/x/, ''))) { E.push(`${k}(seed ${seed}): 빈칸 예제는 양수 좌표로`); break; } }
    { const X = GEN.ld_propg_2_ex(seed), mm = X.title.match(/\((\d+), (\d+)\)/); if (!mm || +mm[2] > 5) { E.push(`ld_propg_2_ex(seed ${seed}): 빈칸 예제의 점은 그림 눈금(5) 안에`); break; } }
    for (const k of ['ld_propg_2_rev', 'ld_invg_2_rev']) { const X = GEN[k](seed); if (!/□/.test(X.title) || /a의 값/.test(X.title)) { E.push(`${k}(seed ${seed}): 거꾸로는 점의 좌표 □를 구해요`); break; } }
  }
  // 반비례 차시 마무리: 유형 2개 + 반비례가 아닌 문제 1개
  const mk = lid => (T.PTYPES[lid] || []).map(t => ({ key: 'ty' + t.no, tyNo: t.no, genKey: T.tyKey(lid, t.no), seed: 5, makeProb: sd => GEN[T.tyKey(lid, t.no)](sd) }));
  const ii = H.practice('inv', S.inv, mk('inv'));
  if (ii.length !== 3 || ii.filter(x => x.key === 'odd').length !== 1 || ii[0].key === 'odd') E.push('반비례 마무리: 유형 2개 + 반비례가 아닌 문제 1개(맨 앞은 아님)');
  if (GEN.ld_inv_odd(3).ptype !== 'inv:formula') E.push('반비례가 아닌 문제의 꼬리표는 inv:formula');
  const ig = H.practice('propg', S.propg, mk('propg'));
  if (ig.length !== 2 || ig.some(x => /^ld_/.test(x.genKey))) E.push('정비례의 그래프 마무리: 예전 생성기 그대로');
  if (H.revKey('inv', 1) !== 'ld_inv_1_mix' || H.revKey('propg', 2) !== '') E.push('복습 추천: inv는 목표 꼴, propg 2는 예전 생성기');
  return E;
}
