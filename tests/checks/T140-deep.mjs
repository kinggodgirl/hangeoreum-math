// [T140] 📖 개념 자세히 배우기(HG_DEEP): 기록 규칙 · 틀렸을 때 흐름 · 등록한 글이 맞는 모양인지 · 끼울 자리
export default function ({ sandbox, read, T }) {
  const E = [], D = sandbox.HG_DEEP;
  if (!D) return ['HG_DEEP가 없어요(js/09k-deep.js)'];
  // 기록 규칙
  const db = {};
  if (D.record(db, 'x', 0, 1, 2, '2026-12-11', 2)) E.push('마디 하나만 마쳤는데 다 마쳤다고 해요');
  if (!D.record(db, 'x', 1, 0, 1, '2026-12-11', 2)) E.push('마지막 마디를 마치면 다 마쳤다고 해야 해요');
  if (D.record(db, 'x', 1, 1, 1, '2026-12-12', 2)) E.push('다시 해도 다 마친 것을 두 번 세지 않아요');
  if (db._deep.x.done !== '2026-12-11') E.push('다 마친 날은 처음 날 그대로');
  D.record(db, 'x', 0, 0, 2, '2026-12-13', 2);
  if (db._deep.x.s[0].ok !== 1) E.push('다시 했을 때 처음에 맞힌 수는 더 좋은 기록을 남겨요');
  const st = D.state({ s: { 1: { d: 'a' } } }, 3);
  if (st.done !== 1 || st.next !== 0 || st.all) E.push('state: 마친 수 · 다음 마디');
  if (D.state(null, 2).next !== 0) E.push('state: 처음이면 마디 1부터');
  // 틀렸을 때: 처음엔 비슷한 문제, 비슷한 문제도 틀리면 풀이(같은 문제를 다시 고르게 하지 않아요)
  if (D.afterWrong(false, true) !== 'alt' || D.afterWrong(true, true) !== 'solve' || D.afterWrong(false, false) !== 'solve') E.push('afterWrong 흐름');
  if (D.parse('deep-pfac') + '' !== 'pfac,' || D.parse('deep-pfac-2')[1] !== 1 || D.parse('deep-zzz')) E.push('parse: #deep-차시(-마디)');
  // 등록한 글
  for (const [lid, S] of Object.entries(D.SPECS)) {
    if (!(T.LESSONS || []).some(l => l.id === lid)) E.push(`${lid}: 없는 차시예요`);
    S.secs.forEach((sec, i) => {
      const at = `${lid} 마디 ${i + 1}`;
      if (!sec.q || !sec.key) E.push(`${at}: 물음(q)과 한 줄 정리(key)가 있어야 해요`);
      if (!sec.steps.some(s => s.t === 'check')) E.push(`${at}: 스스로 확인 질문이 하나는 있어야 해요`);
      if (sec.steps[0].t !== 'predict') E.push(`${at}: 설명보다 먼저 예상해 보기`);
      sec.steps.forEach((s, j) => {
        const sa = `${at} ${j + 1}번째`;
        if (s.fig && typeof s.fig === 'function' && /undefined|NaN/.test(s.fig())) E.push(`${sa}: 그림이 깨졌어요`);
        if (s.t !== 'check') return;
        const one = (q, w) => {
          const num = q.type === 'num';
          if (!num && (!q.choices || !q.choices.includes(q.ans) || new Set(q.choices).size !== q.choices.length)) E.push(`${w}: 보기에 정답이 없거나 겹쳐요`);
          if (num && typeof q.ans !== 'number') E.push(`${w}: 숫자 답`);
          if (!q.ok || !q.solve) E.push(`${w}: 과정 칭찬(ok)과 풀이(solve)가 있어야 해요`);
          for (const k of Object.keys(q.why || {})) if (k !== '_' && !num && !q.choices.includes(k)) E.push(`${w}: why '${k}'가 보기에 없어요`);
          if (!num) for (const c of q.choices) if (c !== q.ans && !(q.why || {})[c] && !(q.why || {})._) E.push(`${w}: 오답 '${c}'의 까닭이 없어요`);
          if (String(q.ans) && Object.values(q.why || {}).some(t => new RegExp(`(^|[^\\d²³⁴])${String(q.ans).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\d²³⁴])`).test(t.replace(/<[^>]+>/g, '')) && String(q.ans).length > 1)) E.push(`${w}: 까닭 글에 정답이 들어 있어요`);
        };
        one(s, sa);
        if (!s.alt) E.push(`${sa}: 틀렸을 때 낼 비슷한 문제(alt)가 없어요`);
        else { const a = Object.assign({}, s, s.alt); if (a.q === s.q && a.ans === s.ans) E.push(`${sa}: 비슷한 문제가 처음 문제와 같아요`); one(a, sa + ' 비슷한 문제'); }
      });
    });
  }
  if (!D.has('pfac')) E.push('pfac 시제품이 등록되지 않았어요');
  if (!read('js/02t-track-engine.js').includes('HG_DEEP.entry(body,id)')) E.push('엔진 끼울 자리(개념 보기 탭 문)가 없어요');
  if (!read('js/07-print-omr-boot.js').includes('HG_DEEP.route(h)')) E.push('라우터 끼울 자리가 없어요');
  return E;
}
