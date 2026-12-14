// [T89] 중1 개념 지도: 순환·끊긴 연결·칸당 바탕 3개 이하 · 앱 차시와 기초 연산 주제가 지도와 맞는지 · 바탕 찾기
export default function ({ sandbox, MANIFEST, read, T }) {
  const E = [];
  const M = sandbox.HG_CMAP;
  if (!M) return ['HG_CMAP이 없어요 — js/02m-map.js'];
  const N = M.NODES, ids = Object.keys(N);
  if (ids.length < 100) E.push(`칸이 ${ids.length}개뿐이에요(100개 이상이어야 해요)`);
  const src = read('js/02m-map.js'), rowIds = [...src.matchAll(/^\s*\['([a-z0-9]+)',/gm)].map(m => m[1]);
  rowIds.filter((x, i) => rowIds.indexOf(x) !== i).forEach(x => E.push(`칸 id가 겹쳐요: ${x}`));
  for (const k of ids) {
    const n = N[k];
    if (n.pre.length > 3) E.push(`${k}(${n.nm}): 바탕이 ${n.pre.length}개예요(3개 이하)`);
    n.pre.forEach(p => { if (!N[p]) E.push(`${k}(${n.nm}): 없는 칸 '${p}'을 바탕으로 가리켜요`); });
    if (!(n.u >= 0 && n.u <= 8)) E.push(`${k}: 단원 번호가 0~8이 아니에요`);
  }
  const state = {}, cyc = k => { if (state[k] === 2) return false; if (state[k] === 1) return true; state[k] = 1; const r = (N[k] ? N[k].pre : []).some(cyc); state[k] = 2; return r; };
  ids.forEach(k => { if (cyc(k)) E.push(`바탕 연결이 돌아요(순환): ${k}`); });
  const lessonIds = [...Object.keys(MANIFEST.lessons), ...Object.keys(MANIFEST.gens || {})];
  lessonIds.forEach(l => { if (!M.ofLesson(l).length) E.push(`차시 '${l}'이 개념 지도에 없어요 — js/02m-map.js에 'L:${l}' 칸을 넣어요`); });
  ids.forEach(k => { if (N[k].les && !lessonIds.includes(N[k].les)) E.push(`${k}: 없는 차시 'L:${N[k].les}'`); });
  const CALC = (T && T.CALC) || [];
  if (!CALC.length) E.push('기초 연산 주제(CALC)를 읽지 못했어요');
  ids.forEach(k => { if (N[k].calc && !CALC.some(t => t.id === k)) E.push(`${k}: 꼬리표 'C'인데 기초 연산 주제에 없어요`); });
  // 바탕 찾기: 정비례(prop)는 비·식에 수 넣기·거꾸로 풀기와 의미 바탕 '곱셈적 추론'에 기대요
  const B = M.baseOf('prop');
  ['ratio', 'sub', 'eq'].forEach(c => { if (!B.calc.includes(c)) E.push(`baseOf('prop')에 기초 연산 '${c}'가 있어야 해요`); });
  if (!B.mean.includes('mult')) E.push("baseOf('prop')에 의미 바탕 'mult'(곱셈적 추론)가 있어야 해요");
  if (!M.baseOf('cent').les.includes('prop')) E.push("baseOf('cent')에 차시 'prop'(정비례)가 있어야 해요 — 선생님 확정 연결");
  if (!M.baseOf('inv').les.includes('prop')) E.push("baseOf('inv')에 차시 'prop'(정비례)가 있어야 해요 — 선생님 확정 연결");
  if (!['fracdiv', 'signed', 'signsub', 'signmul'].every(id => N[id] && N[id].calc === id)) {
    E.push('중1 핵심 기초 연산(fracdiv·signed·signsub·signmul)이 개념 지도에 C로 있어야 해요');
  }
  if (!M.baseOf('propg').calc.includes('signmul') || !M.baseOf('invg').calc.includes('fracdiv') || !M.baseOf('invg').calc.includes('signmul')) {
    E.push('정비례·반비례 그래프(propg·invg)의 바탕 연산(signmul·fracdiv)이 개념 지도에 연결돼야 해요');
  }
  const all = {}; B.calc.forEach(c => { all[c] = { stars: 1 }; });
  const done = { _base: { mult: { pass: '2026-12-03' }, boxvar: { pass: '2026-12-04' } } };   // [T98] 뜻 바탕을 모두 통과한 기록
  const w0 = M.weakBase('prop', done);
  if (!w0 || w0.kind !== 'calc' || w0.href !== '#calc-' + w0.id) E.push('weakBase: 별이 없으면 가장 가까운 기초 연산 주제를 돌려줘야 해요');
  const w1 = M.weakBase('prop', Object.assign({ _calc: all }, done));
  if (w1 && w1.kind === 'calc') E.push('weakBase: 기초 연산을 다 다졌으면 연산 주제를 다시 권하지 않아요');
  if (!read('js/02j-judge.js').includes('HG_CMAP')) E.push("걸음 판정의 '바탕 다지기' 화면이 HG_CMAP.weakBase를 써야 해요");
  return E;
}
