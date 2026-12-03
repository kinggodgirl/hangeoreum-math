// [T75] 파일 목록(js/00-manifest.js)이 실제 파일·화면·차시 등록과 맞는지 봐요.
import fs from 'node:fs';
import path from 'node:path';

export default function ({ root, MANIFEST, T, read }) {
  const E = [];
  const has = rel => fs.existsSync(path.join(root, rel));
  const { scripts, lessons, gens, domOnly } = MANIFEST;

  scripts.forEach(f => { if (!has(f)) E.push(`목록에 있는데 파일이 없어요: ${f}`); });
  if (new Set(scripts).size !== scripts.length) E.push('목록에 같은 파일이 두 번 있어요');
  domOnly.forEach(f => { if (!scripts.includes(f)) E.push(`domOnly 파일이 scripts에 없어요: ${f}`); });

  // js/ 아래 모든 .js는 목록에 있어야 해요(빠뜨리면 화면에서 안 불려요)
  const lessonJs = fs.existsSync(path.join(root, 'lessons')) ? fs.readdirSync(path.join(root, 'lessons')).flatMap(d =>
    fs.statSync(path.join(root, 'lessons', d)).isDirectory() ? fs.readdirSync(path.join(root, 'lessons', d)).filter(f => f.endsWith('.js')).map(f => `lessons/${d}/${f}`) : []) : [];
  for (const rel of [...fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).map(f => `js/${f}`), ...lessonJs]) {
    if (rel !== 'js/00-manifest.js' && !scripts.includes(rel)) E.push(`js/00-manifest.js scripts에 없는 파일: ${rel}`);
  }

  // index.html은 목록만 불러요(스크립트를 직접 적지 않아요)
  const html = read('index.html');
  if (!html.includes('src="js/00-manifest.js"') || !/HG_MANIFEST\.scripts\.forEach/.test(html)) E.push('index.html이 목록(js/00-manifest.js)으로 불러오지 않아요');
  const direct = [...html.matchAll(/<script[^>]*src="(js\/[^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/00-manifest.js');
  if (direct.length) E.push(`index.html에 직접 적은 스크립트가 있어요(목록으로 옮겨요): ${direct.join(', ')}`);

  // 차시 지도 ↔ HG_TRACKS 등록
  const specs = (T.HG_TRACKS && T.HG_TRACKS.specs) || {};
  for (const [id, v] of Object.entries(lessons)) {
    if (!specs[id]) E.push(`목록의 차시 ${id}가 HG_TRACKS에 등록되지 않았어요`);
    if (!scripts.includes(v.track)) E.push(`${id}의 걸음 파일이 scripts에 없어요: ${v.track}`);
    if (!scripts.includes(v.gen)) E.push(`${id}의 생성기 파일이 scripts에 없어요: ${v.gen}`);
    if (v.parts && !(scripts.indexOf(v.parts) >= 0 && scripts.indexOf(v.parts) < scripts.indexOf(v.track))) E.push(`${id}: parts(${v.parts})는 scripts에서 track보다 앞에 있어야 해요`);
    if (v.shared && !(scripts.indexOf(v.shared) >= 0 && scripts.indexOf(v.shared) <= scripts.indexOf(v.parts || v.track))) E.push(`${id}: shared(${v.shared})는 scripts에서 parts·track보다 앞에 있어야 해요`);
    if (has(v.track) && !read(v.track).includes(`register('${id}'`)) E.push(`${v.track}에 register('${id}')가 없어요`);
  }
  Object.keys(specs).forEach(id => { if (!lessons[id]) E.push(`등록된 차시 ${id}가 js/00-manifest.js lessons에 없어요`); });
  Object.entries(gens).forEach(([id, f]) => { if (!scripts.includes(f)) E.push(`gens ${id}의 파일이 scripts에 없어요: ${f}`); });
  return E;
}
