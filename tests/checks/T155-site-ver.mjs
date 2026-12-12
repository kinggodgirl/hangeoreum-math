/* [T155] 지금 보는 판: 받은 시각(Last-Modified)과 GitHub Pages 배포 기록을 맞춰 PR 번호를 읽어요. 테스트 계정만 */
export default function ({ sandbox, read }) {
  const E = [], L = sandbox.HG_LOC, s = read('js/09-debug-loc.js');
  if (!L || typeof L.pickVer !== 'function' || typeof L.prOf !== 'function') return ['HG_LOC.pickVer · prOf가 없어요(js/09-debug-loc.js)'];
  const p = L.prOf('[T152] 📍 신고 버튼을 다시 왼쪽 아래로 (#186)\n\n본문 #12');
  if (p.pr !== 186 || p.t !== 'T152' || /#186/.test(p.title)) E.push('커밋 제목에서 (#PR) · [Txx] 읽기 ' + JSON.stringify(p));
  const deps = [{ sha: 'c3', created_at: '2026-12-12T07:51:27Z' }, { sha: 'b2', created_at: '2026-12-12T07:36:32Z' }, { sha: 'a1', created_at: '2026-12-12T03:27:31Z' }];
  const at = t => Date.parse(t);
  let r = L.pickVer(deps, at('2026-12-12T07:36:40Z'));
  if (!r.me || r.me.sha !== 'b2' || !r.old || r.top.sha !== 'c3') E.push('받은 시각 뒤에 배포가 또 있으면 옛 판 ' + JSON.stringify(r));
  r = L.pickVer(deps, at('2026-12-12T08:00:00Z'));
  if (!r.me || r.me.sha !== 'c3' || r.old) E.push('가장 늦은 배포 뒤에 받았으면 최신 판');
  r = L.pickVer(deps, at('2026-12-12T07:51:30Z') - 60e3);
  if (!r.me || r.me.sha !== 'c3') E.push('Last-Modified가 배포 기록보다 조금 이르게 찍혀도(90초) 그 판');
  if (!/async function verLoad\(force\)\{\s*if\(!isTestAccount\(\)/.test(s)) E.push('판 확인은 테스트 계정에서만(GitHub에 묻는 횟수 아끼기)');
  if (!/sessionStorage\.setItem\(KEY/.test(s)) E.push('판 확인 결과는 탭에 잠깐 저장(GitHub 무료 한도 60번/시간)');
  return E;
}
