/* ───────── [T138] 기초 연산 '도움 필요' 신호 HG_CSIG ─────────
 * 교사 화면 '지금 도울 학생' 탭에 두 가지 신호를 모아요(학생 화면에는 보이지 않아요).
 *  ① 막힘: 같은 주제·같은 단계 연습을 최근 3번 했는데 3번 모두 처음 맞힘 70% 미만이고, 그 단계 별이 아직 없어요.
 *     기록 DB._calc[id].last3 = [[단계, 처음 맞힘 %], …] 최근 3번.
 *  ② 빨라지지 않음: 구구단·덧셈 표를 맞힌 문제의 주별 평균 응답 시간이 3주(기록 있는 주, 주마다 5문제 이상) 동안 줄지 않았고,
 *     마지막 주 평균이 2초 이상이에요(이미 빠른 학생은 빼요). 기록 DB._factMs['월요일 날짜'] = {f:[합 ms, 수], a:[합 ms, 수]} 최근 8주.
 *     20초가 넘는 응답(자리를 비운 것)은 평균에 넣지 않아요.
 */
(() => {
  const O = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const N = v => Number.isFinite(+v) ? +v : 0;
  const STUCK_PCT = 70, STUCK_N = 3, WEEKS = 8, MS_MAX = 20000, MIN_N = 5, SLOW_MS = 2000;
  const db = () => /** @type {any} */ ((typeof DB === 'object' && DB) ? DB : {});
  const day = () => (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10));
  const z = n => String(n).padStart(2, '0');
  function weekOf(ds) {
    const [y, m, d] = String(ds).split('-').map(Number), t = new Date(y, m - 1, d), w = (t.getDay() + 6) % 7;
    t.setDate(t.getDate() - w);
    return t.getFullYear() + '-' + z(t.getMonth() + 1) + '-' + z(t.getDate());
  }
  /* ① 연습 한 번 끝날 때 */
  function onPractice(id, L, pct, D = db()) {
    const C = D._calc = O(D._calc), s = C[id] = O(C[id]);
    s.last3 = (Array.isArray(s.last3) ? s.last3 : []).filter(Array.isArray).concat([[N(L), Math.round(N(pct))]]).slice(-STUCK_N);
  }
  const isStuck = s => { s = O(s); const a = Array.isArray(s.last3) ? s.last3 : [];
    return a.length >= STUCK_N && a.every(x => Array.isArray(x) && x[0] === a[0][0] && N(x[1]) < STUCK_PCT) && N(s.stars) < N(a[0][0]); };
  const stuck = D => Object.entries(O(O(D)._calc)).filter(([, s]) => isStuck(s)).map(([id, s]) => ({ id, L: s.last3[0][0], p: s.last3.map(x => x[1]) }));
  /* ② 사실 문제 하나 답할 때(factRecord 첫 줄) */
  function ms(k, ok, t, D = db(), d = day()) {
    if (!ok || !(t > 0) || t > MS_MAX) return;
    const kind = /\+/.test(String(k)) ? 'a' : 'f', W = D._factMs = O(D._factMs), w = weekOf(d);
    const e = W[w] = O(W[w]), c = Array.isArray(e[kind]) ? e[kind] : [0, 0];
    e[kind] = [N(c[0]) + Math.round(t), N(c[1]) + 1];
    Object.keys(W).sort().slice(0, -WEEKS).forEach(x => delete W[x]);
  }
  const weekAvg = (D, kind) => Object.keys(O(O(D)._factMs)).sort().map(w => { const c = O(D._factMs[w])[kind]; return Array.isArray(c) && N(c[1]) >= MIN_N ? { w, avg: N(c[0]) / N(c[1]), n: N(c[1]) } : null; }).filter(Boolean);
  function slow(D, kind) {
    const a = weekAvg(D, kind).slice(-3);
    return a.length === 3 && a[1].avg >= a[0].avg && a[2].avg >= a[1].avg && a[2].avg >= SLOW_MS;
  }
  function collect(students) {
    return (students || []).map(s => { const D = O(s && s.data);
      return { s, stuck: stuck(D), slow: ['f', 'a'].filter(k => slow(D, k)) }; }).filter(r => r.stuck.length || r.slow.length);
  }
  function teacher(box, students, nm) {
    if (!box) return;
    nm = typeof nm === 'function' ? nm : (s => s.sid);
    const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const tn = id => { const t = typeof CALC !== 'undefined' && CALC.find(x => x.id === id); return t ? t.nm : id; };
    const R = collect(students), KN = { f: '구구단', a: '덧셈 표' };
    box.innerHTML = `<div class="t-head"><h2>기초 연산 도움 신호 <span class="muted" style="font-size:15px">${R.length ? R.length + '명' : ''}</span></h2></div>
      <p class="muted t-lead"><b>막힘</b>: 같은 칸·같은 별 번호를 3번 연습했는데 모두 처음 맞힘 70% 아래이고 별이 아직 없어요. 바탕 계산을 같이 봐 주세요. <b>빨라지지 않음</b>: 구구단·덧셈 표 응답 시간이 3주째 줄지 않았어요. 세어서 푸는지 살펴봐 주세요.</p>
      ${R.length ? `<ul style="margin:6px 0 0;padding-left:20px;line-height:1.7">${R.map(r => `<li><b>${e(nm(r.s))}</b>${r.stuck.map(x => ` · 막힘 <b>${e(tn(x.id))} 별 ${x.L}</b> <span class="muted">(${x.p.join('·')}%)</span>`).join('')}${r.slow.length ? ` · 빨라지지 않음 <b>${r.slow.map(k => KN[k]).join('·')}</b>` : ''}</li>`).join('')}</ul>` : '<p class="muted t-empty" style="margin:0">지금은 신호가 없어요.</p>'}`;
  }
  window.HG_CSIG = { STUCK_PCT, STUCK_N, weekOf, onPractice, isStuck, stuck, ms, weekAvg, slow, collect, teacher };
})();
