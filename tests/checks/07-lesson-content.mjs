// [T77·T78] 모든 차시 글(lessons/<차시>/content.js) 검사: 고친 뒤 정답·보기·그림이 서로 맞는지 봐요.
// 차시 하나에만 있는 규칙은 lessons/<차시>/check.mjs 에 따로 둘 수 있어요(저절로 돌아요).
export default function ({ T }) {
  const ALL = [];
  for (const [LID, sp] of Object.entries(T.HG_TRACKS.specs)) ALL.push(...one(LID, sp).map(e => `${LID}: ${e}`));
  return ALL;
}
function one(LID, sp) {
  const E = [];
  (sp.schemaQs || []).forEach(q => {
    if (q.choices && !q.choices.includes(q.ans)) E.push(`맞을까? 아닐까? ${q.id}: 정답 '${q.ans}'이 보기에 없어요`);

  });
  (sp.firstGuide || []).forEach(g => {
    if (g.wantChips && !g.wantChips.includes(g.wantAns)) E.push(`따라 풀기 ${g.id}: 구할 것 정답이 칩에 없어요`);
    if (g.pairChoices && !g.pairChoices.includes(g.pairAns)) E.push(`따라 풀기 ${g.id}: 짝 질문 정답이 보기에 없어요`);
    if (g.givenChips && (!g.givenChips.some(c => c.ok) || !g.givenChips.some(c => !c.ok))) E.push(`따라 풀기 ${g.id}: 주어진 것 칩에 맞는 것·함정이 다 있어야 해요`);
    if ('calcAns' in g && typeof g.calcAns !== 'number') E.push(`따라 풀기 ${g.id}: calcAns는 숫자`);
  });
  Object.values(sp.worked || {}).filter(Boolean).forEach(w => {
    if (!w.steps || !w.steps.length) E.push(`대표 예제 ${w.no}: 단계가 없어요`);
    if (typeof w.fig === 'function' && !/<svg|mesh|items/.test(JSON.stringify(Object.keys(w.fig([]) || {})) + String(w.fig([])))) E.push(`대표 예제 ${w.no}: 그림이 안 그려져요`);
  });
  sp.owlScenes.forEach((sc, i) => {
    const a = sc.ask;
    if (a && a.choices && !a.choices.includes(a.ans)) E.push(`부엉 쌤 장면 ${i + 1}: 확인 질문 정답이 보기에 없어요`);
    if (a && a.choices && a.hints) a.choices.filter(c => c !== a.ans).forEach(c => { if (!a.hints[c]) E.push(`부엉 쌤 장면 ${i + 1}: 오답 '${c}'의 힌트가 없어요`); });
  });
  const R = sp.schemaRapid;
  for (let k = 0; R && typeof R.make === 'function' && k < (R.kinds || 0); k++) {
    const it = R.make(k, 6 * 7 + k);
    const ch = it.choices || R.choices || [];
    if (!ch.includes(it.ans)) E.push(`빠른 구별 종류 ${k}: 정답이 보기에 없어요`);
    if (!it.why) E.push(`빠른 구별 종류 ${k}: 이유 글이 없어요`);
  }
  for (const [cid, gen] of Object.entries(sp.genCompound)) {
    for (let seed = 1; seed <= 30; seed++) {
      const c = gen(seed);
      if (!c || !c.steps || !c.steps.length) { E.push(`복합 ${cid} seed ${seed}: 단계가 없어요`); break; }
    }
  }
  return E;
}
