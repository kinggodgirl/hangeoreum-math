/* [T153] 🌱 구별하기 · 빠른 구별: 휴대폰에서 문제 · 보기 · 풀이 · 다음 버튼이 한 화면에 */
export default function ({ read, T }) {
  const E = [], eng = read('js/02t-track-engine.js'), s = read('js/09f-prob-focus.js');
  const css = (s.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (/그림의 핵심 표시를 눈으로 먼저 확인해요/.test(eng)) E.push('구별하기 그림 밑 뜻 없는 글은 빼요');
  for (const id of ['nb', 'ab']) if (!new RegExp(id + "\\.scrollIntoView\\(\\{block:'nearest'").test(eng)) E.push(`다음 버튼(${id})이 화면 밖이면 보이는 곳까지 올려요`);
  if (!/\.pf-fs\.ct-schema \.next-row \.btn\{scroll-margin-bottom:\d+px\}/.test(css)) E.push('다음 버튼은 아래 고정 막대에 가리지 않게(scroll-margin-bottom)');
  if (!/\.pf-fs\.ct-schema \.ct-hit:disabled\{opacity:1\}/.test(css)) E.push('고른 보기를 opacity로 흐리게 하지 않아요(규칙 12)');
  if (!/@media \(max-width:600px\)\{\.pf-fs\.ct-schema[\s\S]*?\.ct-fig svg\{max-height:min\(/.test(css)) E.push('휴대폰 구별하기 그림 높이를 줄여요');
  return E.concat(cdq1(T));
}
/* [T153] 선생님 2026-12-12: coord cdq1은 두 점 가운데 (3, 2)를 고르고, 답한 뒤 그림이 가로 3칸 → 위로 2칸 길을 보여 줘요 */
function cdq1(T) {
  const q = ((T.HG_TRACKS.specs.coord || {}).schemaQs || []).find(x => x.id === 'cdq1'), E = [];
  if (!q || q.ans !== '점 B' || !/\(3, 2\)/.test(q.q)) return ['coord cdq1: (3, 2)에 해당하는 점 고르기(답 점 B)'];
  const w = typeof q.figWhy === 'function' ? String(q.figWhy()) : '';
  if (!/3칸/.test(w) || !/2칸/.test(w)) E.push('coord cdq1: 답한 뒤 그림에 3칸 · 2칸 길');
  if (/\(2, 3\)|\(3, 2\)/.test(q.why + q.hint) && q.why.length > 40) E.push('coord cdq1: 풀이는 짧게(첫걸음)');
  const ids = ((T.HG_TRACKS.specs.coord || {}).schemaQs || []).map(x => x.id).join(',');
  if (ids !== 'cdq1,cdq3,cdq2') E.push('coord 구별 순서: 순서쌍 → 사분면 → 축 위의 점(선생님 2026-12-12)');
  ((T.HG_TRACKS.specs.coord || {}).schemaQs || []).forEach(x => { if ((x.choices || []).some(c => c.length > 12)) E.push(`coord ${x.id}: 보기는 짧게(까닭을 넣지 않아요)`); if (typeof x.figWhy !== 'function') E.push(`coord ${x.id}: 답한 뒤 그림(figWhy)`); });
  return E;
}
