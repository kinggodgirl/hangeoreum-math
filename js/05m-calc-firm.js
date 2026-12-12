/* ───────── [T136] 기초 연산 '단단히 익힘' 표시 HG_FIRM ─────────
 * 별 규칙(80% 한 번)은 그대로 두고, 다른 날 다시 확인했는지를 따로 보여 줘요.
 *  - 단단히 = 주제의 마지막 단계 별을 받았고 + 복습 상자 box가 3 이상(1일·2일 뒤 복습을 두 번 통과)
 *  - 새 DB 필드 없음(stars와 box로 계산). 다음 주제를 잠그지 않아요(표시만, 기본안).
 */
(() => {
  const O = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const N = v => Number.isFinite(+v) ? +v : 0;
  const BOX = 3;
  const lvN = id => (typeof calcLvN === 'function' ? calcLvN(id) : 3);
  const rec = (id, D) => O(O(O(D)._calc)[id]);
  /* 규칙(화면 없음) */
  const isFirm = (s, n) => N(O(s).stars) >= n && N(O(s).box) >= BOX;
  const firm = (id, D = DB) => isFirm(rec(id, D), lvN(id));
  const pending = (id, D = DB) => N(rec(id, D).stars) >= lvN(id) && !firm(id, D);
  const mark = (id, D = DB) => firm(id, D) ? '<b class="calc-firm" style="font-size:var(--fs-13);color:var(--accent);margin-left:6px;white-space:nowrap">오래 기억 ✓</b>' : '';
  const note = (id, D = DB) => pending(id, D) ? '<p class="muted calc-firm-note" style="margin:4px 0 0">별을 다 받았어요. 며칠 뒤 복습에서 두 번 더 맞히면 <b>오래 기억 ✓</b>이 붙어요.</p>' : '';
  function teacherHTML(D) {
    if (typeof CALC === 'undefined') return '';
    const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const fm = CALC.filter(t => firm(t.id, D)), pd = CALC.filter(t => pending(t.id, D));
    if (!fm.length && !pd.length) return '';
    return `<div style="margin-top:8px">${fm.length ? `<b>오래 기억 ✓ 칸</b> ${fm.length}개` : ''}${fm.length && pd.length ? ' · ' : ''}${pd.length ? `<b>별은 받았지만 아직 오래 기억 전인 칸</b> ${pd.map(t => `<span class="t-schip">${e(t.nm)}</span>`).join('')}` : ''}</div>`;
  }
  window.HG_FIRM = { BOX, isFirm, firm, pending, mark, note, teacherHTML };
})();
