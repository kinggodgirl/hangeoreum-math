/* [T121] 차시 마무리 ✓는 마무리를 실제로 통과했을 때만. 옛 기록 맞추기는 걸음 엔진 이전 기록에만 */
export default function ({ sandbox }) {
  const E = [], f = sandbox.lessonProgressInfo, I = p => f('prop', { prop: p });
  if (typeof f !== 'function') return ['lessonProgressInfo가 없어요'];
  let i = I({ concept: true, steps: 1, tyS: { 1: 1 }, tday: '2026-12-05' });
  if (i.tabs.practice || i.isDone) E.push('개념 + 유형 하나(새 엔진 기록)로는 차시 마무리 ✓가 뜨지 않아요');
  if (!i.tabs.concept || !i.tabs.steps) E.push('개념 보기 · 유형 익히기 ✓는 그대로');
  i = I({ track: 2, concept: true, steps: 2, ld: { 1: { done: 'l' } } });
  if (i.isDone) E.push('계단을 끝낸 것만으로는 차시가 끝난 것이 아니에요');
  i = I({ track: 2, concept: true, steps: 2, tday: '2026-12-05', trackDone: 2 });
  if (!i.isDone || !i.tabs.practice) E.push('마무리를 통과하면(trackDone) ✓');
  i = I({ concept: true, steps: 3 });
  if (!i.isDone) E.push('걸음 엔진 이전의 옛 기록(개념 + 유형)은 지금처럼 끝낸 것으로 봐요');
  i = I({ prac: { solved: 5 }, tday: '2026-12-05' });
  if (!i.isDone) E.push('옛 연습 5문제 기록은 그대로 끝낸 것으로 봐요');
  return E;
}
