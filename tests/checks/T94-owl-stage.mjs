// [T94] 부엉극장 무대: 말이 그림 위(같은 상자) · 늘 보이는 '다음' 버튼 · 진행 막대가 그대로 있는지
export default function ({ read }) {
  const E = [];
  const s = read('js/02t-track-engine.js'), css = read('tracks-cent.css');
  const i = s.indexOf('class="owl-panel owl-v2"'), row = s.indexOf('class="owl-row"', i), stage = s.indexOf('class="owl-stage', i);
  if (i < 0 || row < 0 || stage < 0 || row > stage) E.push('부엉 쌤 말(owl-row)이 그림(owl-stage)보다 먼저, 같은 상자(owl-panel owl-v2) 안에 있어야 해요');
  if (!s.includes('id="owlNext"') || !s.includes("$('#owlNext',host).onclick=next")) E.push("늘 보이는 '다음' 버튼(#owlNext)이 next에 연결돼 있어야 해요");
  if (!s.includes('class="owl-prog"')) E.push('진행 막대(owl-prog)가 있어야 해요');
  if (!/\.owl-bar\{[^}]*position:sticky/.test(css)) E.push('아래 막대(.owl-bar)는 화면 아래에 붙어 있어야 해요(position:sticky)');
  if (!/\.owl-bar \[hidden\]\{display:none/.test(css)) E.push('숨긴 버튼([hidden])이 막대에서 보이면 안 돼요');
  return E;
}
