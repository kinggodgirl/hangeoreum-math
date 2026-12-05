/* [T118] 🧪 테스트 도구: 테스트 계정에서만 기록을 되돌려요. 되돌린 칸은 서버와 합쳐도 이 기기 값(HG_JUMP.holdKeys) */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_TEST, s = read('js/09t-test-tools.js'), j = read('js/09j-jump.js');
  if (!H) return ['HG_TEST가 없어요(js/09t-test-tools.js)'];
  if (!Array.isArray(H.ACTS) || !H.ACTS.every(a => a.id && a.label && typeof a.keys === 'function')) E.push('되돌리기 목록(ACTS) 모양');
  if (!/function undo\(id\) \{[\s\S]*?!isTest\(\)\) return \[\];/.test(s)) E.push('undo는 테스트 계정이 아니면 아무것도 하지 않아요');
  if (H.undo('drev').length) E.push('테스트 계정이 아닌 검사 환경에서는 undo가 빈 배열');
  if (!/const show = isTest\(\)/.test(s)) E.push('🧪 버튼은 테스트 계정에만');
  for (const k of ['holdKeys', 'snapKeys()', 'restoreKeys(hk)']) if (!j.includes(k)) E.push(`바로 가기 파일에 ${k} 가 없어요`);
  const css = (s.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('테스트 도구 스타일에 색을 직접 적지 않아요(var(--…))');
  return E;
}
