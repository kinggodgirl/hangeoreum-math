/* ───────── [T120] 공용 문제 화면 '집중 화면' HG_PFOCUS ─────────
 * 계단(js/02l-ladder.js)에서 잡은 새 모양을 차시의 다른 문제 화면(🌱 따라 풀기 · 계단 없는 유형 · 차시 마무리 · 🌳)에도.
 *  - 차시의 유형 익히기 · 차시 마무리 탭에서 문제가 그려지면, 그 문제가 든 카드가 화면 전체가 돼요:
 *    한 줄 머리줄(‹ · 차시 이름 · ⭐) + 아래 고정 막대('모르겠어요 · 이 문제 이상해요').
 *  - ‹ 를 누르면 차시 화면으로 돌아가요(다음 문제가 그려지면 다시 집중 화면).
 *  - [T121] 차시 마무리는 '몇 문제 가운데 몇 번째' 진행 막대, 🌱 구별하기 · 🌱 차시 마무리 카드도 같은 집중 화면.
 *  - 틀린 보기는 그 자리에 빨갛게 남아요. 그림은 화면을 다 차지하지 않게, 넓은 화면은 그림 왼쪽 · 물음 오른쪽.
 * 공용 화면(renderProblem)은 고치지 않고 감싸서 덧붙여요. 계단 화면 · 기초 연산 · 개념 보기 · 복습에는 손대지 않아요.
 * 차시에 막 들어와 '지금 할 일' 상자가 보일 때는 덮지 않아요. */
