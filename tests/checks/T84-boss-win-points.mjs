// [T84] 오늘의 보스 도전에서 이기면 판마다 적어도 50포인트를 주는지 봐요(선생님 요청 2026-12-03).
export default function ({ read }) {
  const E = [];
  const s = read('js/04-games-raid.js');
  const m = s.match(/const RAID=\{[^}]*\bWIN:(\d+)/);
  if (!m || +m[1] < 50) E.push('보스 승리 보상 RAID.WIN이 50보다 작거나 없어요 — js/04-games-raid.js');
  if (!s.includes("give(RAID.WIN,null,")) E.push('이길 때마다(한 번만이 아니라) RAID.WIN을 주는 give 호출이 없어요');
  return E;
}
