/* ───────── [T157] 도움 단추 하나 HG_HELP ─────────
 * 선생님 결정(2026-12-12): 도움 길 셋(✋ 선생님 도와주세요 · 🙋 모르겠어요 · ⚑ 이 문제 이상해요)을 떠 있는 단추 하나로.
 *  - 학생에게 떠 있는 단추는 ✋ 하나(#helpBtn). 누르면 작은 창에서 고르기:
 *      ✋ 선생님 불러요(손 들기 · 이미 들었으면 손 내리기)   ← 로그인한 학생 + 서버에 hg_help가 있을 때
 *      🙋 모르겠어요(기록해 두고 나중에 같이 봐요)            ← 차시 · 기초 연산 · 복습 화면, 또는 문제가 보일 때
 *      ⚑ 이 문제가 이상해요 / 이 화면이 이상해요(선생님께 알려요)
 *  - 문제 화면에서는 문제 자리 표시(.rep-row[hidden], js/09r-report.js)를 찾아 '이 문제'로 열어요(위치 · 문제 글이 같이 가요).
 *  - 집중 화면(.pf-fs 공용 문제 · .ld-fs 계단)에서는 ✋이 머리줄 ⭐ 오른쪽에 붙어요(키패드 · 확인 단추를 가리지 않게).
 *  - 손 들기 신호(hg_help) · 위치(liveLoc) · LIVEX는 js/03-teacher.js 그대로. 그 파일의 helpBtn()은 HG_HELP.sync()만 불러요.
 * 무엇을 보여 줄지는 items(화면 없음)와 tests/checks/T157-help-names.mjs */
