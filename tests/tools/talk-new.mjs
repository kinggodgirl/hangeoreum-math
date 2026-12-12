// [T166 · T168] 새로 넣은 학생용 말 모아 보기 — 선생님 말투 검토용(설계 총정리 3-2의 6단계).
// 쓰는 법: node tests/tools/talk-new.mjs [기준=origin/main] [끝=HEAD] > 목록.md
//   예) PR 하나: node tests/tools/talk-new.mjs origin/main HEAD
//       지난 커밋 하나: node tests/tools/talk-new.mjs d78cc4f~1 d78cc4f
// js/ · lessons/ 의 '더해진 줄'에서 학생에게 하는 말(문장)만 뽑아요. 주석 · console 글 · 이름표 · 낱말 조각은 빼요(--all 이면 다).
// --sum: 다 읽지 않아도 되게 요약판(말 종류별 개수 · 대표 세 줄 · 자주 쓰는 끝맺음 · 규칙에 걸린 말만). 번호는 전체판과 같아요.
// 화면 없이 읽기만 해요.
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2), ALL = args.includes('--all'), SUM = args.includes('--sum');
const [base = 'origin/main', head = 'HEAD'] = args.filter(a => !a.startsWith('--'));
const diff = execFileSync('git', ['diff', '-U0', '--no-color', `${base}...${head}`, '--', 'js', 'lessons'],
  { encoding: 'utf8', maxBuffer: 64 << 20 });

