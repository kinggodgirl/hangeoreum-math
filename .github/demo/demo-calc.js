/* [T247] 체험 사이트 전용(학생 사이트에는 들어가지 않아요). js/05-calc-list.js 바로 뒤에 불러요.
 * 선생님 요청(2026-12-15) "임시로 중3까지 확장 가능해? · 연산만" → 기초 연산에 중1 · 중2 · 중3 계산 갈래 셋(10칸).
 * 임시판이에요: 선생님 말투 검토 전, 그림 없음, 생각하는 법 한 가지씩. 학생 사이트로 옮길 땐 능력 코드 → 문항 → 말투 검토 순서로 다시 다듬어요.
 * 답은 키패드 숫자(sn: 부호 · 분수 / 단추)만 써요. 칸마다 별 2단계, 흔히 틀리는 답(errs)마다 까닭 한 줄. */
(function () {
  'use strict';
  if (typeof CALC === 'undefined' || typeof CALC_PATHS === 'undefined') return; // eslint-disable-line no-undef
  /* eslint-disable no-undef */
  const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = n => (n === 1 ? '' : String(n).split('').map(d => SUPD[+d]).join(''));
  const X = '<i class="math">x</i>', Y = '<i class="math">y</i>', A_ = '<i class="math">a</i>';
  const sg = v => (v < 0 ? '−' + (-v) : String(v));               // −3 / 3
  const pm = v => (v < 0 ? ' − ' + (-v) : ' + ' + v);              // " − 3" / " + 3"
  const term = (c, v, first) => {                                  // 계수 c인 항: 3x, −x, + 2x
    const a = Math.abs(c), s = c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ');
    return s + (a === 1 ? '' : a) + v;
  };
  const frac = (n, d) => { const g = gcd_(n, d), s = (n < 0) !== (d < 0) ? -1 : 1; n = Math.abs(n) / g; d = Math.abs(d) / g; return { n: s * n, d, v: s * n / d, t: d === 1 ? String(s * n) : `${s < 0 ? '−' : ''}${n}/${d}` }; };
  const FRS = (n, d) => (n < 0 ? `(−${FR(-n, d)})` : FR(n, d));
  const sq = n => `√${n}`;

  const T = [
    /* ═══ 중1 ═══ */
    { id: 'pfx', grp: 'mid', nm: '소인수분해', use: '중1 소인수분해 · 최대공약수와 최소공배수', lv: ['별 1 · 지수 구하기', '별 2 · 약수의 개수'],
      ways: [{ t: '작은 소수로 계속 나누기', idea: '2로 나눌 수 있을 때까지 나누고, 다음엔 3, 5…로 나눠요. <b>몇 번 나눴는지</b>가 지수예요.',
        ex(r) { const a = ri(r, 2, 3), b = ri(r, 1, 2), n = 2 ** a * 3 ** b; return { q: `${M_(n)} = ${M_('2' + '□' + ' × 3' + sup(b))} · □는?`, ans: a, type: 'sn', steps: [S_(`${n}을 2로 몇 번 나눌 수 있나요?`, '', a), S_('□는?', '', a, 'sn')] }; },
        why: { q: `${M_('12 = 2² × 3')}에서 2의 지수 2는 무엇을 뜻할까요?`, choices: ['2를 두 번 곱했다', '2를 두 번 더했다', '12를 2로 나눈 몫'], ans: 0, ok: '2² = 2 × 2예요. 2를 두 번 곱했어요.' } }],
      gen(L, r) {
        const a = ri(r, 1, 4), b = ri(r, 1, 3), n = 2 ** a * 3 ** b;
        if (L === 1) {
          if (r() < 0.5) return { q: `소인수분해 · ${M_(n)} = ${M_('2' + '□' + ' × 3' + sup(b))} · □는?`, ans: a, type: 'sn',
            steps: [S_(`${n}을 2로 몇 번 나눌 수 있나요?`, '', a), S_('□는?', '', a, 'sn')], errs: [E_(2 * a, '2를 곱한 횟수가 지수예요. 2 × 지수가 아니에요.')] };
          return { q: `소인수분해 · ${M_(n)} = ${M_('2' + sup(a) + ' × 3□')} · □는?`, ans: b, type: 'sn',
            steps: [S_(`${n}을 2로 다 나누면?`, M_(`${n} ÷ ${2 ** a}`), 3 ** b), S_(`${3 ** b}은 3을 몇 번 곱한 수?`, '', b), S_('□는?', '', b, 'sn')], errs: [E_(3 ** b, '남은 수가 아니라, 3을 몇 번 곱했는지가 지수예요.')] };
        }
        const ans = (a + 1) * (b + 1);
        return { q: `${M_(`${n} = 2${sup(a)} × 3${sup(b)}`)}의 약수의 개수는?`, ans, type: 'sn',
          steps: [S_('2의 지수 + 1', M_(`${a} + 1`), a + 1), S_('3의 지수 + 1', M_(`${b} + 1`), b + 1), S_('둘을 곱해요 · 답은?', M_(`${a + 1} × ${b + 1}`), ans, 'sn')],
          errs: [E_(a * b, '지수에 1을 더한 뒤 곱해요. 2⁰처럼 0번 곱하는 것도 있어서예요.'), E_(a + b + 2, '더하지 않고 곱해요. 2의 약수 고르기 × 3의 약수 고르기예요.')] };
      } },
    { id: 'ratx', grp: 'mid', nm: '유리수의 사칙계산', use: '중1 정수와 유리수 · 일차방정식', lv: ['별 1 · 부호가 있는 분수 더하기·빼기', '별 2 · 부호가 있는 분수 곱하기·나누기'],
      ways: [{ t: '부호 먼저, 그다음 분수 계산', idea: '곱셈·나눗셈은 <b>부호부터</b> 정하고 분수끼리 계산해요. 덧셈은 통분한 뒤 정수처럼 더해요.',
        ex(r) { const a = ri(r, 1, 3), b = ri(r, 2, 4); return { q: `${FRS(-a, 2)} × ${FR(b, b + 1)}`, ans: frac(-a * b, 2 * (b + 1)).v, type: 'sn', ansText: frac(-a * b, 2 * (b + 1)).t, steps: [S_('부호는? (다른 부호)', '', '−', 'choice', ['+', '−']), S_('답은? ( / 단추 )', '', frac(-a * b, 2 * (b + 1)).v, 'sn')]}; },
        why: { q: `${M_('(−½) × (−⅔)')}의 부호는?`, choices: ['+ (같은 부호)', '− (음수가 있어서)'], ans: 0, ok: '음수 × 음수는 양수예요.' } }],
      gen(L, r) {
        if (L === 1) {
          const [d1, d2] = pick(r, [[2, 3], [3, 4], [2, 5], [4, 6], [3, 6], [2, 4]]), cm = lcm_(d1, d2);
          const n1 = -ri(r, 1, d1 - 1), n2 = ri(r, 1, d2 - 1);
          if (gcd_(n1, d1) > 1 || gcd_(n2, d2) > 1) return null;
          const s = frac(n1 * cm / d1 + n2 * cm / d2, cm);
          if (s.n === 0) return null;
          return { q: `${FRS(n1, d1)} + ${FR(n2, d2)}`, ans: s.v, type: 'sn', ansText: s.t,
            steps: [S_(`${cm}으로 통분 · 첫 분자`, M_(`${n1} × ${cm / d1}`), n1 * cm / d1, 'sn'), S_('두 번째 분자', M_(`${n2} × ${cm / d2}`), n2 * cm / d2), S_('분자끼리 더해 답은? ( / 단추 )', '', s.v, 'sn')],
            errs: [E_(-s.v, '부호가 반대예요. 절댓값이 큰 쪽의 부호를 따라가요.'), E_(frac(n1 + n2, d1 + d2).v, '분모끼리 더했어요. 통분한 뒤 분자만 더해요.')] };
        }
        const b = ri(r, 2, 6), d = ri(r, 2, 6), a = ri(r, 1, b - 1), c = ri(r, 1, d - 1), sa = r() < 0.5 ? -1 : 1, sb = r() < 0.5 ? -1 : 1;
        if (r() < 0.5) { const f = frac(sa * a * sb * c, b * d); if (f.d > 12 || gcd_(a, b) > 1 || gcd_(c, d) > 1) return null;
          return { q: `${FRS(sa * a, b)} × ${FRS(sb * c, d)}`, ans: f.v, type: 'sn', ansText: f.t, steps: [S_('부호는?', '', sa * sb > 0 ? '+' : '−', 'choice', ['+', '−']), S_('답은? ( / 단추 )', '', f.v, 'sn')],
            errs: [E_(-f.v, '부호가 반대예요. 같은 부호면 +, 다른 부호면 −예요.')] }; }
        if (gcd_(a, b) > 1 || gcd_(c, d) > 1) return null;
        const f = frac(sa * a * d, b * sb * c); if (f.d > 12 || Math.abs(f.n) > 40) return null;
        return { q: `${FRS(sa * a, b)} ÷ ${FRS(sb * c, d)}`, ans: f.v, type: 'sn', ansText: f.t,
          steps: [S_('나누는 수를 뒤집어 곱해요 · 부호는?', '', sa * sb > 0 ? '+' : '−', 'choice', ['+', '−']), S_('답은? ( / 단추 )', '', f.v, 'sn')],
          errs: [E_(frac(sa * a * sb * c, b * d).v, '나누기를 그대로 곱했어요. 나누는 분수를 뒤집어서 곱해요.'), E_(-f.v, '부호가 반대예요.')] };
      } },
    { id: 'linx', grp: 'mid', nm: '일차식 계산', use: '중1 문자와 식 · 일차방정식', lv: ['별 1 · 동류항 모으기', '별 2 · 괄호 풀고 정리하기'],
      ways: [{ t: '문자는 문자끼리, 수는 수끼리', idea: `${X}가 붙은 항끼리 계수를 더하고, 수끼리 따로 더해요. 괄호 앞 <b>−는 괄호 안 모든 항</b>에 곱해요.`,
        ex(r) { const a = ri(r, 2, 6), b = ri(r, 1, 4); return { q: `${M_(`${a}${X} + ${b}${X}`)} = □${X} · □는?`, ans: a + b, type: 'sn', steps: [S_('계수끼리 더해요', M_(`${a} + ${b}`), a + b), S_('□는?', '', a + b, 'sn')] }; },
        why: { q: `${M_(`3${X} + 2`)}를 5${X}라고 해도 될까요?`, choices: ['안 돼요. 문자가 다른 항은 못 합쳐요', '돼요. 3 + 2 = 5니까'], ans: 0, ok: `${X}가 붙은 항과 수는 동류항이 아니에요.` } }],
      gen(L, r) {
        if (L === 1) { const a = ri(r, 2, 8), b = ri(r, 1, 6), c = ri(r, 1, 9), ans = a - c + b;
          if (ans === 0 || ans === 1) return null;
          return { q: `${M_(`${term(a, X, true)} − ${term(c, X, true)}${term(b, X, false)}`)} = □${X} · □는?`, ans, type: 'sn', steps: [S_('계수만 계산해요', M_(`${a} − ${c} + ${b}`), ans, 'sn')],
            errs: [E_(a + c + b, '− 붙은 항은 빼요.')] }; }
        const a = ri(r, 2, 4), p = ri(r, 2, 5), q = ri(r, 1, 6), s = ri(r, 1, 5), k = -(a * q) - s;
        return { q: `${M_(`${a}(${p}${X} − ${q}) − (${X} + ${s})`)} = ${M_(`${a * p - 1}${X}`)} + □ · □는?`, ans: k, type: 'sn',
          steps: [S_(`${a}(${p}${X} − ${q})의 상수항`, M_(`${a} × (−${q})`), -a * q, 'sn'), S_(`−(${X} + ${s})의 상수항`, '', -s, 'sn'), S_('상수항끼리 더해 □는?', M_(`${sg(-a * q)} + (${sg(-s)})`), k, 'sn')],
          errs: [E_(-a * q + s, `괄호 앞 −는 ${s}에도 곱해요. −(${X} + ${s}) = −${X} − ${s}예요.`), E_(-q - s, `${a}를 ${q}에도 곱해요.`)] };
      } },
    { id: 'eqx', grp: 'mid', nm: '일차방정식 풀기', use: '중1 일차방정식', lv: ['별 1 · ax + b = c', '별 2 · 양변에 x가 있을 때'],
      ways: [{ t: '이항하면 부호가 바뀌어요', idea: `수는 오른쪽으로, ${X}항은 왼쪽으로 옮겨요. 옮기면 <b>부호가 바뀌어요</b>. 마지막에 계수로 나눠요.`,
        ex(r) { const a = ri(r, 2, 5), x = ri(r, 1, 6), b = ri(r, 1, 9); return { q: `${M_(`${a}${X} + ${b} = ${a * x + b}`)} · ${X}는?`, ans: x, type: 'sn', steps: [S_(`${b}를 이항하면 오른쪽은?`, M_(`${a * x + b} − ${b}`), a * x), S_(`${a}로 나누면 ${X}는?`, '', x, 'sn')] }; },
        why: { q: `${M_(`${X} + 3 = 7`)}에서 3을 오른쪽으로 옮기면?`, choices: [`${X} = 7 − 3`, `${X} = 7 + 3`], ans: 0, ok: '이항하면 부호가 바뀌어요. +3은 −3이 돼요.' } }],
      gen(L, r) {
        const x = (r() < 0.4 ? -1 : 1) * ri(r, 1, 7);
        if (L === 1) { const a = ri(r, 2, 6), b = (r() < 0.5 ? -1 : 1) * ri(r, 1, 9), c = a * x + b;
          return { q: `${M_(`${a}${X}${pm(b)} = ${sg(c)}`)} · ${X}는?`, ans: x, type: 'sn', steps: [S_(`${sg(b)}을 이항하면 오른쪽은?`, M_(`${sg(c)}${pm(-b)}`), a * x, 'sn'), S_(`${a}로 나누면 ${X}는?`, '', x, 'sn')],
            errs: [E_((c + b) / a, '이항하면 부호가 바뀌어요.')] }; }
        const a = ri(r, 3, 7), c = ri(r, 1, a - 1), b = (r() < 0.5 ? -1 : 1) * ri(r, 1, 9), d = (a - c) * x + b;
        return { q: `${M_(`${a}${X}${pm(b)} = ${c}${X}${pm(d)}`)} · ${X}는?`, ans: x, type: 'sn',
          steps: [S_(`${X}항을 왼쪽으로 모으면 계수는?`, M_(`${a} − ${c}`), a - c), S_('수를 오른쪽으로 모으면?', M_(`${sg(d)}${pm(-b)}`), d - b, 'sn'), S_(`${X}는?`, '', x, 'sn')],
          errs: [E_((d - b) / (a + c), `${c}${X}를 옮기면 −${c}${X}가 돼요.`)] };
      } },
    /* ═══ 중2 ═══ */
    { id: 'expx', grp: 'mid', nm: '지수법칙', use: '중2 단항식의 계산', lv: ['별 1 · 곱하기는 지수끼리 더하기', '별 2 · 거듭제곱의 거듭제곱 · 나누기'],
      ways: [{ t: '몇 번 곱했는지 세기', idea: `${A_}³ × ${A_}² = (${A_}×${A_}×${A_}) × (${A_}×${A_})예요. 곱한 횟수를 세면 <b>지수끼리 더하기</b>가 돼요.`,
        ex(r) { const m = ri(r, 2, 5), n = ri(r, 2, 5); return { q: `${M_(`${A_}${sup(m)} × ${A_}${sup(n)}`)} = ${A_}□ · □는?`, ans: m + n, type: 'sn', steps: [S_(`${A_}를 모두 몇 번 곱했나요?`, M_(`${m} + ${n}`), m + n), S_('□는?', '', m + n, 'sn')] }; },
        why: { q: `${M_('2³ × 2²')}은 2를 몇 번 곱한 수?`, choices: ['5번', '6번'], ans: 0, ok: '3번 곱한 것에 2번 더 곱했으니 5번이에요.' } }],
      gen(L, r) {
        const m = ri(r, 2, 6), n = ri(r, 2, 5);
        if (L === 1) return { q: `${M_(`${A_}${sup(m)} × ${A_}${sup(n)}`)} = ${A_}□ · □는?`, ans: m + n, type: 'sn', steps: [S_('지수끼리 더해요', M_(`${m} + ${n}`), m + n)],
          errs: [E_(m * n, '곱하기는 지수끼리 더해요. 지수를 곱하는 건 (a³)² 같은 거듭제곱일 때예요.')] };
        if (r() < 0.5) return { q: `${M_(`(${A_}${sup(m)})${sup(n)}`)} = ${A_}□ · □는?`, ans: m * n, type: 'sn', steps: [S_(`${A_}${sup(m)}를 ${n}번 곱해요 · 지수끼리 곱하면?`, M_(`${m} × ${n}`), m * n)],
          errs: [E_(m + n, `${A_}${sup(m)}를 ${n}번 곱했으니 지수는 ${m}을 ${n}번 더한 것, 곧 곱이에요.`)] };
        const big = m + n + ri(r, 0, 3);
        return { q: `${M_(`${A_}${sup(big)} ÷ ${A_}${sup(n)}`)} = ${A_}□ · □는?`, ans: big - n, type: 'sn', steps: [S_('지수끼리 빼요', M_(`${big} − ${n}`), big - n)],
          errs: [E_(big / n, '나누기는 지수끼리 빼요. 지수를 나누지 않아요.')] };
      } },
    { id: 'polyx', grp: 'mid', nm: '다항식 계산', use: '중2 다항식의 덧셈·뺄셈 · 곱셈', lv: ['별 1 · 다항식 빼기', '별 2 · 단항식 × 다항식'],
      ways: [{ t: '빼는 식은 부호를 다 바꿔서 더하기', idea: `−( )를 풀면 <b>괄호 안 모든 항의 부호</b>가 바뀌어요. 그다음 같은 문자끼리 모아요.`,
        ex(r) { const b = ri(r, 1, 5), d = ri(r, 1, 5); return { q: `${M_(`(2${X} + ${b}${Y}) − (${X} − ${d}${Y})`)}의 ${Y}의 계수는?`, ans: b + d, type: 'sn', steps: [S_(`−(${X} − ${d}${Y})를 풀면 ${Y}항의 계수는?`, '', d, 'sn'), S_(`${Y}의 계수끼리 더하면?`, M_(`${b} + ${d}`), b + d, 'sn')] }; },
        why: { q: `${M_(`−(${X} − 3)`)}을 풀면?`, choices: [`−${X} + 3`, `−${X} − 3`], ans: 0, ok: '−를 괄호 안 모든 항에 곱해요. −×(−3) = +3이에요.' } }],
      gen(L, r) {
        if (L === 1) { const a = ri(r, 3, 7), b = ri(r, 1, 6), c = ri(r, 1, a - 1), d = ri(r, 1, 6);
          return { q: `${M_(`(${a}${X}${term(b, Y, false)}) − (${term(c, X, true)} − ${d === 1 ? '' : d}${Y})`)} = ${M_(`${a - c === 1 ? '' : a - c}${X}`)} + □${Y} · □는?`, ans: b + d, type: 'sn',
            steps: [S_(`−(… − ${d}${Y})를 풀면 ${Y}항은?`, '', d, 'sn'), S_(`${Y}의 계수끼리`, M_(`${b} + ${d}`), b + d, 'sn')],
            errs: [E_(b - d, `빼는 식의 −${d}${Y}도 부호가 바뀌어 +${d}${Y}가 돼요.`)] }; }
        const k = (r() < 0.5 ? -1 : 1) * ri(r, 2, 4), p = ri(r, 2, 5), q = ri(r, 1, 6), ans = -k * q;
        return { q: `${M_(`${sg(k)}${X}(${p}${X} − ${q})`)} = ${M_(`${sg(k * p)}${X}²`)} + (□)${X} · □는?`, ans, type: 'sn',
          steps: [S_(`${sg(k)}${X} × (−${q})의 계수`, M_(`${sg(k)} × (−${q})`), ans, 'sn')],
          errs: [E_(-ans, '부호가 반대예요. 곱하는 두 수의 부호를 먼저 봐요.'), E_(k * p, `${X}²의 계수가 아니라 ${X}의 계수를 물었어요.`)] };
      } },
    { id: 'sysx', grp: 'mid', nm: '연립방정식 풀기', use: '중2 연립일차방정식', lv: ['별 1 · 두 식 더하기·빼기', '별 2 · 계수 맞춰 없애기'],
      ways: [{ t: '한 문자를 없애기', idea: `두 식을 더하거나 빼서 <b>한 문자를 없애요</b>. 그러면 일차방정식 하나가 돼요.`,
        ex(r) { const x = ri(r, 2, 6), y = ri(r, 1, x - 1); return { q: `${M_(`${X} + ${Y} = ${x + y}`)}, ${M_(`${X} − ${Y} = ${x - y}`)} · ${X}는?`, ans: x, type: 'sn', steps: [S_(`두 식을 더하면 2${X} = ?`, M_(`${x + y} + ${x - y}`), 2 * x), S_(`${X}는?`, '', x, 'sn')] }; },
        why: { q: `${M_(`${X} + ${Y} = 7`)}, ${M_(`${X} − ${Y} = 1`)}을 더하면 왜 ${Y}가 없어질까요?`, choices: [`+${Y}와 −${Y}가 더해져 0이 돼서`, `${Y}가 원래 0이라서`], ans: 0, ok: `+${Y} − ${Y} = 0이에요.` } }],
      gen(L, r) {
        const x = (r() < 0.3 ? -1 : 1) * ri(r, 1, 6), y = (r() < 0.3 ? -1 : 1) * ri(r, 1, 6);
        if (L === 1) { const askY = r() < 0.5;
          return { q: `${M_(`${X} + ${Y} = ${sg(x + y)}`)}, ${M_(`${X} − ${Y} = ${sg(x - y)}`)} · ${askY ? Y : X}는?`, ans: askY ? y : x, type: 'sn',
            steps: askY ? [S_(`두 식을 빼면 2${Y} = ?`, M_(`${sg(x + y)} − (${sg(x - y)})`), 2 * y, 'sn'), S_(`${Y}는?`, '', y, 'sn')] : [S_(`두 식을 더하면 2${X} = ?`, M_(`${sg(x + y)} + (${sg(x - y)})`), 2 * x, 'sn'), S_(`${X}는?`, '', x, 'sn')],
            errs: [E_(askY ? x : y, `${askY ? Y : X}를 물었어요.`)] }; }
        const a = ri(r, 2, 3), b = ri(r, 1, 4), c = ri(r, 1, 3);
        return { q: `${M_(`${a}${X} + ${b}${Y} = ${sg(a * x + b * y)}`)}, ${M_(`${X} + ${c}${Y} = ${sg(x + c * y)}`)} · ${Y}는?`, ans: y, type: 'sn',
          steps: [S_(`둘째 식에 ${a}를 곱하면 ${Y}의 계수는?`, M_(`${c} × ${a}`), a * c), S_(`두 식을 빼면 ${Y}의 계수는?`, M_(`${a * c} − ${b}`), a * c - b, 'sn'), S_('그때 오른쪽은?', M_(`${sg(a * (x + c * y))} − (${sg(a * x + b * y)})`), (a * c - b) * y, 'sn'), S_(`${Y}는?`, '', y, 'sn')],
          errs: [E_(x, `${Y}를 물었어요.`)] };
      } },
    /* ═══ 중3 ═══ */
    { id: 'rootx', grp: 'mid', nm: '제곱근 계산', use: '중3 제곱근과 실수 · 근호를 포함한 식', lv: ['별 1 · 근호 밖으로 꺼내기', '별 2 · 같은 근호끼리 더하기'],
      ways: [{ t: '제곱수를 찾아 밖으로', idea: `${M_(sq(50))} = ${M_(sq('25 × 2'))}처럼 <b>제곱수(4, 9, 16, 25…)</b>를 찾아 쪼개면, 그 제곱근이 밖으로 나와요.`,
        ex(r) { const k = ri(r, 2, 5), m = pick(r, [2, 3, 5]); return { q: `${M_(sq(k * k * m))} = □${M_(sq(m))} · □는?`, ans: k, type: 'sn', steps: [S_(`${k * k * m} = □ × ${m}에서 □는?`, M_(`${k * k * m} ÷ ${m}`), k * k), S_(`${k * k}의 양의 제곱근은?`, '', k, 'sn')] }; },
        why: { q: `${M_(sq(12))}를 고치면?`, choices: [`2${sq(3)}`, `4${sq(3)}`, `3${sq(4)}`], ans: 0, ok: '12 = 4 × 3, √4 = 2라서 2√3이에요.' } }],
      gen(L, r) {
        const m = pick(r, [2, 3, 5, 6, 7]);
        if (L === 1) { const k = ri(r, 2, 6);
          if (r() < 0.3) { const a = pick(r, [2, 3, 5]), b = ri(r, 2, 4); return { q: `${M_(`${sq(a)} × ${sq(a * b * b)}`)} = □ · □는?`, ans: a * b, type: 'sn', steps: [S_('근호 안끼리 곱해요', M_(`${a} × ${a * b * b}`), a * a * b * b), S_(`${a * a * b * b}의 양의 제곱근은?`, '', a * b, 'sn')], errs: [E_(a * a * b * b, '근호를 벗겨야 해요. √ 안의 수의 제곱근이 답이에요.')] }; }
          return { q: `${M_(sq(k * k * m))} = □${M_(sq(m))} · □는?`, ans: k, type: 'sn', steps: [S_(`${k * k * m} ÷ ${m}`, '', k * k), S_(`${k * k}의 양의 제곱근은?`, '', k, 'sn')],
            errs: [E_(k * k, `제곱수 ${k * k}가 아니라 그 제곱근 ${k}가 밖으로 나와요.`)] }; }
        const a = ri(r, 2, 6), b = ri(r, 1, 5), k = ri(r, 2, 3), ans = a + b - k;
        return { q: `${M_(`${a}${sq(m)} + ${b}${sq(m)} − ${sq(k * k * m)}`)} = □${M_(sq(m))} · □는?`, ans, type: 'sn',
          steps: [S_(`${sq(k * k * m)} = □${sq(m)}`, '', k), S_('계수끼리 계산해요', M_(`${a} + ${b} − ${k}`), ans, 'sn')],
          errs: [E_(a + b - 1, `${sq(k * k * m)}를 먼저 ${k}${sq(m)}로 고쳐야 같은 근호끼리 계산할 수 있어요.`), E_(a + b - k * k, `밖으로 나오는 건 ${k * k}가 아니라 ${k}예요.`)] };
      } },
    { id: 'facx', grp: 'mid', nm: '곱셈 공식과 인수분해', use: '중3 다항식의 곱셈과 인수분해', lv: ['별 1 · 곱셈 공식', '별 2 · 인수분해'],
      ways: [{ t: '곱해서 상수, 더해서 계수', idea: `${M_(`${X}² + 5${X} + 6`)}은 <b>곱해서 6, 더해서 5</b>인 두 수(2와 3)를 찾아 ${M_(`(${X} + 2)(${X} + 3)`)}으로 써요.`,
        ex(r) { const p = ri(r, 1, 4), q = ri(r, p + 1, 6); return { q: `${M_(`${X}² + ${p + q}${X} + ${p * q}`)} = ${M_(`(${X} + ${p})(${X} + □)`)} · □는?`, ans: q, type: 'sn', steps: [S_(`${p} × □ = ${p * q}`, '', q), S_('□는?', '', q, 'sn')] }; },
        why: { q: `${M_(`(${X} + 3)²`)}을 전개하면?`, choices: [`${X}² + 6${X} + 9`, `${X}² + 9`, `${X}² + 3${X} + 9`], ans: 0, ok: '(a + b)² = a² + 2ab + b²예요. 가운데 2ab를 빠뜨리기 쉬워요.' } }],
      gen(L, r) {
        if (L === 1) { const a = (r() < 0.4 ? -1 : 1) * ri(r, 1, 7);
          if (r() < 0.5) return { q: `${M_(`(${X}${pm(a)})²`)} = ${M_(`${X}² + (□)${X} + ${a * a}`)} · □는?`, ans: 2 * a, type: 'sn', steps: [S_('가운데 항은 2 × 곱', M_(`2 × ${sg(a)}`), 2 * a, 'sn')],
            errs: [E_(a, '가운데 항은 두 수 곱의 2배예요. (a + b)² = a² + 2ab + b²'), E_(0, '(a + b)²는 a² + b²가 아니에요. 가운데 2ab가 있어요.')] };
          const b = (r() < 0.5 ? -1 : 1) * ri(r, 1, 6); if (a + b === 0) return null;
          return { q: `${M_(`(${X}${pm(a)})(${X}${pm(b)})`)} = ${M_(`${X}² + (□)${X}${pm(a * b)}`)} · □는?`, ans: a + b, type: 'sn', steps: [S_(`${X}의 계수는 두 수의 합`, M_(`${sg(a)} + (${sg(b)})`), a + b, 'sn')],
            errs: [E_(a * b, `${X}의 계수는 두 수의 합이에요. 곱은 상수항이에요.`)] }; }
        if (r() < 0.3) { const k = ri(r, 2, 9); return { q: `${M_(`${X}² − ${k * k}`)} = ${M_(`(${X} + ${k})(${X} − □)`)} · □는?`, ans: k, type: 'sn', steps: [S_(`${k * k}의 양의 제곱근`, '', k, 'sn')], errs: [E_(k * k, `${k * k} = ${k}²이에요. □에는 ${k}가 들어가요.`)] }; }
        const p = (r() < 0.5 ? -1 : 1) * ri(r, 1, 6), q = (r() < 0.5 ? -1 : 1) * ri(r, 1, 7); if (p === q || p + q === 0) return null;
        return { q: `${M_(`${X}²${term(p + q, X, false)}${pm(p * q)}`)} = ${M_(`(${X}${pm(p)})(${X} + □)`)} · □는?`, ans: q, type: 'sn',
          steps: [S_(`곱해서 ${sg(p * q)}, 더해서 ${sg(p + q)}인 두 수 중 ${sg(p)}가 아닌 수`, '', q, 'sn')],
          errs: [E_(-q, '부호를 다시 봐요. 두 수를 곱하면 상수항, 더하면 계수가 나와야 해요.'), E_(p * q, '곱해서 상수항이 되는 두 수 가운데 하나를 넣어요.')] };
      } },
    { id: 'quadx', grp: 'mid', nm: '이차방정식 풀기', use: '중3 이차방정식', lv: ['별 1 · (x − a)(x − b) = 0', '별 2 · 인수분해해서 풀기'],
      ways: [{ t: '곱이 0이면 둘 중 하나가 0', idea: `${M_(`AB = 0`)}이면 A = 0 또는 B = 0이에요. 그래서 <b>인수분해</b>한 뒤 괄호마다 0이 되는 ${X}를 찾아요.`,
        ex(r) { const p = ri(r, 1, 5), q = ri(r, 1, 5); return { q: `${M_(`(${X} − ${p})(${X} + ${q}) = 0`)}의 양수인 근은?`, ans: p, type: 'sn', steps: [S_(`${X} − ${p} = 0이면 ${X}는?`, '', p), S_('양수인 근은?', '', p, 'sn')] }; },
        why: { q: `${M_(`(${X} − 2)(${X} + 3) = 0`)}의 근은?`, choices: [`${X} = 2 또는 ${X} = −3`, `${X} = −2 또는 ${X} = 3`], ans: 0, ok: '괄호가 0이 되는 수예요. x − 2 = 0이면 x = 2예요.' } }],
      gen(L, r) {
        const p = ri(r, 1, 7), q = ri(r, 1, 7);
        if (L === 1) return { q: `${M_(`(${X} − ${p})(${X} + ${q}) = 0`)}의 음수인 근은?`, ans: -q, type: 'sn', steps: [S_(`${X} + ${q} = 0이면 ${X}는?`, '', -q, 'sn')],
          errs: [E_(q, `${X} + ${q} = 0이면 ${X} = −${q}예요. 괄호 안 부호와 반대예요.`)] };
        const a = (r() < 0.5 ? -1 : 1) * p, b = (r() < 0.5 ? -1 : 1) * q; if (a === b || a + b === 0) return null;
        const big = Math.max(a, b);
        return { q: `${M_(`${X}²${term(-(a + b), X, false)}${pm(a * b)} = 0`)}의 큰 근은?`, ans: big, type: 'sn',
          steps: [S_(`곱해서 ${sg(a * b)}, 더해서 ${sg(-(a + b))}인 두 수 중 큰 수`, '', Math.max(-a, -b), 'sn'), S_('근은 그 수의 부호를 바꾼 것 · 큰 근은?', '', big, 'sn')],
          errs: [E_(-Math.min(a, b), '인수분해한 괄호 속 수가 아니라, 괄호를 0으로 만드는 수가 근이에요. 부호가 반대예요.')] };
      } },
  ];
  /* 숫자가 맞지 않으면 null → 다시 뽑아요 */
  T.forEach(t => { const g = t.gen; t.gen = function (L, r) { for (let i = 0; i < 40; i++) { const q = g.call(t, L, r); if (q) { if (q.errs) { const seen = new Set([q.ans]); q.errs = q.errs.filter(e => isFinite(e.a) && !seen.has(e.a) && seen.add(e.a)); } return q; } } return g.call(t, 1, r); }; });
  T.forEach(t => { if (!CALC.some(c => c.id === t.id)) CALC.push(t); });
  [['m1', '중1 계산', '1️⃣', 'pfx ratx linx eqx'], ['m2', '중2 계산', '2️⃣', 'expx polyx sysx'], ['m3', '중3 계산', '3️⃣', 'rootx facx quadx']]
    .forEach(([k, nm, ic, ids]) => { if (!CALC_PATHS.some(p => p.k === k)) CALC_PATHS.push({ k, nm, ic, d: `체험판 임시 갈래 · ${nm}`, ids: ids.split(' ') }); });
  if (typeof CALC_PRE === 'object' && CALC_PRE) Object.assign(CALC_PRE, {
    pfx: ['gcd'], ratx: ['fracop', 'signmul'], linx: ['signed'], eqx: ['eq', 'linx'],
    expx: ['pow'], polyx: ['linx'], sysx: ['eqx'],
    rootx: ['pfx'], facx: ['polyx'], quadx: ['facx'],
  });

  /* ── 중학교 계산 확인(#calc-midchk): 지금 시작점 찾기는 20문제 안에 중학교 갈래까지 못 가서 따로 짧게(10문제 안쪽).
     갈래마다 맨 위 칸 → 틀리면 맨 아래 칸 → 맞으면 위로 한 칸씩. 앞 학년 갈래 맨 아래 칸을 못 하면 다음 학년은 묻지 않아요.
     하나씩 맞았는지는 알려 주지 않고(시작점 찾기와 같음), 끝나면 갈래마다 '여기부터' 칸을 보여 줘요. */
  const GR = [['m1', '중1 계산', '1️⃣'], ['m2', '중2 계산', '2️⃣'], ['m3', '중3 계산', '3️⃣']];
  const idsOf = k => (CALC_PATHS.find(p => p.k === k) || { ids: [] }).ids;
  const nmOf = id => (CALC.find(t => t.id === id) || {}).nm || id;
  /** 다음에 물을 칸. log: [{k, id, ok}] · 반환 {k, id} 또는 null */
  function nextQ(log) {
    for (let g = 0; g < GR.length; g++) {
      const k = GR[g][0], ids = idsOf(k), L = log.filter(e => e.k === k);
      if (g > 0) { const pk = GR[g - 1][0]; if (stopOf(log, pk) === idsOf(pk)[0]) return null; }   // 앞 학년 맨 아래 칸부터 막히면 여기서 끝
      if (stopOf(log, k) !== undefined) continue;
      if (!L.length) return { k, id: ids[ids.length - 1] };   // 맨 위 칸
      if (L.length === 1) return { k, id: ids[0] };            // 맨 아래 칸
      return { k, id: ids[L.length - 1] };                     // 위로 한 칸씩
    }
    return null;
  }
  /** 갈래의 멈춘 칸: undefined 아직 모름 · null 다 함 · id 여기부터 */
  function stopOf(log, k) {
    const ids = idsOf(k), L = log.filter(e => e.k === k);
    if (!L.length) return undefined;
    if (L[0].ok) return null;
    if (L.length === 1) return undefined;
    if (!L[1].ok) return ids[0];
    for (let i = 2; i < L.length; i++) if (!L[i].ok) return ids[i - 1];
    if (L.length - 1 >= ids.length - 1) return ids[ids.length - 1];
    return undefined;
  }
  function resultOf(log) {
    const out = {}; let gate = false;
    GR.forEach(([k]) => { if (gate) { out[k] = 'gate'; return; } const s = stopOf(log, k); out[k] = s === undefined ? 'gate' : s; if (s === idsOf(k)[0]) gate = true; });
    return out;
  }
  function view() {
    if (typeof stopSpeak === 'function') stopSpeak();
    crumbs.innerHTML = `<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>중학교 계산 확인</span>`;
    const head = sub => `<div class="unit-head"><div><h1>중학교 계산 확인</h1><p>${sub}</p></div></div>`;
    const r = mulberry(newSeed()), log = [];
    const go = () => {
      app.innerHTML = head('중1부터 중3까지 계산을 10문제 안쪽으로 확인해요. 모르면 모르겠어요를 눌러요.') +
        `<div class="card panel"><div class="drill"><div class="dbar"></div><div class="dmeta"><span class="dNo"></span></div><div class="dq"></div><div class="dflash" aria-live="polite"></div><div class="dIn"></div></div></div>`;
      ask();
    };
    const q$ = s => app.querySelector(s);
    function ask() {
      const nx = nextQ(log);
      q$('.dbar').innerHTML = GR.map(([k]) => `<i class="${nx && nx.k === k ? 'cur' : log.some(e => e.k === k) ? 'seen' : ''}"></i>`).join('');
      if (!nx) { done(); return; }
      const T0 = CALC.find(t => t.id === nx.id), q = T0.gen(1, r), G = GR.find(g => g[0] === nx.k);
      q$('.dNo').textContent = `${G[2]} ${G[1]} · ${log.length + 1}번째`;
      q$('.dq').innerHTML = q.q; q$('.dflash').textContent = '';
      const io = q$('.dIn'); io.innerHTML = ''; let busy = false;
      const rec = ok => { busy = true; log.push({ k: nx.k, id: nx.id, ok }); q$('.dflash').textContent = nextQ(log) ? '좋아요, 다음 문제예요.' : ''; setTimeout(ask, 400); };
      io.appendChild(answerUI({ type: q.type, choices: q.choices }, v => { if (busy) return true; rec(check({ type: q.type, ans: q.ans }, v) === true); return true; }));
      const sk = el('<p class="dhelp"><button type="button" class="t-mini">모르겠어요</button></p>');
      sk.firstChild.onclick = () => { if (!busy) rec(false); };
      io.appendChild(sk);
    }
    function done() {
      const R = resultOf(log);
      try { DB._mschk = { d: today(), R }; save(); } catch (e) {}
      show(R);
    }
    const prev = DB._mschk && DB._mschk.R;
    if (prev && !view.again) { show(prev); return; }
    view.again = false; go();
    function show(R) {
      const row = ([k, nm, ic]) => { const s = R[k];
        const t = s === null ? '<span>✓ 다 할 수 있어요</span>' : s === 'gate' ? '<span class="muted">앞 학년 계산부터 해요</span>' : `<span>여기부터 · <b>${nmOf(s)}</b></span>`;
        return `<li style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 0;border-bottom:1px solid var(--line)"><b>${ic} ${nm}</b>${t}</li>`; };
      const first = GR.map(g => R[g[0]]).find(s => s && s !== 'gate');
      app.innerHTML = head('갈래마다 어디서부터 하면 좋을지 찾았어요.') +
        `<div class="card panel"><ul style="list-style:none;margin:0;padding:0">${GR.map(row).join('')}</ul></div>
         <div class="next-row" style="justify-content:flex-start;gap:8px">${first ? `<a class="btn primary" href="#calc-${first}">${nmOf(first)} 연습하기</a>` : '<a class="btn primary" href="#calc">기초 연산 목록</a>'}<button type="button" class="btn ghost" id="mschkAgain">다시 하기</button></div>`;
      app.querySelector('#mschkAgain').onclick = () => { view.again = true; view(); };
    }
  }
  /* #calc-midchk 길은 demo-units.js에서 이어요(viewCalcTopic은 이 파일 뒤 05-calc-drill.js가 만들어요) */
  window.HG_MIDCHK = { nextQ, stopOf, resultOf, view };
  /* eslint-enable no-undef */
})();
