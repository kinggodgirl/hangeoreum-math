/* [T124] 한 걸음 수학 오프라인 저장(서비스 워커).
 * 방식 = '새 판 먼저': 인터넷이 되면 늘 서버에서 새로 받고(받은 것은 저장), 안 될 때만 저장해 둔 것을 써요.
 * 그래서 새로 올린 것은 지금처럼 새로고침하면 바로 보여요. 같은 사이트의 GET 요청만 다뤄요(서버 기록 · 다른 사이트는 손대지 않아요). */
const CACHE = 'hg-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(r, { cache: 'no-cache' });
      if (res && res.ok && res.type === 'basic') c.put(r, res.clone());
      return res;
    } catch (err) {
      const hit = await c.match(r, { ignoreSearch: r.mode === 'navigate' }) || (r.mode === 'navigate' ? await c.match('./') || await c.match('index.html') : null);
      if (hit) return hit;
      throw err;
    }
  })());
});
