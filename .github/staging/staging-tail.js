/* [T232] 시범 사이트 전용. 앱 스크립트를 다 불러온 뒤에 불러요.
 * 1) 맨 위에 보라 줄과 '시범' 표시를 붙여요(학생 사이트와 헷갈리지 않게).
 * 2) 시범 사이트는 '체험 모드'(진짜 서버에 연결하지 않음)라서, 테스트 계정 1-20-50이
 *    어떤 비밀번호로든 들어가지게 해요(체험용 가짜 서버에 없으면 만들어 줘요). */
(function () {
  function bar() {
    if (document.getElementById('hg-stage-bar')) return;
    var b = document.createElement('div');
    b.id = 'hg-stage-bar';
    b.textContent = '시범';
    b.title = '시범 사이트예요 · 학생 기록과 따로 저장돼요';
    b.style.cssText = 'position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:2147483000;background:#5b2a86;color:#fff;font:700 13px/1.5 system-ui,sans-serif;padding:0 10px 1px;border-radius:0 0 8px 8px;pointer-events:none;box-shadow:0 3px 0 -1px #5b2a86';
    var l = document.createElement('div');
    l.style.cssText = 'position:fixed;left:0;right:0;top:0;height:3px;background:#5b2a86;z-index:2147483000;pointer-events:none';
    document.body.appendChild(l);
    document.body.appendChild(b);
  }
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
  try { document.title = '[시범] ' + document.title; } catch (e) {}

  var M; try { M = MOCK; } catch (e) { return; } // eslint-disable-line no-undef
  if (!M || typeof M.call !== 'function' || M.__hgStage) return;
  var orig = M.call, TEST = '1-20-50';
  M.call = async function (fn, args) {
    if (fn !== 'hg_login' || !args || args.p_sid !== TEST) return orig.apply(this, arguments);
    var res = await orig('hg_login', args);
    if (res && res.ok) return res;
    try {
      var t = await orig('hg_teacher_login', { p_password: 'demo1234' });
      if (!t || !t.ok) return res;
      var c = await orig('hg_t_create_students', { p_token: t.token, p_grade: 1, p_klass: 20, p_from: 50, p_to: 50 });
      var pin = c && c[0] && c[0].pin;
      if (!pin) { var rp = await orig('hg_t_reset_pin', { p_token: t.token, p_sid: TEST }); pin = rp && rp.pin; }
      if (pin) return orig('hg_login', { p_sid: TEST, p_pin: pin });
    } catch (e) {}
    return res;
  };
  M.__hgStage = 1;
})();
