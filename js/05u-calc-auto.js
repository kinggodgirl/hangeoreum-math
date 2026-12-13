/* ───────── [T233] 기초 연산 별 규칙(A안) · 작업기억 바로 떠올리기 HG_AUTO ───────── */
(() => {
  'use strict';
  const FAST_MS = 4000;
  const CORE = {
    add: [1, 2, 3],
    facts: [1, 2, 3],
    div: [1],
    pow: [1],
    signed: [1, 2, 3],
    signsub: [1, 2],
    signmul: [1],
  };
  const QUICK_LV = { add: 3, facts: 0, div: 1, pow: 1, signed: 3, signsub: 2, signmul: 1 };

  const rule = (id, L) => {
    const N = typeof calcLvN === 'function' ? calcLvN(id) : 3;
    const isLast = +L >= N;
    return isLast ? { count: 8, need: 7, isLast: true } : { count: 5, need: 4, isLast: false };
  };
  const isCore = id => !!CORE[id];
  const isAuto = (id, L) => !!(CORE[id] && CORE[id].includes(+L));

  function quickSet(id, r, count = 8) {
    if (id === 'facts') {
      const seen = new Set(), out = [];
      for (let i = 0; i < 80 && out.length < count; i++) {
        const f = pickFact(r, FACTS, false), key = fk(...f);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(Object.assign(factItem(f, r), { lv: 3 }));
      }
      for (let i = 0; i < FACTS.length && out.length < count; i++) {
        const f = FACTS[i], key = fk(...f);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(Object.assign(factItem(f, r), { lv: 3 }));
      }
      return out.slice(0, count);
    }
    const T = CALC.find(t => t.id === id);
    if (!T) return [];
    const L = QUICK_LV[id] || 1, seen = new Set(), out = [];
    for (let i = 0; i < 80 && out.length < count; i++) {
      const q = calcQ(T, L, r), key = q.q + '|' + q.ans;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(q);
    }
    for (let i = 0; i < 40 && out.length < count; i++) {
      const q = calcQ(T, L, r);
      if (out.slice(-3).some(x => x.q === q.q)) continue;
      out.push(q);
    }
    return out.slice(0, count);
  }

  function recordFast(id, L, fast, total) {
    const st = calcState(id);
    st.fastBest = OBJ(st.fastBest);
    const k = String(L);
    const prev = st.fastBest[k] == null ? null : NUM(st.fastBest[k]);
    const best = Math.max(prev || 0, NUM(fast));
    st.fastBest[k] = best;
    return { prev, best, up: prev != null && NUM(fast) > prev, total: NUM(total) };
  }

  const quickBest = id => {
    const fb = OBJ(calcPeek(id).fastBest);
    return fb['0'] == null ? null : NUM(fb['0']);
  };

  function summaryHTML(fast, total, fastFixed, rec) {
    const line = rec && rec.up
      ? `지난번 최고 ${rec.prev}개 → 오늘 ${fast}개! 더 빨라졌어요.`
      : fast >= total
        ? '모든 문제를 망설이지 않고 바로 떠올렸어요!'
        : '망설이지 않고 바로 나오는 문제가 늘수록 다음 계산이 쉬워져요.';
    const fixedLine = fastFixed > 0
      ? `<br>방금 천천히 푼 문제 ${fastFixed}개를 다시 풀며 바로 떠올렸어요.`
      : '';
    return `<div class="auto-box"><p class="auto-main">⚡ 바로 떠올린 문제 <b class="rm">${fast}</b> / ${total}</p><p class="auto-sub">${line}${fixedLine}</p></div>`;
  }

  window.HG_AUTO = { FAST_MS, CORE, rule, isCore, isAuto, quickSet, recordFast, quickBest, summaryHTML };
})();
