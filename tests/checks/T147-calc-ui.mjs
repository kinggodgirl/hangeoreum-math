/* [T147] 기초 연산 목록: 주 버튼은 하나 · 설명 문단 빼기 (T175: 클래스 이름 · CSS 모양은 보지 않아요) */
export default function ({ read }) {
  const E = [], L = read('js/05-calc-list.js');
  const v = L.slice(L.indexOf('function viewCalc(){'), L.indexOf('/* ── 곱셈구구 표'));
  if ((v.match(/btn primary/g) || []).length > 1) E.push('기초 연산 목록: 주 버튼(btn primary)은 하나만(규칙 3 · 13)');
  if (/lad-intro|calc-plan/.test(v)) E.push('기초 연산 목록: 사다리 설명 문단 · 추천 순서 상자는 빼요(규칙 5 · 14)');
  return E;
}
