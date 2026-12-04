// [T105] 부채꼴 계단(유형 1~4) + 테스트 계정 바로 가기(#go=…)
// 문제 모양은 tests/checks/T101-ladder.mjs가 등록된 모든 계단을 200 seed씩 봐요. 여기는 이 작업의 규칙만.
export default function ({ sandbox, read, T }) {
  const E = [];
  const H = sandbox.HG_LADDER, S = T.HG_TRACKS.specs, GEN = T.GEN, J = sandbox.HG_JUMP;
  const has = (lid, no) => !!H.ladderOf(S[lid], no);
  if (![1, 2, 3, 4].every(n => has('sector', n)) || has('sector', 5)) E.push('부채꼴 계단: 유형 1~4(유형 5는 그 자체가 거꾸로 꼴이라 없음)');
  const BASE = { 1: 'sectorCirc', 2: 'sectorArc', 3: 'sectorArea', 4: 'sectorLA' };
  for (let seed = 1; seed <= 200 && !E.length; seed++) {
    for (const no of [1, 2, 3, 4]) {
      const A = GEN[`ld_sector_${no}_goal`](seed), B = GEN[BASE[no]](seed), lb = B.steps[B.steps.length - 1];
      if (A.title !== B.title || A.steps.length !== 1 || A.steps[0].ans !== lb.ans || A.steps[0].type !== lb.type) { E.push(`ld_sector_${no}_goal(seed ${seed}): 예전 생성기와 같은 문제를 안내 없이`); break; }
    }
    for (const no of [2, 3]) { const X = GEN[`ld_sector_${no}_ex`](seed), th = +(X.title.match(/크기가 (\d+)°/) || [])[1]; if (![90, 180, 60, 120].includes(th)) { E.push(`ld_sector_${no}_ex(seed ${seed}): 빈칸 예제는 약분이 쉬운 중심각(${th}°)`); break; } }
    // 거꾸로: 구하는 것이 바뀌어요
    const r1 = GEN.ld_sector_1_rev(seed), m1 = r1.title.match(/<b>(\d*)π cm(²?)<\/b>/);
    const v1 = m1 ? +(m1[1] || 1) : NaN;
    if (!m1 || !/반지름/.test(r1.title) || r1.steps[0].ans !== (m1[2] ? Math.sqrt(v1) : v1 / 2)) { E.push(`ld_sector_1_rev(seed ${seed}): 둘레(넓이)를 주고 반지름`); break; }
    const r2 = GEN.ld_sector_2_rev(seed), r3 = GEN.ld_sector_3_rev(seed), r4 = GEN.ld_sector_4_rev(seed);
    if (!/중심각/.test(r2.title) || r2.steps[0].suffix !== '°' || !/중심각/.test(r3.title) || r3.steps[0].suffix !== '°') { E.push(`ld_sector_2·3_rev(seed ${seed}): 호(넓이)를 주고 중심각`); break; }
    const q3 = r3.title.match(/길이가 (\d+) cm이고 넓이가 <b>(\d*)π/);
    if (!q3 || Math.abs((+q3[1]) ** 2 * r3.steps[0].ans / 360 - +(q3[2] || 1)) > 1e-9) { E.push(`ld_sector_3_rev(seed ${seed}): 넓이 = 반지름² × 중심각/360`); break; }
    const q4 = r4.title.match(/길이가 (\d+) cm이고 넓이가 <b>(\d*)π/);
    if (!q4 || r4.steps[0].type !== 'pi' || r4.steps[0].ans / 2 * (+q4[1]) !== +(q4[2] || 1)) { E.push(`ld_sector_4_rev(seed ${seed}): 넓이 = 호의 반 × 반지름`); break; }
  }
  // 바로 가기
  if (!J) return E.concat(['HG_JUMP가 없어요 — js/09j-jump.js']);
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  if (!eq(J.parse('#go=prop.2.steps.1.rev'), { lid: 'prop', tr: 2, tab: 'steps', no: 1, st: 'rev' })) E.push('parse: #go=prop.2.steps.1.rev');
  if (!eq(J.parse('go=cent.2.practice'), { lid: 'cent', tr: 2, tab: 'practice', no: 0, st: '' })) E.push('parse: 유형 없이 탭까지만');
  if (!eq(J.parse('#go=poly'), { lid: 'poly', tr: 2, tab: 'steps', no: 0, st: '' })) E.push('parse: 차시만 쓰면 🌿 유형 익히기');
  if (J.parse('#prop-steps') || J.parse('#go=prop.2.xyz') || J.parse('#go=') || J.parse('#go=prop.2.steps.1.없는칸')) E.push('parse: 모양이 다르면 null');
  const L = H.ladderOf(S.cent, 1);
  if (!eq(J.ladderState(L, 'goal'), { st: 0 }) || !eq(J.ladderState(L, 'ex'), { st: 1 }) || !eq(J.ladderState(L, 's2'), { st: 2 }) || !eq(J.ladderState(L, 's2b'), { st: 3 }) || !eq(J.ladderState(L, 'rev'), { st: 4 }) || !eq(J.ladderState(L, 'done'), { st: 4, done: 'l' })) E.push('ladderState: 칸 이름 → 기록 값(cent 유형 1은 혼자 풀기가 두 칸)');
  if (J.ladderState(H.ladderOf(S.prop, 1), 's2b') !== null || J.ladderState(null, 'rev') !== null) E.push('ladderState: 없는 칸 · 계단 없는 유형은 null');
  if (J.takeType('prop') !== 0) E.push('takeType: 예약한 것이 없으면 0');
  const src = read('js/09j-jump.js');
  if (!/isTestAccount/.test(src) || !/if\(!isTest\(\)\)/.test(src)) E.push('바로 가기는 테스트 계정일 때만 기록을 바꿔요');
  if (!/HG_JUMP\.takeType\(lid\)/.test(read('js/02t-track-engine.js'))) E.push('엔진 renderT2Steps에 HG_JUMP.takeType 끼울 자리');
  return E;
}
