/* [T113] 계단 집중 화면: 한 줄 머리줄 · 진행 막대 · 아래 고정 막대 · 틀린 보기 표시 · 완료 화면. 색은 var(--…)만 */
export default function ({ read }) {
  const E = [], s = read('js/02l-ladder.js'), css = (s.match(/const EX_CSS=`([\s\S]*?)`;/) || [])[1] || '';
  for (const k of ['.ld-fs{', '.ld-top{', '.ld-prog{', '.ld-seg', '.ld-fs .rep-row{', 'button.ld-wrong', '.ld-fin{', '.ld-peek{']) if (!css.includes(k)) E.push(`집중 화면 스타일 ${k} 가 없어요`);
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('집중 화면 스타일에 색을 직접 적지 않아요(var(--…))');
  if (!/z-index:40/.test(css)) E.push('집중 화면은 팝업(.pop 50) 아래 · 머리줄(.top 20) 위(z-index 40)');
  for (const k of ['id="ldBack"', 'id="ldResume"', "classList.add('ld-wrong')", 'justDone']) if (!s.includes(k)) E.push(`집중 화면 조각 ${k} 가 없어요`);
  return E;
}
