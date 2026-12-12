/* [T174] 자동 검사 목록(docs/CHECKS.md)이 늘 최신인지: 검사를 더하거나 고치면 node tests/tools/checks-doc.mjs 로 다시 만들어요 */
import fs from 'node:fs';
import path from 'node:path';
import { build, metaKeys } from '../tools/checks-doc.mjs';

export default function ({ root, warn }) {
  const E = [], f = path.join(root, 'docs/CHECKS.md');
  const want = build(root);
  if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== want) E.push('docs/CHECKS.md가 검사 목록과 달라요 → node tests/tools/checks-doc.mjs');
  const keys = new Set(metaKeys());
  for (const n of fs.readdirSync(path.join(root, 'tests/checks')).filter(n => n.endsWith('.mjs'))) {
    const k = (n.match(/^(T\d+)-/) || [])[1] || n.replace(/\.mjs$/, '');
    if (!keys.has(k)) warn(`${n}: tests/tools/checks-doc.mjs META에 종류 · 근거 절 · 판단을 한 줄 적어요`);
    if (!/^\s*(\/\/|\/\*)/.test(fs.readFileSync(path.join(root, 'tests/checks', n), 'utf8'))) E.push(`${n}: 맨 위에 '무엇을 지키는지' 한 줄 주석이 있어야 목록에 나와요`);
  }
  return E;
}
