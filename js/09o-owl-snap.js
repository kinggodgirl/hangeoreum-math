/* [T217] 개념 보기 무대에 '자석처럼' 다시 붙기 — HG_OWLSNAP
 * 선생님 2026-12-12: 개념 보기를 열면 부엉극장 무대가 화면 맨 위에 와서(엔진 T94) 학생 첫눈에 할 일만 보이는 게 좋아요.
 * 위로 올리면 탭 · 목표 상자가 보이는 것도 좋아요. 그런데 다시 내려오면 보통 스크롤이라 위 정보가 반쯤 걸쳐 보였어요.
 * → 아래로 내려오다 멈췄을 때 무대 윗변이 화면 위쪽 절반 안에 있으면 무대가 화면 맨 위에 딱 맞게 붙어요(위 정보는 다시 화면 밖으로).
 *   위로 올리는 중에는 붙지 않아요(정보를 보려는 거라서). 무대 아래를 읽는 중(무대 윗변이 이미 화면 위로 지나감)에도 붙지 않아요.
 * 엔진(js/02t-track-engine.js)은 고치지 않고 화면의 .owl-wrap만 봐요. 접힌 상자 안 무대(🌿 더 알아보기 등)는 건드리지 않아요.
 */
(() => {
'use strict';
const W = /** @type {any} */ (window);
/** 화면 없는 규칙: 지금 붙여야 하면 옮길 거리(px), 아니면 0
 * @param {number} top 무대 윗변의 화면 속 위치 @param {number} viewH 화면 높이 @param {boolean} down 마지막 움직임이 아래로였나 */
function snapBy(top, viewH, down) {
  if (!down || !(viewH > 0)) return 0;
  if (top <= 4 || top > viewH * 0.5) return 0;
  return top;
}
let lastY = 0, down = false, timer = 0, busy = false;
function stage() {
  const w = /** @type {any} */ (document.querySelector('#app .owl-wrap'));
  if (!w || !w.getBoundingClientRect || w.closest('details:not([open])') || w.closest('.pf-fs, .ld-fs')) return null;
  return w.offsetParent === null ? null : w;
}
function settle() {
  if (busy) { busy = false; return; }
  const w = stage(); if (!w) return;
  const by = snapBy(w.getBoundingClientRect().top, innerHeight, down);
  if (by < 1) return;
  const max = Math.max(0, (document.documentElement.scrollHeight || 0) - innerHeight);
  const to = Math.min(max, (W.scrollY || 0) + by);
  if (Math.abs(to - (W.scrollY || 0)) < 4) return;
  busy = true;
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { W.scrollTo({ top: to, behavior: reduced ? 'auto' : 'smooth' }); } catch (e) { busy = false; }
}
function onScroll() {
  const y = W.scrollY || 0;
  if (Math.abs(y - lastY) > 1) { if (!busy) down = y > lastY; lastY = y; }
  clearTimeout(timer); timer = setTimeout(settle, 160);   /* 손을 뗀 뒤 멈추면(관성 스크롤까지 끝나면) */
}
if (typeof addEventListener === 'function' && typeof document === 'object') {
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('hashchange', () => { down = false; busy = false; lastY = W.scrollY || 0; });
}
W.HG_OWLSNAP = { snapBy };
})();
