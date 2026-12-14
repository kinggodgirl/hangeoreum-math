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
/* [T227] 선생님 2026-12-13: 휴대폰 그림극은 '스크롤 없는 한 장' — 넘기려다 스크롤되어 화면이 어지러워지는 일을 없애요.
 *   맨 위 막대 · 얇은 네 칸 진행 줄(탭 줄에서 글자를 뺀 것) · 무대가 화면을 꽉 채우고 페이지는 움직이지 않아요.
 *   진행 줄을 누르면 한 장 모드를 풀어 탭 글자 · 걸음 · 제목이 다시 보이고, 무대를 누르면 다시 한 장이 돼요.
 *   그림극을 끝까지 보면('다음 활동으로') 저절로 풀려 다음 안내가 보여요. 태블릿 · 컴퓨터는 그대로. */
/** 화면 없는 규칙: 한 장 모드를 켤까 @param {{w:number,owl:boolean,tabs:boolean,off:boolean,fin:boolean}} o */
function oneOn(o) { return !!o && o.w > 0 && o.w <= 600 && !!o.owl && !!o.tabs && !o.off && !o.fin; }
let oneOff = false, oneT = 0;
function oneSync() {
  if (typeof document !== 'object' || !document.documentElement) return;
  const R = document.documentElement, w = oneStage();
  /* 선생님 위치 보고 2026-12-14: #차시로 막 들어왔을 때(탭을 고르기 전)는 그림극을 한 장으로 띄우지 않아요. 탭을 누르거나 그림극을 누르면 그때 한 장 */
  const home = landing();
  const ok = !home && !!w && !!w.getBoundingClientRect && !w.closest('details:not([open])') && !w.closest('.pf-fs, .ld-fs') && w.getClientRects().length > 0;   /* 고정된 무대는 offsetParent가 없어서 크기로 봐요 */
  const nb = ok ? w.querySelector('#owlNext') : null, top = /** @type {any} */ (document.querySelector('.top'));
  const on = oneOn({ w: W.innerWidth || 0, owl: ok, tabs: !!document.querySelector('#app .ct-tabs'), off: oneOff, fin: !!nb && /다음 활동으로/.test(nb.textContent || '') });
  if (on) { R.style.setProperty('--one-top', Math.round(top && top.getBoundingClientRect ? top.getBoundingClientRect().height : 0) + 'px'); if ((W.scrollY || 0) > 0) { busy = true; try { W.scrollTo(0, 0); } catch (e) { busy = false; } } }
  if (R.classList.contains('hg-one') !== on) R.classList.toggle('hg-one', on);
  /* 진행 줄을 눌러 편 동안에는 탭 줄 끝에 ⌃(다시 접기)를 보여요 */
  const open = !on && oneOff && oneOn({ w: W.innerWidth || 0, owl: ok, tabs: !!document.querySelector('#app .ct-tabs'), off: false, fin: false });
  if (R.classList.contains('hg-one-open') !== open) R.classList.toggle('hg-one-open', open);
  /* 구별하기 · 🌱 차시 마무리: 지금 푸는 칸에 표시(.hg-stage)를 달아 무대로 써요. 문제가 바뀌면 맨 위부터 */
  document.querySelectorAll('#app .hg-stage').forEach(x => { if (!on || x !== w) x.classList.remove('hg-stage'); });
  if (on && w && !w.classList.contains('owl-wrap') && !w.classList.contains('ct-follow')) {
    w.classList.add('hg-stage');
    const q = w.querySelector('.ct-schema-q'), t = q ? q.textContent : '';
    if (w._oneQ !== t) { w._oneQ = t; w.scrollTop = 0; }
    /* 답한 뒤 '다음' 단추가 화면 밑으로 밀리면 그 단추까지만 올려요(한 번) */
    const nx = /** @type {any} */ (w.querySelector('#t1Nxt, #sqNext, #sqAgain'));
    if (nx && w._oneN !== nx) { w._oneN = nx; const d = nx.getBoundingClientRect().bottom + 16 - (W.innerHeight || 0); if (d > 0) w.scrollTop += d; }
  }
}
/** 한 장으로 보여 줄 무대: 그림극 · 🌱 따라 풀기 · 구별하기 · 🌱 차시 마무리(문제를 푸는 동안만) */
function oneStage() {
  const d = document, body = /** @type {any} */ (d.querySelector('#app #ctBody'));
  return /** @type {any} */ (d.querySelector('#app .owl-wrap') || d.querySelector('#app .ct-card.ct-follow') || d.querySelector('#app .ct-card.ct-schema, #app .ct-card.ct-rapid') || (body && body.querySelector('#t1Ch') ? body : null));
}
/** 주소가 #차시 그대로(탭을 고르지 않음)인지 */
function landing() { const h = String((W.location && W.location.hash) || ''); return /^#[a-z0-9]+$/i.test(h) && !!document.querySelector('#app .ct-tabs'); }
const oneLater = () => { clearTimeout(oneT); oneT = setTimeout(oneSync, 60); };
if (typeof addEventListener === 'function' && typeof document === 'object') {
  addEventListener('hashchange', () => { oneOff = false; oneLater(); setTimeout(oneSync, 400); });
  addEventListener('load', () => { oneLater(); setTimeout(oneSync, 600); });
  addEventListener('resize', oneLater);
  /* 진행 줄을 누르면 풀고(탭으로 가지 않아요), 무대를 누르면 다시 한 장 */
  addEventListener('click', e => {
    const t = /** @type {any} */ (e.target); if (!t || !t.closest) return;
    const R = document.documentElement;
    if (R.classList.contains('hg-one') && t.closest('#app .ct-tabs')) { e.preventDefault(); e.stopPropagation(); oneOff = true; oneSync(); return; }
    /* 편 뒤: 탭 줄 끝의 ⌃(탭 글자가 아닌 줄 바탕)이나 무대를 누르면 다시 한 장 */
    if (oneOff && R.classList.contains('hg-one-open') && t.matches && t.matches('#app .ct-tabs')) { e.preventDefault(); oneOff = false; oneSync(); return; }
    if (oneOff && oneStage() && oneStage().contains(t)) { oneOff = false; oneLater(); }
    /* 막 들어온 화면에서 그림극을 누르면 개념 보기를 고른 것으로(주소만 #차시-concept, 화면은 그대로) */
    if (landing() && t.closest('#app .owl-wrap') && typeof history === 'object' && history.replaceState) { try { history.replaceState(null, '', W.location.hash + '-concept'); } catch (er) {} oneLater(); }
  }, true);
  if (typeof MutationObserver === 'function') {
    const boot = () => { const app = document.getElementById('app'); if (!app) return; try { new MutationObserver(oneLater).observe(app, { childList: true, subtree: true, characterData: true }); } catch (e) {} oneLater(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  }
}
W.HG_OWLSNAP = { snapBy, toTabs, oneOn, oneSync };
})();
