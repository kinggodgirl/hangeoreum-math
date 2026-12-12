/* ───────── 공용 화면 조각 HG_UI (T80) ─────────
 * 새 화면을 만들 때 단추·카드·안내 글·위치 줄을 같은 모양으로 쓰는 작은 함수예요.
 * 모두 HTML 글자를 돌려줘요(지금 화면 코드가 쓰는 class 그대로). 모양은 CSS(tokens.css·styles.css)가 정해요.
 *   HG_UI.btn('다음', {kind:'primary', cls:'goNext'})  → <button class="btn primary goNext">다음</button>
 *   HG_UI.card(안쪽HTML, {cls:'my-card'})               → <div class="card panel my-card">…</div>
 *   HG_UI.muted('안내 글')                             → <p class="muted">안내 글</p>
 *   HG_UI.chip('복습')                                 → <span class="chip">복습</span>
 *   HG_UI.crumbs(['교사 화면','#teacher'], '1학년 2반')   → 화면 위 위치 줄(› 교사 화면 › 1학년 2반)
 *   HG_UI.esc(학생이 쓴 글)                             → < > & " ' 를 안전하게
 *   HG_UI.C.ask                                        → '#bf5500' (SVG 칠하기용 색, tokens.css와 같은 값)
 * 예전 화면 코드는 그대로 두고, 새로 만들거나 고치는 곳부터 써요.
 */
(() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const cls = (...a) => a.filter(Boolean).join(' ');
  const attrs = o => Object.entries(o || {}).map(([k, v]) => v === true ? ' ' + k : (v === false || v == null) ? '' : ` ${k}="${esc(v)}"`).join('');
  /* 색: tokens.css의 :root와 같은 값. SVG fill·stroke처럼 var()를 못 쓰는 곳에서 써요 */
  const C = Object.freeze({
    ink: '#1d2640', inkSoft: '#5a6377', line: '#d8dce4', paper: '#f6f7f3',
    accent: '#2a4d9e', given: '#2a4d9e', ask: '#bf5500', hi: '#ffe680',
    ok: '#2b7a4b', bad: '#b42335',
  });
  /** @param {string} html @param {{kind?:'primary'|'ghost'|'', cls?:string, attrs?:Object}} [o] */
  const btn = (html, o = {}) => `<button class="${cls('btn', o.kind, o.cls)}"${attrs(o.attrs)}>${html}</button>`;
  /** @param {string} html @param {{cls?:string, attrs?:Object}} [o] */
  const card = (html, o = {}) => `<div class="${cls('card panel', o.cls)}"${attrs(o.attrs)}>${html}</div>`;
  const muted = (html, c) => `<p class="${cls('muted', c)}">${html}</p>`;
  const chip = (html, c) => `<span class="${cls('chip', c)}">${html}</span>`;
  /* 위치 줄: 문자열은 지금 화면 이름, [이름, '#주소']는 눌러서 가는 칸. 화면에 바로 넣어요 */
  const crumbsHTML = (...parts) => parts.map(p => '<span class="sep">›</span>' + (Array.isArray(p) ? `<a href="${esc(p[1])}">${p[0]}</a>` : `<span>${p}</span>`)).join('');
  const crumbs = (...parts) => { const h = crumbsHTML(...parts); const n = typeof document !== 'undefined' && document.getElementById('crumbs'); if (n) n.innerHTML = h; return h; };
  window.HG_UI = Object.freeze({ C, esc, btn, card, muted, chip, crumbs, crumbsHTML });
})();
