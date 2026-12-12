/* [T159] 선생님 2026-12-12 · 설계 총정리 1-4: 공용 문제 화면의 고르기 문제는 틀리면 다시 고르지 않아요(남은 보기를 찍게 돼요).
   바른 답 + 까닭 한 줄 → 다음. 정답을 본 단계(rv)라 숙달로 세지 않아요 */
export default function ({ read }) {
  const E = [], c = read('js/01-core.js'), f = read('js/09f-prob-focus.js');
  const body = (c.match(/function renderProblem\([\s\S]*?\n}\n/) || [''])[0];
  if (!/if\(s\.type==='choice'\)\{[^]*?x\.disabled=true[^]*?revealed=true;rv\[i\]=1[^]*?return false\}/.test(body)) E.push('renderProblem: 고르기 문제를 틀리면 보기를 모두 막고 정답을 본 단계로 표시해요');
  if (!/바른 답: /.test(body)) E.push('renderProblem: 틀린 뒤 바른 답을 보여 줘요');
  if (!/\.choices button\.pf-right/.test(f)) E.push('09f: 바른 보기 표시(pf-right)');
  return E;
}
