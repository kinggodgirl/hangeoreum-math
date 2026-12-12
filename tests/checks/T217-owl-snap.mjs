// [T217] 개념 보기 무대 '자석처럼 붙기' 규칙: 아래로 내려오다 무대 윗변이 화면 위쪽 절반 안에 있을 때만 붙어요
export default function ({ sandbox }) {
  const S = sandbox.HG_OWLSNAP;
  if (!S || typeof S.snapBy !== 'function') return ['HG_OWLSNAP.snapBy가 없어요 — js/09o-owl-snap.js'];
  const E = [], eq = (a, b, m) => { if (a !== b) E.push(`${m}: ${a} (기대 ${b})`); };
  eq(S.snapBy(120, 800, true), 120, '내려오다 윗변이 위쪽 절반 안 → 붙기');
  eq(S.snapBy(120, 800, false), 0, '위로 올리는 중 → 그대로');
  eq(S.snapBy(500, 800, true), 0, '윗변이 아래쪽 절반 → 그대로(위 정보를 보는 중)');
  eq(S.snapBy(-30, 800, true, -200), 0, '무대 아래를 읽는 중 → 그대로');
  eq(S.snapBy(-45, 800, true, 50), -45, '[T220] 탭 줄을 조금 지나쳤고 무대 머리는 보임 → 탭 줄 자리로 되돌리기');
  eq(S.snapBy(2, 800, true), 0, '이미 맨 위 → 그대로');
  return E;
}
