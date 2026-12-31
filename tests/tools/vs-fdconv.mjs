// [T274] 가상 학생이 '분수와 소수 바꾸기' 그림극(js/09y-make-fdconv.js)을 하는 법 — tests/tools/vstudent-calc.mjs가 불러 써요
// 화면에 보이는 것만 읽는 '칸을 셀 줄 아는 학생'이에요: 칠한 칸 수(data-c="p" 문제 · "m" 내 답) · 덩이 수("ch") · 지금 채울 칸 · 말.
// rule = 그 학생의 틀린 규칙(문제 글 → 답). 짐작 칸에는 그 규칙의 답을 넣고, 그 밖의 칸은 세어서 바르게 넣어요.
const MK = () => {
  const e = document.querySelector('.see-fs.mk'); if (!e) return null;
  const $$ = s => [...e.querySelectorAll(s)], txt = x => x ? x.textContent.replace(/\s+/g, ' ').trim() : '', now = e.querySelector('.mk-box.now');
  return { say: txt(e.querySelector('.see-say p')), mean: txt(e.querySelector('.see-mean')), go: txt(e.querySelector('.see-foot .go')), pad: !!e.querySelector('.mk-pad'), now: now ? now.dataset.m : '', skip: !!e.querySelector('.mk-skip'),
    taps: [...new Set($$('svg [data-k]').map(g => g.dataset.k))], p: $$('svg [data-c="p"]').length, m: $$('svg [data-c="m"]').length, ch: $$('svg [data-c="ch"]').length, over: $$('svg [data-c="over"]').length };
};
export async function drive(page, { rule = null, max = 600, shot = null } = {}) {
  let acts = 0, wrong = 0, last = '', same = 0, ask = ''; const seen = [], g = rule ? rule('3/4 을 소수로') : '0.75';
  const click = s => page.evaluate(s => { const x = document.querySelector(s); if (x) x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, s);
  const type = async v => { for (const c of String(v)) { acts++; await click(`.see-foot .mk-pad [data-k="${c}"]`); } acts++; await click('.see-foot .mk-pad .ok'); };
  for (let i = 0; i < max; i++) {
    await page.waitForTimeout(15);
    const s = await page.evaluate(MK); if (!s) return { ok: true, acts, wrong, seen };
    if (s.say !== last) { last = s.say; seen.push(s.say); same = 0; if (shot) await shot(seen.length); if (/번호를 붙였|넣어 볼까요|넣어 봐요|견줘 봐요|세어 봐요|끊겨요|다음은\?|모두 몇 칸일까요/.test(s.say)) wrong++; } else if (++same > 120) return { ok: false, acts, wrong, seen, stuck: s.say };
    const A = /몇 (줄|칸|덩이)/.exec(s.say); if (A) ask = A[1];
    const d = s.ch || 100, T = 10 % d === 0 ? 10 : 100;
    if (s.go) { acts++; await click('.see-foot .go'); }
    else if (s.taps.includes('t10')) { acts++; await click(`.see-fs svg [data-k="t${T}"]`); }
    else if (s.taps.includes('part')) { acts++; await click(`.see-fs svg [data-k="${s.over || s.m > s.p ? 'mine' : 'part'}"]`); }
    else if (s.pad && s.now) {
      const k = s.now;
      if (k === 'gi' || k === 'gf') { if (g == null) { acts++; await click('.see-fs .mk-skip'); } else await type(String(g).split('.')[k === 'gi' ? 0 : 1] || '0'); }
      else if (k === 'pn') await type(T);
      else if (k === 'm') await type((/줄/.test(s.mean) ? 10 : 100) / d);
      else if (k === 'q') await type(d);
      else if (k === 'p') await type(Math.round(s.p / (100 / d)));
      else if (k === 'b') await type(s.p % 10);
      else await type(ask === '칸' ? s.p : Math.floor(s.p / 10));   /* a: 줄 수 또는 칸 수 */
    }
  }
  return { ok: false, acts, wrong, seen };
}
