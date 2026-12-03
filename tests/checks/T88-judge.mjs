// [T88] 걸음 판정 규칙: 당일 기준 · 도전(맛보기) · 다음 날 확정 · 한걸음에서 거듭 막히면 첫걸음 · 🌳 걸음 단추 잠금
export default function ({ read, sandbox, MANIFEST }) {
  const E = [];
  const J = sandbox.HG_JUDGE;
  if (!J) return ['HG_JUDGE가 없어요 — js/02j-judge.js'];
  const i2 = MANIFEST.scripts.indexOf('js/02j-judge.js'), i1 = MANIFEST.scripts.indexOf('js/02t-track-engine.js');
  if (i2 < 0 || i2 < i1) E.push('js/02j-judge.js는 걸음 엔진 뒤에 불러야 해요(js/00-manifest.js)');
  const R = (first, rest) => [...Array(first).fill({ status: 'first' }), ...Array(rest).fill({ status: 'recovered' })];
  const Q = [[5, 0, true], [4, 1, true], [3, 2, false], [4, 0, true], [3, 1, true], [2, 2, false], [3, 0, true], [2, 1, false], [2, 0, true], [1, 0, false], [8, 2, true], [7, 3, false]];
  Q.forEach(([a, b, want]) => { if (J.qualifies(R(a, b)) !== want) E.push(`당일 기준: 한 번에 ${a} · 실수 뒤 ${b} → ${want}이어야 해요`); });
  // 기준을 채우기 전에는 문이 닫혀 있고, 채우면 'q', 도전을 열면 'try'
  const p = { track: 2, trackDone: 2 };
  if (J.stateOf(p) !== '' || J.isOpen(p, 2)) E.push('아무 기록이 없으면 🌳 문은 닫혀 있어야 해요');
  if (!J.isOpen(p, 3)) E.push('나의 길·단원 걸음이 🌳인 학생은 문이 열려 있어야 해요');
  J.markQualified(p, '2026-12-03');
  if (J.stateOf(p) !== 'q' || J.isOpen(p, 2)) E.push("당일 기준을 채우면 'q'(도전할 수 있음)이고 아직 문은 안 열려요");
  J.openChallenge(p, '2026-12-03');
  if (J.stateOf(p) !== 'try' || p.track !== 3 || !J.isOpen(p, 2)) E.push("도전을 열면 'try' · 걸음 3 · 문 열림");
  // 같은 날 복습은 세지 않고, 다음 날 3문항 중 2문항이면 확정
  if (J.onReview(p, true, '2026-12-03', 5) !== '' || p.jd.cn) E.push('도전을 연 날의 복습은 확정에 세지 않아요');
  J.onReview(p, true, '2026-12-04', 5); J.onReview(p, false, '2026-12-04', 5);
  if (J.onReview(p, true, '2026-12-05', 5) !== 'ok' || J.stateOf(p) !== 'ok') E.push('다음 날 뒤 3문항 중 2문항을 한 번에 맞히면 확정이에요');
  const p2 = { track: 3, jd: { c: 'try', cd: '2026-12-03' } };
  ['2026-12-04', '2026-12-04', '2026-12-04'].forEach((d, k) => J.onReview(p2, k === 0, d, 5));
  if (J.stateOf(p2) !== 'try' || p2.track !== 3) E.push('확정을 못 채워도 도전 중 그대로예요(내리지 않아요)');
  // 한걸음: 하루 두 번째 '2번 연속 틀림'에 첫걸음으로
  const p3 = { track: 2 };
  if (J.onRescue(p3, '2026-12-03') || p3.track !== 2) E.push("첫 '2번 연속 틀림'에는 내리지 않아요(대표 예제로)");
  if (!J.onRescue(p3, '2026-12-03') || p3.track !== 1) E.push("같은 날 두 번째 '2번 연속 틀림'이면 첫걸음으로 내려요");
  const p4 = { track: 2 };
  J.onRescue(p4, '2026-12-03');
  if (J.onRescue(p4, '2026-12-04')) E.push('날이 바뀌면 횟수를 새로 세요');
  // 한걸음 지연 확인: 3문항 중 1문항 이하면 첫걸음
  const p5 = { track: 2, jd: { vd: '2026-12-03' } };
  J.onReview(p5, false, '2026-12-04', 4); J.onReview(p5, true, '2026-12-04', 4);
  if (J.onReview(p5, false, '2026-12-04', 4) !== 'down' || p5.track !== 1) E.push('한걸음 지연 확인 3문항 중 1문항 이하면 첫걸음으로 내려요');
  const p6 = { track: 2, jd: { vd: '2026-12-03' } };
  J.onReview(p6, true, '2026-12-04', 4); J.onReview(p6, true, '2026-12-04', 4);
  if (J.onReview(p6, false, '2026-12-04', 4) !== '' || p6.track !== 2) E.push('한걸음 지연 확인 3문항 중 2문항이면 그대로예요');
  // 교사 화면용 요약 · 단원 올리기
  const S = J.summary({ a: p, b: p2, c: p3, d: { track: 2 }, _me: {} });
  if (S.a !== 'ok' || S.b !== 'try' || S.c !== 'down' || 'd' in S) E.push('HG_JUDGE.summary가 차시별 상태(ok·try·down)를 돌려줘야 해요');
  if (J.unitCount({ a: p, b: { track: 2 }, c: { trackDone: 3 } }, ['a', 'b', 'c', 'z']) !== 2) E.push('HG_JUDGE.unitCount: 증거가 있는 차시 수를 세요');
  // 엔진 끼울 자리
  const eng = read('js/02t-track-engine.js');
  ['HG_JUDGE.rescue(', 'HG_JUDGE.t2Pass(', 'HG_JUDGE.canChallenge(', 'HG_JUDGE.pill(', 'HG_JUDGE.locked(', 'HG_JUDGE.review(', 'HG_JUDGE.canUnit('].forEach(h => { if (!eng.includes(h)) E.push(`걸음 엔진에 ${h}…) 끼울 자리가 없어요`); });
  return E;
}
