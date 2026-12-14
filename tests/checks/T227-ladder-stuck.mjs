// [T227] 🌿 계단 '막히면 그 칸 연산 잇기'(선생님 2026-12-14, HG_STUCK): 좌표 계단 칸마다 연산 꼬리표 · 틀린 자리 → 연산 · 늘 보이던 '계산이 어렵나요?' 대신
export default function ({ sandbox, read }) {
  const E = [], S = sandbox.HG_STUCK, N = sandbox.HG_LES && sandbox.HG_LES._coordNL, LD = sandbox.HG_LES && sandbox.HG_LES._coordLadder;
  if (!S || typeof S.wrongOp !== 'function') return ['HG_STUCK.wrongOp이 없어요 — js/02s-ladder-stuck.js'];
  if (!N || !LD) return ['좌표 계단(HG_LES._coordNL · _coordLadder)이 없어요'];
  if (!(LD[1].stuck && LD[2].stuck)) E.push('좌표 계단 유형 1 · 2에 stuck:1');
  for (let seed = 1; seed <= 60; seed++) {
    const F = N.fv(seed);
    if (N.nlOp(F, -F.v, F.d).topic !== 'signed') E.push(`seed ${seed}: 반대쪽을 찍으면 수직선의 음수`);
    if (!F.dec && N.nlOp(F, F.lo + 1 / F.d, F.d).topic !== 'fracbase' && Math.abs(F.lo + 1 / F.d - F.v) > 1e-9) E.push(`seed ${seed}: 두 눈금 사이에서 틀리면 분수의 뜻`);
    const ex = LD[1].ex(seed);
    if (!ex.steps.every(st => st.op && st.op.topic)) E.push(`seed ${seed}: 유형 1 예제 칸마다 연산 꼬리표`);
    const ex2 = LD[2].ex(seed);
    if (ex2.steps[0].op) E.push(`seed ${seed}: 유형 2 예제 ①(앞이 x좌표)은 순서쌍 약속이라 꼬리표 없음`);
    if (!(ex2.steps[1].op && ex2.steps[2].op)) E.push(`seed ${seed}: 유형 2 예제 눈금 읽기 칸에 꼬리표`);
  }
  const st = { op: N.OP.sgn, wop: s => s.wsign ? N.OP.sgn : null };
  if (S.wrongOp({ ...st, wsign: false }) !== null) E.push('x · y를 바꿔 쓴 것은 연산 탓이 아니에요');
  if ((S.wrongOp({ ...st, wsign: true }) || {}).topic !== 'signed') E.push('부호만 틀리면 수직선의 음수');
  const R = {}; S.bump(R, 'ex', 'w'); S.bump(R, 'ex', 'i'); S.bump(R, 'ex', 'i');
  if (!(R.sk.ex.w === 1 && R.sk.ex.i === 2)) E.push('칸 기록 {w, i}');
  if (!/이 칸은 <b>분수의 뜻<\/b>을 써요/.test(S.offer(N.OP.frac))) E.push('권하는 한 줄: 이 칸은 ○○을 써요');
  const L = read('js/02l-ladder.js');
  if (!/L\.stuck&&STK/.test(L)) E.push("02l: stuck이면 '계산이 어렵나요?'를 늘 보이지 않고 HG_STUCK으로");
  return E;
}
