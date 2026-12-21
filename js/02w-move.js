/* ───────── 부드러운 움직임 도구 HG_MOVE (T259, 선생님 2026-12-21 "부엉 쌤이 영상처럼 부드럽고 직관적이면 좋겠다") ─────────
   그림극 · 그림으로 보기 장면에서 '툭 바뀌는' 대신 이어서 변하게 하는 공용 도구예요(설계 총정리 2-1 다 10번).
   네 가지 쓰임: ① 박자 사이 잇기(tween) ② 같은 그림은 두고 바뀌는 것만(값을 tween으로 옮기고 다시 그림)
               ③ 차례로(await로 이어 부르기) ④ 학생 손에 맞춰(누른 것만 tween)
   움직임 줄이기를 켠 기기에서는 바로 끝 모습이 돼요. 화면을 직접 그리지 않아요(그리기는 부르는 쪽 step이 해요). */
(() => {
  function reduce() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  /* 천천히 시작해 천천히 멈추기 */
  function ease(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  /* 사이 값: from에서 to까지 p(0~1)만큼. 숫자 또는 숫자 배열 */
  function mix(from, to, p) { return Array.isArray(from) ? from.map((v, i) => v + (to[i] - v) * p) : from + (to - from) * p; }
  /* from → to를 ms 동안. step(지금 값)을 프레임마다 불러요. 끝나면 풀리는 약속을 돌려줘요 */
  function tween(from, to, ms, step) {
    return new Promise(res => {
      if (reduce() || !(ms > 0) || typeof requestAnimationFrame !== 'function') { step(to); return res(); }
      const t0 = performance.now();
      const f = now => { const p = Math.min(1, (now - t0) / ms); step(mix(from, to, ease(p))); if (p < 1) requestAnimationFrame(f); else res(); };
      requestAnimationFrame(f);
    });
  }
  function wait(ms) { return new Promise(r => setTimeout(r, reduce() ? 0 : ms)); }
  /* 부채꼴 path: 가운데 (cx, cy), 반지름 r, 위(12시)에서 시계 방향 a0° ~ a1° */
  function sector(cx, cy, r, a0, a1) {
    if (a1 - a0 < 0.3) return '';
    const P = d => { const a = (d - 90) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2); };
    if (a1 - a0 >= 359.9) return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    return `M${cx} ${cy}L${P(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${P(a1)}Z`;
  }
  /* 글자가 아래에서 올라오며 바뀌어요(숫자 세기). CSS .mv-roll이 움직임을 정해요 */
  function roll(el, text) { if (!el) return; el.textContent = text; el.classList.remove('mv-roll'); void el.offsetWidth; if (text !== '' && !reduce()) el.classList.add('mv-roll'); }
  window.HG_MOVE = { reduce, ease, mix, tween, wait, sector, roll };
})();
