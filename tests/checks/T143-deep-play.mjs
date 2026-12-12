// [T143] 📖 개념 자세히 배우기: '직접 해 보기'(t:'play') 박자 · prime 코스 · pfac 새 마디
export default function ({ sandbox, read }) {
  const E = [], D = sandbox.HG_DEEP;
  if (!D) return ['HG_DEEP가 없어요'];
  if (!read('js/09k-deep.js').includes("s.t === 'play'")) E.push("엔진이 t:'play' 박자를 그리지 않아요");
  for (const [lid, S] of Object.entries(D.SPECS)) S.secs.forEach((sec, i) => sec.steps.forEach((s, j) => {
    if (s.t !== 'play') return;
    if (typeof s.play !== 'function' || !s.q) E.push(`${lid} 마디 ${i + 1} ${j + 1}번째: 직접 해 보기에는 물음(q)과 play 함수가 있어야 해요`);
    if (j === 0) E.push(`${lid} 마디 ${i + 1}: 직접 해 보기보다 예상이 먼저예요`);
  }));
  if (!D.has('prime')) E.push('prime 코스가 등록되지 않았어요(lessons/prime/deep.js)');
  const P = D.SPECS.pfac, Q = D.SPECS.prime;
  if (P && !P.secs[0].steps.some(s => s.t === 'play')) E.push('pfac 마디 1에 직접 쪼개기(인수 나무)가 있어야 해요');
  if (P && !P.secs.some(s => /꼴만 보고/.test(s.q))) E.push("pfac에 '소인수분해한 꼴만 보고 알 수 있을까?' 마디가 있어야 해요");
  if (Q && Q.secs.filter(s => s.steps.some(x => x.t === 'play')).length < 2) E.push('prime 두 마디 모두 직접 해 보기가 있어야 해요');
  return E;
}
