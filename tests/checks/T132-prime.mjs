// [T132] Ⅰ 소인수분해 3차시: 생성기 답이 수학적으로 맞는지, 보기가 겹치지 않는지, 조사가 숫자와 맞는지, 차시·지도·계단 연결
export default function ({ sandbox, T, vm }) {
  const E = [], GEN = T.GEN, P = sandbox.HG_LES && sandbox.HG_LES._prime, S = T.HG_TRACKS.specs;
  if (!P) return ['HG_LES._prime이 없어요 — js/06p-unit-prime.js'];
  const { fac, facTxt, isPrime, gcd, lcm, nj, nDiv } = P;
  for (const l of ['prime', 'pfac', 'gcflcm']) {
    if (!S[l]) E.push(`${l}: 차시 등록이 없어요`);
    if (!(T.PTYPES[l] || []).length) E.push(`${l}: 유형(PTYPES)이 없어요`);
    if (!sandbox.HG_CMAP.ofLesson(l).length) E.push(`${l}: 개념 지도 칸이 없어요`);
  }
  // 수 도우미
  if (facTxt(fac(72)) !== '2³ × 3²' || facTxt(fac(90)) !== '2 × 3² × 5' || !isPrime(97) || isPrime(91) || isPrime(1)) E.push('fac · isPrime이 틀려요');
  if (nj('<b>36</b>와') !== '<b>36</b>과' || nj('2³을') !== '2³을' || nj('2³를') !== '2³을' || nj('12을') !== '12를') E.push('nj: 숫자·거듭제곱 뒤 조사 맞추기');
  const txt = P2 => P2.title + (P2.finalQ || '') + JSON.stringify(P2.steps) + JSON.stringify(P2.calc || '');
  const all = Object.keys(GEN).filter(k => /^(primeJudge|primePow|pfacFac|pfacDiv|pfacSq|gclGcf|gclLcm|ld_(prime|pfac|gcflcm)_)/.test(k));
  if (all.length < 30) E.push(`이 단원 생성기가 ${all.length}개뿐이에요`);
  for (const k of all) {
    for (let seed = 1; seed <= 150; seed++) {
      const Q = GEN[k](seed), at = `${k}(seed ${seed})`;
      if (/undefined|NaN/.test(txt(Q))) { E.push(`${at}: 글이 깨졌어요`); break; }
      if (nj(Q.title) !== Q.title || Q.steps.some(s => nj(s.q) !== s.q || (s.ok && nj(s.ok) !== s.ok))) { E.push(`${at}: 숫자 뒤 조사가 안 맞아요`); break; }
      const bad = Q.steps.find(s => s.type === 'choice' && (new Set(s.choices).size !== s.choices.length || !s.choices.includes(s.ans) || s.choices.length < 2));
      if (bad) { E.push(`${at}: 보기가 겹치거나 정답이 없어요 ${JSON.stringify(bad.choices)}`); break; }
    }
  }
  // 답이 맞는지
  for (let seed = 1; seed <= 200; seed++) {
    const J = GEN.primeJudge(seed), s = J.steps[0], want = /소수/.test(J.title.replace('합성수', ''));
    if (s.choices.filter(c => (want ? isPrime(+c) : (+c > 1 && !isPrime(+c)))).length !== 1 || (want ? !isPrime(+s.ans) : isPrime(+s.ans))) { E.push(`primeJudge(seed ${seed}): 정답이 하나뿐이어야 해요`); break; }
    const F = GEN.pfacFac(seed), n = +F.title.match(/<b>(\d+)<\/b>/)[1], f = F.steps[1];
    if (f.ans !== facTxt(fac(n)) || f.choices.filter(c => c === facTxt(fac(n))).length !== 1) { E.push(`pfacFac(seed ${seed}): 소인수분해 답`); break; }
    for (const [k, fn] of [['gclGcf', gcd], ['gclLcm', lcm], ['ld_gcflcm_1_goal', gcd], ['ld_gcflcm_2_goal', lcm], ['ld_gcflcm_1_s20', gcd], ['ld_gcflcm_2_mix', lcm]]) {
      const G = GEN[k](seed), m = G.title.match(/<b>(\d+)<\/b>[와과] <b>(\d+)<\/b>/), last = G.steps[G.steps.length - 1];
      if (!m || last.ans !== fn(+m[1], +m[2])) { E.push(`${k}(seed ${seed}): 최대공약수·최소공배수 답이 달라요`); break; }
    }
    // [T178] 유형 2 = 약수 모두 구하기: 정답 목록 = 실제 약수, 틀린 목록은 약수 목록이 아니에요 · 거꾸로는 지수 · 🌳 복합 ①은 개수
    const dl = n => P.divisors(n).join(', ');
    const C = GEN.ld_pfac_2_goal(seed), cn = +C.title.match(/<b>(\d+)<\/b>/)[1], c0 = C.steps[0];
    if (c0.ans !== dl(cn) || c0.choices.filter(x => x === dl(cn)).length !== 1 || c0.choices.length < 3) { E.push(`ld_pfac_2_goal(seed ${seed}): 약수 목록`); break; }
    const D = GEN.pfacDiv(seed), dn = +D.steps[2].ans.split(', ').pop(), d1 = D.steps[1];
    if (D.steps[2].ans !== dl(dn) || dn % d1.ans || d1.ans === 1 || d1.ans === dn) { E.push(`pfacDiv(seed ${seed}): 표의 ㉠ 칸 · 약수 목록`); break; }
    const V = GEN.ld_pfac_2_rev(seed), vl = V.title.match(/<b>([^<]+)<\/b>/)[1].split(', ').map(Number), vn = vl[vl.length - 1], vb = V.title.replace(/<sup>a<\/sup>/, '^' + V.steps[0].ans);
    if (dl(vn) !== vl.join(', ')) { E.push(`ld_pfac_2_rev(seed ${seed}): 약수 목록과 지수`); break; }
    { const t = vb.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '^' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).match(/^(\d+)(?:\^(\d))? × (\d+)(?:\^(\d))?의/), v = Math.pow(+t[1], +(t[2] || 1)) * Math.pow(+t[3], +(t[4] || 1));
      if (v !== vn) { E.push(`ld_pfac_2_rev(seed ${seed}): a = ${V.steps[0].ans}이면 ${v}, 약수 목록의 끝은 ${vn}`); break; } }
    const K = S.pfac.genCompound.C1(seed), kn = +K.title.match(/<b>(\d+)<\/b>/)[1];
    if (K.steps[2].ans !== nDiv(fac(kn)) || fac(kn).length !== 2) { E.push(`pfac C1(seed ${seed}): 약수의 개수(소인수 두 개)`); break; }
    const Q = GEN.ld_pfac_3_goal(seed), qn = +Q.title.match(/<b>(\d+)<\/b>/)[1], k3 = Q.steps[0].ans, rt = Math.round(Math.sqrt(qn * k3));
    if (rt * rt !== qn * k3 || [...Array(k3).keys()].slice(1).some(x => { const r = Math.round(Math.sqrt(qn * x)); return r * r === qn * x; })) { E.push(`ld_pfac_3_goal(seed ${seed}): 가장 작은 수가 아니에요`); break; }
    const R = GEN.ld_pfac_1_rev(seed), fs = R.title.match(/<b>([^<]+)<\/b>/)[1];
    if (facTxt(fac(R.steps[0].ans)) !== fs) { E.push(`ld_pfac_1_rev(seed ${seed}): 처음 수`); break; }
    const O = GEN.ld_prime_odd(seed), terms = O.title.match(/<b>([^<]+)<\/b>/)[1].split(' + ').map(Number);
    if (O.steps[0].ans !== terms.reduce((a, b) => a + b, 0)) { E.push(`ld_prime_odd(seed ${seed}): 더한 값`); break; }
  }
  // 계단: 마지막 칸은 하나의 답 · 유형 1(판단형)에는 계단 없음
  if (S.prime && S.prime.ladder && S.prime.ladder[1]) E.push('prime 유형 1(소수와 합성수)은 판단형이라 계단을 두지 않아요');
  if (!S.prime || !S.prime.ladderOdd) E.push('prime 마무리에 거듭제곱이 아닌 문제(같은 수 더하기) 한 문제');
  // 처음 화면에 열리는 단원
  if (vm.runInContext("typeof UNIT_INFO==='object'&&UNIT_INFO.pfact?1:0", sandbox) !== 1) E.push('단원 pfact(소인수분해) 등록이 없어요');
  return E;
}
