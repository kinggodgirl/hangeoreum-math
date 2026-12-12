/* [T209] 모바일 10분 HTTP 캐시로 옛 JS·CSS가 남는 것 방지(배포 시각 ?v= 부착 + sw 오프라인 ignoreSearch) */
export default function ({ read }) {
  const E = [], html = read('index.html'), sw = read('sw.js'), pwa = read('js/09s-pwa.js');
  if (!/Date\.parse\(document\.lastModified\)[\s\S]*link\[rel="stylesheet"\]/.test(html)) E.push('index.html: 로컬 CSS에 배포 시각(?v=)을 붙여 10분 HTTP 캐시를 피해요');
  if (!/Date\.parse\(document\.lastModified\)[\s\S]*HG_MANIFEST\.scripts\.forEach/.test(html)) E.push('index.html: HG_MANIFEST.scripts에 배포 시각(?v=)을 붙여 옛 JS 캐시가 남지 않게 해요');
  if (!/c\.match\(r,\s*\{\s*ignoreSearch:\s*true\s*\}/.test(sw)) E.push('sw.js: 오프라인 fallback에 ignoreSearch: true로 ?v= 캐시도 찾게 해요');
  if (!/location\.replace\(/.test(pwa)) E.push('js/09s-pwa.js: refresh()가 쿼리 갱신으로 index.html 캐시까지 우회하게 해요');
  return E;
}
