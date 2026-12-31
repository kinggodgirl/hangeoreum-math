/* ───────── 🦉 그림으로 먼저 보기 HG_SEE (T262, 선생님 2026-12-21 카드 '두 칸에 넣기') ─────────
   기초 연산 칸에서 '왜 그렇게 계산하는지'를 영상처럼 부드럽게, 그러나 학생이 직접 해 보며 보는 한 장면(고르는 길, 작은 한 줄 문).
   화면 = 말(위, 자리 고정) → 그림 → 그림 아래 큰 식과 뜻(학생이 해낸 뒤 하나씩) → 막대(바닥). 설계 총정리 2-1 다 10번.
   움직임은 HG_MOVE로(학생이 누른 뒤에만). 말로 알려 주기 전에 먼저 해 보거나 예상해요. 기록(DB)은 쓰지 않아요.
   새 장면은 SCENES에 한 묶음(nm · beats · run), 다른 파일에서는 HG_SEE.add(id, 장면). 말은 AI 추측 · 선생님 말투 검토 전.
   [T268] 답을 만들어야 넘어가는 장면(make, 지금 분수 더하기 · 빼기)은 js/09y-make.js가 그려요: 문 대신 '생각하는 법' 자리에서 첫날 한 번(way), 틀렸을 때는 그 문제의 수와 내가 쓴 답으로(solve).
   끼울 자리: js/05-calc-drill.js viewCalcTopic(문 · 누르기) · js/05-calc-keys.js wayFlow(way) · js/05-calc-list.js drillRun(afterWrong · solve) */
