/* ───────── [T115] 홈 정리 HG_HOME2 (디자인 시안 '지금 느낌 그대로 · 사용 경험 개선'의 홈) ─────────
 * 홈을 다 그린 뒤(home 끼울 자리 60번) 화면만 다듬어요. 기록 · 길잡이 규칙은 건드리지 않아요.
 *  1) 오늘의 길잡이: '몇 개 가운데 몇 개 끝' 진행 막대, 줄은 번호 · 이름 · 한 줄 설명, 지금 할 줄의 버튼만 크게
 *  2) 바로 가기 네 칸: 교과서 한 걸음 · 기초 연산 · 내 기록 · 놀이
 *  3) [T116] 홈은 '오늘 뭐 하지?'만: 지금 하는 단원 카드 하나 · 보스 도전 한 줄만 남기고,
 *     다른 단원 · 숫자야구 · 좌표 해전은 '더 보기'로 접고, 기초 연산 칸 · 준비 중 글은 숨겨요(바로 가기로 가요). 큰 소개글은 로그인하면 숨겨요 */
(() => {
const CSS = `#guide .g-prog{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:8px 0 2px}#guide .g-prog i{display:block;height:6px;border-radius:3px;background:var(--ok)}
/* [T117] 휴대폰에서 글이 한 글자씩 떨어지던 곳: 복습 추천 띠는 글 → 버튼 순서로 쌓고, 버튼 글은 줄바꿈하지 않아요 */
#guide .ct-drev-card{display:block;padding:12px 14px}
#guide .ct-drev-txt b{font-size:var(--fs-16);line-height:1.4;word-break:keep-all;text-wrap:balance}
#guide .ct-drev-txt small{display:block;margin-top:2px;line-height:1.5}
#guide .ct-drev-act{margin-top:10px;gap:10px}
#guide .ct-drev-act .btn{white-space:nowrap}#guide .ct-drev-act .btn.primary{flex:1;min-width:0;min-height:48px;justify-content:center}#guide .ct-drev-act .btn.ghost{flex:none;padding-left:12px;padding-right:12px}
#guide .ct-drev-txt small,#guide .gm-band p{word-break:keep-all}
#guide .gm-band{padding:8px 12px;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 12px}#guide .gm-band .gm-bt p{margin:0;font-size:var(--fs-13)}#guide .gm-band .gm-bi,#guide .gm-band .gm-chip{display:none}#guide .gm-band .gm-bc{margin:0}
#guide .gsteps li:not(.g-sub){display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;column-gap:12px;row-gap:10px}
#guide .gsteps li:not(.g-sub)>img{display:none}
#guide .gsteps .gt{min-width:0}#guide .gsteps .gt b{display:block}
#guide .gsteps .gt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h2-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0}
.h2-tile{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1.5px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--ink);text-decoration:none;font:inherit;text-align:left;cursor:pointer;min-height:56px}
.h2-tile b{font-size:var(--fs-16)}.h2-tile small{font-size:var(--fs-13);color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h2-tile:hover{border-color:var(--ink)}
.h2-hide{display:none!important}
#bossCard.h2-slim .boss-mini{display:none}#bossCard.h2-slim{padding-bottom:14px}
.h2-more{display:block;width:100%;margin-top:8px;padding:10px;border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--card);color:var(--ink);font:inherit;font-size:var(--fs-14);font-weight:700;cursor:pointer;min-height:44px}
@media (max-width:600px){.h2-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
#guide{padding:14px}
#guide .gsteps li.cur{grid-template-columns:28px minmax(0,1fr)}
#guide .gsteps li.cur .btn{grid-column:1/-1;min-height:52px;justify-content:center;font-size:var(--fs-17)}}`;
function css() { if (document.getElementById('hg-home2-css')) return; const t = document.createElement('style'); t.id = 'hg-home2-css'; t.textContent = CSS; document.head.appendChild(t); }

/* '… · 1/3' → [1, 3] (화면 없음) */
function count(txt) { const m = String(txt || '').match(/(\d+)\s*\/\s*(\d+)\s*$/); return m && +m[2] > 0 ? [Math.min(+m[1], +m[2]), +m[2]] : null; }

function guide(root) {
  const g = root.querySelector('#guide'); if (!g || g.querySelector('.g-prog')) return;
  const k = g.querySelector('.g-head .k'), c = k ? count(k.textContent) : null;
  if (k && c) {
    k.textContent = c[0] >= c[1] ? `오늘 ${c[1]}개를 다 했어요` : `${c[1]}개 가운데 ${c[0]}개 끝`;
    const bar = document.createElement('div'); bar.className = 'g-prog'; bar.setAttribute('role', 'img'); bar.setAttribute('aria-label', k.textContent);
    bar.innerHTML = `<i style="width:${Math.round(100 * c[0] / c[1])}%"></i>`;
    g.querySelector('.g-head').after(bar);
  }
}
function tiles(root) {
  const g = root.querySelector('#guide'); if (!g || root.querySelector('.h2-tiles')) return;
  const secs = [...root.querySelectorAll('.sec-title')], find = re => secs.find(s => re.test(s.textContent || ''));
  const T = [['교과서 한 걸음', '단원과 차시', find(/교과서 한 걸음/), ''], ['기초 연산', '계산 연습', null, '#calc'], ['내 기록', '배지 · 복습 노트', null, '#me'], ['놀이', '보스 도전 · 게임', find(/포인트와 게임/), '']];
  const box = document.createElement('nav'); box.className = 'h2-tiles'; box.setAttribute('aria-label', '바로 가기');
  T.forEach(([b, s, sec, href]) => {
    if (!sec && !href) return;
    const e = document.createElement(href ? 'a' : 'button'); e.className = 'h2-tile';
    if (href) e.setAttribute('href', href); else { e.setAttribute('type', 'button'); e.onclick = () => { const g = /놀이/.test(b) ? root.querySelector('.h2-g[aria-expanded="false"]') : null; if (g) g.click(); try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { sec.scrollIntoView(); } }; }
    e.innerHTML = `<b>${b}</b><small>${s}</small>`; box.appendChild(e);
  });
  g.after(box);
}
/* 접었다 펴는 버튼: els를 숨기고 '…보기 ▾' 버튼을 after 뒤에 둬요 */
function fold(els, after, label, cls) {
  els = els.filter(Boolean); if (!els.length || !after) return null;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'h2-more ' + cls;
  const set = shut => { els.forEach(e => e.classList.toggle('h2-hide', shut)); b.textContent = shut ? `${label} 보기 ▾` : `${label} 접기 ▴`; b.setAttribute('aria-expanded', String(!shut)); };
  b.onclick = () => set(b.getAttribute('aria-expanded') === 'true');
  set(true); after.after(b); return b;
}
/* 지금 하는 단원: 길잡이의 지금 줄이 가리키는 차시가 든 단원 → 없으면 하다 만 단원 → 첫 단원 */
function units(root) {
  const cards = [...root.querySelectorAll('.ucard')]; if (cards.length < 2 || root.querySelector('.h2-u')) return;
  const cur = root.querySelector('#guide .gsteps li.cur a[href^="#"]'), lid = cur ? (cur.getAttribute('href') || '').slice(1).split('-')[0] : '';
  let open = lid ? cards.find(c => c.querySelector(`.uc-ls a[href="#${lid}"]`)) : null;
  if (!open) open = cards.find(c => { const b = c.querySelector('.uc-bar'), v = b ? +b.getAttribute('aria-valuenow') : 0; return v > 0 && v < 100; }) || cards[0];
  fold(cards.filter(c => c !== open), root.querySelector('.units'), `다른 단원 ${cards.length - 1}개`, 'h2-u');
}
function lean(root) {
  if (root.querySelector('.h2-g')) return;
  const who = document.getElementById('whoChip'), inn = !!who && who.style.display !== 'none' && !/로그인/.test(who.textContent || '');
  const hero = root.querySelector('.hero'); if (hero && inn) hero.classList.add('h2-hide');
  const boss = root.querySelector('#bossCard'); if (boss) boss.classList.add('h2-slim');
  const games = [...root.querySelectorAll('a.bb-strip')];
  if (games.length) fold(games, games[games.length - 1], '숫자야구 · 좌표 해전', 'h2-g');
  const calc = root.querySelector('.calc-strip'), ct = calc ? calc.previousElementSibling : null;
  [calc, ct && ct.classList.contains('sec-title') ? ct : null, root.querySelector('.units-soon')].forEach(e => { if (e) e.classList.add('h2-hide'); });
}
function tidy(root) { if (!root || !root.querySelector) return; css(); guide(root); tiles(root); units(root); lean(root); }
const W = /** @type {any} */ (window);
W.HG_HOME2 = { tidy, count };
if (W.HG_HOOKS) W.HG_HOOKS.on('home', a => tidy(a || document.getElementById('app')), 60);
})();
