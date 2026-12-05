/* [T120] 공용 문제 화면 집중 화면: 차시의 유형 익히기 · 차시 마무리에서만, 계단 · 기초 연산에는 손대지 않아요 */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_PFOCUS, s = read('js/09f-prob-focus.js'), LS = [{ id: 'prop' }, { id: 'cent' }];
  if (!H) return ['HG_PFOCUS가 없어요(js/09f-prob-focus.js)'];
  const w = h => H.where(h, LS);
  if (!w('#prop-steps') || w('#prop-steps').tab !== 'steps' || !w('#cent-practice')) E.push('유형 익히기 · 차시 마무리 탭에서는 집중 화면');
  for (const h of ['#prop', '#prop-concept', '#calc-mul', '#home', '#dailyrev', '#nolesson-steps', '']) if (w(h)) E.push(`${h || '(빈 주소)'} 에서는 집중 화면을 쓰지 않아요`);
  if (String(H.prog({ schemaIdx: 3, schemaTotal: 6 }, 'practice')) !== '3,6' || H.prog({ schemaIdx: 3, schemaTotal: 6 }, 'steps') || H.prog({}, 'practice') || H.prog(null, 'practice')) E.push('진행 막대는 차시 마무리에서 엔진이 적어 둔 값이 있을 때만(T121)');
  if (!/root\.closest\('\.ld'\)\) return;/.test(s)) E.push('계단 화면(.ld) 안의 문제는 건드리지 않아요');
  if (!/document\.querySelector\('\.lh-now'\)/.test(s)) E.push("'지금 할 일' 상자가 보일 때는 덮지 않아요");
  const css = (s.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('집중 화면 스타일에 색을 직접 적지 않아요(var(--…))');
  if (!/z-index:40/.test(css)) E.push('집중 화면은 z-index 40(팝업 아래 · 머리줄 위)');
  return E;
}
