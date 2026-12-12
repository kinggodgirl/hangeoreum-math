/* [T225] ? 둘러보기는 중요한 것만(선생님 2026-12-12 "각 페이지마다 모든 버튼을 다 설명하려고 해"):
   화면마다 '여기서 무엇을 누르면 공부가 이어지는지'만, 많아야 네 줄(그때 화면에 보이는 것은 두세 개). 뒤로 · 포인트 · 키패드처럼 보면 아는 것은 넣지 않아요. */
export default function ({ vm, sandbox }) {
  const E = [];
  const r = JSON.parse(vm.runInContext(`JSON.stringify(Object.keys(HG_TOUR._screens).map(k=>[k,HG_TOUR._screens[k]().map(s=>[String(s.sel),s.t,s.s])]))`, sandbox));
  let all = 0;
  for (const [k, list] of r) {
    all += list.length;
    if (list.length > 4) E.push(`${k}: 둘러보기 줄이 ${list.length}개예요. 꼭 눌러야 할 것만 남겨요(많아야 4)`);
    for (const [sel, t, s] of list) {
      if (/#mePill|header \.brand|#crumbs|\.keys|\.owl-dot|#owlSay|#whoChip/.test(sel)) E.push(`${k} '${t}': 보면 아는 것(뒤로 · 포인트 · 키패드 · 점 · 듣기)은 둘러보기에 넣지 않아요`);
      if (s.replace(/<[^>]+>/g, '').length > 24) E.push(`${k} '${t}': 한마디가 길어요(24자 안)`);
    }
  }
  if (all > 30) E.push(`둘러보기 줄이 모두 ${all}개예요(30개 안). 새 버튼마다 한 줄씩 더하지 않아요`);
  return E;
}