(() => {
const W = /** @type {any} */ (window);
/** 보여 줄 고르기(화면 없음). o = {student, live, raised, route, prob, here} → [{k, t, s}] */
function items(o) {
  o = o || {};
  const out = [];
  if (o.student && o.live) out.push(o.raised
    ? { k: 'hand', t: '✋ 손 내리기', s: '선생님이 오셨으면 눌러요' }
    : { k: 'hand', t: '✋ 선생님 불러요', s: '선생님 화면에 손 든 것이 보여요' });
  if (o.prob || o.route) out.push({ k: 'ask', t: '🙋 모르겠어요', s: '기록해 두고 나중에 선생님과 같이 봐요' });
  if (o.prob) out.push({ k: 'rep', t: '⚑ 이 문제가 이상해요', s: '정답이나 그림이 틀린 것 같을 때' });
  else if (o.route || o.here) out.push({ k: 'rep', t: '⚑ 이 화면이 이상해요', s: '글이나 그림이 틀린 것 같을 때' });
  return out;
}
const NO_ROUTE = /^(login|teacher|bossview)/;
const hashNow = () => String(location.hash || '').replace(/^#/, '');
/* 지금 보이는 문제 자리 표시: 집중 화면 안의 것을 먼저, 없으면 화면에 보이는 것 가운데 마지막 */
function anchor() {
  const A = Array.from(document.querySelectorAll('.rep-row')).filter(r => {
    const p = /** @type {any} */ (r).parentElement; return p && p.getClientRects().length > 0 && (/** @type {any} */ (r)._hgRep || /** @type {any} */ (r)._hgAsk);
  });
  const fs = A.filter(r => r.closest('.pf-fs,.ld-fs'));
  const L = fs.length ? fs : A;
  return /** @type {any} */ (L[L.length - 1] || null);
}
const live = () => typeof LIVEX !== 'undefined' ? LIVEX : null;
function state() {
  const X = live(), a = anchor();
  return {
    student: typeof isStudent === 'function' && isStudent(), live: !!X && !X.missing, raised: !!(X && X.help),
    route: !!(W.HG_ASK && W.HG_ASK.routeOk && W.HG_ASK.routeOk()), prob: !!a, here: false, a,
  };
}
const CSS = `.hghelp-back{position:fixed;inset:0;z-index:85;background:rgba(29,38,64,.35);display:flex;align-items:flex-end;justify-content:flex-end;padding:16px}
.hghelp-pop{background:var(--card);color:var(--ink);border-radius:var(--r-lg);width:100%;max-width:340px;padding:14px;box-shadow:0 12px 36px rgba(29,38,64,.3);margin-bottom:64px}
.hghelp-h{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px;font-size:var(--fs-16);font-weight:700}
.hghelp-x{width:40px;height:40px;border:0;background:transparent;color:var(--ink);font-size:var(--fs-20);cursor:pointer;border-radius:var(--r-sm)}
.hghelp-it{display:block;width:100%;min-height:56px;text-align:left;margin:0 0 8px;padding:9px 14px;background:var(--card);color:var(--ink);border:1.5px solid var(--line-strong);border-radius:var(--r-md);font:inherit;cursor:pointer}
.hghelp-it:last-child{margin-bottom:0}.hghelp-it:hover{border-color:var(--ink)}
.hghelp-it b{display:block;font-size:var(--fs-16)}.hghelp-it small{display:block;margin-top:2px;font-size:var(--fs-13);color:var(--ink-soft)}
.hghelp-it.on{border-color:var(--bad)}
.rep-row[hidden]{display:none!important}
@media (max-width:760px){.hghelp-back{padding:10px;justify-content:center}.hghelp-pop{max-width:none;margin-bottom:60px}}
/* [T254] 선생님 결정 2026-12-21: ✋은 어느 화면에서나 머리줄 ⭐ 오른쪽. 떠서 글 · 단추를 가리지 않아요 */
html body .helpbtn{top:8px;bottom:auto;right:max(12px,calc((100vw - 1120px)/2 + 20px));width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;box-shadow:none;z-index:57}
html body .helpbtn .ht{display:none}html body .helpbtn .hi{font-size:20px;margin:0}
html body.has-help .top .wrap{padding-right:72px}html body.has-help main,html body.has-help #app{padding-bottom:0}html body.has-help main{padding-bottom:64px}
html body .hghelp-back{align-items:flex-start}html body .hghelp-pop{margin:52px 0 0}
html body:has(.pf-fs) .helpbtn,html body:has(.ld-fs) .helpbtn{right:12px;top:8px;bottom:auto;right:12px;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;box-shadow:none;z-index:57}
html body:has(.pf-fs) .helpbtn .ht,html body:has(.ld-fs) .helpbtn .ht{display:none}
html body:has(.pf-fs) .helpbtn .hi,html body:has(.ld-fs) .helpbtn .hi{font-size:20px;margin:0}
body.has-help .pf-pts,body.has-help .ld-pts{margin-right:52px}
html body.has-help:has(.pf-fs) .tt-btn,html body.has-help:has(.ld-fs) .tt-btn{right:62px}
body.has-help:has(.tt-btn) .pf-pts,body.has-help:has(.tt-btn) .ld-pts{margin-right:100px}
html body:has(.pf-fs) .hghelp-back,html body:has(.ld-fs) .hghelp-back{align-items:flex-start}
html body:has(.pf-fs) .hghelp-pop,html body:has(.ld-fs) .hghelp-pop{margin:52px 0 0}`;
function css() { if (document.getElementById('hg-help-css')) return; const t = document.createElement('style'); t.id = 'hg-help-css'; t.textContent = CSS; document.head.appendChild(t); }
let pop = null;
function close() { if (pop) { pop.remove(); pop = null; document.removeEventListener('keydown', onKey); } }
const onKey = e => { if (e.key === 'Escape') close(); };
async function hand(on) {
  const X = live(); if (!X) return;
  try {
    await API.call('hg_help', { p_token: AUTH.token, p_on: on, p_loc: typeof liveLoc === 'function' ? liveLoc() : '' });
    X.help = on; toast(on ? '선생님 화면에 손든 것을 알렸어요. 잠깐 기다려 주세요.' : '손을 내렸어요.');
  } catch (e) { if (typeof isMissingFn === 'function' && isMissingFn(e)) X.missing = true; else toast(e.message); }
  sync();
}
function open() {
  close(); css();
  const S = state(), L = items(S); if (!L.length) return null;
  const back = document.createElement('div'); back.className = 'hghelp-back';
  back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true'); back.setAttribute('aria-label', '도움 고르기');
  back.innerHTML = `<div class="hghelp-pop"><div class="hghelp-h"><span>무엇이 필요해요?</span><button type="button" class="hghelp-x" aria-label="닫기">✕</button></div>${L.map(x => `<button type="button" class="hghelp-it${x.k === 'hand' && S.raised ? ' on' : ''}" data-k="${x.k}"><b>${x.t}</b><small>${x.s}</small></button>`).join('')}</div>`;
  document.body.appendChild(back); pop = back;
  document.addEventListener('keydown', onKey);
  back.onclick = e => { if (e.target === back) close(); };
  /** @type {any} */ (back.querySelector('.hghelp-x')).onclick = close;
  back.querySelectorAll('.hghelp-it').forEach(b => { /** @type {any} */ (b).onclick = () => {
    const k = /** @type {any} */ (b).dataset.k, a = S.a; close();
    if (k === 'hand') hand(!S.raised);
    else if (k === 'ask' && W.HG_ASK) W.HG_ASK.open(a && a._hgAsk ? a._hgAsk() : {});
    else if (k === 'rep' && W.HG_REPORT) { if (a && a._hgRep) a._hgRep(); else W.HG_REPORT.openHere({ lesson: hashNow().split('-')[0] || 'etc' }); }
  }; });
  setTimeout(() => { try { /** @type {any} */ (back.querySelector('.hghelp-it')).focus(); } catch (e) { /* 없음 */ } }, 30);
  return back;
}
/* ✋ 단추 그리기(T254부터 머리줄 자리)(화면을 옮기거나 손 든 상태가 바뀔 때마다) */
function sync() {
  if (typeof document !== 'object' || !document.body) return;
  let b = /** @type {any} */ (document.getElementById('helpBtn'));
  const S = state();
  const show = !NO_ROUTE.test(hashNow()) && (items(S).length > 0 || S.route);
  if (!show) { if (b) b.remove(); document.body.classList.remove('has-help'); close(); return; }
  css();
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'helpBtn'; b.className = 'helpbtn'; b.onclick = () => (pop ? close() : open()); document.body.appendChild(b); }
  b.classList.toggle('on', S.raised);
  b.innerHTML = S.raised ? '<span class="hi">✋</span><span class="ht">손 들었어요</span>' : '<span class="hi">✋</span><span class="ht">도움</span>';
  b.setAttribute('aria-label', S.raised ? '손 들었어요. 누르면 도움 고르기가 열려요' : '도움: 선생님 부르기 · 모르겠어요 · 이상해요');
  b.setAttribute('aria-haspopup', 'dialog');
  document.body.classList.add('has-help');
}
if (typeof document === 'object' && document && typeof addEventListener === 'function') {
  addEventListener('hashchange', () => { close(); setTimeout(sync, 0); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync); else setTimeout(sync, 0);
}
W.HG_HELP = { items, sync, open, close };
})();
