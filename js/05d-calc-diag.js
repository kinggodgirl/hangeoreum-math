/* [T205] 시작점 찾기 3판: 6갈래 적응형 진단 + 기본 사실 3초 자동화 + 오개념 기록 + 교사 갈래별 표 (HG_DIAG)
   근거(설계 총정리 2-3 가 '다음(3판)'):
     · ALEKS 지식 공간 이론: 갈래 위쪽부터 묻고 맞히면 아래 칸 '탄탄(추정)', 틀리면 아래로 내려가며 멈춘 칸 1회 확인
     · Brown & Burton(1978): 칸마다 실수가 드러나는 숫자 조건(COND) + 오답 시 흔한 실수(diagnose → recordCalcErr) 기록
     · Kling & Bay-Williams(2014): 기본 사실(덧셈·뺄셈 · 구구단)은 생각 3초 기준 자동화. 느리면 '빠르게 다지기'
   하위권 보호:
     1. 시간은 정답을 오답으로 바꾸지 않고, 단계 잠금(unlock)도 낮추지 않아요.
     2. 절차 칸의 응답 시간은 추천(plan) · 결과 막대 · slow에 쓰지 않고 교사 참고용으로만 저장해요.
     3. 수 감각 하단(add·add2·facts)에서 무너지면 나머지 갈래는 맨 아래 칸부터 확인해 좌절을 줄여요.
     4. 갈래 탐색 최대 14문제 + 기본 사실 빠르기 6문제 = 최대 20문제(손풀기 2문제 별도). 초시계·점수·틀린 수 미노출.
   규칙 검사: tests/checks/T205-calc-diag3.mjs */
