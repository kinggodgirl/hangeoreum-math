// [T94] 부엉극장 무대: 그림 → 이름표(그림 옆) → 말(그림 밑 자막) · 늘 보이는 '다음' 버튼 · 진행 막대가 그대로 있는지
export default function ({ read }) {
  const E = [];
  const s = read('js/02t-track-engine.js'), css = read('tracks-cent.css');
  const i = s.indexOf('class="owl-panel owl-v2"'), stage = s.indexOf('class="owl-stage', i), slot = s.indexOf('class="owl-fig-slot"', stage), tags = s.indexOf('class="owl-tags"', stage), row = s.indexOf('class="owl-row"', stage);
  if (i < 0 || stage < 0 || slot < 0 || tags < 0 || row < 0 || !(slot < tags && tags < row)) E.push('무대(owl-stage) 안 순서는 그림(owl-fig-slot) → 이름표 층(owl-tags) → 부엉 쌤 말(owl-row)이어야 해요(말은 그림 밑 자막)');
  if (!s.includes("$('.owl-fig-slot svg',host)")) E.push('그림 SVG는 그림 자리(.owl-fig-slot)에서 찾아야 해요(무대 안에 부엉 쌤 얼굴 SVG도 있어요)');
  if (!s.includes('const paintTags=') || !/\.owl-tag\.now\{/.test(css)) E.push('이름표(paintTags · .owl-tag.now)가 있어야 해요');
  if (!s.includes('id="owlNext"') || !s.includes("$('#owlNext',host).onclick=next")) E.push("늘 보이는 '다음' 버튼(#owlNext)이 next에 연결돼 있어야 해요");
  if (!s.includes('class="owl-prog"')) E.push('진행 막대(owl-prog)가 있어야 해요');
  if (!/\.owl-bar\{[^}]*position:sticky/.test(css)) E.push('아래 막대(.owl-bar)는 화면 아래에 붙어 있어야 해요(position:sticky)');
  if (!/\.owl-bar \[hidden\]\{display:none/.test(css)) E.push('숨긴 버튼([hidden])이 막대에서 보이면 안 돼요');
  if (!s.includes("classList.toggle('owl-big'")) E.push("박자 big:true(말로 이목 집중)를 무대에 반영해야 해요(owl-big)");
  if (!/\.owl-stage\.owl-big \.owl-fig-slot[^{]*\{[^}]*opacity/.test(css)) E.push('big 박자에서는 그림을 흐리게 해요');
  return E;
}
