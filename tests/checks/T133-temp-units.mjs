// [T133] 임시판 단원(Ⅲ 문자와 식 · 일차방정식 · Ⅴ 기본 도형 · Ⅵ 다각형 · Ⅷ 자료): 차시 등록 · 지도 · 생성기 글과 채점이 맞는지
export default function ({ sandbox, T, vm }) {
  const E = [], GEN = T.GEN, S = T.HG_TRACKS.specs, K = sandbox.HG_TEMP;
  if (!K) return ['HG_TEMP가 없어요 — js/06k-temp-kit.js'];
  const { nj, lin } = K;
  if (lin(3, -5) !== '3x − 5' || lin(1, 0) !== 'x' || lin(-1, 2) !== '−x + 2' || lin(0, -4) !== '−4') E.push('lin(a, b) 글자가 틀려요');
  if (nj('12을') !== '12를' || nj('<b>3</b>를') !== '<b>3</b>을') E.push('nj: 숫자 뒤 조사 맞추기');
  const UNITS = ['expr', 'leq', 'basic', 'pgon', 'stat'];
  const les = T.LESSONS.filter(l => UNITS.includes(l.unit));
  if (les.length < 7) E.push(`임시판 차시가 ${les.length}개뿐이에요`);
  const val = s => s.type === 'choice' ? s.ans : s.type === 'sn' ? (s.ans > 0 ? '+' : '') + s.ans : String(s.ans);
  const txt = Q => Q.title + (Q.finalQ || '') + JSON.stringify(Q.steps);
  const one = (Q, at) => {
    if (!Q || !Array.isArray(Q.steps) || !Q.steps.length) return `${at}: 단계가 없어요`;
    if (/undefined|NaN|Infinity|\[object/.test(txt(Q))) return `${at}: 글이 깨졌어요 ${txt(Q).slice(0, 120)}`;
    if (nj(Q.title) !== Q.title || Q.steps.some(s => nj(s.q) !== s.q || (s.ok && nj(s.ok) !== s.ok) || (s.hint && nj(s.hint) !== s.hint))) return `${at}: 숫자 뒤 조사가 안 맞아요`;
    const strs = [Q.title, Q.finalQ || '', ...Q.steps.flatMap(s => [s.q, s.hint || '', s.ok || '', ...(s.choices || [])])];
    if (strs.some(t => /(^|[^\w&#;-])-\d|[=(]\s?− \d/.test(String(t)))) return `${at}: 음수 글자(−3)가 어긋나요 ${strs.find(t => /(^|[^\w&#;-])-\d|[=(]\s?− \d/.test(String(t)))}`;
    for (const s of Q.steps) {
      if (s.type === 'choice' && (new Set(s.choices).size !== s.choices.length || !s.choices.includes(s.ans) || s.choices.length < 2)) return `${at}: 보기가 겹치거나 정답이 없어요 ${JSON.stringify(s.choices)} / ${s.ans}`;
      if (s.type !== 'choice' && !Number.isFinite(s.ans)) return `${at}: 답이 수가 아니에요`;
      if (s.type === 'num' && s.ans < 0) return `${at}: 음수 답은 type 'sn'으로`;
      if (T.check(s, val(s)) !== true) return `${at}: 정답을 넣었는데 채점이 틀렸다고 해요(${s.q})`;
    }
    return '';
  };
  for (const l of les) {
    const sp = S[l.id];
    if (!sp) { E.push(`${l.id}: 차시 등록이 없어요`); continue; }
    if (!sandbox.HG_CMAP.ofLesson(l.id).length) E.push(`${l.id}: 개념 지도 칸이 없어요`);
    const P = T.PTYPES[l.id] || [];
    if (!P.length) E.push(`${l.id}: 유형(PTYPES)이 없어요`);
    P.forEach(ty => { if (!(sp.firstGuide || []).some(g => g.tyNo === ty.no)) E.push(`${l.id}: 유형 ${ty.no} 따라 풀기가 없어요`); if (!(sp.worked || {})[ty.no]) E.push(`${l.id}: 유형 ${ty.no} 대표 예제가 없어요`); });
    (sp.owlScenes || []).forEach((sc, i) => { if (!(sc.beats || []).some(b => b.task)) E.push(`${l.id} 장면 ${i + 1}: 직접 해 보는 박자가 없어요`); });
    const gens = [...P.map(ty => T.tyKey(l.id, ty.no)), 'mix_' + l.id];
    for (const g of gens) for (let seed = 1; seed <= 160; seed++) { const e = one(GEN[g](seed), `${g}(seed ${seed})`); if (e) { E.push(e); break; } }
    for (const [cid, f] of Object.entries(sp.genCompound || {})) for (let seed = 1; seed <= 60; seed++) { const e = one(f(seed), `${l.id} 복합 ${cid}(seed ${seed})`); if (e) { E.push(e); break; } }
  }
  // 오늘의 길잡이 차례: 임시판 단원은 지금 단원들 뒤, 단원 순서대로
  const UI = vm.runInContext('UNIT_INFO', sandbox), gl = UNITS.map(u => UI[u]).filter(Boolean);
  if (gl.length && gl.some(I => !(I.guideLast > 1))) E.push('임시판 단원에 guideLast(단원 차례 번호)가 있어야 해요');
  return E;
}
