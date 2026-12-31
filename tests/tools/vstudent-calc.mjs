// [T270] 가상 학생으로 다른 기초 연산 칸 검사 — 선생님 2026-12-31 "다른 기초연산은?"
// 쓰는 법: node tests/tools/vstudent-calc.mjs [--quick] [--only=signed,add] [--shots=폴더] [--json] > 결과.md   (playwright 필요, 4분쯤)
// 분수 더하기 · 빼기(fracop)는 tests/tools/vstudent.mjs가 맡아요(T269). 이 파일은 그 밖의 칸을 같은 생각으로 봐요.
// 무엇을 하나요: 칸마다 '정해진 틀린 규칙' 하나만 가진 학생을 만들어(다른 것은 다 바르게 해요)
//   ① 그 칸이 낼 수 있는 문제를 모두 꺼내 틀린 규칙의 답을 넣어 보기: 우연히 맞는 문제 · 실수 이름을 알려 주는 말이 나오는지 · 별을 받을 확률
//   ② 그림극(🦉 그림으로 먼저 보기)을 생각 없이 아무 데나 누르는 학생이 끝까지 가는지, 틀리게 골라도 넘어가는지
//   ③ 틀린 규칙을 끝까지 안 바꾸는 학생이 실제 연습 화면을 눌러 보기: 별 · 틀렸을 때 나오는 것 · 끝 화면
//   답을 만드는 그림극으로 바뀐 칸(부호가 있는 덧셈부터)은 '화면의 카드를 셀 줄 아는 학생'(driveMake)이 첫날 그림극과 틀린 뒤 그림을 눌러요. 새 칸의 그림극은 driveMake에 그 칸의 읽는 법을 더해요.
// 알려 주지 못하는 것: 정말 배웠는지 · 오래 기억하는지. 틀린 규칙은 잘 알려진 실수를 적은 것이지 우리 반 학생 기록이 아니에요.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { isFracmul, driveFracmul } from './vstudent-fracmul.mjs';   // [T278] 분수 곱하기 그림극을 누르는 법

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
let chromium;
try { ({ chromium } = createRequire(path.join(root, 'package.json'))('playwright')); }
catch { try { ({ chromium } = await import('playwright')); } catch { console.log('⏭ playwright가 없어 가상 학생 검사를 건너뛰어요'); process.exit(0); } }
const arg = k => (process.argv.find(a => a.startsWith(`--${k}=`)) || '').slice(k.length + 3);
const QUICK = process.argv.includes('--quick'), SHOTS = arg('shots'), ONLY = arg('only') ? arg('only').split(',') : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

/* ───────── 틀린 규칙(화면 없음) ─────────
   문제 글(화면에 보이는 그대로, 분수는 '분자/분모')을 읽어 그 학생이 쓸 답을 돌려줘요. 그 규칙이 쓰이지 않는 문제는 null(바르게 풀어요).
   고르기 문제는 보기 글과 같은 글을 돌려줘요. */
