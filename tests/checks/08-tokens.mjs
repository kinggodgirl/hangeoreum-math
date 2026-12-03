// [T80] 디자인 값은 tokens.css 한 곳에서. 색을 CSS에 직접 적거나 :root를 다른 곳에서 다시 정하면 알려 줘요.
// 공용 화면 조각 HG_UI(js/01u-ui.js)가 예전 화면 코드와 같은 HTML을 만드는지, SVG 색이 tokens.css와 같은지도 봐요.
import fs from 'node:fs';
import path from 'node:path';

export default function ({ root, read, sandbox }) {
  const E = [];
  const tok = read('tokens.css');
  const vars = Object.fromEntries([...tok.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim().toLowerCase()]));
  const hexTok = Object.fromEntries(Object.entries(vars).filter(([, v]) => /^#[0-9a-f]{6}$/.test(v) && v !== '#ffffff').map(([k, v]) => [v, k]));
  const idx = read('index.html');
  if (!/href="tokens\.css"[\s\S]*href="styles\.css"/.test(idx)) E.push('index.html이 tokens.css를 styles.css보다 먼저 불러야 해요');
  for (const f of fs.readdirSync(root).filter(f => f.endsWith('.css') && f !== 'tokens.css')) {
    const s = fs.readFileSync(path.join(root, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
      const k = hexTok[m[0].toLowerCase()];
      if (k) E.push(`${f}: ${m[0]} 대신 var(--${k})를 써요(tokens.css)`);
    }
    for (const m of s.matchAll(/:root\s*\{([^}]*)\}/g)) {
      const again = [...m[1].matchAll(/--([a-z0-9-]+)\s*:/g)].map(x => x[1]).filter(k => k in vars);
      if (again.length) E.push(`${f}: tokens.css의 값(--${again.join(', --')})을 다시 정해요. tokens.css에서 바꿔요`);
    }
  }
  const U = sandbox.HG_UI;
  if (!U) return E.concat('HG_UI가 없어요(js/01u-ui.js)');
  const same = (got, want, what) => { if (got !== want) E.push(`HG_UI.${what}: ${got} (기대: ${want})`); };
  same(U.btn('다음', { kind: 'primary', cls: 'goNext' }), '<button class="btn primary goNext">다음</button>', 'btn');
  same(U.btn('그만', { kind: 'ghost', attrs: { 'data-k': 'a"b', disabled: true } }), '<button class="btn ghost" data-k="a&quot;b" disabled>그만</button>', 'btn attrs');
  same(U.card('<b>x</b>'), '<div class="card panel"><b>x</b></div>', 'card');
  same(U.muted('글', 't-lead'), '<p class="muted t-lead">글</p>', 'muted');
  same(U.chip('복습'), '<span class="chip">복습</span>', 'chip');
  same(U.crumbsHTML(['교사 화면', '#teacher'], '1반'), '<span class="sep">›</span><a href="#teacher">교사 화면</a><span class="sep">›</span><span>1반</span>', 'crumbsHTML');
  same(U.esc('<a&\'>'), '&lt;a&amp;&#39;&gt;', 'esc');
  const pairs = { ink: 'ink', inkSoft: 'ink-soft', line: 'line', paper: 'paper', accent: 'accent', given: 'accent', ask: 'ask', hi: 'hi', ok: 'ok', bad: 'bad' };
  for (const [k, v] of Object.entries(pairs)) if ((U.C[k] || '').toLowerCase() !== vars[v]) E.push(`HG_UI.C.${k}(${U.C[k]})가 tokens.css --${v}(${vars[v]})와 달라요`);
  return E;
}
