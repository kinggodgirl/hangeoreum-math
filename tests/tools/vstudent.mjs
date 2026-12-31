// [T269] 가상 학생으로 분수 더하기 · 빼기 칸(fracop) 검사 — 선생님 2026-12-30 "좋아 그걸로 가자"
// 쓰는 법: node tests/tools/vstudent.mjs [--quick] [--shots=폴더] [--wide] [--json] > 결과.md        (playwright 필요, 2분쯤)
// 무엇을 하나요: 분수 계산을 '정해진 틀린 규칙'대로만 푸는 학생을 만들어 실제 화면을 끝까지 눌러 보게 해요.
//   규칙은 Braithwaite & Siegler의 UMA(분수 계산을 배우는 가상 아이) 논문에 나온 것을 다시 적었어요(코드는 가져오지 않았어요).
//     indep  위끼리 아래끼리: 3/5 + 1/4 = 4/9 (곱셈 방법을 더하기에 그대로 씀)
//     noconv 분모만 맞추고 분자는 그대로: 3/5 + 1/4 = 3/20 + 1/20 = 4/20
//   AI에게 "틀리는 학생인 척해 봐"라고 시키지 않아요(오개념을 끝까지 지키지 못해요). 가상 학생은 화면에 보이는 것(문제 · 말 · 그림)만 보고 눌러요.
// 알려 주는 것: 모르고도 지나가는 곳 · 틀렸을 때 그 실수에 맞는 말이 나오는지 · 어디서 얼마나 막히는지.
// 알려 주지 못하는 것: 정말 배웠는지 · 오래 기억하는지(실제 학생 기록으로만 알 수 있어요).
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
let chromium;
try { ({ chromium } = createRequire(path.join(root, 'package.json'))('playwright')); }
catch { try { ({ chromium } = await import('playwright')); } catch { console.log('⏭ playwright가 없어 가상 학생 검사를 건너뛰어요'); process.exit(0); } }
const QUICK = process.argv.includes('--quick'), SHOTS = (process.argv.find(a => a.startsWith('--shots=')) || '').slice(8);   /* --shots=폴더: 걸린 순간을 캡처(휴대폰 390) */
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

