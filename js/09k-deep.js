/* ───────── [T140] 📖 개념 자세히 배우기 HG_DEEP (#deep-차시) ─────────
 * 개념 보기(부엉 쌤)는 짚어 주는 정도라서, 더 알고 싶은 학생이 골라서 들어가는 곳이에요.
 * 한 차시 = '마디' 몇 개. 마디 하나 = 큰 물음 하나 → 먼저 예상해 보기 → 그림·표·식으로 왜 그런지 → 스스로 확인 → 한 줄 정리.
 * 원칙: 답을 알려 주는 힌트 없음(틀리면 까닭 한 줄 + 숫자가 바뀐 비슷한 문제, 또 틀리면 풀이),
 *       예상은 틀려도 꾸짖지 않음, 축하는 마디를 다 마친 뒤에만, 칭찬은 과정으로.
 * 내용 등록: lessons/<차시>/deep.js 에서 HG_DEEP.register('차시', { intro, secs:[{ q, key, steps:[…] }] })
 *   step = { t:'say', html, fig? } | { t:'predict', q, fig?, choices, after:{보기:'한 줄', _:'기본'} }
 *        | { t:'check', q, fig?, type:'choice'|'num', choices?, ans, suffix?, why:{보기:'까닭', _:'기본'}, ok:'과정 칭찬', solve:'풀이', alt:{같은 모양} }
 *        | { t:'play', q, play:(slot, done)=>void }  [T143] 직접 해 보기: 다 해내면 done('한 줄')을 불러야 '다음'이 나와요
 * 기록: DB._deep[차시] = { s:{마디번호:{d 날짜, ok 확인 질문을 처음에 맞힌 수, n 확인 질문 수}}, done 다 마친 날 }
 * 엔진 끼울 자리: js/02t-track-engine.js 개념 보기 탭 1줄(entry) · js/07-print-omr-boot.js 라우터 1줄(view) */
