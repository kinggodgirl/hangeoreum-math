/* ───────── [T137] 교사가 오늘의 계산 주제 정하기 HG_ASSIGN ─────────
 * 선생님이 기초 연산 주제 하나 + 대상(반 전체 'c:1-3' · 방과후 반 'g:2' · 학생 한 명 's:1-3-25') + 시작일·끝일을 정해요.
 * 기간 안이면 그 학생의 오늘의 계산 '집중할 칸'이 지정 주제가 되고, 화면에 '선생님이 고른 계산이에요.' 한 줄이 붙어요.
 * 우선순위: 학생 한 명 > 방과후 반 > 반 전체, 같은 종류면 나중에 시작한 것. 지정이 없으면 원래 집중할 칸 규칙 그대로.
 *  - 체험 모드(서버 없음): 이 기기 localStorage 'hangeoreum-calc-assign'에 저장(교사·학생이 같은 기기).
 *  - 서버 모드: supabase/assign.sql(hg_calc_assign_list · _set · _mine). ⚠ 아직 서버에 적용하지 않았어요.
 *    적용 전에는 교사 상자가 '서버 준비 전' 안내만 하고, 학생 쪽은 조용히 아무 일도 없어요.
 *  - 학생 기록(DB)에는 아무것도 쓰지 않아요. 서버 모드에선 홈을 그릴 때 받아 메모리에만 둬요.
 */
