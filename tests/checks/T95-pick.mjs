// [T95] 부엉극장 '골라 보기'(HG_PICK): 과제 박자와 조작이 짝이 맞는지, 세 차시에 직접 해 보기가 있는지
export default function ({ sandbox, T, read }) {
  const E = [];
  if (typeof sandbox.HG_PICK !== 'function') return ['HG_PICK이 없어요 — js/02p-pick-play.js'];
  const specs = (T.HG_TRACKS || sandbox.HG_TRACKS || {}).specs || {};
  const need = { poly: ['curve', 'fbase', 'vmore'], regular: ['same', 'vsame', 'count'], rotation: ['sweep', 'gen', 'cut', 'spin', 'gap'],
    cent: ['ratio', 'sum360', 'size'], arc: ['short', 'cang', 'which'], sector: ['times', 'shape', 'lines'], area: ['side'], area2: ['net'], volume: ['layer'] };   // [T97] 보기만 하던 장면까지
  for (const [lid, keys] of Object.entries(need)) {
    const sp = specs[lid];
    if (!sp || !Array.isArray(sp.owlScenes)) { E.push(`${lid}: owlScenes를 찾지 못했어요`); continue; }
    const tasks = [];
    sp.owlScenes.forEach((sc, i) => {
      const ts = (sc.beats || []).map((b, j) => (b && b.task ? [b.task, j] : null)).filter(Boolean);
      ts.forEach(([k]) => tasks.push(k));
      if (ts.length && typeof sc.play !== 'function') E.push(`${lid} 장면 ${i + 1}: 과제 박자가 있는데 조작(play)이 없어요`);
    });
    keys.forEach(k => { if (!tasks.includes(k)) E.push(`${lid}: '직접 해 보기' 과제 '${k}'가 있어야 해요(보기만 하는 장면으로 되돌아가지 않게)`); });
  }
  // 조작 설정의 at이 그 과제 박자를 가리키는지(글로 확인)
  for (const lid of Object.keys(need)) {
    const src = read(`lessons/${lid}/content.js`);
    for (const m of src.matchAll(/HG_PICK\(\{key:'([a-z]+)',at:(\d+)/g)) {
      const key = m[1], at = +m[2], sp = specs[lid];
      const sc = sp && sp.owlScenes.find(s => (s.beats || []).some(b => b && b.task === key));
      if (!sc) { E.push(`${lid}: HG_PICK '${key}'에 맞는 과제 박자가 없어요`); continue; }
      if (!(sc.beats[at] && sc.beats[at].task === key)) E.push(`${lid}: HG_PICK '${key}'의 at:${at}이 과제 박자 자리와 달라요`);
    }
  }
  // 버튼 고르기는 정답이 보기 안에 있어야 해요
  const p = sandbox.HG_PICK({ key: 'k', at: 0, choices: ['가', '나'], ans: '가' });
  if (typeof p !== 'function') E.push('HG_PICK(설정)은 play 함수를 돌려줘야 해요');
  for (const lid of Object.keys(need)) for (const m of read(`lessons/${lid}/content.js`).matchAll(/choices:\[([^\]]*)\][^}]*ans:'([^']*)'/g)) {
    if (/HG_PICK/.test(m[0]) || true) { const ch = m[1].split(',').map(x => x.trim().replace(/^'|'$/g, '')); if (m[0].length < 400 && /predict|goal/.test(m[0]) && !ch.includes(m[2])) E.push(`${lid}: 골라 보기 정답 '${m[2]}'가 보기에 없어요`); }
  }
  return E;
}
