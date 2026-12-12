// [T75] 범위 검사: 이 브랜치가 고친 파일이 작업 쪽지(tasks/Txx.md)의 '허용 파일' 안에 있는지 봐요.
// 쓰는 법: node tests/scope.mjs [기준 브랜치, 기본 origin/main]
// 작업 번호는 커밋 제목의 [Txx] 와 브랜치 이름(t75-…)에서 찾아요. 여러 개면 쪽지들의 허용 파일을 합쳐요.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const git = (...a) => execFileSync('git', ['-c', 'core.quotePath=false', ...a], { cwd: root, encoding: 'utf8' }).trim();
const base = process.argv[2] || 'origin/main';
let changed, subjects, branch;
try {
  changed = git('diff', '--name-only', `${base}...HEAD`).split('\n').filter(Boolean);
  subjects = git('log', '--format=%s', `${base}..HEAD`);
  branch = process.env.GITHUB_HEAD_REF || git('rev-parse', '--abbrev-ref', 'HEAD');
} catch (e) {
  console.log(`⏭ ${base}와 비교할 수 없어 범위 검사를 건너뛰어요`);
  process.exit(0);
}
if (!changed.length) { console.log('✓ 범위 검사: 바뀐 파일 없음'); process.exit(0); }

const ids = new Set([...subjects.matchAll(/\[(T\d+)\]/g)].map(m => m[1]));
const bm = /(?:^|[\/-])t(\d+)(?:-|$)/i.exec(branch || ''); if (bm) ids.add('T' + bm[1]);
if (!ids.size) {
  console.error('✗ 범위 검사: 작업 번호를 못 찾았어요. 커밋 제목 맨 앞에 [Txx]를 붙이고 tasks/Txx.md 쪽지를 만들어요(tasks/README.md).');
  process.exit(1);
}
const globRe = g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\/?/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\u0000/g, '.*') + '$');
const allow = [globRe('docs/CHECKS.md'), globRe('tests/tools/checks-doc.mjs')]; // T174: 검사 목록은 어느 작업이든 다시 만들어요
const missing = [];
for (const id of ids) {
  const p = path.join(root, 'tasks', `${id}.md`);
  allow.push(globRe(`tasks/${id}.md`));
  if (!fs.existsSync(p)) { missing.push(id); continue; }
  const md = fs.readFileSync(p, 'utf8');
  const sec = /##\s*허용 파일[^\n]*\n([\s\S]*?)(?:\n##\s|$)/.exec(md);
  if (!sec) { missing.push(`${id}(허용 파일 칸 없음)`); continue; }
  for (const m of sec[1].matchAll(/^\s*[-*]\s*`([^`]+)`/gm)) allow.push(globRe(m[1].trim()));
}
if (missing.length) {
  console.error(`✗ 범위 검사: 작업 쪽지가 없어요: ${missing.map(x => `tasks/${x}.md`).join(', ')} — tasks/_양식.md를 복사해 만들어요.`);
  process.exit(1);
}
const outside = changed.filter(f => !allow.some(r => r.test(f)));
if (outside.length) {
  console.error(`✗ 범위 검사: 쪽지(${[...ids].join(', ')})의 허용 파일 밖을 고쳤어요:\n  - ${outside.join('\n  - ')}\n  꼭 필요하면 쪽지 '## 허용 파일'에 한 줄 더하고, 다른 작업이 그 파일을 쓰는 중인지 먼저 봐요(node tests/board.mjs).`);
  process.exit(1);
}
console.log(`✓ 범위 검사 통과 (${[...ids].join(', ')} · 바뀐 파일 ${changed.length}개)`);
