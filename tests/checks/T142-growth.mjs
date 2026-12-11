// [T142] 내 기록 '처음과 지금': 처음 기록은 한 번만, 처음 주는 그 주 동안만 고쳐 씀, 나빠져도 강조 없음
export default function ({ sandbox }) {
  const E = [], G = sandbox.HG_GROW;
  if (!G) return ['HG_GROW가 없어요 — js/09m-me-growth.js'];
  const D = {};
  G.first('div', 1, 50, D, '2026-12-01');
  G.first('div', 2, 90, D, '2026-12-03');
  const f = D._calc.div.first;
  if (!f || f.pct !== 50 || f.L !== 1 || f.d !== '2026-12-01') E.push('처음 기록은 처음 한 번만 써요');
  D._calc.div.best = { 1: 80, 2: 70 };
  const r = G.rows(D, '2026-12-03').find(x => x.id === 'div');
  if (!r || r.a !== '1단계 50%' || r.b !== '2단계 70%' || !r.up) E.push(`주제 줄: 처음 1단계 50% → 지금 가장 높은 단계 최고(${r && r.b})`);
  const D2 = { _calc: { add: { first: { d: '2026-12-01', L: 2, pct: 90 }, best: { 2: 80 } } } };
  const r2 = G.rows(D2, '2026-12-05').find(x => x.id === 'add');
  if (!r2 || r2.up) E.push('나빠진 항목은 강조하지 않아요(up=false)');
  if (/<b>/.test(G.cardHTML(D2).split('</thead>')[1] || '')) E.push('나빠진 줄에는 굵은 글씨가 없어요');
  // 처음 주
  const F = { _facts: { '2x3': { lv: 3 } }, _factMs: { '2026-11-30': { f: [6000, 2] } } };
  G.snap(F, '2026-12-02');
  if (!F._factFirst || F._factFirst.w !== '2026-11-30' || F._factFirst.f !== 1 || F._factFirst.fms !== 3000) E.push(`처음 주 기록(${JSON.stringify(F._factFirst)})`);
  F._facts['2x4'] = { lv: 3 };
  G.snap(F, '2026-12-05');
  if (F._factFirst.f !== 2) E.push('처음 주 동안은 고쳐 써요');
  F._facts['2x5'] = { lv: 3 }; F._factMs['2026-12-07'] = { f: [4000, 2] };
  G.snap(F, '2026-12-08');
  if (F._factFirst.f !== 2) E.push('주가 지나면 처음 주 기록은 그대로');
  const fr = G.rows(F, '2026-12-08');
  const k = fr.find(x => x.nm === '구구단 표 익힘'), t = fr.find(x => x.nm === '구구단 평균 시간');
  if (!k || k.a !== '2칸' || k.b !== '3칸') E.push('구구단 표 처음 2칸 → 지금 3칸');
  if (!t || t.a !== '3.0초' || t.b !== '2.0초' || !t.up) E.push('평균 시간 처음 3.0초 → 지금 2.0초(줄면 좋아짐)');
  if (G.rows({}, '2026-12-08').length || G.cardHTML({}) !== '') E.push('기록이 없으면 카드를 그리지 않아요');
  return E;
}
