// [T75] TypeScript 검사기로 JS 실수 찾기(빌드·변환 없음, 검사만).
// 지금 코드에는 예전부터 있던 지적이 많아서, 파일마다 지적 수가 기준값(tests/baseline/types.json)보다
// 늘면 실패해요(새로 만든 실수만 잡기). 줄였으면 `node tests/types.mjs --update`로 기준을 낮춰요.
// 필요: typescript (CI는 자동 설치. 로컬: npm i --no-save typescript@5.6.3). 없으면 건너뛰어요.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, 'package.json'));
let tsc;
try { tsc = require.resolve('typescript/bin/tsc'); } catch {
  console.log('⏭ typescript가 없어 형식 검사를 건너뛰어요(npm i --no-save typescript@5.6.3 하면 돼요)');
  process.exit(0);
}
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/00-manifest.js'), 'utf8'), ctx);
const files = ['config.js', 'js/00-manifest.js', ...ctx.window.HG_MANIFEST.scripts, 'types/hg.d.ts'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hg-ts-'));
const cfg = path.join(tmp, 'tsconfig.json');
fs.writeFileSync(cfg, JSON.stringify({
  compilerOptions: { allowJs: true, checkJs: true, noEmit: true, target: 'es2022', lib: ['es2022', 'dom'], strict: false, noImplicitAny: false, skipLibCheck: true, types: [] },
  files: files.map(f => path.join(root, f)),
}));
let out = '';
try { out = execFileSync(process.execPath, [tsc, '-p', cfg, '--pretty', 'false'], { encoding: 'utf8', maxBuffer: 64 << 20 }); }
catch (e) { out = String(e.stdout || '') + String(e.stderr || ''); }
const now = {}; const lines = {};
for (const ln of out.split('\n')) {
  const m = /^(.+?)\((\d+),\d+\): error (TS\d+): (.*)$/.exec(ln.trim());
  if (!m) continue;
  const rel = path.relative(root, m[1]).replace(/\\/g, '/');
  now[rel] = (now[rel] || 0) + 1;
  (lines[rel] = lines[rel] || []).push(`${rel}:${m[2]} ${m[3]} ${m[4]}`);
}
const basePath = path.join(root, 'tests/baseline/types.json');
if (process.argv.includes('--update')) {
  fs.writeFileSync(basePath, JSON.stringify(now, null, 1) + '\n');
  console.log('✓ tests/baseline/types.json 저장');
  process.exit(0);
}
const base = fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')) : {};
const worse = Object.keys(now).filter(f => now[f] > (base[f] || 0));
const better = Object.keys(base).filter(f => (now[f] || 0) < base[f]);
if (better.length) console.log(`👍 지적이 줄었어요: ${better.map(f => `${f} ${base[f]}→${now[f] || 0}`).join(', ')} (node tests/types.mjs --update 로 기준 낮추기)`);
if (worse.length) {
  console.error('✗ 형식 검사: 새 지적이 생겼어요(아래 중 새로 생긴 줄을 고쳐요)');
  worse.forEach(f => { console.error(`  ${f}: ${base[f] || 0} → ${now[f]}`); lines[f].slice(-15).forEach(l => console.error('    ' + l)); });
  process.exit(1);
}
console.log(`✓ 형식 검사 통과 (지적 합계 ${Object.values(now).reduce((a, b) => a + b, 0)}개, 늘어난 파일 없음)`);
