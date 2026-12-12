/* [T147] 기초 연산 · 오늘의 계산 화면 규칙(AGENT-ONBOARDING 4-6절) */
export default function ({ read }) {
  const E = [], L = read('js/05-calc-list.js'), D = read('js/05-calc-drill.js'), css = read('styles.css');
  const v = L.slice(L.indexOf('function viewCalc(){'), L.indexOf('/* ── 곱셈구구 표'));
  if ((v.match(/btn primary/g) || []).length > 1) E.push('기초 연산 목록: 주 버튼(btn primary)은 하나만(규칙 3 · 13)');
  if (!/function ladderHTML\(P,dueIds,now,/.test(L) || !/isNow=id===now/.test(L)) E.push("기초 연산 목록: '지금 여기'는 목록 전체에서 한 칸만(viewCalc의 now, 규칙 13)");
  if (/lad-intro|calc-plan/.test(v)) E.push('기초 연산 목록: 사다리 설명 문단 · 추천 순서 상자는 빼요(규칙 5 · 14)');
  if (!/class="seg seg-thin drillCnt"/.test(D) || !/class="seg seg-thin calcCnt"/.test(D)) E.push('문제 수 고르기는 얇게(seg-thin, 규칙 3)');
  if (!/\.seg\.seg-thin button\.on\{[^}]*var\(--hi\)/.test(css)) E.push('얇은 고르기에서 고른 것은 노랑(--hi, 규칙 15)');
  return E;
}