(() => {
'use strict';
const W = /** @type {any} */ (typeof window === 'object' ? window : globalThis);
const isObj = v => !!v && typeof v === 'object';
const SPECS = {};
const CSS = `.dp-entry{display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:12px 14px;border:1.5px solid var(--accent);border-radius:var(--r);background:var(--card);color:var(--ink);text-decoration:none;max-width:620px}
.dp-entry:hover{background:var(--accent-soft)}
.dp-entry b{display:block;font-size:var(--fs-16)}.dp-entry small{display:block;font-size:var(--fs-13);color:var(--ink-soft);margin-top:2px}
.dp-entry .dp-go{margin-left:auto;font-size:var(--fs-20);color:var(--accent);font-weight:700}
.dp-wrap{max-width:680px}
.dp-intro{font-size:var(--fs-16);line-height:1.6;color:var(--ink-soft);margin:4px 0 14px}
.dp-list{display:flex;flex-direction:column;gap:8px;margin:0 0 16px;padding:0;list-style:none}
.dp-list a{display:flex;align-items:center;gap:12px;min-height:56px;padding:10px 14px;border:1.5px solid var(--line);border-radius:var(--r-md);background:var(--card);color:var(--ink);text-decoration:none}
.dp-list a:hover{border-color:var(--accent)}
.dp-list .dp-no{flex:none;width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:var(--accent-soft);color:var(--accent);font-weight:700;font-size:var(--fs-14)}
.dp-list .done .dp-no{background:var(--ok-soft);color:var(--ok)}
.dp-list b{font-size:var(--fs-16);line-height:1.4}
.dp-bar{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:var(--fs-14);color:var(--ink-soft)}
.dp-bar .dp-pg{flex:1;height:6px;border-radius:3px;background:var(--line);overflow:hidden}.dp-bar .dp-pg i{display:block;height:6px;background:var(--accent);border-radius:3px;transition:width .2s}
.dp-q{font-size:var(--fs-20);line-height:1.45;margin:0 0 6px}
.dp-step{margin:0 0 12px;padding:14px 16px;border:1.5px solid var(--line);border-radius:var(--r-lg);background:var(--card);font-size:var(--fs-16);line-height:1.65}
.dp-step .cfig{display:block;margin:10px auto 2px}
.dp-step.ask{border-color:var(--accent)}
.dp-tag{display:inline-block;margin:0 0 6px;font-size:var(--fs-13);font-weight:700;color:var(--accent)}
.dp-calm{margin-top:10px;padding:10px 12px;border-radius:var(--r-md);background:var(--accent-soft);font-size:var(--fs-15)}
.dp-key{margin:0 0 12px;padding:14px 16px;border-radius:var(--r-lg);background:var(--hi-soft);border:1.5px solid var(--ink);font-size:var(--fs-17);line-height:1.55}
.dp-key small{display:block;font-size:var(--fs-13);color:var(--ink-soft);margin-bottom:4px;font-weight:700}
.dp-next{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 16px}
.dp-next .btn{min-height:48px}
.dp-play{margin-top:10px}.dp-play .dp-btns{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.dp-play .chip:disabled{color:var(--ink-soft);border-style:dashed;cursor:default}
.dp-read{text-align:center;font-size:var(--fs-15);line-height:1.55;margin:6px 0}.dp-read .dp-big{font-size:var(--fs-20);font-weight:700}
.dp-found{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0;font-size:var(--fs-14);color:var(--ink-soft)}
@keyframes dpPulse{0%,100%{stroke-width:2}50%{stroke-width:5}}.dp-pulse{animation:dpPulse 1.1s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.dp-pulse{animation:none}}
.dp-step .kw{background:var(--hi-soft);padding:1px 5px;border-radius:var(--r-xs);font-weight:700}
@media (max-width:600px){.dp-q{font-size:var(--fs-18)}.dp-step{padding:12px;font-size:var(--fs-15)}.dp-next .btn{flex:1 1 140px;justify-content:center;text-align:center}.dp-next .btn.primary{flex-basis:100%}}`;
function css() { if (typeof document === 'undefined' || document.getElementById('hg-deep-css')) return; const t = document.createElement('style'); t.id = 'hg-deep-css'; t.textContent = CSS; document.head.appendChild(t); }

function register(lid, spec) { SPECS[lid] = spec; }
const has = lid => !!(SPECS[lid] && Array.isArray(SPECS[lid].secs) && SPECS[lid].secs.length);

/* ── 화면 없는 규칙 ── */
/** 기록 읽기: { done 마친 마디 수, total, next 다음 마디 번호(다 했으면 -1), all } */
function state(rec, total) {
  const s = isObj(rec) && isObj(rec.s) ? rec.s : {};
  let done = 0, next = -1;
  for (let i = 0; i < total; i++) { if (isObj(s[i]) && s[i].d) done++; else if (next < 0) next = i; }
  return { done, total, next, all: total > 0 && done >= total };
}
/** 마디 하나를 마쳤을 때 기록. 처음으로 모든 마디를 마치면 true */
function record(dbObj, lid, si, ok, n, day, total) {
  if (!isObj(dbObj)) return false;
  if (!isObj(dbObj._deep)) dbObj._deep = {};
  const r = isObj(dbObj._deep[lid]) ? dbObj._deep[lid] : (dbObj._deep[lid] = {});
  if (!isObj(r.s)) r.s = {};
  const old = isObj(r.s[si]) ? r.s[si] : null;
  r.s[si] = { d: day, ok: Math.max(ok, old ? +old.ok || 0 : 0), n };
  if (!r.done && state(r, total).all) { r.done = day; return true; }
  return false;
}
/** 확인 질문 하나의 흐름: 처음 틀리면 'alt'(비슷한 문제), 비슷한 문제도 틀리면 'solve'(풀이 보여 주기) */
const afterWrong = (onAlt, hasAlt) => (!onAlt && hasAlt ? 'alt' : 'solve');

/* ── 화면 ── */
const recOf = lid => { const d = /** @type {any} */ (typeof DB === 'object' ? DB : null); return d && isObj(d._deep) ? d._deep[lid] : null; };
const lessonOf = lid => (typeof LESSONS !== 'undefined' ? LESSONS.find(l => l.id === lid) : null);
const figOf = f => (typeof f === 'function' ? f() : f || '');

/** 개념 보기 탭 맨 위에 들어가는 문 하나 */
function entry(body, lid) {
  if (!body || !has(lid) || typeof document === 'undefined') return;
  css();
  const S = SPECS[lid], st = state(recOf(lid), S.secs.length);
  const a = document.createElement('a');
  a.className = 'dp-entry'; a.href = '#deep-' + lid;
  a.innerHTML = `<span aria-hidden="true">📖</span><span><b>개념 자세히 배우기</b><small>${st.all ? `마디 ${st.total}개를 모두 마쳤어요 · 다시 볼 수 있어요` : `왜 그런지 차근차근 · 마디 ${st.total}개${st.done ? ` 중 ${st.done}개 마침` : ''} · 하고 싶을 때`}</small></span><span class="dp-go" aria-hidden="true">→</span>`;
  body.insertBefore(a, body.firstChild);
}

function head(app, lid, L, title) {
  const cr = /** @type {any} */ (document.querySelector('#crumbs'));
  if (cr) cr.innerHTML = `<span class="sep">›</span><a href="#${lid}-concept">${L ? L.title : lid}</a><span class="sep">›</span><span>개념 자세히</span>`;
  app.innerHTML = `<div class="ct-head"><div class="ct-head-top"><span class="ct-brand-tag">📖 개념 자세히 배우기</span><a class="chip" href="#${lid}-concept">← ${L ? L.no + '차시로' : '차시로'} 돌아가기</a></div><div class="ct-title-row"><h1>${title}</h1></div></div><div class="dp-wrap" id="dpBody"></div>`;
  return /** @type {any} */ (document.querySelector('#dpBody'));
}

/** #deep-차시 (마디 목록) · #deep-차시-2 (2번째 마디) */
function view(lid, si) {
  const S = SPECS[lid], app = /** @type {any} */ (typeof document === 'object' && document.querySelector('#app'));
  if (!S || !app) { if (typeof location === 'object') location.hash = '#home'; return; }
  css();
  const L = lessonOf(lid), N = S.secs.length;
  if (si == null || !(si >= 0 && si < N)) return listView(app, lid, L, S);
  if (W.HG_LOC) W.HG_LOC.set({ lesson: lid, file: 'js/09k-deep.js', fn: 'view', section: `개념 자세히 · 마디 ${si + 1}`, tab: 'deep' });
  const sec = S.secs[si], body = head(app, lid, L, L ? L.title : lid);
  let k = 0, ok = 0, nChk = 0;
  body.innerHTML = `<div class="dp-bar"><b>마디 ${si + 1} / ${N}</b><span class="dp-pg"><i style="width:0%"></i></span></div><h2 class="dp-q">${sec.q}</h2><div id="dpFeed"></div>`;
  const feed = body.querySelector('#dpFeed'), pg = body.querySelector('.dp-pg i');
  const prog = () => { pg.style.width = Math.round(100 * k / sec.steps.length) + '%'; };
  const nextBtn = (txt, fn) => { const r = document.createElement('div'); r.className = 'dp-next'; const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary'; b.textContent = txt; b.onclick = () => { r.remove(); fn(); }; r.appendChild(b); feed.appendChild(r); return b; };
  const card = (cls, html) => { const c = document.createElement('div'); c.className = 'dp-step ' + cls; c.innerHTML = html; feed.appendChild(c); if (k > 0 && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return c; };

  const step = () => {
    prog();
    if (k >= sec.steps.length) return endSec();
    const s = sec.steps[k];
    if (s.t === 'say') { card('', `${s.html}${figOf(s.fig)}`); k++; nextBtn(k >= sec.steps.length ? '이 마디 정리하기 →' : '다음 →', step); return; }
    if (s.t === 'predict') {
      const c = card('ask', `<span class="dp-tag">먼저 예상해 보기</span><div>${s.q}</div>${figOf(s.fig)}<div class="ct-hit-row">${s.choices.map(x => `<button type="button" class="ct-hit" data-p="${x}">${x}</button>`).join('')}</div><div class="dp-out"></div>`);
      c.querySelectorAll('[data-p]').forEach((/** @type {any} */ b) => b.onclick = () => {
        c.querySelectorAll('[data-p]').forEach((/** @type {any} */ x) => { x.disabled = true; }); b.classList.add('sel');
        const a = s.after || {}; c.querySelector('.dp-out').innerHTML = `<div class="dp-calm">${a[b.dataset.p] || a._ || '어떻게 되는지 확인해 봐요.'}</div>`;
        k++; nextBtn('확인해 보기 →', step);
      });
      return;
    }
    if (s.t === 'play') {   /* [T143] 직접 해 보기: 해낼 때까지 '다음'이 없어요 */
      const c = card('ask', `<span class="dp-tag">직접 해 보기</span><div>${s.q}</div><div class="dp-play"></div><div class="dp-out"></div>`);
      let fin = false;
      s.play(c.querySelector('.dp-play'), (/** @type {string=} */ msg) => {
        if (fin) return; fin = true;
        if (msg) c.querySelector('.dp-out').innerHTML = `<div class="feedback ok" style="margin-top:8px">${msg}</div>`;
        k++; nextBtn(k >= sec.steps.length ? '이 마디 정리하기 →' : '다음 →', step);
      });
      return;
    }
    if (s.t === 'check') { nChk++; ask(s, false); }
  };
  const ask = (q, onAlt) => {
    const c = card('ask', `<span class="dp-tag">${onAlt ? '비슷한 문제' : '스스로 확인'}</span><div>${q.q}</div>${figOf(q.fig)}<div class="dp-ans"></div><div class="dp-out"></div>`);
    const out = c.querySelector('.dp-out'), host = c.querySelector('.dp-ans');
    const stepObj = { type: q.type || 'choice', choices: q.choices, ans: q.ans, suffix: q.suffix };
    let done = false;
    const ui = answerUI(stepObj, v => {
      if (done) return;
      done = true; host.querySelectorAll('button').forEach((/** @type {any} */ b) => { b.disabled = true; });
      if (check(stepObj, v)) {
        if (!onAlt) ok++;
        out.innerHTML = `<div class="feedback ok" style="margin-top:8px">${q.ok}</div>`;
        k++; nextBtn(k >= sec.steps.length ? '이 마디 정리하기 →' : '다음 →', step); return;
      }
      const w = q.why || {}, why = w[String(v)] || w._ || '어디서 달라졌는지 다시 살펴봐요.';
      if (afterWrong(onAlt, !!q.alt) === 'alt') {
        out.innerHTML = `<div class="ct-cool">${why}</div>`;
        nextBtn('비슷한 문제로 다시 →', () => ask(Object.assign({}, q, q.alt, { alt: null }), true));
      } else {
        out.innerHTML = `<div class="ct-cool">${why}</div><div class="dp-calm"><b>풀이</b><br>${q.solve || ''}</div>`;
        k++; nextBtn(k >= sec.steps.length ? '이 마디 정리하기 →' : '다음 →', step);
      }
      return true;
    });
    host.appendChild(ui);
  };
  const endSec = () => {
    const day = typeof today === 'function' ? today() : '';
    const allNow = record(/** @type {any} */ (DB), lid, si, ok, nChk, day, N);
    if (typeof save === 'function') save();
    const st = state(recOf(lid), N);
    const key = document.createElement('div'); key.className = 'dp-key';
    key.innerHTML = `<small>이 마디 한 줄</small>${sec.key}`; feed.appendChild(key);
    const r = document.createElement('div'); r.className = 'dp-next';
    if (allNow) {
      if (typeof award === 'function') award(10, 'deep:' + lid, '개념을 자세히 배웠어요');
      r.innerHTML = `<div class="feedback ok" style="width:100%"><b>마디 ${N}개를 모두 마쳤어요.</b><br>먼저 예상하고, 그림과 식으로 까닭을 따라가고, 확인 질문까지 스스로 풀어 냈어요.</div><a class="btn primary" href="#${lid}-steps">유형 익히기로 →</a><a class="btn ghost" href="#deep-${lid}">마디 목록</a>`;
    } else if (st.next >= 0) {
      r.innerHTML = `<a class="btn primary" href="#deep-${lid}-${st.next + 1}">마디 ${st.next + 1}로 →</a><a class="btn ghost" href="#deep-${lid}">마디 목록</a><a class="btn ghost" href="#${lid}-concept">차시로 돌아가기</a>`;
    } else {
      r.innerHTML = `<a class="btn primary" href="#deep-${lid}">마디 목록</a><a class="btn ghost" href="#${lid}-concept">차시로 돌아가기</a>`;
    }
    feed.appendChild(r); if (key.scrollIntoView) key.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    pg.style.width = '100%';
  };
  step();
}

function listView(app, lid, L, S) {
  if (W.HG_LOC) W.HG_LOC.set({ lesson: lid, file: 'js/09k-deep.js', fn: 'listView', section: '개념 자세히 · 마디 목록', tab: 'deep' });
  const body = head(app, lid, L, L ? L.title : lid), rec = recOf(lid), st = state(rec, S.secs.length), s = isObj(rec) && isObj(rec.s) ? rec.s : {};
  body.innerHTML = `<p class="dp-intro">${S.intro || ''}</p>
    <ol class="dp-list">${S.secs.map((x, i) => `<li><a href="#deep-${lid}-${i + 1}" class="${isObj(s[i]) && s[i].d ? 'done' : ''}"><span class="dp-no">${isObj(s[i]) && s[i].d ? '✓' : i + 1}</span><b>${x.q}</b></a></li>`).join('')}</ol>
    <div class="dp-next">${st.all ? `<a class="btn primary" href="#${lid}-concept">차시로 돌아가기</a>` : `<a class="btn primary" href="#deep-${lid}-${st.next + 1}">${st.done ? '이어서' : '마디 1부터'} 시작하기 →</a>`}</div>`;
}

/** 라우터용: 'pfac' · 'pfac-2' → [차시, 마디번호(0부터) | undefined] */
function parse(h) { const m = /^deep-([a-z0-9]+)(?:-(\d+))?$/.exec(h || ''); if (!m || !has(m[1])) return null; return [m[1], m[2] ? +m[2] - 1 : undefined]; }
function route(h) { const p = parse(h); if (!p) return false; view(p[0], p[1]); return true; }

W.HG_DEEP = { register, has, state, record, afterWrong, parse, route, entry, view, SPECS };
})();
