// [T90] 의미 바탕 다지기(몇 배일까?): 문제가 늘 풀리게 만들어지는지, 통과 기록, 지도·라우터 연결
export default function ({ sandbox, read, T }) {
  const E = [];
  const B = sandbox.HG_BASE, M = sandbox.HG_CMAP;
  if (!B || !M) return ['HG_BASE 또는 HG_CMAP이 없어요 — js/02b-base.js · js/02m-map.js'];
  for (const id of Object.keys(B.TOPICS)) {
    const Tp = B.TOPICS[id];
    if (!M.NODES[id] || !M.NODES[id].mean) E.push(`${id}: 개념 지도에 'M'(의미 바탕) 칸으로 있어야 해요`);
    if (!(Tp.need <= Tp.n && Tp.gens.length >= 1)) E.push(`${id}: need ≤ n, 문제 종류 1개 이상`);
    Tp.gens.forEach((g, k) => {
      for (let seed = 1; seed <= 150; seed++) {
        const p = B.make(id, k, seed), at = `${id} ${k + 1}번 문제(seed ${seed})`;
        if (!p || !p.title || !Array.isArray(p.steps) || !p.steps.length || !/^base:/.test(p.ptype || '')) { E.push(`${at}: 모양이 달라요(title · steps · ptype)`); return; }
        if (/undefined|NaN/.test(p.title + JSON.stringify(p.steps))) { E.push(`${at}: 글에 undefined/NaN이 있어요`); return; }
        for (const s of p.steps) {
          if (!s.q || !s.hint || !s.ok) { E.push(`${at}: 단계마다 q · hint · ok가 있어야 해요`); return; }
          if (s.type === 'choice') {
            if (new Set(s.choices).size !== s.choices.length) { E.push(`${at}: 보기가 겹쳐요 (${s.choices.join(' / ')})`); return; }
            if (!s.choices.includes(s.ans)) { E.push(`${at}: 정답 '${s.ans}'가 보기에 없어요`); return; }
          } else if (s.type === 'num') {
            if (!(Number.isInteger(s.ans) && s.ans > 0)) { E.push(`${at}: 수 답은 자연수여야 해요(${s.ans})`); return; }
          } else { E.push(`${at}: 답 종류는 choice · num만 써요`); return; }
        }
        if (p.ptype === 'base:mult:table') {            // 두 표 중 정확히 하나만 '같은 배'
          const rows = [...p.title.matchAll(/<tr><th>y<\/th>(.*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<td>(\d+)<\/td>/g)].map(x => +x[1]));
          const mult = rows.map(ys => ys.every((y, i) => y === ys[0] * (i + 1)));
          if (rows.length !== 2 || mult.filter(Boolean).length !== 1 || ['㉮', '㉯'][mult.indexOf(true)] !== p.steps[0].ans) { E.push(`${at}: 표 둘 중 하나만 '같은 배'이고 그 표가 정답이어야 해요`); return; }
        }
        if (p.ptype === 'base:mult:fill') {             // 더한 답과 곱한 답이 달라야 구별이 돼요
          const m = p.title.match(/<th>x<\/th><td>(\d+)<\/td><td>(\d+)<\/td>.*?<th>y<\/th><td>(\d+)<\/td>/);
          if (!m || p.steps[0].ans !== (+m[3]) * (+m[2]) / (+m[1]) || p.steps[0].ans === (+m[3]) + (+m[2]) - (+m[1])) { E.push(`${at}: 빈칸 답이 '몇 배'로만 나와야 해요`); return; }
        }
      }
    });
  }
  // 통과 기록
  const D = {};
  if (B.passed(D, 'mult')) E.push('기록이 없으면 통과가 아니에요');
  if (B.record(D, 'mult', 4, 6, '2026-12-03') || B.passed(D, 'mult')) E.push('6문제 중 4문제면 아직 통과가 아니에요');
  if (!B.record(D, 'mult', 5, 6, '2026-12-04') || !B.passed(D, 'mult') || D._base.mult.t !== 2) E.push('6문제 중 5문제를 한 번에 맞히면 통과, 시도 횟수는 쌓여요');
  // 지도 연결: 정비례·중심각과 호에서 내려갈 때 뜻 바탕이 먼저
  for (const l of ['prop', 'cent']) {
    const w = M.weakBase(l, {});
    if (!w || w.kind !== 'mean' || w.id !== 'mult' || w.href !== '#base-mult') E.push(`weakBase('${l}')는 기록이 없으면 '몇 배일까?'(#base-mult)를 먼저 권해야 해요`);
    const w2 = M.weakBase(l, D);
    if (w2 && w2.kind === 'mean' && w2.id === 'mult') E.push(`weakBase('${l}'): 통과한 뜻 바탕은 다시 권하지 않아요`);
  }
  // [T98] 새 뜻 바탕 세 칸이 지도에서 이어져요
  for (const [l, id] of [['numline', 'fracmag'], ['prop', 'boxvar']]) if (!M.baseOf(l).mean.includes(id)) E.push(`${l}의 뜻 바탕에 ${id}가 있어야 해요`);
  for (const id of ['eqsign', 'fracmag', 'boxvar']) if (!B.TOPICS[id]) E.push(`${id} 바탕 다지기가 없어요`);
  for (const id of Object.keys(B.TOPICS)) for (let k = 0; k < B.TOPICS[id].gens.length; k++) {
    const p = B.make(id, k, 11), txt = p.title + JSON.stringify(p.steps);
    if (/\d(를|예요|가 )/.test(txt.replace(/<[^>]+>/g, '')) && /[0136789](를|예요|가 )/.test(txt.replace(/<[^>]+>/g, ''))) E.push(`${id} ${k + 1}번: 수 뒤 조사가 어색해요`);
  }
  if (!read('js/07-print-omr-boot.js').includes('HG_BASE.view(')) E.push('라우터에 #base-칸 화면 연결이 없어요(js/07-print-omr-boot.js)');
  return E;
}