const N = s => +String(s).replace('−', '-'), sg = n => n < 0 ? '−' + (-n) : '+' + n, pm = n => n < 0 ? '−' + (-n) : String(n);
const two = (t, re) => { const m = re.exec(t); return m ? m.slice(1) : null; };
const SIGNED = /^\(([+−]\d+)\) ([+−×÷]) \(([+−]\d+)\)$/, FRAC2 = /^(\d+)\/(\d+) ([×÷]) (\d+)\/(\d+)$/, FDIV = /^(\d+)(?:\/(\d+))? ÷ (\d+)\/(\d+)$/;
import { drive as driveFdconv } from './vs-fdconv.mjs';   /* [T274] 분수와 소수 바꾸기 그림극을 하는 법 */
export { driveMake };
export const CELLS = {
  /* ── 그림극이 있는 아홉 칸 ── */
  add: { see: 1, rules: {
    cnt1: ['세다가 하나 어긋남 (8 + 5 = 12, 13 − 6 = 8)', t => { const m = two(t, /^(\d+) ([+−]) (\d+)$/); return m ? String(m[1] === '+' ? +m[0] + +m[2] - 1 : +m[0] - +m[2] + 1) : null; }],
    sfl: ['일의 자리에서 큰 수 − 작은 수 (13 − 6 = 13)', t => { const m = two(t, /^(\d+) − (\d+)$/); if (!m) return null; const a = +m[0], b = +m[1]; return a % 10 < b ? String(Math.floor(a / 10) * 10 + (b - a % 10)) : null; }],
    drop: ['10을 넘으면 일의 자리만 씀 (8 + 5 = 3)', t => { const m = two(t, /^(\d+) \+ (\d+)$/); return m && +m[0] + +m[1] >= 10 ? String((+m[0] + +m[1]) % 10) : null; }],
  } },
  add2: { see: 1, guess: '47 + 25', rules: {
    nocarry: ['받아올림을 빠뜨림 (47 + 25 = 62)', t => { const m = two(t, /^(\d+) \+ (\d+)$/); if (!m) return null; const a = +m[0], b = +m[1]; return a % 10 + b % 10 >= 10 ? String((Math.floor(a / 10) + Math.floor(b / 10)) * 10 + (a % 10 + b % 10) % 10) : null; }],
    carrywrite: ['자리마다 더해 이어 씀 (47 + 25 = 612)', t => { const m = two(t, /^(\d+) \+ (\d+)$/); if (!m) return null; const a = +m[0], b = +m[1]; return a % 10 + b % 10 >= 10 ? `${Math.floor(a / 10) + Math.floor(b / 10)}${a % 10 + b % 10}` : null; }],
    sfl: ['자리마다 큰 수 − 작은 수 (75 − 28 = 53)', t => { const m = two(t, /^(\d+) − (\d+)$/); if (!m) return null; const a = +m[0], b = +m[1]; return a % 10 < b % 10 ? String(Math.abs(Math.floor(a / 10) - Math.floor(b / 10)) * 10 + (b % 10 - a % 10)) : null; }],
    borrowkeep: ['빌려 오고 십의 자리는 그대로 (75 − 28 = 57)', t => { const m = two(t, /^(\d+) − (\d+)$/); if (!m) return null; const a = +m[0], b = +m[1]; return a % 10 < b % 10 ? String((Math.floor(a / 10) - Math.floor(b / 10)) * 10 + (10 + a % 10 - b % 10)) : null; }],
  } },
  divr: { see: 1, rules: {
    swap: ['몫과 나머지를 바꿔 씀', t => { const m = two(t, /^(\d+) ÷ (\d+) ?의 (몫|나머지)$/); return m ? String(m[2] === '몫' ? +m[0] % +m[1] : Math.floor(+m[0] / +m[1])) : null; }],
    under: ['한 묶음 덜 묶음 (25 ÷ 3 = 7 … 4)', t => { const m = two(t, /^(\d+) ÷ (\d+) ?의 (몫|나머지)$/); if (!m || +m[0] < 2 * +m[1]) return null; return String(m[2] === '몫' ? Math.floor(+m[0] / +m[1]) - 1 : +m[0] % +m[1] + +m[1]); }],
    boxmul: ['□ = 나누는 수 × 몫 (나머지를 안 더함)', t => { const m = two(t, /^□ ÷ (\d+) = (\d+) … (\d+)/); return m ? String(+m[0] * +m[1]) : null; }],
  } },
  mixed: { see: 1, rules: {
    concat: ['자연수와 분자를 이어 씀 (1과 2/3 = 12/3)', t => { const m = two(t, /^(\d+) (\d+)\/(\d+) .*가분수/); return m ? `${m[0]}${m[1]}/${m[2]}` : null; }],
    addw: ['자연수를 분자에 그냥 더함 (1과 2/3 = 3/3)', t => { const m = two(t, /^(\d+) (\d+)\/(\d+) .*가분수/); return m ? `${+m[0] + +m[1]}/${m[2]}` : null; }],
    once: ['분모만큼 한 번만 덜어 냄 (7/2 = 1과 5/2)', t => { const m = two(t, /^(\d+)\/(\d+) = □ △\/\d+ (□|△)에/); if (!m || +m[0] < 2 * +m[1]) return null; return String(m[2] === '□' ? 1 : +m[0] - +m[1]); }],
    bignum: ['분자가 큰 쪽이 크다고 봄 (3과 4/5 < 20/5)', t => { const m = two(t, /^(\d+) (\d+)\/(\d+) ○ (\d+)\/(\d+)/); return m ? (+m[1] > +m[3] ? '왼쪽이 커요' : +m[1] < +m[3] ? '오른쪽이 커요' : '같아요') : null; }],
  } },
  signed: { see: 1, rules: {
    abs: ['부호를 떼고 더함 ((+2) + (−5) = +7)', t => { const m = two(t, SIGNED); return m && m[1] === '+' ? sg(Math.abs(N(m[0])) + Math.abs(N(m[2]))) : null; }],
    negadd: ['숫자는 늘 더하고, 음수가 있으면 − ((+2) + (−5) = −7)', t => { const m = two(t, SIGNED); if (!m || m[1] !== '+') return null; const a = N(m[0]), b = N(m[2]), s = Math.abs(a) + Math.abs(b); return sg(a < 0 || b < 0 ? -s : s); }],
    first: ['차이는 맞게, 부호는 앞 수를 따라감 ((+2) + (−5) = +3)', t => { const m = two(t, SIGNED); if (!m || m[1] !== '+') return null; const a = N(m[0]), b = N(m[2]); return a * b < 0 ? sg(Math.sign(a) * Math.abs(Math.abs(a) - Math.abs(b))) : null; }],
  } },
  signsub: { see: 1, rules: {
    nat: ['부호를 떼고 큰 수 − 작은 수 ((+2) − (+8) = +6)', t => { const m = two(t, SIGNED); return m && m[1] === '−' ? sg(Math.abs(Math.abs(N(m[0])) - Math.abs(N(m[2])))) : null; }],
    asadd: ['뒤 수 부호를 안 바꾸고 더함 ((+8) − (−5) = +3)', t => { const m = two(t, SIGNED); return m && m[1] === '−' ? sg(N(m[0]) + N(m[2])) : null; }],
    first: ['숫자는 빼고, 부호는 앞 수를 따라감 ((−4) − (−7) = −3)', t => { const m = two(t, SIGNED); if (!m || m[1] !== '−') return null; const a = N(m[0]), b = N(m[2]); return sg(Math.sign(a) * Math.abs(Math.abs(a) - Math.abs(b))); }],
  } },
  frac: { see: 1, rules: {
    mulden: ['분모를 곱함 (½ × 22 = 44)', t => { const m = two(t, /^([½⅓]) × (\d+)$/); return m ? String(+m[1] * (m[0] === '½' ? 2 : 3)) : null; }],
    dropf: ['분수를 빼고 나머지만 곱함 (⅓ × 9 × 8 = 72)', t => { const m = /[½⅓] × (\d+) × (\d+)(?: × (\d+))?$/.exec(t); return m ? String(+m[1] * +m[2] * (m[3] ? +m[3] : 1)) : null; }],
    addacross: ['더하기처럼 위끼리 아래끼리 더함 (4/5 × 2/5 = 6/10)', t => { const m = two(t, FRAC2); return m && m[2] === '×' ? `${+m[0] + +m[3]}/${+m[1] + +m[4]}` : null; }],
    keepden: ['더하기처럼 통분하고 분자만 곱함 (4/5 × 2/5 = 8/5)', t => { const m = two(t, FRAC2); if (!m || m[2] !== '×') return null; const [a, b, , c, d] = m.map(Number); return b === d ? `${a * c}/${b}` : `${a * d * c * b}/${b * d}`; }],
    cross: ['엇갈려 곱함 (3/4 × 2/3 = 9/8)', t => { const m = two(t, FRAC2); return m && m[2] === '×' ? `${+m[0] * +m[4]}/${+m[1] * +m[3]}` : null; }],
  } },
  fracdiv: { see: 1, rules: {
    negrec: ['역수 = 부호를 바꾼 수', t => { const m = /^(\d+)(?:\/(\d+))? 의 역수/.exec(t); return m ? (m[2] ? `−${m[1]}/${m[2]}` : `−${m[1]}`) : null; }],
    samerec: ['역수를 몰라 그대로 고름', t => { const m = /^(\d+)(?:\/(\d+))? 의 역수/.exec(t); return m ? (m[2] ? `${m[1]}/${m[2]}` : m[1]) : null; }],
    mulnum: ['자연수를 분자에 곱함 (5/7 ÷ 3 = 15/7)', t => { const m = two(t, /^(\d+)\/(\d+) ÷ (\d+)$/); return m ? `${+m[0] * +m[2]}/${m[1]}` : null; }],
    noflip: ['뒤집지 않고 그대로 곱함 (1/3 ÷ 3/4 = 3/12, 3 ÷ 1/4 = 3/4)', t => { const m = two(t, FDIV); return m ? `${+m[0] * +m[2]}/${(m[1] || 1) * +m[3]}` : null; }],
    flipfirst: ['앞 수를 뒤집음 (1/3 ÷ 3/4 = 9/4, 3 ÷ 1/4 = 1/12)', t => { const m = two(t, FDIV); return m ? `${(m[1] || 1) * +m[2]}/${+m[0] * +m[3]}` : null; }],
    keepden: ['분모가 같으면 분자끼리 나누고 분모는 그대로 (4/5 ÷ 2/5 = 2/5)', t => { const m = two(t, FDIV); return m && m[1] === m[3] && +m[0] % +m[2] === 0 ? `${+m[0] / +m[2]}/${m[1]}` : null; }],
  } },
  fdconv: { see: 1, drive: driveFdconv, rules: {
    numdot: ['분자를 소수점 뒤에 씀 (3/4 = 0.3)', t => { const m = two(t, /^(\d+)\/(\d+) .*소수로/); return m && ![10, 100].includes(+m[1]) ? `0.${m[0]}` : null; }],
    concat: ['분자.분모로 씀 (3/4 = 3.4)', t => { const m = two(t, /^(\d+)\/(\d+) .*소수로/); return m && ![10, 100].includes(+m[1]) ? `${m[0]}.${m[1]}` : null; }],
    tenth: ['100분의 몇도 한 자리만 옮김 (21/100 = 2.1)', t => { const m = two(t, /^(\d+)\/100 .*소수로/); return m ? String(+m[0] / 10) : null; }],
    unred: ['약분하지 않고 고름 (0.8 = 8/10)', t => { const m = /^0\.(\d+).*기약분수/.exec(t); return m ? `${+m[1]}/${10 ** m[1].length}` : null; }],
    place: ['소수 자리를 하나 더 옮김 (0.8 = 8/100)', t => { const m = /^0\.(\d+).*기약분수/.exec(t); return m ? `${+m[1]}/${10 ** (m[1].length + 1)}` : null; }],
  } },
  /* ── 그림극이 없는 칸 가운데, 한 가지 틀린 규칙이 잘 알려진 네 칸(①만 봐요) ── */
  order: { rules: {
    ltr: ['앞에서부터 차례로 계산함 (3 + 8 × 3 = 33)', t => { if (!/^[\d +−×÷()]+$/.test(t) || !(/\(/.test(t) || (/[×÷]/.test(t) && /[+−]/.test(t)))) return null; const k = t.replace(/[()]/g, '').split(' '); let v = +k[0]; for (let i = 1; i < k.length; i += 2) { const b = +k[i + 1]; v = k[i] === '+' ? v + b : k[i] === '−' ? v - b : k[i] === '×' ? v * b : v / b; } return Number.isFinite(v) ? pm(Math.round(v * 1000) / 1000) : null; }],
  } },
  dec: { rules: {
    right: ['소수점을 무시하고 끝을 맞춰 더함 (2.7 + 0.57 = 0.84)', t => { const m = two(t, /^(\d+(?:\.\d+)?) ([+−]) (\d+(?:\.\d+)?)$/); if (!m) return null; const f = s => (s.split('.')[1] || '').length, A = f(m[0]), B = f(m[2]); if (A === B) return null; const a = +m[0].replace('.', ''), b = +m[2].replace('.', ''), s = m[1] === '+' ? a + b : Math.abs(a - b); return String(s / 10 ** Math.max(A, B)); }],
    nodot: ['곱하고 소수점을 안 찍음 (0.9 × 7 = 63)', t => { const m = two(t, /^(\d+\.\d+) × (\d+)$/); return m && ![10, 100].includes(+m[1]) ? String(+m[0].replace('.', '') * +m[1]) : null; }],
    zero: ['× 10을 0 붙이기로 함 (8.1 × 10 = 8.10)', t => { const m = two(t, /^(\d+\.\d+) × (10|100)$/); return m ? m[0] + m[1].slice(1) : null; }],
  } },
  signmul: { rules: {
    negneg: ['음수가 있으면 답도 음수 ((−4) × (−6) = −24)', t => { const m = two(t, SIGNED); if (!m || !/[×÷]/.test(m[1])) return null; const a = N(m[0]), b = N(m[2]), v = m[1] === '×' ? Math.abs(a * b) : Math.abs(a / b); return sg(a < 0 || b < 0 ? -v : v); }],
    first: ['부호는 앞 수를 따라감 ((+3) × (−5) = +15)', t => { const m = two(t, SIGNED); if (!m || !/[×÷]/.test(m[1])) return null; const a = N(m[0]), b = N(m[2]), v = m[1] === '×' ? Math.abs(a * b) : Math.abs(a / b); return sg(Math.sign(a) * v); }],
  } },
  pow: { rules: {
    times: ['밑 × 지수로 계산함 (3² = 6, 3³ = 9)', t => { const m = two(t, /^(\d+)([²³])$/); return m ? String(+m[0] * (m[1] === '²' ? 2 : 3)) : null; }],
  } },
};
const IDS = Object.keys(CELLS).filter(id => !ONLY || ONLY.includes(id));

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
async function fresh(hash) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 740 }, reducedMotion: 'reduce', deviceScaleFactor: SHOTS ? 2 : 1 }), page = await ctx.newPage();
  await page.route(u => !u.href.startsWith(base), r => r.abort());   /* 학교 서버 기록을 건드리지 않아요 */
  page.on('pageerror', e => errs.push(String(e.message || e).split('\n')[0]));
  await page.goto(base + hash, { waitUntil: 'load' }); await page.waitForTimeout(400);
  /* 문제 글을 화면에 보이는 대로 읽기(분수는 '분자/분모') */
  await page.evaluate(() => { window.__txt = h => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('.frs').forEach(f => f.replaceWith(` ${f.children[0].textContent}/${f.children[1].textContent} `)); d.querySelectorAll('br').forEach(b => b.replaceWith(' ')); return d.textContent.replace(/\s+/g, ' ').trim(); }; });
  return { ctx, page };
}
const val = t => { const [n, d] = norm(t).split('/').map(Number); return d === undefined ? n : n / d; };
const norm = s => String(s).replace(/−/g, '-').replace(/^\+/, '');
const binom = (n, k, p) => { let s = 0; for (let i = k; i <= n; i++) { let c = 1; for (let j = 0; j < i; j++) c = c * (n - j) / (j + 1); s += c * p ** i * (1 - p) ** (n - i); } return s; };

