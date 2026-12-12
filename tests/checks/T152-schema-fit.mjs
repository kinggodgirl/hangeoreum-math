/* [T152] 🌱 구별하기 · 빠른 구별: 휴대폰에서 문제 · 보기 · 풀이 · 다음 버튼이 한 화면에 */
export default function ({ read }) {
  const E = [], eng = read('js/02t-track-engine.js'), s = read('js/09f-prob-focus.js');
  const css = (s.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (/그림의 핵심 표시를 눈으로 먼저 확인해요/.test(eng)) E.push('구별하기 그림 밑 뜻 없는 글은 빼요');
  for (const id of ['nb', 'ab']) if (!new RegExp(id + "\\.scrollIntoView\\(\\{block:'nearest'").test(eng)) E.push(`다음 버튼(${id})이 화면 밖이면 보이는 곳까지 올려요`);
  if (!/\.pf-fs\.ct-schema \.next-row \.btn\{scroll-margin-bottom:\d+px\}/.test(css)) E.push('다음 버튼은 아래 고정 막대에 가리지 않게(scroll-margin-bottom)');
  if (!/\.pf-fs\.ct-schema \.ct-hit:disabled\{opacity:1\}/.test(css)) E.push('고른 보기를 opacity로 흐리게 하지 않아요(규칙 12)');
  if (!/@media \(max-width:600px\)\{\.pf-fs\.ct-schema[\s\S]*?\.ct-fig svg\{max-height:min\(/.test(css)) E.push('휴대폰 구별하기 그림 높이를 줄여요');
  return E;
}
