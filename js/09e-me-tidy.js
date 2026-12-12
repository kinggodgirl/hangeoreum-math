/* ───────── [T146] 내 기록 정리 HG_ME2 ─────────
 * 내 기록(#me)을 다 그린 뒤(me 끼울 자리 90번) 화면만 다듬어요. 기록·포인트·배지 규칙은 건드리지 않아요.
 *  1) 맨 위에 숫자 한 줄(포인트 · 연속 · 배지 · 숙달), 그 아래 나의 길 · 주간 목표 · 처음과 지금 · 🙋 모르겠어요(있을 때만) · 내 캐릭터
 *  2) 배지는 받은 것만 보이고, 못 받은 배지 · 차시별 진도표 · 포인트 받는 방법은 '… 보기 ▾'로 접어요(휴대폰 13장 → 2~3장)
 *  3) 상자 안 상자 없이: 큰 상자는 없애고 여백 · 나눔 줄로 묶어요. 못 받은 배지는 흐리게가 아니라 🔒로
 *  4) 로그인 상자는 맨 아래로, 로그아웃은 한 번 더 묻고 해요
 * 조각은 지우지 않고 자리만 옮겨요(둘러보기 · 처음 왔나요가 찾는 .acct · #goalCard · .me-av는 그대로 있어요). */
