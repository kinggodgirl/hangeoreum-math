// [T75] 기준값 다시 저장: 파일 크기·공용 이름 수(tests/baseline/size-globals.json)
// 파일을 나눠 줄인 뒤에만 실행해요(늘어난 걸 덮으려고 쓰지 않아요).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { measure } from '../checks/03-size-globals.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/00-manifest.js'), 'utf8'), ctx);
const out = measure(root, ctx.window.HG_MANIFEST.scripts);
fs.writeFileSync(path.join(root, 'tests/baseline/size-globals.json'), JSON.stringify(out, null, 1) + '\n');
console.log('✓ tests/baseline/size-globals.json 저장', Object.keys(out).length, '파일');
