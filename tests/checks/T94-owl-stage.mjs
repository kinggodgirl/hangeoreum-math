// [T94 · T227] 부엉극장 무대: 말(위) → 그림 → 이름표 순서(선생님 2026-12-13: 학생이 하는 순서대로 위에서 아래로) · 늘 보이는 '다음' 버튼 · 진행 막대. (T175: 스타일 · 코드 모양은 보지 않아요)
export default function ({ read }) {
  const E = [];
  const s = read('js/02t-track-engine.js');
  const stage = s.indexOf('class="owl-stage'), slot = s.indexOf('owl-fig-slot', stage), tags = s.indexOf('owl-tags', stage), row = s.indexOf('owl-row', stage);
  if (stage < 0 || slot < 0 || tags < 0 || row < 0 || !(row < slot && slot < tags)) E.push('무대 안 순서는 부엉 쌤 말 → 그림 → 이름표여야 해요(총정리 2-1 다)');
  if (!s.includes('id="owlNext"')) E.push("늘 보이는 '다음' 버튼(#owlNext)이 있어야 해요");
  if (!s.includes('owl-prog')) E.push('진행 막대가 있어야 해요');
  return E;
}
