/* [T144] 차시 첫 화면 정리: 같은 할 일을 두 번 보여 주지 않아요 */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_LHOME;
  if (!H) return ['HG_LHOME가 없어요'];
  const tabs = [{ id: 'concept', t: '개념 보기' }, { id: 'steps', t: '유형 익히기' }, { id: 'practice', t: '차시 마무리' }];
  const a = { tr: 1, tabDefs: tabs, doneMap: {}, TL: [], p: {}, L: { no: 1 } };
  if (H.card(Object.assign({ activeTab: 'concept' }, a))) E.push("'지금 할 일'이 이미 열린 탭과 같으면 상자를 띄우지 않아요");
  if (!H.card(Object.assign({ activeTab: 'steps' }, a))) E.push("'지금 할 일'이 열린 탭과 다르면 상자를 보여요");
  const eng = read('js/02t-track-engine.js');
  if (!eng.includes('explicitTab,activeTab})')) E.push('엔진이 HG_LHOME.card에 activeTab을 넘겨야 해요');
  if (/class="ct-tb"/.test(eng)) E.push('차시 머리에 단원 이름(ct-tb)을 다시 넣지 않아요');
  if (!/TL\.some\(t=>typeStampState\(id,t\.no\)\.cls\)/.test(eng)) E.push('도장이 하나도 없으면 도장판을 숨겨요');
  if (!/C\.tab !== 'practice'/.test(read('js/09w-welcome.js'))) E.push('목표 띠는 ③ 차시 마무리 탭에서만');
  if (!/\.lh-now'\);if\(lh\)lh\.remove\(\)/.test(read('js/09p-place.js'))) E.push("'어디서 시작할까요?'가 뜨면 '지금 할 일'은 빼요");
  return E;
}
