/* ───────── [T140] 내 기록 '처음과 지금' HG_GROW ─────────
 * 성장 마인드셋 문구 대신, 내가 처음에 어땠고 지금 어떤지를 숫자로 나란히 보여 줘요. 나빠진 항목은 강조하지 않아요.
 *  - 주제마다: 처음 연습한 날의 처음 맞힘 % (DB._calc[id].first = {d, L, pct}, 한 번만 씀) ↔ 지금 가장 높은 단계의 내 최고 %
 *  - 구구단 표 · 덧셈 표 익힘 칸 수, 맞힌 문제 평균 응답 시간: 처음 주(DB._factFirst = {w, f, a, fms, ams}) ↔ 지금
 *    처음 주 기록은 그 주 동안 계속 고쳐 쓰고, 주가 지나면 그대로 둬요(T138의 DB._factMs를 읽어요).
 *  - 이 기능이 들어간 뒤부터 기록해요. 그 전 기록이 있는 학생은 오늘이 '처음'이에요.
 */
(() => {
  const O = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const N = v => Number.isFinite(+v) ? +v : 0;
  const db = () => /** @type {any} */ ((typeof DB === 'object' && DB) ? DB : {});
  const day = () => (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10));
  const wk = d => (typeof HG_CSIG === 'object' ? HG_CSIG.weekOf(d) : d);
  /* 주제 연습이 끝날 때(처음 한 번만) */
  function first(id, L, pct, D = db(), d = day()) {
    const C = D._calc = O(D._calc), s = C[id] = O(C[id]);
    if (!s.first) s.first = { d, L: N(L), pct: Math.round(N(pct)) };
    snap(D, d);
  }
  /* 지금 상태 */
  const knownF = D => (typeof FACTS !== 'undefined' && typeof fk === 'function') ? FACTS.filter(([a, b]) => N(O(O(D._facts)[fk(a, b)]).lv) >= 3).length : 0;
  const knownA = D => (typeof HG_ADDF === 'object') ? HG_ADDF.known(D) : 0;
  const avgOf = (D, w, k) => { const c = O(O(D._factMs)[w])[k]; return Array.isArray(c) && N(c[1]) > 0 ? Math.round(N(c[0]) / N(c[1])) : null; };
  const hasFacts = D => Object.keys(O(D._facts)).length + Object.keys(O(D._addFacts)).length > 0;
  /* 처음 주 기록: 그 주 동안만 고쳐 써요 */
  function snap(D = db(), d = day()) {
    if (!hasFacts(D)) return;
    const w = wk(d), F = O(D._factFirst);
    if (F.w && F.w !== w) return;
    D._factFirst = { w, f: knownF(D), a: knownA(D), fms: avgOf(D, w, 'f'), ams: avgOf(D, w, 'a') };
  }
  /* 화면 없는 모으기: [{nm, a, b, up}] (up = 좋아졌는지, 나빠져도 표시는 그대로) */
  function rows(D = db(), d = day()) {
    const out = /** @type {any[]} */ ([]), T = typeof CALC !== 'undefined' ? CALC : [];
    T.forEach(t => { const s = O(O(D._calc)[t.id]), f = O(s.first);
      if (!f.d) return;
      const best = O(s.best), Ls = Object.keys(best).map(Number).filter(x => x > 0).sort((x, y) => y - x), L = Ls[0];
      if (!L) return;
      out.push({ k: 'calc', id: t.id, nm: t.nm, a: `${f.L}단계 ${f.pct}%`, b: `${L}단계 ${N(best[L])}%`, up: L > f.L || N(best[L]) > f.pct, d: f.d }); });
    out.sort((x, y) => String(x.d).localeCompare(String(y.d)));
    const F = O(D._factFirst), w = wk(d);
    if (F.w) {
      const sec = v => v == null ? '—' : (v / 1000).toFixed(1) + '초';
      out.push({ k: 'fact', nm: '구구단 표 익힘', a: `${N(F.f)}칸`, b: `${knownF(D)}칸`, up: knownF(D) > N(F.f) });
      if (Object.keys(O(D._addFacts)).length) out.push({ k: 'fact', nm: '덧셈 표 익힘', a: `${N(F.a)}칸`, b: `${knownA(D)}칸`, up: knownA(D) > N(F.a) });
      const nf = avgOf(D, w, 'f'), na = avgOf(D, w, 'a');
      if (F.fms != null && nf != null && F.w !== w) out.push({ k: 'ms', nm: '구구단 평균 시간', a: sec(F.fms), b: sec(nf), up: nf < F.fms });
      if (F.ams != null && na != null && F.w !== w) out.push({ k: 'ms', nm: '덧셈 표 평균 시간', a: sec(F.ams), b: sec(na), up: na < F.ams });
    }
    return out;
  }
  const md = d => { const m = /^\d{4}-(\d\d)-(\d\d)$/.exec(String(d || '')); return m ? `${+m[1]}/${+m[2]}` : ''; };
  function cardHTML(D = db()) {
    const R = rows(D);
    if (!R.length) return '';
    const F = O(D._factFirst);
    return `<h2 style="margin-top:0">처음과 지금</h2><p class="muted" style="margin-top:-4px">처음 연습한 날과 지금을 나란히 놓았어요.${F.w ? ` 구구단·덧셈 표의 '처음'은 ${md(F.w)}부터 한 주예요.` : ''}</p>
      <div class="tablewrap"><table class="t"><thead><tr><th>무엇</th><th>처음</th><th>지금</th></tr></thead><tbody>${R.map(r => `<tr><td>${r.nm}${r.d ? ` <small class="muted">${md(r.d)}</small>` : ''}</td><td class="rm">${r.a}</td><td class="rm">${r.up ? `<b>${r.b}</b>` : r.b}</td></tr>`).join('')}</tbody></table></div>`;
  }
  if (typeof HG_HOOKS !== 'undefined') HG_HOOKS.on('me', () => {
    if (typeof app === 'undefined' || !app || !app.querySelector || app.querySelector('#growCard')) return;
    snap();
    const h = cardHTML();
    if (!h) return;
    const after = app.querySelector('#askCard') || app.querySelector('#goalCard') || app.querySelector('.acct');
    if (!after) return;
    const c = document.createElement('div'); c.className = 'card panel'; c.id = 'growCard'; c.innerHTML = h;
    after.insertAdjacentElement('afterend', c);
  }, 40);
  window.HG_GROW = { first, snap, rows, cardHTML };
})();
