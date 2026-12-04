// [T100] 교사 화면 우리 반 개념 지도: 칸 모으기·학생 상태·색 규칙·교사 화면 연결
export default function ({ sandbox, read }) {
  const E = [], M = sandbox.HG_TMAP;
  if (!M) return ['HG_TMAP이 없어요 — js/03m-teacher-map.js'];
  const C = M.cells(), K = k => C.find(c => c.key === k);
  for (const k of ['mult', 'eqsign', 'fracmag', 'boxvar']) if (!K(k) || K(k).kind !== 'mean') E.push(`뜻 바탕 칸 ${k}가 지도에 있어야 해요`);
  if (!K('prop') || K('prop').kind !== 'les' || K('prop').cells.length < 2) E.push('정비례 차시는 칸 여러 개(p1~p3)를 차시 하나로 묶어요');
  if (C.filter(c => c.key === 'prop').length !== 1) E.push('차시 칸이 겹쳐 나오면 안 돼요');
  const st = M.stateOf({ _base: { mult: { pass: '2026-12-03' }, boxvar: { d: '2026-12-04', ok: 2, n: 6 } }, _calc: { frac: { stars: 1 } }, _calcDiag: { res: { ratio: false, frac: false } },
    cent: { place: { tr: 1, weak: 'arc' } } });
  if (st.mult !== 'ok' || st.boxvar !== 'weak') E.push('뜻 바탕: 통과 → 다짐, 해 봤는데 못 넘음 → 흔들림');
  if (st.frac !== 'ok' || st.ratio !== 'weak') E.push('기초 연산: 별이 있으면 다짐(시작점 찾기에서 틀렸어도), 틀리고 별 0개 → 흔들림');
  if (st.cent !== 'weak' || st.arc !== 'weak') E.push('처음 배치 🌱이면 그 차시와 흔들린 바탕이 흔들림');
  const col = M.collect([{ sid: 'a', data: { _base: { mult: { pass: 'x' } } } }, { sid: 'b', data: { _base: { mult: { d: 'x' } } } }]);
  if (col.mult.ok.length !== 1 || col.mult.weak.length !== 1) E.push('반 모으기: 학생마다 다짐·흔들림으로 나눠요');
  if (M.tone({ weak: [1, 2, 3], ok: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, 20) !== 'hot' || M.tone({ weak: [1], ok: [1, 2, 3, 4, 5] }, 20) !== 'warm' || M.tone({ weak: [], ok: [1] }, 20) !== 'ok' || M.tone({ weak: [], ok: [] }, 20) !== '') E.push('색 규칙이 달라요');
  const L = M.links('cent');
  if (!L.pre.includes('mult') || !L.pre.includes('prop')) E.push("중심각과 호의 바탕에 '몇 배일까?'와 정비례가 보여야 해요");
  const t = read('js/03-teacher.js');
  if (!t.includes('tMap') || !t.includes('HG_TMAP')) E.push('교사 화면에 개념 지도 상자(tMap)와 HG_TMAP.teacher 훅이 없어요');
  return E;
}
