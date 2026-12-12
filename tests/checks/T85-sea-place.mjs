// [T85] 좌표 해전에서 학생이 배를 직접 놓을 수 있는지 봐요. 선생님 요청 2026-12-03. (T175: 버튼 글자는 보지 않아요)
export default function ({ read }) {
  return read('js/04s-sea.js').includes('function setupDraw(') ? [] : ['배 직접 놓기 화면(setupDraw)이 없어요 — js/04s-sea.js'];
}
