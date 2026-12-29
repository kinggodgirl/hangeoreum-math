// [T205] 시작점 찾기 3판: 6갈래 적응형 진단 · 사실 빠르기 6문제 · 하위권 보호 · 교사 갈래별 표
export default function ({ sandbox, vm, read }) {
  const E = [], D = sandbox.HG_DIAG;
  if (!D) return ['HG_DIAG가 없어요 — js/05d-calc-diag.js'];
  const T = sandbox.__T || {};
  const CALC = T.CALC || [];

  // 1. CALC_PATHS 단일 원본에서 6갈래·24칸 구성 (도형 포함, gcd가 fracop 앞, 보조 4칸 제외)
  const paths = D.diagPaths();
  const ks = paths.map(p => p.k);
  if (ks.join(',') !== 'num,expr,frac,dec,fig,sign') E.push(`진단 갈래 순서가 달라요: ${ks.join(',')}`);
  const allIds = paths.flatMap(p => p.ids);
  if (allIds.length !== 24) E.push(`진단 대상은 24칸이어야 해요(${allIds.length})`);
  for (const sk of ['place', 'est', 'surf', 'unit']) {
    if (allIds.includes(sk)) E.push(`건너뛸 칸 ${sk}가 진단에 들어갔어요`);
  }
  const fracP = paths.find(p => p.k === 'frac');
  if (!fracP || fracP.ids.indexOf('gcd') < 0 || fracP.ids.indexOf('gcd') > fracP.ids.indexOf('fracop')) {
    E.push('분수 갈래에서 gcd가 fracop 앞에 있어야 해요');
  }
  const decP = paths.find(p => p.k === 'dec');
  if (!decP || decP.ids.join(',') !== 'dec,fdconv,ratio') {
    E.push(`소수와 비 갈래 순서는 dec,fdconv,ratio여야 해요(${decP && decP.ids.join(',')})`);
  }

  // 2. 24칸 × 20 seed 문제 생성 + 사실 빠르기 6문제 생성
  for (const id of allIds) {
    const Tp = CALC.find(t => t.id === id);
    if (!Tp) { E.push(`${id}: 기초 연산 주제가 없어요`); continue; }
    const lv = D.ASK_LV[id];
    if (!(lv >= 1 && lv <= Tp.lv.length)) { E.push(`${id}: ASK_LV(${lv}) 범위 오류`); continue; }
    for (let s = 1; s <= 20; s++) {
      const q = D.makeItem(id, lv, T.mulberry(s * 37 + lv));
      if (!q || !q.q || q.ans == null || /undefined|NaN/.test(String(q.q))) {
        E.push(`${id} ${lv}단계 seed ${s}: 문제 생성 오류`);
        break;
      }
    }
  }
  const fPool = D.factPool(T.mulberry(77));
  if (fPool.length !== 6 || fPool.filter(q => q.tid === 'add').length !== 3 || fPool.filter(q => q.tid === 'facts').length !== 3) {
    E.push(`사실 빠르기 풀은 add 3 + facts 3 = 6문제여야 해요(${fPool.length})`);
  }
  if (fPool.some(q => !q.fact)) E.push('사실 빠르기 문제마다 q.fact 꼬리표가 있어야 해요');

  // 3. 적응형 탐색 · 상한 20문제 · numLow 시 아래부터 시작
  const e = (nx, ok, t = 1000, skip = false, err = '') => Object.assign(
    { phase: nx.phase, path: nx.path, tid: nx.tid, lv: nx.lv, ok, t: ok ? t : null },
    skip ? { skip: 1 } : {},
    nx.confirm ? { confirm: 1 } : {},
    err ? { err } : {},
  );
  const sim = fn => {
    const log = [];
    let nx, guard = 0;
    while ((nx = D.next(log, paths)) && guard++ < 30) log.push(fn(nx, log));
    return log;
  };

  // 3-a. 전부 빠르고 정확히 맞히면 17문제(갈래 6 + 교차확인 5 + 사실 6), 아래 칸 est 추정
  const allOk = sim(nx => e(nx, true, 1200));
  if (allOk.length !== 17) E.push(`전부 맞히면 17문제여야 해요(${allOk.length})`);
  const R_ok = D.result(allOk, 600, '2026-12-14', paths);
  if (R_ok.v !== 3 || R_ok.plan.length !== 0 || R_ok.slow.length !== 0) E.push('전부 빠르고 정확하면 plan·slow 비어야 해요');
  if (Object.values(R_ok.stops).some(v => v !== null)) E.push('전부 맞히면 모든 갈래 stop이 null이어야 해요');
  if (R_ok.flu.div !== 'est' || R_ok.flu.divr !== 'ok' || R_ok.res.div !== true || R_ok.flu.pow !== 'est') E.push('위 칸·교차 확인을 맞히면 아래 미검사 칸은 est(탄탄 추정)여야 해요');

  // 3-a2. 위양성 방지 교차 확인
  const decFailLog = sim(nx => e(nx, !(nx.path === 'dec' && nx.tid === 'dec'), 1200));
  const R_decFail = D.result(decFailLog, 600, '2026-12-14', paths);
  if (R_decFail.stops.dec !== 'dec' || R_decFail.res.dec !== false) E.push('ratio를 맞혀도 dec에서 틀리면 dec가 멈춘 칸이어야 해요');

  const areaFailLog = sim(nx => e(nx, !(nx.path === 'fig' && nx.tid === 'area'), 1200));
  const R_areaFail = D.result(areaFailLog, 600, '2026-12-14', paths);
  if (R_areaFail.stops.fig !== 'area' || R_areaFail.res.area !== false || R_areaFail.res.pi !== true || R_areaFail.flu.pow !== 'est') {
    E.push('pi를 맞혀도 area(삼각형 ÷ 2)에서 틀리면 area가 멈춘 칸, pow는 est여야 해요');
  }

  const divrFailLog = sim(nx => e(nx, !(nx.path === 'num' && nx.tid === 'divr'), 1200));
  const R_divrFailP1 = D.result(divrFailLog.filter(x => x.phase !== 'fact'), 600, '2026-12-14', paths);
  const R_divrFail = D.result(divrFailLog, 600, '2026-12-14', paths);
  if (R_divrFailP1.flu.facts !== 'est' || R_divrFail.stops.num !== 'divr' || R_divrFail.res.divr !== false || R_divrFail.flu.div != null || R_divrFail.flu.facts !== 'ok') {
    E.push(`mul을 맞혀도 divr에서 틀리면 divr에서 멈추고 div는 미검사·1부 facts는 est여야 해요(${R_divrFail.stops.num}/${R_divrFail.flu.div}/${R_divrFailP1.flu.facts})`);
  }

  const fracOpFailLog = sim(nx => e(nx, !(nx.path === 'frac' && nx.tid === 'fracop'), 1200));
  const R_fracOpFail = D.result(fracOpFailLog, 600, '2026-12-14', paths);
  if (R_fracOpFail.stops.frac !== 'fracop' || R_fracOpFail.res.fracop !== false || R_fracOpFail.res.fracdiv !== true) {
    E.push(`fracdiv를 맞혀도 fracop(통분)에서 틀리면 fracop가 멈춘 칸이어야 해요(${R_fracOpFail.stops.frac})`);
  }

  const signSubOnlyFailLog = sim(nx => e(nx, !(nx.path === 'sign' && nx.tid === 'signsub'), 1200));
  const R_signSubFail = D.result(signSubOnlyFailLog, 600, '2026-12-14', paths);
  if (R_signSubFail.stops.sign !== 'signsub' || R_signSubFail.res.signed !== true || R_signSubFail.res.signsub !== false) {
    E.push(`signmul을 맞히고 signsub만 틀리면 signed 확인 후 signsub에서 멈춰야 해요(${R_signSubFail.stops.sign})`);
  }

  const signBothFailLog = sim(nx => e(nx, !(nx.path === 'sign' && ['signsub', 'signed'].includes(nx.tid)), 1200));
  const R_signBothFail = D.result(signBothFailLog, 600, '2026-12-14', paths);
  if (R_signBothFail.stops.sign !== 'signed' || R_signBothFail.res.signed !== false) {
    E.push(`signmul을 맞혀도 signsub·signed가 틀리면 signed에서 멈춰야 해요(${R_signBothFail.stops.sign})`);
  }

  // 3-b. 전부 '모르겠어요'면 20문제 이하, 6갈래 모두 검사, numLow로 expr 첫 문제가 맨 아래(order), 1부 실패 사실은 2부 생략
  const allSkip = sim(nx => e(nx, false, 0, true));
  if (allSkip.length > D.MAX_Q) E.push(`전부 모르겠어요도 ${D.MAX_Q}문제를 넘지 않아야 해요(${allSkip.length})`);
  const firstExpr = allSkip.find(x => x.path === 'expr');
  if (!firstExpr || firstExpr.tid !== 'order') E.push(`수 감각 하단이 무너지면 식 갈래는 맨 아래(order)부터 시작해야 해요(${firstExpr && firstExpr.tid})`);
  for (const P of paths) {
    if (!allSkip.some(x => x.path === P.k)) E.push(`모두 모르겠어요에서도 ${P.k} 갈래를 최소 1문제 묻고 넘어가야 해요`);
  }
  if (allSkip.some(x => x.phase === 'fact')) E.push('1부에서 add·facts 둘 다 이미 실패하면 2부 중복 출제를 생략해야 해요');

  // 3-b2. numLow 완만한 상승(order 맞히면 eq가 아니라 sub) + 1부 facts만 실패 시 2부 add 3문제만
  const gentleLog = sim(nx => {
    if (nx.phase === 'path' && nx.path === 'num') return e(nx, nx.tid === 'add', 1200);
    return e(nx, true, 1200);
  });
  const exprSeq = gentleLog.filter(x => x.path === 'expr').map(x => x.tid);
  if (exprSeq[0] !== 'order' || exprSeq[1] !== 'sub') E.push(`numLow 상승 시 expr은 order → sub 순으로 완만히 올라야 해요(${exprSeq.join(',')})`);
  const fracSeq = gentleLog.filter(x => x.path === 'frac').map(x => x.tid);
  if (fracSeq[0] !== 'fracbase' || fracSeq[1] !== 'mixed') E.push(`numLow 상승 시 frac은 fracbase → mixed 순으로 1칸씩 올라야 해요(${fracSeq.join(',')})`);
  const gentleFacts = gentleLog.filter(x => x.phase === 'fact');
  if (gentleFacts.length !== 3 || gentleFacts.some(x => x.tid !== 'add')) E.push('1부에서 facts만 실패하고 add는 통과했으면 2부는 add 3문제만 물어야 해요');

  // 3-c. 전부 오답이면 20문제 이하, 6갈래 모두 1문제 이상, 멈춘 칸 확인
  const allWrong = sim(nx => e(nx, false, 0, false));
  if (allWrong.length > D.MAX_Q) E.push(`전부 틀려도 ${D.MAX_Q}문제를 넘지 않아야 해요(${allWrong.length})`);
  for (const P of paths) {
    if (!allWrong.some(x => x.path === P.k)) E.push(`전부 틀려도 ${P.k} 갈래를 최소 1문제 물어야 해요`);
  }
  if (allWrong.filter(x => x.path === 'num' && x.tid === 'add').length !== 2) E.push('수 감각 멈춘 칸(add)은 한 번 더 확인해야 해요');

  // 3-d. 실수 복구: mul 1회 오답 → 아래 통과 → mul 확인 정답 → 탄탄
  const slipLog = sim((nx, log) => {
    if (nx.phase === 'path' && nx.path === 'num' && nx.tid === 'mul' && !log.some(x => x.tid === 'mul')) return e(nx, false);
    return e(nx, true, 1200);
  });
  const R_slip = D.result(slipLog, 600, '2026-12-14', paths);
  if (R_slip.stops.num !== null || R_slip.flu.mul !== 'ok') E.push('멈춘 칸 확인에서 다시 맞히면 탄탄으로 올라와야 해요');

  // 3-e. stops.num ↔ factEval 정합성: 1부 수 감각 통과 후 2부 facts 2회 오답 시 stops.num = 'facts'
  const factFailInP2 = sim(nx => e(nx, !(nx.phase === 'fact' && nx.tid === 'facts'), 1200));
  const R_ff2 = D.result(factFailInP2, 600, '2026-12-14', paths);
  if (R_ff2.stops.num !== 'facts' || R_ff2.plan[0] !== 'facts') {
    E.push(`2부에서 facts가 bad면 stops.num과 plan[0]이 facts여야 해요(${R_ff2.stops.num}/${R_ff2.plan[0]})`);
  }

  // 4. 시간 계산 · 기본 사실 3초 기준 · 하위권 보호(절차 칸 빠르기는 추천·slow 제외)
  const qAdd = { tid: 'add', lv: 1, ans: 13, type: 'num', phase: 'fact' };
  if (D.think(3000, qAdd, 600, false) !== 3000 - 3 * 600) E.push('생각 시간 = 걸린 시간 − (자릿수 + 확인) × 한 번 누르는 시간');
  if (D.think(3000, qAdd, 600, true) !== null || D.think(999999, qAdd, 600, false) !== null) E.push('화면 떠남·초장기 지연은 시간 모름(null)');
  if (D.keyMs([]) !== 700 || D.keyMs([{ ms: 100, presses: 3 }]) !== 250 || D.keyMs([{ ms: 99999, presses: 3 }]) !== 2500) E.push('손풀기 기본 700 · 250~2500 클램프');

  // 4-a. 절차 칸이 느리고(18초), 사실 칸도 정확하지만 느릴 때(6초 > 3초), num은 div에서 멈춤
  const slowLog = [
    { phase: 'path', path: 'num', tid: 'mul', lv: 2, ok: false, t: null },
    { phase: 'path', path: 'num', tid: 'facts', lv: 3, ok: true, t: 15000 },
    { phase: 'path', path: 'num', tid: 'divr', lv: 1, ok: false, t: null },
    { phase: 'path', path: 'num', tid: 'div', lv: 2, ok: false, t: null },
    { phase: 'path', path: 'num', tid: 'div', lv: 2, ok: false, t: null },
    { phase: 'path', path: 'expr', tid: 'eq', lv: 2, ok: true, t: 18000 },
    { phase: 'path', path: 'frac', tid: 'fracdiv', lv: 3, ok: true, t: 19000 },
    { phase: 'path', path: 'frac', tid: 'fracop', lv: 2, ok: true, t: 16000 },
    { phase: 'path', path: 'dec', tid: 'ratio', lv: 2, ok: true, t: 17000 },
    { phase: 'path', path: 'dec', tid: 'dec', lv: 2, ok: true, t: 16000 },
    { phase: 'path', path: 'fig', tid: 'pi', lv: 5, ok: true, t: 18000 },
    { phase: 'path', path: 'fig', tid: 'area', lv: 2, ok: true, t: 15000 },
    { phase: 'path', path: 'sign', tid: 'signmul', lv: 1, ok: true, t: 16000 },
    { phase: 'path', path: 'sign', tid: 'signsub', lv: 1, ok: true, t: 15000 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 6000 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 6200 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 5500 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 5800 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 2500 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 2700 },
  ];
  const R_slow = D.result(slowLog, 600, '2026-12-14', paths);
  if (R_slow.res.add !== true || R_slow.res.facts !== true) E.push('느리게 맞힌 기본 사실도 res는 true여야 해요(하위권 보호)');
  if (R_slow.flu.add !== 'slow' || R_slow.flu.facts !== 'slow') E.push('기본 사실 절반 이상 3초 초과면 slow');
  if (R_slow.flu.eq !== 'ok' || R_slow.slow.includes('eq') || R_slow.slow.includes('fracdiv') || R_slow.slow.includes('fracop') || R_slow.slow.includes('signsub')) {
    E.push('절차 칸의 느림은 slow나 추천에 넣지 않아요');
  }
  if (R_slow.plan[0] !== 'div' || R_slow.plan[1] !== 'add' || R_slow.plan[2] !== 'facts') {
    E.push(`추천 순서에서 느린 기본 사실은 수 감각 멈춘 칸(div) 바로 다음이어야 해요(${R_slow.plan.join(',')})`);
  }
  const st = {}, lvN = () => 3, after = n => `+${n}`;
  D.apply(R_slow, id => (st[id] = st[id] || { unlock: 1, box: 0, due: '' }), lvN, after);
  if (st.facts.unlock !== 3 || st.facts.due !== '+1') E.push('느리게 맞힌 사실 칸은 잠금 모두 열고 내일(+1) 복습');
  if (st.eq.unlock !== 3 || st.eq.due !== '+2') E.push('느리게 맞힌 절차 칸(eq)은 이틀 뒤(+2) 복습');

  // 4-b. 시간 모름(null)은 느림으로 보지 않음
  const awayFacts = [
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: null },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: null },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 1500 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1500 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 1500 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1500 },
  ];
  const feAway = D.factEval(awayFacts);
  if (feAway.add.state !== 'ok' || feAway.facts.state !== 'ok') E.push('시간을 모르면(null) 느림으로 보지 않아요');

  // 4-c. 다음 날 학습 연결: slow facts → calcNowT · examBase · drillPlan(mixSlow) · onDrillDone
  const linkRes = JSON.parse(vm.runInContext(`(() => {
    const keep = JSON.stringify(DB);
    try {
      for (const k of Object.keys(DB)) delete DB[k];
      const td = today();
      DB._calcDiag = { v: 3, d: td, res: { facts: true }, flu: { facts: 'slow' }, slow: ['facts'], plan: ['facts'] };
      DB._calc = { facts: { unlock: 3, stars: 0, box: 1, due: td } };
      const now1 = calcNowT();
      const why1 = now1 ? calcNowWhy(now1) : '';
      const exHas = typeof examBase === 'function' ? examBase().has('facts') : true;
      DB._needCalc = { id: 'pi', from: 'sector', at: Date.now() };
      const dp = drillPlan(mulberry(11), 6, { noPre: true });
      const hasInQ = dp.Q.some(q => q.tid === 'facts');
      const hasInDue = dp.due.some(t => t.id === 'facts');
      HG_DIAG.onDrillDone({ facts: 'ok' });
      const nextDue = DB._calc.facts.due;
      return JSON.stringify({ now: now1 && now1.id, why: why1, exHas, hasInQ, hasInDue, gt: nextDue > td });
    } finally {
      for (const k of Object.keys(DB)) delete DB[k];
      Object.assign(DB, JSON.parse(keep));
    }
  })()`, sandbox));
  if (linkRes.now !== 'facts' || !/빠르게 다지기/.test(linkRes.why)) E.push(`slow 기본 사실이 calcNowT에 연결되지 않았어요(${linkRes.now}/${linkRes.why})`);
  if (!linkRes.exHas) E.push('slow 기본 사실은 시험 모드 바탕 다지기로 열려 있어야 해요');
  if (!linkRes.hasInQ || !linkRes.hasInDue || !linkRes.gt) E.push('다음 날 오늘의 계산에 slow 기본 사실이 편성되고 완료 시 복습일이 미뤄져야 해요');

  // 5. 오개념 기록 + 교사 collect/teacher/stuHTML(v2/v3 호환)
  const errLog = [{ phase: 'path', path: 'expr', tid: 'order', lv: 1, ok: false, t: null, err: '앞에서부터 차례로 계산했어요.' }];
  const R_err = D.result(errLog, 600, '2026-12-14', paths);
  if (!R_err.errs || R_err.errs.length !== 1 || R_err.errs[0].tid !== 'order') E.push('오답 오개념이 result.errs에 모여야 해요');

  const stus = [
    { sid: 's1', data: { _calcDiag: R_slow } },
    { sid: 's2', data: { _calcDiag: { d: '2026-12-12', v: 2, res: { add: true, facts: false }, plan: ['facts'] } } },
    { sid: 's3', data: {} },
  ];
  const col = D.collect(stus, paths);
  if (col.tested !== 2 || col.byPath.num.stopCounts.div !== 1 || col.byPath.num.stopCounts.facts !== 1 || col.slowStudents.length !== 1) {
    E.push('교사 collect 집계(v3 + v2 호환)가 맞지 않아요');
  }
  const box = { innerHTML: '', querySelectorAll: () => [] };
  D.teacher(box, stus, s => s.sid);
  if (!/t-diag/.test(box.innerHTML) || !/빠르게 다지기/.test(box.innerHTML) || !/✓ 탄탄/.test(box.innerHTML)) {
    E.push('교사 화면 갈래별 멈춘 칸 표 HTML이 빠졌어요');
  }
  const sHtml = D.stuHTML({ _calcDiag: R_slow });
  if (!/빠르게 다지기/.test(sHtml) || !/갈래별 멈춘 칸/.test(sHtml) || !/절차 칸 참고 시간/.test(sHtml)) {
    E.push('교사 학생 서랍 stuHTML 항목이 빠졌어요');
  }

  // 6. 문구 · 압박 제거 · 훅 검사
  const src = read('js/05d-calc-diag.js');
  if (/시간은 재지 않아요|기본 계산 빠르기|3초 안에 바로 떠오르게/.test(src)) E.push('학생 화면에서 시간 압박 문구(시간은 재지 않아요·기본 계산 빠르기·3초 안에)를 쓰지 않아요');
  if (!/\(skip \|\| away\)\s*\?\s*null/.test(src)) E.push('factRecord에 화면 이탈(away) 시간 제외 보호가 필요해요');
  if (!/R\.plan\.slice\(0,\s*2\)/.test(src)) E.push('학생 결과 화면 여기부터 해요 카드는 최우선 1~2칸만 보여 줘야 해요');
  if (/11문제|\$\{DIAG\.length\}문제/.test(read('js/05-calc-list.js'))) E.push("05-calc-list.js의 '11문제' 안내를 정리해야 해요");
  if (/11문제/.test(read('js/09g-goalmap.js'))) E.push("09g-goalmap.js의 '11문제' 안내를 정리해야 해요");
  if (!/HG_DIAG\.view\(\)/.test(read('js/05-calc-drill.js'))) E.push('viewCalcStart 첫 줄 훅이 없어요');
  const tc = read('js/03-teacher.js');
  if (!/tDiag/.test(tc) || !/HG_DIAG\.teacher/.test(tc) || !/HG_DIAG\.stuHTML/.test(tc)) {
    E.push('03-teacher.js에 갈래별 멈춘 칸 · 학생 서랍 훅이 없어요');
  }

  // 7. 연결맵(CALC_PRE) · 사다리(CALC_PATHS) · 문항 공백/공식 안내 정비
  const CP = T.CALC_PRE || {};
  const hasAll = (id, xs) => xs.every(x => (CP[id] || []).includes(x));
  if (!hasAll('area', ['mul', 'div']) || (CP.area || []).includes('frac')) E.push(`CALC_PRE.area 오류(${CP.area})`);
  if (!hasAll('fracop', ['fracbase', 'gcd']) || (CP.fracop || []).includes('mixed')) E.push(`CALC_PRE.fracop 오류(${CP.fracop})`);
  if (!hasAll('dec', ['place', 'add2']) || (CP.dec || []).includes('fdconv')) E.push(`CALC_PRE.dec 오류(${CP.dec})`);
  if (!hasAll('fdconv', ['fracbase', 'place', 'gcd'])) E.push(`CALC_PRE.fdconv에 gcd가 필요해요(${CP.fdconv})`);
  if (!hasAll('ratio', ['gcd', 'dec', 'frac']) || (CP.ratio || []).includes('fdconv')) E.push(`CALC_PRE.ratio 오류(${CP.ratio})`);
  if (!hasAll('div', ['facts', 'place']) || !hasAll('pow', ['facts', 'mul']) || !hasAll('signmul', ['signed', 'facts', 'div'])) {
    E.push('CALC_PRE div/pow/signmul 바탕 연결 누락');
  }
  const cPaths = JSON.parse(vm.runInContext('JSON.stringify(CALC_PATHS)', sandbox));
  const cExpr = cPaths.find(p => p.k === 'expr'), cFig = cPaths.find(p => p.k === 'fig'), cFrac = cPaths.find(p => p.k === 'frac');
  if (!cFig || !cFig.ids.includes('surf') || (cExpr && cExpr.ids.includes('surf'))) E.push('겉넓이(surf)는 fig 갈래에 있어야 해요');
  if (!cFrac || cFrac.ids.indexOf('dec') > cFrac.ids.indexOf('fdconv')) E.push('CALC_PATHS에서 dec는 fdconv 앞이어야 해요');

  const fracT = CALC.find(t => t.id === 'frac'), subT = CALC.find(t => t.id === 'sub'), eqT = CALC.find(t => t.id === 'eq');
  let sawFracMul = false;
  for (let s = 1; s <= 40; s++) {
    const fq = fracT.gen(3, T.mulberry(s * 17));
    if (/구의 부피/.test(String(fq.q))) { E.push('frac 3단계에서 구의 부피가 나오면 안 돼요'); break; }
    if (fq.type === 'sn') sawFracMul = true;
    const sq = subT.gen(2, T.mulberry(s * 19));
    const sp = String(sq.q).replace(/<[^>]+>/g, '');
    if (/각기둥|각뿔|각뿔대/.test(sp) && !/\d*n/.test(sp)) { E.push('sub 2단계 다면체 문항에 개수 식 안내가 빠졌어요'); break; }
    const eqq = eqT.gen(3, T.mulberry(s * 23));
    const ep = String(eqq.q).replace(/<[^>]+>/g, '');
    if (/각기둥|각뿔/.test(ep) && !/=\s*\d+/.test(ep)) { E.push('eq 3단계 다면체 문항에 개수 식 안내가 빠졌어요'); break; }
  }
  if (!sawFracMul) E.push('frac 3단계에서 분수 × 분수 문항이 나와야 해요');

  // 8. [T246] 1오답 확인 문항 · 'est' 되돌리기(onEstMiss) · 4주 재진단 안내 · 흉내 학생 시뮬레이션
  const basePathsLog = allOk.filter(x => x.phase === 'path'); // 11문제 (여유 9)
  const addTieLog = [
    ...basePathsLog,
    { phase: 'fact', tid: 'add', lv: 1, ok: false, t: null },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1200 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 1200 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1200 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 1200 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1200 },
  ];
  const nxTie = D.next(addTieLog, paths);
  if (!nxTie || nxTie.phase !== 'fact' || nxTie.tid !== 'add' || !nxTie.confirm || nxTie.k !== 3) {
    E.push(`기본 사실 3문제 중 1오답(20문제 미만)이면 4번째 확인 문항을 내야 해요(${JSON.stringify(nxTie)})`);
  }
  const addSlowTieLog = [
    ...basePathsLog,
    { phase: 'fact', tid: 'add', lv: 1, ok: false, t: null },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1200 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 4500 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1200 },
    { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 1200 },
    { phase: 'fact', tid: 'facts', lv: 3, ok: true, t: 1200 },
  ];
  const tieOk = D.factEval([...addTieLog, { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 1200, confirm: 1 }]);
  const tieSlow = D.factEval([...addSlowTieLog, { phase: 'fact', tid: 'add', lv: 1, ok: true, t: 4500, confirm: 1 }]);
  const tieBad = D.factEval([...addTieLog, { phase: 'fact', tid: 'add', lv: 1, ok: false, t: null, confirm: 1 }]);
  if (tieOk.add.state !== 'ok' || tieSlow.add.state !== 'slow' || tieBad.add.state !== 'bad') {
    E.push(`4번째 확인 문항 후 판정이 맞지 않아요(${tieOk.add.state}/${tieSlow.add.state}/${tieBad.add.state})`);
  }
  const tieAtCap = [
    ...basePathsLog,
    { phase: 'path', path: 'sign', tid: 'signed', lv: 2, ok: true, t: 1200 },
    { phase: 'path', path: 'frac', tid: 'gcd', lv: 2, ok: true, t: 1200 },
    { phase: 'path', path: 'frac', tid: 'frac', lv: 2, ok: true, t: 1200 }, // path 14 + fact 6 = 20
    ...addTieLog.slice(basePathsLog.length),
  ];
  if (D.next(tieAtCap, paths) !== null) E.push('20문제 상한에 도달했으면 4번째 사실 확인 문항을 더 내지 않아야 해요');

  const estRes = JSON.parse(vm.runInContext(`(() => {
    const keep = JSON.stringify(DB);
    try {
      for (const k of Object.keys(DB)) delete DB[k];
      const td = today();
      DB._calcDiag = { v: 3, d: td, res: { fracbase: true }, flu: { fracbase: 'est' }, plan: [] };
      const r1 = HG_DIAG.onEstMiss('fracbase');
      const midOk = DB._calcDiag.res.fracbase === true;
      HG_DIAG.onDrillDone({ fracbase: 'bad' });
      const r2 = DB._calcDiag.res.fracbase === false && DB._calcDiag.flu.fracbase === 'bad' && DB._calcDiag.plan.includes('fracbase');
      const nowId = calcNowT() && calcNowT().id;
      return JSON.stringify({ r1, midOk, r2, nowId });
    } finally {
      for (const k of Object.keys(DB)) delete DB[k];
      Object.assign(DB, JSON.parse(keep));
    }
  })()`, sandbox));
  if (estRes.r1 !== false || !estRes.midOk || !estRes.r2 || estRes.nowId !== 'fracbase') {
    E.push(`추정(est) 칸 2회 오답 되돌리기 동작이 맞지 않아요(${JSON.stringify(estRes)})`);
  }
  if (!D.retestDue({ _calcDiag: { d: '2026-11-10' } }, '2026-12-14') || D.retestDue({ _calcDiag: { d: '2026-11-20' } }, '2026-12-14')) {
    E.push('4주(28일) 뒤 재진단 안내 조건(retestDue)이 맞지 않아요');
  }
  if (!read('js/05-calc-list.js').includes('retestDue') || !read('js/05-calc-drill.js').includes('onEstMiss')) {
    E.push('05-calc-list.js(retestDue) 또는 05-calc-drill.js(onEstMiss) 훅이 빠졌어요');
  }

  // 흉내 학생 고정 시드 검사 (완료 조건 검증)
  const simPop = (knowSet, slip, guess, N) => {
    let sd = 12345;
    const rnd = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; };
    let maxQ = 0, maxWrong = 0, maxRun = 0, badEst = 0, numHit = 0, fracHit = 0;
    for (let i = 0; i < N; i++) {
      const log = [];
      let nx, g = 0, wr = 0, run = 0, bestRun = 0;
      while ((nx = D.next(log, paths)) && g++ < 30) {
        const ok = knowSet.has(nx.tid) ? (rnd() >= slip) : (rnd() < guess);
        log.push(Object.assign(
          { phase: nx.phase, path: nx.path, tid: nx.tid, lv: nx.lv, ok, t: ok ? 1200 : null },
          nx.confirm ? { confirm: 1 } : {},
          nx.interleaved ? { interleaved: 1 } : {},
        ));
        if (!ok) { wr++; run++; if (run > bestRun) bestRun = run; } else run = 0;
      }
      const R = D.result(log, 600, '2026-12-14', paths);
      if (log.length > maxQ) maxQ = log.length;
      if (wr > maxWrong) maxWrong = wr;
      if (bestRun > maxRun) maxRun = bestRun;
      for (const id of allIds) if (!knowSet.has(id) && R.flu[id] === 'est') badEst++;
      if (R.res.divr === false) numHit++;
      if (R.stops.frac === 'fracop') fracHit++;
    }
    return { maxQ, maxWrong, maxRun, badEst, numHit, fracHit };
  };
  const lowOnly = new Set(['add', 'add2']);
  const lowRes = simPop(lowOnly, 0, 0, 1);
  if (lowRes.maxWrong > 8 || lowRes.maxRun > 4) {
    E.push(`하위(add·add2, 실수 0) 학생 오답·연속 오답 초과(${JSON.stringify(lowRes)})`);
  }
  const nonPreOnly = new Set(allIds.filter(x => !['divr', 'fracop', 'signsub'].includes(x)));
  const nonPreDet = D.result(sim(nx => e(nx, nonPreOnly.has(nx.tid), 1200)), 600, '2026-12-14', paths);
  if (nonPreDet.stops.num !== 'divr' || nonPreDet.stops.frac !== 'fracop' || nonPreDet.stops.sign !== 'signsub') {
    E.push(`비선수 약점(실수 0) 학생 세 갈래 멈춘 칸 오류(${JSON.stringify(nonPreDet.stops)})`);
  }
  const nonPreRes = simPop(nonPreOnly, 0.1, 0.08, 200);
  if (nonPreRes.numHit < 160 || nonPreRes.fracHit < 160 || nonPreRes.badEst !== 0) {
    E.push(`비선수 약점 200명 검사 실패(${JSON.stringify(nonPreRes)})`);
  }
  const nonPreSignBoth = new Set(allIds.filter(x => !['divr', 'fracop', 'signed', 'signsub'].includes(x)));
  const bothLog = sim(nx => e(nx, nonPreSignBoth.has(nx.tid), 1200));
  const R_both = D.result(bothLog, 600, '2026-12-14', paths);
  let bothBadEst = 0;
  for (const id of allIds) if (!nonPreSignBoth.has(id) && R_both.flu[id] === 'est') bothBadEst++;
  if (R_both.stops.num !== 'divr' || R_both.stops.frac !== 'fracop' || R_both.stops.sign !== 'signed' || bothBadEst !== 0) {
    E.push(`비선수+signed 약점 학생 멈춘 칸/추정 오류(${JSON.stringify(R_both.stops)}/badEst=${bothBadEst})`);
  }
  const topRes = simPop(new Set(allIds), 0.1, 0.08, 200);
  if (topRes.maxQ > D.MAX_Q) E.push(`상위 학생도 ${D.MAX_Q}문제를 넘기면 안 돼요(${topRes.maxQ})`);


  // 9. [T266] 수 감각 위 칸을 찍어서 맞혀도(하위권), 앞 갈래가 맨 아래에서 멈추거나 세 문제 연달아 막히면 남은 갈래는 아래부터
  const luckyLow = new Set(['mul', 'add', 'add2']);
  const luckyLog = sim(nx => e(nx, luckyLow.has(nx.tid), 1200));
  let lRun = 0, lMax = 0;
  luckyLog.forEach(x => { lRun = x.ok ? 0 : lRun + 1; lMax = Math.max(lMax, lRun); });
  const firstOf = k => (luckyLog.find(x => x.path === k) || {}).tid;
  const bottomOf = k => (paths.find(p => p.k === k) || { ids: [] }).ids[0];
  if (lMax > 4) E.push(`[T266] 위 칸을 찍어 맞힌 하위권도 연달아 4문제 넘게 틀리면 안 돼요(${lMax})`);
  for (const k of ['frac', 'dec', 'fig', 'sign']) {
    if (firstOf(k) && firstOf(k) !== bottomOf(k)) E.push(`[T266] 앞 갈래가 맨 아래에서 멈췄으면 ${k} 갈래는 아래 칸(${bottomOf(k)})부터 물어야 해요(${firstOf(k)})`);
  }
  if (!D.next([]) || D.next([]).tid === undefined) E.push('[T266] 첫 문제가 없어요');

  // sandbox 전역 오염 방지
  vm.runInContext('if(DB&&DB._calcErrs)for(const k of Object.keys(DB._calcErrs))delete DB._calcErrs[k]', sandbox);
  return E;
}

