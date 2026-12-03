// [T75] 모든 화면 열어 보기: 실제 브라우저(Chromium)로 화면마다 열어서 멈추는 오류(빈 화면)가 없는지 봐요.
// 쓰는 법: node tests/smoke.mjs        (playwright 필요. 없으면 건너뛰어요)
// 화면 목록: 아래 SCREENS + js/00-manifest.js의 차시마다 개념·유형·마무리 탭
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium;
try { ({ chromium } = createRequire(path.join(root, 'package.json'))('playwright')); }
catch { try { ({ chromium } = await import('playwright')); } catch { console.log('⏭ playwright가 없어 화면 열어 보기를 건너뛰어요'); process.exit(0); } }

const SCREENS = ['home', 'me', 'dailyrev', 'review', 'drill', 'login', 'teacher', 'shop', 'howto', 'print', 'calc', 'baseball', 'sea', 'boss',
  'unit-graph', 'unit-circle', 'unit-solid'];
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/00-manifest.js'), 'utf8'), ctx);
const hashes = [...SCREENS, ...Object.keys(ctx.window.HG_MANIFEST.lessons).flatMap(id => [`${id}-concept`, `${id}-steps`, `${id}-practice`])];

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.glb': 'model/gltf-binary' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(root, u === '/' ? 'index.html' : u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
// 바깥 서버(Supabase·글꼴·CDN)는 막아서 학교 서버 기록을 건드리지 않아요
await page.route(u => !u.href.startsWith(base), r => r.abort());
const bad = [];
let cur = '';
page.on('pageerror', e => bad.push(`#${cur}: ${String(e.message || e).split('\n')[0]}`));
await page.goto(base + '#home', { waitUntil: 'load' });
await page.waitForTimeout(500);
for (const h of hashes) {
  cur = h;
  await page.evaluate(x => { location.hash = x; }, '#' + h);
  await page.waitForTimeout(250);
  const n = await page.evaluate(() => (document.getElementById('app') || {}).innerHTML?.length || 0);
  if (n < 80) bad.push(`#${h}: 화면이 거의 비었어요(${n}글자)`);
}
await browser.close(); server.close();
if (bad.length) { console.error(`✗ 화면 열어 보기: ${bad.length}건\n  - ` + [...new Set(bad)].join('\n  - ')); process.exit(1); }
console.log(`✓ 화면 열어 보기 통과 (${hashes.length}개 화면, 휴대폰 폭 390px)`);
