/* [T118] 🧪 테스트 도구: 테스트 계정에서만 기록을 되돌려요. 되돌린 칸은 서버와 합쳐도 이 기기 값(HG_JUMP.holdKeys) */
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_TEST, s = read('js/09t-test-tools.js'), j = read('js/09j-jump.js');
  if (!H) return ['HG_TEST가 없어요(js/09t-test-tools.js)'];
  if (!Array.isArray(H.ACTS) || !H.ACTS.every(a => a.id && a.label && typeof a.keys === 'function')) E.push('되돌리기 목록(ACTS) 모양');
  if (!/function undo\(id\) \{[\s\S]*?!isTest\(\)\) return \[\];/.test(s)) E.push('undo는 테스트 계정이 아니면 아무것도 하지 않아요');
  if (H.undo('drev').length) E.push('테스트 계정이 아닌 검사 환경에서는 undo가 빈 배열');
  /* [T123] 상태 불러오기 · 날짜 넘기기 */
  const mk = id => H.PRESETS.find(x => x.id === id).make([1, 2], '2026-12-05');
  if (mk('mid').trackDone || Object.keys(mk('mid').tyS).length !== 1 || mk('fin').trackDone || Object.keys(mk('fin').tyS).length !== 2 || mk('done').trackDone !== 2) E.push('상태 불러오기(PRESETS) 모양');
  if (H.PRESETS.some(x => !x.make([1], 'd').tday)) E.push('상태 불러오기는 새 엔진 기록 표시(tday)를 남겨요(완료 규칙 T121)');
  if (H.preset('done') !== null) E.push('테스트 계정이 아닌 검사 환경에서는 preset이 아무것도 하지 않아요');
  if (!/!isTest\(\) \? orig\(d\)/.test(s)) E.push('날짜 넘기기는 테스트 계정에서만');
  if (!/const show = isTest\(\)/.test(s)) E.push('🧪 버튼은 테스트 계정에만');
  for (const k of ['holdKeys', 'snapKeys()', 'restoreKeys(hk)']) if (!j.includes(k)) E.push(`바로 가기 파일에 ${k} 가 없어요`);
  const css = (s.match(/const CSS = `([\s\S]*?)`;/) || [])[1] || '';
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('테스트 도구 스타일에 색을 직접 적지 않아요(var(--…))');
  return E;
}