/* ───────── ① 문제를 모두 꺼내 틀린 규칙의 답 넣어 보기 ───────── */
async function tier1(page, id) {
  const meta = await page.evaluate(({ id, n }) => {
    const T = CALC.find(t => t.id === id), seen = new Map(); window.__Q = [];
    T.lv.forEach((_, i) => { for (let s = 1; s <= n; s++) { const q = T.gen(i + 1, mulberry(s * 7919 + i + 1)); q.type = q.type || 'num'; const t = window.__txt(q.q), k = (i + 1) + '|' + t + '|' + (q.choices || []).join(','); if (!seen.has(k)) { seen.set(k, 1); window.__Q.push(q); q.__L = i + 1; q.__t = t; } } });
    return { nm: T.nm, lv: T.lv, rule: T.lv.map((_, i) => HG_AUTO.rule(id, i + 1)), Q: window.__Q.map(q => ({ L: q.__L, t: q.__t, type: q.type, choices: q.choices || null })) };
  }, { id, n: QUICK ? 400 : 3000 });
  const rows = [];
  for (const [rid, [nm, f]] of Object.entries(CELLS[id].rules)) {
    const V = meta.Q.map(q => { const v = f(q.t); if (v == null) return null; if (q.type !== 'choice') return v; const c = q.choices.find(c => norm(c) === norm(v)); return c === undefined ? { none: v } : c; });
    const G = await page.evaluate(V => V.map((v, i) => { if (v == null || v.none) return null; const q = window.__Q[i], c = check(q, String(v)); return { ok: c === true || c === 'nosign', diag: window.__txt(diagnose(q, String(v)) || '') }; }), V);
    for (let L = 1; L <= meta.lv.length; L++) {
      const I = meta.Q.map((q, i) => i).filter(i => meta.Q[i].L === L), use = I.filter(i => V[i] != null), none = use.filter(i => V[i].none), g = use.filter(i => G[i]);
      const lucky = g.filter(i => G[i].ok), wrong = g.filter(i => !G[i].ok), named = wrong.filter(i => G[i].diag);
      if (!use.length) continue;
      /* 그 학생이 한 문제를 맞힐 확률: 규칙이 안 쓰이는 문제는 맞히고, 보기에 자기 답이 없으면 아무거나 골라요 */
      const p = (I.length - use.length + lucky.length + none.reduce((s, i) => s + 1 / meta.Q[i].choices.length, 0)) / I.length, R = meta.rule[L - 1];
      rows.push({ rid, nm, L, n: I.length, use: use.length, lucky: lucky.length, luckyEx: lucky.slice(0, 2).map(i => `${meta.Q[i].t} → ${V[i]}`), wrong: wrong.length, named: named.length, noChoice: none.length, p, star: binom(R.count, R.need, p), R,
        say: named[0] != null ? G[named[0]].diag : '', ex: wrong[0] != null ? `${meta.Q[wrong[0]].t} → ${V[wrong[0]]}` : '', exNo: wrong.find(i => !G[i].diag) != null ? (i => `${meta.Q[i].t} → ${V[i]}`)(wrong.find(i => !G[i].diag)) : '' });
    }
  }
  return { id, nm: meta.nm, lv: meta.lv, total: meta.Q.length, rows };
}

