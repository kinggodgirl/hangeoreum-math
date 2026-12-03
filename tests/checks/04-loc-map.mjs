// [T75] 📍 위치 복사가 목록(js/00-manifest.js)에서 차시 파일을 찾는지 봐요.
export default function ({ vm, sandbox, MANIFEST }) {
  const E = [];
  if (!sandbox.HG_MANIFEST) E.push('화면에 HG_MANIFEST가 없어요(js/00-manifest.js를 먼저 불러야 해요)');
  const src = sandbox.HG_LOC && typeof sandbox.HG_LOC.format === 'function';
  if (!src) E.push('HG_LOC.format이 없어요');
  return E;
}
