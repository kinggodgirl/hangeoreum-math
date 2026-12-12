// [T134] 덧셈·뺄셈 사실 표: 20칸, 단계 오르내림, 뺄셈도 같은 칸, 처음 보는 칸 2개 제한, 오늘의 계산 섞기
export default function ({ sandbox, vm }) {
  const E = [], A = sandbox.HG_ADDF;
  if (!A) return ['HG_ADDF가 없어요 — js/05f-add-facts.js'];
  if (A.PAIRS.length !== 20) E.push(`덧셈 표는 20칸이어야 해요(${A.PAIRS.length})`);
  if (A.FAST_MS !== 4000) E.push('빠르기 기준 기본안은 4초예요(선생님 결정 전)');
  // 단계 규칙
  const D = {}, k = '5+8';
  A.record(k, true, 6000, D, '2026-12-01');
  if (A.peek(k, D).lv !== 1) E.push('느리게 맞히면 1(연습 중)에 머물러요');
  A.record(k, true, 2000, D, '2026-12-01');
  if (A.peek(k, D).lv !== 2) E.push('빠르게 맞히면 1 → 2');
  A.record(k, true, 2000, D, '2026-12-01');
  if (A.peek(k, D).lv !== 2) E.push('같은 날 또 빠르면 그대로 2');
  A.record(k, true, 2000, D, '2026-12-02');
  if (A.peek(k, D).lv !== 3) E.push('다른 날 또 빠르면 3(익힘)');
  A.record(k, true, 2000, D, '2026-12-05');
  if (A.peek(k, D).lv !== 3) E.push('7일이 안 지났으면 그대로 3');
  A.record(k, true, 2000, D, '2026-12-09');
  if (A.peek(k, D).lv !== 4) E.push('7일 뒤에도 빠르면 4(오래 기억)');
  A.record(k, false, 2000, D, '2026-12-10');
  if (A.peek(k, D).lv !== 2 || A.peek(k, D).w !== 1) E.push('3 이상에서 틀리면 2로, 틀린 수 +1');
  A.record(k, false, 2000, D, '2026-12-10');
  if (A.peek(k, D).lv !== 1) E.push('2 이하에서 틀리면 1로');
  A.record('2+3', true, 1000, D);
  if (D._addFacts['2+3']) E.push('표에 없는 칸(받아올림 없음)은 기록하지 않아요');
  // 꼬리표: 덧셈 · 뺄셈이 같은 칸
  const tg = s => A.tag({ q: s }).fact;
  if (tg('<span class="rm">8 + 5</span>') !== '5+8') E.push('8 + 5 → 5+8 칸');
  if (tg('<span class="rm">13 − 8</span>') !== '5+8' || tg('<span class="rm">13 − 5</span>') !== '5+8') E.push('13 − 8, 13 − 5도 5+8 칸(수 가족)');
  if (tg('<span class="rm">3 + 4</span>') || tg('<span class="rm">15 − 3</span>')) E.push('받아올림·받아내림 없는 문제는 꼬리표 없음');
  if (tg('<span class="rm">23 + 5</span>')) E.push('두 자리 덧셈은 꼬리표 없음');
  // factRecord가 덧셈 꼬리표를 덧셈 표로 넘기는지
  const via = vm.runInContext(`(()=>{const keep=JSON.stringify(DB);delete DB._addFacts;const f0=JSON.stringify(DB._facts||{});factRecord('6+7',true,1500);const r=[!!(DB._addFacts&&DB._addFacts['6+7']),JSON.stringify(DB._facts||{})===f0];Object.keys(DB).forEach(k=>delete DB[k]);Object.assign(DB,JSON.parse(keep));return r.join()})()`, sandbox);
  if (via !== 'true,true') E.push(`factRecord('6+7')는 덧셈 표에만 기록해요(${via})`);
  // 기초 연산 add 주제 문제에 꼬리표가 붙는지
  const tagged = vm.runInContext(`(()=>{const T=CALC.find(t=>t.id==='add');let n=0,f=0;for(let s=1;s<=60;s++){const q=calcQ(T,1+s%3,mulberry(s));n++;if(q.fact){f++;if(!HG_ADDF.isKey(q.fact))return 'bad:'+q.fact}}return f+'/'+n})()`, sandbox);
  if (/^bad/.test(tagged) || +tagged.split('/')[0] < 25) E.push(`덧셈 주제 문제에 사실 꼬리표가 붙어야 해요(${tagged})`);
  // 처음 보는 칸 2개 제한
  const r = sandbox.mulberry(7);
  for (let i = 0; i < 30; i++) {
    const set = A.pickSet(r, 8, {});
    if (set.length > 2) { E.push(`기록이 없으면 처음 보는 칸은 2개까지만(${set.length})`); break; }
  }
  const D2 = { _addFacts: {} };
  A.PAIRS.slice(0, 10).forEach(([a, b]) => { D2._addFacts[A.ak(a, b)] = { lv: 3 }; });
  const set2 = A.pickSet(sandbox.mulberry(3), 8, D2);
  if (set2.filter(([a, b]) => A.peek(A.ak(a, b), D2).lv === 0).length > 2) E.push('세션 하나에 처음 보는 칸은 2개까지');
  // 문제 모양
  for (let s = 1; s <= 80; s++) {
    const rr = sandbox.mulberry(s), p = A.PAIRS[s % 20], q = A.item(p, rr);
    if (sandbox.check(q, String(q.ans)) !== true) { E.push(`문제 채점이 안 맞아요: ${q.q}`); break; }
    if (q.fact !== A.ak(...p) || A.tag({ q: q.q }).fact !== q.fact) { E.push(`문제 꼬리표가 칸과 달라요: ${q.q}`); break; }
    const last = q.steps[q.steps.length - 1];
    if (last.ans !== q.ans) { E.push(`쪼개기 마지막 칸이 답과 달라요: ${q.q}`); break; }
    if (/undefined|NaN/.test(JSON.stringify(q))) { E.push(`글에 undefined/NaN: ${q.q}`); break; }
  }
  // 오늘의 계산 섞기: 덧셈을 시작한 학생만, 집중·복습 칸은 바꾸지 않음
  const T = { id: 'focus' }, mk = id => ({ tid: id, q: id });
  const o1 = [mk('f'), mk('f'), mk('d1'), mk('s1'), mk('s2'), mk('s3')];
  A.mix(o1, sandbox.mulberry(1), 6, 2, 1, T, {});
  if (o1.some(q => q.tid === 'add')) E.push('덧셈을 시작하지 않았으면 섞지 않아요');
  const Dst = { _calc: { add: { n: 1 } } };
  const o2 = [mk('f'), mk('f'), mk('d1'), mk('s1'), mk('s2'), mk('s3')];
  A.mix(o2, sandbox.mulberry(1), 6, 2, 1, T, Dst);
  if (o2.filter(q => q.tid === 'add').length !== 1 || o2[5].tid !== 'add') E.push('6문제면 덧셈 표 1문제를 맨 뒤 채우기 칸에');
  const o3 = [mk('f'), mk('f'), ...Array.from({ length: 8 }, (_, i) => mk('s' + i))];
  A.mix(o3, sandbox.mulberry(1), 10, 2, 0, T, Dst);
  if (o3.filter(q => q.tid === 'add').length !== 2) E.push('10문제면 덧셈 표 2문제');
  const o4 = [mk('f'), mk('f'), mk('d1'), mk('d2'), mk('d3'), mk('d4')];
  A.mix(o4, sandbox.mulberry(1), 6, 2, 4, T, Dst);
  if (o4.some(q => q.tid === 'add')) E.push('집중·복습 칸만 있으면 바꾸지 않아요');
  // 화면 조각
  if (!/내 덧셈 표/.test(A.card({}))) E.push('덧셈 주제 화면 카드가 없어요');
  if (A.teacherHTML({}) !== '' || !/덧셈 표/.test(A.teacherHTML(D))) E.push('교사 화면: 기록이 있을 때만 덧셈 표 한 줄');
  return E;
}