(() => {
  'use strict';
  const W = /** @type {any} */ (window);
  const CM = typeof HG_CALCMAP === 'object' && HG_CALCMAP ? HG_CALCMAP : null;
  const SKIP = new Set(['place', 'est', 'surf', 'unit']);
  const DEC_IDS = new Set(CM ? CM.ORDER.filter(id => CM.NODES[id].diagPath === 'dec') : ['fdconv', 'dec', 'ratio']);
  const NUM_LOW = new Set(['add', 'add2', 'facts', 'div']);  // [T266] 나눗셈(구구단 거꾸로)도 기본 사실
  /** @type {Record<string, string>} */
  const CORE_VERIFY = CM && CM.coreVerify ? CM.coreVerify() : { num: 'divr', frac: 'fracop', dec: 'dec', fig: 'area', sign: 'signsub' };

  const FACT_N = 6;
  const MAX_Q = 20;
  const PATH_MAX = MAX_Q - FACT_N;
  const FACT_LIMIT = 3000;
  const PROC_CAP = 20000;
  const AWAY_X = 6;
  const K_DEF = 700;
  const K_MIN = 250;
  const K_MAX = 2500;

  /** @type {Record<string, number>} */
  const ASK_LV = {
    add: 2, add2: 2, facts: 3, div: 2, divr: 1, mul: 2,
    order: 1, sub: 1, eq: 2,
    fracbase: 1, mixed: 1, gcd: 2, frac: 2, fracop: 2, fracdiv: 3,
    fdconv: 2, dec: 2, ratio: 2,
    pow: 2, area: 2, pi: 5,
    signed: 2, signsub: 1, signmul: 1,
  };

  const WHY = {
    add: '10 만들기는 모든 계산의 바탕이에요.',
    add2: '두 자리 계산은 넓이와 겉넓이를 더할 때 꼭 필요해요.',
    facts: '곱셈구구가 빨라지면 다른 계산이 훨씬 쉬워져요.',
    div: '나눗셈은 곱셈을 거꾸로 하는 거예요.',
    divr: '나머지는 약수·배수와 대분수의 바탕이에요.',
    mul: '곱셈 감각이 있으면 큰 수 계산이 빨라져요.',
    order: '계산 순서를 알면 긴 식도 풀 수 있어요.',
    sub: '식에 수를 넣으면 함수와 도형 문제를 풀 수 있어요.',
    eq: '거꾸로 풀기는 방정식의 바탕이에요.',
    fracbase: '뿔과 구의 부피에 분수가 나와요.',
    mixed: '대분수와 가분수를 바꾸면 분수 계산이 쉬워져요.',
    gcd: '약분과 통분을 한 번에 하려면 최대공약수·최소공배수가 필요해요.',
    frac: '부채꼴과 뿔의 부피에서 분수 곱하기가 나와요.',
    fracop: '분모가 다르면 통분해서 맞춰야 더하고 뺄 수 있어요.',
    fracdiv: '나누는 분수를 뒤집어 곱하면 분수 나눗셈이 풀려요.',
    fdconv: '분수와 소수를 자유롭게 바꿔야 식과 자료를 다뤄요.',
    dec: '소수점을 맞추면 소수 덧셈·뺄셈·곱셈이 정확해져요.',
    ratio: '중심각·호·넓이의 비와 비례식에 꼭 필요해요.',
    pow: '원의 넓이(πr²)와 부피 계산에 제곱·세제곱이 나와요.',
    area: '입체도형의 겉넓이를 구할 때 면마다 넓이 공식을 써요.',
    pi: '원과 부채꼴, 원기둥·원뿔 계산에 꼭 필요해요.',
    signed: '부호가 있는 덧셈은 정수와 유리수 계산의 첫걸음이에요.',
    signsub: '뺄셈을 부호 바꿔 덧셈으로 고치면 실수가 줄어요.',
    signmul: '부호를 먼저 정하면 정비례·반비례에서 a를 쉽게 구해요.',
  };

  const plainOf = h => String(h || '')
    .replace(/<span class="frs"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, '$1/$2')
    .replace(/<sup>(\d+)<\/sup>⁄<sub>(\d+)<\/sub>/g, '$1/$2')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const esc = s => (W.HG_UI && W.HG_UI.esc)
    ? W.HG_UI.esc(s)
    : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const nm = id => {
    const t = typeof CALC !== 'undefined' ? CALC.find(x => x.id === id) : null;
    return (t && t.nm) || id;
  };
  const shortNm = id => (typeof CALC_SH !== 'undefined' && CALC_SH[id]) ? CALC_SH[id] : nm(id);

  /** CALC_PATHS 단일 원본을 읽고 진단 내부만 6갈래(분수 / 소수·비 분리)로 나눠요 */
  function diagPaths() {
    const src = typeof CALC_PATHS !== 'undefined' ? CALC_PATHS : [];
    const list = typeof CALC !== 'undefined' ? CALC : [];
    const vis = id => {
      const t = list.find(c => c.id === id);
      if (!t) return false;
      return typeof calcVisible === 'function' ? calcVisible(t) : true;
    };
    const out = [];
    for (const P of src) {
      if (P.k === 'frac') {
        const fIds = P.ids.filter(id => !SKIP.has(id) && !DEC_IDS.has(id) && vis(id));
        const dIds = P.ids.filter(id => !SKIP.has(id) && DEC_IDS.has(id) && vis(id));
        if (fIds.length) out.push({ k: 'frac', nm: '분수', ic: P.ic, ids: fIds });
        if (dIds.length) out.push({ k: 'dec', nm: '소수와 비', ic: '💧', ids: dIds });
      } else {
        const ids = P.ids.filter(id => !SKIP.has(id) && vis(id));
        if (ids.length) out.push({ k: P.k, nm: P.nm, ic: P.ic, ids });
      }
    }
    return out;
  }

  /** @type {Record<string, (q: any, p: string) => boolean>} */
  const COND = {
    add: (_q, p) => { const m = /^(\d+)\s*−\s*(\d+)$/.exec(p); return !!(m && +m[1] >= 11 && (+m[1] % 10) < +m[2]); },
    add2: (_q, p) => { const m = /^(\d+)\s*−\s*(\d+)$/.exec(p); return !!(m && +m[1] >= 20 && +m[2] >= 10 && (+m[1] % 10) < (+m[2] % 10)); },
    facts: (_q, p) => { const m = /^(\d+)\s*×\s*(\d+)$/.exec(p); return !!(m && +m[1] >= 6 && +m[2] >= 6); },
    div: (_q, p) => { const m = /^(\d+)\s*÷\s*(\d+)$/.exec(p); return !!(m && +m[1] >= 30 && (+m[1] % 10) !== 0); },
    divr: (q, p) => p.includes('나머지') && NUM(q.ans) > 0,
    mul: (_q, p) => { const m = /^(\d+)\s*×\s*(\d+)$/.exec(p); return !!(m && +m[1] >= 12 && (+m[1] % 10) * +m[2] >= 10); },
    order: (_q, p) => /[+−][^×÷]*[×÷]/.test(p),
    sub: (_q, p) => /[2-9]\s*n\s*[+−]/.test(p),
    eq: q => !!(q.errs && q.errs.length),
    fracbase: q => Array.isArray(q.steps) && q.steps.length >= 2,
    mixed: q => /<span class="rm">[2-9]<\/span><span class="frs">/.test(String(q.q || '')),
    gcd: q => NUM(q.ans) >= 3,
    frac: q => !!(q.errs && q.errs.length),
    fracop: q => NUM(q.ans) !== 0,
    fracdiv: q => (String(q.q || '').match(/class="frs"/g) || []).length >= 2,
    fdconv: q => (q.type || 'num') === 'num',
    dec: (_q, p) => /\d\.\d\s*\+\s*\d\.\d{2}/.test(p),
    ratio: q => !!(q.errc && Object.keys(q.errc).length),
    pow: (_q, p) => /³/.test(p),
    area: (_q, p) => p.includes('삼각형'),
    pi: (_q, p) => p.includes('넓이'),
    signed: q => NUM(q.ans) < 0,
    signsub: (_q, p) => /−\s*\(−/.test(p),
    signmul: (_q, p) => (p.match(/\(−/g) || []).length >= 2,
  };

  /** 칸별 대표 단계 + 실수 조건에 맞는 문제 1개 생성 */
  function makeItem(tid, lv, r, usedQs) {
    const T = typeof CALC !== 'undefined' ? CALC.find(t => t.id === tid) : null;
    if (!T) return null;
    const L = lv || ASK_LV[tid] || 1;
    const cond = COND[tid] || (() => true);
    let best = null;
    for (let k = 0; k < 24; k++) {
      const raw = tid === 'facts' ? T.gen(L, r, true) : T.gen(L, r);
      const q = Object.assign({ type: 'num' }, raw, { tid, lv: L });
      const p = plainOf(q.q);
      if (usedQs && usedQs.has(p)) { if (!best) best = q; continue; }
      best = q;
      if (cond(q, p)) break;
    }
    if (best && typeof HG_ADDF === 'object' && HG_ADDF && HG_ADDF.tag) HG_ADDF.tag(best);
    if (best && usedQs) usedQs.add(plainOf(best.q));
    return best;
  }

  /** 기본 사실 빠르기 6문제: 받아올림/내림(add) 3 + 구구단(facts) 3 교차 */
  function factPool(r) {
    const addPairs = (typeof HG_ADDF === 'object' && HG_ADDF && Array.isArray(HG_ADDF.PAIRS))
      ? HG_ADDF.PAIRS
      : [[5, 8], [6, 7], [4, 9], [7, 8], [3, 9], [6, 9]];
    const pickedAdd = shuffle(r, addPairs).slice(0, 3);
    const addT = typeof CALC !== 'undefined' ? CALC.find(t => t.id === 'add') : null;
    const addQs = pickedAdd.map(pair => {
      const raw = (typeof HG_ADDF === 'object' && HG_ADDF && HG_ADDF.item)
        ? HG_ADDF.item(pair, r)
        : (addT ? addT.gen(2, r) : { q: `${pair[0]} + ${pair[1]}`, ans: pair[0] + pair[1] });
      return Object.assign({ type: 'num' }, raw, { tid: 'add', phase: 'fact' });
    });

    const allFacts = typeof FACTS !== 'undefined' ? FACTS : [[6, 7], [7, 8], [6, 8], [4, 9], [8, 9]];
    const lv3 = typeof FACT_LV === 'function' ? allFacts.filter(f => FACT_LV(f) === 3) : allFacts;
    const lv2 = typeof FACT_LV === 'function' ? allFacts.filter(f => FACT_LV(f) === 2) : [];
    const pickedFacts = shuffle(r, [
      ...shuffle(r, lv3).slice(0, 2),
      ...shuffle(r, lv2.length ? lv2 : lv3).slice(0, 1),
    ]).slice(0, 3);
    const factsT = typeof CALC !== 'undefined' ? CALC.find(t => t.id === 'facts') : null;
    const factQs = pickedFacts.map(pair => {
      const lv = typeof FACT_LV === 'function' ? FACT_LV(pair) : 3;
      const raw = typeof factItem === 'function'
        ? factItem(pair, r)
        : (factsT ? factsT.gen(3, r, true) : { q: `${pair[0]} × ${pair[1]}`, ans: pair[0] * pair[1] });
      return Object.assign({ type: 'num' }, raw, { tid: 'facts', lv, phase: 'fact' });
    });

    const out = [];
    for (let i = 0; i < 3; i++) {
      if (addQs[i]) out.push(addQs[i]);
      if (factQs[i]) out.push(factQs[i]);
    }
    return out;
  }

  /* ── 화면 없는 시간 · 적응형 규칙 ── */
  function keyMs(warm) {
    const v = (warm || []).filter(w => w && w.ms > 0 && w.presses > 0).map(w => w.ms / w.presses);
    if (!v.length) return K_DEF;
    return Math.round(Math.min(K_MAX, Math.max(K_MIN, v.reduce((a, b) => a + b, 0) / v.length)));
  }

  function presses(q) {
    if (!q || q.type === 'choice') return 1;
    if (q.type === 'pi') return String(q.ans != null ? q.ans : '').replace(/^-/, '').length + 2;
    if (q.type === 'sn') {
      if (q.ansText) return String(q.ansText).replace(/\s+/g, '').length + 1;
      return String(q.ans != null ? q.ans : '').replace(/^-/, '').length + 2;
    }
    return String(q.ans != null ? q.ans : '').replace(/^-/, '').length + 1;
  }

  function think(ms, q, k, away) {
    if (away || !(ms > 0)) return null;
    const t = Math.max(0, Math.round(ms - presses(q) * k));
    const cap = ((q && q.phase === 'fact') ? FACT_LIMIT : PROC_CAP) * AWAY_X;
    return t > cap ? null : t;
  }

  const safeEstFor = (verifyId, below) =>
    verifyId === 'area' ? Math.max(below, 0) : verifyId === 'divr' ? Math.max(below, 2) : below;

  /** 갈래 하나 분석: 이진 탐색 + 멈춘 칸 1회 확인 + 위양성 교차 확인 */
  function analyzePath(ids, entries, bottomUp, canSpendExtra, verifyId) {
    const m = ids.length;
    if (!m) return { done: true, stop: null, passMax: -1, failMin: 0, estLimit: -1, nextIdx: null, confirm: false };
    if (!entries.length) {
      return { done: false, stop: null, passMax: -1, failMin: m, estLimit: -1, nextIdx: bottomUp ? 0 : m - 1, confirm: false };
    }
    const passed = new Set();
    const failed = new Set();
    const tent = new Set();
    for (let i = 0; i < m; i++) {
      const es = entries.filter(e => e.tid === ids[i]);
      if (!es.length) continue;
      if (es.some(e => e.ok)) passed.add(i);
      else {
        failed.add(i);
        if (es.length === 1 && !es[0].skip) tent.add(i);
      }
    }
    let failMin = m;
    for (let i = 0; i < m; i++) {
      if (failed.has(i)) { failMin = i; break; }
    }
    let passBelow = -1;
    for (let i = failMin - 1; i >= 0; i--) {
      if (passed.has(i)) { passBelow = i; break; }
    }
    const topPassed = passed.has(m - 1);
    const vIdx = verifyId ? ids.indexOf(verifyId) : -1;

    if (failMin === m) {
      if (topPassed) {
        if (vIdx >= 0 && vIdx < m - 1 && !passed.has(vIdx) && !failed.has(vIdx)) {
          let passBelowV = -1;
          for (let i = vIdx - 1; i >= 0; i--) {
            if (passed.has(i)) { passBelowV = i; break; }
          }
          const se = safeEstFor(verifyId, passBelowV);
          if (canSpendExtra) {
            return { done: false, stop: null, passMax: m - 1, failMin: m, estLimit: se, nextIdx: vIdx, confirm: false };
          }
          return { done: true, stop: null, passMax: m - 1, failMin: m, estLimit: se, nextIdx: null, confirm: false };
        }
        return { done: true, stop: null, passMax: m - 1, failMin: m, estLimit: m - 1, nextIdx: null, confirm: false };
      }
      if (!canSpendExtra) {
        return { done: true, stop: null, passMax: passBelow, failMin: m, estLimit: passBelow, nextIdx: null, confirm: false };
      }
      const nextIdx = bottomUp
        ? Math.min(m - 1, passBelow + 1)
        : Math.ceil((passBelow + failMin) / 2);
      return { done: false, stop: null, passMax: passBelow, failMin: m, estLimit: passBelow, nextIdx, confirm: false };
    }

    if (topPassed && vIdx >= 0 && vIdx === failMin && verifyId !== 'signsub') {
      const se = safeEstFor(verifyId, passBelow);
      if (tent.has(failMin) && canSpendExtra && !bottomUp) {
        return { done: false, stop: null, passMax: passBelow, failMin, estLimit: se, nextIdx: failMin, confirm: true };
      }
      return { done: true, stop: ids[failMin], passMax: passBelow, failMin, estLimit: se, nextIdx: null, confirm: false };
    }

    if (failMin === passBelow + 1) {
      if (tent.has(failMin) && canSpendExtra && !bottomUp) {
        return { done: false, stop: null, passMax: passBelow, failMin, estLimit: passBelow, nextIdx: failMin, confirm: true };
      }
      return { done: true, stop: ids[failMin], passMax: passBelow, failMin, estLimit: passBelow, nextIdx: null, confirm: false };
    }

    if (!canSpendExtra) {
      return { done: true, stop: ids[failMin], passMax: passBelow, failMin, estLimit: passBelow, nextIdx: null, confirm: false };
    }
    const nextIdx = Math.ceil((passBelow + failMin) / 2);
    return { done: false, stop: null, passMax: passBelow, failMin, estLimit: passBelow, nextIdx, confirm: false };
  }

  function entriesOfPath(pathLog, P) {
    return pathLog.filter(e => (e.path ? e.path === P.k : P.ids.includes(e.tid)));
  }

  function phase1Failed(pathLog, tid) {
    const es = (pathLog || []).filter(e => e.tid === tid);
    return es.length > 0 && !es.some(e => e.ok);
  }

  /** 다음에 낼 문제 또는 null */
  function next(log, paths = diagPaths()) {
    log = log || [];
    const pathLog = log.filter(e => e.phase !== 'fact');
    const factLog = log.filter(e => e.phase === 'fact');

    const numP = paths[0];
    const rem = PATH_MAX - pathLog.length;
    const untested = paths.filter(p => entriesOfPath(pathLog, p).length === 0).length;
    const numSt = numP
      ? analyzePath(numP.ids, entriesOfPath(pathLog, numP), false, rem > untested, CORE_VERIFY[numP.k])
      : { done: false, stop: null };
    const numLow = numSt.done && !!numSt.stop && NUM_LOW.has(numSt.stop);

    /* [T266] 앞 갈래가 맨 아래 칸에서 멈췄으면(수 감각이 아니어도) 뒤 갈래도 아래부터 물어요 */
    let lowSeen = numLow;
    let wrongRun = 0;
    for (let i = log.length - 1; i >= 0; i--) { if (log[i].ok) break; wrongRun++; }
    const runLow = wrongRun >= 3;  // [T266] 세 문제 연달아 막히면 남은 갈래(수 감각 뒤)는 아래부터
    let nextPathQ = null;
    if (pathLog.length < PATH_MAX && paths.length) {
      for (let i = 0; i < paths.length; i++) {
        const P = paths[i];
        const ent = entriesOfPath(pathLog, P);
        const canSpend = ent.length === 0 ? true : (rem > untested);
        const st = analyzePath(P.ids, ent, i > 0 && (lowSeen || runLow), canSpend, CORE_VERIFY[P.k]);
        if (st.done && st.stop && st.stop === P.ids[0]) lowSeen = true;
        if (!st.done && st.nextIdx != null) {
          const tid = P.ids[st.nextIdx];
          nextPathQ = { phase: 'path', path: P.k, tid, lv: ASK_LV[tid] || 1, confirm: !!st.confirm };
          break;
        }
      }
    }

    if (nextPathQ && numSt.done && (lowSeen || runLow) && !phase1Failed(pathLog, 'add')) {
      const addEs = factLog.filter(e => e.tid === 'add');
      const addWrong = addEs.filter(e => !e.ok).length;
      let wrongStreak = 0;
      for (let i = log.length - 1; i >= 0; i--) { if (log[i].ok) break; wrongStreak++; }
      if (wrongStreak >= 2 && log.length && log[log.length - 1].phase !== 'fact' && addEs.length < 3 && addWrong === 0) {
        return { phase: 'fact', idx: addEs.length, total: 3, tid: 'add', lv: 1, k: addEs.length, interleaved: true };
      }
    }
    if (nextPathQ) return nextPathQ;

    /* [T266] 같은 축에서 두 문제 틀리면 이미 '흔들림'이라 남은 문제는 내지 않아요 */
    const axisBad = fid => factLog.filter(e => e.tid === fid && (!e.ok || e.skip)).length >= 2;
    const needAdd = !phase1Failed(pathLog, 'add') && !axisBad('add');
    const needFacts = !phase1Failed(pathLog, 'facts') && !axisBad('facts');
    const addDone = factLog.filter(e => e.tid === 'add').length;
    const factsDone = factLog.filter(e => e.tid === 'facts').length;
    const remSlots = [];
    for (let i = 0; i < 3; i++) {
      if (needAdd && i >= addDone) remSlots.push({ tid: 'add', lv: 1, k: i });
      if (needFacts && i >= factsDone) remSlots.push({ tid: 'facts', lv: 3, k: i });
    }
    const p2Done = factLog.filter(e => !e.interleaved).length;
    if (remSlots.length) {
      const s = remSlots[0];
      return { phase: 'fact', idx: p2Done, total: p2Done + remSlots.length, tid: s.tid, lv: s.lv, k: s.k };
    }
    if (log.length < MAX_Q) {
      for (const fid of ['add', 'facts']) {
        if ((fid === 'add' && !needAdd) || (fid === 'facts' && !needFacts)) continue;
        const es = factLog.filter(e => e.tid === fid);
        if (es.length === 3 && es.filter(e => !e.ok).length === 1 && !es.some(e => e.skip)) {
          return { phase: 'fact', idx: p2Done, total: p2Done + 1, tid: fid, lv: fid === 'add' ? 1 : 3, k: 3, confirm: true };
        }
      }
    }
    return null;
  }

  /** 기본 사실(add · facts) 빠르기 + 정확도 평가 */
  function factEval(factLog) {
    /** @type {Record<string, { state: 'ok'|'slow'|'bad', ok: number, n: number, fast: number, avg: number|null }>} */
    const out = {};
    for (const fid of ['add', 'facts']) {
      const es = (factLog || []).filter(e => e.tid === fid);
      if (!es.length) continue;
      const wrong = es.filter(e => !e.ok).length;
      const okN = es.filter(e => e.ok).length;
      const timedOk = es.filter(e => e.ok && e.t != null);
      const fastN = timedOk.filter(e => e.t <= FACT_LIMIT).length;
      const slowN = timedOk.filter(e => e.t > FACT_LIMIT).length;
      const avg = timedOk.length ? Math.round(timedOk.reduce((a, b) => a + b.t, 0) / timedOk.length) : null;
      let state = /** @type {'ok'|'slow'|'bad'} */ ('ok');
      if (es.some(e => e.skip) || wrong >= 2) state = 'bad';
      else if (timedOk.length && slowN * 2 >= timedOk.length) state = 'slow';
      out[fid] = { state, ok: okN, n: es.length, fast: fastN, avg };
    }
    return out;
  }

  /** 기록 한 덩어리 만들기(화면 없음) */
  function result(log, k, d, paths = diagPaths()) {
    log = log || [];
    const pathLog = log.filter(e => e.phase !== 'fact');
    const factLog = log.filter(e => e.phase === 'fact');

    const numP = paths[0];
    const numSt = numP ? analyzePath(numP.ids, entriesOfPath(pathLog, numP), false, false, CORE_VERIFY[numP.k]) : { done: false, stop: null };
    const numLow = !!numSt.stop && NUM_LOW.has(numSt.stop);

    /** @type {Record<string, boolean>} */
    const res = {};
    /** @type {Record<string, 'ok'|'est'|'slow'|'bad'>} */
    const flu = {};
    /** @type {Record<string, string|null>} */
    const stops = {};
    /** @type {Record<string, Record<number, boolean>>} */
    const lvRes = {};
    /** @type {Record<string, number[]>} */
    const t = {};
    /** @type {{ tid: string, m: string }[]} */
    const errs = [];
    const seenErr = new Set();

    log.forEach(e => {
      (lvRes[e.tid] = lvRes[e.tid] || {})[e.lv] = !!e.ok;
      if (e.ok && e.t != null) (t[e.tid] = t[e.tid] || []).push(e.t);
      if (e.err) {
        const key = e.tid + '|' + e.err;
        if (!seenErr.has(key)) { seenErr.add(key); errs.push({ tid: e.tid, m: e.err }); }
      }
    });

    paths.forEach((P, pi) => {
      const ent = entriesOfPath(pathLog, P);
      if (!ent.length) { stops[P.k] = null; return; }
      const st = analyzePath(P.ids, ent, pi > 0 && numLow, false, CORE_VERIFY[P.k]);
      stops[P.k] = st.stop;
      P.ids.forEach((id, idx) => {
        const es = ent.filter(e => e.tid === id);
        if (es.length) {
          const ok = es.some(e => e.ok);
          res[id] = ok;
          flu[id] = ok ? 'ok' : 'bad';
        } else if (idx <= st.estLimit) {
          res[id] = true;
          flu[id] = 'est';
        }
      });
      if (P.k === 'fig' && flu.pi === 'ok' && flu.pow == null) {
        res.pow = true;
        flu.pow = 'est';
      }
      if (st.stop) { res[st.stop] = false; flu[st.stop] = 'bad'; }
    });

    const facts = factEval(factLog);
    const slow = [];
    for (const fid of ['add', 'facts']) {
      const f = facts[fid];
      if (!f) continue;
      if (f.state === 'bad') {
        res[fid] = false;
        flu[fid] = 'bad';
        if (numP && numP.k === 'num') {
          const curIdx = stops.num ? numP.ids.indexOf(stops.num) : numP.ids.length;
          const fIdx = numP.ids.indexOf(fid);
          if (fIdx >= 0 && fIdx < curIdx) stops.num = fid;
        }
      } else if (f.state === 'slow') {
        if (flu[fid] !== 'bad') {
          res[fid] = true;
          flu[fid] = 'slow';
          slow.push(fid);
        }
      } else {
        if (flu[fid] == null || flu[fid] === 'est') {
          res[fid] = true;
          flu[fid] = 'ok';
        }
      }
    }

    const plan = [];
    const pushPlan = id => { if (id && !plan.includes(id)) plan.push(id); };
    if (stops.num) pushPlan(stops.num);
    for (const fid of ['add', 'facts']) {
      if (facts[fid] && facts[fid].state !== 'ok') pushPlan(fid);
    }
    paths.slice(1).forEach(P => { if (stops[P.k]) pushPlan(stops[P.k]); });

    return { v: 3, d, res, lvRes, plan, flu, slow, stops, facts, t, errs, k, n: log.length };
  }

  /** 주제 기록에 반영: 잠금은 정답만으로, 시간은 기본 사실 복습 간격(slow 내일 · ok/est 이틀 뒤)만 */
  function apply(R, stateOf, lvN, dayAfter) {
    const flu = OBJ(R && R.flu);
    const res = OBJ(R && R.res);
    const lvRes = OBJ(R && R.lvRes);
    const keys = new Set([...Object.keys(res), ...Object.keys(flu)]);
    keys.forEach(id => {
      const f = flu[id];
      const ok = f ? f !== 'bad' : res[id] === true;
      const s = stateOf(id);
      const lr = OBJ(lvRes[id]);
      if (!ok) {
        if (lr[1] && !lr[2] && !lr[3]) s.unlock = Math.max(NUM(s.unlock), 2);
        else if (lr[1] && lr[2] && lr[3] === false) s.unlock = lvN(id);
        return;
      }
      s.unlock = lvN(id);
      if (f === 'slow') {
        const tm = dayAfter(1);
        s.box = Math.max(NUM(s.box), 1);
        if (!s.due || s.due > tm) s.due = tm;
        return;
      }
      if (!s.due) {
        s.box = Math.max(NUM(s.box), 1);
        s.due = dayAfter(2);
      }
    });
  }

  /* ── 다음 날 학습 연결: '빠르게 다지기'(add·facts slow) → 집중할 칸 · 오늘의 계산 ── */
  const dbRef = () => /** @type {any} */ (typeof DB === 'object' && DB ? DB : {});
  const dayNow = () => (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10));

  /** @param {string} id @param {any} [D] */
  function isSlowNeed(id, D = dbRef()) {
    if (id !== 'add' && id !== 'facts') return false;
    const dg = OBJ(D && D._calcDiag);
    const slow = Array.isArray(dg.slow) ? dg.slow : [];
    if (!slow.includes(id)) return false;
    const cs = OBJ(OBJ(D._calc)[id]);
    const lvN = typeof calcLvN === 'function' ? calcLvN(id) : 3;
    if (NUM(cs.stars) >= lvN && typeof cs.last === 'string' && (!dg.d || cs.last >= dg.d)) return false;
    const qb = cs.fastBest && cs.fastBest['0'] != null ? NUM(cs.fastBest['0']) : null;
    if (qb != null && qb >= 7) return false;
    if (id === 'facts') {
      const known = Object.values(OBJ(D._facts)).filter(v => NUM(OBJ(v).lv) >= 3).length;
      if (known >= 30) return false;
    }
    if (id === 'add' && typeof HG_ADDF === 'object' && HG_ADDF && HG_ADDF.known && HG_ADDF.known(D) >= 16) return false;
    return true;
  }

  /** @param {string} id @param {any} [D] @param {string} [t] */
  function isSlowDue(id, D = dbRef(), t = dayNow()) {
    if (!isSlowNeed(id, D)) return false;
    const s = OBJ(OBJ(D._calc)[id]);
    return typeof s.due === 'string' && s.due !== '' && s.due <= t;
  }

  /** @param {any} [D] */
  function slowBaseIds(D = dbRef()) {
    return ['add', 'facts'].filter(id => isSlowNeed(id, D));
  }

  /** @param {any[]} out @param {() => number} r @param {number} count @param {number} [nf] @param {any[]} [due] @param {any} [focus] @param {any} [D] */
  function mixSlow(out, r, count, nf = 0, due = [], focus = null, D = dbRef()) {
    if (!Array.isArray(out) || typeof CALC === 'undefined') return out;
    const targets = ['add', 'facts'].filter(id => isSlowDue(id, D) && (!focus || focus.id !== id) && !due.some(t => t && t.id === id));
    if (!targets.length) return out;
    let slotIdx = Math.max(0, nf + due.length);
    targets.forEach(id => {
      const T = CALC.find(c => c.id === id);
      if (!T || (typeof calcVisible === 'function' && !calcVisible(T))) return;
      let q = null;
      if (id === 'add') {
        if (typeof HG_ADDF === 'object' && HG_ADDF && HG_ADDF.pickSet && HG_ADDF.item) {
          const p = HG_ADDF.pickSet(r, 1, D)[0] || [5, 8];
          q = HG_ADDF.item(p, r);
        } else if (typeof calcQ === 'function') {
          q = calcQ(T, 2, r);
        }
      } else {
        if (typeof FACTS !== 'undefined' && typeof pickFact === 'function' && typeof factItem === 'function') {
          q = Object.assign({ type: 'num' }, factItem(pickFact(r, FACTS, false), r), { lv: 3 });
        } else if (typeof calcQ === 'function') {
          q = calcQ(T, 3, r);
        }
      }
      if (!q) return;
      if (out.length < count) {
        out.push(q);
        due.push(T);
        slotIdx++;
      } else if (slotIdx < out.length) {
        out[slotIdx] = q;
        due.push(T);
        slotIdx++;
      }
    });
    return out;
  }

  /** 추정('est') 칸을 이후 연습/오늘의 계산/미리 도전에서 2번 틀리면 다시 '여기부터(bad)'로 되돌려요
   * @param {string} id @param {any} [D] */
  function onEstMiss(id, D = dbRef()) {
    if (!id || !D || typeof D !== 'object') return false;
    const dg = OBJ(D._calcDiag);
    if (!dg.d || OBJ(dg.flu)[id] !== 'est' || OBJ(dg.res)[id] !== true) return false;
    if (NUM(OBJ(OBJ(D._calc)[id]).stars) >= 1) return false;
    dg.estMiss = OBJ(dg.estMiss);
    dg.estMiss[id] = NUM(dg.estMiss[id]) + 1;
    if (dg.estMiss[id] < 2) return false;
    dg.res = OBJ(dg.res);
    dg.flu = OBJ(dg.flu);
    dg.res[id] = false;
    dg.flu[id] = 'bad';
    if (!Array.isArray(dg.plan)) dg.plan = [];
    if (!dg.plan.includes(id)) dg.plan.push(id);
    return true;
  }

  /** 시작점 찾기를 한 지 4주(28일)가 지났는지
   * @param {any} [D] @param {string} [t] */
  function retestDue(D = dbRef(), t = dayNow()) {
    const dg = OBJ(D && D._calcDiag);
    if (!dg.d || typeof dg.d !== 'string') return false;
    const ms = Date.parse(t) - Date.parse(dg.d);
    return isFinite(ms) && ms >= 28 * 864e5;
  }

  /** @param {any} resMap @param {any} [D] */
  function onDrillDone(resMap, D = dbRef()) {
    if (!resMap || typeof resMap !== 'object') return;
    Object.keys(resMap).forEach(tid => {
      if (resMap[tid] === 'bad') onEstMiss(tid, D);
    });
    if (!isSlowDue('facts', D)) return;
    const r = resMap.facts;
    if (r !== 'ok' && r !== 'bad') return;
    const s = (D === dbRef() && typeof calcState === 'function')
      ? calcState('facts')
      : ((D._calc = OBJ(D._calc)), (D._calc.facts = OBJ(D._calc.facts)));
    const days = typeof BOX_DAYS !== 'undefined' ? BOX_DAYS : [0, 1, 2, 4, 7, 14];
    const addD = typeof addDays === 'function' ? addDays : (d => d);
    if (r === 'ok') {
      s.box = Math.min(5, Math.max(1, NUM(s.box)) + 1);
      s.due = addD(dayNow(), days[s.box]);
    } else {
      s.box = Math.max(1, NUM(s.box) - 1);
      s.due = addD(dayNow(), 1);
    }
  }

  /* ── 교사 화면 모으기 · 표 · 학생 서랍 ── */
  function inferStopsV2(dg, paths) {
    const dr = OBJ(dg.res);
    const pl = Array.isArray(dg.plan) ? dg.plan : [];
    /** @type {Record<string, string|null>} */
    const stops = {};
    paths.forEach(P => {
      const hit = P.ids.find(id => dr[id] === false || pl.includes(id)) || null;
      stops[P.k] = hit;
    });
    return stops;
  }

  function collect(students, paths = diagPaths()) {
    const rows = (students || []).map(s => {
      const D = OBJ(s && s.data);
      const dg = OBJ(D._calcDiag);
      if (!dg.d) return { s, tested: false, stops: {}, slow: [], facts: null };
      const stops = (dg.v >= 3 && dg.stops && typeof dg.stops === 'object') ? dg.stops : inferStopsV2(dg, paths);
      const slow = Array.isArray(dg.slow) ? dg.slow.slice() : [];
      const facts = (dg.v >= 3 && dg.facts && typeof dg.facts === 'object') ? dg.facts : null;
      return { s, tested: true, stops, slow, facts };
    });

    const testedRows = rows.filter(r => r.tested);
    /** @type {Record<string, { okCount: number, stopCounts: Record<string, number>, topStop: { id: string, nm: string, count: number } | null }>} */
    const byPath = {};
    paths.forEach(P => {
      let okCount = 0;
      /** @type {Record<string, number>} */
      const stopCounts = {};
      testedRows.forEach(r => {
        const st = r.stops[P.k];
        if (!st) okCount++;
        else stopCounts[st] = (stopCounts[st] || 0) + 1;
      });
      const top = Object.entries(stopCounts).sort((a, b) => b[1] - a[1])[0];
      byPath[P.k] = {
        okCount,
        stopCounts,
        topStop: top ? { id: top[0], nm: shortNm(top[0]), count: top[1] } : null,
      };
    });

    return {
      total: rows.length,
      tested: testedRows.length,
      paths,
      rows,
      byPath,
      slowStudents: testedRows.filter(r => r.slow.length > 0),
    };
  }

  function teacher(box, students, nameFn, onOpenStu) {
    if (!box) return;
    const nmOf = typeof nameFn === 'function' ? nameFn : (s => s.sid);
    const list = students || [];
    if (!list.length) { box.innerHTML = ''; return; }
    const C = collect(list);
    if (!C.tested) {
      box.innerHTML = `<div class="t-diag-wrap"><h3>시작점 찾기 · 갈래별 멈춘 칸</h3><p class="muted" style="margin:4px 0 0">아직 시작점 찾기를 마친 학생이 없어요.</p></div>`;
      return;
    }
    const sumChips = C.paths.map(P => {
      const bp = C.byPath[P.k];
      return `<span class="t-schip">${P.ic} <b>${esc(P.nm)}</b> ${bp.topStop ? `${esc(bp.topStop.nm)} (${bp.topStop.count}명)` : '✓ 모두 탄탄'}</span>`;
    }).join('');

    box.innerHTML = `<div class="t-diag-wrap">
      <h3>시작점 찾기 · 갈래별 멈춘 칸 <small class="muted" style="font-weight:400">진단 완료 ${C.tested}/${C.total}명${C.slowStudents.length ? ` · ⚡ 빠르게 다지기 ${C.slowStudents.length}명` : ''}</small></h3>
      <div class="tdg-sum">${sumChips}</div>
      <div class="tablewrap"><table class="t t-diag">
        <thead><tr><th class="l">학생</th>${C.paths.map(P => `<th>${P.ic}<br><small>${esc(P.nm)}</small></th>`).join('')}<th>⚡ 빠르게 다지기</th></tr></thead>
        <tbody>${C.rows.map(r => `<tr>
          <td class="l"><button type="button" class="t-num" data-sid="${esc(r.s.sid)}">${esc(nmOf(r.s))}</button></td>
          ${C.paths.map(P => {
            if (!r.tested) return '<td class="muted">–</td>';
            const st = r.stops[P.k];
            return st ? `<td><span class="tdg-stop">${esc(shortNm(st))}</span></td>` : `<td><span class="tdg-ok">✓ 탄탄</span></td>`;
          }).join('')}
          <td>${r.tested ? (r.slow.length ? r.slow.map(id => `<span class="t-wchip tdg-slow">${esc(shortNm(id))}</span>`).join(' ') : '<span class="muted">–</span>') : '<span class="muted">–</span>'}</td>
        </tr>`).join('')}</tbody>
      </table></div>
    </div>`;

    if (typeof onOpenStu === 'function') {
      box.querySelectorAll('.t-num[data-sid]').forEach(b => {
        /** @type {any} */ (b).onclick = () => onOpenStu(/** @type {HTMLElement} */ (b).dataset.sid);
      });
    }
  }

  function stuHTML(data) {
    const dg = OBJ(OBJ(data)._calcDiag);
    if (!dg.d) return '';
    const paths = diagPaths();
    const parts = [];
    if (Array.isArray(dg.slow) && dg.slow.length) {
      parts.push(`<div class="tdg-stu-row"><b>⚡ 빠르게 다지기</b> ${dg.slow.map(id => {
        const f = dg.facts && dg.facts[id];
        const avg = f && f.avg != null ? ` · ${(f.avg / 1000).toFixed(1)}초` : '';
        return `<span class="t-wchip tdg-slow">${esc(nm(id))}${avg}</span>`;
      }).join(' ')}</div>`);
    }
    if (dg.v >= 3 && dg.stops && typeof dg.stops === 'object') {
      parts.push(`<div class="tdg-stu-row"><b>갈래별 멈춘 칸</b> ${paths.map(P => {
        const st = dg.stops[P.k];
        return `<span class="t-schip">${P.ic} ${esc(P.nm)}: ${st ? `<b>${esc(shortNm(st))}</b>` : '탄탄'}</span>`;
      }).join(' ')}</div>`);
    }
    if (dg.v >= 3 && dg.facts && typeof dg.facts === 'object') {
      const fl = ['add', 'facts'].map(fid => {
        const f = dg.facts[fid];
        if (!f) return '';
        const avg = f.avg != null ? ` · 평균 ${(f.avg / 1000).toFixed(1)}초` : '';
        return `${esc(shortNm(fid))} ${f.ok}/${f.n} (3초 안 ${f.fast}개${avg})`;
      }).filter(Boolean);
      if (fl.length) parts.push(`<div class="tdg-stu-row"><b>기본 사실 빠르기</b> <span class="muted">${fl.join(' · ')}</span></div>`);
    }
    if (dg.v >= 3 && dg.t && typeof dg.t === 'object') {
      const ref = Object.entries(dg.t)
        .filter(([id, arr]) => id !== 'add' && id !== 'facts' && Array.isArray(arr) && arr.length)
        .map(([id, arr]) => `${esc(shortNm(id))} ${(arr.reduce((a, b) => a + b, 0) / arr.length / 1000).toFixed(1)}초`);
      if (ref.length) {
        parts.push(`<details class="tdg-ref"><summary>절차 칸 참고 시간 (학생 추천엔 쓰지 않음)</summary><p class="muted" style="margin:4px 0 0">${ref.join(' · ')}</p></details>`);
      }
    }
    return parts.join('');
  }

  /* ── 학생 화면 ── */
  const qEl = (s, root = app) => /** @type {any} */ ($(s, root));
  function head(t, p) { return `<div class="unit-head"><div><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div></div>`; }
  function view() {
    stopSpeak();
    crumbs.innerHTML = `<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>시작점 찾기</span>`;
    app.innerHTML = head('시작점 찾기', '시험이 아니에요. 최대 20문제로 <b>어디서부터</b> 하면 좋을지 찾아요.') +
      `<div class="card panel"><ul class="calm">
        <li>모르면 <b>모르겠어요</b>를 눌러도 괜찮아요. 찍지 않는 게 더 도움이 돼요.</li>
        <li>맞았는지는 끝나고 한꺼번에 알려 줘요.</li>
        <li>시간 제한은 없어요. 천천히 해요.</li>
      </ul><p style="margin:16px 0 0"><button type="button" class="btn primary dgGo">시작하기</button></p></div>`;
    qEl('.dgGo').onclick = run;
  }

  function frame(sub) {
    app.innerHTML = head('시작점 찾기', sub) +
      `<div class="card panel"><div class="drill"><div class="dbar"></div><div class="dmeta"><span class="dNo"></span></div><div class="dq"></div><div class="dflash" aria-live="polite"></div><div class="dIn"></div></div></div>`;
  }

  let away = false;
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', () => { if (document.hidden) away = true; });
  }

  function run() {
    const r = mulberry(newSeed());
    const paths = diagPaths();
    const warm = [];
    const log = [];
    const usedQs = new Set();
    const factsQ = factPool(r);
    const makeFactExtra = tid => {
      for (let t = 0; t < 5; t++) {
        const cand = factPool(r).find(x => x.tid === tid && !usedQs.has(plainOf(x.q)));
        if (cand) return cand;
      }
      return makeItem(tid, tid === 'add' ? 1 : 3, r, usedQs);
    };
    let k = K_DEF;

    const W2 = [String(ri(r, 21, 98)), String(ri(r, 102, 987))];
    frame('먼저 손풀기예요. 보이는 수를 그대로 눌러요.');
    const warmUp = i => {
      if (i >= W2.length) {
        k = keyMs(warm);
        frame('천천히, 아는 만큼만 풀어요.');
        ask();
        return;
      }
      qEl('.dbar').innerHTML = '';
      qEl('.dNo').textContent = `손풀기 ${i + 1} / ${W2.length}`;
      qEl('.dq').innerHTML = `<b style="font-size:var(--fs-24)">${W2[i]}</b>`;
      const io = qEl('.dIn');
      io.innerHTML = '';
      away = false;
      const t0 = performance.now();
      io.appendChild(answerUI({ type: 'num' }, v => {
        if (String(v) !== W2[i]) return false;
        if (!away) warm.push({ ms: performance.now() - t0, presses: W2[i].length + 1 });
        setTimeout(() => warmUp(i + 1), 0);
        return true;
      }));
    };
    warmUp(0);

    function ask() {
      const nx = next(log, paths);
      const seenPaths = new Set(log.filter(e => e.phase !== 'fact').map(e => e.path));
      const factDone = log.some(e => e.phase === 'fact');
      const barSegs = [...paths.map(P => P.k), 'fact'];
      qEl('.dbar').innerHTML = barSegs.map(seg => {
        const cur = nx && ((nx.phase === 'fact' && seg === 'fact') || (nx.phase === 'path' && nx.path === seg));
        const seen = seg === 'fact' ? factDone : seenPaths.has(seg);
        return `<i class="${cur ? 'cur' : seen ? 'seen' : ''}"></i>`;
      }).join('');
      if (!nx) { done(); return; }

      const q = nx.phase === 'fact'
        ? (nx.k < 3 ? factsQ.filter(x => x.tid === nx.tid)[nx.k] : makeFactExtra(nx.tid)) || makeItem(nx.tid, nx.lv, r, usedQs)
        : makeItem(nx.tid, nx.lv, r, usedQs);
      if (!q) { done(); return; }
      usedQs.add(plainOf(q.q));
      W.__cq = q;

      const P = nx.phase === 'path' ? paths.find(p => p.k === nx.path) : null;
      qEl('.dNo').textContent = nx.phase === 'fact'
        ? (nx.interleaved ? `🔢 기본 계산 · ${log.length + 1}번째` : `🔢 기본 계산 마무리 ${nx.idx + 1} / ${nx.total || FACT_N}`)
        : `${P ? `${P.ic} ${P.nm}` : ''} · ${log.length + 1}번째`;
      qEl('.dflash').textContent = '';
      qEl('.dq').innerHTML = q.q;

      const io = qEl('.dIn');
      io.innerHTML = '';
      away = false;
      const t0 = performance.now();
      let busy = false;

      const rec = (ok, ms, skip, rawAns) => {
        let errMsg = '';
        if (!ok && !skip && typeof diagnose === 'function') {
          errMsg = diagnose(q, rawAns) || '';
          if (!errMsg && q.type === 'sn' && typeof snVal === 'function') {
            const nv = snVal(rawAns);
            if (isFinite(nv) && Math.abs(nv + NUM(q.ans)) < 1e-9) errMsg = '부호가 반대예요.';
          }
          if (errMsg && typeof recordCalcErr === 'function') recordCalcErr(q.tid, errMsg);
        }
        const qForThink = Object.assign({}, q, { phase: nx.phase });
        /** @type {any} */
        const e = {
          phase: nx.phase,
          path: nx.path,
          tid: q.tid,
          lv: q.lv || 1,
          ok: !!ok,
          t: ok ? think(ms, qForThink, k, away) : null,
        };
        if (skip) e.skip = 1;
        if (nx.confirm) e.confirm = 1;
        if (nx.interleaved) e.interleaved = 1;
        if (errMsg) e.err = errMsg;
        if (q.fact) {
          e.fact = q.fact;
          if (typeof factRecord === 'function') factRecord(q.fact, !!ok, (skip || away) ? null : ms);
        }
        log.push(e);
        const f = qEl('.dflash');
        f.textContent = next(log, paths) ? '좋아요, 다음 문제예요.' : '';
        f.className = 'dflash';
        setTimeout(ask, (typeof reduced !== 'undefined' && reduced) ? 0 : 450);
      };

      io.appendChild(answerUI({ type: q.type, suffix: q.suffix, choices: q.choices, mathChoices: q.mathChoices }, v => {
        if (busy) return true;
        const c = check({ type: q.type, ans: q.ans }, v);
        if (c === 'nopi') { qEl('.dflash').textContent = 'π를 붙여서 답해요.'; return false; }
        if (c === 'nosign') { qEl('.dflash').textContent = '+ 또는 − 부호를 붙여 답해요.'; return false; }
        busy = true;
        rec(c === true, performance.now() - t0, false, v);
        return true;
      }));

      const sk = el('<p class="dhelp"><button type="button" class="t-mini">모르겠어요</button></p>');
      /** @type {any} */ (sk.firstChild).onclick = () => {
        if (busy) return;
        busy = true;
        rec(false, null, true, null);
      };
      io.appendChild(sk);
    }

    function done() {
      const R = result(log, k, today(), paths);
      DB._calcDiag = R;
      apply(R, calcState, calcLvN, n => addDays(today(), n));
      save();
      dayBump('diag');
      award(5, 'calcdiag');

      const barsHTML = paths.map(P => {
        const stopId = R.stops[P.k];
        const segs = P.ids.map(id => {
          const f = R.flu[id];
          const cls = id === stopId ? 'stop' : f === 'ok' ? 'ok' : f === 'est' ? 'est' : f === 'slow' ? 'slow' : f === 'bad' ? 'bad' : 'up';
          const lbl = cls === 'stop' ? '여기부터' : cls === 'ok' ? '탄탄' : cls === 'est' ? '탄탄(추정)' : cls === 'slow' ? '빠르게 다지기' : cls === 'bad' ? '흔들림' : '다음 단계';
          return `<i class="dg-bseg ${cls}" title="${esc(nm(id))}: ${lbl}"></i>`;
        }).join('');
        const stat = stopId
          ? `<span class="dg-bstat stop">→ ${esc(shortNm(stopId))}부터</span>`
          : `<span class="dg-bstat ok">탄탄</span>`;
        return `<div class="dg-brow" role="group" aria-label="${esc(P.nm)} 갈래: ${stopId ? esc(nm(stopId)) + '부터' : '탄탄'}">
          <div class="dg-bhead"><span>${P.ic} <b>${esc(P.nm)}</b></span>${stat}</div>
          <div class="dg-btrack">${segs}</div>
        </div>`;
      }).join('');

      const topPlan = R.plan.slice(0, 2);
      const planRows = topPlan.map(id => {
        const isSlowFact = (id === 'add' || id === 'facts') && R.flu[id] === 'slow';
        const why = isSlowFact
          ? '정확해요! 망설이지 않고 바로 떠오르게 다져 봐요.'
          : (WHY[id] || (typeof CALC !== 'undefined' && (CALC.find(t => t.id === id) || {}).use) || '');
        return `<li><a href="#calc-${id}"><b>${esc(nm(id))}</b><span>${esc(why)}</span></a></li>`;
      }).join('');

      app.innerHTML = head('시작점을 찾았어요', '잘하는 것은 지키고, 흔들리는 것부터 다져요.') +
        `<div class="card panel"><h2 style="margin-top:0">${topPlan.length ? '여기부터 해요' : '기초가 튼튼해요!'}</h2>
          ${topPlan.length
            ? `<ol class="dg-plan">${planRows}</ol>${R.plan.length > 2 ? '<p class="muted" style="margin:0 0 12px">나머지 칸은 아래 갈래 막대에 표시해 뒀어요. 지금 칸부터 차근차근 해요.</p>' : ''}<p style="margin:0"><a class="btn primary" href="#calc-${topPlan[0]}">${esc(nm(topPlan[0]))} 시작하기</a></p>`
            : `<p>이번 시험 핵심 연산(원과 부채꼴, 입체도형)으로 바로 넘어가요.</p><p style="margin:0"><a class="btn primary" href="#calc-pi">π가 있는 계산 시작하기</a></p>`}
        </div>
        <div class="card panel"><h2 style="margin-top:0">갈래별 한눈에</h2>
          <div class="dg-bars">${barsHTML}</div>
          ${R.slow.length ? `<p class="dg-slow-note">⚡ <b>빠르게 다지기</b> ${R.slow.map(id => `<a class="chip" href="#calc-${id}">${esc(nm(id))}</a>`).join(' ')} <span class="muted">정확해요. 조금 더 빨라지면 긴 식이 쉬워져요.</span></p>` : ''}
        </div>
        <div class="next-row" style="justify-content:flex-start"><a class="btn ghost" href="#calc">기초 연산 목록</a></div>`;
    }
  }

  W.HG_DIAG = {
    SKIP, DEC_IDS, CORE_VERIFY, ASK_LV, FACT_N, MAX_Q, PATH_MAX, FACT_LIMIT,
    diagPaths, keyMs, presses, think, makeItem, factPool, analyzePath, next, factEval, result, apply,
    isSlowNeed, isSlowDue, slowBaseIds, mixSlow, onDrillDone, onEstMiss, retestDue,
    collect, teacher, stuHTML, view,
  };
})();

