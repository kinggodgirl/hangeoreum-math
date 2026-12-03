// [T75] 작업 보드 보기: tasks/ 쪽지 중 '완료'가 아닌 것과 그 허용 파일을 보여 줘요.
// 쓰는 법: node tests/board.mjs            (진행 중·대기만)
//          node tests/board.mjs 파일경로   (그 파일을 허용 파일로 잡은 진행 중 작업이 있는지)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'tasks');
const want = process.argv[2];
const rows = [];
let last = 0;
for (const f of fs.readdirSync(dir).filter(f => /^T\d+\.md$/.test(f))) {
  const md = fs.readFileSync(path.join(dir, f), 'utf8');
  const id = f.slice(0, -3); last = Math.max(last, +id.slice(1));
  const title = (/^#\s*(.+)$/m.exec(md) || [, id])[1];
  const st = (/^-\s*상태:\s*(.+)$/m.exec(md) || [, '?'])[1].trim();
  const who = (/^-\s*담당:\s*(.+)$/m.exec(md) || [, '?'])[1].trim();
  const sec = /##\s*허용 파일[^\n]*\n([\s\S]*?)(?:\n##\s|$)/.exec(md);
  const files = sec ? [...sec[1].matchAll(/`([^`]+)`/g)].map(m => m[1]) : [];
  if (!/완료/.test(st)) rows.push({ id, title, st, who, files });
}
const legacy = fs.readFileSync(path.join(root, 'COLLAB.md'), 'utf8').match(/\bT(\d+)\b/g) || [];
legacy.forEach(t => { last = Math.max(last, +t.slice(1)); });
const hit = f => g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\/?/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\u0000/g, '.*') + '$').test(f);
const list = want ? rows.filter(r => r.files.some(hit(want))) : rows;
if (!list.length) console.log(want ? `✓ ${want}를 쓰는 진행 중 작업 없음` : '✓ 진행 중인 작업 없음');
list.forEach(r => console.log(`${r.id} [${r.st}] ${r.who} — ${r.title}\n   허용 파일: ${r.files.join(', ')}`));
console.log(`다음 작업 번호: T${last + 1} (쓰기 직전에 git fetch 후 다시 확인)`);
