/* [T283] 혼자 계산만 하는 학생의 이음매: ① 추천 칸이 다 비면 '다음에 배울 칸'(총정리 2-3 라 6번) ② 오늘의 계산 끝 화면의 주 단추가 집중할 칸 연습(2-4 가) */
export default function ({ sandbox, vm, read }) {
  const E = [];
  const r = JSON.parse(vm.runInContext(`(()=>{
    const ORD=calcMapOrder(CALC_PATHS,id=>(CALC_PRE[id]||[]));
    const pick=(done,ok,star)=>calcNextPick(ORD,()=>true,id=>done.includes(id),id=>ok.includes(id),id=>(CALC_PRE[id]||[]),id=>star.includes(id));
    const T=id=>({id,nm:id});
    return JSON.stringify({
      first: pick([],[],[]),
      skipOk: pick([],['place','add'],[]),
      all: pick(ORD,[],ORD),
      known: ORD.length===CALC_PATHS.flatMap(p=>p.ids).length&&ORD.every(id=>CALC.some(t=>t.id===id)),
      preFirst: ORD.every((id,i)=>(CALC_PRE[id]||[]).every(p=>ORD.indexOf(p)<i)),
      head: ORD.slice(0,4).join(','),
      btnNone: drillNextCell(null,null),
      btnLesson: drillNextCell(T('zz'),{id:'prop'}),
      btnGo: (drillNextCell(T('zz'),null)||{}).id
    });
  })()`, sandbox));
  if (r.first !== 'place') E.push(`아무것도 안 한 학생의 다음 칸은 연결맵 맨 위 칸이어야 해요(${r.first})`);
  if (r.skipOk !== 'add2') E.push(`시작점 찾기에서 맞힌 칸은 건너뛰고 그 아래 칸으로 가야 해요(${r.skipOk})`);
  if (r.all !== null) E.push('다 익히면 다음 칸이 없어야 해요');
  if (!r.known) E.push('다음 칸 순서는 연결맵의 모든 칸을 한 번씩 담아야 해요');
  if (!r.preFirst) E.push('다음 칸 순서에서 바탕 칸이 늘 먼저 와야 해요(연결맵 위 → 아래)');
  if (r.head !== 'place,add,add2,facts') E.push(`연결맵 순서의 앞머리가 달라졌어요(${r.head})`);
  if (/CALC_NEXT/.test(read('js/05-calc-list.js'))) E.push('다음 칸 순서를 따로 적지 않아요. 연결맵(HG_CALCMAP)에서 만들어요');
  if (r.btnNone !== null || r.btnLesson !== null) E.push('집중할 칸이 없거나 차시에서 온 학생에게는 칸 연습 단추를 내지 않아요');
  if (r.btnGo !== 'zz') E.push('집중할 칸을 다 못 익혔으면 끝 화면에서 그 칸 연습으로 이어져야 해요');
  const drill = read('js/05-calc-drill.js');
  const end = drill.slice(drill.indexOf('drillNextCell(focus,calcFromLesson())'), drill.indexOf('const CALC_FOR='));
  if ((end.match(/btn\$\{go\?'':' primary'\} dAgain|btn primary dCell/g) || []).length !== 2) E.push('끝 화면의 주 단추는 하나여야 해요(칸 연습이 있으면 한 번 더는 보통 단추)');
  return E;
}
