// [T85] 좌표 해전에서 학생이 배를 직접 놓을 수 있는지(배 고르기·가로세로·아무렇게나 놓기) 봐요. 선생님 요청 2026-12-03.
export default function ({ read }) {
  const E = [];
  const s = read('js/04s-sea.js');
  if (!s.includes('function setupDraw(')) E.push('배 직접 놓기 화면(setupDraw)이 없어요 — js/04s-sea.js');
  for (const w of ['seaShips', 'seaDir', 'seaShuffle', '아무렇게나 놓기', '이대로 숨기기']) if (!s.includes(w)) E.push(`배 놓기 화면에서 "${w}"가 사라졌어요`);
  return E;
}
