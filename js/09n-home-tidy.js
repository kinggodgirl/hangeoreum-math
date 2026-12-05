/* ───────── [T115] 홈 정리 HG_HOME2 (디자인 시안 '지금 느낌 그대로 · 사용 경험 개선'의 홈) ─────────
 * 홈을 다 그린 뒤(home 끼울 자리 60번) 화면만 다듬어요. 기록 · 길잡이 규칙은 건드리지 않아요.
 *  1) 오늘의 길잡이: '몇 개 가운데 몇 개 끝' 진행 막대, 줄은 번호 · 이름 · 한 줄 설명, 지금 할 줄의 버튼만 크게
 *  2) 바로 가기 네 칸: 교과서 한 걸음 · 기초 연산 · 내 기록 · 놀이
 *  3) 단원 카드: 지금 하는 단원만 차시 목록을 펴고, 나머지는 '차시 n개 보기'로 접어요 */
(() => {
const CSS = `#guide .g-prog{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:8px 0 2px}#guide .g-prog i{display:block;height:6px;border-radius:3px;background:var(--ok)}
#guide .gm-band{padding:8px 12px}#guide .gm-band .gm-bt p{margin:0;font-size:var(--fs-13)}#guide .gm-band .gm-bi,#guide .gm-band .gm-chip{display:none}#guide .gm-band .gm-bc{margin-top:2px}
#guide .gsteps li:not(.g-sub){display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;column-gap:12px;row-gap:10px}
#guide .gsteps li:not(.g-sub)>img{display:none}
#guide .gsteps .gt{min-width:0}#guide .gsteps .gt b{display:block}
#guide .gsteps .gt small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h2-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0}
.h2-tile{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1.5px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--ink);text-decoration:none;font:inherit;text-align:left;cursor:pointer;min-height:56px}
.h2-tile b{font-size:var(--fs-16)}.h2-tile small{font-size:var(--fs-13);color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h2-tile:hover{border-color:var(--ink)}
.ucard.h2-shut .uc-ls{display:none}
.h2-more{display:block;width:100%;margin-top:8px;padding:10px;border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--card);color:var(--ink);font:inherit;font-size:var(--fs-14);font-weight:700;cursor:pointer;min-height:44px}
@media (max-width:600px){.h2-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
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
    if (href) e.setAttribute('href', href); else { e.setAttribute('type', 'button'); e.onclick = () => { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { sec.scrollIntoView(); } }; }
    e.innerHTML = `<b>${b}</b><small>${s}</small>`; box.appendChild(e);
  });
  g.after(box);
}
/* 지금 하는 단원: 길잡이의 지금 줄이 가리키는 차시가 든 단원 → 없으면 하다 만 단원 → 첫 단원 */
function units(root) {
  const cards = [...root.querySelectorAll('.ucard')]; if (cards.length < 2 || root.querySelector('.h2-more')) return;
  const cur = root.querySelector('#guide .gsteps li.cur a[href^="#"]'), lid = cur ? (cur.getAttribute('href') || '').slice(1).split('-')[0] : '';
  let open = lid ? cards.find(c => c.querySelector(`.uc-ls a[href="#${lid}"]`)) : null;
  if (!open) open = cards.find(c => { const b = c.querySelector('.uc-bar'), v = b ? +b.getAttribute('aria-valuenow') : 0; return v > 0 && v < 100; }) || cards[0];
  cards.forEach(c => {
    const ls = c.querySelector('.uc-ls'); if (!ls || c === open) return;
    const n = ls.querySelectorAll('li').length, b = document.createElement('button');
    b.type = 'button'; b.className = 'h2-more'; b.setAttribute('aria-expanded', 'false');
    const set = shut => { c.classList.toggle('h2-shut', shut); b.textContent = shut ? `차시 ${n}개 보기 ▾` : '차시 접기 ▴'; b.setAttribute('aria-expanded', String(!shut)); };
    b.onclick = () => set(!c.classList.contains('h2-shut'));
    set(true); ls.before(b);
  });
}
function tidy(root) { if (!root || !root.querySelector) return; css(); guide(root); tiles(root); units(root); }
const W = /** @type {any} */ (window);
W.HG_HOME2 = { tidy, count };
if (W.HG_HOOKS) W.HG_HOOKS.on('home', a => tidy(a || document.getElementById('app')), 60);
})();
