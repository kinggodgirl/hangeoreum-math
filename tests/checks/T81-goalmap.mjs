// [T81] 목표 띠(처음 화면 home 45번)와 한 걸음 수학 지도(HG_MAP)가 있는지, 핵심 문구가 그대로인지 봐요.
export default function ({ read, sandbox }) {
  const E = [];
  const H = sandbox.HG_HOOKS;
  if (H && !H.list('home').includes(45)) E.push('home 자리 45번(오늘의 목표 띠)이 없어요 — js/09g-goalmap.js');
  const M = sandbox.HG_MAP;
  if (!M || typeof M.open !== 'function') E.push('HG_MAP.open이 없어요 — js/09g-goalmap.js');
  const s = read('js/09g-goalmap.js');
  if (!s.includes('차시 1개, 연산 1개')) E.push('목표 문구 "차시 1개, 연산 1개"가 사라졌어요(선생님 요청 2026-12-03)');
  for (const t of ['스스로 공부해요', '나에게 맞는 길', '재미있게 반복해요']) if (!s.includes(t)) E.push(`지도의 목표 칸 '${t}'가 없어요`);
  return E;
}
