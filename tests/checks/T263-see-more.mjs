/* [T263] 🦉 그림으로 먼저 보기 장면 여덟 개(선생님 2026-12-21 "1순위들 다 넣어줘"): 칸마다 장면 하나 · 예상이 먼저 · 수가 맞는지 */
export default function ({ sandbox, read }) {
  const E = [], S = sandbox.HG_SEE;
  if (!S || typeof S.add !== 'function' || !S.calc) return ['HG_SEE.add · HG_SEE.calc가 없어요 — js/09x-see.js · js/09x-see-more.js'];
  const WANT = ['fracop', 'signed', 'fracdiv', 'frac', 'fdconv', 'mixed', 'signsub', 'divr', 'add', 'add2'];
  for (const id of WANT) { const sc = S.SCENES[id]; if (!sc || typeof sc.run !== 'function' || !(sc.beats >= 2) || !sc.nm || !sc.fig) E.push(`장면 '${id}'이 없거나 nm · beats · fig · run이 빠졌어요`); }
  const calc = sandbox.CALC || [];
  for (const id of Object.keys(S.SCENES)) if (calc.length && !calc.some(t => t.id === id)) E.push(`장면 '${id}'에 맞는 기초 연산 칸이 없어요`);
  for (const id of ['facts', 'pow', 'unit', 'order']) if (S.door(id) !== '') E.push(`외우거나 약속을 익히는 칸 '${id}'에는 문을 두지 않아요`);
  const K = S.calc, g = K.groups(14, 4), t = K.tenSplit(8, 5), c = K.carry(27, 15), m = K.mixedOf(7, 3);
  if (g.q !== 3 || g.r !== 2 || !(g.r < 4)) E.push('groups: 14 ÷ 4 = 3 ··· 2');
  if (t.need !== 2 || t.rest !== 3 || t.sum !== 13) E.push('tenSplit: 8 + 5 = 10 + 3');
  if (c.ones !== 12 || c.up !== 1 || c.left !== 2 || c.tens !== 4 || c.sum !== 42 || K.carry(21, 13).up !== 0) E.push('carry: 27 + 15는 일 모형 12개 → 십 모형 4개와 일 모형 2개');
  if (m.w !== 2 || m.r !== 1) E.push('mixedOf: 3분의 7 = 2와 3분의 1');
  const bad = [];
  S.add('', { run() {} }); S.add('zz', {}); if (S.SCENES[''] || S.SCENES.zz) bad.push('add'); delete S.SCENES.zz;
  if (bad.length) E.push('add: run이 없는 장면은 받지 않아요');
  /* 칸 이름에 숫자가 있어도(add2) 주소로 열려야 해요 */
  const rt = (read('js/07-print-omr-boot.js').match(/else if\(\/(\^calc-[^/]+)\/\.test\(h\)\)viewCalcTopic/) || [])[1];
  if (!rt) E.push('기초 연산 칸 주소 규칙을 못 찾았어요(js/07-print-omr-boot.js)');
  else { const re = new RegExp(rt); for (const t of calc) if (!re.test('calc-' + t.id)) E.push(`기초 연산 칸 '${t.id}'이 주소 #calc-${t.id}로 열리지 않아요`); }
  const src = read('js/09x-see-more.js');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if (/\bDB\b|save\(/.test(src.replace(/\/\*[\s\S]*?\*\//g, ''))) E.push('그림으로 보기는 기록을 쓰지 않아요');
  const n = (src.match(/HG_SEE\.add\('/g) || []).length, asks = (src.match(/c\.ask\(/g) || []).length, ends = (src.match(/c\.end\(/g) || []).length;
  if (asks < n) E.push('장면마다 먼저 예상해 보는 물음(c.ask)이 있어야 해요');
  if (ends < n) E.push("장면마다 끝에서 '연습하러 가기'(c.end)로 이어져야 해요");
  return E;
}
