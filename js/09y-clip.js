/* ───────── 🎬 짧은 설명 영상 HG_CLIP (T259, 선생님 2026-12-21 "분수 설명 영상을 웹앱에 넣고 싶어") ─────────
   학생이 골라서 보는 짧은 영상(소리 없음, 1분 안). 그냥 틀어 주지 않고 **중간에 멈춰서 먼저 예상**하게 해요
   (보기만 하는 장면 금지, 설계 총정리 2-1 다와 같은 생각). 예상은 틀려도 꾸짖지 않고 영상이 이어서 까닭을 보여 줘요.
   끝나면 주 버튼 하나 '연습하러 가기'(보고 바로 꺼내 풀기).
   새 영상: CLIPS에 한 묶음 + assets/clips/<id>.mp4(3MB 이하, 소리 없음). 문은 기초 연산 칸 화면의 작은 한 줄(door).
   기록(DB)은 쓰지 않아요. 말은 CLIPS 한 곳에만(선생님 말투 검토 대상, AI 추측 · 검토 전).
   끼울 자리 2줄: js/05-calc-drill.js viewCalcTopic(문 · 누르기) */
(() => {
  /* crop = 영상에서 그림이 있는 세로 구간 [위, 아래](px, 빈 곳은 잘라 휴대폰 한 화면에 맞춰요)
     stops = 멈추는 곳(초, 앞에서부터) · q 묻는 말 · choices 보기(헷갈리는 생각 수만큼) · ans 바른 보기 · ok/no 고른 뒤 한 줄 */
  const CLIPS = {
    fracbase: {
      nm: '분수의 뜻', src: 'assets/clips/fracbase.mp4', sec: 45, w: 1080, h: 1920, crop: [60, 1620], end: 44.3,
      stops: [
        { at: 22.6, q: '이렇게 나눈 3조각도 4분의 3일까요?', choices: ['4분의 3이에요', '4분의 3이 아니에요'], ans: 1,
          ok: '잘 봤어요. 까닭을 이어서 봐요.', no: '그렇게 보일 수 있어요. 이어서 확인해 봐요.' },
        { at: 32.7, q: '4분의 3은 0에서 몇 칸 간 곳일까요?', choices: ['3칸', '4칸'], ans: 0,
          ok: '좋아요. 정말 그런지 이어서 봐요.', no: '분모와 헷갈렸을 수 있어요. 이어서 확인해 봐요.' }
      ]
    }
  };
  /* 화면 없는 함수 */
  function has(id) { return !!CLIPS[id]; }
  /* 지금 시각 t에서 멈춰야 할 곳의 번호(이미 답한 곳 seen은 빼요). 없으면 -1 */
  function stopAt(id, t, seen) {
    const C = CLIPS[id]; if (!C) return -1;
    for (let i = 0; i < C.stops.length; i++) if (!(seen && seen[i]) && t >= C.stops[i].at) return i;
    return -1;
  }
  /* 얇은 진행 줄: 멈추는 곳으로 나눈 마디 가운데 몇 번째인지(0부터) */
  function partOf(id, t) { const C = CLIPS[id]; if (!C) return 0; let n = 0; C.stops.forEach(s => { if (t >= s.at) n++; }); return n; }
  /* 칸 화면의 문: 작은 한 줄 */
  function door(id) {
    const C = CLIPS[id]; if (!C) return '';
    if (typeof document === 'object' && document.head) css();
    return `<p class="calc-more clip-door"><button type="button" class="clipGo" data-clip="${id}">🎬 ${C.sec}초 영상으로 먼저 보기</button></p>`;
  }

  const CSS = `.clip-door button{display:inline-flex;align-items:center;min-height:40px;padding:0;border:0;border-bottom:1.5px solid var(--accent-soft);background:none;color:var(--accent);font:inherit;font-weight:600;cursor:pointer}
.clip-fs{position:fixed;inset:0;z-index:45;background:var(--paper);display:flex;flex-direction:column;padding:0 16px 76px;overflow:hidden}
body:has(.clip-fs){overflow:hidden}
.clip-h{display:flex;align-items:center;gap:8px;min-height:48px;flex:none}
.clip-h button{min-width:40px;min-height:40px;border:0;background:none;font-size:var(--fs-20);color:var(--ink);cursor:pointer}
.clip-h b{font-size:var(--fs-16)}
.clip-bar{display:flex;gap:4px;flex:none;margin:0 0 8px}
.clip-bar i{flex:1;height:4px;border-radius:var(--r-pill);background:var(--line)}
.clip-bar i.on{background:var(--ink)}
.clip-v{flex:1 1 auto;min-height:0;display:flex;justify-content:center}
.clip-box{position:relative;height:100%;max-width:100%;overflow:hidden;border-radius:var(--r-md)}
.clip-box video{position:absolute;left:0;width:100%;display:block}
.clip-foot{flex:none;max-width:520px;width:100%;margin:10px auto 0;min-height:118px}
.clip-q{margin:0 0 8px;font-size:var(--fs-16);font-weight:700;color:var(--ink);line-height:1.45}
.clip-ch{display:flex;gap:8px}
.clip-ch button{flex:1;min-height:48px;border:1.5px solid var(--line-strong);border-radius:var(--r-md);background:var(--paper);color:var(--ink);font:inherit;font-size:var(--fs-16);font-weight:600;cursor:pointer}
.clip-ch button.on{background:var(--hi);border-color:var(--ink)}
.clip-fb{margin:8px 0 0;font-size:var(--fs-15);color:var(--ink)}
.clip-foot .btn{width:100%;min-height:48px}
.clip-sm{margin:4px 0 0;text-align:center}
.clip-sm button{min-height:40px;border:0;background:none;color:var(--accent);font:inherit;font-size:var(--fs-15);font-weight:600;cursor:pointer}`;
  function css() { if (document.getElementById('clip-css')) return; const s = document.createElement('style'); s.id = 'clip-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* 영상 열기. onDone = '연습하러 가기'를 눌렀을 때 */
  function open(id, onDone) {
    const C = CLIPS[id]; if (!C) return;
    css(); close();
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const ch = C.crop[1] - C.crop[0], seen = {};
    const el = document.createElement('div'); el.className = 'clip-fs'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', `${C.nm} 영상`);
    el.innerHTML = `<div class="clip-h"><button type="button" class="clip-x" aria-label="닫기">‹</button><b>${esc(C.nm)}</b></div>
<div class="clip-bar" aria-hidden="true">${C.stops.map(() => '<i></i>').join('')}<i></i></div>
<div class="clip-v"><div class="clip-box" style="aspect-ratio:${C.w}/${ch}"><video src="${C.src}" muted playsinline preload="auto" style="top:${(-C.crop[0] / ch * 100).toFixed(2)}%"></video></div></div>
<div class="clip-foot" aria-live="polite"></div>`;
    document.body.appendChild(el);
    const v = /** @type {HTMLVideoElement} */(el.querySelector('video')), foot = /** @type {HTMLElement} */(el.querySelector('.clip-foot')), bars = el.querySelectorAll('.clip-bar i');
    let ended = false;
    const bar = () => { const n = ended ? bars.length - 1 : partOf(id, v.currentTime); bars.forEach((b, i) => b.classList.toggle('on', i <= n)); };
    const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => { foot.innerHTML = '<button type="button" class="btn primary clip-play">영상 보기 ▶</button>'; /** @type {HTMLElement} */(foot.querySelector('.clip-play')).onclick = () => { foot.innerHTML = ''; play(); }; }); };
    const ask = i => {
      const S = C.stops[i]; v.pause();
      foot.innerHTML = `<p class="clip-q">${esc(S.q)}</p><div class="clip-ch">${S.choices.map((c, k) => `<button type="button" data-k="${k}">${esc(c)}</button>`).join('')}</div><p class="clip-fb"></p>`;
      foot.querySelectorAll('.clip-ch button').forEach(b => /** @type {HTMLElement} */(b).onclick = () => {
        if (seen[i]) return; seen[i] = 1; b.classList.add('on');
        /** @type {HTMLElement} */(foot.querySelector('.clip-fb')).textContent = +/** @type {HTMLElement} */(b).dataset.k === S.ans ? S.ok : S.no;
        setTimeout(() => { if (!el.isConnected) return; foot.innerHTML = ''; play(); }, 1300);
      });
    };
    const finish = () => {
      if (ended) return; ended = true; v.pause(); bar();
      foot.innerHTML = `<button type="button" class="btn primary clip-done">연습하러 가기 →</button><p class="clip-sm"><button type="button" class="clip-re">처음부터 다시 보기</button></p>`;
      /** @type {HTMLElement} */(foot.querySelector('.clip-done')).onclick = () => { close(); if (typeof onDone === 'function') onDone(); };
      /** @type {HTMLElement} */(foot.querySelector('.clip-re')).onclick = () => { ended = false; Object.keys(seen).forEach(k => delete seen[k]); foot.innerHTML = ''; v.currentTime = 0; play(); };
    };
    v.addEventListener('timeupdate', () => {
      if (ended || v.paused) return; bar();
      if (v.currentTime >= C.end) { finish(); return; }
      const i = stopAt(id, v.currentTime, seen); if (i >= 0) ask(i);
    });
    v.addEventListener('ended', finish);
    /* 영상을 누르면 잠깐 멈춤 · 다시 누르면 이어 보기(물음에 답하는 중에는 그대로) */
    v.addEventListener('click', () => { if (ended || foot.querySelector('.clip-q')) return; if (v.paused) play(); else v.pause(); });
    /** @type {HTMLElement} */(el.querySelector('.clip-x')).onclick = close;
    play();
  }
  function close() { const el = document.querySelector('.clip-fs'); if (el) { const v = el.querySelector('video'); if (v) v.pause(); el.remove(); } }
  window.addEventListener('hashchange', close);

  window.HG_CLIP = { CLIPS, has, stopAt, partOf, door, open, close };
})();
