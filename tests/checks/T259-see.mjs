/* [T259] 🦉 그림으로 보기 · 부드러운 움직임 도구(선생님 2026-12-21): 영상처럼 이어서 변하되 학생이 직접 해 보게. 움직임 줄이기 기기에서는 바로 */
export default function ({ sandbox, read }) {
  const E = [], M = sandbox.HG_MOVE, S = sandbox.HG_SEE;
  if (!M || typeof M.tween !== 'function') return ['HG_MOVE가 없어요 — js/02w-move.js'];
  if (!S || typeof S.pieceAt !== 'function') return ['HG_SEE가 없어요 — js/09x-see.js'];
  if (M.ease(0) !== 0 || M.ease(1) !== 1 || !(M.ease(0.25) < 0.25)) E.push('ease는 0에서 1까지, 천천히 시작해요');
  if (M.mix(0, 10, 0.5) !== 5 || M.mix([0, 90], [10, 30], 0.5).join() !== '5,60') E.push('mix는 숫자 · 숫자 배열의 사이 값');
  if (M.sector(0, 0, 10, 0, 0) !== '' || !/^M0 0L/.test(M.sector(0, 0, 10, 0, 90)) || !/ 0 1 1 /.test(M.sector(0, 0, 10, 0, 200))) E.push('sector: 빈 조각은 그리지 않고, 반원을 넘으면 큰 호');
  const EQ = [0, 90, 180, 270];
  if (S.pieceAt(5, -5, 10, EQ) !== 0 || S.pieceAt(5, 5, 10, EQ) !== 1 || S.pieceAt(-5, 5, 10, EQ) !== 2 || S.pieceAt(-5, -5, 10, EQ) !== 3 || S.pieceAt(20, 0, 10, EQ) !== -1) E.push('pieceAt: 위에서 시계 방향으로 조각 번호, 원 밖은 -1');
  if (!/분자/.test(S.sayFor(3)) || !/지워/.test(S.sayFor(4)) || /분자/.test(S.sayFor(1))) E.push('sayFor: 3조각일 때만 이름을 붙이고, 다 칠하면 지우게 해요');
  if (!/class="calc-more/.test(S.door('fracbase')) || S.door('nope') !== '') E.push('문은 작은 한 줄, 없는 장면에는 문이 없어요');
  const src = read('js/09x-see.js');
  if (/opacity/.test(src)) E.push('흐리게 하는 opacity를 쓰지 않아요(대비 규칙)');
  if (!/prefers-reduced-motion/.test(src) || !/reduce\(\)/.test(read('js/02w-move.js'))) E.push('움직임 줄이기 기기에서는 바로 바뀌어야 해요');
  if (!/HG_SEE\.door\(id\)/.test(read('js/05-calc-drill.js'))) E.push('기초 연산 칸 화면에 끼울 자리가 없어요(js/05-calc-drill.js)');
  return E;
}
