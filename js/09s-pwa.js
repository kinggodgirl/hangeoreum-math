/* ───────── [T124] 앱으로 설치 · 오프라인 저장 HG_PWA ─────────
 * - 오프라인 저장(sw.js)을 켜요. 방식은 '새 판 먼저'라서 인터넷이 되면 늘 새로 받아요.
 * - 안드로이드 크롬 등에서 설치할 수 있을 때, 홈(큰 칸 다섯 개) 밑에 '앱으로 설치하기' 버튼을 보여 줘요.
 *   아이폰은 버튼을 띄울 수 없어요(사파리 공유 → '홈 화면에 추가').
 * - refresh(): 저장해 둔 것을 지우고 새로 받아요(🧪 테스트 도구에서 써요). */
(() => {
const W = /** @type {any} */ (window);
let ask = null;   /* 브라우저가 준 '설치할 수 있어요' 신호 */
const can = () => typeof navigator === 'object' && 'serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname));
function start() { if (!can()) return; try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
function button(root) {
  const hub = root && root.querySelector ? root.querySelector('.h2-hub') : null;
  if (!hub) return;
  let b = hub.querySelector('.pwa-btn');
  if (!ask) { if (b) b.remove(); return; }
  if (b) return;
  b = document.createElement('button'); b.type = 'button'; b.className = 'h2-more pwa-btn'; b.textContent = '📲 앱으로 설치하기 (홈 화면에 아이콘이 생겨요)';
  b.onclick = async () => { const a = ask; if (!a) return; ask = null; try { a.prompt(); await a.userChoice; } catch (e) {} b.remove(); };
  hub.appendChild(b);
}
async function refresh() {
  try { if (typeof caches === 'object') for (const k of await caches.keys()) await caches.delete(k); } catch (e) {}
  try { if (can()) { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); } } catch (e) {}
  location.replace(location.pathname + '?r=' + Date.now() + location.hash);
}
if (typeof addEventListener === 'function') {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; button(document.getElementById('app')); });
  addEventListener('appinstalled', () => { ask = null; button(document.getElementById('app')); });
  addEventListener('load', start);
}
if (W.HG_HOOKS) W.HG_HOOKS.on('home', a => button(a || document.getElementById('app')), 70);
W.HG_PWA = { can, refresh, button };
})();
