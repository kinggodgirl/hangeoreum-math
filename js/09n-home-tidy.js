/* ───────── [T115] 홈 정리 HG_HOME2 (디자인 시안 '지금 느낌 그대로 · 사용 경험 개선'의 홈) ─────────
 * 홈을 다 그린 뒤(home 끼울 자리 60번) 화면만 다듬어요. 기록 · 길잡이 규칙은 건드리지 않아요.
 *  1) 오늘의 길잡이: '몇 개 가운데 몇 개 끝' 진행 막대, 줄은 번호 · 이름 · 한 줄 설명, 지금 할 줄의 버튼만 크게
 *  2) [T119] 새 홈 구조: 로그인 전에는 처음 화면(도는 입체 + 로그인), 로그인하면 큰 칸 다섯 개(구조 한눈에),
 *     칸을 누르면 그 내용만(오늘의 길잡이 · 교과서 차시 · 놀이는 홈 안에서, 기초 연산 · 내 기록은 그 화면으로)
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
@media (min-width:700px){.h2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.h2-card.on{grid-column:1/-1}}
/* [T146] 화면 규칙 11~15: 상자 한 겹 · 다음에 할 것 하나만 진하게 · 끝낸 것은 옅은 바탕 · 꾸밈 색과 아이콘 빼기 */
.h2-card{border-color:var(--line-strong)}
.h2-card{border:0;background:var(--fill);border-radius:var(--r-lg);padding:20px}.h2-card b{font-weight:800;font-size:var(--fs-20)}
.h2-card.on{background:var(--go);color:var(--card)}.h2-card.on small,.h2-card.on i{color:var(--card)}   /* [T252] 다음에 할 칸 하나만 잉크로 채워요 */
.h2-card small{color:var(--ink-soft)}
.h2-hub~* .dx-h,.h2-hub~* .dx-g,.h2-hub~* .dx-corner{display:none}
/* 오늘의 길잡이 칸: 바깥 상자 없이, 줄은 나눔 줄로, 지금 할 줄만 진한 테두리 */
.h2-hub~#guide{border:0;background:transparent;box-shadow:none;padding:0}
#guide .g-head .t{font-size:var(--fs-20)}
#guide .gm-band{background:transparent;border:0;padding:0;margin:4px 0 0}#guide .gm-band .gm-bt{display:none}
#guide .gm-open{min-height:40px;padding:0;font-size:var(--fs-14)}
#guide .gsteps{gap:10px}
#guide .gsteps li{border:1.5px solid var(--line-strong);background:var(--card)}
#guide .gsteps li.cur{border:2.5px solid var(--ink);background:var(--card);box-shadow:0 3px 0 var(--ink)}
#guide .gsteps li.done{background:var(--paper);border-color:var(--line)}
#guide .gsteps li.done .gt{opacity:1}#guide .gsteps li.done .gn{background:var(--ok);border-color:var(--ok);color:var(--card)}
#guide .gsteps li.cur .btn{min-height:48px}
#guide .g-pts{font-size:var(--fs-13);color:var(--ink-soft)}
/* 교과서 차시 칸: 위 '‹ 홈 · 교과서 차시'과 같은 제목은 빼고, 단원 카드 안 줄은 상자 없이 */
.h2-hub~.ct-sec-head h2{display:none}
.h2-hub~.ct-sec-head .ct-my-track,.h2u-head .ct-my-track{background:var(--card);border-color:var(--line-strong);color:var(--ink)}
.h2-hub~.units .ucard{border:1.5px solid var(--line-strong);box-shadow:none}
.ucard .uc-ch.h2-same,.ucard .uc-n,.ucard .st-todo,.ucard .st-done,.h2-ul .st-todo,.h2-ul .st-done{display:none}
.ucard .uc-h{padding-right:0;display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.ucard .uc-stat-row{display:none}
.ucard .uc-h .h2-cnt{flex:none;font-size:var(--fs-14);color:var(--ink-soft);font-weight:400}
.ucard .uc-bar i{background:var(--ok)}
.ct-prog-ls li a.ct-pl-row,.ct-prog-ls li.is-prog a.ct-pl-row{background:transparent;min-height:40px;justify-content:center}
.ct-prog-ls li.is-done a.ct-pl-row{background:var(--paper)}
.ct-prog-ls li.is-prog .ct-pl-top .n,.h2-ul .lesson.is-prog .n{border-color:var(--ink);color:var(--ink);background:var(--card)}
.ct-prog-ls li.h2-nx a.ct-pl-row{border:2.5px solid var(--ink)}
.ct-prog-ls li.h2-nx .t{font-weight:700}
.ucard .uc-go{min-height:48px;display:flex;align-items:center;justify-content:center}
/* 단원 화면: 차시 줄은 한 겹 상자, 교과서 쪽 · 설명 문장 · 꾸밈 그림 · '시작 전'은 빼고, 다음에 할 차시만 진하게 + 시작하기 */
.h2u-head .legend{display:none}
.h2-ul{gap:8px}
.h2-ul .card.lesson{border:1.5px solid var(--line-strong);border-left-width:1.5px;box-shadow:none;padding:12px 14px;gap:12px;align-items:center}
.h2-ul .card.lesson .n{font-family:var(--body);font-size:var(--fs-16);width:30px;height:30px;border-radius:50%;border:1.5px solid var(--ink);display:grid;place-items:center;flex:none;font-weight:700}
.h2-ul .card.lesson b{font-size:var(--fs-17)}
.h2-ul .card.lesson small{font-size:var(--fs-14);color:var(--ink-soft)}
.h2-ul .card.lesson small.tbref,.h2-ul .dx-l,.h2-ul .h2-nx .st-prog{display:none}
.h2-ul .lesson.is-done{background:var(--paper);border-color:var(--line)}
.h2-ul .lesson.h2-nx{border:2.5px solid var(--ink);box-shadow:0 3px 0 var(--ink)}
.h2-ul .h2-go{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:var(--r-pill);background:var(--ink);color:var(--card);font-weight:700;font-size:var(--fs-15);white-space:nowrap}
.h2-ul .soon-tag::before{content:'🔒 '}
/* [T185] 놀이 칸: 제목 줄 숨김(위 '‹ 홈 · 놀이'), 보스 줄은 꾸밈 보라 대신 잉크, 잠겼으면 🔒 테두리 줄 */
.h2-hub~.sec-title.h2-playhead,.h2-bar.h2-same b{display:none}
.h2-hub~* .raid-strip{background:var(--ink);min-height:48px}
.h2-hub~* .raid-strip.h2-lock{background:var(--card);color:var(--ink);border:1.5px solid var(--line-strong)}
.h2-hub~* .raid-strip.h2-lock small{color:var(--ink-soft)}
@media (max-width:600px){.h2-ul .card.lesson{display:grid;grid-template-columns:30px minmax(0,1fr);align-items:start}.h2-ul .ct-unit-prog{grid-column:2;align-items:flex-start}}`;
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
/* [T146] 길잡이의 '교과서 차시' 줄(지금 할 줄이 아니어도)이 가리키는 차시. 예전에는 지금 할 줄(오늘의 계산일 수 있어요)만 봐서 홈과 길잡이가 다른 차시를 말했어요 */
function guideLes(root) {
  const LS = typeof LESSONS !== 'undefined' && Array.isArray(LESSONS) ? LESSONS : [];
  for (const li of root.querySelectorAll('#guide .gsteps > li')) {
    const a = li.querySelector('a[href^="#"]'), id = a ? (a.getAttribute('href') || '').slice(1).split('-')[0] : '', L = LS.find(l => l.id === id);
    if (L) return { L, li, done: li.classList.contains('done'), t: txt(li, '.gt b') };
  }
  return null;
}
function curUnit(root) {
  const cards = [...root.querySelectorAll('.ucard')];
  const G = guideLes(root), lid = G ? G.L.id : '';
  let open = lid ? cards.find(c => c.querySelector(`.uc-ls a[href="#${lid}"]`)) : null;
  if (!open) open = cards.find(c => { const b = c.querySelector('.uc-bar'), v = b ? +b.getAttribute('aria-valuenow') : 0; return v > 0 && v < 100; }) || cards[0];
  return { cards, open };
}
/* [T146] 단원 카드: 단원 이름 되풀이 · '시작 전' 빼기, 진행은 머리 오른쪽 한 곳('2/6차시'), 다음 차시 줄만 진하게, 주 버튼 글은 짧게 */
function cardTidy(c) {
  if (c.dataset.h2) return; c.dataset.h2 = '1';
  const ch = c.querySelector('.uc-ch'), nm = txt(c, '.uc-h b'), st = txt(c, '.uc-stat').replace(/^완료\s*/, '');
  if (ch && nm && (ch.textContent || '').includes(nm)) ch.classList.add('h2-same');
  const h = c.querySelector('.uc-h'); if (h && st) { const n = document.createElement('span'); n.className = 'h2-cnt'; n.textContent = st; h.append(n); }
  const go = c.querySelector('.uc-go'), href = go ? go.getAttribute('href') || '' : '';
  const nx = /^#[a-z0-9]+$/.test(href) ? c.querySelector(`.uc-ls a[href="${href}"]`) : null;
  if (nx && nx.closest('li')) { /** @type {any} */ (nx.closest('li')).classList.add('h2-nx'); if (go) go.textContent = /^이어서/.test(go.textContent || '') ? '이어서 하기 →' : (go.textContent || '').replace(/\s*→?\s*$/, ' →'); }
}
function units(root) {
  root.querySelectorAll('.ucard').forEach(cardTidy);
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
  if (c.contains('units') || c.contains('h2-u') || /교과서 차시/.test(t)) return 'units';
  if (c.contains('game-row') || c.contains('bb-strip') || /포인트와 게임/.test(t)) return 'play';
  if (c.contains('calc-strip') || c.contains('units-soon') || /기초 연산/.test(t) || e.id === 'goalCard') return 'none';
  return 'guide';
}
const NAMES = { guide: '오늘의 길잡이', units: '교과서 차시', play: '놀이' };
const inside = () => (typeof STANDALONE !== 'undefined' && STANDALONE) || (typeof isStudent === 'function' && isStudent());
const guest = () => { try { return sessionStorage.getItem('hg-h2-guest') === '1'; } catch (e) { return false; } };
let view = 'hub';
function show(root, v) {
  view = v; if (v === 'play') play(root);   /* [T185] 보스 줄은 홈을 다 그린 뒤에 붙을 수 있어요 */
  const bar = root.querySelector('.h2-bar');
  [...root.children].forEach(e => { const g = groupOf(e); e.classList.toggle('h2-hide', g === 'bar' ? !NAMES[v] : g !== v); });
  if (bar && NAMES[v]) { bar.querySelector('b').textContent = NAMES[v]; bar.classList.toggle('h2-same', v === 'guide'); }   /* [T185] 길잡이는 바로 밑 제목이 같은 이름이라 위 이름은 숨겨요 */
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
  /* [T146] 칸마다 '다음에 할 것'을 같은 곳(길잡이)에서 읽어요: 길잡이 칸은 지금 할 줄, 교과서 칸은 길잡이의 차시 줄 */
  const G = guideLes(root), nowRow = txt(root, '#guide .gsteps > li.cur .gt b'), allDone = !nowRow && !!root.querySelector('#guide .gsteps > li');
  const T = [
    ['guide', '오늘의 길잡이', rev + (nowRow ? `다음 · ${nowRow}` : (txt(root, '#guide .g-head .k') || '오늘 할 일')), '', !allDone],
    ['units', '교과서 차시', G && G.t && G.t !== nowRow ? `다음 · ${G.t}` : open ? `${txt(open, '.uc-h b')} · ${txt(open, '.uc-stat')}` : '단원과 차시', ''],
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
/* [T185] 놀이 칸: 제목 줄(포인트 · 연속 · 배지)은 내 기록 칸 · 맨 위 ⭐와 같은 정보라 숨기고, 잠긴 보스 도전은 🔒 테두리 줄로 */
function play(root) {
  root.querySelectorAll('.sec-title').forEach(e => { if (/포인트와 게임/.test(e.textContent || '')) e.classList.add('h2-playhead'); });
  root.querySelectorAll('.raid-strip').forEach(a => { const sm = a.querySelector('small'); if (sm && /열려요/.test(sm.textContent || '') && !a.classList.contains('h2-lock')) { a.classList.add('h2-lock'); sm.textContent = '🔒 ' + sm.textContent; } });
}
function tidy(root) {
  if (!root || !root.querySelector) return;
  css(); guide(root); units(root); build(root); play(root);
  const ok = inside() || guest();
  show(root, !ok ? 'land' : NAMES[view] ? view : 'hub');
}
const W = /** @type {any} */ (window);
/* [T146] 단원 화면(#unit-…): 다음에 할 차시 하나만 진하게 + '시작하기 →'.
   고르는 규칙(화면 없음): 길잡이가 권하는 차시가 이 단원에 있으면 그것(홈 · 길잡이와 같은 차시), 아니면 하다 만 차시, 아니면 안 끝난 첫 차시 */
function nextIn(ids, doneIds, guideId, progIds) {
  const left = ids.filter(id => !doneIds.includes(id));
  return left.includes(guideId) ? guideId : left.find(id => (progIds || []).includes(id)) || left[0] || '';
}
function guideLesId() {
  try { const S = typeof W.guideSteps === 'function' ? W.guideSteps() : [], r = (S || []).find(x => x && x.les && typeof x.href === 'string'), m = r ? /^#([a-z0-9]+)/.exec(r.href) : null; return m ? m[1] : ''; } catch (e) { return ''; }
}
function unitTidy(root) {
  const ul = root && root.querySelector('.lessons'); if (!ul || ul.classList.contains('h2-ul')) return;
  css(); ul.classList.add('h2-ul'); const head = root.querySelector('.unit-head'); if (head) head.classList.add('h2u-head');
  const rows = [...ul.querySelectorAll('a.card.lesson.ready')], id = a => (a.getAttribute('href') || '').slice(1);
  const has = c => rows.filter(a => a.classList.contains(c)).map(id);
  const nx = nextIn(rows.map(id), has('is-done'), guideLesId(), has('is-prog')), a = rows.find(r => id(r) === nx);
  rows.forEach(r => { const tb = r.querySelector('.tbref'); if (tb) r.title = (tb.textContent || '').trim(); });
  if (!a) return;
  a.classList.add('h2-nx');
  const p = a.querySelector('.ct-unit-prog') || a, go = document.createElement('span');
  go.className = 'h2-go'; go.textContent = a.classList.contains('is-prog') ? '이어서 하기 →' : '시작하기 →';
  p.append(go);
}
if (typeof W.viewUnit === 'function') { const prevVU = W.viewUnit; W.viewUnit = function () { const r = prevVU.apply(this, arguments); try { unitTidy(document.getElementById('app')); } catch (e) {} return r; }; }
W.HG_HOME2 = { tidy, count, groupOf, nextIn };
if (W.HG_HOOKS) W.HG_HOOKS.on('home', a => tidy(a || document.getElementById('app')), 60);
/* 휴대폰의 뒤로 가기: 칸 안에서 누르면 홈(큰 칸)으로 */
if (typeof addEventListener === 'function') {
  addEventListener('popstate', e => { const r = document.getElementById('app'); if (!r || !r.querySelector('.h2-hub') || !/^#?(home)?$/.test(location.hash || '')) return; const v = e.state && e.state.h2; if (inside() || guest()) show(r, NAMES[v] ? v : 'hub'); });
  addEventListener('hashchange', () => { if (!/^#?(home)?$/.test(location.hash || '')) view = 'hub'; });
}
})();
