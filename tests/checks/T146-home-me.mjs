/* [T146] 홈 · 단원 · 내 기록 정리: 다음 차시 고르는 규칙(화면 없음), 배지 나누기, 화면 규칙 12(opacity로 흐리게 하지 않기 · 색은 var(--…)) */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_HOME2, M = sandbox.HG_ME2;
  if (!H || typeof H.nextIn !== 'function') return ['HG_HOME2.nextIn이 없어요(js/09n-home-tidy.js)'];
  if (!M || typeof M.split !== 'function') return ['HG_ME2가 없어요(js/09e-me-tidy.js)'];
  const ids = ['a', 'b', 'c', 'd'];
  const same = (got, want, what) => { if (got !== want) E.push(`${what}: ${got} (기대: ${want})`); };
  same(H.nextIn(ids, ['a'], 'c', ['b']), 'c', '길잡이가 권하는 차시가 이 단원에 있으면 그것(홈 · 길잡이와 같은 차시)');
  same(H.nextIn(ids, ['a'], 'zz', ['c']), 'c', '길잡이 차시가 다른 단원이면 하다 만 차시');
  same(H.nextIn(ids, ['a', 'b'], 'a', []), 'c', '끝낸 차시는 다시 고르지 않아요');
  same(H.nextIn(ids, ids, 'a', []), '', '다 끝냈으면 고르지 않아요');
  const S = M.split([{ on: true }, { on: false }, { on: false }]);
  same(`${S.on.length}/${S.off.length}`, '1/2', '배지 나누기(받은 것 / 못 받은 것)');
  const me = read('js/09e-me-tidy.js'), css = (me.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('내 기록 정리 스타일에 색을 직접 적지 않아요(var(--…))');
  if (/opacity\s*:\s*\.\d/.test(css)) E.push('글자를 opacity로 흐리게 하지 않아요(규칙 12)');
  if (!/HG_HOOKS\.on\('me'[^\n]*, 90\)/.test(me)) E.push('내 기록 끼울 자리 90번(다른 것들이 다 그린 뒤)에 등록해요');
  if (/viewMe\s*=/.test(me) || /\bDB\b/.test(me)) E.push('viewMe를 덮어쓰거나 기록(DB)을 건드리지 않아요');
  return E;
}
