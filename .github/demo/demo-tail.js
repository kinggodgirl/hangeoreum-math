/* [T247] 체험 사이트 전용. 앱 스크립트를 다 불러온 뒤에 불러요.
 * 1) 맨 위 얇은 줄: '체험' 표시 + '처음부터' 단추(다음 손님이 새로 시작하게, 두 번 눌러야 지워요).
 * 2) 체험에서 못 쓰는 '놀이'(친구와 하는 게임) 칸을 숨겨요.
 * 3) 아래 안내 글을 체험에 맞게. */
(function () {
  var P = 'hgdemo:';
  function wipe() {
    try {
      var ks = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(P) === 0) ks.push(k); }
      ks.forEach(function (k) { localStorage.removeItem(k); });
      sessionStorage.clear();
    } catch (e) {}
    location.replace(location.pathname + '#home');
    location.reload();
  }
  function bar() {
    if (document.getElementById('hg-demo-bar')) return;
    var st = document.createElement('style');
    st.textContent =
      '#hg-demo-bar{position:fixed;left:0;right:0;top:0;z-index:2147483000;display:flex;align-items:center;justify-content:space-between;gap:8px;' +
      'padding:0 6px 0 12px;height:32px;background:var(--ink,#1d2640);color:#fff;font:600 13px/1 system-ui,sans-serif}' +
      '#hg-demo-bar button{min-height:32px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:#fff;font:inherit;text-decoration:underline;cursor:pointer}' +
      '#hg-demo-bar button.sure{background:#fff;color:var(--ink,#1d2640);text-decoration:none}' +
      'body{padding-top:32px}' +
      '.h2-card[data-v="play"]{display:none!important}';
    document.head.appendChild(st);
    var b = document.createElement('div');
    b.id = 'hg-demo-bar';
    b.innerHTML = '<span>한 걸음 수학 · 체험판</span><button type="button">처음부터</button>';
    var btn = b.querySelector('button'), tm = 0;
    btn.onclick = function () {
      if (btn.classList.contains('sure')) { wipe(); return; }
      btn.classList.add('sure'); btn.textContent = '한 번 더 누르면 지워져요';
      clearTimeout(tm); tm = setTimeout(function () { btn.classList.remove('sure'); btn.textContent = '처음부터'; }, 3000);
    };
    document.body.appendChild(b);
    var f = document.getElementById('foot');
    if (f) f.textContent = '체험판이에요 · 푼 기록은 이 휴대폰에만 잠깐 남고, 학생 기록에는 남지 않아요.';
  }
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
  try { document.title = '체험 · 한 걸음 수학'; } catch (e) {}
})();
