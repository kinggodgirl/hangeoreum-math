/* ───────── 🦉 그림으로 보기 HG_SEE (T259, 선생님 2026-12-21) ─────────
   기초 연산 칸의 뜻을 영상처럼 부드럽게, 그러나 학생이 직접 해 보며 배우는 한 장면(고르는 길, 작은 한 줄 문).
   화면 = 말(위, 자리 고정) → 그림 → 그림 아래 큰 분수와 뜻(이름표는 가리키는 것 옆에, 학생이 해낸 뒤 하나씩) → 막대(바닥).
   움직임은 HG_MOVE로: 선이 차례로 그어지고, 누른 조각이 차오르고, 같은 원에서 선만 옮겨 가요.
   새 장면은 SCENES에 한 묶음(start(ctl)). 기록(DB)은 쓰지 않아요. 말은 AI 추측 · 선생님 말투 검토 전.
   끼울 자리 2줄: js/05-calc-drill.js viewCalcTopic(문 · 누르기) */
(() => {
  const EQ = [0, 90, 180, 270], UNEQ = [0, 35, 150, 215];   /* 조각 경계(위에서 시계 방향, 도) */
  /* 화면 없는 함수: 누른 곳(가운데에서 dx, dy)이 몇째 조각인지. 원 밖이면 -1 */
  function pieceAt(dx, dy, r, B) {
    if (Math.hypot(dx, dy) > r) return -1;
    let a = Math.atan2(dy, dx) * 180 / Math.PI + 90; if (a < 0) a += 360;
    let k = 0; for (let i = 0; i < B.length; i++) if (a >= B[i]) k = i; return k;
  }
  /* 칠한 조각 수에 맞는 말 */
  function sayFor(n) {
    if (n === 3) return '4조각 중 3조각, 4분의 3이에요. 칠한 수 3이 분자예요.';
    if (n === 4) return '다 칠하면 4분의 4예요. 한 조각을 다시 눌러 지워 보세요.';
    return '이제 4분의 3만큼 칠해 보세요. 조각을 누르면 칠해져요.';
  }
  const SCENES = { fracbase: { nm: '분수의 뜻', beats: 3 } };
  function has(id) { return !!SCENES[id]; }
  function door(id) {
    if (!SCENES[id]) return '';
    if (typeof document === 'object' && document.head) css();
    return `<p class="calc-more see-door"><button type="button" class="seeGo" data-see="${id}">🦉 그림으로 먼저 보기</button></p>`;
  }

  const CSS = `.see-door button{display:inline-flex;align-items:center;min-height:40px;padding:0;border:0;border-bottom:1.5px solid var(--accent-soft);background:none;color:var(--accent);font:inherit;font-weight:600;cursor:pointer}
.see-fs{position:fixed;inset:0;z-index:45;background:var(--paper);display:flex;flex-direction:column;padding:0 16px 76px;overflow:hidden}
body:has(.see-fs){overflow:hidden}
.see-in{flex:1 1 auto;min-height:0;width:100%;max-width:460px;margin:0 auto;display:flex;flex-direction:column}
.see-h{display:flex;align-items:center;gap:8px;min-height:48px;flex:none}
.see-h button{min-width:40px;min-height:40px;border:0;background:none;font-size:var(--fs-20);color:var(--ink);cursor:pointer}
.see-h b{font-size:var(--fs-16)}
.see-bar{display:flex;gap:4px;flex:none}
.see-bar i{flex:1;height:4px;border-radius:var(--r-pill);background:var(--line)}
.see-bar i.on{background:var(--ink)}
.see-say{flex:none;height:92px;display:flex;gap:8px;align-items:flex-start;padding-top:12px}
.see-say span{flex:none;font-size:var(--fs-18);line-height:25px}
.see-say p{margin:0;font-size:var(--fs-17);line-height:1.5;font-weight:500;color:var(--ink);word-break:keep-all}
.see-say p.in{animation:seeIn .35s ease both}
@keyframes seeIn{from{transform:translateY(4px)}to{transform:none}}
.see-stage{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.see-stage svg{flex:1 1 auto;min-height:0;max-height:290px;aspect-ratio:1;max-width:100%;touch-action:manipulation}
.see-mean{flex:none;display:flex;align-items:center;gap:18px;height:150px}
.see-frac{flex:none;width:72px;display:flex;flex-direction:column;align-items:center;font-weight:800;font-size:56px;line-height:1.1}
.see-frac .n{color:var(--ask);height:62px;overflow:hidden}
.see-frac .n span{display:block}
.mv-roll{animation:mvRoll .3s ease both}
@keyframes mvRoll{from{transform:translateY(60%)}to{transform:none}}
.see-frac hr{width:56px;height:5px;border:0;border-radius:2px;background:var(--ink);margin:2px 0;transform-origin:left;transition:transform .4s ease}
.see-frac .d{color:var(--accent);transition:transform .45s ease,visibility .45s}
.see-frac.nod .d{visibility:hidden;transform:translateY(-12px)}
.see-frac.nod hr{transform:scaleX(0)}
.see-frac.off .n,.see-frac.off .d{color:var(--ink-soft)}
.see-frac.off hr{background:var(--ink-soft)}
.see-lab{display:flex;flex-direction:column;justify-content:space-between;height:124px;width:150px}
.see-lab div{transition:transform .45s ease,visibility .45s}
.see-lab div.hid{visibility:hidden;transform:translateX(-8px)}
.see-lab b{display:block;font-size:var(--fs-18);font-weight:800}
.see-lab span{font-size:var(--fs-15);font-weight:500;color:var(--ink)}
.see-lab .ln b{color:var(--ask)}
.see-lab .ld b{color:var(--accent)}
.see-lab .no{font-size:var(--fs-16);font-weight:800;color:var(--bad)}
.see-foot{flex:none;height:64px;display:flex;gap:8px;align-items:center}
.see-foot button{flex:1;min-height:48px;border-radius:var(--r-md);font:inherit;font-size:var(--fs-16);font-weight:700;cursor:pointer}
.see-foot .go{background:var(--go);color:var(--paper);border:1.5px solid var(--go)}
.see-foot .ch{background:var(--paper);color:var(--ink);border:1.5px solid var(--line-strong)}
.see-foot .ch.on{background:var(--hi);border-color:var(--ink)}
.see-foot .sm{flex:0 0 auto;min-height:40px;padding:0 8px;border:0;background:none;color:var(--accent);font-size:var(--fs-15);font-weight:600}
.see-foot .wait{flex:1;text-align:center;font-size:var(--fs-14);color:var(--ink-soft)}
@media (prefers-reduced-motion:reduce){.see-say p.in,.mv-roll{animation:none}.see-frac hr,.see-frac .d,.see-lab div{transition:none}}`;
  function css() { if (document.getElementById('see-css')) return; const s = document.createElement('style'); s.id = 'see-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* 장면 열기. onDone = 끝에서 '연습하러 가기'를 눌렀을 때 */
  function open(id, onDone) {
    const SC = SCENES[id]; if (!SC || typeof HG_MOVE !== 'object') return;
    css(); close();
    const M = HG_MOVE, U = /** @type {any} */(window).HG_UI, K = U && U.C ? U.C : { ink: '#1d2640', ask: '#bf5500' };
    const C = 150, R = 120, LN = '<b>분자</b><span>칠한 조각 수</span>';
    const el = document.createElement('div'); el.className = 'see-fs'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', `${SC.nm} 그림으로 보기`);
    el.innerHTML = `<div class="see-in"><div class="see-h"><button type="button" class="see-x" aria-label="닫기">‹</button><b>${SC.nm}</b></div>
<div class="see-bar" aria-hidden="true">${'<i></i>'.repeat(SC.beats)}</div>
<div class="see-say" aria-live="polite"><span aria-hidden="true">🦉</span><p></p></div>
<div class="see-stage"><svg viewBox="0 0 300 300" role="img" aria-label="원 그림"></svg>
<div class="see-mean"><div class="see-frac nod" aria-label="분수"><div class="n"><span></span></div><hr><div class="d">4</div></div>
<div class="see-lab"><div class="ln hid">${LN}</div><div class="ld hid"><b>분모</b><span>똑같이 나눈 수</span></div></div></div></div>
<div class="see-foot"></div></div>`;
    document.body.appendChild(el);
    const q = s => /** @type {HTMLElement} */(el.querySelector(s));
    const svg = q('svg'), sayP = q('.see-say p'), frac = q('.see-frac'), numEl = q('.see-frac .n span'), ln = q('.ln'), ld = q('.ld'), foot = q('.see-foot');
    const S = { cut: 0, B: EQ.slice(), fill: [0, 0, 0, 0], on: [0, 0, 0, 0] };   /* cut 0~2: 세로 선 → 가로 선 */
    let beat = 0, busy = false, done = false;
    const live = () => el.isConnected;
    const pt = d => { const a = (d - 90) * Math.PI / 180; return [(C + R * Math.cos(a)).toFixed(2), (C + R * Math.sin(a)).toFixed(2)]; };
    const draw = () => {
      let h = `<circle cx="${C}" cy="${C}" r="${R}" fill="#fff"/>`;
      for (let i = 0; i < 4; i++) { const a0 = S.B[i], a1 = i < 3 ? S.B[i + 1] : 360, d = M.sector(C, C, R, a0, a0 + (a1 - a0) * S.fill[i]); if (d) h += `<path d="${d}" fill="${K.ask}"/>`; }
      const L = `stroke="${K.ink}" stroke-width="3" stroke-linecap="round"`;
      if (S.cut < 2) {
        const v = Math.min(1, S.cut), w = Math.max(0, S.cut - 1);
        if (v > 0) h += `<line x1="${C}" y1="${C - R}" x2="${C}" y2="${C - R + 2 * R * v}" ${L}/>`;
        if (w > 0) h += `<line x1="${C - R}" y1="${C}" x2="${C - R + 2 * R * w}" y2="${C}" ${L}/>`;
      } else S.B.forEach(b => { const [x, y] = pt(b); h += `<line x1="${C}" y1="${C}" x2="${x}" y2="${y}" ${L}/>`; });
      svg.innerHTML = h + `<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="${K.ink}" stroke-width="3"/>`;
    };
    const say = t => { sayP.textContent = t; sayP.classList.remove('in'); void sayP.offsetWidth; sayP.classList.add('in'); };
    const bar = () => el.querySelectorAll('.see-bar i').forEach((b, i) => b.classList.toggle('on', i <= beat));
    const count = () => S.on.reduce((a, b) => a + b, 0);
    const nextBtn = () => { foot.innerHTML = '<button type="button" class="go">다음</button>'; q('.see-foot .go').onclick = () => start(beat + 1); };
    const moveB = to => M.tween(S.B.slice(), to, 900, v => { S.B = v; if (live()) draw(); });
    function start(b) {
      beat = b; done = false; busy = false; bar();
      if (b === 0) {
        Object.assign(S, { cut: 0, B: EQ.slice(), fill: [0, 0, 0, 0], on: [0, 0, 0, 0] }); draw();
        frac.className = 'see-frac nod'; M.roll(numEl, ''); ln.className = 'ln hid'; ld.className = 'ld hid'; ln.innerHTML = LN;
        say('원 하나를 똑같이 4조각으로 나눠 볼게요. 원을 눌러 보세요.');
        foot.innerHTML = '<span class="wait">원을 누르면 넘어가요</span>';
      } else if (b === 1) {
        say(sayFor(0)); foot.innerHTML = '<span class="wait">조각을 눌러 칠해요</span>';
      } else {
        busy = true; say('선을 옮겨 볼게요.'); foot.innerHTML = '<span class="wait"></span>';
        (async () => {
          await M.wait(350); await moveB(UNEQ); if (!live()) return;
          say('이렇게 나눈 3조각도 4분의 3일까요?');
          foot.innerHTML = '<button type="button" class="ch" data-k="0">4분의 3이에요</button><button type="button" class="ch" data-k="1">4분의 3이 아니에요</button>';
          foot.querySelectorAll('.ch').forEach(x => /** @type {HTMLElement} */(x).onclick = () => pick(/** @type {HTMLElement} */(x)));
          busy = false;
        })();
      }
    }
    async function pick(btn) {
      if (busy || done) return; busy = true; btn.classList.add('on');
      frac.classList.add('off'); ln.innerHTML = '<span class="no">4분의 3이 아니에요</span>'; ld.classList.add('hid');
      say(btn.dataset.k === '1' ? '맞아요. 조각 크기가 서로 달라서 4분의 3이 아니에요.' : '조각 크기가 서로 달라요. 그래서 4분의 3이 아니에요.');
      await M.wait(1900); if (!live()) return;
      say('똑같이 나눠야 4분의 3이에요.');
      await moveB(EQ); if (!live()) return;
      frac.classList.remove('off'); ln.innerHTML = LN; ld.classList.remove('hid');
      done = true; busy = false;
      foot.innerHTML = '<button type="button" class="go">연습하러 가기 →</button><button type="button" class="sm">다시 보기</button>';
      q('.see-foot .go').onclick = () => { close(); if (typeof onDone === 'function') onDone(); };
      q('.see-foot .sm').onclick = () => start(0);
    }
    svg.addEventListener('click', async e => {
      if (busy || done) return;
      const r = svg.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width * 300 - C, dy = (e.clientY - r.top) / r.height * 300 - C;
      if (beat === 0) {
        if (Math.hypot(dx, dy) > R + 8) return; busy = true;
        await M.tween(0, 1, 500, v => { S.cut = v; if (live()) draw(); });
        await M.tween(1, 2, 500, v => { S.cut = v; if (live()) draw(); });
        if (!live()) return;
        say('똑같이 4조각이 됐어요. 나눈 수 4가 분모예요.'); frac.classList.remove('nod'); ld.classList.remove('hid');
        done = true; busy = false; nextBtn();
      } else if (beat === 1) {
        const i = pieceAt(dx, dy, R + 8, S.B); if (i < 0) return;
        S.on[i] = S.on[i] ? 0 : 1; const n = count(); M.roll(numEl, n ? String(n) : '');
        M.tween(S.fill[i], S.on[i], 420, v => { S.fill[i] = v; if (live()) draw(); });
        if (n === 3) { busy = true; await M.wait(520); if (!live()) return; say(sayFor(3)); ln.classList.remove('hid'); done = true; busy = false; nextBtn(); }
        else say(sayFor(n));
      }
    });
    q('.see-x').onclick = close;
    start(0);
  }
  function close() { const el = document.querySelector('.see-fs'); if (el) el.remove(); }
  window.addEventListener('hashchange', close);

  window.HG_SEE = { SCENES, has, door, open, close, pieceAt, sayFor };
})();
