/* [T155] 선생님 2026-12-12: 도움 길(✋ · 🙋 · ⚑)은 떠 있는 단추 하나 · 틀렸을 때 힌트 때는 문제마다 · 이름은 한 이름 한 뜻(docs/NAMES.md) */
export default function ({ read, sandbox }) {
  const E = [];
  const H = sandbox.HG_HELP;
  if (!H || typeof H.items !== 'function') return ['HG_HELP.items가 없어요 — js/09u-help.js'];
  const ks = o => H.items(o).map(x => x.k).join(',');
  if (ks({ student: true, live: true, prob: true }) !== 'hand,ask,rep') E.push('문제 화면 학생: 선생님 부르기 · 모르겠어요 · 이상해요 세 가지');
  if (ks({ student: false, live: true, prob: true }) !== 'ask,rep') E.push('로그인 안 한 사람은 손 들기 없이 모르겠어요 · 이상해요');
  if (ks({ student: true, live: false, route: false }) !== '') E.push('할 수 있는 것이 없으면 단추를 보이지 않아요');
  if (!/이 화면이 이상해요/.test(JSON.stringify(H.items({ route: true })))) E.push("문제가 없는 차시 화면은 '⚑ 이 화면이 이상해요'");
  if (!/손 내리기/.test(JSON.stringify(H.items({ student: true, live: true, raised: true })))) E.push('손 든 뒤에는 손 내리기');
  const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
  const rep = strip(read('js/09r-report.js')), ask = strip(read('js/09a-ask.js'));
  if (/class="rep-btn"/.test(rep)) E.push('문제 아래 ⚑ 글자 버튼은 없애고 ✋ 안으로(js/09r-report.js)');
  if (/hgask-bar|class="hgask-btn"/.test(ask)) E.push('🙋 버튼 줄은 없애고 ✋ 안으로(js/09a-ask.js)');
  if (!/function helpBtn\(\)\{if\(window\.HG_HELP\)HG_HELP\.sync\(\)\}/.test(read('js/03-teacher.js'))) E.push('js/03-teacher.js helpBtn은 HG_HELP.sync()만');
  if (/\.pf-fs \.rep-row\{position:fixed/.test(read('js/09f-prob-focus.js'))) E.push('집중 화면 아래 고정 막대는 없어요');
  const core = read('js/01-core.js');
  if (!/s\.hintAfter/.test(core) || !/prob\.hintAfter/.test(core)) E.push('renderProblem: 단계 hintAfter → 문제 hintAfter → 1');
  /* 이름: A./B. 꼬리표 · '2단계 유형 익히기' · 계단 ①②③ */
  const eng = strip(read('js/02t-track-engine.js'));
  for (const w of ['B. 선생님과 같이', 'A. 맞는지', '2단계 유형 익히기', '3단계 실전', '3단계 차시 마무리', '(A → B)']) if (eng.includes(w)) E.push(`엔진에 옛 이름 '${w}' (docs/NAMES.md)`);
  const lad = strip(read('js/02l-ladder.js'));
  if (/'[①②③] ?(예제|혼자|거꾸로)|'③ '/.test(lad)) E.push('계단 칸 이름에 ①②③을 붙이지 않아요(docs/NAMES.md)');
  for (const f of ['js/09h-howtour.js', 'js/09w-welcome.js', 'js/07-print-omr-boot.js']) if (/A 빠른 구별|B 선생님|B 같이|A 구별하기/.test(read(f))) E.push(`${f}: 안내 글의 A · B 꼬리표`);
  const T = sandbox.HG_TRACKS;
  for (const [lid, sp] of Object.entries((T && T.specs) || {})) {
    const L = (sp && sp.compoundList) || [];
    L.forEach((c, i) => { const m = /^복합\s*(\S+)/.exec(c.nm || ''); if (m && m[1] !== String(i + 1)) E.push(`${lid} 복합 번호가 놓인 차례와 달라요: ${c.nm}`); });
  }
  return E;
}
