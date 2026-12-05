/* [T115] 홈 정리: 화면만 다듬어요(끼울 자리 60번, viewHome을 덮어쓰지 않아요). 색은 var(--…)만 */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_HOME2, s = read('js/09n-home-tidy.js'), css = (s.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (!H) return ['HG_HOME2가 없어요(js/09n-home-tidy.js)'];
  if (String(H.count('위에서부터 하나씩 해 봐요 · 1/3')) !== '1,3' || H.count('아직 없어요') || String(H.count('· 5/2')) !== '2,2') E.push('길잡이 진행 수 읽기(count)');
  if (/#[0-9a-fA-F]{3,6}\b/.test(css.replace(/#guide/g, ''))) E.push('홈 정리 스타일에 색을 직접 적지 않아요(var(--…))');
  if (!/HG_HOOKS\.on\('home'[^\n]*, 60\)/.test(s)) E.push("홈 끼울 자리 60번(다른 것들이 다 그린 뒤)에 등록해요");
  if (/viewHome\s*=/.test(s) || /\bDB\b/.test(s)) E.push('viewHome을 덮어쓰거나 기록(DB)을 건드리지 않아요');
  return E;
}
