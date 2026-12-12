/* [T170] 선생님 2026-12-12: '그림과 식 잇기'의 10칸 틀은 그림만(밑에 '8 + 2 = 10' · '남은 3' 글 없이). 풀이 · 예제 그림은 그대로 */
export default function ({ read }) {
  const E = [], c = read('js/05-calc.js'), k = read('js/05-calc-keys.js');
  if (!/function svgTenFrame\(a,b,o=\{\}\)/.test(c) || !/if\(!o\.bare\)g\+=/.test(c)) E.push('svgTenFrame: bare면 글을 그리지 않아요');
  const add = (k.match(/\n add:r=>[^\n]*/) || [''])[0];
  if (!/svgTenFrame\(a,b,\{bare:1\}\)/.test(add)) E.push('잇기 문제(LINKS.add)의 10칸 틀은 bare');
  return E;
}