(() => {
const CSS = `.me2 .unit-head p{display:none}
.me2>.card.panel{border:0;background:transparent;box-shadow:none;padding:16px 0 0;margin:0 0 16px;border-top:1px solid var(--line);border-radius:0}
.me2>.card.panel h2{font-size:var(--fs-20);margin:0 0 10px}
.me2 .bigstats{margin:4px 0 18px;gap:10px 24px}
.me2 .bigstats .stat b{font-size:var(--fs-24)}
.me2 [hidden]{display:none!important}
.me2 .me-av{flex-wrap:nowrap;align-items:flex-start}.me2 .me-av>div:last-child{min-width:0}
.me2 .me-av .av-stage{width:auto;height:auto;min-width:174px;min-height:174px;background:none}
.me2 .me-av h2{font-size:var(--fs-18)!important}
.me2 .badge{border-color:var(--line-strong)}
.me2 .badge.off{opacity:1;background:var(--paper);border-color:var(--line)}
.me2 .badge small{font-size:var(--fs-13)}
/* [T185] 규칙 14: '나의 길 고르기' 옆 같은 뜻 한 줄 빼기 · 받은 날짜는 한 줄로 */
.me2 #goalCard:has(.goalOk) .g-head .k{display:none}
.me2 .badge:not(.off) small{white-space:nowrap}
.me2 #goalCard .goal-opt{border-color:var(--line-strong)}
.me2-fold{margin:10px 0 0}
.me2-fold>summary{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border:1.5px solid var(--line-strong);border-radius:var(--r-md);background:var(--card);font-weight:700;font-size:var(--fs-15);cursor:pointer;list-style:none}
.me2-fold>summary::-webkit-details-marker{display:none}
.me2-fold>summary::after{content:' ▾'}.me2-fold[open]>summary::after{content:' ▴'}
.me2-fold[open]>summary{margin-bottom:12px}
.me2-sum{margin:0 0 4px;color:var(--ink-soft);font-size:var(--fs-15)}
.me2 .acct{font-size:var(--fs-14);color:var(--ink-soft)}
.me2 .acct .btn{min-height:44px}
.me2-out{display:flex;gap:8px;flex-wrap:wrap;align-items:center;width:100%;font-size:var(--fs-15);color:var(--ink)}`;
function css() { if (document.getElementById('hg-me2-css')) return; const t = document.createElement('style'); t.id = 'hg-me2-css'; t.textContent = CSS; document.head.appendChild(t); }
const D = document;
const mk = (tag, cls, html) => { const e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
/** 접는 칸: <details><summary>label</summary>…els</details>. els가 없으면 null */
function fold(label, els) {
  els = els.filter(Boolean); if (!els.length) return null;
  const d = /** @type {HTMLDetailsElement} */ (mk('details', 'me2-fold')); d.append(mk('summary', '', label)); els.forEach(e => d.append(e)); return d;
}
/* 받은 배지 / 못 받은 배지로 나누기(화면 없음): [{on, nm}] → {on:[…], off:[…]} */
function split(list) { const on = [], off = []; (list || []).forEach(b => (b && b.on ? on : off).push(b)); return { on, off }; }
function badges(panel) {
  const box = panel.querySelector('.badges'); if (!box) return;
  const all = [...box.querySelectorAll('.badge')], S = split(all.map(e => ({ on: !e.classList.contains('off'), e })));
  S.off.forEach(({ e }) => { const b = e.querySelector('b'); if (b && !/^🔒/.test(b.textContent || '')) b.textContent = '🔒 ' + b.textContent; });
  const offBox = mk('div', 'badges'); S.off.forEach(({ e }) => offBox.append(e));
  if (!S.on.length) box.replaceWith(mk('p', 'me2-sum', '아직 받은 배지가 없어요. 문제를 끝까지 풀면 받아요.'));
  const f = fold(`아직 못 받은 배지 ${S.off.length}개 보기`, S.off.length ? [offBox] : []);
  if (f) panel.append(f);
}
function logout(acct) {
  const b = acct.querySelector('.meOut'); if (!b || acct.querySelector('.me2-ask')) return;
  b.hidden = true; b.style.display = 'none';
  const ask = mk('button', 'btn me2-ask', '로그아웃'); /** @type {any} */ (ask).type = 'button';
  const row = mk('div', 'me2-out', '<span>정말 로그아웃할까요?</span>'); row.hidden = true;
  const yes = mk('button', 'btn', '네, 로그아웃'), no = mk('button', 'btn ghost', '그대로 있을게요');
  /** @type {any} */ (yes).type = 'button'; /** @type {any} */ (no).type = 'button';
  row.append(yes, no); b.after(ask, row);
  ask.onclick = () => { ask.hidden = true; row.hidden = false; };
  no.onclick = () => { ask.hidden = false; row.hidden = true; };
  yes.onclick = () => b.click();
}
function tidy(root) {
  if (!root || !root.querySelector || root.classList.contains('me2')) return;
  const head = root.querySelector('.unit-head'); if (!head) return;
  css(); root.classList.add('me2');
  const panels = [...root.querySelectorAll(':scope > .card.panel')];
  const has = sel => panels.find(p => p.matches(sel) || p.querySelector(sel));
  const acct = has('.acct') && root.querySelector('.acct'), goal = root.querySelector('#goalCard'), ask = root.querySelector('#askCard'), av = root.querySelector('.me-av');
  const statP = has('.bigstats'), stats = statP && statP.querySelector('.bigstats');
  const prog = panels.find(p => /진도|차시별 진행/.test((p.querySelector('h2') || {}).textContent || ''));
  const pts = has('.pts-how');
  let at = head;
  const put = e => { if (e) { at.after(e); at = e; } };
  if (stats) put(stats);
  put(goal);
  put(root.querySelector('#wkCard')); put(root.querySelector('#growCard'));
  if (ask && !ask.querySelector('li')) ask.hidden = true; else put(ask);
  put(av);
  if (av) av.querySelectorAll('.btn.primary').forEach(b => b.classList.remove('primary'));
  if (statP) { badges(statP); put(statP); }
  if (prog) {
    const h = prog.querySelector('h2'), sm = h && h.querySelector('small'), rest = [...prog.children].filter(e => e !== h);
    if (h && sm) { h.textContent = '교과서 한 걸음 진도'; put(prog); prog.append(mk('p', 'me2-sum', (sm.textContent || '').replace(/[()]/g, '').trim())); }
    else put(prog);
    const f = fold('차시별 진도표 보기', rest); if (f) prog.append(f);
  }
  if (pts) {
    const h = pts.querySelector('h2'), rest = [...pts.children].filter(e => e !== h);
    if (h) h.remove();
    rest.unshift(mk('p', 'me2-sum', '포인트는 정답보다 <b>끝까지 해 본 것</b>에 더 많이 줘요.'));
    const f = fold('포인트 받는 방법 보기', rest); if (f) pts.append(f);
    put(pts);
  }
  if (acct) { const p = acct.closest('.card.panel') || acct; put(p); logout(acct); }
}
const W = /** @type {any} */ (window);
W.HG_ME2 = { tidy, split };
if (W.HG_HOOKS) W.HG_HOOKS.on('me', a => tidy(a || document.getElementById('app')), 90);
/* 다른 화면으로 가면 .me2 표시를 떼요(#app은 화면마다 다시 그려져도 그대로 남는 상자예요) */
if (typeof addEventListener === 'function') addEventListener('hashchange', () => { const r = document.getElementById('app'); if (r && !/^#me\b/.test(location.hash || '')) r.classList.remove('me2'); });
})();
