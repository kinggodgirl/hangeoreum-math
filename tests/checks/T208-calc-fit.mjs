/* [T208] 칸 화면 360px 한 화면 맞춤 · svgGroups 캡션 잘림 방지 */
export default function ({ sandbox, vm, read }) {
  const E = [];
  const w = vm.runInContext(`(() => {
    const s = svgGroups(12, 3, 0, '12개를 3묶음으로 똑같이');
    const m = /viewBox="0 0 (\\d+) \\d+"/.exec(s);
    return m ? +m[1] : 0;
  })()`, sandbox);
  if (w < 180) E.push(`svgGroups 긴 캡션의 viewBox 폭이 좁아 글자가 잘려요(${w}px)`);

  const drill = read('js/05-calc-drill.js');
  const vt = drill.slice(drill.indexOf('function viewCalcTopic('), drill.indexOf('function calcNextNudge('));
  const iRoad = vt.indexOf('class="croad"');
  const iMeta = vt.indexOf('class="cmeta-fold"');
  if (iRoad < 0 || iMeta < 0 || iRoad > iMeta) E.push('칸 화면은 할 일 로드맵(.croad)이 위치·다른 칸 접힘(.cmeta-fold)보다 위에 있어야 해요(규칙 2)');
  return E;
}
