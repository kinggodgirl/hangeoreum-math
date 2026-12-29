/* ───────── 🦉 답을 만들어야 넘어가는 그림극 도구 HG_MAKE (T268, 선생님 2026-12-23 "기준은 오직 교육적 효과 · 하위권에게 영속적 이해" → 2026-12-29 "일단 순서대로 다 고쳐") ─────────
   '그림으로 먼저 보기'(HG_SEE)와 같은 화면 틀(말 → 그림 → 식 → 바닥)을 쓰되, 보기 둘에서 고르는 대신 숫자를 넣거나 그림을 눌러 답을 만들어야 넘어가요.
   그림극은 칸마다 첫날 한 번('생각하는 법' 자리), 다음 날부터는 문제. 틀렸을 때만 그 문제의 수와 내가 쓴 답으로 짧은 그림이 나와요(설계 총정리 2-3 사).
   장면은 위에서 아래로 읽히는 async 함수예요. 닫거나 다른 장면을 열면 기다리던 것과 움직임을 모두 버려요. 기록은 쓰지 않아요(부르는 쪽이 써요).
   분수 막대와 장면은 js/09y-make-frac.js. 말은 AI 추측 · 선생님 말투 검토 전 */
(() => {
  const UC = (/** @type {any} */(window).HG_UI || {}).C || {};
  const C = { ink: UC.ink || '#1d2640', soft: UC.inkSoft || '#5a6377', given: UC.given || '#2a4d9e', ask: UC.ask || '#bf5500', hi: UC.hi || '#ffe680', bad: UC.bad || '#b42335', paper: '#fff', strong: '#9aa2b4', fill: '#f3f5f8', tint: '#e1e9f8', badSoft: '#fbe9e9' };
  /** @type {any} */ let cur = null;
  /** @type {any} */ let onFig = null;
  /** @type {any} */ let onKey = null;
  let tok = 0;
  const q = s => /** @type {any} */(cur && cur.querySelector(s)), at = k => q(`[data-m="${k}"]`);
  const live = my => my === tok && !!cur && cur.isConnected;

  /* ── 기다림과 움직임: 닫힌 장면의 약속은 풀리지 않아요 ── */
  const once = set => { const my = tok; return new Promise(r => set(v => { if (live(my)) r(v); })); };
  const wait = ms => once(r => HG_MOVE.wait(ms).then(r));
  const tween = (a, b, ms, step) => { const my = tok; return once(r => HG_MOVE.tween(a, b, ms, v => { if (live(my)) step(v); }).then(r)); };

  /* ── 화면 조각 ── */
  const again = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
  const say = h => { const p = q('.see-say p'); p.innerHTML = h; again(p, 'in'); };
  const bar = (k, n) => { const b = q('.see-bar'); if (n) b.innerHTML = '<i></i>'.repeat(n); [...b.children].forEach((x, i) => x.classList.toggle('on', i <= k)); };
  const mean = (h, c) => { const m = q('.see-mean'); m.className = 'see-mean' + (c ? ' ' + c : ''); m.innerHTML = h; };
  const note = t => { const n = q('.see-note'); n.textContent = t || ''; n.classList.toggle('hid', !t); };
  const set = (k, t) => { const x = at(k); if (x && x.textContent !== String(t)) { x.textContent = t; again(x, 'mk-roll'); } };
  const fig = (h, tall) => { const s = q('svg'); s.toggleAttribute('hidden', !h); if (h) { s.setAttribute('viewBox', `0 0 340 ${tall || 250}`); s.innerHTML = h; } };
  const foot = h => { onKey = null; q('.see-foot').innerHTML = h; };
  const hint = t => foot(t ? `<span class="wait">${t}</span>` : '');
  const next = t => { foot(`<button type="button" class="go">${t || '다음'}</button>`); return once(r => { q('.see-foot .go').onclick = () => r(); }); };
  /* 숫자판 → 넣은 수. o.skip = '모르겠어요' 글(누르면 null) */
  function num(on, max = 2, o = /** @type {any} */({})) {
    foot(`<div class="mk-pad">${[1, 2, 3, 4, 5, '지움', 6, 7, 8, 9, 0].map(k => `<button type="button" data-k="${k}"${k === '지움' ? ' class="del"' : ''}>${k}</button>`).join('')}<button type="button" class="ok">확인</button></div>`);
    const n = q('.see-note'), ft = q('.see-foot');
    if (o.skip) { n.classList.remove('hid'); n.innerHTML = `<button type="button" class="mk-skip">${o.skip}</button>`; }
    return once(r => {
      let s = '', done = false;
      const end = v => { done = true; onKey = null; if (o.skip) note(''); r(v); };
      const hit = k => {
        if (done) return;
        if (k === 'ok') { if (s) end(+s); return; }
        if (k === '지움') s = s.slice(0, -1); else if (s.length < max) s += k;
        on(s);
      };
      if (o.skip) n.querySelector('.mk-skip').onclick = () => end(null);
      ft.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => hit(b.dataset.k); });
      ft.querySelector('.ok').onclick = () => hit('ok');
      onKey = k => /^\d$/.test(k) ? hit(k) : k === 'Backspace' ? hit('지움') : k === 'Enter' ? hit('ok') : false;
    });
  }
  /* 빈칸 하나를 맞을 때까지 채우기. 틀리면 wrong(몇 번째 틀림, 넣은 수) */
  async function fill(k, want, wrong) {
    at(k).classList.add('now');
    for (let miss = 1; ; miss++) {
      const v = await num(s => { at(k).textContent = s; }, String(want).length > 2 ? 3 : 2);
      if (v === want) { at(k).classList.remove('now'); at(k).classList.add('ok'); again(at(k), 'mk-roll'); return; }
      at(k).textContent = ''; wrong(miss, v);
    }
  }
  /* 그림에서 누르기: 이름(data-k)이 keys에 있는 것만 */
  const tap = keys => once(r => { onFig = k => { if (k && keys.includes(k)) { onFig = null; r(k); } }; });

  /* ── 글자와 그림 ── */
  /* 수를 읽은 소리에 맞는 조사: 끝자리에 받침이 있으면(0 1 3 6 7 8) a. 분수는 분자를 마지막에 읽어요 */
  const jo = (n, a, b) => '013678'.includes(String(n).slice(-1)) ? a : b;
  const ro = n => n + ('036'.includes(String(n).slice(-1)) ? '으로' : '로');
  const F = (n, d, c) => `<span class="mk-f${c ? ' ' + c : ''}"><i>${n}</i><i>${d}</i></span>`;
  const eqn = (...a) => a.map(x => `<span>${x}</span>`).join('');   /* 식 조각 사이를 고르게 */
  const box = k => `<span class="mk-box" data-m="${k}"></span>`;
  const px = v => (+v).toFixed(2);
  const R = (x, y, w, h, f, o = /** @type {any} */({})) => `<rect x="${px(x)}" y="${px(y)}" width="${px(Math.max(0, w))}" height="${px(h)}" rx="${o.rx ?? 3}" fill="${f}" stroke="${o.s || C.ink}" stroke-width="${o.sw ?? 2.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  const T = (x, y, s, o = /** @type {any} */({})) => `<text x="${px(x)}" y="${px(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.z || 15}" font-weight="${o.b || 700}" fill="${o.c || C.ink}">${s}</text>`;
  const L = (x0, y0, x1, y1, o = /** @type {any} */({})) => `<line x1="${px(x0)}" y1="${px(y0)}" x2="${px(x1)}" y2="${px(y1)}" stroke="${o.s || C.ink}" stroke-width="${o.sw ?? 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`;
  /* 세로 분수, (x, y) = 가운데 */
  const SF = (x, y, n, d, z = 20, c = C.ink) => T(x, y - z * .22, n, { z, b: 800, c }) + L(x - z * .36 * String(d).length - 1, y, x + z * .36 * String(d).length + 1, y, { s: c, sw: z / 9 }) + T(x, y + z * .92, d, { z, b: 800, c });

  const CSS = `.mk .see-h{min-height:50px}
.mk .see-say{height:auto;min-height:92px}
.mk .see-say>span{font-size:var(--fs-20);line-height:28px}
.mk .see-say p{line-height:1.6}
.mk .see-stage{gap:4px}
.mk .see-stage svg{max-height:330px}
.mk .see-stage svg[hidden]{display:none}
.mk .see-stage svg text{font-family:inherit}
.mk .tap{cursor:pointer}
.mk .see-mean{height:auto;min-height:116px;text-align:center}
.mk .see-mean .bad{color:var(--bad)}
.mk .see-mean .big{margin:0;font-size:26px;line-height:1.4;word-break:keep-all}
.mk .see-note{height:auto;min-height:26px}
.mk-f{display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:middle;text-align:center;line-height:1.12;font-size:.88em;font-weight:700}
.mk-f i{font-style:normal;padding:0 3px}
.mk-f i+i{border-top:1.5px solid currentColor}
.see-mean .mk-f{font-size:1.05em;font-weight:800}
.see-mean .mk-f i{padding:2px 4px}
.see-mean .mk-f i+i{border-top:4px solid currentColor}
.mk-box{display:inline-flex;align-items:center;justify-content:center;min-width:54px;height:46px;border:2px solid var(--line-strong);border-radius:10px;background:var(--paper);color:var(--ink)}
.mk-box.now{border-color:var(--ink);background:var(--hi)}
.mk-box.ok{border-color:transparent;background:none;color:var(--ask);min-width:0}
.given .mk-box.ok{color:var(--accent)}
.mk-roll{animation:mkRoll .3s ease both}
@keyframes mkRoll{from{transform:translateY(40%)}to{transform:none}}
.mk-skip{border:0;background:none;padding:0 12px;min-height:40px;font:inherit;font-size:var(--fs-15);font-weight:700;color:var(--ink-soft);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.mk .see-foot{height:auto;min-height:114px;align-items:flex-end}
.mk .see-foot .go{min-height:50px}
.mk .see-foot .wait{font-size:var(--fs-16);font-weight:700;line-height:50px}
.mk .mk-pad{flex:1;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.mk .mk-pad button{min-height:50px;border:1.5px solid var(--line-strong);border-radius:12px;background:var(--paper);color:var(--ink);font-size:21px}
.mk .mk-pad .del{font-size:var(--fs-15)}
.mk .mk-pad .ok{background:var(--go);border-color:var(--go);color:var(--paper);font-size:var(--fs-16)}
@media (min-width:700px) and (min-height:760px){
.mk .see-in{max-width:600px}
.mk .see-say{min-height:112px;padding-top:18px}.mk .see-say p{font-size:21px}.mk .see-say>span{font-size:25px;line-height:34px}
.mk .see-stage svg{max-height:560px}
.mk .see-mean{min-height:150px;font-size:46px}.mk .see-mean .big{font-size:34px}
.mk-box{min-width:70px;height:58px}.mk .see-note{font-size:20px;min-height:34px}.mk .see-foot{min-height:134px}.mk .see-foot .go,.mk .mk-pad button{min-height:60px;font-size:20px}.mk .mk-pad button{font-size:26px}.mk .mk-pad .ok,.mk .mk-pad .del{font-size:19px}.mk .see-foot .wait{font-size:19px;line-height:60px}}
@media (max-height:640px){.mk .see-say{min-height:72px;padding-top:8px}.mk .see-mean{min-height:104px;font-size:30px}.mk .see-foot{min-height:108px}}
@media (prefers-reduced-motion:reduce){.mk-roll{animation:none}}`;
  function css() { if (document.getElementById('mk-css')) return; const s = document.createElement('style'); s.id = 'mk-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* 장면 열기: run이 끝까지 가면 닫고 onDone. 가운데서 닫으면 onDone은 부르지 않아요 */
  function open(o, run) {
    css(); tok++; onFig = onKey = null; const my = tok;
    cur = HG_SEE.shell(o.nm, o.fig, o.beats, 'mk'); bar(0);
    q('svg').addEventListener('click', e => { const g = onFig && e.target.closest('[data-k]'); if (g) onFig(g.dataset.k); });
    Promise.resolve(run()).then(() => { if (!live(my)) return; HG_SEE.close(); if (typeof o.onDone === 'function') o.onDone(); });
  }
  /* 컴퓨터 자판: 그림극이 열려 있으면 뒤에 있는 문제의 답 칸으로 가지 않게 여기서 받아요 */
  if (typeof window.addEventListener === 'function') window.addEventListener('keydown', e => {
    if (!cur || !cur.isConnected) return;
    e.stopPropagation(); if (e.key === 'Escape') { HG_SEE.close(); return; }
    if (onKey && onKey(e.key) !== false) e.preventDefault();
  }, true);

  window.HG_MAKE = { open, C, at, wait, tween, say, bar, mean, note, set, fig, hint, next, num, fill, tap, jo, ro, F, eqn, box, R, T, L, SF, frac: null };
})();
