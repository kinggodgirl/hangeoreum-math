// [T278] 가상 학생이 분수 곱하기 그림극(js/09y-make-fracmul.js)을 누르는 법 — tests/tools/vstudent-calc.mjs의 driveMake가 불러요.
// '화면의 칸과 조각을 셀 줄 아는 학생'이에요: 초콜릿 칸 수 · 주황 칸 수 · 전체 1의 조각 수 · 주황 조각 수 · 막대의 길이만 읽어요. guess = 짐작 칸에 넣을 답('8/5' 같은 글, 틀린 규칙의 답)
const READ = () => {
  const e = document.querySelector('.see-fs.mk'); if (!e) return null;
  const $$ = s => [...e.querySelectorAll(s)], txt = x => x ? x.textContent.replace(/\s+/g, ' ').trim() : '', now = e.querySelector('.mk-box.now'), n = k => $$(`svg [data-c="${k}"]`).length;
  /* 막대의 길이: 그 묶음 안 조각들의 오른쪽 끝 */
  const len = k => { const g = e.querySelector(`svg [data-k="${k}"]`); return g ? Math.max(0, ...[...g.querySelectorAll('rect')].filter(r => r.getAttribute('stroke-dasharray') == null).map(r => +r.getAttribute('x') + +r.getAttribute('width'))) : 0; };
  const f = e.querySelector('.see-say .mk-f, .see-mean .mk-f'), left = txt(e.querySelector('.see-mean')).split('=')[0];
  return { fm: !!e.querySelector('svg [data-c]'), say: txt(e.querySelector('.see-say p')), go: !!e.querySelector('.see-foot .go'), pad: !!e.querySelector('.mk-pad'), now: now ? now.dataset.m : '', skip: !!e.querySelector('.mk-skip'),
    taps: [...new Set($$('svg [data-k]').map(g => g.dataset.k))], cell: n('cell'), hot: n('hot'), sub: n('sub'), took: n('took'), rest: n('rest'), den: f ? +f.lastElementChild.textContent : 0,
    part: len('part'), mine: len('mine'), nums: (left.match(/\d+/g) || []).map(Number) };
};
export const isFracmul = page => page.evaluate(READ).then(s => !!(s && s.fm));
export async function driveFracmul(page, { guess = null, max = 600, shot = null } = {}) {
  let acts = 0, wrong = 0, last = '', same = 0; const seen = [];
  const click = s => page.evaluate(s => { const x = document.querySelector(s); if (x) x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, s);
  const type = async v => { for (const ch of String(v)) { acts++; await click(`.see-foot .mk-pad [data-k="${ch}"]`); } acts++; await click('.see-foot .mk-pad .ok'); };
  const G = guess && /^\d+\/\d+$/.test(String(guess)) ? String(guess).split('/') : null;
  for (let i = 0; i < max; i++) {
    await page.waitForTimeout(15);
    const s = await page.evaluate(READ); if (!s) return { ok: true, acts, wrong, seen };
    if (s.say !== last) { last = s.say; seen.push(s.say); same = 0; if (shot) await shot(seen.length); } else if (++same > 120) return { ok: false, acts, wrong, seen, stuck: s.say };
    if (/다시 넣어|번호를 붙였|아래 수를 봐요|씩 \d+(번|묶음)이에요|차례로 곱해요|끝을 맞춰 보면/.test(s.say) && same === 0) wrong++;
    if (s.go) { acts++; await click('.see-foot .go'); }
    else if (s.taps.includes('part') && s.taps.includes('mine')) { acts++; await click(`.see-fs svg [data-k="${s.mine > s.part ? 'mine' : 'part'}"]`); }
    else if (s.taps.includes('cut')) { acts++; await click('.see-fs svg [data-k="cut"]'); }
    else if (s.taps.includes('row')) { acts++; await click('.see-fs svg [data-k="row"]'); }
    else if (s.pad) {
      const k = s.now, all = s.cell + s.hot;
      if (k === 'gn' && /짐작/.test(s.say)) { if (G) await type(G[0]); else { acts++; await click('.mk-skip'); } }
      else if (k === 'gd' && /짐작/.test(s.say)) await type(G ? G[1] : 1);
      else await type(k === 'a' ? all / 2 : k === 'n' ? s.den : k === 's' ? (s.hot || all / s.den) : k === 'p' ? s.nums.reduce((x, y) => x * y, 1) : k === 'gd' ? s.sub + s.took + s.rest : k === 'gn' ? s.took : 0);
    }
  }
  return { ok: false, acts, wrong, seen };
}
