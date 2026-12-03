// [T83] 숫자야구·좌표 해전 판돈을 학생이 직접 정하는지(0~최대 아무 자연수, 하 단계 30까지) 봐요. 선생님 요청 2026-12-03.
export default function ({ read }) {
  const E = [];
  const bb = read('js/04-games-baseball.js'), sea = read('js/04s-sea.js');
  if (!/BB_EASY_MAX=30;/.test(bb)) E.push('숫자야구 하 단계 판돈 최대가 30이 아니에요 — js/04-games-baseball.js');
  if (!/EASY_MAX=30;/.test(sea)) E.push('좌표 해전 하 단계 판돈 최대가 30이 아니에요 — js/04s-sea.js');
  if (!bb.includes('function bbStakeUI(')) E.push('판돈 직접 정하기 화면(bbStakeUI)이 없어요');
  for (const [f, s] of [['숫자야구', bb], ['좌표 해전', sea]]) if (!s.includes("bbStakeUI($('.bbStakeBox',host)")) E.push(`${f} 방 만들기에서 판돈 직접 정하기를 쓰지 않아요`);
  for (const f of ['supabase/game.sql', 'supabase/sea.sql', 'supabase/bet-free.sql']) {
    const s = read(f);
    if (/p_stake not in \(0, 5, 10, 20, 50\)/.test(s)) E.push(`${f}: 판돈이 아직 0·5·10·20·50만 돼요`);
    if (/p_lv = 'easy' and p_stake > 10\b/.test(s)) E.push(`${f}: 하 단계 판돈 최대가 아직 10이에요`);
  }
  return E;
}