const KIND = {
  say: '부엉 쌤 말', q: '물음', title: '문제 글', finalQ: '마지막 물음', hint: '힌트', hints: '오답별 힌트',
  why: '틀렸을 때 까닭', ok: '맞혔을 때', no: '틀렸을 때', key: '핵심 한 줄', tag: '단계 이름', cap: '장면 이름',
  choices: '보기', b: '설명', ask: '확인 질문', prob: '문제 글', problem: '문제 글', pitfall: '함정 메모', pairQ: '까닭 묻기',
  calcExplain: '계산 도움', calcPrompt: '계산 도움', s2: '계단 안내', rev: '계단 안내', mix: '계단 안내', owlSummary: '핵심 정리',
  rescue: '구출', explain: '풀이', t: '풀이', body: '풀이', h: '제목', nm: '유형 이름', sub: '부제', ex: '예제', goal: '목표', exp: '',
};
const HAN = /[가-힣]/;
const NAMEKEY = new Set(['tb', 'nm', 'sub', 'h', 'cap', 'tag', 'start', 'label', 'lab', 'name', 'id', 'unit']); // 이름 · 꼬리표
const SENT = /(요|다|까|니|죠|자|라|세요|시오)[.?!…)]*\s*$|[?!]\s*$/; // 문장으로 끝나는 말
const clean = t => t.replace(/\$\{[^}]*\}/g, '○').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/\\n/g, ' ').replace(/\\(['"`])/g, '$1').replace(/\s+/g, ' ').trim();

// 한 줄에서 주석을 걷어 내요(글자열 안의 // 는 남겨요)
function stripComments(line, st) {
  let out = '', q = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i], n = line[i + 1];
    if (st.block) { if (c === '*' && n === '/') { st.block = false; i++; } continue; }
    if (q) { out += c; if (c === '\\') { out += n ?? ''; i++; } else if (c === q) q = null; continue; }
    if (c === '/' && n === '*') { st.block = true; i++; continue; }
    if (c === '/' && n === '/') break;
    if (c === "'" || c === '"' || c === '`') q = c;
    out += c;
  }
  return out;
}
// 글자열과 그 앞의 이름(say: 등)을 뽑아요
function strings(line) {
  const res = []; const re = /(['"`])((?:\\.|(?!\1).)*)\1/g; let m;
  while ((m = re.exec(line))) {
    const before = line.slice(0, m.index);
    const km = before.match(/([A-Za-z_]\w*)\s*:\s*\[?\s*(?:[^,{}\[\]]*,\s*)*$/) || before.match(/([A-Za-z_]\w*)\s*:\s*$/);
    res.push({ k: km ? km[1] : '', t: m[2] });
  }
  return res;
}

const byFile = new Map(); let file = null; const st = { block: false }; const seen = new Set();
for (const raw of diff.split('\n')) {
  if (raw.startsWith('+++ ')) { file = raw.slice(6); st.block = false; continue; }
  if (!file || !raw.startsWith('+') || raw.startsWith('+++')) continue;
  const code = stripComments(raw.slice(1), st);
  if (/console\.|throw |assert|Error\(/.test(code)) continue;
  for (const { k, t } of strings(code)) {
    if (!HAN.test(t)) continue;
    const s = clean(t);
    if (s.length < 2 || seen.has(s)) continue;
    if (!ALL && (NAMEKEY.has(k) || !SENT.test(s) || s.replace(/[○\s×÷=+−\-().,]/g, '').length < 6)) continue;
    seen.add(s);
    if (!byFile.has(file)) byFile.set(file, []);
    byFile.get(file).push({ k, s });
  }
}

// 규칙에 걸리는 말(총정리 1-5 문체 · 9 금지어, 화면 규칙 5 두 줄 이내)
const TALK = new Set(['say', 'hint', 'hints', 'why', 'ok', 'no', 'q', 'key', 'b', 'ex', '', 'ask', 'pitfall', 'pairQ', 'rescue', 'explain', 's2', 'rev', 'mix', 'calcExplain']);
const RULES = [
  [/사례|비사례|역산|오개념|쌍둥이|판별|대조|Step ?\d|교사 지시/, '설계 용어(1-5 금지어)'],
  [/틀렸잖|왜 몰|다시 해!|그것도/, '꾸짖는 말'],
];
function flags(k, s) {
  const f = RULES.filter(([re]) => re.test(s)).map(([, m]) => m);
  if (TALK.has(k) && /(?<!시오)(다|니다|어|야|지|자|라)[.!]?\s*$/.test(s) && !/(요|까)[.?!]?\s*$/.test(s)) f.push('해요체 아님');
  if (k !== 'say' && TALK.has(k) && !/시오[.]?\s*$/.test(s) && s.length > 70) f.push(`길어요 ${s.length}자(휴대폰 두 줄 넘음)`);
  return f;
}
const ending = s => { const m = s.replace(/[.?!…)\s]+$/, '').match(/([가-힣]{1,2})$/); return m ? m[1] : ''; };

if (SUM) {
  const rows = []; let i = 0;
  for (const [f, rs] of byFile) for (const r of rs) rows.push({ ...r, f, n: ++i });
  const kinds = new Map();
  for (const r of rows) { const k = KIND[r.k] ?? '(그 밖)'; if (!kinds.has(k)) kinds.set(k, []); kinds.get(k).push(r); }
  let o = `# 새로 넣은 학생용 말 요약 (${base} → ${head})\n\n`;
  o += `말 ${rows.length}개를 다 읽지 않아도 되게 줄였어요. **① 대표 말로 말투가 괜찮은지**, **② 걸린 말만** 봐 주세요. 말투를 바꾸고 싶으면 "힌트는 ~해 볼까요?로"처럼 규칙으로 알려 주시면 전체에 맞춰 고쳐요. 번호는 전체 목록과 같아요.\n`;
  o += `\n## ① 말 종류별 대표 세 줄\n\n| 자리 | 개수 | 대표 말 (짧은 · 보통 · 긴) |\n| :-- | --: | :-- |\n`;
  for (const [k, rs] of [...kinds].sort((a, b) => b[1].length - a[1].length)) {
    const by = [...rs].sort((a, b) => a.s.length - b.s.length);
    const pick = [...new Set([by[Math.floor(by.length * .2)], by[Math.floor(by.length * .5)], by[Math.floor(by.length * .85)]])];
    o += `| ${k || '(이름 없음)'} | ${rs.length} | ${pick.map(r => `${r.n}. ${r.s.replace(/\|/g, '\\|')}`).join('<br>')} |\n`;
  }
  const ends = new Map();
  for (const r of rows) if (TALK.has(r.k)) { const e = ending(r.s); ends.set(e, (ends.get(e) || 0) + 1); }
  o += `\n## ② 자주 쓰는 끝맺음\n\n${[...ends].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([e, c]) => `~${e} ${c}`).join(' · ')}\n`;
  const bad = rows.map(r => ({ ...r, fl: flags(r.k, r.s) })).filter(r => r.fl.length);
  o += `\n## ③ 규칙에 걸린 말 ${bad.length}개\n\n`;
  if (!bad.length) o += '걸린 말이 없어요.\n';
  else {
    o += '| # | 자리 | 말 | 걸린 규칙 |\n| --: | :-- | :-- | :-- |\n';
    for (const r of bad) o += `| ${r.n} | ${KIND[r.k] ?? r.k} | ${r.s.replace(/\|/g, '\\|')} | ${r.fl.join(' · ')} |\n`;
  }
  process.stdout.write(o);
  console.error(`요약: 말 ${rows.length}개 · 걸린 말 ${bad.length}개`);
  process.exit(0);
}

const lesson = f => { const m = f.match(/^lessons\/([^/]+)\//); return m ? `차시 ${m[1]} · ` : ''; };
let n = 0, out = `# 새로 넣은 학생용 말 (${base} → ${head})\n\n`;
out += '> 고칠 말은 번호와 바꿀 말을 알려 주세요. 예) "12: ~해 볼까요?로". ○ = 숫자가 바뀌는 자리.\n';
for (const [f, rows] of byFile) {
  out += `\n## ${lesson(f)}\`${f}\`\n\n| # | 자리 | 말 |\n| --: | :-- | :-- |\n`;
  for (const { k, s } of rows) out += `| ${++n} | ${KIND[k] ?? k} | ${s.replace(/\|/g, '\\|')} |\n`;
}
if (!n) out += '\n새로 넣은 학생용 말이 없어요.\n';
process.stdout.write(out);
console.error(`말 ${n}개 · 파일 ${byFile.size}개`);
