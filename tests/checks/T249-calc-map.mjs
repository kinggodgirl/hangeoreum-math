// [T249] 기초 연산 연결 지도 단일 원본 HG_CALCMAP(뿌리·부모·형제) 무결성 · 파생 일관성 · #calc-map 고도화
export default function ({ sandbox, vm, read }) {
  const E = [];
  const CM = sandbox.HG_CALCMAP;
  if (!CM) return ['HG_CALCMAP이 없어요 — js/05-calc-map.js'];
  const T = sandbox.__T || {};
  const CALC = T.CALC || [];
  const CALC_PRE = T.CALC_PRE || {};
  const HB = sandbox.HG_BASE;
  const HCMAP = sandbox.HG_CMAP;

  // 1. 28칸 1:1 일치 + 부모 3개 이하·비순환
  const calcIds = CALC.map(t => t.id);
  if (CM.ORDER.length !== calcIds.length || calcIds.some(id => !CM.NODES[id])) {
    E.push(`HG_CALCMAP.ORDER(${CM.ORDER.length})가 CALC(${calcIds.length})와 일치하지 않아요`);
  }
  const cycState = {};
  const hasCyc = (id, seen = []) => {
    if (cycState[id] === 2) return false;
    if (cycState[id] === 1) return true;
    cycState[id] = 1;
    for (const p of (CM.NODES[id]?.parents || [])) {
      if (hasCyc(p, [...seen, p])) return true;
    }
    cycState[id] = 2;
    return false;
  };
  for (const id of CM.ORDER) {
    const n = CM.NODES[id];
    if (!n) continue;
    if (n.parents.length > 3) E.push(`${id}: 부모가 ${n.parents.length}개예요(3개 이하)`);
    for (const p of n.parents) {
      if (!CM.NODES[p]) E.push(`${id}: 없는 부모 '${p}'`);
    }
    if (hasCyc(id)) E.push(`${id}: 부모 연결에 순환이 있어요`);
  }

  // 2. 형제 불변식: 존재 · 자기 자신 제외 · 대칭 · 조상/자손과 비겹침 (현행 6쌍)
  const ancCache = {};
  const ancOf = id => ancCache[id] || (ancCache[id] = CM.ancestors(id));
  for (const id of CM.ORDER) {
    const n = CM.NODES[id];
    if (!n) continue;
    for (const s of n.siblings) {
      if (!CM.NODES[s]) { E.push(`${id}: 없는 형제 '${s}'`); continue; }
      if (s === id) E.push(`${id}: 자기 자신을 형제로 가리켰어요`);
      if (!CM.NODES[s].siblings.includes(id)) E.push(`${id} ↔ ${s}: 형제 대칭이 깨졌어요`);
      if (ancOf(id).has(s) || ancOf(s).has(id)) E.push(`${id} ↔ ${s}: 형제가 조상·자손 관계와 겹쳐요`);
    }
  }
  const pairs = CM.siblingPairs();
  if (pairs.length !== 6) E.push(`형제 짝이 6쌍이어야 해요(현재 ${pairs.length}쌍)`);

  // 3. 의미 뿌리(M) · 버그 처방 목적지 존재
  for (const id of CM.ORDER) {
    const n = CM.NODES[id];
    if (!n) continue;
    for (const r of n.roots) {
      if (!HB || !HB.has(r)) E.push(`${id}: 없는 의미 뿌리 '${r}' (HG_BASE)`);
      if (!HCMAP || !HCMAP.NODES[r] || !HCMAP.NODES[r].mean) E.push(`${id}: 개념 지도(HG_CMAP)에 '${r}'(M)이 없어요`);
    }
    for (const b of n.bugs) {
      if (!CM.NODES[b.to] && !(HB && HB.has(b.to))) E.push(`${id}: 버그 '${b.k}' 처방 목적지 '${b.to}'가 없어요`);
    }
  }

  // 4. 파생 일관성 (CALC_PRE · CALC_PATHS · CALC_SH · CORE_VERIFY · HG_MIX)
  const preTbl = CM.preTable();
  if (JSON.stringify(CALC_PRE) !== JSON.stringify(preTbl)) E.push('CALC_PRE가 HG_CALCMAP.preTable()과 달라요');
  const cPaths = JSON.parse(vm.runInContext('JSON.stringify(CALC_PATHS)', sandbox));
  if (JSON.stringify(cPaths) !== JSON.stringify(CM.paths())) E.push('CALC_PATHS가 HG_CALCMAP.paths()와 달라요');
  const cSh = JSON.parse(vm.runInContext('JSON.stringify(CALC_SH)', sandbox));
  if (JSON.stringify(cSh) !== JSON.stringify(CM.shortTable())) E.push('CALC_SH가 HG_CALCMAP.shortTable()과 달라요');
  const D = sandbox.HG_DIAG;
  if (!D || JSON.stringify(D.CORE_VERIFY) !== JSON.stringify(CM.coreVerify())) E.push('HG_DIAG.CORE_VERIFY가 HG_CALCMAP.coreVerify()와 달라요');
  const M = sandbox.HG_MIX;
  if (M && Array.isArray(M.PACKS)) {
    for (const p of M.PACKS) {
      if (JSON.stringify(p.topics) !== JSON.stringify(CM.mixTopics(p.id))) {
        E.push(`HG_MIX.PACKS[${p.id}].topics가 HG_CALCMAP.mixTopics('${p.id}')와 달라요`);
      }
    }
  }

  // 5. 학년 필터(inGrade): all=28, elem=24, mid1=7(중1 쓰임 포함)
  const gAll = CM.ORDER.filter(id => CM.inGrade(id, 'all'));
  const gElem = CM.ORDER.filter(id => CM.inGrade(id, 'elem'));
  const gMid1 = CM.ORDER.filter(id => CM.inGrade(id, 'mid1'));
  if (gAll.length !== 28 || gElem.length !== 24 || gMid1.length !== 7) {
    E.push(`학년 필터 개수가 달라요(all:${gAll.length}, elem:${gElem.length}, mid1:${gMid1.length})`);
  }
  if (gMid1.join(',') !== 'sub,eq,pow,pi,signed,signsub,signmul') {
    E.push(`mid1 필터 목록이 달라요: ${gMid1.join(',')}`);
  }

  // 6. 학생 화면 용어 분리 + #calc-map 고도화 요소 + 런타임 렌더 스모크
  const listSrc = read('js/05-calc-list.js');
  const vcmStart = listSrc.indexOf('function viewCalcMap(');
  const vcmEnd = listSrc.indexOf('function calcFromLesson(', vcmStart);
  const vcmSrc = listSrc.slice(vcmStart, vcmEnd);
  const vcmNoComment = vcmSrc.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  if (/(부모|형제|뿌리|비선수|위양성|오개념)/.test(vcmNoComment)) {
    E.push('#calc-map(viewCalcMap) 학생 화면에 설계 용어(부모·형제·뿌리·비선수·위양성·오개념)를 쓰지 않아요');
  }
  for (const tok of ['map-filter', 'msib', '뜻부터 보기', '헷갈리기 쉬운 짝']) {
    if (!vcmSrc.includes(tok)) E.push(`viewCalcMap에 '${tok}' 요소가 없어요`);
  }

  const smoke = vm.runInContext(`(() => {
    const prev = app.innerHTML;
    try {
      viewCalcMap();
      const h = app.innerHTML;
      const ok = h.includes('map-filter') && h.includes('class="msib"') && h.includes('class="m-rt"') && h.includes('뜻부터 보기') && !/undefined|NaN/.test(h);
      return ok ? 'ok' : h.slice(0, 200);
    } finally {
      app.innerHTML = prev;
    }
  })()`, sandbox);
  if (smoke !== 'ok') E.push(`viewCalcMap 런타임 렌더 실패: ${smoke}`);

  return E;
}
