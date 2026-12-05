/* [T114] 차시 첫 화면 '지금 할 일': 무엇을 할 차례인지 정하는 규칙(HG_LHOME.next) */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_LHOME;
  if (!H) return ['HG_LHOME가 없어요(js/09l-lesson-home.js)'];
  const tabs = [{ id: 'concept', t: '개념 보기' }, { id: 'steps', t: '유형 익히기' }, { id: 'practice', t: '차시 마무리' }], TL = [{ no: 1, nm: '가' }, { no: 2, nm: '나' }];
  const N = (dm, p, tr = 2) => H.next({ tr, tabDefs: tabs, doneMap: dm, TL, p });
  let n = N({}, {});
  if (n.tab !== 'concept' || n.going) E.push('처음이면 개념 보기부터, 버튼은 시작하기');
  n = N({ concept: true }, {});
  if (n.tab !== 'steps' || n.type !== 1 || n.count.join() !== '0,2') E.push('개념을 봤으면 유형 1부터');
  n = N({ concept: true, steps: true }, { tyS: { 1: 1 } });
  if (n.tab !== 'steps' || n.type !== 2 || n.count.join() !== '1,2' || !n.going) E.push('유형이 남았으면(한걸음) 마무리보다 남은 유형 먼저 · 이어서 하기');
  n = N({ concept: true, steps: true }, { ld: { 1: { done: 'l' }, 2: { done: 'd' } } });
  if (n.tab !== 'practice') E.push('유형을 다 했으면 차시 마무리');
  n = N({ concept: true, steps: true, practice: true }, { tyS: { 1: 1 } });
  if (n.tab !== 'steps') E.push('탭 ✓만 켜지고 마무리 기록이 없으면 아직 끝이 아니에요');
  n = N({ concept: true, steps: true, practice: true }, { tyS: { 1: 1 }, trackDone: 2 });
  if (!n.done) E.push('마무리까지 했으면 끝(남은 유형이 있어도 다시 끌고 가지 않아요)');
  n = N({ concept: true }, {}, 1);
  if (n.tab !== 'steps' || n.type) E.push('첫걸음 · 두걸음은 탭만 알려 줘요');
  if (H.card({ explicitTab: true })) E.push('탭을 골라 들어온 화면에는 상자를 보이지 않아요');
  const eng = read('js/02t-track-engine.js');
  for (const k of ['HG_LHOME.card(', 'HG_LHOME.bind(', 'HG_LHOME.takeType(', 'ct-tr-nm']) if (!eng.includes(k)) E.push(`엔진 끼울 자리 ${k} 가 없어요`);
  return E;
}
