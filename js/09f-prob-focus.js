/* ───────── [T120] 공용 문제 화면 '집중 화면' HG_PFOCUS ─────────
 * 계단(js/02l-ladder.js)에서 잡은 새 모양을 차시의 다른 문제 화면(🌱 따라 풀기 · 계단 없는 유형 · 차시 마무리 · 🌳)에도.
 *  - 차시의 유형 익히기 · 차시 마무리 탭에서 문제가 그려지면, 그 문제가 든 카드가 화면 전체가 돼요:
 *    한 줄 머리줄(‹ · 차시 이름 · ⭐) + 아래 고정 막대('모르겠어요 · 이 문제 이상해요').
 *  - ‹ 를 누르면 차시 화면으로 돌아가요(다음 문제가 그려지면 다시 집중 화면).
 *  - 틀린 보기는 그 자리에 빨갛게 남아요. 그림은 화면을 다 차지하지 않게, 넓은 화면은 그림 왼쪽 · 물음 오른쪽.
 * 공용 화면(renderProblem)은 고치지 않고 감싸서 덧붙여요. 계단 화면 · 기초 연산 · 개념 보기 · 복습에는 손대지 않아요.
 * 차시에 막 들어와 '지금 할 일' 상자가 보일 때는 덮지 않아요. */
(() => {
const W = /** @type {any} */ (window);
const CSS = `.pf-fs{position:fixed!important;inset:0;z-index:40;overflow-y:auto;margin:0!important;border:0!important;border-radius:0!important;max-width:none!important;background-color:var(--paper)!important;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:24px 24px;padding:0 16px 150px!important;box-shadow:none!important}
body:has(.pf-fs){overflow:hidden}
body:has(.pf-fs) .helpbtn,body:has(.pf-fs) .dbgloc-btn{bottom:76px}body:has(.pf-fs) .tt-btn{bottom:128px}
.pf-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;margin:0 -16px 12px;padding:6px 12px;background:var(--paper);border-bottom:1px solid var(--line)}
.pf-back{width:44px;height:44px;border:0;background:transparent;color:var(--ink);font-size:26px;line-height:1;cursor:pointer;border-radius:var(--r-sm)}
.pf-tt{flex:1;min-width:0;font-size:var(--fs-14);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pf-pts{flex:none;padding:4px 10px;border:1.5px solid var(--ink);border-radius:var(--r-pill);background:var(--card);font-size:var(--fs-14);font-weight:700}
.pf-fs>*:not(.pf-top){max-width:960px;margin-left:auto;margin-right:auto}
.pf-fs .rep-row{position:fixed;left:0;right:0;bottom:0;z-index:3;margin:0;max-width:none;padding:10px 16px 14px;background:var(--paper);border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.choices button.pf-wrong{background:var(--bad-soft);border-color:var(--bad);color:var(--bad);cursor:default}.choices button.pf-wrong::after{content:"✕";margin-left:12px;font-weight:700}
@media (max-width:600px){.pf-fs .prob-fig.svgfig svg{max-height:250px;width:auto;max-width:100%;display:block;margin:0 auto}.pf-fs .prob-q{font-size:var(--fs-17)}}
@media (min-width:700px){.pf-fs .prob-body:has(.prob-fig){grid-template-columns:minmax(240px,.8fr) 1.2fr}}`;
function css() { if (document.getElementById('hg-pf-css')) return; const t = document.createElement('style'); t.id = 'hg-pf-css'; t.textContent = CSS; document.head.appendChild(t); }
const TAB = { steps: '유형 익히기', practice: '차시 마무리' };
/* 이 주소에서 집중 화면을 쓸까(화면 없음): 차시의 유형 익히기 · 차시 마무리 탭만 → {lid, tab} 또는 null */
function where(hash, lessons) {
  const m = String(hash || '').match(/^#([a-z0-9]+)-(steps|practice)$/i);
  if (!m || !(Array.isArray(lessons) ? lessons : []).some(l => l && l.id === m[1])) return null;
  return { lid: m[1], tab: m[2] };
}
let off = null;   /* ‹ 로 나온 카드: 그 카드는 다시 덮지 않아요(새 문제가 새 카드에 그려지면 다시) */
function unfocus(card) { if (!card) return; card.classList.remove('pf-fs'); const b = card.querySelector(':scope > .pf-top'); if (b) b.remove(); }
function after(root) {
  if (!root || !root.closest || root.closest('.ld')) return;
  /* 틀린 보기는 그 자리에 남겨요(공용 화면은 흔들기만 해요) */
  if (!root.dataset.pfW) { root.dataset.pfW = '1'; root.addEventListener('click', e => { const t = /** @type {any} */ (e.target), b = t && t.closest ? t.closest('.choices button') : null; if (b && b.classList.contains('shake')) { b.classList.add('pf-wrong'); b.disabled = true; } }); }
  const at = where(location.hash, typeof LESSONS !== 'undefined' ? LESSONS : []);
  if (!at) return;
  const card = root.closest('.ct-card'); if (!card || document.querySelector('.lh-now')) return;
  if (off === card) return;
  off = null; css();
  document.querySelectorAll('.pf-fs').forEach(c => { if (c !== card) unfocus(c); });
  card.classList.add('pf-fs');
  if (!card.querySelector(':scope > .pf-top')) {
    const L = LESSONS.find(l => l.id === at.lid), me = typeof DB === 'object' && DB ? /** @type {any} */ (DB)._me : null;
    const bar = document.createElement('div'); bar.className = 'pf-top';
    bar.innerHTML = `<button type="button" class="pf-back" aria-label="차시 화면으로 돌아가기">‹</button><div class="pf-tt"></div><div class="pf-pts">⭐ ${(me && +me.pts) || 0}</div>`;
    /** @type {any} */ (bar.querySelector('.pf-tt')).textContent = `${L ? L.title : ''} · ${TAB[at.tab]}`;
    /** @type {any} */ (bar.querySelector('.pf-back')).onclick = () => { off = card; unfocus(card); };
    card.prepend(bar);
  }
  card.scrollTop = 0;
}
function wrap() {
  if (typeof W.renderProblem !== 'function' || W.renderProblem._hgPf) return;
  const orig = W.renderProblem;
  const f = function () { const r = orig.apply(this, arguments); try { after(arguments[0]); } catch (e) { if (typeof console === 'object') console.error('[HG_PFOCUS]', e); } return r; };
  f._hgPf = 1; W.renderProblem = f;   /* 맨 바깥 function 선언은 window 속성이라 엔진 안의 호출까지 바뀌어요 */
}
wrap();
if (typeof addEventListener === 'function') addEventListener('hashchange', () => { off = null; document.querySelectorAll('.pf-fs').forEach(unfocus); });
W.HG_PFOCUS = { where, after, unfocus };
})();
