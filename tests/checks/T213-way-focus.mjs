/* [T213] 생각하는 법 단일 방법 집중 화면(.wfocus) · 보기 3박자 분리(핵심 생각+예시 → 예시 풀이 → 생각 질문) */
export default function ({ sandbox, vm, read }) {
  const E = [];
  const drill = read('js/05-calc-drill.js');
  const vt = drill.slice(drill.indexOf('function viewCalcTopic('), drill.indexOf('function calcNextNudge('));
  if (!/wfocus/.test(vt) || !/wayIdx/.test(vt)) {
    E.push('생각하는 법 항목을 누르면 해당 방법 하나만 집중해서 보여 주는 화면(.wfocus)으로 전환해야 해요');
  }

  const keys = read('js/05-calc-keys.js');
  const wf = keys.slice(keys.indexOf('function wayFlow('));
  if (!/function seeIdea\b/.test(wf) || !/function seeSteps\b/.test(wf) || !/function seeWhy\b/.test(wf)) {
    E.push('wayFlow의 보기는 핵심 생각(seeIdea) · 예시 풀이(seeSteps) · 생각 질문(seeWhy)으로 한 박자씩 나누어야 해요');
  }
  if (!/풀이 보기/.test(wf) || !/생각 질문/.test(wf)) {
    E.push('보기 단계에서 풀이 보기 → 생각 질문으로 넘기는 다음 버튼이 있어야 해요');
  }
  if (!/waySit/.test(wf) || /sayBtn\(/.test(wf)) {
    E.push('핵심 생각은 문제 상황 칩(.waySit)으로 강조하고 생각하는 법에는 듣기 버튼을 두지 않아요');
  }
  if (/kSay|dSay/.test(drill)) {
    E.push('기초 연산 화면(핵심 낱말 · 연습 · 오늘의 계산)에는 듣기 버튼을 두지 않아요');
  }
  if (/k:\s*'key'/.test(vt) || !/ppanel-goal/.test(vt) || !/calcStop/.test(vt)) {
    E.push('칸 화면은 생각하는 법 → 연습 2단계 로드맵이고, 연습 설정에 별 목표(.ppanel-goal)와 풀이 집중 바(calcStop)가 있어야 해요');
  }
  if (!/wayLines/.test(wf) || !/figSol/.test(wf)) {
    E.push('생각하는 법 설명은 문장별 줄바꿈(.wayLines)을 쓰고 예시 풀이에서만 완성 그림(figSol)을 보여 줘야 해요');
  }
  const calc = read('js/05-calc.js');
  if (!/sameAns2/.test(wf) || !/focus:true/.test(wf) || !/sw-focus/.test(calc) || !/swtrail/.test(calc)) {
    E.push('같이·혼자 단계는 한 단계 집중(.sw-focus/.swtrail)과 무지성 답 베끼기 방지(sameAns2)를 써야 해요');
  }
  if (!/wayFig/.test(wf) || !/wayLink/.test(wf) || !/떠올려요/.test(wf)) {
    E.push('같이·혼자 단계에서는 그림 실시간 완성(.wayFig), 연결 확인 식(.wayLink), 혼자 생각 방향 안내(떠올려요)가 있어야 해요');
  }
  const divAskSvg = vm.runInContext(`svgArray(4, 9, { div: 36, ask: true })`, sandbox);
  if (!/\?개/.test(divAskSvg) || !/모두 36개/.test(divAskSvg) || />9개</.test(divAskSvg)) {
    E.push(`나눗셈 문제용 그림(svgArray div+ask)은 전체 36개와 ?개를 보여 주고 정답 9를 미리 적지 않아야 해요`);
  }
  const css = read('styles.css');
  if (!/@keyframes wfade/.test(css) || !/done-fig/.test(wf)) {
    E.push('생각하는 법 단계 전환 애니메이션(@keyframes wfade, done-fig)이 있어야 해요');
  }
  const A = sandbox.HG_AUTO;
  if (!A || A.rule('div', 1).count !== 5 || A.rule('div', 1).need !== 4 || A.rule('div', 3).count !== 8 || A.rule('div', 3).need !== 7) {
    E.push('HG_AUTO.rule은 일반 별 5/4, 마지막 별 8/7이어야 해요');
  }
  const lvLens = JSON.parse(vm.runInContext(`JSON.stringify({
    divr: CALC.find(t=>t.id==='divr').lv.length,
    sub: CALC.find(t=>t.id==='sub').lv.length,
    fracop: CALC.find(t=>t.id==='fracop').lv.length,
    signmul: CALC.find(t=>t.id==='signmul').lv.length
  })`, sandbox));
  if (lvLens.divr !== 2 || lvLens.sub !== 2 || lvLens.fracop !== 2 || lvLens.signmul !== 2) {
    E.push(`단순한 칸(divr·sub·fracop·signmul)은 별 2개여야 해요(${JSON.stringify(lvLens)})`);
  }
  const pn = vm.runInContext(`(()=>{const keep=JSON.stringify(DB);for(const k of Object.keys(DB))delete DB[k];DB._calc={div:{stars:1}};const r=pathNow(['div','divr']);for(const k of Object.keys(DB))delete DB[k];Object.assign(DB,JSON.parse(keep));return r})()`, sandbox);
  if (pn !== 'div') E.push(`별을 다 받지 않은 칸(div ★1/3)은 pathNow에서 계속 남고 넘기지 않아야 해요(${pn})`);
  if (/class="[^"]*calcCnt/.test(vt) || !/autoQuickGo/.test(vt)) {
    E.push('칸 화면은 5/10 선택 버튼(.calcCnt)을 빼고 바로 떠올리기 연습(.autoQuickGo)을 둬야 해요');
  }
  const M = sandbox.HG_MIX;
  if (!M || !Array.isArray(M.PACKS) || M.PACKS.length !== 5) {
    E.push('HG_MIX.PACKS 5개 묶음이 있어야 해요');
  } else {
    for (const p of M.PACKS) {
      const set = M.buildSet(p.id, sandbox.mulberry(7), 6);
      if (!Array.isArray(set) || set.length !== 6) E.push(`HG_MIX(${p.id}): 6문제가 나와야 해요`);
      for (let i = 0; i < set.length; i++) {
        const it = set[i];
        if (!it.q || !it.q.q || it.q.ans == null || !it.method || !Array.isArray(it.pickChoices) || it.pickChoices.length !== 3) {
          E.push(`HG_MIX(${p.id}) #${i + 1}: 문항·정답·3개 선택지가 모두 있어야 해요`);
          break;
        }
        if (i > 0 && it.method.k === set[i - 1].method.k) {
          E.push(`HG_MIX(${p.id}): 같은 방법(${it.method.k})이 연달아 나오면 안 돼요`);
          break;
        }
      }
    }
  }
  const listSrc = read('js/05-calc-list.js');
  if (!/#calc-mix/.test(listSrc) || !/HG_MIX\.ladderRow/.test(listSrc)) {
    E.push('기초 연산 목록(.calc-more #calc-mix)과 갈래 마무리(HG_MIX.ladderRow)가 연결돼야 해요');
  }
  return E;
}
