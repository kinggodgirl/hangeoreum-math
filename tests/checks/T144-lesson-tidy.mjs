/* [T144] 차시 첫 화면 정리: 같은 할 일을 두 번 보여 주지 않아요 (T175: 엔진 코드 모양은 보지 않아요) */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_LHOME;
  if (!H) return ['HG_LHOME가 없어요'];
  const tabs = [{ id: 'concept', t: '개념 보기' }, { id: 'steps', t: '유형 익히기' }, { id: 'practice', t: '차시 마무리' }];
  const a = { tr: 1, tabDefs: tabs, doneMap: {}, TL: [], p: {}, L: { no: 1 } };
  if (H.card(Object.assign({ activeTab: 'concept' }, a))) E.push("'지금 할 일'이 이미 열린 탭과 같으면 상자를 띄우지 않아요");
  if (!H.card(Object.assign({ activeTab: 'steps' }, a))) E.push("'지금 할 일'이 열린 탭과 다르면 상자를 보여요");
  if (/class="ct-tb"/.test(read('js/02t-track-engine.js'))) E.push('차시 머리에 단원 이름을 다시 넣지 않아요(규칙 4)');
  return E;
}
