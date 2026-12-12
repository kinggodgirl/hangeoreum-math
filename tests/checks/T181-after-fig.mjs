/* [T181] 선생님 2026-12-12: 그림과 식 잇기 — 문제에서는 그림만, 답한 뒤에만 식이 붙은 그림(after) */
export default function ({ read }) {
  const E = [], k = read('js/05-calc-keys.js');
  const add = (k.match(/\n add:r=>[^\n]*/) || [''])[0];
  if (!/svgTenFrame\(a,b,\{bare:1\}\)/.test(add) || !/after:svgTenFrame\(a,b\)/.test(add)) E.push('LINKS.add: 문제는 bare, 답한 뒤 after에 식이 붙은 그림');
  if (!/const aft=\(\)=>\{const f=x\.after&&/.test(k) || (k.match(/aft\(\)/g) || []).length < 2) E.push('keyActivity: 맞혀도 틀려도 답한 뒤 after 그림으로 바꿔요');
  return E;
}
