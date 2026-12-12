// [T139] 주간 목표: 월요일 시작, 기본 3일, 2~5일만, 주가 바뀌면 지난 주를 h에, 8주만, 포인트 없음
export default function ({ sandbox, read }) {
  const E = [], W = sandbox.HG_WEEK;
  if (!W) return ['HG_WEEK가 없어요 — js/09k-week-goal.js'];
  const D = {};
  const g = W.state(D, '2026-12-09');
  if (g.w !== '2026-12-07' || g.n !== 3 || g.c) E.push('안 고르면 3일, 주는 월요일부터');
  W.setN(7, D, '2026-12-09');
  if (D._wgoal.n !== 3) E.push('2·3·4·5일만 고를 수 있어요');
  W.setN(2, D, '2026-12-09');
  if (D._wgoal.n !== 2 || !D._wgoal.c) E.push('고르면 그 일수로');
  W.done(D, '2026-12-09'); W.done(D, '2026-12-09');
  if (D._wgoal.dd.length !== 1 || W.met(D, '2026-12-09')) E.push('같은 날 두 번은 하루');
  W.done(D, '2026-12-13');
  if (!W.met(D, '2026-12-13')) E.push('2일 목표에 2일 → 달성');
  const g2 = W.state(D, '2026-12-14');
  if (g2.w !== '2026-12-14' || g2.n !== 3 || g2.c || g2.dd.length) E.push('새 주는 다시 기본 3일, 끝낸 날 0');
  if (!g2.h.length || g2.h[0].w !== '2026-12-07' || g2.h[0].done !== 1 || g2.h[0].k !== 2) E.push('지난 주는 h에 {w, n, k, done}');
  const P = W.past(D, '2026-12-14');
  if (P.length !== 4 || P[3].w !== '2026-12-07' || !P[3].done || !P[0].none) E.push('지난 4주: 기록 없는 주는 none');
  // 8주만
  const D2 = {};
  for (let i = 0; i < 12; i++) { const t = new Date(2027, 0, 4 + 7 * i), s = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); W.done(D2, s); }
  W.state(D2, '2027-04-05');
  if (D2._wgoal.h.length > 8) E.push('h는 최근 8주만');
  // 하루 기록에서 끝낸 날 읽기
  const D3 = { _day: { d: '2026-12-10', c: { drill: 1 } } };
  W.sync(D3, '2026-12-10');
  if (!D3._wgoal.dd.includes('2026-12-10')) E.push('오늘 DB._day.c.drill이 있으면 끝낸 날');
  // 포인트를 주지 않아요, 오늘의 계산 끝 1줄 훅
  if (/award\(/.test(read('js/09k-week-goal.js'))) E.push('주간 목표 달성에는 포인트를 주지 않아요');
  if (!/HG_WEEK\.done\(\)/.test(read('js/05-calc-drill.js'))) E.push('오늘의 계산을 마칠 때 HG_WEEK.done()');
  if (/목표 달성/.test(W.barHTML({}, '2026-12-09'))) E.push('달성 전에는 도장이 없어요');
  return E;
}
