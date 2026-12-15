/* [T247] 체험 사이트 전용. 단원 파일을 다 부른 뒤, 부트(07) 바로 앞에서 돌아요.
 * 여는 단원을 '좌표평면과 그래프' 하나로 좁혀요(기초 연산은 단원과 따로라 그대로 보여요). */
(function () {
  try {
    if (typeof OPEN_UNITS !== 'undefined' && Array.isArray(OPEN_UNITS)) OPEN_UNITS.splice(0, OPEN_UNITS.length, 'graph'); // eslint-disable-line no-undef
    if (typeof UNITS !== 'undefined' && Array.isArray(UNITS)) UNITS.forEach(function (u) { u[1] = u[0] === '좌표평면과 그래프'; }); // eslint-disable-line no-undef
  } catch (e) {}
})();
