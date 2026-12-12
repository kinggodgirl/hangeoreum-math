/* [T151] 📍 위치 복사: 최근 누른 단추 · 최근 오류 · 열린 칸. 테스트 계정에서만 모으고, 학생 신고(짧은 판)에는 넣지 않아요 */
export default function ({ vm, sandbox, read }) {
  const E = [], L = sandbox.HG_LOC, s = read('js/09-debug-loc.js');
  if (!L || typeof L.onErr !== 'function' || typeof L.taps !== 'function') return ['HG_LOC.onErr · taps가 없어요(js/09-debug-loc.js)'];
  if (!/function onTap\(ev\)\{\s*try\{\s*if\(!isTestAccount\(\)\)return;/.test(s)) E.push('누른 단추 기록은 테스트 계정에서만');
  if (!/function onErr\(msg,src\)\{\s*try\{\s*if\(!isTestAccount\(\)\)return;/.test(s)) E.push('오류 기록은 테스트 계정에서만');
  vm.runInContext('AUTH=null;', sandbox);
  L.onErr('학생 오류', '');
  if (L.errs().length) E.push('테스트 계정이 아니면 오류를 모으지 않아요');
  vm.runInContext('AUTH={role:"student",token:"t",sid:"1-20-50",grade:1,klass:20,num:50};', sandbox);
  L.onErr('x is not defined', 'https://a/js/02t-track-engine.js:12'); L.onErr('x is not defined', 'https://a/js/02t-track-engine.js:12');
  const er = L.errs();
  if (er.length !== 1 || er[0].n !== 2 || !er[0].m.includes('js/02t-track-engine.js:12')) E.push('같은 오류는 한 줄로 묶고 파일:줄을 남겨요 ' + JSON.stringify(er));
  const full = L.format({ blank: true }), short = L.format({ compact: true });
  if (!full.includes('• 최근 오류: ') || !full.includes('x is not defined')) E.push('위치 복사에 최근 오류가 들어가요');
  if (/최근 (오류|누른 것)/.test(short)) E.push('학생 신고(짧은 판, 400자)에는 넣지 않아요');
  /* 콕 집어 신고: 본 것·바꿀 점이 맨 위, 그다음 콕 집은 곳, 그다음 화면 */
  const pk = L.format({ blank: true, pick: ['• 글: "콕"'] }).split('\n');
  const at = t => pk.findIndex(x => x.startsWith(t));
  if (!(at('• 본 것') === 1 && at('• 바꿀 점') === 2 && at('— 콕 집은 곳 —') === 3 && at('• 글: "콕"') === 4 && at('— 화면 —') === 5 && at('• 계정/주소') > 5)) E.push('콕 집어 신고 순서: 본 것 · 바꿀 점 · 콕 집은 곳 · 화면 ' + JSON.stringify(pk.slice(0, 7)));
  if (typeof L.describe !== 'function' || typeof L.pickStart !== 'function') E.push('HG_LOC.describe · pickStart가 없어요');
  if (!/ev\.stopPropagation\(\);[^\n]*\n\s*if\(ev\.type!=='click'\)return;\n\s*ev\.preventDefault\(\);/.test(s)) E.push('콕 집기는 click만 막아요(touch를 막으면 휴대폰에서 click이 안 생겨요)');
  const css = (s.match(/st\.textContent=`([\s\S]*?)`;/) || [])[1] || '';
  if (/#[0-9a-fA-F]{3,6}\b/.test(css)) E.push('📍 스타일에 색을 직접 적지 않아요(var(--…))');
  vm.runInContext('AUTH=null;', sandbox);
  return E;
}
