/* [T195] 사용법 대개편(선생님 2026-12-12): 학생용 = 홈 큰 칸 다섯 + 막힐 때 ✋, 손그림 대신 '열어 보기' → 그 화면 ? 둘러보기, 선생님용은 #howto-t, 안내 글의 탭은 번호 말고 이름 */
export default function ({ read }) {
  const E = [];
  const boot = read('js/07-print-omr-boot.js');
  const hw = boot.slice(boot.indexOf('function viewHowto'), boot.indexOf('function route('));
  const how = boot.slice(boot.indexOf('function howFor'), boot.indexOf('function howBtn'));
  if (!hw) return ['viewHowto가 없어요 — js/07-print-omr-boot.js'];
  if (/hw-mock|hw-quick|hw-tip/.test(hw)) E.push('사용법에 손그림 · 상자 안 상자(hw-mock · hw-quick · hw-tip)를 다시 넣지 않아요');
  const stu = hw.slice(hw.indexOf(']:['));   /* 선생님용 목록 뒤의 학생용 목록 */
  const order = ['오늘의 길잡이', '교과서 차시', '기초 연산', '놀이', '내 기록', '막힐 때 ✋'].map(t => stu.indexOf(`['${t}'`));
  if (order.some(i => i < 0) || order.some((v, i) => i && v < order[i - 1])) E.push('학생용 사용법은 홈 큰 칸 다섯 순서 + 막힐 때 ✋ (여섯 절)');
  if (!/HG_TOUR\.start\(h\)/.test(hw)) E.push("'열어 보기'는 그 화면에서 ? 둘러보기(HG_TOUR.start)를 이어서 켜요");
  if (!/h==='howto-t'/.test(boot)) E.push('선생님용 사용법 #howto-t 길이 없어요');
  const OLD = ['다른 유형 고르기', '유형 카드', '도장판', '대표 예제', '새 숫자 문제', '처음 왔다면 딱'];
  for (const w of OLD) if (hw.includes(w) || how.includes(w)) E.push(`사용법 · 어떻게 하나요? 글에 지금 앱에 없는 이름 '${w}'`);
  /* 안내 글의 탭은 번호가 아니라 이름으로(docs/NAMES.md 3절 3번) */
  const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
  const tabNum = /[①②③]\s*(?:<\/?b>)?\s*(개념 보기|유형 익히기|차시 마무리|마무리로)/;
  for (const [f, s] of [['js/07-print-omr-boot.js', hw + how], ['js/09h-howtour.js', read('js/09h-howtour.js')], ['js/09w-welcome.js', read('js/09w-welcome.js')]]) {
    const body = strip(s).replace(/replace\(\/\[①②③\][^\n]*/g, '');
    if (tabNum.test(body)) E.push(`${f}: 안내 글에 탭 번호(① 개념 보기 …)가 남아 있어요. 이름만 써요`);
  }
  return E;
}
