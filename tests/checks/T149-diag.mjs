// [T149] 시작점 찾기 2판: 적응형 순서, 세 갈래, 시간이 정답·잠금을 바꾸지 않는지, 하위권 보호
export default function ({ sandbox, read, T }) {
  const E = [], D = sandbox.HG_DIAG;
  if (!D) return ['HG_DIAG가 없어요 — js/05d-calc-diag.js'];
  const CALC = (T && T.CALC) || [];
  // 주제·단계가 실제로 있고, 문제가 늘 만들어지는지
  for (const [tid, lvs] of D.TOPICS) {
    const Tp = CALC.find(t => t.id === tid);
    if (!Tp) { E.push(`${tid}: 기초 연산 주제가 없어요`); continue; }
    for (const lv of lvs) {
      if (lv > Tp.lv.length) E.push(`${tid} ${lv}단계: 없는 단계예요`);
      if (!D.LIMIT[tid] || !(D.LIMIT[tid][lv] > 0)) E.push(`${tid} ${lv}단계: 기준 시간이 없어요`);
      for (let s = 1; s <= 20; s++) {
        const r = T.mulberry(s), q = Object.assign({ type: 'num' }, tid === 'facts' ? Tp.gen(lv, r, true) : Tp.gen(lv, r));
        if (!q.q || q.ans == null || /undefined|NaN/.test(String(q.q))) { E.push(`${tid} ${lv}단계 seed ${s}: 문제 모양`); break; }
      }
    }
  }
  if (D.limitOf('facts', 1) !== 3000 || D.limitOf('add', 1) !== 3000) E.push('기본 사실 기준은 3초(자동화 기준)여야 해요');
  // 적응형 순서
  const e = (tid, lv, ok, t = 1000, skip) => Object.assign({ tid, lv, ok, t: ok ? t : null }, skip ? { skip: 1 } : {});
  const play = ans => { const log = []; let n; let guard = 0; while ((n = D.next(log)) && guard++ < 40) log.push(ans(n, log)); return log; };
  const all = play(n => e(n.tid, n.lv, true));
  const total = D.TOPICS.reduce((a, [, l]) => a + l.length, 0);
  if (all.length !== total) E.push(`다 맞히면 ${total}문제여야 해요(${all.length})`);
  const dk = play(n => e(n.tid, n.lv, false, 0, true));
  if (dk.length !== D.TOPICS.length) E.push(`모두 '모르겠어요'면 주제 수만큼(${D.TOPICS.length})에서 끝나야 해요(${dk.length})`);
  const ww = play(n => e(n.tid, n.lv, false));
  if (ww.length !== D.TOPICS.length * 2) E.push(`모두 틀리면 주제마다 두 문제에서 멈춰야 해요(${ww.length})`);
  if (ww[0].tid !== ww[1].tid || ww[0].lv !== ww[1].lv) E.push('처음 틀리면 같은 단계로 한 번 더 확인해야 해요');
  // 최악의 경우 문항 수 상한(주제마다 실수 한 번)
  const slip = play((n, log) => e(n.tid, n.lv, log.filter(x => x.tid === n.tid && !x.ok).length > 0));
  if (slip.length > total + D.TOPICS.length) E.push(`문항이 너무 많아요(${slip.length})`);
  // 세 갈래
  const C = log => D.classify(log);
  if (C([e('add', 1, true, 1000)]).add !== 'ok') E.push('기준 안에 맞히면 탄탄');
  if (C([e('add', 1, true, 9000)]).add !== 'slow') E.push('기준보다 느리게 맞히면 빠르게 다지기');
  if (C([e('add', 1, true, null)]).add !== 'ok') E.push('시간을 모르면(화면 떠남) 느림으로 보지 않아요');
  if (C([e('add', 1, false), e('add', 1, true, 500)]).add !== 'slow') E.push('한 번 틀린 뒤 고쳐 맞히면 빠르게 다지기');
  if (C([e('add', 1, false), e('add', 1, false)]).add !== 'bad') E.push('두 번 틀리면 흔들림');
  if (C([e('facts', 1, false, 0, true)]).facts !== 'bad') E.push("'모르겠어요'면 흔들림");
  if (C([e('facts', 1, true, 1000), e('facts', 2, true, 9000), e('facts', 3, true, 1000)]).facts !== 'ok') E.push('맞힌 것의 절반 미만만 느리면 탄탄');
  // 생각 시간: 누르는 시간을 빼고, 너무 오래면 모름
  const q = { tid: 'add', lv: 1, ans: 13, type: 'num' };
  if (D.think(3000, q, 600, false) !== 3000 - 3 * 600) E.push('생각 시간 = 걸린 시간 − (자릿수 + 확인) × 한 번 누르는 시간');
  if (D.think(3000, q, 600, true) !== null) E.push('화면을 떠났으면 시간 모름');
  if (D.think(60000, q, 600, false) !== null) E.push('기준의 6배보다 오래면 시간 모름');
  if (D.keyMs([]) !== 700 || D.keyMs([{ ms: 100, presses: 3 }]) !== 250 || D.keyMs([{ ms: 99999, presses: 3 }]) !== 2500) E.push('손풀기 값 기본 700 · 250~2500으로 잘라요');
  // 하위권 보호: 시간은 res·잠금을 바꾸지 않아요
  const fast = [e('facts', 1, true, 500), e('facts', 2, true, 500), e('facts', 3, true, 500)];
  const slow = [e('facts', 1, true, 20000), e('facts', 2, true, 20000), e('facts', 3, true, 20000)];
  const R1 = D.result(fast, 600, '2026-12-12'), R2 = D.result(slow, 600, '2026-12-12');
  if (R1.res.facts !== true || R2.res.facts !== true) E.push('느려도 맞힌 주제는 res가 true여야 해요(예전 뜻 그대로)');
  if (R2.plan.length || R2.slow[0] !== 'facts' || R2.v !== 2) E.push('plan은 흔들림만, 느린 주제는 slow에');
  const st = {}, S = id => (st[id] = st[id] || { unlock: 1, box: 0, due: '' }), lvN = () => 3, after = n => `+${n}`;
  D.apply(R2, S, lvN, after);
  if (st.facts.unlock !== 3) E.push('느리게 다 맞혀도 단계 잠금은 다 열려요');
  if (st.facts.due !== '+1' || st.facts.box !== 1) E.push('빠르게 다지기는 내일 복습');
  const st2 = {}, S2 = id => (st2[id] = st2[id] || { unlock: 1, box: 0, due: '' });
  D.apply(R1, S2, lvN, after);
  if (st2.facts.unlock !== 3 || st2.facts.due !== '+2') E.push('탄탄은 이틀 뒤 복습');
  const R3 = D.result([e('facts', 1, true, 500), e('facts', 2, false), e('facts', 2, false)], 600, 'd'), st3 = {};
  D.apply(R3, id => (st3[id] = st3[id] || { unlock: 1, box: 0, due: '' }), lvN, after);
  if (R3.plan[0] !== 'facts' || st3.facts.unlock !== 2) E.push('1단계만 맞히면 2단계까지 열어요(예전 규칙)');
  // 화면 글: 초시계·'재지 않아요' 없음, 훅
  const src = read('js/05d-calc-diag.js');
  if (/시간은 재지 않아요/.test(src)) E.push("시간을 재면서 '재지 않아요'라고 하면 안 돼요");
  if (!/HG_DIAG\.view\(\)/.test(read('js/05-calc-drill.js'))) E.push('viewCalcStart 첫 줄 훅이 없어요');
  return E;
}
