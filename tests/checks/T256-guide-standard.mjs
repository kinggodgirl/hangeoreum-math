/* [T256] 좌표 기준(총정리 2-1 라 '🌱 따라 풀기' 2 · 3 · 6 · 10)에 맞춘 차시의 따라 풀기가 다시 옛 모습으로 돌아가지 않게 지켜요.
 * 맞춘 차시가 늘면 DONE에 더해요. 규칙이 바뀌면 이 검사도 같이 바꾸거나 없애요. */
export default function ({ sandbox }) {
  const DONE = ['coord', 'prop', 'propg', 'inv', 'invg', 'cent', 'sector', 'graph', 'poly', 'regular', 'rotation', 'rotprop', 'area', 'area2', 'volume', 'cone', 'conearea', 'conearea2', 'prime', 'pfac', 'gcflcm', 'xvar', 'xlin', 'xadd', 'eqsol', 'eqpr', 'lsolve', 'lword', 'pline', 'bangle', 'posr', 'paral', 'tricon', 'congr', 'pgon1', 'pgon2', 'repval', 'stemlf', 'fdist', 'relf'];
  const T = sandbox.HG_TRACKS, E = [];
  if (!T || !T.specs) return ['HG_TRACKS.specs가 없어요'];
  const txt = h => String(h || '').replace(/<[^>]+>/g, '');
  DONE.forEach(lid => {
    const sp = T.specs[lid]; if (!sp) { E.push(`차시 ${lid}가 없어요`); return; }
    (sp.firstGuide || []).forEach(g => {
      const at = `${lid} ${g.id}`;
      if (/유형\s*\d/.test(g.title)) E.push(`${at}: 제목은 이름만 써요('유형 2 ·' 없이)`);
      if (!/시오\.$/.test(txt(g.problem).trim())) E.push(`${at}: 문제 글은 교과서 문체(~시오.)로 끝나요`);
      if (lid !== 'coord' && !g.problem.includes(g.wantMark || g.wantAns)) E.push(`${at}: 구할 것(wantMark 또는 wantAns)이 문제 글에 그대로 있어야 색이 남아요`);
      /* 문제에 적히지 않은 앎(원 한 바퀴 = 360°)을 고르게 하는 보기는 mark 없이 둘 수 있어요. mark를 줬으면 문제 글에 그대로 있어야 해요 */
      if (lid !== 'coord') { const ok = g.givenChips.filter(c => c.ok); ok.forEach(c => { if (c.mark && !g.problem.includes(c.mark)) E.push(`${at}: 주어진 것 '${c.t}'의 mark가 문제 글에 없어요`); }); if (!ok.some(c => c.hl || g.problem.includes(c.mark || c.t))) E.push(`${at}: 주어진 것 가운데 문제 글에 색(mark)이나 그림 표시(hl)로 남는 것이 하나도 없어요`); }
      const eq = txt(g.teacherEq), ans = String(g.calcAns).replace('-', '−').replace(/[−.]/g, '\\$&');
      if (new RegExp(`=\\s*\\(?${ans}\\)?\\s*(π|°|cm|cm²)?\\s*$`).test(eq)) E.push(`${at}: 풀이 줄(teacherEq)이 답으로 끝나요. 까닭까지만 적어요`);
    });
  });
  return E;
}
