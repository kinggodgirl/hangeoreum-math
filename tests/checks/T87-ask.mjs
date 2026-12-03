// [T87] '🙋 모르겠어요' 기록: HG_ASK가 있고, 기록이 DB._ask(id로 묶은 객체)에 쌓이며, 교사 묶음이 학생별로 모이는지 봐요.
export default function ({ read, sandbox }) {
  const E = [];
  const A = sandbox.HG_ASK;
  if (!A || typeof A.add !== 'function' || typeof A.teacher !== 'function') return ['HG_ASK.add/teacher가 없어요 — js/09a-ask.js'];
  const H = sandbox.HG_HOOKS;
  if (H && !H.list('me').includes(25)) E.push("me 자리 25번('🙋 내가 모르겠다고 한 것')이 없어요 — js/09a-ask.js");
  const D = { _ask: {} };
  D._ask.a1 = { t: 1000, l: 'arc', c: '• 화면 경로: 원과 부채꼴 › 1차시\n• 문제 글: 호 AB를 고르시오' };
  D._ask.a2 = { t: 2000, l: 'coord', ok: 3000 };
  D._ask.a3 = { t: 1500, x: 1600 };
  const L = A.list(D);
  if (L.length !== 2 || L[0].id !== 'a2') E.push('HG_ASK.list가 지운 것을 빼고 새것 먼저 돌려줘야 해요');
  const G = A.collect([{ sid: '1-1-1', data: D }, { sid: '1-1-2', data: {} }]);
  if (G.length !== 1 || G[0].open !== 1) E.push('교사 묶음: 기록 있는 학생만, 남은 것(알게 됐어요 아닌 것) 수가 맞아야 해요');
  const s = read('js/09a-ask.js');
  if (/hg_report/.test(s.replace(/\/\*[\s\S]*?\*\//g, ''))) E.push('모르겠어요는 신고(hg_report)와 따로예요');
  if (!read('js/03-teacher.js').includes('HG_ASK')) E.push("교사 화면 '지금 도울 학생' 탭에 HG_ASK.teacher 훅이 없어요");
  return E;
}
