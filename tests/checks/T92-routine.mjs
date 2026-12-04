// [T92] 첫 화면 하루 루틴: 길잡이 앞에 바탕 다지기 줄이 붙는지, 홈 끼울 자리 35번(길잡이를 맨 위로)
export default function ({ sandbox, read }) {
  const E = [];
  const R = sandbox.HG_ROUTINE, H = sandbox.HG_HOOKS;
  if (!R || typeof R.rows !== 'function') return ['HG_ROUTINE.rows가 없어요 — js/09d-routine.js'];
  if (H && !H.list('home').includes(35)) E.push('home 자리 35번(길잡이를 맨 위로)이 없어요 — js/09d-routine.js');
  if (R.rows({}, '', {}).length !== 0) E.push('바탕이 필요 없으면 줄을 덧붙이지 않아요');
  // 🌱로 내려간 차시: 뜻 바탕(몇 배일까?)이 먼저, 통과하면 기초 연산·앞 차시로
  const D = { cent: { track: 1, jd: { dn: '2026-12-03' } } }, m = {};
  const c = R.rows(D, 'coord', m);
  if (c.length !== 1 || c[0].rt !== 'base' || c[0].href !== '#base-mult' || c[0].done || m.wb !== 'mult') E.push('🌱로 내려간 중심각과 호는 바탕 다지기 줄(#base-mult)이 붙어요');
  D._base = { mult: { pass: '2026-12-03' } };
  const d = R.rows(D, 'coord', {});
  if (d.length !== 1 || d[0].rt !== 'base' || d[0].href === '#base-mult' || d[0].done) E.push('뜻 바탕을 통과하면 그다음 바탕(기초 연산·앞 차시)을 권해요');
  // 내려가지 않은 🌿 학생에게는 붙이지 않아요(기초 연산은 오늘의 계산이 맡아요)
  if (R.rows({ prop: { track: 2 } }, 'prop', {}).length) E.push('🌿 학생에게는 바탕 다지기 줄을 붙이지 않아요');
  // 지금 할 차시가 🌱(나의 길 🌱)이면 뜻 바탕만 권해요
  const g = R.rows({ _goal: { k: 'calc' } }, 'prop', {});
  if (g.length !== 1 || g[0].href !== '#base-mult') E.push('🌱 학생이 정비례를 시작할 때는 뜻 바탕(몇 배일까?)을 먼저 권해요');
  // [T98] 정비례의 뜻 바탕은 '몇 배일까?' 다음에 '□는 어떤 수일까?'(관계식 y = ax ← 문자로 식)
  const g2 = R.rows({ _goal: { k: 'calc' }, _base: { mult: { pass: '2026-12-03' } } }, 'prop', {});
  if (g2.length !== 1 || g2[0].href !== '#base-boxvar') E.push('🌱 학생이 몇 배일까?를 통과했으면 다음 뜻 바탕(□는 어떤 수일까?)을 권해요');
  if (R.rows({ _goal: { k: 'calc' }, _base: { mult: { pass: '2026-12-03' }, boxvar: { pass: '2026-12-04' } } }, 'prop', {}).length) E.push('🌱 학생이라도 뜻 바탕을 모두 통과했으면 줄을 붙이지 않아요(기초 연산은 오늘의 계산이)');
  // [T93] 안내만 받고 다지지 않았으면 '끝남'이 아니에요(다른 차시로 옮겨 가도)
  if (R.rows({}, '', { wb: 'mult' }).length) E.push("안내한 바탕을 실제로 다지지 않았으면 '끝남' 줄을 만들지 않아요");
  if (R.rows({}, '', { wb: 'pi' }).length) E.push("기초 연산 바탕도 별이 없으면 '끝남'이 아니에요");
  const e = R.rows({ _base: { mult: { pass: '2026-12-03' } } }, '', { wb: 'mult' });
  if (e.length !== 1 || !e[0].done) E.push("그날 안내한 바탕을 다 다지면 '끝남' 줄로 남아요");
  const e2 = R.rows({ _calc: { pi: { stars: 1 } } }, '', { wb: 'pi' });
  if (e2.length !== 1 || !e2[0].done) E.push("기초 연산 바탕은 별을 받으면 '끝남' 줄로 남아요");
  if (!/guideSteps\s*=\s*function/.test(read('js/09d-routine.js'))) E.push('guideSteps를 감싸서 줄을 덧붙여야 해요');
  return E;
}
