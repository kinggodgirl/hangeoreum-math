/* [T224] 공부법 칭찬(선생님 2026-12-12): 설명하지 않고 해낸 직후 한마디 — 짧게 매일 · 날을 두고 다시 · 틀린 것을 바로 다시, 세 가지만 */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_HABIT;
  if (!H || typeof H.line !== 'function' || typeof H.done !== 'function') return ['HG_HABIT가 없어요 — js/09v-habit.js'];
  for (const k of ['daily', 'again', 'fix']) { const t = H.line(k, 3); if (!t || t.length > 40) E.push(`'${k}' 한마디는 있어야 하고 40자를 넘지 않아요: ${t}`); }
  if (!/3일째/.test(H.line('daily', 3)) || /일째/.test(H.line('daily', 1))) E.push('이어서 한 날 수는 2일째부터 말해요');
  if (H.line('x')) E.push('세 가지 말고는 한마디가 없어요');
  const a = { lesson: 'coord', gen: 'g1' }, b = { lesson: 'coord', gen: 'g2' };
  if (H.done(a, true, 0)) E.push('한 번에 맞힌 문제에는 fix 한마디가 없어요');
  if (!H.done(a, true, 1)) E.push('틀린 뒤 같은 문제를 다시 풀어 맞히면 한마디');
  if (H.done(a, false, 1) || !H.done(a, true, 0)) E.push('정답을 본 뒤 같은 유형의 다음 문제를 맞히면 한마디');
  if (H.done(a, false, 1) || H.done(b, true, 0)) E.push('다른 유형을 맞힌 것은 다시 푼 것이 아니에요');
  if (H.done(a, true, 0)) E.push('한마디는 바로 다음 문제에만');
  if (!/\.done\(opt\.rep,good,wrongs\)/.test(read('js/01-core.js'))) E.push('renderProblem finish에 끼울 자리가 없어요(js/01-core.js)');
  if (!/HG_HABIT\.line\('again'\)/.test(read('js/02t-track-engine.js'))) E.push('복습 추천에 끼울 자리가 없어요(js/02t-track-engine.js)');
  if (!/HG_HABIT\.line\('daily'/.test(read('js/04-games.js'))) E.push('길잡이 축하에 끼울 자리가 없어요(js/04-games.js)');
  return E;
}
