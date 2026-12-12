// [T211] 🌿 → 🌱 자동 내려가기: 안내 없이 3번 연속 틀림 · 한 문제에서 정답 확인 2번 이상 (총정리 2-1 바-2)
import vm from 'node:vm';
export default function ({ read, sandbox }) {
  const E = [];
  const J = sandbox.HG_JUDGE;
  if (!J || typeof J.onSlip !== 'function' || typeof J.slip !== 'function') return ['HG_JUDGE.onSlip · slip이 없어요 — js/02j-judge.js'];
  const d = '2026-12-12';
  // 안내 없이 3번 연속 틀리면 첫걸음
  const p = { track: 2 };
  J.onSlip(p, { free: true, ok: false }, d); J.onSlip(p, { free: true, ok: false }, d);
  if (p.track !== 2) E.push('안내 없이 2번 틀린 것으로는 내리지 않아요');
  if (J.onSlip(p, { free: true, ok: false }, d) !== 'streak' || p.track !== 1 || p.jd.dn !== d) E.push('안내 없이 3번 연속 틀리면 첫걸음으로 내려요');
  // 사이에 한 번에 맞히면 새로 세요
  const p2 = { track: 2 };
  J.onSlip(p2, { free: true, ok: false }, d); J.onSlip(p2, { free: true, ok: false }, d); J.onSlip(p2, { free: true, ok: true }, d);
  if (J.onSlip(p2, { free: true, ok: false }, d) || p2.track !== 2) E.push('한 번에 맞히면 연달아 틀린 수를 새로 세요');
  // 단계 안내가 있는 문제는 연속 틀림에 세지 않아요
  const p3 = { track: 2 };
  [0, 1, 2, 3].forEach(() => J.onSlip(p3, { free: false, ok: false, revealed: [0, 1, 0] }, d));
  if (p3.track !== 2) E.push('단계 안내로 푼 문제(정답 확인 1번)는 연속 틀림에 세지 않아요');
  // 날이 바뀌면 새로 세요
  const p4 = { track: 2 };
  J.onSlip(p4, { free: true, ok: false }, d); J.onSlip(p4, { free: true, ok: false }, d);
  if (J.onSlip(p4, { free: true, ok: false }, '2026-12-13') || p4.track !== 2) E.push('날이 바뀌면 연달아 틀린 수를 새로 세요');
  // 한 문제에서 정답 확인 2번이면 첫걸음
  const p5 = { track: 2 };
  if (J.onSlip(p5, { revealed: [1, 0, 1] }, d) !== 'reveal' || p5.track !== 1) E.push('한 문제에서 정답 확인이 2번이면 첫걸음으로 내려요');
  // 화면 함수: 🌿가 아니면 세지 않아요
  const r = JSON.parse(vm.runInContext(`(()=>{const o={};
    DB.zz1={track:3,jd:{c:'try'}};o.a=HG_JUDGE.slip(null,'zz1',{revealed:[1,1]})||DB.zz1.track!==3;
    DB.zz2={track:1};o.b=HG_JUDGE.slip(null,'zz2',{revealed:[1,1]});
    DB.zz3={track:2};o.c=HG_JUDGE.slip(null,'zz3',{revealed:[1,1]})&&DB.zz3.track===1;
    delete DB.zz1;delete DB.zz2;delete DB.zz3;return JSON.stringify(o)})()`, sandbox));
  if (r.a) E.push('🌳(도전 중)에서는 내리지 않아요');
  if (r.b) E.push('🌱에서는 세지 않아요');
  if (!r.c) E.push('HG_JUDGE.slip: 🌿에서 정답 확인 2번이면 첫걸음');
  // 끼울 자리: 차시 마무리 · 🌿 유형 익히기 · 계단
  const eng = read('js/02t-track-engine.js'), lad = read('js/02l-ladder.js');
  if ((eng.match(/HG_JUDGE\.slip\(/g) || []).length < 3) E.push('걸음 엔진의 차시 마무리 · 유형 익히기에 HG_JUDGE.slip(…)을 끼워야 해요');
  if ((lad.match(/J\(\)\.slip\(/g) || []).length < 3) E.push('계단(js/02l-ladder.js)의 바로 풀기 · 단계 문제에 slip을 끼워야 해요');
  return E;
}
