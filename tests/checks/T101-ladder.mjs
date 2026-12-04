// [T101] 🌿 유형 익히기 계단(목표 문제 → 직행 또는 계단): 규칙, 등록한 문제가 늘 풀리게 만들어지는지, 엔진 연결
export default function ({ sandbox, read, T }) {
  const E = [];
  const H = sandbox.HG_LADDER, S = T.HG_TRACKS.specs, GEN = T.GEN;
  if (!H) return ['HG_LADDER가 없어요 — js/02l-ladder.js'];

  // 1) 규칙(화면 없음)
  const f = () => ({ title: 't', steps: [{ q: 'q', type: 'num', ans: 1, hint: 'h' }] });
  const L1 = { goal: f, ex: f, s2: [f], rev: f }, L2 = { goal: f, ex: f, s2: [f, f], rev: f };
  if (H.ladderOf({ ladder: { 1: L1 } }, 1) !== L1 || H.ladderOf({ ladder: { 1: { goal: f } } }, 1) || H.ladderOf({}, 1)) E.push('ladderOf: 네 칸(goal·ex·s2·rev)이 다 있어야 계단이에요');
  if (H.stages(L1).join() !== 'goal,ex,s20,rev' || H.stages(L2).join() !== 'goal,ex,s20,s21,rev') E.push('stages: 목표 → 예제 → 목표 꼴 → 거꾸로 순서');
  const p = {}, R = H.recOf(p, 1);
  if (R.st !== 0 || H.isDone(p, 1)) E.push('처음에는 목표 문제 칸, 끝내지 않은 상태');
  H.toLadder(R);
  if (R.st !== 1) E.push('단계로 배우기를 누르면 예제 칸으로');
  if (H.advance(R, L2, 'd') !== 's20' || H.advance(R, L2, 'd') !== 's21' || H.advance(R, L2, 'd') !== 'rev' || H.isDone(p, 1)) E.push('예제 → 목표 꼴 가 → 나 → 거꾸로, 거꾸로를 풀기 전에는 끝이 아니에요');
  if (H.advance(R, L2, '2026-12-04') !== 'done' || R.done !== 'l' || !H.isDone(p, 1)) E.push('거꾸로 구하기를 맞혀야 유형 완료(계단)');
  const p2 = {}, R2 = H.recOf(p2, 2);
  if (H.direct(R2, '2026-12-04') !== 'done' || R2.done !== 'd' || R2.st !== 0) E.push('목표 문제를 한 번에 맞히면 직행으로 끝');

  // 2) 등록한 계단 문제
  const okStep = (s, at) => {
    if (!s.q || !s.hint) return `${at}: 단계에 q · hint가 있어야 해요`;
    if (s.type === 'choice') { if (new Set(s.choices).size !== s.choices.length || !s.choices.includes(s.ans)) return `${at}: 보기가 겹치거나 정답이 보기에 없어요`; }
    else if (!['num', 'sn', 'pi'].includes(s.type) || !Number.isFinite(s.ans) || (s.type === 'pi' && !(s.ans > 0 && Number.isInteger(s.ans)))) return `${at}: 답이 수가 아니에요(${s.ans})`;
    else if (s.type === 'num' && !(s.ans > 0 && Number.isInteger(s.ans))) return `${at}: num 답은 자연수여야 해요(${s.ans}). 음수는 sn으로`;
    return '';
  };
  let nLad = 0;
  for (const [lid, sp] of Object.entries(S)) {
    for (const no of Object.keys(sp.ladder || {})) {
      const L = H.ladderOf(sp, no);
      if (!L) { E.push(`${lid} 유형 ${no}: 계단 모양이 달라요(goal · ex · s2[] · rev)`); continue; }
      if (!(T.PTYPES[lid] || []).some(t => String(t.no) === String(no))) E.push(`${lid} 유형 ${no}: 그런 유형이 없어요`);
      nLad++;
      for (const st of H.stages(L).concat(['mix'])) {
        const k = H.key(lid, no, st);
        if (typeof GEN[k] !== 'function') { E.push(`${k}: GEN에 등록되지 않았어요`); continue; }
        for (let seed = 1; seed <= 200; seed++) {
          const P = GEN[k](seed), at = `${k}(seed ${seed})`;
          if (!P || !P.title || !Array.isArray(P.steps) || !P.steps.length || !P.ptype) { E.push(`${at}: 모양이 달라요(title · steps · ptype)`); break; }
          if (/undefined|NaN|\(을\)|\(를\)|\(이\)|\(으\)/.test(P.title + JSON.stringify(P.steps) + JSON.stringify(P.calc || ''))) { E.push(`${at}: 글에 undefined/NaN/(조사)가 있어요`); break; }
          const bad = P.steps.map(s => okStep(s, at)).find(Boolean);
          if (bad) { E.push(bad); break; }
          if (P.fig && !P.fig.mesh && (typeof P.fig.svg !== 'function' || !/<svg/.test(P.fig.svg(true, 0))))   /* [T104] 3D 그림(mesh)은 문제 화면이 그려요 */ { E.push(`${at}: 그림이 안 그려져요`); break; }
          if (st === 'ex' && !((P.steps.length <= 3 && P.steps.slice(0, -1).every(x => x.type === 'choice' && x.gate)) && /□/.test(P.steps[P.steps.length - 1].q))) { E.push(`${at}: 빈칸 예제는 마지막 줄 □ 하나(앞에 '고르기'는 두 번까지, 다음 줄을 미리 보여 주지 않게 gate — T106 · T108)`); break; }
          if (st === 'rev' && (P.steps.length !== 1 || P.calc)) { E.push(`${at}: 거꾸로 구하기는 답 하나, 계산 도움 없음`); break; }
          if ((st === 'goal' || st === 'mix') && P.steps.some(s => s.tag)) { E.push(`${at}: 목표 문제 · 섞어 풀기(마무리 · 하나 더)는 안내 단계 없이(T110)`); break; }
          if ((st === 'ex' || /^s2/.test(st)) && !(P.calc && P.calc.explain && (P.calc.base || P.calc.topic))) { E.push(`${at}: 예제·혼자 풀기에는 '계산이 어렵나요?' 바탕(calc)이 있어야 해요`); break; }
          if (P.calc && P.calc.base && !(sandbox.HG_BASE && sandbox.HG_BASE.TOPICS[P.calc.base])) { E.push(`${at}: 바탕 다지기 칸 '${P.calc.base}'이 없어요`); break; }
          if (P.calc && P.calc.topic && !T.CALC.some(c => c.id === P.calc.topic)) { E.push(`${at}: 기초 연산 칸 '${P.calc.topic}'이 없어요`); break; }
        }
      }
    }
    if (sp.ladderOdd) {
      const k = H.oddKey(lid);
      if (typeof GEN[k] !== 'function') E.push(`${k}: GEN에 등록되지 않았어요`);
      else for (let seed = 1; seed <= 200; seed++) {
        const P = GEN[k](seed), bad = P.steps.map(s => okStep(s, `${k}(seed ${seed})`)).find(Boolean);
        if (bad || !P.finalQ || /undefined|NaN/.test(P.title + JSON.stringify(P.steps))) { E.push(bad || `${k}(seed ${seed}): finalQ가 없거나 글이 깨졌어요`); break; }
      }
    }
  }
  if (nLad < 5) E.push(`계단을 등록한 유형이 ${nLad}개예요(정비례 2 · 중심각과 호 3)`);

  // 3) 정비례: 목표 표의 두 빈칸이 같은 a에서 나오는지, 정비례가 아닌 문제는 곱한 답과 달라야 해요
  for (let seed = 1; seed <= 200; seed++) {
    const P = GEN.ld_prop_1_goal(seed), [s1, s2] = P.steps, svg = P.fig.svg(true, 0);
    if (!/①/.test(svg) || !/②/.test(svg) || P.steps.length !== 2 || s1.type !== 'sn' || !(s2.ans > 1)) { E.push(`ld_prop_1_goal(seed ${seed}): 표에 ①(y) · ②(x) 두 빈칸`); break; }
    const O = GEN.ld_prop_odd(seed), m = O.title.match(/<b>(\d+)<\/b>[^<]*<b>(\d+)<\/b>[^<]*<b>(\d+)<\/b>[^<]*<b>(\d+)<\/b>[^<]*<b>(\d+)<\/b>/);
    const last = O.steps[O.steps.length - 1];
    if (!m) { E.push(`ld_prop_odd(seed ${seed}): 글 모양이 달라요`); break; }
    const y1 = +m[4], k = +m[3], mm = +m[5];
    if (last.ans === y1 * mm / k) { E.push(`ld_prop_odd(seed ${seed}): 곱하기만 한 답(${y1 * mm / k})과 정답이 같으면 안 돼요`); break; }
  }
  // 4) 중심각과 호: 목표는 작아지는 방향, 거꾸로는 중심각을 구해요
  for (let seed = 1; seed <= 200; seed++) {
    const P = GEN.ld_cent_1_goal(seed), m = P.title.match(/크기가 (\d+)°인[\s\S]*?크기가 (\d+)°인/);
    if (!m || !(+m[1] > +m[2])) { E.push(`ld_cent_1_goal(seed ${seed}): 목표는 작아지는 방향(큰 각 → 작은 각)`); break; }
    const badRev = ['ld_cent_1_rev', 'ld_cent_2_rev'].find(k => { const Rv = GEN[k](seed); return Rv.steps[0].suffix !== '°' || !/x(<\/tspan>)?°/.test(Rv.fig.svg(true, 0)); });
    if (badRev) { E.push(`${badRev}(seed ${seed}): 구하는 것은 중심각 x°`); break; }
  }

  // 5) 차시 마무리: 계단 유형은 목표 꼴로, 그 개념이 아닌 문제는 한 문제만(맨 앞은 아님)
  const mk = lid => (T.PTYPES[lid] || []).map(t => ({ key: 'ty' + t.no, tyNo: t.no, genKey: T.tyKey(lid, t.no), seed: 5, makeProb: sd => GEN[T.tyKey(lid, t.no)](sd) }));
  const ip = H.practice('prop', S.prop, mk('prop'));
  if (ip.filter(x => x.key === 'odd').length !== 1 || ip[0].key === 'odd' || ip.length !== 3) E.push('정비례 마무리: 유형 2개 + 정비례가 아닌 문제 1개(맨 앞은 아님)');
  if (ip.find(x => x.tyNo === 1).genKey !== 'ld_prop_1_mix' || ip.find(x => x.tyNo === 1).makeProb(3).steps.length !== 1) E.push('정비례 마무리 유형 1: 목표 꼴(표 빈칸 하나), 안내 단계 없이 답 하나(T110)');
  H.practice('prop', S.prop, ip);
  if (ip.filter(x => x.key === 'odd').length !== 1) E.push('그 개념이 아닌 문제는 두 번 넣지 않아요');
  const ic = H.practice('cent', S.cent, mk('cent'));
  if (ic.length !== 4 || ic.some(x => /^ld_/.test(x.genKey))) E.push('중심각과 호 마무리: 예전 생성기 그대로(이미 목표 꼴)');

  // 6) 엔진 연결 · 따라 풀기의 바탕
  const eng = read('js/02t-track-engine.js');
  if (!/HG_LADDER\.mount\(.*\{p,seed/.test(eng) || !/HG_LADDER\.practice\(/.test(eng)) E.push('엔진에 HG_LADDER 끼울 자리 2곳(mount에 차시 기록 p · practice)이 있어야 해요');
  if (/\blesProg\(|(?<![.\w])scheduleTypeRev\(/.test(read('js/02l-ladder.js'))) E.push('js/02l-ladder.js: 엔진 안쪽 이름(lesProg · scheduleTypeRev)은 밖에서 안 보여요. ctx.p · HG_TRACKS.scheduleTypeRev로');
  const fg1 = (S.cent.firstGuide || []).find(g => g.tyNo === 1);
  if (!fg1 || fg1.calcBase !== 'mult') E.push("중심각과 호 따라 풀기 유형 1의 '계산이 어렵나요?'는 몇 배일까?(calcBase:'mult')로");
  return E;
}
