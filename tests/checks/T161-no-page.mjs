/* [T161] 선생님 2026-12-12 · 설계 총정리 1-4: 교과서 쪽 번호는 코드(tb 값 · 주석)에만 두고 학생 화면에는 보이지 않게 */
export default function ({ read }) {
  const E = [], c = read('js/01-core.js');
  const m = c.match(/const tbTxt=(s=>[^\n]*);/);
  if (!m) return ['01-core: tbTxt(쪽 번호 빼기) 도우미가 있어야 해요'];
  const tbTxt = eval(m[1]);
  const cases = [['01 순서쌍과 좌표 · 108~112쪽', '01 순서쌍과 좌표'], ['111쪽 3번', ''], ['119쪽 · 135쪽', ''], ['03 일차방정식', '03 일차방정식'], ['', '']];
  for (const [a, b] of cases) if (tbTxt(a) !== b) E.push(`tbTxt('${a}') → '${tbTxt(a)}' (기대 '${b}')`);
  if (!/const TBP=_p=>'';/.test(read('js/02-solid-types.js'))) E.push('02-solid-types: TBP는 화면에 아무것도 넣지 않아요');
  /* 화면에 그리는 곳에서 tb를 그대로 쓰지 않기 */
  for (const f of ['js/02-unit-solid.js', 'js/02t-track-engine.js']) {
    const s = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
    if (/\$\{[lLtPT_]+\.tb(\|\|'')?\}/.test(s)) E.push(f + ': tb를 화면에 그대로 쓰면 쪽 번호가 보여요(tbTxt로)');
  }
  /* 문자열 안 '○○쪽 ○번' */
  for (const f of ['js/02-unit-solid.js', 'js/02-solid-explore.js']) {
    const s = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
    if (/[('"`][^'"`\n]*\(\s*(교과서 )?\d+쪽/.test(s)) E.push(f + ': 학생 글에 교과서 쪽 번호');
  }
  return E;
}
