/* ───────── [T234] 기초 연산 헷갈리는 계산 구별하기 묶음 훈련 HG_MIX ─────────
   방식 A: ① 어떤 방법으로 풀까?(3지선다) → ② 같은 식 바로 계산(틀리면 쪼개서 같이 풀기) */
(() => {
  'use strict';
  const topic = id => CALC.find(t => t.id === id);
  const mixIds = (k, fb) => (typeof HG_CALCMAP === 'object' && HG_CALCMAP && HG_CALCMAP.mixTopics) ? HG_CALCMAP.mixTopics(k) : fb;

  function genAreaHalf(r) {
    if (r() < 0.65) {
      let a = ri(r, 3, 12), b = ri(r, 2, 9);
      if ((a * b) % 2) a++;
      return {
        type: 'num', tid: 'area', lv: 2, ans: a * b / 2, suffix: 'cm²',
        q: `밑변 ${M_(a + ' cm')}, 높이 ${M_(b + ' cm')}인<br>삼각형의 넓이`,
        steps: [S_('둘러싼 직사각형', M_(`${a} × ${b}`), a * b), S_('삼각형은 절반(÷ 2)', M_(`${a * b} ÷ 2`), a * b / 2)],
        errs: [E_(a * b, '÷ 2를 빠뜨렸어요. 삼각형은 직사각형의 절반이에요.')],
      };
    }
    let a = ri(r, 2, 8), b = ri(r, a + 1, 12), h = ri(r, 2, 8);
    if (((a + b) * h) % 2) h++;
    return {
      type: 'num', tid: 'area', lv: 3, ans: (a + b) * h / 2, suffix: 'cm²',
      q: `윗변 ${M_(a + ' cm')}, 아랫변 ${M_(b + ' cm')}, 높이 ${M_(h + ' cm')}인<br>사다리꼴의 넓이`,
      steps: [S_('윗변 + 아랫변', M_(`${a} + ${b}`), a + b), S_('× 높이', M_(`${a + b} × ${h}`), (a + b) * h), S_('절반(÷ 2)', M_(`${(a + b) * h} ÷ 2`), (a + b) * h / 2)],
      errs: [E_((a + b) * h, '÷ 2를 빠뜨렸어요. 사다리꼴 두 개가 평행사변형이니까 절반이에요.'), E_(a * b * h / 2, '윗변과 아랫변을 곱했어요. 더해야 해요.')],
    };
  }

  function genAreaFull(r) {
    const k = ri(r, 0, 2);
    if (k === 0) {
      const a = ri(r, 3, 9), b = ri(r, 2, 9);
      return {
        type: 'num', tid: 'area', lv: 1, ans: a * b, suffix: 'cm²',
        q: `가로 ${M_(a + ' cm')}, 세로 ${M_(b + ' cm')}인<br>직사각형의 넓이`,
        steps: [S_('가로 × 세로', M_(`${a} × ${b}`), a * b)],
        errs: [E_(a + b, '더했어요. 넓이는 가로 × 세로예요.'), E_(2 * (a + b), '둘레를 구했어요. 넓이는 가로 × 세로예요.')],
      };
    }
    if (k === 1) {
      const a = ri(r, 2, 9);
      return {
        type: 'num', tid: 'area', lv: 1, ans: a * a, suffix: 'cm²',
        q: `한 변이 ${M_(a + ' cm')}인<br>정사각형의 넓이`,
        steps: [S_('한 변 × 한 변', M_(`${a} × ${a}`), a * a)],
        errs: [E_(4 * a, '둘레를 구했어요. 넓이는 한 변 × 한 변이에요.'), E_(2 * a, '한 변 × 2가 아니라 한 변 × 한 변이에요.')],
      };
    }
    const a = ri(r, 3, 12), b = ri(r, 2, 9), errs = [E_(a + b, '더했어요. 밑변 × 높이예요.')];
    if ((a * b) % 2 === 0) errs.push(E_(a * b / 2, '평행사변형은 ÷ 2를 하지 않아요. 삼각형만 절반이에요.'));
    return {
      type: 'num', tid: 'area', lv: 2, ans: a * b, suffix: 'cm²',
      q: `밑변 ${M_(a + ' cm')}, 높이 ${M_(b + ' cm')}인<br>평행사변형의 넓이`,
      steps: [S_('밑변 × 높이', M_(`${a} × ${b}`), a * b)],
      errs,
    };
  }

  const PACKS = [
    {
      id: 'sign', nm: '부호 계산 구별', ic: '➕', exam: true,
      sub: '+ · − · × · ÷ 부호 규칙 고르기',
      topics: mixIds('sign', ['signed', 'signsub', 'signmul']),
      methods: [
        { k: 'add', lbl: '같은 부호는 합치고, 다른 부호는 차이', cue: '괄호 사이가 +인 덧셈이에요.', make: r => calcQ(topic('signed'), 3, r) },
        { k: 'sub', lbl: '빼기는 부호 바꿔 더하기', cue: '괄호 사이가 −인 뺄셈이에요.', make: r => calcQ(topic('signsub'), 2, r) },
        { k: 'mul', lbl: '부호 먼저 정하고 곱·나눗셈', cue: '×나 ÷예요. 같은 부호는 +, 다른 부호는 −예요.', make: r => calcQ(topic('signmul'), 1, r) },
      ],
    },
    {
      id: 'frac', nm: '분수 계산 구별', ic: '🍕', exam: true,
      sub: '통분 · 곱셈 · 뒤집어 곱하기 구별',
      topics: mixIds('frac', ['fracop', 'frac', 'fracdiv']),
      methods: [
        { k: 'addsub', lbl: '통분해서 분모 맞추기', cue: '분수의 +나 −는 조각 크기(분모)를 먼저 맞춰야 해요.', make: r => calcQ(topic('fracop'), 2, r) },
        { k: 'mul', lbl: '나누어떨어지는 수부터 곱하기', cue: '분수의 ×는 분모로 나누어떨어지는 수부터 계산해요.', make: r => calcQ(topic('frac'), r() < 0.5 ? 1 : 2, r) },
        { k: 'div', lbl: '뒤 분수 뒤집어 곱하기', cue: '÷ 뒤에 분수나 자연수가 있으면 역수를 곱해요.', make: r => calcQ(topic('fracdiv'), r() < 0.4 ? 2 : 3, r) },
      ],
    },
    {
      id: 'fig', nm: '원 둘레·넓이 · 도형 구별', ic: '📐', exam: true,
      sub: '지름×π vs 반지름²×π · ÷ 2 구별',
      topics: mixIds('fig', ['pi', 'area']),
      methods: [
        { k: 'circ', lbl: '원의 둘레: 지름 × π', cue: '원의 둘레는 반지름이 아니라 지름에 π를 붙여요.', dist: ['carea', 'half'], make: r => Object.assign({ type: 'pi', tid: 'pi', lv: 3 }, piCirc(r, true)) },
        { k: 'carea', lbl: '원의 넓이: 반지름² × π', cue: '원의 넓이는 반지름을 두 번 곱하고 π를 붙여요.', dist: ['circ', 'full'], make: r => Object.assign({ type: 'pi', tid: 'pi', lv: 5 }, piArea(r, true)) },
        { k: 'half', lbl: '도형 넓이: 곱하고 절반(÷ 2)', cue: '삼각형·사다리꼴 넓이는 마지막에 꼭 ÷ 2를 해요.', dist: ['full', 'carea'], make: genAreaHalf },
        { k: 'full', lbl: '도형 넓이: 그대로 곱하기 (÷ 2 없음)', cue: '직사각형·정사각형·평행사변형은 ÷ 2 없이 곱해요.', dist: ['half', 'circ'], make: genAreaFull },
      ],
    },
    {
      id: 'expr', nm: '식 다루기 구별', ic: '🧩', exam: true,
      sub: '계산 순서 · 수 넣기 · 거꾸로 풀기',
      topics: mixIds('expr', ['order', 'sub', 'eq']),
      methods: [
        { k: 'order', lbl: '곱셈·괄호 순서 먼저 계산', cue: '수가 모두 나와 있는 식은 약속한 순서부터 계산해요.', make: r => calcQ(topic('order'), r() < 0.5 ? 1 : 2, r) },
        { k: 'sub', lbl: '문자 자리에 수 넣기', cue: 'n = 값이 주어지면 문자 자리에 수를 넣어 계산해요.', make: r => calcQ(topic('sub'), 1, r) },
        { k: 'eq', lbl: '나중에 한 것부터 거꾸로 풀기', cue: '식 = 답에서 n을 찾을 땐 반대로 되돌려요.', make: r => calcQ(topic('eq'), r() < 0.5 ? 1 : 2, r) },
      ],
    },
    {
      id: 'num', nm: '사칙·나눗셈 방법 구별', ic: '🔢', exam: false,
      sub: '곱셈 거꾸로 · 쪼개기 · 나머지',
      topics: mixIds('num', ['div', 'divr', 'mul']),
      methods: [
        { k: 'rev', lbl: '곱셈 거꾸로 찾기 (구구단)', cue: '한 자리 나눗셈은 구구단에서 거꾸로 찾아요.', make: r => calcQ(topic('div'), 1, r) },
        { k: 'split', lbl: '몇십과 나머지로 쪼개기', cue: '두 자리 수는 몇십과 일의 자리로 쪼개면 쉬워져요.', make: r => r() < 0.5 ? calcQ(topic('div'), 2, r) : calcQ(topic('mul'), 2, r) },
        { k: 'rem', lbl: '넘지 않는 가장 큰 곱 찾기', cue: '딱 나누어떨어지지 않으면 넘지 않는 가장 큰 곱을 찾아요.', make: r => calcQ(topic('divr'), 1, r) },
      ],
    },
  ];

  const recOf = id => {
    const s = OBJ(OBJ(DB._calcMix)[id]);
    return { n: NUM(s.n), bestPick: NUM(s.bestPick), bestCalc: NUM(s.bestCalc), done: !!s.done, last: typeof s.last === 'string' ? s.last : '' };
  };
  const isReady = P => P.topics.filter(id => NUM(calcPeek(id).stars) >= 1).length >= 2;

  function buildSet(packId, r, count = 6) {
    const P = PACKS.find(p => p.id === packId);
    if (!P) return [];
    let slots = [];
    if (P.methods.length === 3) {
      slots = [0, 0, 1, 1, 2, 2];
    } else {
      const extra = shuffle(r, [0, 1, 2, 3]).slice(0, Math.max(0, count - P.methods.length));
      slots = [0, 1, 2, 3, ...extra];
    }
    slots = shuffle(r, slots.slice(0, count));
    for (let pass = 0; pass < 6; pass++) {
      let ok = true;
      for (let i = 1; i < slots.length; i++) {
        if (slots[i] !== slots[i - 1]) continue;
        ok = false;
        const j = slots.findIndex((x, k) => k !== i && k !== i - 1 && x !== slots[i - 1] && (i + 1 >= slots.length || x !== slots[i + 1]) && (k === 0 || slots[k - 1] !== slots[i]) && (k + 1 >= slots.length || slots[k + 1] !== slots[i]));
        if (j >= 0) [slots[i], slots[j]] = [slots[j], slots[i]];
      }
      if (ok) break;
    }
    const seen = new Set();
    return slots.map(idx => {
      const m = P.methods[idx];
      let q = m.make(r);
      for (let t = 0; t < 8 && seen.has(q.q); t++) q = m.make(r);
      seen.add(q.q);
      q.type = q.type || 'num';
      const dist = m.dist ? m.dist.map(dk => P.methods.find(x => x.k === dk)).filter(Boolean) : P.methods.filter(x => x.k !== m.k);
      const pickChoices = shuffle(r, [m, ...dist.slice(0, 2)]).map(x => x.lbl);
      return { q, method: m, pickChoices };
    });
  }

  function viewHub() {
    stopSpeak();
    crumbs.innerHTML = `<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><span>헷갈리는 계산 구별</span>`;
    const exam = typeof calcExamMode === 'function' && calcExamMode();
    const list = exam ? [...PACKS.filter(p => p.exam), ...PACKS.filter(p => !p.exam)] : PACKS.slice();
    app.innerHTML = `${calcBackBar()}<div class="cfoc-bar"><a class="cfoc-back" href="#calc">‹ 기초 연산</a><span class="cfoc-step">방법 먼저 고르기 · 6문제</span></div>
      <div class="unit-head"><div><h1>헷갈리는 계산 구별</h1><p>식을 보자마자 계산하지 않고, <b>먼저 알맞은 방법을 고른 뒤</b> 계산해요.</p></div></div>
      <div class="mix-list">${list.map(P => {
        const st = recOf(P.id), ready = isReady(P);
        const meta = st.done ? `최고 구별 ${st.bestPick}/6 · 계산 ${st.bestCalc}/6` : st.n ? `연습 ${st.n}번 · 최고 구별 ${st.bestPick}/6` : '방법 고르기 → 바로 계산';
        return `<a class="card mix-pack${st.done ? ' fin' : ready ? ' ready' : ''}" href="#calc-mix-${P.id}">
          <span class="mix-ic" aria-hidden="true">${P.ic}</span>
          <span class="mix-b"><b>${P.nm}</b><small>${P.sub}</small><span class="calc-tags">${st.done ? '<i class="ctag">✓ 통과</i>' : ready ? '<i class="ctag now">지금 도전</i>' : ''}<small class="muted">${meta}</small></span></span>
          <span class="mix-go" aria-hidden="true">→</span>
        </a>`;
      }).join('')}</div>`;
  }

  function viewRun(packId) {
    const P = PACKS.find(p => p.id === packId);
    if (!P) { viewHub(); return; }
    stopSpeak();
    crumbs.innerHTML = `<span class="sep">›</span><a href="#calc">기초 연산</a><span class="sep">›</span><a href="#calc-mix">헷갈리는 계산 구별</a><span class="sep">›</span><span>${P.nm}</span>`;
    const r = mulberry(newSeed()), items = buildSet(packId, r, 6);
    let idx = 0, pickOk = 0, calcOk = 0, timer = null;

    function finish() {
      const pass = pickOk >= 5 && calcOk >= 5;
      const M = DB._calcMix = OBJ(DB._calcMix), s = M[P.id] = OBJ(M[P.id]);
      const firstPass = !s.done && pass;
      s.n = NUM(s.n) + 1;
      s.bestPick = Math.max(NUM(s.bestPick), pickOk);
      s.bestCalc = Math.max(NUM(s.bestCalc), calcOk);
      if (pass) s.done = true;
      s.last = today();
      save();
      dayBump('calc');
      const finPts = 4;
      award(finPts, null, '헷갈리는 계산 구별');
      if (firstPass) { award(5, 'calcmix:' + P.id, P.nm + ' 통과'); celebrate(''); }
      const msg = pass
        ? '방법을 정확히 구별하고 계산까지 해냈어요!'
        : pickOk < 5 && calcOk >= 5
          ? '계산은 잘했어요! 식을 보고 방법을 먼저 구별하는 연습을 한 번 더 해 봐요.'
          : pickOk >= 5 && calcOk < 5
            ? '방법은 아주 잘 골랐어요! 계산 실수만 줄이면 바로 통과예요.'
            : '방법을 천천히 구분한 뒤 계산하면 훨씬 쉬워져요.';
      app.innerHTML = `${calcBackBar()}<div class="cfoc-bar"><a class="cfoc-back" href="#calc-mix">‹ 구별하기 목록</a><span class="cfoc-step">${P.nm} · 완료</span></div>
        <div class="card panel pdr-card mix-card">
          <div class="feedback ${pass ? 'ok' : ''}" style="text-align:center"><b>${pass ? '🎉 통과했어요!' : '끝까지 해냈어요!'}</b><br>${msg}</div>
          <div class="mix-res"><div><small>방법 구별</small><b class="rm">${pickOk} / ${items.length}</b></div><div><small>계산 정답</small><b class="rm">${calcOk} / ${items.length}</b></div></div>
          ${ptsLine([['구별 연습', finPts], ['첫 통과', firstPass ? 5 : 0]])}
          <p class="sum-space">통과 기준은 <b>방법 구별 5개 이상 + 계산 5개 이상</b>이에요.</p>
          <div class="next-row" style="justify-content:center"><a class="btn" href="#calc-mix">구별하기 목록</a><button type="button" class="btn primary mixAgain">한 번 더</button></div>
        </div>`;
      $('.mixAgain', app).onclick = () => viewRun(packId);
    }

    function show() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (idx >= items.length) { finish(); return; }
      const it = items[idx], q = it.q, m = it.method;
      window.__cq = q; window.__cs = null;
      app.innerHTML = `${calcBackBar()}<div class="cfoc-bar"><a class="cfoc-back" href="#calc-mix">‹ 그만하기</a><span class="cfoc-step">${P.nm} · ${idx + 1} / ${items.length}</span></div>
        <div class="card panel pdr-card mix-card">
          <div class="dbar">${items.map((_, k) => `<i class="${k < idx ? 'ok' : k === idx ? 'cur' : ''}"></i>`).join('')}</div>
          <div class="dq">${q.q}</div>
          <div class="mix-stage"></div>
        </div>`;
      const stage = $('.mix-stage', app);

      function renderCalc() {
        if (timer) { clearTimeout(timer); timer = null; }
        stage.innerHTML = `<p class="mix-picked">💡 <b>${m.lbl}</b></p><div class="dflash" aria-live="polite"></div><div class="dIn"></div>`;
        const io = $('.dIn', stage), fl = $('.dflash', stage);
        const flash = (h, c) => { fl.innerHTML = h; fl.className = 'dflash' + (c ? ' ' + c : ''); };
        let busy = false;
        const goNext = () => { idx++; show(); };
        io.appendChild(answerUI({ type: q.type, suffix: q.suffix, choices: q.choices, mathChoices: q.mathChoices }, v => {
          if (busy) return true;
          const res = check({ type: q.type, ans: q.ans }, v);
          if (res === 'nopi') { flash('π를 붙여서 답해요. 예) 12π', 'bad'); return false; }
          if (res === 'nosign') { flash('+ 또는 − 부호를 붙여 답해요.', 'bad'); return false; }
          busy = true;
          if (res === true) {
            calcOk++;
            flash('맞았어요!', 'ok');
            timer = setTimeout(goNext, reduced ? 0 : 480);
            return true;
          }
          const why0 = diagnose(q, v);
          if (why0) recordCalcErr(q.tid, why0);
          flash(`${why0 ? `<span class="diag">${why0}</span><br>` : ''}<b>${m.lbl}</b>로 차근차근 풀어 봐요.`, 'bad');
          if (q.steps && q.steps.length) {
            runHelp();
          } else {
            io.innerHTML = `<p class="sum-tip">정답은 ${M_(fmtAns(q))}이에요.</p><div class="next-row" style="justify-content:center"><button type="button" class="btn primary mixNext">다음 문제 →</button></div>`;
            $('.mixNext', io).onclick = goNext;
          }
          return true;
        }));
        if (q.steps && q.steps.length) {
          const hb = el('<p class="dhelp"><button type="button" class="t-mini">도움: 쪼개서 풀기</button></p>');
          /** @type {any} */(hb.firstChild).onclick = () => { if (busy) return; busy = true; flash(''); runHelp(); };
          io.appendChild(hb);
        }
        function runHelp() {
          stepWalk(io, q.steps, /** @type {any} */({
            lead: '한 단계씩 계산해요.',
            onDone: () => {
              const last = q.steps[q.steps.length - 1], same = last.ans === q.ans && (last.type || 'num') === q.type;
              if (same) {
                flash(`한 단계씩 나눠서 풀었어요. 정답은 ${M_(fmtAns(q))}.`, 'ok');
                io.insertAdjacentHTML('beforeend', '<div class="next-row" style="justify-content:center"><button type="button" class="btn primary mixNext">다음 문제 →</button></div>');
                $('.mixNext', io).onclick = goNext;
              } else {
                flash('이제 이 식의 최종 답을 써 봐요.');
                io.innerHTML = '';
                io.appendChild(answerUI({ type: q.type, suffix: q.suffix, choices: q.choices, mathChoices: q.mathChoices }, v2 => {
                  const c = check({ type: q.type, ans: q.ans }, v2);
                  if (c === true) { flash('맞았어요!', 'ok'); timer = setTimeout(goNext, reduced ? 0 : 500); return true; }
                  flash(c === 'nopi' ? 'π를 붙여서 답해요.' : c === 'nosign' ? '+ 또는 − 부호를 붙여 답해요.' : '위의 단계를 보고 다시 계산해 봐요.');
                  return false;
                }));
              }
            },
          }));
        }
      }

      stage.innerHTML = `<p class="mix-ask"><b>1단계 · 어떤 방법으로 풀까요?</b></p>
        <div class="mix-choices">${it.pickChoices.map(c => `<button type="button" class="btn mix-ch" data-v="${c.replace(/"/g, '&quot;')}">${c}</button>`).join('')}</div>
        <div class="mix-cue" aria-live="polite"></div>`;
      $$('.mix-ch', stage).forEach(btn => btn.onclick = () => {
        const picked = btn.dataset.v, ok = picked === m.lbl;
        $$('.mix-ch', stage).forEach(b => {
          b.disabled = true;
          if (b.dataset.v === m.lbl) b.classList.add('pf-right');
          else if (b === btn) b.classList.add('pf-wrong');
        });
        const cue = $('.mix-cue', stage);
        if (ok) {
          pickOk++;
          cue.innerHTML = `<p class="feedback ok"><b>맞아요!</b> ${m.cue}</p><div class="next-row" style="justify-content:center"><button type="button" class="btn primary mixGoCalc">바로 계산하기 →</button></div>`;
          $('.mixGoCalc', cue).onclick = renderCalc;
          timer = setTimeout(renderCalc, reduced ? 0 : 750);
        } else {
          cue.innerHTML = `<p class="feedback"><b>이 식은 "${m.lbl}"예요.</b><br>${m.cue}</p><div class="next-row" style="justify-content:center"><button type="button" class="btn primary mixGoCalc">이 방법으로 계산하기 →</button></div>`;
          $('.mixGoCalc', cue).onclick = renderCalc;
        }
      });
    }
    show();
  }

  function ladderRow(pathKey) {
    const P = PACKS.find(x => x.id === pathKey);
    if (!P) return '';
    const st = recOf(P.id), ready = isReady(P);
    return `<li class="lad-mix${st.done ? ' fin' : ready ? ' ready' : ''}"><a href="#calc-mix-${P.id}"><span class="lad-no" aria-hidden="true">${st.done ? CHECK : '🔀'}</span><span class="lad-b"><b>${P.nm}</b><small class="kw">${P.sub}</small><span class="calc-tags">${ready && !st.done ? '<i class="ctag now">지금 도전</i>' : ''}</span></span><span class="lad-r">${st.done ? '<small class="mix-ok">통과</small>' : '<small class="muted">6문제</small>'}</span></a></li>`;
  }

  function view(sub) {
    if (sub && PACKS.some(p => p.id === sub)) viewRun(sub);
    else viewHub();
  }

  window.HG_MIX = { PACKS, buildSet, view, ladderRow, recOf, isReady };
})();
