/* [T247] 체험 사이트 전용. 단원 파일을 다 부른 뒤, 부트(07) 바로 앞에서 돌아요.
 * 여는 단원을 '좌표평면과 그래프' 하나로 좁혀요(기초 연산은 단원과 따로라 그대로 보여요). */
(function () {
  try {
    if (typeof OPEN_UNITS !== 'undefined' && Array.isArray(OPEN_UNITS)) OPEN_UNITS.splice(0, OPEN_UNITS.length, 'graph'); // eslint-disable-line no-undef
    if (typeof UNITS !== 'undefined' && Array.isArray(UNITS)) UNITS.forEach(function (u) { u[1] = u[0] === '좌표평면과 그래프'; }); // eslint-disable-line no-undef
    /* 중1~중3 계산 칸(demo-calc.js)은 원래 시작점 찾기에서 빼요(20문제 안에 못 가요). 따로 '중학교 계산 확인'(#calc-midchk) */
    if (window.HG_DIAG && HG_DIAG.SKIP && HG_DIAG.SKIP.add) 'pfx ratx linx eqx expx polyx sysx rootx facx quadx'.split(' ').forEach(function (id) { HG_DIAG.SKIP.add(id); }); // eslint-disable-line no-undef
    /* #calc-midchk → 중학교 계산 확인(demo-calc.js HG_MIDCHK) */
    var vt = window.viewCalcTopic;
    if (window.HG_MIDCHK && typeof vt === 'function') window.viewCalcTopic = function (id) { if (id === 'midchk') { HG_MIDCHK.view(); return; } return vt.apply(this, arguments); }; // eslint-disable-line no-undef
    /* 체험판은 시험 모드를 처음에 꺼 둬요(중1~중3 계산 갈래가 다 보이게). 손님이 다시 켤 수는 있어요 */
    if (localStorage.getItem('hangeoreum-calc-exam') == null) localStorage.setItem('hangeoreum-calc-exam', 'false');
  } catch (e) {}
})();
