/* [T113] 계단 집중 화면: 색은 var(--…)만 · 틀린 보기는 그 자리에 표시 (T175: 클래스 이름 · 조각 목록은 보지 않아요) */
export default function ({ read }) {
  const E = [], s = read('js/02l-ladder.js'), css = (s.match(/const EX_CSS=`([\s\S]*?)`;/) || [])[1] || '';
  if (!css) E.push('계단 스타일(EX_CSS)을 찾지 못했어요');
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('집중 화면 스타일에 색을 직접 적지 않아요(var(--…), 총정리 1-7 나 8)');
  if (!/ld-wrong/.test(s)) E.push('틀린 보기는 그 자리에 표시해요(총정리 1-7 가 문제 화면 5)');
  return E;
}