(() => {
  /* ── 화면 없는 함수 ── */
  /* 수직선 뛰기: 지금까지 뛴 칸 수 n, 뛰어야 할 쪽 want(+1 오른쪽 · −1 왼쪽), 누른 쪽 dir → 'hop' 한 칸 뛰기 · 'undo' 한 칸 되돌리기 · 'hint' 쪽 알려 주기 */
  function hopAct(n, want, dir) { return dir === want ? 'hop' : n > 0 ? 'undo' : 'hint'; }
  /* 오른쪽 a칸과 왼쪽 b칸에서 서로 지워지는 짝의 수와 남는 것 */
  function cancel(a, b) { const pairs = Math.min(a, b), left = a - b; return { pairs, left, txt: left === 0 ? '남은 것이 없어요' : `${left > 0 ? '오른쪽' : '왼쪽'}으로 ${Math.abs(left)}칸` }; }

  const SCENES = {
    signed: { nm: '부호가 다른 덧셈', beats: 3, fig: '수직선', model: 'line', run: sceneNeg,
      why: { q: '(+3) + (−5)는 왜 −가 됐을까요?', opts: ['음수가 있으면 늘 −라서', '왼쪽으로 더 많이 가서'], ans: 1, ok: '왼쪽 5칸이 오른쪽 3칸보다 많아서 왼쪽이 남아요.' } },
  };
  function has(id) { return !!SCENES[id]; }
  /* 다른 파일(js/09x-see-more.js)이 장면을 더해요 */
  function add(id, sc) { if (id && sc && typeof sc.run === 'function') SCENES[id] = sc; }
  /* 그림 약속(선생님 결정 2026-12-21): 같은 갈래는 늘 같은 그림. 분수 = 막대(bar) · 소수 = 100칸 모눈(grid) · 부호 = 수직선(line) · 자연수 = 구슬과 수 모형(count) */
  const MODEL = { fracbase: 'bar', mixed: 'bar', fracop: 'bar', fracdiv: 'bar', frac: 'bar', fdconv: 'grid', dec: 'grid', signed: 'line', signsub: 'line', signmul: 'line', add: 'count', add2: 'count', div: 'count', divr: 'count', place: 'count' };
  function modelOf(id) { return MODEL[id] || ''; }
  /* 틀린 바로 그때: 그 칸에 장면이 있으면 '그림으로 다시 보기' 한 줄(기초 연산 문제 풀이 js/05-calc-list.js drillRun). 보고 나면 그 문제로 돌아와요 */
  function wrongLine(q) { return q && SCENES[q.tid] && !q.pre && !(SCENES[q.tid].make && !q.fr && !q.mk) ? '<p class="calc-more see-door see-again"><button type="button" class="seeAgain">🦉 그림으로 다시 보기</button></p>' : ''; }
  /* v = 학생이 쓴 답, next = 다음 문제로 가는 길 */
  function afterWrong(host, q, v, next) {
    const h = wrongLine(q); if (!h || !host || typeof host.insertAdjacentHTML !== 'function') return;
    css(); host.insertAdjacentHTML('beforeend', h);
    const b = host.querySelector('.seeAgain'); if (b) b.onclick = () => { if (!solve(q, v, next)) open(q.tid, null, { back: 1 }); };
    solve(q, v, next);   /* 답을 만드는 장면이 있는 칸은 틀린 바로 그때 내 답을 막대에 대 봐요 */
  }
  /* [T268] 그 문제의 수로 짧은 그림: 틀렸을 때(v = 내가 쓴 답) · '도움: 쪼개서 풀기'(v = null). 끝까지 가면 다음 문제로, 닫으면 아래 쪼개서 풀기가 남아요. 그림을 열었으면 true */
  function solve(q, v, next) {
    const SC = q && (q.fr || q.mk) && !q.pre ? SCENES[q.tid] : null, M = /** @type {any} */(window).HG_MAKE;
    if (!SC || !SC.solve || !M || (v == null && q.type === 'choice')) return false;
    M.open({ nm: v == null ? '쪼개서 풀기' : '그림으로 다시 보기', fig: SC.fig, beats: 1, onDone: next }, () => SC.solve(q, v));
    return true;
  }
  /* [T268] '생각하는 법'이 그림극인 칸(way.scene): 바로 열고, 닫았다가도 다시 들어올 단추를 남겨요. 끝까지 하면 onDone(익힘) → opt.go(연습). opt.short = 오늘의 계산(누르면 열려요) */
  function way(body, T, onDone, opt = /** @type {any} */({})) {
    const SC = SCENES[T.id]; if (!SC || !SC.make || !/** @type {any} */(window).HG_MAKE) return false;
    const go = () => open(T.id, () => { onDone(0); if (opt.go) opt.go(); }, { goT: opt.goT });
    body.innerHTML = '<div class="next-row" style="justify-content:center"><button type="button" class="btn primary mkGo">그림으로 배우기 시작 →</button></div>';
    body.querySelector('.mkGo').onclick = go; if (!opt.short) go();
    return true;
  }
  function door(id) {
    if (!SCENES[id] || SCENES[id].make) return '';
    if (typeof document === 'object' && document.head) css();
    return `<p class="calc-more see-door"><button type="button" class="seeGo" data-see="${id}">🦉 그림으로 먼저 보기</button></p>`;
  }

  const CSS = `.see-door button{display:inline-flex;align-items:center;min-height:40px;padding:0;border:0;border-bottom:1.5px solid var(--accent-soft);background:none;color:var(--accent);font:inherit;font-weight:600;cursor:pointer}
.see-fs{position:fixed;inset:0;z-index:45;background:var(--paper);display:flex;flex-direction:column;padding:0 16px 12px;overflow:hidden}
body:has(.see-fs){overflow:hidden}
.see-in{flex:1 1 auto;min-height:0;width:100%;max-width:460px;margin:0 auto;display:flex;flex-direction:column}
.see-h{display:flex;align-items:center;gap:8px;min-height:56px;flex:none}
.see-h button{min-width:40px;min-height:40px;border:0;background:none;font-size:var(--fs-20);color:var(--ink);cursor:pointer}
.see-h b{font-size:var(--fs-16)}
.see-bar{display:flex;gap:4px;flex:none}
.see-bar i{flex:1;height:4px;border-radius:var(--r-pill);background:var(--line)}
.see-bar i.on{background:var(--ink)}
.see-say{flex:none;height:92px;display:flex;gap:8px;align-items:flex-start;padding-top:12px}
.see-say>span{flex:none;font-size:var(--fs-18);line-height:25px}
.see-say p{margin:0;font-size:var(--fs-17);line-height:1.5;font-weight:500;color:var(--ink);word-break:keep-all}
.see-say p.in{animation:seeIn .35s ease both}
@keyframes seeIn{from{transform:translateY(4px)}to{transform:none}}
.see-stage{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.see-stage svg{flex:1 1 auto;min-height:0;width:100%;max-height:260px;touch-action:manipulation}
.see-mean{flex:none;height:118px;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:800;font-size:34px;color:var(--ink)}
.see-mean .hid{visibility:hidden}
.see-mean .mv-roll{animation:mvRoll .3s ease both}
@keyframes mvRoll{from{transform:translateY(50%)}to{transform:none}}
.see-fr{display:inline-flex;flex-direction:column;align-items:center;line-height:1.1;font-size:38px}
.see-fr hr{width:40px;height:4px;border:0;border-radius:2px;background:var(--ink);margin:2px 0}
.see-fr .n,.see-mean .ans{color:var(--ask)}
.see-fr .d,.see-mean .given{color:var(--accent)}
.see-note{flex:none;height:26px;margin:0;text-align:center;font-size:var(--fs-16);font-weight:800;color:var(--accent)}
.see-note.hid{visibility:hidden}
.see-foot{flex:none;height:64px;display:flex;gap:8px;align-items:center}
.see-foot button{flex:1;min-height:48px;border-radius:var(--r-md);font:inherit;font-size:var(--fs-16);font-weight:700;cursor:pointer}
.see-foot .go{background:var(--go);color:var(--paper);border:1.5px solid var(--go)}
.see-foot .ch{background:var(--paper);color:var(--ink);border:1.5px solid var(--line-strong);padding:4px 8px;line-height:1.3;word-break:keep-all}
.see-again{margin:8px 0 0}
.see-foot .ch.on{background:var(--hi);border-color:var(--ink)}
.see-foot .sm{flex:0 0 auto;min-height:40px;padding:0 8px;border:0;background:none;color:var(--accent);font-size:var(--fs-15);font-weight:600}
.see-foot .wait{flex:1;text-align:center;font-size:var(--fs-14);color:var(--ink-soft)}
@media (prefers-reduced-motion:reduce){.see-say p.in,.see-mean .mv-roll{animation:none}}`;
  function css() { if (document.getElementById('see-css')) return; const s = document.createElement('style'); s.id = 'see-css'; s.textContent = CSS; document.head.appendChild(s); }

  const fr = (k, n, d) => `<span class="see-fr"><span class="n" data-s="${k}n">${n}</span><hr><span class="d" data-s="${k}d">${d}</span></span>`;

  /* 화면 틀 하나(말 → 그림 → 식 → 바닥). 모든 장면이 같이 써요 */
  function shell(nm, fig, beats, cls) {
    css(); close();
    const el = document.createElement('div'); el.className = 'see-fs' + (cls ? ' ' + cls : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', `${nm} 그림으로 보기`);
    el.innerHTML = `<div class="see-in"><div class="see-h"><button type="button" class="see-x" aria-label="닫기">‹</button><b>${nm}</b></div>
<div class="see-bar" aria-hidden="true">${'<i></i>'.repeat(beats)}</div>
<div class="see-say" aria-live="polite"><span aria-hidden="true">🦉</span><p></p></div>
<div class="see-stage"><svg viewBox="0 0 340 210" role="img" aria-label="${fig}"></svg><div class="see-mean"></div><p class="see-note hid"></p></div>
<div class="see-foot"></div></div>`;
    document.body.appendChild(el);
    /** @type {any} */(el.querySelector('.see-x')).onclick = close;
    return el;
  }
  /* 장면 열기. onDone = 끝에서 '연습하러 가기'를 눌렀을 때 */
  function open(id, onDone, opt) {
    const SC = SCENES[id]; if (!SC || typeof HG_MOVE !== 'object') return;
    if (SC.make) { HG_MAKE.open({ nm: SC.nm, fig: SC.fig, beats: SC.beats, onDone }, () => SC.run((opt && opt.goT) || '연습하러 가기')); return; }
    const M = HG_MOVE, U = /** @type {any} */(window).HG_UI, K = U && U.C ? U.C : {};
    const el = shell(SC.nm, SC.fig, SC.beats + (SC.why ? 1 : 0));
    const q = s => /** @type {any} */(el.querySelector(s));
    const svg = q('svg'), sayP = q('.see-say p'), mean = q('.see-mean'), noteP = q('.see-note'), footEl = q('.see-foot');
    /* 장면이 쓰는 도구 한 묶음 */
    const ctl = {
      M, fr, live: () => el.isConnected,
      C: { ink: K.ink || '#1d2640', ask: K.ask || '#bf5500', given: K.given || '#2a4d9e' },
      fig: h => { svg.innerHTML = h; },
      say: t => { sayP.textContent = t; sayP.classList.remove('in'); void sayP.offsetWidth; sayP.classList.add('in'); },
      bar: b => el.querySelectorAll('.see-bar i').forEach((x, i) => x.classList.toggle('on', i <= b)),
      mean: h => { mean.innerHTML = h; },
      part: k => mean.querySelector(`[data-s="${k}"]`),
      show: k => { const x = ctl.part(k); if (x && x.classList.contains('hid')) { x.classList.remove('hid'); M.roll(x, x.textContent); } },
      set: (k, t) => { const x = ctl.part(k); if (x && x.textContent !== String(t)) M.roll(x, String(t)); },
      note: t => { noteP.textContent = t || ''; noteP.classList.toggle('hid', !t); },
      wait: t => { footEl.innerHTML = `<span class="wait">${t}</span>`; },
      next: fn => { footEl.innerHTML = '<button type="button" class="go">다음</button>'; q('.see-foot .go').onclick = fn; },
      ask: (a, b, fn) => { footEl.innerHTML = `<button type="button" class="ch" data-k="0">${a}</button><button type="button" class="ch" data-k="1">${b}</button>`; footEl.querySelectorAll('.ch').forEach(x => { x.onclick = () => fn(+x.dataset.k, x); }); },
      /* 장면 끝: '왜 그럴까요?'를 먼저 고르고(말로 해 보기) → 연습하러 가기(틀린 문제에서 왔으면 문제로 돌아가기) */
      end: again => {
        const fin = () => { footEl.innerHTML = `<button type="button" class="go">${opt && opt.back ? '문제로 돌아가기' : '연습하러 가기'} →</button><button type="button" class="sm">다시 보기</button>`; q('.see-foot .go').onclick = () => { close(); if (typeof onDone === 'function') onDone(); }; q('.see-foot .sm').onclick = again; };
        const W = SC.why; if (!W) return fin();
        ctl.next(() => { ctl.bar(SC.beats); ctl.say(W.q); ctl.ask(W.opts[0], W.opts[1], (k, btn) => { btn.classList.add('on'); ctl.say((k === W.ans ? '맞아요. ' : '') + W.ok); fin(); }); });
      },
      onTap: null,
    };
    svg.addEventListener('click', e => { if (!ctl.onTap) return; const r = svg.getBoundingClientRect(); ctl.onTap((e.clientX - r.left) / r.width * 340, (e.clientY - r.top) / r.height * 210); });
    SC.run(ctl);
  }
  function close() { const el = document.querySelector('.see-fs'); if (el) el.remove(); }
  if (typeof window.addEventListener === 'function') window.addEventListener('hashchange', close);

  /* ───── 장면: 부호가 다른 덧셈 ((+3) + (−5)) ───── */
  function sceneNeg(c) {
    const { M, C } = c, Y = 130, px = n => 170 + n * 24;
    const S = { pos: 0, dot: 0, A: [], B: [] };   /* A: 처음 뛴 칸들, B: 다음에 뛴 칸들. 한 칸 = {a, b, p 그어진 만큼} */
    let beat = 0, phase = 0, busy = false, done = false;
    const arc = (h, hgt) => { const x0 = px(h.a), x1 = px(h.b); return `<path d="M${x0} ${Y}Q${(x0 + x1) / 2} ${Y - hgt} ${x1} ${Y}" fill="none" stroke="${C.given}" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="${h.p.toFixed(3)} 1"/>`; };
    const draw = () => {
      if (!c.live()) return;
      let h = `<line x1="${px(-6) - 12}" y1="${Y}" x2="${px(6) + 12}" y2="${Y}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
      for (let n = -6; n <= 6; n++) h += `<line x1="${px(n)}" y1="${Y - (n === 0 ? 9 : 6)}" x2="${px(n)}" y2="${Y + (n === 0 ? 9 : 6)}" stroke="${C.ink}" stroke-width="${n === 0 ? 3 : 2}"/><text x="${px(n)}" y="${Y + 28}" text-anchor="middle" font-size="14" font-weight="${n === 0 ? 800 : 500}" fill="${C.ink}">${n < 0 ? '−' + (-n) : n}</text>`;
      S.A.forEach(a => { if (a.p > 0.01) h += arc(a, 34); }); S.B.forEach(b => { if (b.p > 0.01) h += arc(b, 62); });
      c.fig(h + `<circle cx="${px(S.dot).toFixed(2)}" cy="${Y}" r="8" fill="${C.ask}" stroke="${C.ink}" stroke-width="2.5"/>`);
    };
    async function hop(list, dir) {
      const h = { a: S.pos, b: S.pos + dir, p: 0 }; list.push(h); S.pos += dir;
      await M.tween(0, 1, 380, v => { h.p = v; S.dot = h.a + (h.b - h.a) * v; draw(); });
    }
    async function unhop(list) { const h = list.pop(); S.pos = h.a; await M.tween(1, 0, 220, v => { h.p = v; S.dot = h.a + (h.b - h.a) * v; draw(); }); }
    const cnt = n => c.wait(`${n}칸 뛰었어요`);
    function start(b) {
      beat = b; busy = false; done = false; phase = 0; c.bar(b);
      if (b === 0) {
        Object.assign(S, { pos: 0, dot: 0, A: [], B: [] }); draw(); c.note('');
        c.mean('<span class="given hid" data-s="e1">(+3)</span><span class="hid" data-s="e2">+</span><span class="given hid" data-s="e3">(−5)</span><span class="hid" data-s="e4">=</span><span class="ans hid" data-s="e5">−2</span>');
        c.show('e1');
        c.say('0에서 시작해요. +3만큼 가 볼게요. 가고 싶은 쪽 수직선을 눌러 한 칸씩 뛰어 보세요.');
        cnt(0);
      } else if (b === 1) {
        c.show('e2'); c.show('e3');
        c.say('여기에 −5를 더해요. 어느 쪽으로 뛸까요?');
        c.ask('오른쪽', '왼쪽', pick);
      } else {
        c.say('오른쪽 3칸과 왼쪽 3칸은 서로 지워져요. 수직선을 눌러 지워 보세요.');
        c.wait('수직선을 누르면 지워져요');
      }
    }
    async function pick(k, btn) {
      if (busy || phase) return; busy = true; btn.classList.add('on');
      c.say(k === 1 ? '맞아요. 음수를 더하면 왼쪽으로 가요. 5칸 뛰어 보세요.' : '음수를 더하면 왼쪽으로 가요. 왼쪽으로 5칸 뛰어 보세요.');
      await M.wait(500); if (!c.live()) return;
      phase = 1; busy = false; cnt(0);
    }
    c.onTap = async x => {
      if (busy || done) return; const dir = x >= px(S.dot) ? 1 : -1;
      if (beat === 0 || (beat === 1 && phase === 1)) {
        const list = beat === 0 ? S.A : S.B, want = beat === 0 ? 1 : -1, need = beat === 0 ? 3 : 5, act = hopAct(list.length, want, dir);
        busy = true;
        if (act === 'hop') await hop(list, dir); else if (act === 'undo') await unhop(list);
        else c.say(beat === 0 ? '+3은 오른쪽이에요. 점의 오른쪽을 눌러 보세요.' : '음수를 더하면 왼쪽이에요. 점의 왼쪽을 눌러 보세요.');
        if (!c.live()) return; busy = false;
        if (list.length === need) {
          done = true;
          if (beat === 0) c.say('오른쪽으로 3칸, +3에 왔어요.');
          else { c.show('e4'); c.show('e5'); c.say('왼쪽으로 5칸 뛰어서 −2에 왔어요. (+3) + (−5) = −2예요.'); }
          c.next(() => start(beat + 1));
        } else cnt(list.length);
      } else if (beat === 2) {
        busy = true; const r = cancel(S.A.length, S.B.length);
        for (let i = 0; i < r.pairs; i++) {   /* 맞닿은 쪽부터 오른쪽 한 칸과 왼쪽 한 칸이 짝지어 지워져요 */
          const a = S.A[S.A.length - 1 - i], b = S.B[i];
          await M.tween(1, 0, 420, v => { a.p = v; b.p = v; draw(); }); if (!c.live()) return; await M.wait(120);
        }
        c.note(`남은 것: ${r.txt}`);
        c.say(`${r.txt}이 남았어요. 그래서 −2예요.`);
        done = true; busy = false; c.end(() => start(0));
      }
    };
    start(0);
  }

  window.HG_SEE = { SCENES, MODEL, modelOf, wrongLine, afterWrong, solve, way, has, add, door, shell, open, close, hopAct, cancel };
})();
