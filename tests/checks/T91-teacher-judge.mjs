// [T91] 교사 화면 '걸음 판정' 모음: 학생 기록을 상태별로 바르게 모으는지, 교사 화면에 끼워졌는지
export default function ({ sandbox, read }) {
  const E = [];
  const TJ = sandbox.HG_TJ;
  if (!TJ || typeof TJ.collect !== 'function' || typeof TJ.teacher !== 'function') return ['HG_TJ.collect/teacher가 없어요 — js/03j-teacher-judge.js'];
  const S = [
    { sid: '1-1-1', data: { cent: { track: 1, jd: { dn: '2026-12-03', wb: 'mult' } }, prop: { track: 3, jd: { c: 'try', cd: '2026-12-02', cn: 1, cok: 1 } }, _base: { mult: { d: '2026-12-03', ok: 3, n: 6, t: 2 } } } },
    { sid: '1-1-2', data: { prop: { track: 3, jd: { c: 'ok', okd: '2026-12-03' } }, arc: { track: 2, jd: { q: '2026-12-03' } }, _base: { mult: { d: '2026-12-02', ok: 6, n: 6, t: 1, pass: '2026-12-02' } } } },
    { sid: '1-1-3', data: {} },
  ];
  const C = TJ.collect(S);
  if (C.down.length !== 1 || C.down[0].l !== 'cent' || C.down[0].wb !== 'mult' || C.down[0].s.sid !== '1-1-1') E.push('🌱로 내려간 차시와 안내한 바탕을 모아야 해요');
  if (C.tr.length !== 1 || C.tr[0].l !== 'prop' || C.tr[0].cn !== 1) E.push('🌳 도전 중인 차시와 확인 수를 모아야 해요');
  if (C.ok.length !== 1 || C.ok[0].s.sid !== '1-1-2') E.push('🌳 확정을 모아야 해요');
  if (C.q.length !== 1 || C.q[0].l !== 'arc') E.push('도전할 수 있는 차시를 모아야 해요');
  const b = C.base.mult;
  if (!b || b.pass.length !== 1 || b.fail.length !== 1 || b.none !== 1 || b.fail[0].ok !== 3) E.push("바탕 다지기 '몇 배일까?' 통과·아직·안 해 봄을 나눠 세야 해요");
  if (TJ.collect([]).down.length !== 0 || TJ.collect(null).tr.length !== 0) E.push('학생이 없어도 멈추지 않아야 해요');
  const t = read('js/03-teacher.js');
  if (!t.includes('tJudge') || !t.includes('HG_TJ')) E.push("교사 화면에 '걸음 판정' 상자(tJudge)와 HG_TJ.teacher 훅이 없어요");
  const src = read('js/03j-teacher-judge.js');
  if (!/esc\(nm\(/.test(src)) E.push('학생 이름은 esc()로 감싸서 넣어요');
  return E;
}
