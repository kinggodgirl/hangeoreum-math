// [T75] 파일 크기·공용 이름 수 지키기. 큰 파일이 더 커지거나 공용 이름이 늘면 알려 줘요.
// 기준값: tests/baseline/size-globals.json (줄이면 `node tests/tools/baseline.mjs`로 기준을 낮춰 저장해요)
import fs from 'node:fs';
import path from 'node:path';

export const NEW_FILE_MAX_KB = 80;   // 새 파일은 이보다 작게(차시·기능별로 나눠요)
export const NEW_FILE_MAX_GLOBALS = 8; // 새 파일은 (() => { … })() 로 감싸고 window.이름 몇 개만
const TOP = /^(?:async\s+)?(?:function\*?|const|let|var|class)\s+([A-Za-z_$][\w$]*)/gm;

export function measure(root, files) {
  const out = {};
  for (const rel of files) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    // (() => { … })() 로 감싼 파일은 window.이름 = … 으로 내놓는 것만 공용 이름으로 세요
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').trim();
    const wrapped = /^\(\s*(?:\(\s*\)\s*=>|function\s*\()/.test(code) && /\}\s*\)\s*\(\s*\)\s*;?$/.test(code);
    const globals = wrapped ? new Set([...code.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=(?!=)/g)].map(m => m[1])).size : [...src.matchAll(TOP)].length;
    out[rel] = { kb: Math.round(Buffer.byteLength(src) / 1024), globals, wrapped };
  }
  return out;
}

export default function ({ root, MANIFEST, warn }) {
  const E = [];
  const basePath = path.join(root, 'tests/baseline/size-globals.json');
  const base = fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')) : {};
  const now = measure(root, MANIFEST.scripts);
  for (const [f, m] of Object.entries(now)) {
    const b = base[f];
    if (!b) {
      if (m.kb > NEW_FILE_MAX_KB) E.push(`새 파일 ${f}가 ${m.kb}KB예요(${NEW_FILE_MAX_KB}KB 이하로 나눠요)`);
      if (m.globals > NEW_FILE_MAX_GLOBALS) E.push(`새 파일 ${f}가 맨 바깥에 이름을 ${m.globals}개 만들어요. (() => { … })() 로 감싸고 꼭 필요한 것만 window.이름으로 내놓아요`);
      continue;
    }
    if (m.kb > Math.max(b.kb * 1.15, b.kb + 15)) warn(`${f}: ${b.kb}KB → ${m.kb}KB. 새 내용은 새 파일로 나눌 수 있는지 봐요`);
    if (m.globals > b.globals) warn(`${f}: 맨 바깥 이름 ${b.globals} → ${m.globals}개. 함수 안에 넣거나 기존 묶음 객체에 넣어요`);
  }
  return E;
}
