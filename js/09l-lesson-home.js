/* ───────── [T114] 차시 첫 화면 '지금 할 일' HG_LHOME ─────────
 * 디자인 시안(지금 느낌 그대로 · 사용 경험 개선)의 차시 첫 화면을 옮긴 것.
 *  - 차시에 들어오면(#차시, 탭을 고르기 전) 제목 밑에 '지금 할 일' 상자 하나 + 큰 버튼 하나.
 *  - 걸음 버튼에 글자(첫걸음 · 한걸음 · 두걸음), 휴대폰에서는 탭 3개를 한 줄로.
 * 무엇을 할 차례인지는 next()(화면 없는 함수)가 정해요. 기록은 읽기만 해요.
 * 엔진(js/02t-track-engine.js)에는 끼울 자리 4줄: 걸음 글자 · card · bind · takeType */
(() => {
const isObj = v => !!v && typeof v === 'object';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CSS = `.lh-now{display:flex;flex-direction:column;gap:10px;margin:0 0 12px;padding:16px;border:1.5px solid var(--ink);border-radius:var(--r);background:var(--hi-soft);max-width:520px}
.lh-now small{font-size:var(--fs-13);font-weight:700;color:var(--ink-soft)}.lh-now b{font-size:var(--fs-18);line-height:1.4}
.lh-now .btn{min-height:52px;justify-content:center;text-align:center;font-size:var(--fs-17)}
.lh-bar{height:6px;border-radius:3px;background:var(--line);overflow:hidden}.lh-bar i{display:block;height:6px;border-radius:3px;background:var(--ink)}
.lh-sub{font-size:var(--fs-13);color:var(--ink-soft)}
.lh-now.fin{background:var(--ok-soft);border-color:var(--ok)}
.ct-tr-pill{width:auto;min-height:40px;padding:0 12px;display:inline-flex;align-items:center;gap:4px}
.ct-tr-pill .ct-tr-nm{font-size:var(--fs-14);font-weight:700;color:var(--ink)}
@media (max-width:600px){
.ct-tabs{grid-template-columns:repeat(3,1fr);gap:6px}
.ct-tab{flex-direction:column;align-items:center;gap:4px;padding:8px 4px;min-height:0;text-align:center}
.ct-tab small,.ct-tab .ct-rec-badge{display:none}.ct-tab b{font-size:var(--fs-14)}
.ct-title-row h1{font-size:var(--fs-24)}
}`;
function css() { if (typeof document === 'undefined' || document.getElementById('hg-lhome-css')) return; const t = document.createElement('style'); t.id = 'hg-lhome-css'; t.textContent = CSS; document.head.appendChild(t); }

/* 유형을 끝냈는지: 유형 익히기에서 한 번 이상 끝냈거나(tyS) 계단을 끝냄(ld.done) */
const typeDone = (p, no) => !!((isObj(p.tyS) && p.tyS[no] > 0) || (isObj(p.ld) && isObj(p.ld[no]) && p.ld[no].done));

/* 지금 할 일 정하기(화면 없음). 돌려주는 것: {done:true} 또는 {tab, title, type?, count?:[끝낸 수, 전체], going} */
function next(a) {
  const tabs = Array.isArray(a.tabDefs) ? a.tabDefs : [], dm = isObj(a.doneMap) ? a.doneMap : {}, TL = Array.isArray(a.TL) ? a.TL : [], p = isObj(a.p) ? a.p : {};
  const left = a.tr === 2 ? TL.filter(t => !typeDone(p, t.no)) : [];
  /* 마무리를 했는지는 기록으로 직접 봐요: 엔진의 탭 ✓(doneMap.practice)는 옛 기록 맞추기 때문에 '개념 + 유형 하나'만 해도 켜져요 */
  const prac = +p.trackDone >= a.tr || (isObj(p.prac) && +p.prac.solved >= 5);
  const t = tabs.find(x => x.id === 'practice' ? !prac : x.id === 'steps' && left.length && !prac ? true : !dm[x.id]);
  if (!t) return { done: true };
  const o = { tab: t.id, title: t.t, going: false };
  if (t.id === 'steps' && a.tr === 2 && TL.length) {
    o.count = [TL.length - left.length, TL.length];
    const ty = left[0];
    if (ty) { o.type = ty.no; o.title = `유형 ${ty.no} · ${ty.nm || ''}`; o.going = !!(isObj(p.ld) && isObj(p.ld[ty.no]) && p.ld[ty.no].st > 0) || o.count[0] > 0; }
  }
  return o;
}
function card(a) {
  if (!a || a.explicitTab) return '';
  css();
  const n = next(a);
  if (n.done) {
    const LS = typeof LESSONS !== 'undefined' && Array.isArray(LESSONS) ? LESSONS : [], L = a.L || {}, nx = LS.find(l => l.unit === L.unit && l.no === L.no + 1);
    return `<div class="lh-now fin"><small>이 차시</small><b>세 가지를 모두 했어요</b>${nx ? `<a class="btn primary" href="#${nx.id}">다음: ${nx.no}차시 ${esc(nx.title)} →</a>` : `<a class="btn primary" href="#unit-${esc(L.unit || 'solid')}">단원으로 돌아가기 →</a>`}</div>`;
  }
  const bar = n.count ? `<div class="lh-bar" role="img" aria-label="유형 ${n.count[1]}개 가운데 ${n.count[0]}개 끝"><i style="width:${Math.round(100 * n.count[0] / n.count[1])}%"></i></div><span class="lh-sub">유형 ${n.count[1]}개 가운데 ${n.count[0]}개 끝</span>` : '';
  return `<div class="lh-now"><small>지금 할 일</small><b>${esc(n.title)}</b>${bar}<button type="button" class="btn primary" id="lhGo" data-tab="${n.tab}" data-type="${n.type || ''}">${n.going ? '이어서 하기' : '시작하기'} →</button></div>`;
}
let pending = null;
function bind(root, id) {
  css();
  const b = root && root.querySelector ? root.querySelector('#lhGo') : null; if (!b) return;
  b.onclick = () => { const ty = +b.dataset.type || 0; pending = ty ? { lid: id, no: ty, at: Date.now() } : null; location.hash = `#${id}-${b.dataset.tab}`; };
}
/* 엔진이 유형 익히기를 그릴 때 물어봐요: '지금 할 일'에서 온 유형이면 그 유형을 바로 열어요(3초 안) */
function takeType(lid) { if (!pending || pending.lid !== lid || Date.now() - pending.at > 3000) return 0; return pending.no; }
window.HG_LHOME = { next, card, bind, takeType, typeDone };
})();
