/* [T262] 🦉 그림으로 먼저 보기(선생님 결정 2026-12-21, 통분 · 부호가 다른 덧셈): 고르는 길 · 먼저 해 보거나 예상 · 끝나면 연습 · 기록 안 씀 */
export default function ({ sandbox, read }) {
  const E = [], S = sandbox.HG_SEE;
  if (!S || typeof S.lcd !== 'function') return ['HG_SEE가 없어요 — js/09x-see.js'];
  if (!S.lcd(3, 2).same || S.lcd(3, 2).nT !== 6 || S.lcd(1, 1).same || S.lcd(2, 1).same || S.lcd(3, 3).same) E.push('lcd: 위 3배 · 아래 2배(둘 다 6조각)일 때만 조각 크기가 같아요');
  if (S.nextK(1) !== 2 || S.nextK(2) !== 3 || S.nextK(3) !== 1) E.push('nextK: 누를 때마다 1 → 2 → 3 → 1배');
  if (S.hopAct(0, 1, 1) !== 'hop' || S.hopAct(2, 1, -1) !== 'undo' || S.hopAct(0, 1, -1) !== 'hint' || S.hopAct(0, -1, -1) !== 'hop') E.push('hopAct: 맞는 쪽이면 뛰고, 반대쪽이면 한 칸 되돌리고, 뛴 적이 없으면 쪽을 알려 줘요');
  const c = S.cancel(3, 5);
  if (c.pairs !== 3 || c.left !== -2 || c.txt !== '왼쪽으로 2칸' || S.cancel(5, 3).txt !== '오른쪽으로 2칸') E.push('cancel: 오른쪽 3칸 · 왼쪽 5칸이면 3짝이 지워지고 왼쪽으로 2칸이 남아요');
  if (!/class="calc-more/.test(S.door('fracop')) || !/class="calc-more/.test(S.door('signed')) || S.door('facts') !== '') E.push('문은 작은 한 줄, 장면이 없는 칸(구구단 등)에는 문이 없어요');
  const calc = sandbox.CALC || [];
  for (const id of Object.keys(S.SCENES)) if (calc.length && !calc.some(t => t.id === id)) E.push(`장면 '${id}'에 맞는 기초 연산 칸이 없어요`);
  const src = read('js/09x-see.js');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if (!/prefers-reduced-motion/.test(src)) E.push('움직임 줄이기 기기에서는 바로 바뀌어야 해요');
  if (/\bDB\b|save\(/.test(src.replace(/\/\*[\s\S]*?\*\//g, ''))) E.push('그림으로 보기는 기록을 쓰지 않아요');
  if (!/연습하러 가기/.test(src)) E.push("끝에는 '연습하러 가기'로 이어져야 해요");
  const drill = read('js/05-calc-drill.js');
  if (!/HG_SEE\.door\(id\)/.test(drill) || !/HG_SEE\.open\(id/.test(drill)) E.push('기초 연산 칸 화면에 끼울 자리가 없어요(js/05-calc-drill.js)');
  return E;
}
