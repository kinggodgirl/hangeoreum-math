/* [T217] 개념 보기 무대에 '자석처럼' 다시 붙기 — HG_OWLSNAP
 * 선생님 2026-12-12: 개념 보기를 열면 부엉극장 무대가 화면 맨 위에 와서(엔진 T94) 학생 첫눈에 할 일만 보이는 게 좋아요.
 * 위로 올리면 탭 · 목표 상자가 보이는 것도 좋아요. 그런데 다시 내려오면 보통 스크롤이라 위 정보가 반쯤 걸쳐 보였어요.
 * → 아래로 내려오다 멈췄을 때 무대 윗변이 화면 위쪽 절반 안에 있으면 무대가 화면 맨 위에 딱 맞게 붙어요(위 정보는 다시 화면 밖으로).
 *   위로 올리는 중에는 붙지 않아요(정보를 보려는 거라서). 무대 아래를 읽는 중(무대 윗변이 이미 화면 위로 지나감)에도 붙지 않아요.
 * 엔진(js/02t-track-engine.js)은 고치지 않고 화면의 .owl-wrap만 봐요. 접힌 상자 안 무대(🌿 더 알아보기 등)는 건드리지 않아요.
 * [T220] 선생님 2026-12-12: 붙는 자리가 애매해요 → 무대가 아니라 '탭 줄(개념 보기 · 유형 익히기 · 차시 마무리)'이 맨 위 막대 바로 밑에 바처럼 보이게.
 *   처음 열 때(엔진이 무대를 맨 위로 올린 뒤)도 같은 자리로 맞춰요.
 */
(() => {
'use strict';
const W = /** @type {any} */ (window);
/** 화면 없는 규칙: 지금 붙여야 하면 옮길 거리(px), 아니면 0
 * @param {number} top 무대 윗변의 화면 속 위치 @param {number} viewH 화면 높이 @param {boolean} down 마지막 움직임이 아래로였나 */
function snapBy(top, viewH, down, stageTop) {
  if (!down || !(viewH > 0)) return 0;
  if (top > 4 && top <= viewH * 0.5) return top;
  /* [T220] 기준을 조금 지나쳤어도 무대 머리가 아직 보이면(무대 윗변이 막대 밑 20px 안쪽) 탭 줄 자리로 되돌려요(음수 = 위로) */
  if (top < -2 && typeof stageTop === 'number' && stageTop > -20) return top;
  return 0;
}
let lastY = 0, down = false, timer = 0, busy = false;
function stage() {
  /* [T227] 🌱 구별하기 카드(.pf-mag)도 같은 자석으로 붙어요 */
  const w = /** @type {any} */ (document.querySelector('#app .owl-wrap') || document.querySelector('#app .pf-mag'));
  if (!w || !w.getBoundingClientRect || w.closest('details:not([open])') || w.closest('.pf-fs, .ld-fs')) return null;
  return w.offsetParent === null ? null : w;
}
/** 붙는 기준: 탭 줄 윗변이 맨 위 막대(.top) 바로 밑에서 얼마나 떨어져 있나(px). 탭 줄이 없으면 무대 윗변 */
function gap(w) {
  const tabs = /** @type {any} */ (document.querySelector('#app .ct-tabs')), top = /** @type {any} */ (document.querySelector('.top'));
  const hb = top && top.getBoundingClientRect ? Math.max(0, top.getBoundingClientRect().bottom) : 0;
  return [tabs && tabs.getBoundingClientRect ? tabs.getBoundingClientRect().top - hb : w.getBoundingClientRect().top, w.getBoundingClientRect().top - hb];
}
function settle() {
  if (busy) { busy = false; return; }
  const w = stage(); if (!w) return;
  const G = gap(w), by = snapBy(G[0], innerHeight, down, G[1]);
  if (Math.abs(by) < 1) return;
  const max = Math.max(0, (document.documentElement.scrollHeight || 0) - innerHeight);
  const to = Math.max(0, Math.min(max, (W.scrollY || 0) + by));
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
/* [T220] 처음 열 때: 엔진이 무대를 맨 위로 올리면(탭 줄이 막대 밑에 숨음) 탭 줄이 보이게 조금 내려 줘요 */
function fixOpen() {
  const w = stage(); if (!w || !((W.scrollY || 0) > 0)) return;
  const g = gap(w)[0]; if (g >= -2) return;
  busy = true; try { W.scrollTo({ top: Math.max(0, (W.scrollY || 0) + g), behavior: 'auto' }); } catch (e) { busy = false; }
}
const openLater = () => { setTimeout(fixOpen, 320); setTimeout(fixOpen, 700); };
if (typeof addEventListener === 'function' && typeof document === 'object') {
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('hashchange', () => { down = false; busy = false; lastY = W.scrollY || 0; openLater(); });
  addEventListener('load', openLater);
}
/* [T227] 문제 카드를 처음 그릴 때: 탭 줄이 맨 위 막대 바로 밑에 오게(위든 아래든) 바로 맞춰요 */
function toTabs() {
  const go = () => { const w = stage(); if (!w) return; const g = gap(w)[0]; if (Math.abs(g) < 2) return;
    const max = Math.max(0, (document.documentElement.scrollHeight || 0) - innerHeight), to = Math.max(0, Math.min(max, (W.scrollY || 0) + g));
    if (Math.abs(to - (W.scrollY || 0)) < 2) return; busy = true; try { W.scrollTo({ top: to, behavior: 'auto' }); } catch (e) { busy = false; } };
  setTimeout(go, 0); setTimeout(go, 250);
}
W.HG_OWLSNAP = { snapBy, toTabs };
})();