(() => {
const W = /** @type {any} */ (window);
const CSS = `.pf-fs{position:fixed!important;inset:0;z-index:40;overflow-y:auto;margin:0!important;border:0!important;border-radius:0!important;max-width:none!important;background:var(--paper)!important;padding:0 16px 150px!important;box-shadow:none!important}
body:has(.pf-fs){overflow:hidden}
/* [T148] 떠 있는 버튼이 문제·키패드를 가리지 않게(계단 집중 화면 .ld-fs도 같이): ✋은 아래 고정 막대 오른쪽 빈자리에,
   🧪(테스트 계정만)는 머리줄 ⭐ 오른쪽에 붙여요. 막대 밑으로는 글이 지나가지 않아요(아래 여백 150px)
   [T152] 📍(테스트 계정만)는 선생님 요청으로 다른 화면처럼 왼쪽 아래. 아래 막대는 그만큼 왼쪽을 비워요 */
html body:has(.pf-fs) .helpbtn,html body:has(.ld-fs) .helpbtn{bottom:10px}
.pf-fs .rep-row,.ld-fs .rep-row{min-height:68px;padding-right:76px!important}
@media (min-width:761px){html body:has(.pf-fs) .helpbtn,html body:has(.ld-fs) .helpbtn{bottom:8px;right:16px}.pf-fs .rep-row,.ld-fs .rep-row{min-height:76px;padding-right:250px!important}}
html body:has(.pf-fs) .dbgloc-btn,html body:has(.ld-fs) .dbgloc-btn{left:10px;bottom:14px;width:40px;height:40px;padding:0;justify-content:center;font-size:18px;box-shadow:none}
html body:has(.pf-fs) .dbgloc-btn .dt,html body:has(.ld-fs) .dbgloc-btn .dt{display:none}
body:has(.dbgloc-btn:not([hidden])) .pf-fs .rep-row,body:has(.dbgloc-btn:not([hidden])) .ld-fs .rep-row{padding-left:60px!important}
html body:has(.pf-fs) .tt-btn,html body:has(.ld-fs) .tt-btn{top:8px;bottom:auto;left:auto;right:12px;width:40px;height:40px;font-size:18px;opacity:1;box-shadow:none}
body:has(.tt-btn) .pf-pts,body:has(.tt-btn) .ld-pts{margin-right:48px}
/* [T148] 키패드: 누르는 곳 테두리는 진하게(규칙 12), 지우기 ⌫ 는 숫자만큼 크게. 휴대폰은 한 줄을 조금 낮춰 확인 단추까지 첫 화면에 */
.pf-fs .keys button,.ld-fs .keys button{border-color:var(--line-strong)}
.pf-fs .keys .fn,.ld-fs .keys .fn{font-family:var(--body);font-size:var(--fs-22)}
.pf-fs .keys .ok,.ld-fs .keys .ok{border-color:var(--ink)}
@media (max-width:600px){.pf-fs .keys,.ld-fs .keys{grid-auto-rows:48px}.pf-fs .field,.ld-fs .field{min-height:48px}html .pf-fs:has(.keys) .prob-fig.svgfig svg,html .ld-fs:has(.keys) .prob-fig.svgfig svg{max-height:150px;width:auto;max-width:100%}}
.pf-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;margin:0 -16px 12px;padding:6px 12px;background:var(--paper);border-bottom:1px solid var(--line)}
.pf-back{width:44px;height:44px;border:0;background:transparent;color:var(--ink);font-size:26px;line-height:1;cursor:pointer;border-radius:var(--r-sm)}
.pf-tt{flex:1;min-width:0;font-size:var(--fs-14);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pf-pts{flex:none;padding:4px 10px;border:1.5px solid var(--ink);border-radius:var(--r-pill);background:var(--card);font-size:var(--fs-14);font-weight:700}
.pf-fs>*:not(.pf-top){max-width:960px;margin-left:auto;margin-right:auto}
.pf-prog{display:flex;align-items:center;gap:10px;margin-bottom:12px}.pf-prog>div{flex:1;height:6px;border-radius:3px;background:var(--line);overflow:hidden}.pf-prog i{display:block;height:6px;border-radius:3px;background:var(--ink)}.pf-prog span{flex:none;font-size:var(--fs-13);font-weight:700;color:var(--ink-soft)}
.pf-fs .rep-row{position:fixed;left:0;right:0;bottom:0;z-index:3;margin:0;max-width:none;padding:10px 16px 14px;background:var(--paper);border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.choices button.pf-wrong{background:var(--bad-soft);border-color:var(--bad);color:var(--bad);cursor:default}.choices button.pf-wrong::after{content:"✕";margin-left:12px;font-weight:700}
@media (max-width:600px){.pf-fs .prob-fig.svgfig svg{max-height:250px;width:auto;max-width:100%;display:block;margin:0 auto}.pf-fs .prob-q{font-size:var(--fs-17)}}
@media (min-width:700px){.pf-fs .prob-body:has(.prob-fig){grid-template-columns:minmax(240px,.8fr) 1.2fr}}
/* [T153] 🌱 구별하기 · 빠른 구별: 고른 보기는 흐리지 않고(규칙 12), 휴대폰에서는 그림 · 물음 · 보기 · 풀이 · 다음 버튼이 한 화면에 */
.pf-fs.ct-schema .ct-hit:disabled{opacity:1}.pf-fs.ct-schema .ct-hit:disabled:not(.ok):not(.bad){color:var(--ink-soft);border-color:var(--line-strong)}
.pf-fs.ct-schema .next-row .btn{scroll-margin-bottom:96px}
@media (max-width:600px){.pf-fs.ct-schema .ct-card-h{margin-bottom:8px;gap:6px}.pf-fs.ct-schema .ct-card-h h2{font-size:var(--fs-17)}.pf-fs.ct-schema .ct-schema-prog>span:not(.ct-dot-step){display:none}
.pf-fs.ct-schema .ct-stage{gap:8px}.pf-fs.ct-schema .ct-fig{padding:4px}.pf-fs.ct-schema .ct-fig svg{max-height:min(200px,28vh);width:auto;max-width:100%;display:block;margin:0 auto}
.pf-fs.ct-schema .ct-3d-grid:not(.duo) .ct-3d-stage{height:min(190px,28vh);margin:0 auto}.pf-fs.ct-schema .ct-3d-hint{margin-top:0}
.pf-fs.ct-schema .ct-schema-q{font-size:var(--fs-17);margin:0 0 6px}.pf-fs.ct-schema .ct-hit-row{margin:6px 0}
.pf-fs.ct-schema .feedback,.pf-fs.ct-schema .ct-cool{margin-top:6px!important;padding:8px 12px;font-size:var(--fs-15)}.pf-fs.ct-schema .next-row{margin-top:8px}}`;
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
/* 몇 문제 가운데 몇 번째(화면 없음): 차시 마무리는 엔진이 📍 위치에 적어 둔 값을 읽어요. 없으면 null */
function prog(loc, tab) { const i = loc ? +loc.schemaIdx : 0, n = loc ? +loc.schemaTotal : 0; return tab === 'practice' && n > 0 && i > 0 ? [Math.min(i, n), n] : null; }
function focus(card, at) {
  if (!card || card.closest('.ld') || document.querySelector('.lh-now') || off === card) return;
  off = null; css();
  document.querySelectorAll('.pf-fs').forEach(c => { if (c !== card) unfocus(c); });
  const fresh = !card.classList.contains('pf-fs');
  card.classList.add('pf-fs');
  let bar = card.querySelector(':scope > .pf-top');
  if (!bar) {
    const L = LESSONS.find(l => l.id === at.lid), me = typeof DB === 'object' && DB ? /** @type {any} */ (DB)._me : null;
    bar = document.createElement('div'); bar.className = 'pf-top';
    bar.innerHTML = `<button type="button" class="pf-back" aria-label="차시 화면으로 돌아가기">‹</button><div class="pf-tt"></div><div class="pf-pts">⭐ ${(me && +me.pts) || 0}</div>`;
    /** @type {any} */ (bar.querySelector('.pf-tt')).textContent = `${L ? L.title : ''} · ${TAB[at.tab]}`;
    /** @type {any} */ (bar.querySelector('.pf-back')).onclick = () => { off = card; unfocus(card); };
    card.prepend(bar);
  }
  const P = prog(W.HG_LOC && typeof W.HG_LOC.get === 'function' ? W.HG_LOC.get() : null, at.tab), key = P ? P.join('/') : '';
  let pg = card.querySelector(':scope > .pf-prog');
  if (!P) { if (pg) pg.remove(); }
  else if (!pg || pg.dataset.k !== key) {
    if (!pg) { pg = document.createElement('div'); pg.className = 'pf-prog'; bar.after(pg); }
    pg.dataset.k = key; pg.setAttribute('role', 'img'); pg.setAttribute('aria-label', `${P[1]}문제 가운데 ${P[0]}번째`);
    pg.innerHTML = `<div><i style="width:${Math.round(100 * (P[0] - 1) / P[1])}%"></i></div><span>${P[0]} / ${P[1]}</span>`;
  }
  if (fresh) card.scrollTop = 0;
}
function after(root) {
  if (!root || !root.closest || root.closest('.ld')) return;
  /* 틀린 보기는 그 자리에 남겨요(공용 화면은 흔들기만 해요) */
  if (!root.dataset.pfW) { root.dataset.pfW = '1'; root.addEventListener('click', e => { const t = /** @type {any} */ (e.target), b = t && t.closest ? t.closest('.choices button') : null; if (b && b.classList.contains('shake')) { b.classList.add('pf-wrong'); b.disabled = true; } }); }
  const at = where(location.hash, typeof LESSONS !== 'undefined' ? LESSONS : []);
  if (at) focus(root.closest('.ct-card'), at);
}
/* 공용 문제 화면을 쓰지 않는 카드(🌱 구별하기 · 🌱 차시 마무리): 화면에 나타나면 같은 집중 화면으로 */
function scan() {
  const at = where(location.hash, typeof LESSONS !== 'undefined' ? LESSONS : []); if (!at) return;
  const c = document.querySelector('#app .ct-card.ct-rapid, #app .ct-card.ct-schema, #app .ct-card:has(.ct-schema-q)'); if (c) focus(c, at);
}
let queued = false;
function watch() {
  const app = document.getElementById('app'); if (!app || typeof MutationObserver !== 'function') return;
  new MutationObserver(() => { if (queued) return; queued = true; setTimeout(() => { queued = false; try { scan(); } catch (e) {} }, 0); }).observe(app, { childList: true, subtree: true });
}
function wrap() {
  if (typeof W.renderProblem !== 'function' || W.renderProblem._hgPf) return;
  const orig = W.renderProblem;
  const f = function () { const r = orig.apply(this, arguments); try { after(arguments[0]); } catch (e) { if (typeof console === 'object') console.error('[HG_PFOCUS]', e); } return r; };
  f._hgPf = 1; W.renderProblem = f;   /* 맨 바깥 function 선언은 window 속성이라 엔진 안의 호출까지 바뀌어요 */
}
css(); wrap(); watch();   /* [T148] 떠 있는 버튼 자리 · 키패드 모양은 계단 집중 화면도 같이 써서 처음부터 넣어요 */
if (typeof addEventListener === 'function') addEventListener('hashchange', () => { off = null; document.querySelectorAll('.pf-fs').forEach(unfocus); });
W.HG_PFOCUS = { where, prog, after, unfocus };
})();
