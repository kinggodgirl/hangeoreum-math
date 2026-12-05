/* [T124] 오프라인 저장은 '새 판 먼저': 인터넷이 되면 늘 서버에서 받고, 안 될 때만 저장한 것. 같은 사이트 GET만 */
export default function ({ read }) {
  const E = [], sw = read('sw.js'), js = read('js/09s-pwa.js'), mf = JSON.parse(read('manifest.webmanifest'));
  const iTry = sw.indexOf('await fetch(r'), iHit = sw.indexOf('c.match(r');
  if (iTry < 0 || iHit < 0 || iTry > iHit) E.push('sw.js: 서버에서 먼저 받고(fetch), 실패했을 때만 저장한 것(match)');
  if (!/r\.method !== 'GET'\) return;/.test(sw) || !/u\.origin !== self\.location\.origin\) return;/.test(sw)) E.push('sw.js: 같은 사이트의 GET 요청만 다뤄요(서버 기록 · 다른 사이트는 손대지 않아요)');
  if (!/skipWaiting/.test(sw) || !/clients\.claim/.test(sw)) E.push('sw.js: 새 판이 바로 자리 잡게(skipWaiting · clients.claim)');
  if (!/register\('sw\.js'\)/.test(js) || !/beforeinstallprompt/.test(js)) E.push('js/09s-pwa.js: 등록 · 설치 버튼');
  if (mf.display !== 'standalone' || !Array.isArray(mf.icons) || mf.icons.length < 2) E.push('manifest.webmanifest: 설치 정보');
  return E;
}
