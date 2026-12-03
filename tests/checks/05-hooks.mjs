// [T76] 홈·내 기록은 끼울 자리(HG_HOOKS)로만 덧붙여요. viewHome/viewMe를 덮어쓰면 순서가 꼬여요.
export default function ({ MANIFEST, read, T, sandbox }) {
  const E = [];
  for (const f of MANIFEST.scripts) {
    if (f === 'js/01h-hooks.js') continue;
    const s = read(f);
    if (/\b(viewHome|viewMe)\s*=\s*function/.test(s)) E.push(`${f}: viewHome/viewMe를 덮어써요 → HG_HOOKS.on('home'|'me', fn, 순서)로 바꿔요(js/01h-hooks.js)`);
  }
  const H = sandbox.HG_HOOKS;
  if (!H) return E.concat('HG_HOOKS가 없어요');
  const want = { home: [10, 20, 30, 40], me: [20, 30] };
  for (const [slot, ords] of Object.entries(want)) {
    const got = H.list(slot);
    ords.forEach(o => { if (!got.includes(o)) E.push(`${slot} 자리 ${o}번이 등록되지 않았어요(지금: ${got.join(',')})`); });
  }
  return E;
}
