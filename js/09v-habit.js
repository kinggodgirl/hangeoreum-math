/* ───────── 공부법 칭찬 HG_HABIT (T224, 선생님 2026-12-12) ─────────
   공부법은 따로 설명하지 않고, 학생이 그 방법대로 해낸 **직후에 한마디**로 알려 줘요(설계 총정리 1-3 5번).
   세 가지만: daily 짧게 매일(오늘의 길잡이를 다 한 날) · again 날을 두고 다시(다음 날 복습 추천을 한 번에 맞힘)
            · fix 틀린 것을 바로 다시(틀린 뒤 같은 문제나 비슷한 문제를 맞힘).
   기록(DB)은 쓰지 않아요. 말은 line() 한 곳에만 있어요(선생님 말투 검토 대상).
   끼울 자리 3줄: js/04-games.js 길잡이 축하 · js/02t-track-engine.js viewDailyRev · js/01-core.js renderProblem finish */
(() => {
  /* 화면 없는 함수: 어떤 한마디를 할지 */
  function line(kind, n) {
    if (kind === 'daily') return n >= 2 ? `${n}일째 이어서 했어요. 짧게 매일 하는 게 제일 잘 늘어요.` : '짧게 매일 하는 게 제일 잘 늘어요.';
    if (kind === 'again') return '하루 지나서 또 맞혔어요. 이러면 오래 기억해요.';
    if (kind === 'fix') return '틀린 걸 다시 풀어서 맞혔어요. 이러면 실력이 늘어요.';
    return '';
  }
  /* 문제 하나가 끝날 때마다 불러요. 틀린 것을 바로 다시 풀어 맞혔으면 'fix' 한마디, 아니면 ''.
     key = 차시|생성기(같은 유형). good = 정답을 보지 않고 끝냄, wrongs = 틀린 횟수 */
  let miss = '';
  function done(rep, good, wrongs) {
    const key = rep && rep.lesson ? rep.lesson + '|' + (rep.gen || '') : '';
    const was = !!key && miss === key;
    if (!good) { miss = key; return ''; }
    miss = '';
    return wrongs > 0 || was ? line('fix') : '';
  }
  /** @type {any} */ (window).HG_HABIT = { line, done };
})();
