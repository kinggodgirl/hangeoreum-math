// [T138] 기초 연산 도움 신호: 막힘 경계(70%, 3번), 주 경계, 8주 정리, 빨라지지 않음
export default function ({ sandbox, read }) {
  const E = [], C = sandbox.HG_CSIG;
  if (!C) return ['HG_CSIG가 없어요 — js/05t-calc-signal.js'];
  // 막힘
  const D = {};
  C.onPractice('div', 2, 60, D); C.onPractice('div', 2, 69, D);
  if (C.stuck(D).length) E.push('2번만으로는 막힘이 아니에요');
  C.onPractice('div', 2, 50, D);
  if (C.stuck(D).length !== 1 || C.stuck(D)[0].L !== 2) E.push('같은 단계 3번 모두 70% 미만 → 막힘');
  C.onPractice('div', 2, 70, D);
  if (C.stuck(D).length) E.push('70%는 막힘이 아니에요(미만만)');
  const D2 = {};
  C.onPractice('add', 1, 40, D2); C.onPractice('add', 2, 40, D2); C.onPractice('add', 2, 40, D2);
  if (C.stuck(D2).length) E.push('다른 단계가 섞이면 막힘이 아니에요');
  const D3 = { _calc: { add: { stars: 2 } } };
  C.onPractice('add', 2, 30, D3); C.onPractice('add', 2, 30, D3); C.onPractice('add', 2, 30, D3);
  if (C.stuck(D3).length) E.push('그 단계 별을 이미 받았으면 막힘이 아니에요');
  if ((D._calc.div.last3 || []).length !== 3) E.push('last3는 최근 3번만');
  // 주 경계(월요일 시작)
  if (C.weekOf('2026-12-07') !== '2026-12-07' || C.weekOf('2026-12-13') !== '2026-12-07' || C.weekOf('2026-12-14') !== '2026-12-14') E.push('주는 월요일에 시작해요');
  if (C.weekOf('2027-01-01') !== '2026-12-28') E.push('해가 바뀌는 주');
  // 응답 시간 기록
  const M = {};
  C.ms('6x7', true, 3000, M, '2026-12-08'); C.ms('5+8', true, 2000, M, '2026-12-09'); C.ms('6x7', false, 1000, M, '2026-12-09'); C.ms('6x7', true, 25000, M, '2026-12-09');
  const w = M._factMs['2026-12-07'];
  if (!w || w.f[0] !== 3000 || w.f[1] !== 1 || w.a[1] !== 1) E.push('맞힌 문제만, 20초 넘는 응답은 빼고, 구구단·덧셈을 따로');
  for (let i = 0; i < 12; i++) C.ms('6x7', true, 1000, M, `2027-0${1 + Math.floor(i / 4)}-${String(1 + (i % 4) * 7).padStart(2, '0')}`);
  if (Object.keys(M._factMs).length > 8) E.push('최근 8주만 남겨요');
  // 빨라지지 않음
  const fill = (wk, avg, n = 6) => ({ f: [avg * n, n], a: [0, 0] });
  const S1 = { _factMs: { '2026-11-23': fill(0, 3000), '2026-11-30': fill(0, 3100), '2026-12-07': fill(0, 3100) } };
  if (!C.slow(S1, 'f')) E.push('3주 동안 줄지 않으면 빨라지지 않음');
  const S2 = { _factMs: { '2026-11-23': fill(0, 3000), '2026-11-30': fill(0, 2800), '2026-12-07': fill(0, 3100) } };
  if (C.slow(S2, 'f')) E.push('한 번이라도 줄었으면 아님');
  const S3 = { _factMs: { '2026-11-23': fill(0, 1500), '2026-11-30': fill(0, 1600), '2026-12-07': fill(0, 1700) } };
  if (C.slow(S3, 'f')) E.push('이미 2초 안이면 아님');
  const S4 = { _factMs: { '2026-11-23': fill(0, 3000, 3), '2026-11-30': fill(0, 3100), '2026-12-07': fill(0, 3200) } };
  if (C.slow(S4, 'f')) E.push('5문제 안 되는 주는 빼요(2주뿐)');
  // 교사 화면 모으기
  const R = C.collect([{ sid: 'a', data: D3 }, { sid: 'b', data: { ...S1, _calc: { div: { last3: [[1, 10], [1, 20], [1, 30]] } } } }]);
  if (R.length !== 1 || R[0].s.sid !== 'b' || R[0].stuck.length !== 1 || R[0].slow[0] !== 'f') E.push('collect: 신호 있는 학생만');
  if (!/tCalcSig/.test(read('js/03-teacher.js'))) E.push('교사 화면 상자(tCalcSig)가 없어요');
  return E;
}