/* ───────── ② 그림극을 생각 없이 누르기 ─────────
   mode 'rand' 아무 데나 · 0 늘 왼쪽 보기 · 1 늘 오른쪽 보기. 물음마다 '그 보기를 눌렀더니 넘어갔는지'를 적어요 */
async function tapScene(page, id, mode, seed) {
  const rnd = (() => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();
  await page.evaluate(id => { window.__done = 0; HG_SEE.open(id, () => { window.__done = 1; }); }, id);
  let acts = 0, taps = 0; const asks = {}; let pads = 0;
  for (let step = 0; step < 900 && acts < 267; step++) {   /* 0.15초마다 한 번이면 40초에 267번 */
    await page.waitForTimeout(8);
    const s = await page.evaluate(() => { const e = document.querySelector('.see-fs'); if (!e) return { gone: 1, done: window.__done }; const say = e.querySelector('.see-say p').textContent.trim(); return { say, go: !!e.querySelector('.see-foot .go'), goT: (e.querySelector('.see-foot .go') || {}).textContent || '', ch: [...e.querySelectorAll('.see-foot .ch')].map(b => b.textContent.trim()), pad: !!e.querySelector('.mk-pad,input'), keys: e.querySelectorAll('svg [data-k]').length }; });
    if (s.gone) return { ok: !!s.done, acts, taps, asks, pads };
    if (s.pad) pads++;
    const r = rnd(), pressFoot = mode === 'rand' ? r < 0.5 : true;
    if (s.go && pressFoot) { acts++; await page.evaluate(() => document.querySelector('.see-foot .go').click()); }
    else if (s.ch.length && pressFoot) {
      const k = mode === 'rand' ? (rnd() < 0.5 ? 0 : 1) : mode; acts++;
      await page.evaluate(k => document.querySelectorAll('.see-foot .ch')[k].click(), k); await page.waitForTimeout(30);
      const after = await page.evaluate(() => { const e = document.querySelector('.see-fs'); return e ? [...e.querySelectorAll('.see-foot .ch:not(.on)')].length : 0; });
      const key = s.say + ' [' + s.ch.join(' / ') + ']', a = asks[key] = asks[key] || { opts: s.ch, pass: {} };
      /* 눌렀더니 보기가 사라지거나(다음으로) 고른 표시가 되면 받아들인 것 */
      if (after < 2) a.pass[k] = (a.pass[k] || 0) + 1; else a.block = (a.block || 0) + 1;
    } else if (s.pad && rnd() < 0.7) { acts++; await page.evaluate(r => { const B = document.querySelectorAll('.see-foot .mk-pad button'); if (B.length) B[Math.floor(r * B.length)].click(); }, rnd()); }
    else if (s.keys && rnd() < 0.7) { acts++; await page.evaluate(r => { const B = document.querySelectorAll('.see-fs svg [data-k]'); if (B.length) B[Math.floor(r * B.length)].dispatchEvent(new MouseEvent('click', { bubbles: true })); }, rnd()); }
    else { acts++; taps++; await page.evaluate(([x, y]) => { const v = document.querySelector('.see-fs svg'); if (!v) return; const b = v.getBoundingClientRect(), o = { bubbles: true, clientX: b.left + b.width * x, clientY: b.top + b.height * y }, t = document.elementFromPoint(o.clientX, o.clientY) || v; (v.contains(t) ? t : v).dispatchEvent(new MouseEvent('click', o)); }, [rnd(), rnd()]); }
  }
  await page.evaluate(() => HG_SEE.close());
  return { ok: false, acts, taps, asks, pads };
}

/* ───────── 답을 만드는 그림극(make)을 '화면의 카드를 셀 줄 아는 학생'이 하기 ─────────
   화면에 보이는 것만 읽어요: 득점 · 감점 카드 수, 식의 두 수, 지금 채울 칸. guess = 짐작 칸에 넣을 답(틀린 규칙의 답)이 있으면 그것부터 */
const MK = () => {
  const e = document.querySelector('.see-fs.mk'); if (!e) return null;
  const $$ = s => [...e.querySelectorAll(s)], txt = x => x ? x.textContent.replace(/\s+/g, ' ').trim() : '', now = e.querySelector('.mk-box.now');
  return { say: txt(e.querySelector('.see-say p')), go: txt(e.querySelector('.see-foot .go')), pad: !!e.querySelector('.mk-pad'), now: now ? now.dataset.m : '', skip: !!e.querySelector('.mk-skip'),
    taps: [...new Set($$('svg [data-k]').map(g => g.dataset.k))], cnt: (() => { const b = e.querySelector('svg [data-boxes]'); return now && b && b.dataset.boxes.split(' ').includes(now.dataset.m) ? $$('svg [data-n~="' + now.dataset.m + '"]').length : -1; })(), P: $$('svg [data-c="p"]').length, M: $$('svg [data-c="m"]').length, given: $$('.see-mean .given').map(txt), sub: /\)\s*−\s*\(/.test(txt(e.querySelector('.see-mean'))), title: txt(e.querySelector('.see-h b')),
    bead: { g: $$('svg [data-c="g"]').length, b: $$('svg [data-c="b"]').length, r: $$('svg [data-c="r"]').length }, mean: txt(e.querySelector('.see-mean')), C: Object.fromEntries('hopuw'.split('').map(k => [k, $$(`svg [data-c="${k}"]`).length])),   /* [T279] 분수 나누기 조각 수 · [T277] 구슬: 묶음 · 묶은 구슬 · 안 묶은 구슬 */
    eggs: e.querySelector('svg:not([hidden]) [data-c="in"], svg:not([hidden]) [data-c="out"]') ? [$$('svg [data-c="in"]').length, $$('svg [data-c="out"]').length] : null, op: /−/.test(txt(e.querySelector('.see-mean'))) ? '−' : '+' };   /* [T276] 달걀판: 판 안 · 밖의 달걀 수 */
};
/* [T279] 분수 나누기 그림극을 '화면의 조각을 셀 줄 아는 학생'이 읽는 법: 노란 조각(h) · 주황 조각(o) · 대 본 조각(p) · 1 전체를 자른 조각(u) · 천 원(w)의 수.
   자연수 ÷ 자연수는 할 줄 알고, 그림에 아직 셀 것이 없는 칸은 한 번 틀린 뒤(1을 넣음) 그림이 나오면 세요. 분수 나누기 장면이 아니면 null */
function FDIV_READ(s) {
  if (!(/분수 나누기/.test(s.title) || /[÷×]/.test(s.mean) && !(s.bead.b + s.bead.r) && !s.taps.includes('pile')) || !/÷|×/.test(s.mean) || s.taps.includes('pair') || s.taps.includes('plus') || s.given.some(t => /[()]/.test(t))) return null;
  const c = s.C, w = s.taps.find(k => /^w\d/.test(k)), nat = /^(\d+)\s*÷\s*(\d+)\s*=/.exec(s.mean), two = /(\d+) ÷ (\d+)[을를] 분수로/.exec(s.say);
  if (s.taps.includes('part')) return { tap: /넘어간/.test(s.say) ? 'mine' : 'part' };   /* 더 긴 막대: 먼저 위를 누르고, 아니라고 하면 아래 */
  if (w) return { tap: w };
  if (!s.pad) return null;
  const v = { g: null, k: c.w ? c.o / c.w : 0, a: c.h || (nat && +nat[1] % +nat[2] === 0 ? +nat[1] / +nat[2] : 0), b: c.h, s: c.o || c.p, z: c.o, y: c.o || c.p, sn: two ? +two[1] : c.o, sd: two ? +two[2] : c.u }[s.now];
  return { v: s.now === 'g' ? null : v || 1 };
}
async function driveMake(page, { guess = null, max = 400, shot = null } = {}) {
  if (await isFracmul(page) && await page.evaluate(() => !!document.querySelector('.see-fs.mk svg [data-c="cell"], .see-fs.mk svg [data-c="hot"], .see-fs.mk svg [data-c="sub"], .see-fs.mk svg [data-c="took"], .see-fs.mk svg [data-c="rest"]'))) return driveFracmul(page, { guess: null, shot });   /* [T278] 초콜릿 칸 · 분수 막대 그림극 */
  let acts = 0, wrong = 0, last = '', same = 0; const seen = [];
  const click = s => page.evaluate(s => { const x = document.querySelector(s); if (x) x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, s);
  for (let i = 0; i < max; i++) {
    await page.waitForTimeout(15);
    const s = await page.evaluate(MK); if (!s) return { ok: true, acts, wrong, seen };
    if (s.say !== last) { last = s.say; seen.push(s.say); same = 0; if (shot) await shot(seen.length); } else if (++same > 80) return { ok: false, acts, wrong, seen, stuck: s.say };
    if (/다시|달라요|없어요\. |번호를 붙였/.test(s.say) && same === 0) wrong++;
    const nums = s.given.map(t => +t.replace(/[()]/g, '').replace('−', '-').replace('+', '')), sum = s.sub ? nums[0] - nums[1] : nums.reduce((a, b) => a + b, 0), cards = s.P + s.M;
    /* [T276] 달걀판(10 만들기): n 빈 칸 · r 밖에 남은 것 · m · l · g 식의 두 수의 차 · s 보이는 달걀(그림이 없으면 식대로) */
    const egg = s.eggs || (s.title.includes('10 만들어') || /달걀/.test(s.say) ? [0, 0] : null), ev = !egg ? null : s.now === 'n' ? 10 - egg[0] : s.now === 'r' ? egg[1] : 'mlg'.includes(s.now) && s.now ? nums[0] - nums[1] : egg[0] + egg[1] || (s.op === '−' ? nums[0] - nums[1] : nums[0] + nums[1]);
    const val = s.cnt >= 0 ? s.cnt : ev != null ? ev : cards ? s.P - s.M : sum, g = /짐작/.test(s.say) && guess != null ? guess : null;
    /* [T273] 장면이 그림에 적어 둔 '지금 넣을 수 · 누를 곳'(svg data-want, 대분수와 가분수)이 있으면 그대로 해요 */
    const want = s.go ? '' : await page.evaluate(() => (document.querySelector('.see-fs.mk svg') || { dataset: {} }).dataset.want || '');
    if (s.go) { acts++; await click('.see-foot .go'); }
    else if (FDIV_READ(s)) { const r = FDIV_READ(s); if (r.tap) { acts++; await click(`.see-fs svg [data-k="${r.tap}"]`); } else { for (const ch of String(r.v != null ? r.v : (guess || 3))) { acts++; await click(`.see-foot .mk-pad [data-k="${ch}"]`); } acts++; await click('.see-foot .mk-pad .ok'); } }
    else if (want) { if (s.pad) { for (const ch of want) { acts++; await click(`.see-foot .mk-pad [data-k="${ch}"]`); } acts++; await click('.see-foot .mk-pad .ok'); } else if (s.taps.includes(want)) { acts++; await click(`.see-fs svg [data-k="${want}"]`); } }
    else if (s.taps.includes('pile')) { acts++; await click('.see-fs svg [data-k="pile"]'); }
    else if (s.pad && s.bead.b + s.bead.r) {   /* [T277] 나머지가 있는 나눗셈: 구슬을 셀 줄 아는 학생(묶음 수 · 남은 구슬 · 묶은 구슬 · 모두) */
      const B = s.bead, d = +(/(\d+)개씩/.exec(s.mean) || /[÷×] ?(\d+)/.exec(s.mean) || /^(\d+) ×/.exec(s.mean) || [0, 1])[1], all = B.b + B.r;
      const want = { q: Math.floor(all / d), r: B.g ? B.r : all % d, a: B.b, s: all, mx: d - 1 }[s.now];
      for (const ch of String(want)) { acts++; await click(`.see-foot .mk-pad [data-k="${ch}"]`); } acts++; await click('.see-foot .mk-pad .ok');
    }
    else if (s.taps.includes('pair')) { acts++; await click('.see-fs svg [data-k="pair"]'); }
    else if (s.taps.includes('take')) { acts++; await click('.see-fs svg [data-k="take"]'); }   /* [T272] 부호 뺄셈: 없앨 카드 누르기 */
    else if (s.taps.includes('loose') || s.taps.includes('box')) { acts++; await click(`.see-fs svg [data-k="${s.taps.includes('loose') ? 'loose' : 'box'}"]`); }   /* [T276] 달걀 누르기 */
    else if (s.taps.includes('plus')) { acts++; await click(`.see-fs svg [data-k="${(g != null ? g : val) >= 0 ? 'plus' : 'minus'}"]`); }
    else if (s.taps.length && !s.taps.includes('plus')) { acts++; await click('.see-fs svg [data-k="' + s.taps[s.taps.length - 1] + '"]'); }
    else if (s.pad) { for (const ch of String(Math.abs(g != null ? g : val))) { acts++; await click(`.see-foot .mk-pad [data-k="${ch}"]`); } acts++; await click('.see-foot .mk-pad .ok'); }
  }
  return { ok: false, acts, wrong, seen };
}

/* ───────── ③ 틀린 규칙을 안 바꾸는 학생이 연습 화면을 끝까지 ───────── */
const SNAP = () => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], txt = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '', io = $('.drill .dIn');
  if ($('.see-fs')) return { at: 'scene', title: txt($('.see-fs .see-h b')), go: txt($('.see-fs .see-foot .go')), flash: txt($('.drill .dflash')).slice(0, 200), diag: txt($('.drill .dflash .diag')), again: !!$('.drill .seeAgain') };
  if (!io) return { at: 'topic', prac: !!$('[data-open="prac"]'), calcGo: !!$('.calcGo') };
  const q = window.__cq, no = txt($('.drill .dNo')), sw = $('.swalk', io) || $('.drill .swalk'), s = window.__cs;
  return { at: 'drill', no, done: no === '끝!', result: no === '끝!' ? txt(io).slice(0, 220) : '', offer: !!$('.drill .offer'), next: !!$('.drill .dNext'),
    walk: !!(sw && $('.swin .answer, .swin .choices', sw) && s), step: sw && s ? { type: s.type || 'num', ans: s.ans, ansText: s.ansText, choices: s.choices || null, needSign: !!s.needSign } : null,
    keys: !!$('.dIn > .answer .keys') , choices: $$('.dIn > .answer .choices button, .dIn > .choices button').length, flash: txt($('.drill .dflash')).slice(0, 200), diag: txt($('.drill .dflash .diag')), again: !!$('.drill .seeAgain'),
    q: q ? { t: window.__txt(q.q), type: q.type || 'num', choices: q.choices || null, ans: q.ans, ansText: q.ansText, retry: !!q.retry, extra: !!q.extra, needSign: !!q.needSign } : null };
};
const ansStr = o => o.type === 'choice' ? o.ans : o.ansText ? o.ansText : o.type === 'sn' ? (o.ans < 0 ? '−' + (-o.ans) : (o.needSign ? '+' : '') + o.ans) : String(o.ans);
async function runStudent(id, rid, { maxSets = 2 } = {}) {
  const { ctx, page } = await fresh('#calc-' + id), f = rid === 'ok' ? () => null : CELLS[id].rules[rid][1], log = { id, rid, sets: [], stuck: '', pics: 0, picActs: 0 };
  const typeIn = async (scope, v) => page.evaluate(([scope, v]) => { const B = [...document.querySelectorAll(scope + ' .keys button')], hit = t => { const b = B.find(x => x.textContent.trim() === t || (t === '−' && x.textContent.trim() === '-')); if (b) b.click(); return !!b; }, del = B.find(x => x.getAttribute('aria-label') === '지우기'); for (let i = 0; i < 8 && del; i++) del.click(); let miss = ''; for (const ch of String(v).replace(/-/g, '−')) if (!hit(ch)) miss += ch; hit('확인'); return miss; }, [scope, v]);
  const pick = async (scope, v, list) => page.evaluate(([scope, i]) => { const b = document.querySelectorAll(scope + ' .choices button')[i]; if (b) b.click(); return !!b; }, [scope, list.findIndex(c => norm(c) === norm(v))]);
  const shot = async nm => { if (!SHOTS || shot[nm]) return; shot[nm] = 1; await page.waitForTimeout(120); await page.screenshot({ path: path.join(SHOTS, `${id}-${rid}-${nm}.png`) }); };
  const toDrill = async () => { await page.evaluate(() => { const e = document.querySelector('[data-open="prac"]'); if (e) e.click(); }); await page.waitForTimeout(120); await page.evaluate(() => { const e = document.querySelector('.calcGo'); if (e) e.click(); }); await page.waitForTimeout(120); };
  const make = await page.evaluate(id => !!(HG_SEE.SCENES[id] && HG_SEE.SCENES[id].make), id);
  if (make) { await page.evaluate(() => document.querySelector('.cr-go').click()); await page.waitForTimeout(200); } else await toDrill();   /* 그림극이 '생각하는 법' 자리인 칸은 익히기 시작 → 첫날 그림극부터 */
  let set = null, cur = null, curKey = '', sig = '', same = 0, seen1 = 0;
  for (let step = 0; step < 5000; step++) {
    await page.waitForTimeout(10);
    const s = await page.evaluate(SNAP), g = JSON.stringify([s.at, s.no, s.done, s.offer, s.next, s.walk, s.step && s.step.ans, s.keys, s.choices, s.flash, s.go]);
    if (g === sig) { if (++same > 300) { log.stuck = `멈춤: ${g.slice(0, 160)}`; break; } } else { sig = g; same = 0; }
    if (s.at === 'scene' && await page.evaluate(() => !!document.querySelector('.see-fs.mk'))) {   /* 답을 만드는 그림: 카드를 셀 줄 아는 학생으로 */
      const first = !set || !cur, n0 = log.pics, r = await (CELLS[id].drive || driveMake)(page, { rule: rid !== 'ok' ? f : null, guess: first && rid !== 'ok' ? N(f(CELLS[id].guess || (id === 'signsub' ? '(+2) − (−3)' : id === 'add' ? '13 − 6' : '(+2) + (−6)')) || (id === 'add' ? '7' : '0')) : null, shot: SHOTS && (first ? rid === 'ok' : !n0) ? async k => { await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, `${id}-${first ? '첫날' : rid + '-틀린뒤그림'}-${String(k).padStart(2, '0')}.png`) }); } : null });
      if (first) log.first = r; else { log.pics++; log.picActs += r.acts; cur.pic = r; }
      if (!r.ok) { log.stuck = `그림극에서 멈춤: ${r.stuck || ''}`; break; }
      continue;
    }
    if (s.at === 'scene') {   /* '그림으로 다시 보기'를 눌러 본 것: 아무 데나 눌러 닫아요 */
      const r = await (async () => { let a = 0; for (let i = 0; i < 500; i++) { const st = await page.evaluate(() => { const e = document.querySelector('.see-fs'); if (!e) return null; const go = e.querySelector('.see-foot .go'), ch = e.querySelector('.see-foot .ch'); if (go) go.click(); else if (ch) ch.click(); else { const v = e.querySelector('svg'), b = v.getBoundingClientRect(), o = { bubbles: true, clientX: b.left + b.width * Math.random(), clientY: b.top + b.height * Math.random() }; v.dispatchEvent(new MouseEvent('click', o)); } return 1; }); if (!st) break; a++; await page.waitForTimeout(8); } return a; })();
      log.pics++; log.picActs += r; continue;
    }
    if (s.at !== 'drill') { if (s.calcGo || s.prac) await toDrill(); continue; }
    if (!set) set = { probs: [], L: Math.min(await page.evaluate(id => calcState(id).stars + 1, id), await page.evaluate(id => CALC.find(t => t.id === id).lv.length, id)) };
    if (s.done) {
      await shot(`묶음끝-${log.sets.length + 1}`);
      const st = await page.evaluate(id => { const S = calcState(id); return { stars: S.stars, n: S.n }; }, id);
      set.result = s.result; set.stars = st.stars; { const m = /처음에 맞힌 문제 (\d+) \/ (\d)/.exec(s.result) || [0, '?', '?']; set.first = m[1]; set.n = m[2]; } log.sets.push(set); set = null; cur = null; curKey = '';
      const lvN = await page.evaluate(id => CALC.find(t => t.id === id).lv.length, id);
      if (st.stars >= lvN || log.sets.length >= (rid === 'ok' ? lvN + 1 : maxSets)) break;
      await page.evaluate(() => { location.hash = '#calc'; }); await page.waitForTimeout(80); await page.evaluate(id => { location.hash = '#calc-' + id; }, id); await page.waitForTimeout(150); await toDrill(); continue;
    }
    if (s.offer) { set.offer = (set.offer || 0) + 1; await page.evaluate(() => document.querySelector('.drill .oYes').click()); continue; }
    if (s.walk) {   /* 쪼개서 풀기의 작은 계산은 할 줄 안다고 놓았어요 */
      if (cur) cur.walk = (cur.walk || 0) + 1;
      if (s.step.type === 'choice') await pick('.drill .swin', s.step.ans, s.step.choices); else await typeIn('.drill .swin', ansStr(s.step));
      continue;
    }
    if (s.next) { await page.evaluate(() => document.querySelector('.drill .dNext').click()); continue; }
    if (!s.q || !(s.keys || s.choices)) continue;
    const key = s.no + '|' + s.q.t + '|' + log.sets.length + '|' + set.probs.length * (s.q.retry || s.q.extra ? 1 : 0);
    if (key !== curKey || !cur) {   /* 새 문제: 자기 규칙대로 답해요 */
      curKey = key; let v = f(s.q.t); const used = v != null; if (v == null) v = ansStr(s.q);
      if (s.q.type === 'choice' && !s.q.choices.some(c => norm(c) === norm(v))) v = s.q.choices.find(c => c !== s.q.ans);   /* 자기 답이 보기에 없으면 아무 오답 */
      cur = { no: s.no, t: s.q.t, v, used, counted: !s.q.retry && !s.q.extra, ok: false }; set.probs.push(cur);
      if (s.q.type === 'choice') await pick('.drill .dIn', v, s.q.choices); else { const miss = await typeIn('.drill .dIn', v); if (miss) cur.cant = miss; }
      await page.waitForTimeout(60);
      const a = await page.evaluate(SNAP);
      if (/부호를 붙여/.test(a.flash) && a.q && a.q.t === s.q.t) { await typeIn('.drill .dIn', '+' + v); await page.waitForTimeout(60); }
      const b = await page.evaluate(SNAP);
      cur.ok = s.q.type === 'choice' ? v === s.q.ans : Math.abs(val(v) - s.q.ans) < 1e-9;
      if (!cur.ok) { cur.diag = b.diag; cur.flash = b.flash; cur.again = b.again; if (used) await shot('틀렸을때'); if (b.again && !seen1++) { await page.evaluate(() => document.querySelector('.drill .seeAgain').click()); } }
    } else {   /* 쪼개서 푼 뒤 '처음 문제의 답': 바른 답을 넣어야만 지나가요 */
      cur.final = (cur.final || 0) + 1;
      if (s.q.type === 'choice') await pick('.drill .dIn', s.q.ans, s.q.choices); else await typeIn('.drill .dIn', ansStr(s.q));
      await page.waitForTimeout(60);
    }
  }
  log.db = await page.evaluate(id => ({ stars: calcState(id).stars, errs: Object.values(DB._calcErrs || {}).filter(e => e && e.tid === id).map(e => [e.m.replace(/<[^>]+>/g, '').slice(0, 40), e.n]), last3: (DB._calc[id] || {}).last3 }), id);
  await ctx.close(); return log;
}