(() => {
  const O = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const LS_KEY = 'hangeoreum-calc-assign', DEMO_KEY = 'hangeoreum-demo-server-v1', MAX_DAYS = 120;
  const day = () => (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10));
  const live = () => typeof LIVE !== 'undefined' && !!LIVE;
  const ls = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const lsPut = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const missing = e => typeof isMissingFn === 'function' ? isMissingFn(e) : /404|Could not find/.test(String(e && e.message));
  const e_ = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = d => { const m = /^\d{4}-(\d\d)-(\d\d)$/.exec(String(d || '')); return m ? `${+m[1]}/${+m[2]}` : ''; };

  /* ── 규칙(화면 없음) ── */
  const rank = to => /^s:/.test(to) ? 0 : /^g:/.test(to) ? 1 : 2;
  const valid = a => a && typeof a.tid === 'string' && /^(c:\d-\d{1,2}|g:\d+|s:\d-\d{1,2}-\d{1,2})$/.test(String(a.to)) && /^\d{4}-\d\d-\d\d$/.test(a.from) && /^\d{4}-\d\d-\d\d$/.test(a.until) && a.until >= a.from;
  const inRange = (a, t) => a.from <= t && t <= a.until;
  const hits = (a, w) => a.to === 's:' + w.sid || a.to === `c:${w.grade}-${w.klass}` || (w.groups || []).some(g => a.to === 'g:' + g);
  /** list에서 학생 w({sid, grade, klass, groups})에게 날짜 t에 해당하는 지정 하나 */
  function pickFor(list, w, t) {
    if (!w || !w.sid) return null;
    const ok = (list || []).filter(a => valid(a) && inRange(a, t) && hits(a, w));
    ok.sort((x, y) => rank(x.to) - rank(y.to) || String(y.from).localeCompare(String(x.from)) || (+y.id || 0) - (+x.id || 0));
    return ok[0] || null;
  }

  /* ── 학생 쪽 ── */
  let mine = null, off = false, asked = 0;
  const who = () => { const A = typeof AUTH !== 'undefined' ? AUTH : null; if (!A || A.role !== 'student' || !A.sid) return null;
    const groups = O(ls(DEMO_KEY, {})).groups; const L = O(groups).list || [];
    return { sid: A.sid, grade: +A.grade, klass: +A.klass, groups: L.filter(g => (g.sids || []).includes(A.sid)).map(g => g.id) }; };
  async function refresh(force) {
    if (!live() || off || !who()) return;
    if (!force && Date.now() - asked < 30 * 60e3) return;
    asked = Date.now();
    try { const r = await API.call('hg_calc_assign_mine', { p_token: AUTH.token }); mine = r && valid(r) ? r : null; }
    catch (e) { if (missing(e)) off = true; }
  }
  function current(t = day()) {
    const w = who(); if (!w) return null;
    if (live()) return mine && inRange(mine, t) ? mine : null;
    return pickFor(ls(LS_KEY, []), w, t);
  }
  function focus(t = day()) {
    const a = current(t); if (!a || typeof CALC === 'undefined') return null;
    const T = CALC.find(x => x.id === a.tid);
    return T && (typeof calcVisible !== 'function' || calcVisible(T)) ? T : null;
  }
  const isFocus = T => !!T && focus() === T;
  if (typeof HG_HOOKS !== 'undefined') HG_HOOKS.on('home', () => { refresh(); }, 90);

  /* ── 교사 쪽 ── */
  let open_ = false, msg = '';
  async function tList(tok) {
    if (!live()) return ls(LS_KEY, []).filter(valid);
    const r = await API.call('hg_calc_assign_list', { p_token: tok }); return (r || []).filter(valid);
  }
  async function tAdd(tok, a) {
    if (!live()) { const L = ls(LS_KEY, []).filter(valid), id = L.reduce((m, x) => Math.max(m, +x.id || 0), 0) + 1; L.push(Object.assign({ id }, a)); lsPut(LS_KEY, L); return; }
    await API.call('hg_calc_assign_set', { p_token: tok, p_id: null, p_tid: a.tid, p_to: a.to, p_from: a.from, p_until: a.until, p_del: false });
  }
  async function tDel(tok, id) {
    if (!live()) { lsPut(LS_KEY, ls(LS_KEY, []).filter(x => +x.id !== +id)); return; }
    await API.call('hg_calc_assign_set', { p_token: tok, p_id: id, p_tid: null, p_to: null, p_from: null, p_until: null, p_del: true });
  }
  function targetsOf(students, nm, ctx) {
    const out = [], seen = new Set(), sc = String(O(ctx).sc || '');
    const groups = O(ctx).groups || [];
    if (/^g:/.test(sc)) { const g = groups.find(x => 'g:' + x.id === sc); if (g) out.push([sc, `방과후 반 · ${g.name}`]); }
    (students || []).forEach(s => { const k = `c:${s.grade}-${s.klass}`; if (!seen.has(k)) { seen.add(k); out.push([k, `${s.grade}학년 ${s.klass}반 전체`]); } });
    groups.forEach(g => { const k = 'g:' + g.id; if (!out.some(x => x[0] === k)) out.push([k, `방과후 반 · ${g.name}`]); });
    (students || []).forEach(s => out.push(['s:' + s.sid, `학생 · ${nm(s)}`]));
    return out;
  }
  /* [T284] 선생님 결정 2026-12-31 "연습 칸 정하는 기능은 과한 거 같아" → 교사 화면 상자를 감춰요(서버 SQL도 적용하지 않아요).
     다시 쓰려면 TEACHER_ON을 true로. 코드와 supabase/assign.sql은 그대로 둬요 */
  const TEACHER_ON = false;
  async function teacher(box, students, nm, ctx) {
    if (!box) return;
    if (!TEACHER_ON) { box.hidden = true; return; }
    nm = typeof nm === 'function' ? nm : (s => s.sid);
    const tok = O(ctx).tok ? (typeof ctx.tok === 'function' ? ctx.tok() : ctx.tok) : null;
    let L = [], err = '';
    try { L = await tList(tok); } catch (e) { err = missing(e) ? '서버에 이 기능이 아직 없어요. supabase/assign.sql을 서버에 적용하면 쓸 수 있어요(체험 모드에서는 지금도 돼요).' : (e && e.message) || '불러오지 못했어요.'; }
    const t = day(), T = (typeof CALC !== 'undefined' ? CALC : []).filter(x => typeof calcVisible !== 'function' || calcVisible(x));
    const tn = id => { const x = T.find(c => c.id === id); return x ? x.nm : id; };
    const TG = targetsOf(students, nm, ctx), tgn = to => { const x = TG.find(y => y[0] === to); return x ? x[1] : to.replace(/^c:(\d)-(\d+)$/, '$1학년 $2반 전체').replace(/^s:/, '학생 ').replace(/^g:/, '방과후 반 '); };
    const now = L.filter(a => a.until >= t).sort((x, y) => String(x.from).localeCompare(String(y.from)));
    box.innerHTML = `<details class="t-assign"${open_ ? ' open' : ''}><summary><b>오늘의 계산 주제 정하기</b> <span class="muted">${now.length ? `지정 ${now.length}개` : '지정 없음'}</span></summary>
      <p class="muted t-lead">기간 안에는 학생의 오늘의 계산 '집중할 칸'(2문제)이 이 주제가 돼요. 학생 한 명 지정이 방과후 반·반 전체보다 먼저예요.${live() ? '' : ' 지금은 체험 모드라 이 기기에만 저장돼요.'}</p>
      ${err ? `<p class="muted">${e_(err)}</p>` : `
      <div class="t-assign-form" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <select class="asT" aria-label="주제">${T.map(x => `<option value="${x.id}">${e_(x.nm)}</option>`).join('')}</select>
        <select class="asTo" aria-label="대상">${TG.map(([k, v]) => `<option value="${e_(k)}">${e_(v)}</option>`).join('')}</select>
        <label>시작 <input type="date" class="asF" value="${t}"></label>
        <label>끝 <input type="date" class="asU" value="${typeof addDays === 'function' ? addDays(t, 6) : t}"></label>
        <button type="button" class="btn primary asGo">정하기</button></div>
      ${msg ? `<p class="muted">${e_(msg)}</p>` : ''}
      ${now.length ? `<ul style="margin:8px 0 0;padding-left:20px;line-height:1.8">${now.map(a => `<li><b>${e_(tn(a.tid))}</b> · ${e_(tgn(a.to))} · ${md(a.from)}~${md(a.until)}${a.from <= t ? ' <span class="muted">(지금)</span>' : ''} <button type="button" class="t-mini asDel" data-id="${e_(a.id)}">지우기</button></li>`).join('')}</ul>` : ''}`}</details>`;
    const d = box.querySelector('details'); d.ontoggle = () => { open_ = d.open; };
    const go = box.querySelector('.asGo');
    if (go) go.onclick = async () => {
      const a = { tid: box.querySelector('.asT').value, to: box.querySelector('.asTo').value, from: box.querySelector('.asF').value, until: box.querySelector('.asU').value };
      const span = Math.round((Date.parse(a.until) - Date.parse(a.from)) / 864e5);
      if (!valid(a)) { msg = '끝날이 시작일보다 빠르지 않게 정해 주세요.'; return teacher(box, students, nm, ctx); }
      if (span > MAX_DAYS) { msg = `기간은 ${MAX_DAYS}일 안으로 정해 주세요.`; return teacher(box, students, nm, ctx); }
      try { await tAdd(tok, a); msg = `${tn(a.tid)} · ${tgn(a.to)}에 정했어요.`; } catch (e) { msg = missing(e) ? '서버에 이 기능이 아직 없어요.' : (e && e.message) || '저장하지 못했어요.'; }
      teacher(box, students, nm, ctx);
    };
    box.querySelectorAll('.asDel').forEach(b => { b.onclick = async () => { try { await tDel(tok, b.dataset.id); msg = '지웠어요.'; } catch (e) { msg = (e && e.message) || '지우지 못했어요.'; } teacher(box, students, nm, ctx); }; });
  }
  window.HG_ASSIGN = { LS_KEY, rank, valid, pickFor, refresh, current, focus, isFocus, teacher };
})();
