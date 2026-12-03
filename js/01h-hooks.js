/* ───────── 화면 끼울 자리(T76) ─────────
 * 홈·내 기록 화면에 기능을 덧붙일 때는 viewHome/viewMe를 덮어쓰지 말고 여기에 등록해요.
 *   HG_HOOKS.on('home', app => { … }, 30);   // 숫자가 작을수록 먼저(같으면 등록 순서)
 *   HG_HOOKS.on('me',   app => { … }, 20);
 * 기본 화면을 그린 뒤 순서대로 불러요. 하나가 오류를 내도 나머지 화면은 그대로 그려져요.
 * 지금 자리(순서): home — 10 좌표 해전 띠 · 20 나의 길 카드 · 30 교과서 한 걸음(엔진) · 40 처음 왔나요? · 45 오늘의 목표 띠(T81)
 *                 me   — 20 나의 길 카드 · 30 교과서 한 걸음 진도표(엔진)
 */
(() => {
  'use strict';
  const SLOTS = {};
  let seq = 0;
  const HG_HOOKS = {
    /** @param {string} slot @param {(app:any)=>void} fn @param {number} [order] */
    on(slot, fn, order = 50) {
      (SLOTS[slot] = SLOTS[slot] || []).push({ fn, order, i: seq++ });
      SLOTS[slot].sort((a, b) => a.order - b.order || a.i - b.i);
    },
    run(slot, app) {
      for (const h of SLOTS[slot] || []) {
        try { h.fn(app); } catch (e) { if (typeof console === 'object') console.error(`[HG_HOOKS ${slot}]`, e); }
      }
    },
    list(slot) { return (SLOTS[slot] || []).map(h => h.order); },
  };
  window.HG_HOOKS = HG_HOOKS;
  const W = /** @type {any} */ (window);
  const wrap = (name, slot) => {
    const base = W[name];
    if (typeof base !== 'function') return;
    W[name] = function () {
      const r = base.apply(this, arguments);
      HG_HOOKS.run(slot, typeof app !== 'undefined' ? app : null);
      return r;
    };
  };
  wrap('viewHome', 'home');
  wrap('viewMe', 'me');
})();
