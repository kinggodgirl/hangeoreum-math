// [T136] '단단히 익힘': 마지막 별 + 복습 상자 3 이상. 표시만(잠그지 않음)
export default function ({ sandbox, read }) {
  const E = [], F = sandbox.HG_FIRM;
  if (!F) return ['HG_FIRM이 없어요 — js/05m-calc-firm.js'];
  if (F.isFirm({ stars: 3, box: 2 }, 3)) E.push('box 2는 아직 단단하지 않아요');
  if (!F.isFirm({ stars: 3, box: 3 }, 3)) E.push('마지막 별 + box 3 → 단단히');
  if (F.isFirm({ stars: 2, box: 5 }, 3)) E.push('마지막 단계 별이 없으면 단단히 아님');
  if (!F.isFirm({ stars: 5, box: 3 }, 5) || F.isFirm({ stars: 3, box: 3 }, 5)) E.push('단계 수가 5인 주제(π)는 별 5개');
  const D = { _calc: { add: { stars: 3, box: 4 }, div: { stars: 3, box: 1 }, facts: { stars: 1, box: 5 } } };
  if (!F.firm('add', D) || F.firm('div', D) || F.firm('facts', D)) E.push('firm(id, D)가 기록을 잘못 읽어요');
  if (!F.pending('div', D) || F.pending('add', D) || F.pending('facts', D)) E.push('pending = 별은 다 받았지만 아직 단단하지 않음');
  const th = F.teacherHTML(D);
  if (!/아직 단단하지 않은 주제/.test(th) || !/나눗셈/.test(th)) E.push('교사 화면에 아직 단단하지 않은 주제 목록');
  if (F.teacherHTML({}) !== '') E.push('기록이 없으면 교사 화면에 안 보여요');
  // 표시만: 잠금 조건(calcMaxLv · calcDone)에 끼지 않아요
  for (const f of ['js/05-calc.js', 'js/05-calc-list.js']) if (/HG_FIRM\.(?:firm|isFirm)/.test(read(f))) E.push(`${f}: '단단히'를 잠금 조건으로 쓰지 않아요(표시만)`);
  return E;
}
