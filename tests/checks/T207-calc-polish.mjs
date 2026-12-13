/* [T207] 기초 연산 다듬기: 추천 칸 우선순위(막힘 > 시작점 찾기 > 차시 바탕) · 생각 질문 다시 고르기 금지 · 칸 화면 할 일 로드맵 */
export default function ({ sandbox, vm, read }) {
  const E = [];
  const res = JSON.parse(vm.runInContext(`(()=>{
    const keep = JSON.stringify(DB);
    for (const k of Object.keys(DB)) delete DB[k];
    DB._calcDiag = { d: '2026-12-12', plan: ['sub', 'mul'], res: { sub: false, mul: false } };
    const tDiag = calcNowT();
    const whyDiag = tDiag ? calcNowWhy(tDiag) : '';
    DB._needCalc = { id: 'signmul', from: 'prop', at: Date.now() };
    const tNeed = calcNowT();
    delete DB._needCalc;
    DB._calc = { sub: { stars: 2 }, mul: { stars: 3 } };
    const tBase = calcNowT();
    for (const k of Object.keys(DB)) delete DB[k];
    Object.assign(DB, JSON.parse(keep));
    return JSON.stringify({
      diag: tDiag && tDiag.id,
      why: whyDiag,
      need: tNeed && tNeed.id,
      base: tBase && tBase.id
    });
  })()`, sandbox));
  if (res.diag !== 'sub') E.push(`시작점 찾기 흔들린 칸이 차시 바탕보다 먼저여야 해요(${res.diag})`);
  if (res.why !== '시작점 찾기에서 추천한 칸') E.push(`추천 까닭 문구가 달라요(${res.why})`);
  if (res.need !== 'signmul') E.push(`차시에서 막힌 계산이 최우선이어야 해요(${res.need})`);
  if (!res.base || res.base === 'sub' || res.base === 'mul') E.push(`별을 모두 모은 칸 다음 차시 바탕 계산으로 넘어가야 해요(${res.base})`);

  const keys = read('js/05-calc-keys.js');
  const wf = keys.slice(keys.indexOf('function wayFlow('));
  if (/다시 생각해 봐요/.test(wf)) E.push('생각 질문에서 틀렸을 때 다시 고르게 하지 않아요(총정리 1-4)');
  if (!/pf-right/.test(wf) || !/pf-wrong/.test(wf) || !/바른 답:/.test(wf)) E.push('생각 질문 오답 시 바른 답(○)·틀린 답(✕)과 까닭을 바로 보여 줘요');

  const drill = read('js/05-calc-drill.js');
  const vt = drill.slice(drill.indexOf('function viewCalcTopic('), drill.indexOf('function calcNextNudge('));
  if (!/croad/.test(vt) || !/cfoc-bar/.test(vt)) E.push('칸 화면은 할 일 로드맵(croad)과 활동 집중 화면(cfoc-bar) 구조여야 해요');
  return E;
}
