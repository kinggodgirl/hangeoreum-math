/* ───────── [T249] 기초 연산 연결 지도 단일 원본 (HG_CALCMAP) ─────────
 * docs/specs/T248-calc-map-v2.md §8 로드맵 2단계: 현행 본앱 28칸(+ 현행 HG_BASE 뿌리 4칸)의
 * 관계(뿌리 roots · 부모 parents · 형제 siblings) · 학년 · 층 · 교차확인 · 구별묶음 · 버그처방을 한곳에 모아요.
 *  - CALC_PATHS, CALC_PRE, CALC_SH, PATH_COL, HG_DIAG.CORE_VERIFY/DEC_IDS, HG_MIX.PACKS[*].topics가 여기서 파생돼요.
 *  - 학생 화면에는 설계 용어(뿌리·부모·형제)를 직접 드러내지 않아요(docs/NAMES.md). */
(() => {
  'use strict';

  /** @typedef {{ k: string, msg: string, to: string }} CalcBug */
  /** @typedef {{ id: string, strand: string, diagPath?: string, sh: string, grade: string, gLabel: string, layer: 'fact'|'proc'|'struct', roots: string[], parents: string[], siblings: string[], verify?: boolean, mix?: string|null, bugs?: CalcBug[] }} CalcMapRawNode */
  /** @typedef {{ id: string, strand: string, diagPath: string, sh: string, grade: string, gLabel: string, layer: 'fact'|'proc'|'struct', roots: string[], parents: string[], siblings: string[], verify: boolean, mix: string|null, bugs: CalcBug[] }} CalcMapNode */

  const STRANDS = [
    { k: 'num', nm: '수 감각', ic: '🔢', col: '#3b6fd8', d: '더하고 빼고, 곱하고 나누는 힘이에요. 모든 계산의 바탕이에요.' },
    { k: 'expr', nm: '식 다루기', ic: '🧩', col: '#8a4bd1', d: '계산 순서를 지키고, 식에 수를 넣고, 거꾸로 풀어요.' },
    { k: 'frac', nm: '분수 · 소수 · 비', ic: '🍕', col: '#d9822b', d: '분수의 뜻에서 시작해 약분·통분, 소수, 비까지 이어져요.' },
    { k: 'fig', nm: '도형 계산', ic: '📐', col: '#2b9a6a', d: '제곱, 넓이 공식, 겉넓이, π, 단위 바꾸기로 원과 입체도형을 계산해요.' },
    { k: 'sign', nm: '정수와 부호', ic: '➕', col: '#d1495b', d: '부호가 있는 수를 더하고, 빼고, 곱하고, 나눠요. 중1 정수와 유리수의 바탕이에요.' },
  ];

  const GRADES = [
    { k: 'all', nm: '전체' },
    { k: 'elem', nm: '초등 기초' },
    { k: 'mid1', nm: '중1' },
  ];

  /** @type {Record<'fact'|'proc'|'struct', string>} */
  const LAYER_NM = {
    fact: '3초 바로 떠올리기',
    proc: '절차 익히기',
    struct: '구조·규칙 구별',
  };

  const DIAG_SKIP_DEF = new Set(['place', 'est', 'surf', 'unit']);

  /** @type {CalcMapRawNode[]} */
  const RAW = [
    /* ── 수 감각 (num) ── */
    { id: 'place', strand: 'num', sh: '자릿값', grade: 'E3', gLabel: '초3', layer: 'struct', roots: [], parents: [], siblings: [] },
    { id: 'add', strand: 'num', sh: '10 만들기', grade: 'E1', gLabel: '초1~2', layer: 'fact', roots: [], parents: [], siblings: [] },
    { id: 'add2', strand: 'num', sh: '두 자리 ±', grade: 'E2', gLabel: '초2~3', layer: 'proc', roots: [], parents: ['place', 'add'], siblings: [],
      bugs: [{ k: 'rev_sub', msg: '일의 자리에서 큰 수에서 작은 수를 거꾸로 뺌', to: 'place' }] },
    { id: 'facts', strand: 'num', sh: '구구단', grade: 'E2', gLabel: '초2', layer: 'fact', roots: ['mult'], parents: ['add'], siblings: [] },
    { id: 'div', strand: 'num', sh: '나눗셈', grade: 'E3', gLabel: '초3~4', layer: 'fact', roots: ['mult'], parents: ['facts', 'place'], siblings: [], mix: 'num' },
    { id: 'divr', strand: 'num', sh: '나머지', grade: 'E3', gLabel: '초3~4', layer: 'proc', roots: [], parents: ['div'], siblings: ['mul'], verify: true, mix: 'num' },
    { id: 'mul', strand: 'num', sh: '곱셈 감각', grade: 'E4', gLabel: '초4', layer: 'struct', roots: [], parents: ['facts', 'place'], siblings: ['divr'], mix: 'num' },
    { id: 'est', strand: 'num', sh: '어림', grade: 'E4', gLabel: '초4~5', layer: 'struct', roots: [], parents: ['place', 'mul'], siblings: [] },

    /* ── 식 다루기 (expr) ── */
    { id: 'order', strand: 'expr', sh: '계산 순서', grade: 'E5', gLabel: '초4~5', layer: 'proc', roots: [], parents: ['add2', 'facts'], siblings: [], mix: 'expr' },
    { id: 'sub', strand: 'expr', sh: '식에 넣기', grade: 'E6', gLabel: '초6~중1', layer: 'proc', roots: ['boxvar'], parents: ['order'], siblings: [], mix: 'expr' },
    { id: 'eq', strand: 'expr', sh: '거꾸로', grade: 'E6', gLabel: '초6~중1', layer: 'proc', roots: ['eqsign', 'boxvar'], parents: ['sub', 'div'], siblings: [], mix: 'expr',
      bugs: [{ k: 'eq_same_op', msg: '거꾸로 되돌리지 않고 식의 기호 그대로 계산함', to: 'eqsign' }] },

    /* ── 분수 · 소수 · 비 (frac) ── */
    { id: 'fracbase', strand: 'frac', diagPath: 'frac', sh: '분수의 뜻', grade: 'E4', gLabel: '초4', layer: 'proc', roots: ['fracmag'], parents: ['div'], siblings: [] },
    { id: 'mixed', strand: 'frac', diagPath: 'frac', sh: '대·가분수', grade: 'E4', gLabel: '초4', layer: 'proc', roots: ['fracmag'], parents: ['fracbase', 'divr'], siblings: [] },
    { id: 'gcd', strand: 'frac', diagPath: 'frac', sh: '약수·배수', grade: 'E5', gLabel: '초5', layer: 'proc', roots: [], parents: ['divr'], siblings: [] },
    { id: 'frac', strand: 'frac', diagPath: 'frac', sh: '분수 ×', grade: 'E5', gLabel: '초5', layer: 'proc', roots: ['fracmag'], parents: ['fracbase'], siblings: ['fracop'], mix: 'frac' },
    { id: 'fracop', strand: 'frac', diagPath: 'frac', sh: '분수 ±', grade: 'E5', gLabel: '초5', layer: 'proc', roots: ['fracmag'], parents: ['fracbase', 'gcd'], siblings: ['frac', 'fracdiv'], verify: true, mix: 'frac',
      bugs: [{ k: 'add_den', msg: '분모는 분모끼리, 분자는 분자끼리 더함', to: 'fracmag' }] },
    { id: 'fracdiv', strand: 'frac', diagPath: 'frac', sh: '분수 ÷', grade: 'E6', gLabel: '초6', layer: 'proc', roots: ['mult'], parents: ['frac'], siblings: ['fracop'], mix: 'frac',
      bugs: [{ k: 'div_no_flip', msg: '나누는 분수를 뒤집지 않고 그대로 곱함', to: 'frac' }] },
    { id: 'dec', strand: 'frac', diagPath: 'dec', sh: '소수 계산', grade: 'E4', gLabel: '초4', layer: 'proc', roots: [], parents: ['place', 'add2'], siblings: ['fdconv'], verify: true,
      bugs: [{ k: 'dec_right', msg: '소수점이 아니라 오른쪽 끝자리를 맞춤', to: 'place' }] },
    { id: 'fdconv', strand: 'frac', diagPath: 'dec', sh: '분수↔소수', grade: 'E5', gLabel: '초5~6', layer: 'proc', roots: [], parents: ['fracbase', 'place', 'gcd'], siblings: ['dec'] },
    { id: 'ratio', strand: 'frac', diagPath: 'dec', sh: '비', grade: 'E6', gLabel: '초6', layer: 'proc', roots: [], parents: ['gcd', 'dec', 'frac'], siblings: [] },

    /* ── 도형 계산 (fig) ── */
    { id: 'pow', strand: 'fig', sh: '제곱', grade: 'E6', gLabel: '초6~중1', layer: 'proc', roots: [], parents: ['facts', 'mul'], siblings: [],
      bugs: [{ k: 'pow_mul', msg: '제곱·세제곱을 밑×지수로 계산함', to: 'facts' }] },
    { id: 'area', strand: 'fig', sh: '넓이', grade: 'E5', gLabel: '초5', layer: 'proc', roots: [], parents: ['mul', 'div'], siblings: ['pi'], verify: true, mix: 'fig' },
    { id: 'surf', strand: 'fig', sh: '겉넓이', grade: 'E6', gLabel: '초6', layer: 'proc', roots: [], parents: ['order', 'area'], siblings: [] },
    { id: 'pi', strand: 'fig', sh: 'π 계산', grade: 'M1', gLabel: '중1', layer: 'proc', roots: [], parents: ['pow', 'mul'], siblings: ['area'], mix: 'fig' },
    { id: 'unit', strand: 'fig', sh: '단위', grade: 'E5', gLabel: '초4~6', layer: 'proc', roots: [], parents: ['place', 'mul'], siblings: [] },

    /* ── 정수와 부호 (sign) ── */
    { id: 'signed', strand: 'sign', sh: '부호 +', grade: 'M1', gLabel: '중1', layer: 'proc', roots: [], parents: ['add2'], siblings: [], mix: 'sign',
      bugs: [{ k: 'sign_drop', msg: '부호가 다를 때 더하거나 부호를 빠뜨림', to: 'add2' }] },
    { id: 'signsub', strand: 'sign', sh: '부호 −', grade: 'M1', gLabel: '중1', layer: 'proc', roots: [], parents: ['signed'], siblings: ['signmul'], verify: true, mix: 'sign',
      bugs: [{ k: 'sub_no_flip', msg: '빼는 수의 부호를 바꾸지 않고 더함', to: 'signed' }] },
    { id: 'signmul', strand: 'sign', sh: '부호 ×÷', grade: 'M1', gLabel: '중1', layer: 'proc', roots: [], parents: ['signed', 'facts', 'div'], siblings: ['signsub'], mix: 'sign',
      bugs: [{ k: 'mul_add_rule', msg: '곱셈·나눗셈 부호 규칙을 덧셈과 혼동함', to: 'signsub' }] },
  ];

  /** @type {Record<string, CalcMapNode>} */
  const NODES = {};
  /** @type {string[]} */
  const ORDER = RAW.map(r => r.id);
  for (const r of RAW) {
    NODES[r.id] = {
      id: r.id,
      strand: r.strand,
      diagPath: r.diagPath || r.strand,
      sh: r.sh,
      grade: r.grade,
      gLabel: r.gLabel,
      layer: r.layer,
      roots: r.roots.slice(),
      parents: r.parents.slice(),
      siblings: r.siblings.slice(),
      verify: !!r.verify,
      mix: r.mix || null,
      bugs: (r.bugs || []).map(b => ({ k: b.k, msg: b.msg, to: b.to })),
    };
  }

  /** @param {string} id */
  const get = id => NODES[id] || null;

  function paths() {
    return STRANDS.map(s => ({
      k: s.k,
      nm: s.nm,
      ic: s.ic,
      d: s.d,
      ids: ORDER.filter(id => NODES[id].strand === s.k),
    }));
  }

  function pathCol() {
    /** @type {Record<string, string>} */
    const out = {};
    for (const s of STRANDS) out[s.k] = s.col;
    return out;
  }

  function preTable() {
    /** @type {Record<string, string[]>} */
    const out = {};
    for (const id of ORDER) out[id] = NODES[id].parents.slice();
    return out;
  }

  function shortTable() {
    /** @type {Record<string, string>} */
    const out = {};
    for (const id of ORDER) out[id] = NODES[id].sh;
    return out;
  }

  /** @param {string} id */
  function parents(id) {
    if (NODES[id]) return NODES[id].parents.slice();
    if (typeof CALC_PRE !== 'undefined' && Array.isArray(CALC_PRE[id])) return CALC_PRE[id].slice();
    return [];
  }

  /** @param {string} id */
  function children(id) {
    return ORDER.filter(x => NODES[x].parents.includes(id));
  }

  /** @param {string} id */
  function ancestors(id) {
    /** @type {Set<string>} */
    const seen = new Set();
    /** @param {string} x */
    const go = x => {
      for (const p of parents(x)) {
        if (!seen.has(p)) {
          seen.add(p);
          go(p);
        }
      }
    };
    go(id);
    return seen;
  }

  /** @param {string} id */
  function siblings(id) {
    return NODES[id] ? NODES[id].siblings.slice() : [];
  }

  function siblingPairs() {
    /** @type {Record<string, number>} */
    const idx = {};
    ORDER.forEach((id, i) => { idx[id] = i; });
    /** @type {[string, string][]} */
    const out = [];
    for (const a of ORDER) {
      for (const b of NODES[a].siblings) {
        if (idx[b] != null && idx[a] < idx[b]) out.push([a, b]);
      }
    }
    return out;
  }

  /** @param {string} id */
  function roots(id) {
    return NODES[id] ? NODES[id].roots.slice() : [];
  }

  /** @param {string} id @param {string} g */
  function inGrade(id, g) {
    if (!g || g === 'all') return true;
    const n = NODES[id];
    if (!n) return false;
    if (g === 'elem') return /^E/.test(n.grade);
    if (g === 'mid1') return n.grade === 'M1' || /중1/.test(n.gLabel);
    return n.grade === g;
  }

  /** @param {string} packId */
  function mixTopics(packId) {
    return ORDER.filter(id => NODES[id].mix === packId);
  }

  /** @param {string} id */
  function mixPackOf(id) {
    return (NODES[id] && NODES[id].mix) || null;
  }

  /** @param {{ k: string, ids: string[] }[]} [pathList] */
  function coreVerify(pathList) {
    const list = Array.isArray(pathList) ? pathList : (() => {
      /** @type {{ k: string, ids: string[] }[]} */
      const d = [];
      for (const s of STRANDS) {
        if (s.k === 'frac') {
          d.push({ k: 'frac', ids: ORDER.filter(id => NODES[id].strand === 'frac' && !DIAG_SKIP_DEF.has(id) && NODES[id].diagPath === 'frac') });
          d.push({ k: 'dec', ids: ORDER.filter(id => NODES[id].strand === 'frac' && !DIAG_SKIP_DEF.has(id) && NODES[id].diagPath === 'dec') });
        } else {
          d.push({ k: s.k, ids: ORDER.filter(id => NODES[id].strand === s.k && !DIAG_SKIP_DEF.has(id)) });
        }
      }
      return d;
    })();
    /** @type {Record<string, string>} */
    const out = {};
    for (const P of list) {
      const ids = (P && P.ids) || [];
      if (ids.length < 2) continue;
      const top = ids[ids.length - 1];
      const below = ids.slice(0, -1);
      const anc = ancestors(top);
      const sibs = siblings(top);
      let pick = below.find(id => NODES[id] && NODES[id].verify);
      if (!pick) pick = below.find(id => sibs.includes(id) && !anc.has(id));
      if (pick) out[P.k] = pick;
    }
    return out;
  }

  /** @param {string} id */
  function bugsOf(id) {
    return NODES[id] ? NODES[id].bugs.map(b => ({ k: b.k, msg: b.msg, to: b.to })) : [];
  }

  /** @type {any} */ (window).HG_CALCMAP = {
    STRANDS, GRADES, LAYER_NM, NODES, ORDER,
    get, paths, pathCol, preTable, shortTable,
    parents, children, ancestors, siblings, siblingPairs, roots,
    inGrade, mixTopics, mixPackOf, coreVerify, bugsOf,
  };
})();
