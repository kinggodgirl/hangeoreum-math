// [T227] 휴대폰 그림극 '스크롤 없는 한 장' 규칙: 휴대폰 폭 + 그림극이 보임 + 탭 줄이 있음 + 학생이 풀지 않음 + 아직 끝나지 않음일 때만 켜요
export default function ({ sandbox }) {
  const S = sandbox.HG_OWLSNAP;
  if (!S || typeof S.oneOn !== 'function') return ['HG_OWLSNAP.oneOn이 없어요 — js/09o-owl-snap.js'];
  const E = [], eq = (a, b, m) => { if (a !== b) E.push(`${m}: ${a} (기대 ${b})`); };
  const base = { w: 390, owl: true, tabs: true, off: false, fin: false };
  eq(S.oneOn(base), true, '휴대폰 그림극 → 한 장');
  eq(S.oneOn({ ...base, w: 820 }), false, '태블릿 → 그대로');
  eq(S.oneOn({ ...base, owl: false }), false, '그림극이 없는 화면 → 그대로');
  eq(S.oneOn({ ...base, off: true }), false, '학생이 진행 줄을 눌러 풀었음 → 그대로');
  eq(S.oneOn({ ...base, fin: true }), false, '끝까지 봄(다음 활동으로) → 풀기');
  return E;
}
