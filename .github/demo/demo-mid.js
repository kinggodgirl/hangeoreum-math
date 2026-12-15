/* [T247] 체험 사이트 전용. js/00-manifest.js 바로 뒤에 불러요.
 * 단원 파일을 다 불러온 뒤, 부트(07) 바로 앞에 demo-units.js를 끼워 넣어요. */
(function () {
  var S = window.HG_MANIFEST && HG_MANIFEST.scripts; if (!S) return;
  var i = S.indexOf('js/07-print-omr-boot.js');
  S.splice(i < 0 ? S.length : i, 0, 'demo-units.js');
})();
