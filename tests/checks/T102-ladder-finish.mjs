// [T102] 계단 마무리 일: [복습 추천]을 목표 꼴로 · 교사 화면 계단 기록 · 마무리 제목 · 바탕 다지기에서 돌아가기
export default function ({ sandbox, read, T }) {
  const E = [];
  const H = sandbox.HG_LADDER;
  if (!H || typeof H.revKey !== 'function') return ['HG_LADDER.revKey가 없어요 — js/02l-ladder.js'];
  // 1) 복습 추천에 낼 생성기
  if (H.revKey('prop', 1) !== 'ld_prop_1_mix' || H.revKey('prop', 2) !== 'ld_prop_2_mix') E.push('정비례 유형 1·2의 복습은 목표 꼴(mix)');
  if (H.revKey('cent', 1) !== '' || H.revKey('cent', 4) !== '' || H.revKey('poly', 1) !== '' || H.revKey('없는차시', 1) !== '') E.push("mix:false이거나 계단이 없으면 ''(예전 생성기 그대로)");
  for (let seed = 1; seed <= 100; seed++) {
    const P = T.GEN.ld_prop_2_mix(seed);
    if (!P.finalQ || !(P.steps[P.steps.length - 1].ans > 0)) { E.push(`ld_prop_2_mix(seed ${seed}): 단계 없이 풀 마지막 물음(finalQ)이 있어야 해요`); break; }
  }
  const eng = read('js/02t-track-engine.js');
  if (!/HG_LADDER\.revKey\(d\.lid,d\.tyNo\)/.test(eng)) E.push('엔진 buildDailyRevQueue에 HG_LADDER.revKey 끼울 자리가 있어야 해요');
  if (!/items\.length>TL\.length/.test(eng)) E.push('마무리 제목: 문제 수가 유형 수보다 많으면 문제 수로');
  // 2) 교사 화면용 모으기
  const S = [
    { sid: 'a', data: { prop: { ld: { 1: { st: 3, done: 'l', h: 2 }, 2: { st: 0, done: 'd' } } }, _me: { ld: { 1: { h: 9 } } } } },
    { sid: 'b', data: { cent: { ld: { 1: { st: 2, h: 1 }, 3: { st: 0 } } } } },
    { sid: 'c', data: {} }, { sid: 'd' },
  ];
  const C = H.collectAll(S);
  if (C.direct !== 1 || C.ladder !== 1) E.push(`collectAll: 직행 1 · 계단 1이어야 해요(${C.direct} · ${C.ladder})`);
  if (C.help.length !== 2 || C.help[0].s.sid !== 'a' || C.help[0].h !== 2) E.push('collectAll: 계산 도움은 많이 누른 순, 밑줄(_)로 시작하는 칸은 보지 않아요');
  if (C.mid.length !== 1 || C.mid[0].s.sid !== 'b' || C.mid[0].st !== 2) E.push('collectAll: 계단을 밟는 중 = 끝내지 않았고 예제 칸 이상');
  const html = H.teacherHTML(S, s => '<' + s.sid + '>');
  if (!/&lt;a&gt;/.test(html) || /<a>/.test(html) || !/유형 익히기 계단/.test(html)) E.push('teacherHTML: 이름은 안전하게 바꿔서(esc) 보여 줘요');
  if (H.teacherHTML([{ sid: 'c', data: {} }]) !== '') E.push("teacherHTML: 기록이 없으면 ''");
  if (!/HG_LADDER|LD\.teacherHTML/.test(read('js/03j-teacher-judge.js'))) E.push('교사 화면 걸음 판정 상자에 계단 기록을 붙여요');
  // 3) 바탕 다지기에서 돌아가기
  const base = read('js/02b-base.js');
  if (!/← 하던 공부로 돌아가기/.test(base) || !/last\.tab/.test(base)) E.push('바탕 다지기 머리에 하던 탭으로 돌아가는 버튼');
  return E;
}
