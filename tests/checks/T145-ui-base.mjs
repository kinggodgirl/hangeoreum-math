/* [T145] 화면 개편 바탕: 공용 값과 유형 고르기 본보기 */
export default function ({ read }) {
  const E = [], tok = read('tokens.css'), eng = read('js/02t-track-engine.js'), css = read('tracks-cent.css');
  if (!/--line-strong\s*:/.test(tok)) E.push('tokens.css에 --line-strong(누르는 곳 테두리)이 있어야 해요');
  if (!/color-scheme\s*:\s*only light/.test(tok)) E.push("tokens.css는 color-scheme:only light(강제 어두운 화면이 색을 뒤집지 않게)");
  if (/class="ct-tr-pill[^>]*opacity/.test(eng) || /\.ct-tr-pill\{[^}]*opacity:\.\d/.test(css)) E.push('걸음 고르기를 opacity로 흐리게 하지 않아요(규칙 12)');
  if (!eng.includes('class="ct-pick"') || !eng.includes("isNext?' next':''")) E.push('유형 고르기: 바깥 상자 없이, 다음에 할 유형 하나만 강조해요(규칙 11 · 13)');
  if (!/activeTab!=='steps'&&TL\.some/.test(eng)) E.push('유형 익히기 탭에서는 도장판을 숨겨요(카드에 같은 정보, 규칙 14)');
  return E;
}
