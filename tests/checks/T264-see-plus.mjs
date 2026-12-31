/* [T264] 🦉 그림으로 보기 보완(선생님 2026-12-21 "1, 3, 5 다 적용하자", 총정리 2-3 사):
   ① 틀린 바로 그때 그림으로 다시 보기 ③ 같은 갈래는 같은 그림 ⑤ 장면 끝 '왜 그럴까요?' 고르기 */
export default function ({ sandbox, read }) {
  const E = [], S = sandbox.HG_SEE;
  if (!S || typeof S.wrongLine !== 'function' || !S.MODEL) return ['HG_SEE.wrongLine · MODEL이 없어요 — js/09x-see.js'];
  /* ① 장면이 있는 칸의 문제만, 미리 도전(점수 밖)은 빼고 */
  if (!/seeAgain/.test(S.wrongLine({ tid: 'fracop', fr: {} })) || S.wrongLine({ tid: 'facts' }) !== '' || S.wrongLine({ tid: 'fracop', fr: {}, pre: 1 }) !== '' || S.wrongLine(null) !== '') E.push('wrongLine: 장면이 있는 칸의 문제에만 한 줄(미리 도전 · 장면 없는 칸은 없음)');
  if (!/HG_SEE\.afterWrong\(/.test(read('js/05-calc-list.js'))) E.push('문제 풀이 틀림 자리에 끼울 줄이 없어요(js/05-calc-list.js drillRun)');
  const shell = read('js/09x-see.js');
  if (!/문제로 돌아가기/.test(shell)) E.push("틀린 문제에서 연 장면은 끝 단추가 '문제로 돌아가기'여야 해요");
  /* ③ 같은 갈래는 같은 그림 */
  const KIND = ['bar', 'grid', 'line', 'count'];
  for (const [id, sc] of Object.entries(S.SCENES)) {
    if (!KIND.includes(sc.model)) E.push(`장면 '${id}': model이 ${KIND.join(' · ')} 가운데 하나여야 해요`);
    else if (S.modelOf(id) !== sc.model) E.push(`장면 '${id}': 그림 약속은 ${S.modelOf(id) || '(없음)'}인데 ${sc.model}로 그렸어요. 같은 갈래는 같은 그림(총정리 2-3 사)`);
    /* ⑤ 왜 그럴까요(답을 만들어야 넘어가는 장면 make는 보기 둘 고르기를 쓰지 않아요, T268) */
    if (sc.make) continue;
    const W = sc.why;
    if (!W || !W.q || !Array.isArray(W.opts) || W.opts.length !== 2 || !(W.ans === 0 || W.ans === 1) || !W.ok) { E.push(`장면 '${id}': why{q, opts 2개, ans, ok}가 있어야 해요`); continue; }
    if (!/까요\?$/.test(W.q)) E.push(`장면 '${id}': '왜 그럴까요' 물음은 물음으로 끝나요`);
    if (W.opts[0] === W.opts[1]) E.push(`장면 '${id}': 보기 둘이 같아요`);
    for (const o of W.opts) if (o.length > 16) E.push(`장면 '${id}': 보기 "${o}"가 길어요(단추 두 줄 안, 16자까지)`);
    if (W.q.length > 26) E.push(`장면 '${id}': 물음이 길어요(휴대폰 두 줄 안)`);
  }
  for (const id of ['fracop', 'fracdiv', 'frac', 'mixed']) if (S.SCENES[id] && S.SCENES[id].model !== 'bar') E.push(`분수 칸 '${id}'은 막대 그림이어야 해요`);
  /* 정답 자리가 한쪽에만 몰리지 않게 */
  const pos = Object.values(S.SCENES).filter(sc => !sc.make).map(sc => sc.why && sc.why.ans);
  /* [T278] 옛 장면이 '답을 만드는 장면'으로 바뀌어 셋도 안 남으면 보지 않아요 */
  if (pos.length > 2 && (pos.every(x => x === 0) || pos.every(x => x === 1))) E.push("'왜 그럴까요' 정답 자리가 한쪽에만 있어요");
  return E;
}