/* ───────── 가상 학생의 계산 규칙(화면 없음) ───────── */
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
const low = (n, d) => { if (!n) return '0'; const g = gcd(Math.abs(n), Math.abs(d)); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
export const RULES = {
  ok: ([[a, b], [c, d]], op) => { const L = lcm(b, d), s = op === '+' ? a * L / b + c * L / d : a * L / b - c * L / d; return low(s, L); },
  /* 위끼리 아래끼리. 빼기는 큰 수에서 작은 수를 빼요(음수를 모르는 학생). 아래가 0이 되면 그대로 0을 써요 */
  indep: ([[a, b], [c, d]], op) => op === '+' ? `${a + c}/${b + d}` : (a === c ? '0' : `${Math.abs(a - c)}/${Math.abs(b - d)}`),
  /* 분모만 공통분모로 바꾸고 분자는 그대로 */
  noconv: ([[a, b], [c, d]], op) => { const L = lcm(b, d), s = op === '+' ? a + c : Math.abs(a - c); return s ? `${s}/${L}` : '0'; },
};
const val = t => { const [n, d] = String(t).split('/').map(Number); return d === undefined ? n : n / d; };

/* 학생 = 문제 종류마다 쓰는 규칙 + 그림을 몇 번 본 뒤 바른 방법으로 바꾸는지(Infinity = 끝까지 안 바꿈) */
const STUDENTS = [
  { id: 'ok', nm: '바르게 푸는 학생', rule: () => 'ok', learn: Infinity },
  { id: 'indep', nm: '위끼리 아래끼리 (끝까지 안 바꿈)', rule: () => 'indep', learn: Infinity },
  { id: 'noconv', nm: '분모만 맞춤 (끝까지 안 바꿈)', rule: () => 'noconv', learn: Infinity },
  { id: 'half', nm: '분모가 같거나 배수일 때만 앎', rule: fr => { const [b, d] = fr.map(p => p[1]); return b % d === 0 || d % b === 0 ? 'ok' : 'indep'; }, learn: Infinity },
  { id: 'addonly', nm: '더하기만 앎 (빼기는 위끼리 아래끼리)', rule: (fr, op) => op === '+' ? 'ok' : 'indep', learn: Infinity },
  { id: 'indep1', nm: '위끼리 아래끼리 → 그림 한 번 보면 바꿈', rule: () => 'indep', learn: 1 },
  { id: 'indep3', nm: '위끼리 아래끼리 → 그림 세 번 보면 바꿈', rule: () => 'indep', learn: 3 },
  { id: 'brute', nm: '생각 없이 1부터 차례로 넣는 학생', rule: () => 'brute', learn: Infinity },
];

/* ───────── 서버 · 브라우저 ───────── */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = path.join(root, u === '/' ? 'index.html' : u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const errs = [];
async function fresh() {
  const ctx = await browser.newContext({ viewport: process.argv.includes('--wide') ? { width: 820, height: 1180 } : { width: 390, height: 740 }, reducedMotion: 'reduce', deviceScaleFactor: SHOTS ? 2 : 1 }), page = await ctx.newPage();
  await page.route(u => !u.href.startsWith(base), r => r.abort());   /* 학교 서버 기록을 건드리지 않아요 */
  page.on('pageerror', e => errs.push(String(e.message || e).split('\n')[0]));
  await page.goto(base + '#calc-fracop', { waitUntil: 'load' }); await page.waitForTimeout(400);
  return { ctx, page };
}

/* ───────── ① 문제를 모두 꺼내 규칙마다 넣어 보기(화면 없음) ───────── */
async function tier1() {
  const { ctx, page } = await fresh();
  const out = await page.evaluate(({ N }) => {
    const T = CALC.find(t => t.id === 'fracop'), seen = new Map();
    for (const L of [1, 2, 3]) for (let s = 1; s <= N; s++) { const q = T.gen(L, mulberry(s * 7919 + L)), k = L + '|' + q.q + '|' + (q.choices || []).join(','); if (!seen.has(k)) seen.set(k, { L, kind: q.kind, fr: q.fr, ans: q.ans, type: q.type, choices: q.choices || null, errs: (q.errs || []).map(e => [e.a, e.m]), errc: q.errc || null }); }
    return [...seen.values()];
  }, { N: QUICK ? 600 : 4000 });
  /* 채점 · 그림 판정 · 진단 말은 앱 것을 그대로 써요 */
  const rows = [];
  for (const rule of ['indep', 'noconv']) {
    const calc = out.filter(q => q.type !== 'choice').map(q => ({ q, v: RULES[rule](q.fr.P, q.fr.op) }));
    const res = await page.evaluate(L => L.map(({ fr, ans, v, errs }) => {
      const F = HG_MAKE.frac, ok = check({ type: 'sn', ans }, v) === true, n = snVal(v);
      return { ok, j: F.judge(fr, F.parse(v)), diag: !!errs.find(e => Math.abs(e[0] - n) < 1e-9) };
    }), calc.map(({ q, v }) => ({ fr: q.fr, ans: q.ans, v, errs: q.errs })));
    for (const kind of ['same', 'multi', 'unlike', 'add', 'sub']) {
      const I = calc.map((c, i) => i).filter(i => calc[i].q.kind === kind); if (!I.length) continue;
      const cnt = k => I.filter(i => k(res[i])).length, J = {}; I.forEach(i => { if (!res[i].ok) J[res[i].j] = (J[res[i].j] || 0) + 1; });
      rows.push({ rule, kind, n: I.length, pass: cnt(r => r.ok), passEx: I.filter(i => res[i].ok).slice(0, 3).map(i => `${fmt(calc[i].q.fr)} → ${calc[i].v}`), judge: J, diag: cnt(r => !r.ok && r.diag), wrong: cnt(r => !r.ok), ex: Object.fromEntries(Object.keys(J).map(j => [j, (i => `${fmt(calc[i].q.fr)} → ${calc[i].v}`)(I.find(i => !res[i].ok && res[i].j === j))])) });
    }
  }
  /* 계산하지 않고 고르기: 뜻을 몰라도 맞히는 요령이 있는지 */
  const S = out.filter(q => q.type === 'choice'), den = c => +(c.split('/')[1] || 1);
  const tricks = {
    '분모가 혼자 다른 것 고르기': q => { const D = q.choices.map(den), odd = q.choices.filter((c, i) => D.filter(x => x === D[i]).length === 1); return odd.length === 1 ? odd[0] : null; },
    '늘 가장 작은 것 고르기': q => [...q.choices].sort((a, b) => val(a) - val(b))[0],
    '늘 가장 큰 것 고르기': q => [...q.choices].sort((a, b) => val(b) - val(a))[0],
    '위끼리 아래끼리 계산한 답이 보기에 있으면 그건 빼고 고르기(그 답을 정답으로 믿는 학생)': q => { const mine = RULES.indep(q.fr.P, q.fr.op), rest = q.choices.filter(c => Math.abs(val(c) - val(mine)) > 1e-9); return rest.length < 3 ? rest[0] : null; },
    '분모만 맞춰 계산한 답이 보기에 있으면 그건 빼고 고르기': q => { const mine = RULES.noconv(q.fr.P, q.fr.op), rest = q.choices.filter(c => Math.abs(val(c) - val(mine)) > 1e-9); return rest.length < 3 ? rest[0] : null; },
  };
  const sense = [];
  for (const [nm, f] of Object.entries(tricks)) for (const kind of ['not', 'notm']) {
    const Q = S.filter(q => q.kind === kind), pk = Q.map(f), use = pk.filter(x => x != null).length, hit = Q.filter((q, i) => pk[i] === q.ans).length;
    sense.push({ nm, kind, n: Q.length, use, hit });
  }
  await ctx.close();
  return { total: out.length, rows, sense };
}
const fmt = fr => `${fr.P[0].join('/')} ${fr.op} ${fr.P[1].join('/')}`;

/* ───────── ② 실제 화면을 끝까지 눌러 보기 ───────── */
/* 화면에 보이는 것만 읽어요. __cq(지금 문제)는 기록용으로만 읽고, 학생의 판단에는 쓰지 않아요 */
const SNAP = () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], see = $('.see-fs'), txt = e => e ? e.textContent.trim() : '';
  const fracs = (r, sel) => $$(sel, r).map(f => [...f.children].map(i => i.textContent.trim()));
  if (see) {
    const now = $('.mk-box.now', see), pad = $('.mk-pad', see), go = $('.see-foot .go', see), mean = $('.see-mean', see), f = now && now.closest('.mk-f');
    const w = k => $$(`svg [data-k="${k}"] rect`, see).reduce((m, r) => Math.max(m, +r.getAttribute('x') + +r.getAttribute('width')), 0);
    return { at: 'scene', title: txt($('.see-h', see)), say: txt($('.see-say p', see)), go: go ? txt(go) : null, pad: !!pad, key: now ? now.dataset.m : null, skip: !!$('.mk-skip', see),
      den: f ? txt(f.children[1]) : null, given: fracs(mean, '.mk-f.given'), op: /−/.test(txt(mean)) ? '−' : '+', money: /천 원/.test(txt(mean)) || /천 원|장/.test(txt($('.see-say p', see))) && !fracs(mean, '.mk-f').length,
      taps: [...new Set($$('svg [data-k]', see).map(g => g.dataset.k))], wait: txt($('.see-foot .wait', see)), ends: { part: w('part'), mine: w('mine') },
      rows: $$('svg text', see).map(t => t.textContent), hi: $$('svg rect[fill="#ffe680"]', see).map(r => [+r.getAttribute('x'), +r.getAttribute('y')]), texts: $$('svg text', see).map(t => [t.textContent, +t.getAttribute('x'), +t.getAttribute('y')]) };
  }
  const dq = $('.drill .dq');
  if (dq) {
    const io = $('.drill .dIn'), no = txt($('.drill .dNo')), q = window.__cq;
    return { at: 'drill', no, P: fracs(dq, '.frs'), op: /−/.test(txt(dq)) ? '−' : '+', keys: !!$('.keys', io), choices: $$('.choices button', io).map(b => b.getAttribute('aria-label') || txt(b)), offer: !!$('.offer', io),
      next: !!$('.dNext', io), way: !!$('.calcWay', io), done: no === '끝!', result: no === '끝!' ? txt(io).slice(0, 160) : '', flash: txt($('.drill .dflash')).slice(0, 120),
      log: q ? { kind: q.kind, ans: q.ansText || q.ans, retry: !!q.retry, fr: q.fr } : null };
  }
  return { at: 'topic', go: !!$('.cr-go'), calcGo: !!$('.calcGo'), text: txt($('#app')).slice(0, 200) };
};

