/* [T259] 부드러운 움직임 도구(선생님 2026-12-21, 총정리 2-1 다 10번): 그림을 툭 바꾸지 않고 이어서 변하게. 움직임 줄이기 기기에서는 바로 */
export default function ({ sandbox, read }) {
  const E = [], M = sandbox.HG_MOVE;
  if (!M || typeof M.tween !== 'function') return ['HG_MOVE가 없어요 — js/02w-move.js'];
  if (M.ease(0) !== 0 || M.ease(1) !== 1 || !(M.ease(0.25) < 0.25)) E.push('ease는 0에서 1까지, 천천히 시작해요');
  if (M.mix(0, 10, 0.5) !== 5 || M.mix([0, 90], [10, 30], 0.5).join() !== '5,60') E.push('mix는 숫자 · 숫자 배열의 사이 값');
  if (M.sector(0, 0, 10, 0, 0) !== '' || !/^M0 0L/.test(M.sector(0, 0, 10, 0, 90)) || !/ 0 1 1 /.test(M.sector(0, 0, 10, 0, 200))) E.push('sector: 빈 조각은 그리지 않고, 반원을 넘으면 큰 호');
  if (!/reduce\(\)/.test(read('js/02w-move.js'))) E.push('움직임 줄이기 기기에서는 바로 바뀌어야 해요');
  return E;
}
