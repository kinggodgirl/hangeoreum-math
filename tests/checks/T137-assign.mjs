// [T137] 교사가 오늘의 계산 주제 정하기: 기간 판정, 학생 > 방과후 반 > 반, 지정 없으면 원래 규칙, SQL은 파일만
export default function ({ sandbox, vm, read }) {
  const E = [], A = sandbox.HG_ASSIGN;
  if (!A) return ['HG_ASSIGN이 없어요 — js/05a-calc-assign.js'];
  const w = { sid: '1-3-25', grade: 1, klass: 3, groups: [2] };
  const L = [
    { id: 1, tid: 'add', to: 'c:1-3', from: '2026-12-07', until: '2026-12-13' },
    { id: 2, tid: 'div', to: 'g:2', from: '2026-12-09', until: '2026-12-11' },
    { id: 3, tid: 'facts', to: 's:1-3-25', from: '2026-12-10', until: '2026-12-10' },
    { id: 4, tid: 'order', to: 'c:1-4', from: '2026-12-01', until: '2026-12-31' },
  ];
  const p = t => (A.pickFor(L, w, t) || {}).tid;
  if (p('2026-12-06')) E.push('기간 전에는 지정 없음');
  if (p('2026-12-08') !== 'add') E.push('기간 안이면 반 전체 지정');
  if (p('2026-12-09') !== 'div') E.push('방과후 반 지정이 반 전체보다 먼저');
  if (p('2026-12-10') !== 'facts') E.push('학생 한 명 지정이 가장 먼저(끝날 포함)');
  if (p('2026-12-11') !== 'div') E.push('끝날까지 포함');
  if (p('2026-12-14')) E.push('기간 뒤에는 지정 없음');
  if (A.pickFor(L, { sid: '1-4-1', grade: 1, klass: 4, groups: [] }, '2026-12-08').tid !== 'order') E.push('다른 반 학생은 자기 반 지정');
  const L2 = [{ id: 1, tid: 'add', to: 'c:1-3', from: '2026-12-01', until: '2026-12-31' }, { id: 2, tid: 'div', to: 'c:1-3', from: '2026-12-05', until: '2026-12-31' }];
  if (A.pickFor(L2, w, '2026-12-08').tid !== 'div') E.push('같은 종류면 나중에 시작한 것');
  if (A.valid({ tid: 'add', to: 'c:1-3', from: '2026-12-10', until: '2026-12-09' })) E.push('끝날이 시작일보다 빠르면 안 돼요');
  // 지정이 없으면 집중할 칸 규칙 그대로 (체험 모드: 로그인 안 한 상태)
  const r = vm.runInContext(`(()=>{const a=HG_ASSIGN.focus();const p1=drillPlan(mulberry(5),6).focus,p2=(calcNowT()||null);return String(a)+'|'+((p1&&p1.id)||'')+'|'+((p2&&p2.id)||'')})()`, sandbox);
  const [fa, f1, f2] = r.split('|');
  if (fa !== 'null' || f1 !== f2) E.push(`지정이 없으면 원래 집중할 칸(${r})`);
  const dr = read('js/05-calc-drill.js');
  if (!/HG_ASSIGN\.focus\(\)\)\|\|calcNowT\(\)/.test(dr)) E.push('drillPlan 집중할 칸 끼울 자리');
  if (!/선생님이 고른 계산/.test(dr)) E.push("학생 화면 '선생님이 고른 계산' 한 줄");
  const sql = read('supabase/assign.sql');
  ['hg_calc_assign_list', 'hg_calc_assign_set', 'hg_calc_assign_mine', 'enable row level security', 'hg_require_teacher', 'hg_sid_of'].forEach(k => { if (!sql.includes(k)) E.push(`assign.sql에 ${k}`); });
  if (!/tAssign/.test(read('js/03-teacher.js'))) E.push('교사 화면 상자(tAssign)');
  return E;
}