/* ───────── 돌리고 적기 ───────── */
const out = { cells: [] };
{
  const { ctx, page } = await fresh('#calc');
  for (const id of IDS) {
    const c = await tier1(page, id); c.see = !!CELLS[id].see;
    if (c.see) { c.scene = []; for (const [mode, seed] of [['rand', 1], ['rand', 2], ['rand', 3], [0, 4], [1, 5]]) c.scene.push({ mode, ...(await tapScene(page, id, mode, seed)) }); }
    out.cells.push(c);
  }
  await ctx.close();
}
for (const c of out.cells) if (c.see) {
  c.runs = [await runStudent(c.id, 'ok')];
  /* 칸마다 별 1에서 가장 많이 쓰이는 틀린 규칙 둘 */
  const top = [...new Set(c.rows.filter(r => r.wrong).sort((a, b) => a.L - b.L || b.wrong / b.n - a.wrong / a.n).map(r => r.rid))].slice(0, QUICK ? 1 : 2);
  for (const rid of top) c.runs.push(await runStudent(c.id, rid));
}
await browser.close(); server.close();

const pct = (a, b) => b ? Math.round(a * 100 / b) + '%' : '-';
let md = `# 가상 학생으로 본 다른 기초 연산 칸\n\n- 만든 날: ${new Date().toISOString().slice(0, 10)} · 도구: \`node tests/tools/vstudent-calc.mjs\`\n- 가상 학생은 칸마다 틀린 규칙 하나만 갖고 있고, 그 규칙이 쓰이지 않는 문제는 바르게 풀어요.\n`;
md += `\n## 1. 틀린 규칙으로 풀면 어떻게 되나\n\n'별 받을 확률'은 그 규칙을 끝까지 안 바꾸는 학생이 한 묶음에서 별을 받을 확률이에요(문제를 고르게 뽑는다고 본 어림).\n`;
for (const c of out.cells) {
  md += `\n### ${c.nm} (\`${c.id}\`${c.see ? '' : ' · 그림극 없음'}) — 문제 ${c.total}개\n\n| 틀린 규칙 | 별 | 그 규칙이 쓰이는 문제 | 그래도 맞음 | 틀렸을 때 실수 이름을 알려 줌 | 별 받을 확률 | 예 |\n| :-- | --: | --: | --: | --: | --: | :-- |\n`;
  for (const r of c.rows) md += `| ${r.nm} | ${r.L} | ${r.use}/${r.n} | ${r.lucky}${r.lucky ? ` (${r.luckyEx[0]})` : ''} | ${pct(r.named, r.wrong)}${r.noChoice ? ` · 보기에 없음 ${r.noChoice}` : ''} | ${Math.round(r.star * 100)}% (${r.R.count}문제 중 ${r.R.need}) | ${r.exNo ? `말 없음: ${r.exNo}` : r.say ? `${r.ex} → "${r.say.slice(0, 40)}"` : r.ex} |\n`;
}
md += `\n## 2. 그림극을 생각 없이 누르면\n\n| 칸 | 아무 데나 눌러 끝까지 감 | 누른 횟수 | 숫자를 넣는 곳 | 고르는 물음 | 틀리게 골라도 넘어가는 물음 |\n| :-- | :-- | --: | --: | --: | --: |\n`;
for (const c of out.cells.filter(c => c.see)) {
  const R = c.scene.filter(s => s.mode === 'rand'), A = {}; c.scene.forEach(s => Object.entries(s.asks).forEach(([k, a]) => { const x = A[k] = A[k] || { pass: {}, block: 0 }; Object.assign(x.pass, a.pass); x.block += a.block || 0; }));
  const both = Object.values(A).filter(a => a.pass[0] && a.pass[1]).length;
  md += `| ${c.nm} | ${R.filter(s => s.ok).length}/${R.length}번 | ${R.map(s => s.acts).join(' · ')} | ${Math.max(...c.scene.map(s => s.pads)) ? '있음' : '0'} | ${Object.keys(A).length} | ${both} |\n`;
}
md += `\n## 3. 틀린 규칙을 안 바꾸는 학생이 연습 화면을 끝까지\n\n| 칸 | 가상 학생 | 묶음마다 처음에 맞힌 수 | 받은 별 | 틀렸을 때 실수 이름 말 | '쪼개서 같이 풀까요?' 받음 | 그림으로 다시 보기 | 멈춤 |\n| :-- | :-- | :-- | --: | :-- | --: | :-- | :-- |\n`;
for (const c of out.cells.filter(c => c.see)) for (const l of c.runs) {
  const W = l.sets.flatMap(s => s.probs).filter(p => !p.ok && p.used);
  md += `| ${c.nm} | ${l.rid === 'ok' ? '바르게 푸는 학생' : CELLS[c.id].rules[l.rid][0]} | ${l.sets.map(s => `별 ${s.L || '?'}: ${s.first}/${s.n}`).join(' → ') || '-'} | ${l.db.stars} | ${W.length ? `${W.filter(p => p.diag).length}/${W.length}` : '-'} | ${l.sets.reduce((a, s) => a + (s.offer || 0), 0)}번 | ${l.first ? `첫날 그림극 ${l.first.ok ? '끝까지' : '멈춤'}(${l.first.acts}번 누름) · ` : ''}${W.length ? (W.some(p => p.pic) ? `틀릴 때마다 그 문제로 그림 ${l.pics}번(한 번에 ${Math.round(l.picActs / l.pics)}번 누름)` : W.some(p => p.again) ? `단추 있음${l.pics ? ` · 눌러 보니 아무 데나 ${l.picActs}번 눌러 닫힘` : ''}` : '없음') : '-'} | ${l.stuck || ''} |\n`;
}
md += `\n### 끝 화면에 나온 말(틀린 규칙 학생, 첫 묶음과 둘째 묶음)\n\n`;
for (const c of out.cells.filter(c => c.see)) for (const l of c.runs.filter(l => l.rid !== 'ok')) md += `- **${c.nm} · ${CELLS[c.id].rules[l.rid][0]}**\n` + l.sets.slice(0, 2).map((s, i) => `  - ${i + 1}번째: "${s.result.slice(0, 150)}"`).join('\n') + '\n';
md += `\n### 틀렸을 때 문제 화면에 나온 말(학생마다 처음 두 번)\n\n`;
for (const c of out.cells.filter(c => c.see)) for (const l of c.runs.filter(l => l.rid !== 'ok')) { const W = l.sets.flatMap(s => s.probs).filter(p => !p.ok && p.used).slice(0, 2); if (W.length) md += `- **${c.nm} · ${CELLS[c.id].rules[l.rid][0]}**\n` + W.map(p => `  - ${p.t} 에 ${p.v} → "${(p.flash || '').slice(0, 110)}"`).join('\n') + '\n'; }
if (errs.length) md += `\n## 화면 오류\n\n${[...new Set(errs)].map(e => '- ' + e).join('\n')}\n`;
console.log(md);
if (process.argv.includes('--json')) fs.writeFileSync(path.join(process.cwd(), 'vstudent-calc.json'), JSON.stringify(out, null, 1));