async function runStudent(S, { maxSets = 3 } = {}) {
  const { ctx, page } = await fresh(), log = { id: S.id, nm: S.nm, first: null, sets: [], stuck: '' };
  let seenPics = 0, acts = 0, scene = null, cur = null, set = null, sig = '', same = 0;
  const ruleOf = (P, op) => seenPics >= S.learn ? 'ok' : S.rule(P, op);
  const click = async sel => { acts++; await page.evaluate(s => { const e = document.querySelector(s); if (e) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, sel); };
  const pad = async n => { for (const ch of String(n)) await click(`.see-foot .mk-pad [data-k="${ch}"]`); await click('.see-foot .mk-pad .ok'); };
  const keys = async t => { for (const ch of String(t)) { acts++; await page.evaluate(c => { const b = [...document.querySelectorAll('.drill .keys button')].find(x => x.textContent.trim() === c); if (b) b.click(); }, ch); } acts++; await page.evaluate(() => [...document.querySelectorAll('.drill .keys button')].find(x => x.textContent.trim() === '확인').click()); };
  const shot = async nm => { if (!SHOTS || shot[nm]) return; shot[nm] = 1; await page.waitForTimeout(150); await page.screenshot({ path: path.join(SHOTS, `${S.id}-${nm}.png`) }); };
  const newScene = (kind) => ({ kind, nums: 0, miss: {}, tries: {}, hint: 0, acts0: acts });
  await click('.cr-go');   /* 익히기 시작 → 첫날 그림극 */
  const lim = S.id === 'brute' ? 1 : maxSets;
  for (let step = 0; step < 6000; step++) {
    await page.waitForTimeout(12);
    const s = await page.evaluate(SNAP), g = JSON.stringify([s.at, s.key, s.go, s.wait, s.no, s.say, s.taps, s.keys, s.choices, s.done, s.offer, s.next, s.rows && s.rows.length]);
    if (g === sig) { if (++same > 400) { log.stuck = `멈춤: ${g.slice(0, 200)}`; break; } } else { sig = g; same = 0; }
    if (s.at === 'scene') {
      if (!scene) { scene = newScene(/쪼개서|다시 보기/.test(s.title) ? 'solve' : 'first'); if (scene.kind === 'solve' && cur) cur.pic = scene; }
      const G = s.given.slice(0, 2).map(f => f.map(Number)); if (G.length === 2 && G.every(f => f.every(x => x > 0))) scene.P = G;   /* 식에서 읽은 문제(빈칸이 들어오면 앞에서 읽은 것을 기억해요) */
      const P = scene.P || [[1, 2], [1, 3]], k = s.key, n = +s.den;
      const V = s.op === '+' ? [...P].sort((a, b) => b[0] / b[1] - a[0] / a[1]) : P, cnt = i => V[i][0] * n / V[i][1];   /* 그림은 긴 막대가 앞 */
      if (k !== scene.lastKey) { scene.lastKey = k; if (k && k !== 'gd') scene.tries[k] = 0; }
      const t = scene.tries[k] = (scene.tries[k] || 0);
      if (s.go) {
        const end = /다음 문제|→/.test(s.go) && scene.kind === 'solve' || scene.kind === 'first' && /연습|→/.test(s.go) && !/혼자/.test(s.go);
        if (scene.kind === 'solve' && /다시 풀기/.test(s.go)) await shot(`틀림-내답대보기-${cur && cur.kind}`);
        await click('.see-foot .go');
        if (end) { scene.acts = acts - scene.acts0; if (scene.kind === 'first') { log.first = log.first || scene; log.firstN = (log.firstN || 0) + 1; } else seenPics++; scene = null; }
      } else if (s.pad && k) {
        scene.tries[k] = t + 1; scene.nums++; let v;
        const B = S.id === 'brute';
        if (s.money) v = B ? t + 1 : (S.id === 'ok' ? 8 : t ? 8 : 4);   /* 약한 학생은 먼저 장수(4)를 넣어요 */
        else if (k === 'gn' || k === 'gd') {
          const mine = B ? '1/1' : RULES[ruleOf(P, '+')](P, '+'); v = mine.split('/')[k === 'gn' ? 0 : 1] || 1; if (k === 'gn') scene.guess = mine;
        } else if (k === 'pn') {
          /* 몇 분의 1 조각? 바르게 푸는 학생은 최소공배수, 위끼리 아래끼리 학생은 분모를 더한 수 → 분모들 → 화면에 줄이 나오면 두 줄에 다 있는 수를 읽어요 */
          const L = lcm(P[0][1], P[1][1]), r = ruleOf(P, s.op), plan = B ? null : r === 'indep' ? [P[0][1] + P[1][1], Math.max(P[0][1], P[1][1])] : [L];
          /* 그림 아래 '딱 맞는 수' 두 줄(맨 아래 두 줄의 숫자)에서 둘 다 있는 수 읽기 */
          const nums = s.texts.filter(x => /^\d+$/.test(x[0]) && x[1] >= 70), ys = [...new Set(nums.map(x => x[2]))].sort((a, b) => b - a).slice(0, 2), row = y => nums.filter(x => x[2] === y).map(x => +x[0]);
          const both = ys.length === 2 ? row(ys[0]).filter(x => row(ys[1]).includes(x)) : [];
          if (s.hi.length) scene.hint = Math.max(scene.hint, 2); else if (/줄로 적었어요/.test(s.say)) scene.hint = Math.max(scene.hint, 1);
          v = B ? (s.hi.length && both.length ? both[0] : t + 1) : t < plan.length ? plan[t] : both.length ? both[0] : L;
        } else if (k === 'a' || k === 'b') { if (scene.kind === 'solve') await shot(`틀림-분수마다세기-${cur && cur.kind}-${k}`); v = B ? t + 1 : cnt(k === 'a' ? 0 : 1); }   /* 노란 조각 세기: 셀 줄은 안다고 봐요 */
        else if (k === 's') { if (scene.kind === 'solve') await shot(`틀림-다시풀기-${cur && cur.kind}`); v = B ? t + 1 : (s.op === '+' ? cnt(0) + cnt(1) : cnt(0) - cnt(1)); }
        if (t) scene.miss[k] = (scene.miss[k] || 0) + 1;
        await pad(v);
      } else if (s.taps.includes('five') && /5천 원/.test(s.wait)) await click('.see-fs svg [data-k="five"]');
      else if (/대 볼 수/.test(s.wait)) { const o = ['t4', 't5', 't6'], i = scene.tries.tray = (scene.tries.tray || 0); scene.tries.tray = i + 1; await click(`.see-fs svg [data-k="${o[i % 3]}"]`); }
      else if (/하나씩 눌러/.test(s.wait) && s.taps.includes('row')) await click('.see-fs svg [data-k="row"]');
      else if (/더 긴 막대/.test(s.wait)) await click(`.see-fs svg [data-k="${S.id === 'brute' ? ((scene.tries.lg = (scene.tries.lg || 0) + 1) % 2 ? 'mine' : 'part') : s.ends.part >= s.ends.mine ? 'part' : 'mine'}"]`);
    } else if (s.at === 'drill') {
      scene = null;
      if (!set) { set = { L: 0, probs: [], result: '' }; }
      if (s.done) {
        await shot(`묶음끝-${log.sets.length + 1}`);
        const st = await page.evaluate(() => JSON.parse(JSON.stringify(calcState('fracop'))));
        set.result = s.result; set.way = s.way; set.stars = st.stars; set.first = set.probs.filter(p => !p.retry && p.ok).length; set.n = set.L === 1 ? 5 : 8; log.sets.push(set);
        const L = set.L, tries = log.sets.filter(x => x.L === L).length; set = null; cur = null;
        if (st.stars >= 2 || (st.stars < L && tries >= lim) || log.sets.length >= lim * 2) break;
        await page.evaluate(() => { location.hash = '#calc'; }); await page.waitForTimeout(60); await page.evaluate(() => { location.hash = '#calc-fracop'; }); await page.waitForTimeout(120);
        await click('[data-open="prac"]'); await page.waitForTimeout(80); await click('.calcGo'); await page.waitForTimeout(60);
      } else if (s.offer) { set.offer = (set.offer || 0) + 1; await click('.drill .oYes'); }   /* '두 문제 연속 막혔어요' → 약한 학생은 도움을 받아요 */
      else if (s.next) await click('.drill .dNext');
      else if (s.keys && s.log && s.P.length === 2) {
        const P = s.P.map(f => f.map(Number)), r = ruleOf(P, s.op), v = r === 'brute' ? '1' : RULES[r](P, s.op), before = s.no;
        cur = { no: s.no, kind: s.log.kind, q: fmt({ P, op: s.op }), rule: r, v, retry: s.log.retry, ok: Math.abs(val(v) - val(s.log.ans)) < 1e-9 }; set.probs.push(cur); set.L = set.L || (s.log.kind === 'add' || s.log.kind === 'sub' ? 2 : 1);
        await keys(v);
        if (cur.ok) await page.waitForFunction(b => { const e = document.querySelector('.drill .dNo'); return !e || e.textContent.trim() !== b || !!document.querySelector('.see-fs'); }, before, { timeout: 3000 }).catch(() => { });
        else { await page.waitForTimeout(40); cur.flash = (await page.evaluate(SNAP)).flash || await page.evaluate(() => (document.querySelector('.dflash') || {}).textContent || ''); }
      } else if (s.choices.length && s.log) {
        /* 계산하지 않고 고르기: 바르게 푸는 학생은 뜻으로, 틀린 규칙 학생은 자기 답을 정답이라 믿고 나머지에서 골라요 */
        const P = s.P.map(f => f.map(Number)), r = ruleOf(P, s.op), C = s.choices.map(c => { const m = /(\d+)분의 (\d+)/.exec(c); return m ? `${m[2]}/${m[1]}` : (/\d+(\/\d+)?/.exec(c) || ['0'])[0]; }), big = s.op === '+' ? Math.max(...P.map(p => p[0] / p[1])) : P[0][0] / P[0][1];
        let i = C.findIndex(c => s.op === '+' ? val(c) <= big : val(c) >= big);
        if (r !== 'ok') { const mine = r === 'brute' ? null : RULES[r](P, s.op), rest = C.map((c, j) => j).filter(j => !mine || Math.abs(val(C[j]) - val(mine)) > 1e-9); i = rest[0]; }
        cur = { no: s.no, kind: s.log.kind, q: fmt({ P, op: s.op }) + ' 될 수 없는 것', rule: r, v: C[i], retry: s.log.retry, ok: Math.abs(val(C[i]) - val(s.log.ans)) < 1e-9 }; set.probs.push(cur); set.L = set.L || 2;
        if (!(i >= 0)) { log.stuck = `보기를 못 골랐어요: ${JSON.stringify(s.choices)}`; break; }
        acts++; await page.evaluate(j => document.querySelectorAll('.drill .choices button')[j].click(), i); await page.waitForTimeout(500);
      }
    } else if (s.calcGo) await click('.calcGo');
    else if (s.go && step > 5 && !log.first) await click('.cr-go');
  }
  log.acts = acts; log.db = await page.evaluate(() => ({ calc: DB._calc && DB._calc.fracop, errs: Object.values(DB._calcErrs || {}).filter(e => e && e.tid === 'fracop') }));
  await ctx.close(); return log;
}

/* ───────── ③ 얼마나 연습해야 바뀔까: UMA의 배우는 규칙을 본뜬 어림(화면 없음) ─────────
   UMA: 규칙을 고를 확률 ∝ exp(g × 그 규칙의 힘). 맞히면 쓴 규칙의 힘 +1, 틀리면 +(0.5 − d). 힘은 '연산'과 '분모가 같은지'마다 따로 쌓여요.
   앱에만 있는 것: 틀리면 그림에서 바른 방법으로 끝까지 풀어요. 이것이 바른 방법의 힘을 얼마나 올리는지(pic)는 모르는 값이라 0 · 1 · 3 · 10으로 넣어 봐요. */
function learnSim({ g = 0.05, d = 0.5, pic = 1, start = 0.3, runs = 400 }) {
  let seed = 12345; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const feats = (op, eq) => [op, eq ? 'ED' : 'UD'], R = ['ok', 'indep', 'noconv'];
  const w0 = Math.log(start / ((1 - start) / 2)) / g;   /* 처음에 바른 방법을 고를 확률이 start가 되게 */
  const res = { star1: [], star2: [], pSub: [], pAdd: [] };
  for (let run = 0; run < runs; run++) {
    const W = {}; const get = (f, r) => W[f + r] ?? (r === 'ok' ? w0 : 0), act = (F, r) => F.reduce((s, f) => s + get(f, r), 0) / F.length;
    const P = (F) => { const e = R.map(r => Math.exp(g * act(F, r))), t = e.reduce((a, b) => a + b); return e.map(x => x / t); };
    const one = (op, eq) => {   /* 한 문제: 고르고 → 채점 → 힘 바꾸기. 분모가 같으면 noconv도 정답 */
      const F = feats(op, eq), p = P(F), x = rnd(), r = x < p[0] ? 'ok' : x < p[0] + p[1] ? 'indep' : 'noconv', ok = r === 'ok' || (eq && r === 'noconv');
      F.forEach(f => { W[f + r] = get(f, r) + (ok ? 1 : 0.5 - d); if (!ok) W[f + 'ok'] = get(f, 'ok') + pic; });
      return ok;
    };
    const setOf = L => L === 1 ? [['+', 1], ['+', 0], ['+', 0], ['+', 0], ['+', 0]] : [['+', 0], ['+', 0], ['−', 0], ['−', 0], ['+', 0], ['−', 0], ['−', 0]];
    const play = L => { const Q = setOf(L); let first = 0; const miss = []; Q.forEach(q => { if (one(...q)) first++; else miss.push(q); }); miss.forEach(q => one(...q)); return first >= (L === 1 ? 4 : 6); };   /* 별 2의 고르기 한 문제는 맞힌다고 봐요(가장 너그럽게) */
    let n1 = 0, n2 = 0; while (n1 < 30 && !play(1)) n1++; res.star1.push(n1 + 1);
    res.pSub.push(P(feats('−', 0))[0]);   /* 별 1을 받은 바로 그때, 빼기에서 바른 방법을 고를 확률 */
    while (n2 < 30 && !play(2)) n2++; res.star2.push(n2 + 1); res.pAdd.push(P(feats('+', 0))[0]);
  }
  const med = a => [...a].sort((x, y) => x - y)[a.length >> 1], avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  return { g, d, pic, start, star1: med(res.star1), star2: med(res.star2), pSub: avg(res.pSub), pAdd: avg(res.pAdd), never1: res.star1.filter(x => x > 30).length / runs };
}

/* ───────── 돌리고 적기 ───────── */
const t1 = await tier1();
const logs = []; for (const S of STUDENTS) logs.push(await runStudent(S));
const sims = []; for (const start of [0.1, 0.3, 0.6]) for (const pic of [0, 1, 3, 10]) sims.push(learnSim({ start, pic, runs: QUICK ? 100 : 400 }));
await browser.close(); server.close();

const JN = { short: '더했는데 처음보다 짧음', long: '뺐는데 처음보다 김', less: '답보다 짧음', more: '답보다 김', near: '거의 같음', zero: '0 이하', none: '그릴 수 없음' };
const KN = { same: '같은 분모 +', multi: '배수 분모 +', unlike: '서로 다른 분모 +', add: '별 2 더하기', sub: '별 2 빼기' }, RN = { indep: '위끼리 아래끼리', noconv: '분모만 맞춤' };
const pct = (a, b) => b ? Math.round(a * 100 / b) + '%' : '-';
let md = `# 가상 학생으로 본 분수 더하기 · 빼기 칸\n\n- 만든 날: ${new Date().toISOString().slice(0, 10)} · 도구: \`node tests/tools/vstudent.mjs\`\n- 서로 다른 문제 ${t1.total}개를 꺼내 봤어요.\n\n## 1. 틀린 규칙으로 풀면 어떻게 되나 (문제를 모두 넣어 봄)\n\n| 틀린 규칙 | 문제 종류 | 문제 수 | 그래도 맞는 것 | 틀렸을 때 그림이 하는 말 | 실수 이름을 알려 주는 말 |\n| :-- | :-- | --: | --: | :-- | --: |\n`;
for (const r of t1.rows) md += `| ${RN[r.rule]} | ${KN[r.kind]} | ${r.n} | ${r.pass}${r.pass ? ` (${r.passEx[0]})` : ''} | ${Object.entries(r.judge).sort((a, b) => b[1] - a[1]).map(([j, n]) => `${JN[j]} ${pct(n, r.wrong)} (예: ${r.ex[j]})`).join(' · ') || '-'} | ${pct(r.diag, r.wrong)} |\n`;
md += `\n## 2. '답이 될 수 없는 것' 고르기: 뜻을 몰라도 맞히는 요령\n\n| 요령 | 더하기 문제 | 빼기 문제 |\n| :-- | :-- | :-- |\n`;
for (const nm of [...new Set(t1.sense.map(s => s.nm))]) { const c = k => { const s = t1.sense.find(x => x.nm === nm && x.kind === k); return `${s.n}개 가운데 쓸 수 있는 문제 ${s.use}개, 맞힘 ${s.hit}개 (${pct(s.hit, s.n)})`; }; md += `| ${nm} | ${c('not')} | ${c('notm')} |\n`; }
md += `\n## 3. 실제 화면을 끝까지 눌러 본 결과\n\n| 가상 학생 | 첫날 그림극 | 연습 묶음(처음에 맞힌 수) | 받은 별 | 틀려서 본 그림 | 누른 횟수 |\n| :-- | :-- | :-- | --: | --: | --: |\n`;
for (const l of logs) {
  const f = l.first, pics = l.sets.flatMap(s => s.probs.filter(p => p.pic));
  md += `| ${l.nm} | ${f ? `끝까지 감 · 숫자 ${f.nums}번 넣음 · 짐작 ${f.guess || '-'} · 조각 찾기 도움 ${['없음', '줄로 적어 줌', '노랗게 알려 줌'][f.hint]}` : '끝까지 못 감'}${l.stuck ? ' · ' + l.stuck : ''} | ${l.sets.map(s => `별 ${s.L}: ${s.first}/${s.n}${s.way ? ' (그림극 다시 권함)' : ''}`).join(' → ') || '-'} | ${l.db.calc ? l.db.calc.stars : 0} | ${pics.length}번${pics.length ? ` (조각 찾기 도움: 줄 ${pics.filter(p => p.pic.hint === 1).length} · 노랑 ${pics.filter(p => p.pic.hint === 2).length})` : ''} | ${l.acts} |\n`;
}
md += `\n### 틀렸을 때 문제 화면에 나온 말 (학생마다 처음 세 번)\n\n`;
for (const l of logs) { const w = l.sets.flatMap(s => s.probs).filter(p => !p.ok).slice(0, 3); if (w.length) md += `- **${l.nm}**\n` + w.map(p => `  - ${p.q} 에 ${p.v} → "${(p.flash || '').replace(/\s+/g, ' ').slice(0, 90)}"`).join('\n') + '\n'; }
md += `\n## 4. 얼마나 연습해야 바뀔까 (UMA의 배우는 규칙을 본뜬 어림)\n\n규칙을 고르는 힘은 맞힐 때마다 조금씩 쌓인다고 보는 모형이에요. 틀린 뒤 그림으로 바르게 푼 것이 바른 방법의 힘을 얼마나 올리는지는 모르는 값이라 여러 값으로 넣었어요. 숫자는 예상이지 사실이 아니에요.\n\n| 처음에 바른 방법을 고를 확률 | 그림 한 번의 힘 | 별 1까지 묶음 수(가운데 값) | 별 2까지 묶음 수 | 별 1을 받은 때 빼기를 바르게 할 확률 | 별 2를 받은 때 더하기를 바르게 할 확률 |\n| --: | --: | --: | --: | --: | --: |\n`;
for (const s of sims) md += `| ${Math.round(s.start * 100)}% | ${s.pic} | ${s.star1 > 30 ? '30번 넘게' : s.star1} | ${s.star2 > 30 ? '30번 넘게' : s.star2} | ${Math.round(s.pSub * 100)}% | ${Math.round(s.pAdd * 100)}% |\n`;
if (errs.length) md += `\n## 화면 오류\n\n${[...new Set(errs)].map(e => '- ' + e).join('\n')}\n`;
console.log(md);
if (process.argv.includes('--json')) fs.writeFileSync(path.join(process.cwd(), 'vstudent.json'), JSON.stringify({ t1, logs, sims }, null, 1));
