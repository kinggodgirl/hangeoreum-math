/* [T160] 선생님 2026-12-12: 기초 연산 '낱말 잇기'는 그림 ↔ 식 잇기만 남겨요.
   '이 낱말을 떠올려야 하는 계산은?' · '이 계산에 떠올릴 낱말은?'은 다시 넣지 않고, 틀리면 다시 고르지 않아요(총정리 1-4) */
export default function ({ read }) {
  const E = [], k = read('js/05-calc-keys.js'), d = read('js/05-calc-drill.js');
  if (/떠올려야 하는 계산은\?<|떠올릴 낱말은\?<\/p>/.test(k)) E.push('낱말 고르기 문제(계산 ↔ 낱말)는 뺐어요');
  if (!/function keyRounds\(id,r\)\{return LINKS\[id\]\?LINKS\[id\]\(r\):\[\]\}/.test(k)) E.push('keyRounds는 LINKS(그림 ↔ 식)만');
  if (/다시 골라 봐요/.test(k)) E.push('잇기 문제를 틀리면 다시 고르지 않고 바른 답 + 까닭 → 다음');
  if (!/class="btn primary calcGo"/.test(d)) E.push('주제 화면 주 버튼은 연습 시작 하나');
  if (/kGo[^>]*primary|primary[^"]*kGo/.test(d)) E.push('그림과 식 잇기 버튼은 주 버튼이 아니에요');
  return E;
}
