// [T99] 처음 배치: 문제가 늘 만들어지는지, 걸음을 정하는 규칙, 엔진 끼울 자리
export default function ({ sandbox, read, T: TT }) {
  const E = [], P = sandbox.HG_PLACE, LS = (TT && TT.LESSONS) || [];
  if (!P) return ['HG_PLACE가 없어요 — js/09p-place.js'];
  let withPlace = 0;
  for (const L of LS) {
    const cs = P.concepts(L.id);
    if (!cs.length) continue;
    withPlace++;
    for (let seed = 1; seed <= 25; seed++) {
      const Q = P.items(L.id, seed), at = `${L.id}(seed ${seed})`;
      const pre = Q.filter(x => x.kind === 'pre');
      if (pre.length !== 4) { E.push(`${at}: 선수 문항은 4개여야 해요(${pre.length})`); break; }
      if (Q.length > 6) { E.push(`${at}: 6문제를 넘으면 안 돼요`); break; }
      for (const it of Q) {
        const p = it.prob;
        if (!p || !p.title || !Array.isArray(p.steps) || !p.steps.length) { E.push(`${at} ${it.c}: 문제 모양이 달라요`); return E; }
        if (/undefined|NaN/.test(String(p.title) + JSON.stringify(p.steps))) { E.push(`${at} ${it.c}: 글에 undefined/NaN`); return E; }
      }
    }
  }
  if (withPlace < 12) E.push(`출발점 찾기가 되는 차시가 너무 적어요(${withPlace})`);
  // 규칙
  const pre = (a, b, c, d) => [{ kind: 'pre', c: 'A', ok: a }, { kind: 'pre', c: 'A', ok: b }, { kind: 'pre', c: 'B', ok: c }, { kind: 'pre', c: 'B', ok: d }];
  const std = (a, b) => [{ kind: 'std', c: 'ty1', ok: a }, { kind: 'std', c: 'ty2', ok: b }];
  const T = (res, want, msg) => { const d = P.decide(res); if (d.tr !== want) E.push(`${msg}: ${want}이어야 하는데 ${d.tr}`); return d; };
  T([...pre(true, true, true, true), ...std(true, true)], 3, '선수 전부 + 기본 2개 정답 → 🌳');
  T([...pre(true, true, true, true), ...std(true, false)], 2, '기본 문제 하나라도 놓치면 🌳 아님');
  T([...pre(true, true, true, false), ...std(true, true)], 2, '선수 하나 놓치면 🌳 아님(3/4 = 75%)');
  const d1 = T([...pre(true, true, false, false), ...std(true, true)], 1, '같은 개념 2문항 모두 틀림 → 🌱');
  if (d1.weak !== 'B') E.push('흔들린 바탕은 두 문항 다 틀린 개념이어야 해요');
  T([...pre(true, false, true, false), ...std(false, false)], 1, '선수 2/4 = 50% → 🌱');
  // 기록·보여 줄지
  const D = {};
  const any = LS.find(L => P.concepts(L.id).length);
  if (any) {
    if (!P.want(any.id, D)) E.push('기록이 없는 차시에는 출발점 찾기를 권해요');
    P.record(D, any.id, { tr: 3, pre: [4, 4], std: [2, 2], weak: '' }, '2026-12-04');
    if (D[any.id].track !== 3 || P.want(any.id, D)) E.push('배치하면 걸음이 정해지고 다시 권하지 않아요');
    if (!(sandbox.HG_JUDGE && sandbox.HG_JUDGE.isOpen ? sandbox.HG_JUDGE.isOpen(D[any.id]) : true)) E.push('🌳로 배치되면 걸음 판정 잠금도 열려요');
    if (P.want(any.id, { [any.id]: { track: 2 } })) E.push('걸음을 이미 정한 차시에는 권하지 않아요');
    if (P.want(any.id, { [any.id]: { steps: 1 } })) E.push('이미 시작한 차시에는 권하지 않아요');
  }
  if (!read('js/02t-track-engine.js').includes('HG_PLACE.offer(')) E.push('엔진 viewTrackLesson에 출발점 찾기 끼울 자리가 없어요');
  return E;
}
