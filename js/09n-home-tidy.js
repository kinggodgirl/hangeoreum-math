/* ───────── [T115] 홈 정리 HG_HOME2 (디자인 시안 '지금 느낌 그대로 · 사용 경험 개선'의 홈) ─────────
 * 홈을 다 그린 뒤(home 끼울 자리 60번) 화면만 다듬어요. 기록 · 길잡이 규칙은 건드리지 않아요.
 *  1) 오늘의 길잡이: '몇 개 가운데 몇 개 끝' 진행 막대, 줄은 번호 · 이름 · 한 줄 설명, 지금 할 줄의 버튼만 크게
 *  2) [T119] 새 홈 구조: 로그인 전에는 처음 화면(도는 입체 + 로그인), 로그인하면 큰 칸 다섯 개(구조 한눈에),
 *     칸을 누르면 그 내용만(오늘의 길잡이 · 교과서 한 걸음 · 놀이는 홈 안에서, 기초 연산 · 내 기록은 그 화면으로)
 *  3) 홈 조각은 지우지 않고 `h2-hide`로 가리기만 해요(다른 기능이 그 조각을 찾아도 그대로 있어요) */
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
.h2-hide,.h2-shut{display:none!important}
.h2-more{display:block;width:100%;margin-top:8px;padding:10px;border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--card);color:var(--ink);font:inherit;font-size:var(--fs-14);font-weight:700;cursor:pointer;min-height:44px}
@media (max-width:600px){#guide{padding:14px}
#guide .gsteps li.cur{grid-template-columns:28px minmax(0,1fr)}
#guide .gsteps li.cur .btn{grid-column:1/-1;min-height:52px;justify-content:center;font-size:var(--fs-17)}}
/* [T119] 새 홈 구조: 처음 화면(로그인 전) → 홈(큰 칸 다섯 개) → 칸을 누르면 그 내용만 */
.h2-brand{font-family:var(--display);font-size:var(--fs-24);font-weight:700;text-align:center;margin:18px 0 0}
.hero.h2-landhero{display:flex;flex-direction:column-reverse;align-items:center;text-align:center;gap:14px;margin:6px 0 10px}
.hero.h2-landhero p,.hero.h2-landhero .hero-note{display:none}.hero.h2-landhero h1{font-size:var(--fs-24);margin:0;line-height:1.4}
.hero.h2-landhero>div:last-child{display:block;width:100%}.hero.h2-landhero .hero-fig{max-width:240px;max-height:240px;margin:0 auto}
.h2-land{display:flex;flex-direction:column;align-items:stretch;gap:10px;max-width:420px;margin:0 auto 24px;text-align:center}
.h2-land small{font-size:var(--fs-15);color:var(--ink-soft);margin-bottom:8px}
.h2-land .btn{min-height:56px;justify-content:center;font-size:var(--fs-18)}
.h2-guest{border:0;background:transparent;color:var(--accent);font:inherit;font-size:var(--fs-15);min-height:48px;cursor:pointer;text-decoration:underline}
.h2-hub{max-width:760px;margin:8px auto 24px}
.h2-hub h1{font-family:var(--display);font-size:var(--fs-24);line-height:1.35;margin:10px 0 14px}
.h2-grid{display:grid;grid-template-columns:1fr;gap:12px}
.h2-card{display:flex;align-items:center;gap:12px;padding:18px 16px;border:1.5px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--ink);font:inherit;text-align:left;text-decoration:none;cursor:pointer;min-height:76px;width:100%}
.h2-card>span:first-child{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.h2-card b{font-size:var(--fs-18)}.h2-card small{font-size:var(--fs-14);color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h2-card i{font-style:normal;font-size:var(--fs-22);color:var(--ink-soft);flex:none}
.h2-card.on{background:var(--hi-soft);border-color:var(--ink)}.h2-card:hover{border-color:var(--ink)}
.h2-bar{display:flex;align-items:center;gap:6px;margin:0 0 10px}
.h2-back{border:0;background:transparent;color:var(--ink);font:inherit;font-size:var(--fs-15);font-weight:700;min-height:44px;padding:0 10px 0 2px;cursor:pointer}
.h2-bar b{font-size:var(--fs-14);color:var(--ink-soft)}
@media (min-width:700px){.h2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.h2-card.on{grid-column:1/-1}}`;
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
/* 접었다 펴는 버튼: els를 숨기고 '…보기 ▾' 버튼을 after 뒤에 둬요 */
function fold(els, after, label, cls) {
  els = els.filter(Boolean); if (!els.length || !after) return null;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'h2-more ' + cls;
  const set = shut => { els.forEach(e => e.classList.toggle('h2-shut', shut)); b.textContent = shut ? `${label} 보기 ▾` : `${label} 접기 ▴`; b.setAttribute('aria-expanded', String(!shut)); };
  b.onclick = () => set(b.getAttribute('aria-expanded') === 'true');
  set(true); after.after(b); return b;
}
/* 지금 하는 단원: 길잡이의 지금 줄이 가리키는 차시가 든 단원 → 없으면 하다 만 단원 → 첫 단원 */
function curUnit(root) {
  const cards = [...root.querySelectorAll('.ucard')];
  const cur = root.querySelector('#guide .gsteps li.cur a[href^="#"]'), lid = cur ? (cur.getAttribute('href') || '').slice(1).split('-')[0] : '';
  let open = lid ? cards.find(c => c.querySelector(`.uc-ls a[href="#${lid}"]`)) : null;
  if (!open) open = cards.find(c => { const b = c.querySelector('.uc-bar'), v = b ? +b.getAttribute('aria-valuenow') : 0; return v > 0 && v < 100; }) || cards[0];
  return { cards, open };
}
function units(root) {
  const { cards, open } = curUnit(root); if (cards.length < 2 || root.querySelector('.h2-u')) return;
  fold(cards.filter(c => c !== open), root.querySelector('.units'), `다른 단원 ${cards.length - 1}개`, 'h2-u');
}

/* 홈 조각이 어느 칸에 속하는지(화면 없음): land 처음 화면 · guide · units · play · none(홈에서는 안 보여요) */
function groupOf(e) {
  const c = e.classList, t = c.contains('sec-title') ? (e.textContent || '') : '';
  if (c.contains('hero')) return 'land';
  if (c.contains('h2-land') || c.contains('h2-brand')) return 'land';
  if (c.contains('h2-hub')) return 'hub';
  if (c.contains('h2-bar')) return 'bar';
  if (c.contains('units') || c.contains('h2-u') || /교과서 한 걸음/.test(t)) return 'units';
  if (c.contains('game-row') || c.contains('bb-strip') || /포인트와 게임/.test(t)) return 'play';
  if (c.contains('calc-strip') || c.contains('units-soon') || /기초 연산/.test(t) || e.id === 'goalCard') return 'none';
  return 'guide';
}
const NAMES = { guide: '오늘의 길잡이', units: '교과서 한 걸음', play: '놀이' };
const inside = () => (typeof STANDALONE !== 'undefined' && STANDALONE) || (typeof isStudent === 'function' && isStudent());
const guest = () => { try { return sessionStorage.getItem('hg-h2-guest') === '1'; } catch (e) { return false; } };
let view = 'hub';
function show(root, v) {
  view = v;
  const bar = root.querySelector('.h2-bar');
  [...root.children].forEach(e => { const g = groupOf(e); e.classList.toggle('h2-hide', g === 'bar' ? !NAMES[v] : g !== v); });
  if (bar && NAMES[v]) bar.querySelector('b').textContent = NAMES[v];
  if (v === 'land') { const h = root.querySelector('.hero'); if (h) { h.classList.remove('compact'); h.classList.add('h2-landhero'); try { dispatchEvent(new Event('resize')); } catch (e) {} } }
  try { scrollTo(0, 0); } catch (e) {}
}
function txt(root, sel) { const e = root.querySelector(sel); return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
function build(root) {
  if (root.querySelector('.h2-hub')) return;
  const hero = root.querySelector('.hero');
  /* 처음 화면 */
  if (hero) {
    const br = document.createElement('div'); br.className = 'h2-brand'; br.textContent = '한 걸음 수학'; hero.before(br);
    const la = document.createElement('div'); la.className = 'h2-land';
    la.innerHTML = `<small>중학교 1학년 수학 · 하루 10분</small><a class="btn primary" href="#login">로그인하고 시작하기</a><button type="button" class="h2-guest">로그인 없이 둘러보기</button>`;
    hero.after(la);
    /** @type {any} */ (la.querySelector('.h2-guest')).onclick = () => { try { sessionStorage.setItem('hg-h2-guest', '1'); } catch (e) {} if (hero) hero.classList.remove('h2-landhero'); show(root, 'hub'); };
  }
  /* 홈: 큰 칸 다섯 개. 칸마다 이름 + 지금 상태 한 줄 */
  const { open } = curUnit(root), secs = [...root.querySelectorAll('.sec-title')], sub = re => { const s = secs.find(x => re.test(x.textContent || '')), sp = s ? s.querySelector('span') : null; return sp ? (sp.textContent || '').replace(/\s*·?\s*(전체 보기|내 기록 보기)\s*$/, '').replace(/\s+/g, ' ').trim() : ''; };
  const rev = root.querySelector('#guide .ct-drev-card') ? '복습 추천이 있어요 · ' : '';
  const T = [
    ['guide', '오늘의 길잡이', rev + (txt(root, '#guide .g-head .k') || '오늘 할 일'), '', true],
    ['units', '교과서 한 걸음', open ? `${txt(open, '.uc-h b')} · ${txt(open, '.uc-stat')}` : '단원과 차시', ''],
    ['', '기초 연산', sub(/기초 연산/) || '계산 연습', '#calc'],
    ['play', '놀이', '보스 도전 · 숫자야구 · 좌표 해전', ''],
    ['', '내 기록', sub(/포인트와 게임/) || '배지 · 복습 노트 · 나의 길', '#me'],
  ];
  const hub = document.createElement('div'); hub.className = 'h2-hub';
  hub.innerHTML = `<h1>오늘은 무엇을 할까요?</h1><div class="h2-grid">${T.map(([v, b, s, href, on]) => href
    ? `<a class="h2-card" href="${href}"><span><b>${b}</b><small>${s}</small></span><i aria-hidden="true">›</i></a>`
    : `<button type="button" class="h2-card${on ? ' on' : ''}" data-v="${v}"><span><b>${b}</b><small>${s}</small></span><i aria-hidden="true">›</i></button>`).join('')}</div>`;
  root.prepend(hub);
  const bar = document.createElement('div'); bar.className = 'h2-bar';
  bar.innerHTML = `<button type="button" class="h2-back" aria-label="홈으로 돌아가기">‹ 홈</button><b></b>`;
  hub.after(bar);
  hub.querySelectorAll('button.h2-card').forEach((/** @type {any} */ b) => { b.onclick = () => { try { history.pushState({ h2: b.dataset.v }, ''); } catch (e) {} show(root, b.dataset.v); }; });
  /** @type {any} */ (bar.querySelector('.h2-back')).onclick = () => { try { if (history.state && history.state.h2) { history.back(); return; } } catch (e) {} show(root, 'hub'); };
}
function tidy(root) {
  if (!root || !root.querySelector) return;
  css(); guide(root); units(root); build(root);
  const ok = inside() || guest();
  show(root, !ok ? 'land' : NAMES[view] ? view : 'hub');
}
const W = /** @type {any} */ (window);
W.HG_HOME2 = { tidy, count, groupOf };
if (W.HG_HOOKS) W.HG_HOOKS.on('home', a => tidy(a || document.getElementById('app')), 60);
/* 휴대폰의 뒤로 가기: 칸 안에서 누르면 홈(큰 칸)으로 */
if (typeof addEventListener === 'function') {
  addEventListener('popstate', e => { const r = document.getElementById('app'); if (!r || !r.querySelector('.h2-hub') || !/^#?(home)?$/.test(location.hash || '')) return; const v = e.state && e.state.h2; if (inside() || guest()) show(r, NAMES[v] ? v : 'hub'); });
  addEventListener('hashchange', () => { if (!/^#?(home)?$/.test(location.hash || '')) view = 'hub'; });
}
})();
