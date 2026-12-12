/* [T156] 🌱 구별 문제: 틀리면 숫자만 바꾼 '같은 종류'(again)를 한 번 더 풀어요. again 문항도 정답이 보기에 있어야 해요 */
export default function ({ T, read }) {
  const E = [], eng = read('js/02t-track-engine.js');
  if (!/id="sqAgain">같은 종류 한 번 더 →/.test(eng) || !/alt\+\+;draw\(\)/.test(eng)) E.push('틀리면 [같은 종류 한 번 더 →]로 again 문항을 풀어요(renderT1Schema)');
  for (const [LID, sp] of Object.entries(T.HG_TRACKS.specs)) (sp.schemaQs || []).forEach(q => (q.again || []).forEach(a => {
    const m = Object.assign({}, q, a);
    if (!a.id || a.id === q.id) E.push(`${LID} ${q.id}: again 문항에 다른 id`);
    if (!(m.choices || []).includes(m.ans)) E.push(`${LID} ${a.id}: 정답 '${m.ans}'이 보기에 없어요`);
    if (!a.q || a.q === q.q) E.push(`${LID} ${a.id}: 숫자가 바뀐 새 물음이어야 해요`);
    if (q.figWhy && typeof a.figWhy !== 'function') E.push(`${LID} ${a.id}: 답한 뒤 그림(figWhy)도 바꿔요`);
  }));
  const C = (T.HG_TRACKS.specs.coord || {}).schemaQs || [];
  if (!C.length || C.some(q => !(q.again || []).length)) E.push('coord 구별 문제는 모두 again 문항이 있어요(선생님 2026-12-12)');
  return E;
}
