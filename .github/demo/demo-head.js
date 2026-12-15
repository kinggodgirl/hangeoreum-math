/* [T247] 체험 부스 사이트(/demo/) 전용. config.js보다 먼저 불러요(본 사이트에는 들어가지 않아요).
 * 체험 사이트는 본 사이트와 같은 주소(kinggodgirl.github.io)라서 브라우저 저장 칸을 함께 써요.
 * 그래서 체험 사이트가 쓰는 칸 이름 앞에 'hgdemo:'를 붙여, 학생 기록과 절대 섞이지 않게 해요. */
(function () {
  var P = 'hgdemo:', S = window.Storage && Storage.prototype;
  if (!S || S.__hgStage) return;
  var g = S.getItem, s = S.setItem, r = S.removeItem;
  var k = function (x) { x = String(x); return x.indexOf(P) === 0 ? x : P + x; };
  S.getItem = function (x) { return g.call(this, k(x)); };
  S.setItem = function (x, v) { return s.call(this, k(x), v); };
  S.removeItem = function (x) { return r.call(this, k(x)); };
  S.__hgStage = 1;
  window.HG_DEMO = true;
})();
