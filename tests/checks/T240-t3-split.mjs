// [T240] 🌳 복합 문제: 꼴마다 처음만 단계 쪼개기, 둘째부터 답 하나 + 작은 '쪼개서 풀기'(선생님 결정 2026-12-14, 총정리 2-1 라 🌳 4번)
import fs from 'node:fs';
export default function () {
  const E = fs.readFileSync('js/02t-track-engine.js', 'utf8'), C = fs.readFileSync('js/01-core.js', 'utf8'), J = fs.readFileSync('js/02j-judge.js', 'utf8');
  const bad = [];
  if (!/mode:seen\?'final':'steps',split:T3_SPLIT/.test(E)) bad.push('🌳 유형 익히기: 본 꼴은 답 하나(final) + 쪼개서 풀기여야 해요');
  if (!/key:cid,cid,split:T3_SPLIT/.test(E)) bad.push('🌳 차시 마무리 복합 문제에 쪼개서 풀기가 없어요');
  if (!/T3_SPLIT='쪼개서 풀기'/.test(E)) bad.push("단추 이름은 NAMES.md 그대로 '쪼개서 풀기'");
  if (!/opt\.split\?/.test(C)) bad.push('01-core renderProblem에 opt.split(작은 보조 단추)이 없어요');
  if (!/t3Rec\(lid,t\.cid/.test(J) || !/&&!usedSteps/.test(J)) bad.push('🌳 맛보기: 쪼개서 푼 것을 한 번에 푼 것과 나눠 기록해야 해요');
  return bad;
}
