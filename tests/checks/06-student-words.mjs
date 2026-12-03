// [T77] 학생에게 보이는 글(차시 폴더의 content.js)에 설계 용어가 나오지 않게 해요(안내서 4-4).
import fs from 'node:fs';
import path from 'node:path';

const BAN = [
  [/비사례|사례\s*·\s*비사례/, "'맞을까? 아닐까?'"], [/역산/, "'거꾸로 구하기'"], [/오개념/, "'헷갈리기 쉬운 점'"],
  [/쌍둥이/, "'비슷한 문제'"], [/\bStep\s*\d/, "'1단계'"], [/스키마/, '(학생 화면에 쓰지 않아요)'],
];
export default function ({ root }) {
  const E = [];
  const dir = path.join(root, 'lessons');
  if (!fs.existsSync(dir)) return E;
  for (const d of fs.readdirSync(dir)) {
    const f = path.join(dir, d, 'content.js');
    if (!fs.existsSync(f)) continue;
    const code = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    code.split('\n').forEach((ln, i) => BAN.forEach(([re, alt]) => {
      if (re.test(ln)) E.push(`lessons/${d}/content.js ${i + 1}줄: 설계 용어 '${ln.match(re)[0]}' → ${alt}`);
    }));
  }
  return E;
}
