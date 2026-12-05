/* ───────── [T118] 🧪 테스트 도구 HG_TEST (테스트 계정 1-20-50 전용) ─────────
 * 화면을 확인하다 눌러 버린 것을 되돌리고, 보고 싶은 화면을 골라서 가는 작은 상자.
 * 📍 위치 복사 버튼 위에 🧪 버튼이 생겨요. 다른 계정에는 아무것도 보이지 않고, 아무 기록도 바꾸지 않아요.
 *  - 되돌리기: 복습 추천 다시 보이기 · 이 차시 기록 지우기(두 번 눌러야 지워요)
 *  - 바로 가기: 차시 · 걸음 · 탭 · 유형 · 칸을 골라 `#go=…`(js/09j-jump.js)로
 * 되돌린 기록은 서버와 합쳐도 되살아나지 않게 HG_JUMP.holdKeys로 30분 지켜요.
 * 새 되돌리기는 ACTS에 한 줄: {id, label, keys(지금 화면) → 지울 맨 위 칸 이름들, sure?} */
(() => {
const W = /** @type {any} */ (window);
const isTest = () => !!(W.HG_LOC && typeof W.HG_LOC.isTestAccount === 'function' && W.HG_LOC.isTestAccount());
const curLesson = () => { const m = (location.hash || '').match(/^#([a-z0-9]+)/i), LS = typeof LESSONS !== 'undefined' && Array.isArray(LESSONS) ? LESSONS : []; return m && LS.find(l => l.id === m[1]) ? m[1] : ''; };
/* 되돌리기 목록(화면 없음): keys()가 지울 칸 이름을 돌려줘요. 빈 배열이면 지금은 할 수 없는 것 */
const ACTS = [
  { id: 'drev', label: '복습 추천 다시 보이기', note: "'오늘은 닫기' · 오늘 한 표시를 지워요", keys: () => ['_drevSkip', '_drevDone'] },
  { id: 'lesson', label: '이 차시 기록 지우기', note: '처음 들어온 학생의 화면을 볼 때', sure: true, keys: () => (curLesson() ? [curLesson()] : []) },
];
function undo(id) {
  const a = ACTS.find(x => x.id === id), D = typeof DB === 'object' && DB ? /** @type {any} */ (DB) : null;
  if (!a || !D || !isTest()) return [];
  const ks = a.keys().filter(k => D[k] !== undefined);
  ks.forEach(k => { delete D[k]; });
  if (W.HG_JUMP && typeof W.HG_JUMP.holdKeys === 'function') W.HG_JUMP.holdKeys(a.keys());
  if (typeof save === 'function') save();
  return ks;
}
const CSS = `.tt-btn{position:fixed;left:16px;bottom:68px;z-index:56;width:44px;height:44px;border-radius:50%;border:2px solid var(--accent);background:var(--card);font-size:20px;cursor:pointer;box-shadow:0 4px 14px rgba(29,38,64,.2)}
body:has(.ld-fs) .tt-btn{bottom:128px}
.tt-pop{position:fixed;left:12px;right:12px;bottom:12px;z-index:58;max-width:420px;max-height:80vh;overflow:auto;background:var(--card);border:1.5px solid var(--ink);border-radius:var(--r-lg);padding:14px;box-shadow:0 10px 30px rgba(29,38,64,.25);display:flex;flex-direction:column;gap:10px}
.tt-pop h3{margin:0;font-size:var(--fs-16);display:flex;justify-content:space-between;align-items:center}
.tt-pop h4{margin:6px 0 0;font-size:var(--fs-13);color:var(--ink-soft)}
.tt-x{border:0;background:transparent;font-size:20px;width:44px;height:36px;cursor:pointer;color:var(--ink)}
.tt-act{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;padding:10px 12px;border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--card);font:inherit;text-align:left;cursor:pointer;min-height:48px;color:var(--ink)}
.tt-act b{font-size:var(--fs-15)}.tt-act small{font-size:var(--fs-13);color:var(--ink-soft)}.tt-act.arm{border-color:var(--bad);background:var(--bad-soft)}.tt-act:disabled{opacity:.45;cursor:default}
.tt-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tt-row label{display:flex;flex-direction:column;gap:2px;font-size:var(--fs-12);color:var(--ink-soft)}
.tt-row select{font:inherit;font-size:var(--fs-15);padding:8px;border:1.5px solid var(--line);border-radius:var(--r-sm);background:var(--card);color:var(--ink);min-height:44px}
.tt-pop .btn{min-height:48px;justify-content:center}`;
function css() { if (document.getElementById('hg-tt-css')) return; const t = document.createElement('style'); t.id = 'hg-tt-css'; t.textContent = CSS; document.head.appendChild(t); }
const opt = (v, t, sel) => `<option value="${v}"${sel ? ' selected' : ''}>${t}</option>`;
function open() {
  close(); css();
  const LS = typeof LESSONS !== 'undefined' && Array.isArray(LESSONS) ? LESSONS : [], cur = curLesson();
  const SP = W.HG_TRACKS && W.HG_TRACKS.specs ? W.HG_TRACKS.specs : {};
  const les = LS.filter(l => SP[l.id]);
  const p = document.createElement('div'); p.className = 'tt-pop'; p.id = 'ttPop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', '테스트 도구');
  p.innerHTML = `<h3>🧪 테스트 도구 <button type="button" class="tt-x" aria-label="닫기">✕</button></h3>
    <h4>되돌리기</h4>${ACTS.map(a => `<button type="button" class="tt-act" data-act="${a.id}"${a.keys().length ? '' : ' disabled'}><b>${a.label}</b><small>${a.note}</small></button>`).join('')}
    <h4>바로 가기</h4>
    <div class="tt-row">
      <label>차시<select id="ttL">${les.map(l => opt(l.id, `${l.no}차시 ${l.title}`, l.id === (cur || 'prop'))).join('')}</select></label>
      <label>걸음<select id="ttT">${opt(1, '🌱 첫걸음')}${opt(2, '🌿 한걸음', true)}${opt(3, '🌳 두걸음')}</select></label>
      <label>탭<select id="ttB">${opt('concept', '개념 보기')}${opt('steps', '유형 익히기', true)}${opt('practice', '차시 마무리')}</select></label>
      <label>유형<select id="ttN">${opt('', '고르지 않음')}${[1, 2, 3, 4, 5].map(n => opt(n, '유형 ' + n, n === 1)).join('')}</select></label>
      <label>계단 칸<select id="ttS">${opt('', '고르지 않음')}${opt('goal', '목표 문제')}${opt('ex', '① 예제 채우기', true)}${opt('s2', '② 혼자 풀기')}${opt('s2b', '② 혼자 풀기 나')}${opt('rev', '③ 거꾸로 구하기')}${opt('done', '끝낸 화면')}</select></label>
    </div>
    <button type="button" class="btn primary" id="ttGo">이 화면으로 가기 →</button>`;
  document.body.appendChild(p);
  /** @type {any} */ (p.querySelector('.tt-x')).onclick = close;
  p.querySelectorAll('.tt-act').forEach((/** @type {any} */ b) => { b.onclick = () => {
    const a = ACTS.find(x => x.id === b.dataset.act);
    if (a.sure && !b.classList.contains('arm')) { b.classList.add('arm'); b.querySelector('small').textContent = '한 번 더 누르면 지워요(되돌릴 수 없어요)'; return; }
    const ks = undo(a.id);
    if (typeof toast === 'function') toast(ks.length ? `🧪 ${a.label}: 했어요.` : `🧪 ${a.label}: 지울 것이 없었어요.`);
    close(); if (typeof route === 'function') route();
  }; });
  /** @type {any} */ (p.querySelector('#ttGo')).onclick = () => {
    const v = id => /** @type {any} */ (p.querySelector(id)).value, tab = v('#ttB');
    const parts = [v('#ttL'), v('#ttT'), tab]; if (tab === 'steps' && v('#ttN')) { parts.push(v('#ttN')); if (v('#ttT') === '2' && v('#ttS')) parts.push(v('#ttS')); }
    close(); location.hash = '#go=' + parts.join('.');
  };
}
function close() { const p = document.getElementById('ttPop'); if (p) p.remove(); }
function sync() {
  let b = /** @type {any} */ (document.getElementById('ttBtn'));
  const show = isTest() && !/^#(teacher|bossview|print)/.test(location.hash || '');
  if (!show) { if (b) b.remove(); close(); return; }
  if (b) return;
  css(); b = document.createElement('button'); b.id = 'ttBtn'; b.className = 'tt-btn'; b.type = 'button'; b.setAttribute('aria-label', '테스트 도구 열기'); b.textContent = '🧪';
  b.onclick = () => (document.getElementById('ttPop') ? close() : open());
  document.body.appendChild(b);
}
if (typeof addEventListener === 'function') addEventListener('hashchange', () => { try { sync(); } catch (e) {} });
let n = 0; const first = () => { try { sync(); } catch (e) {} if (++n < 20) setTimeout(first, 500); }; first();
W.HG_TEST = { ACTS, undo, open, close, sync };
})();
