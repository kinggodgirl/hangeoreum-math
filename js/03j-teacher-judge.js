/* [T91] 교사 화면 '걸음 판정' 모음 — 누구와 어느 차시를 이야기할지 한눈에
   읽는 것: 학생 기록의 DB[차시].jd(T88 걸음 판정) · DB._base(T90 의미 바탕). 쓰는 것 없음(새 DB 필드 없음, Supabase SQL 없음).
   교사 화면 '🙋 지금 도울 학생' 탭에서 HG_TJ.teacher(상자, 학생들, 이름 함수)를 불러요(js/03-teacher.js 2줄 훅). */
(()=>{
'use strict';
const OB=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lesOf=l=>(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===l))||null;
const lesNm=l=>{const L=lesOf(l);return L?`${L.no}차시 ${L.title}`:l};
const lesOrd=l=>{const L=lesOf(l),all=typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)?LESSONS:[];return L?all.indexOf(L):999};
function baseNm(id){
  const W=/** @type {any} */(window),B=W.HG_BASE,M=W.HG_CMAP;
  if(B&&B.TOPICS&&B.TOPICS[id])return B.TOPICS[id].short;
  const T=typeof CALC!=='undefined'&&Array.isArray(CALC)?CALC.find(t=>t.id===id):null;
  if(T)return T.nm;
  const L=lesOf(id);if(L)return L.title;
  return M&&M.NODES&&M.NODES[id]?M.NODES[id].nm:id;
}
/** 학생들 기록을 판정 상태별로 모아요(화면 없이). students: [{sid, data}] */
function collect(students){
  const J=/** @type {any} */(window).HG_JUDGE,B=/** @type {any} */(window).HG_BASE;
  const out={down:[],tr:[],ok:[],q:[],cx:[],base:{}};
  const topics=B&&B.TOPICS?Object.keys(B.TOPICS):[];
  topics.forEach(id=>{out.base[id]={pass:[],fail:[],none:0}});
  (students||[]).forEach(s=>{
    const d=OB(s&&s.data),S=J?J.summary(d):{};
    Object.keys(S).forEach(l=>{
      const jd=OB(OB(d[l]).jd),row={s,l};
      if(S[l]==='down')out.down.push(Object.assign(row,{d:jd.dn||'',wb:jd.wb||''}));
      else if(S[l]==='try')out.tr.push(Object.assign(row,{d:jd.cd||'',cn:Number(jd.cn)||0,cok:Number(jd.cok)||0}));
      else if(S[l]==='ok')out.ok.push(Object.assign(row,{d:jd.okd||''}));
      else if(S[l]==='q')out.q.push(Object.assign(row,{d:jd.q||''}));
    });
    Object.keys(d).forEach(l=>{if(l[0]==='_')return;const c=OB(OB(d[l]).t3c),ks=Object.keys(c);if(!ks.length)return;   /* [T240] 🌳 복합 문제: 한 번에 · 쪼개서 */
      const r={s,l,n:0,f:0,h:0,d:''};ks.forEach(k=>{const x=OB(c[k]);r.n+=Number(x.n)||0;r.f+=Number(x.f)||0;r.h+=Number(x.h)||0;if(String(x.s||'')>r.d)r.d=String(x.s)});
      if(r.n)out.cx.push(r)});
    const bs=OB(d._base);
    topics.forEach(id=>{const b=OB(bs[id]);
      if(b.pass)out.base[id].pass.push({s,d:b.pass,t:Number(b.t)||1});
      else if(b.d)out.base[id].fail.push({s,d:b.d,ok:Number(b.ok)||0,n:Number(b.n)||0,t:Number(b.t)||1});
      else out.base[id].none++});
  });
  const byLes=(a,b)=>lesOrd(a.l)-lesOrd(b.l)||String(b.d).localeCompare(String(a.d));
  out.down.sort((a,b)=>String(b.d).localeCompare(String(a.d))||lesOrd(a.l)-lesOrd(b.l));
  out.tr.sort(byLes);out.cx.sort(byLes);out.ok.sort(byLes);out.q.sort(byLes);
  return out;
}
const md=d=>{const m=/^\d{4}-(\d\d)-(\d\d)$/.exec(String(d||''));return m?`${+m[1]}/${+m[2]}`:''};
function teacher(box,students,nm){
  if(!box)return;
  nm=typeof nm==='function'?nm:(s=>s.sid);
  const C=collect(students),n=(students||[]).length;
  const li=(r,extra)=>`<li><b>${esc(nm(r.s))}</b> · ${esc(lesNm(r.l))}${r.d?` <span class="muted">· ${md(r.d)}</span>`:''}${extra||''}</li>`;
  const sec=(title,lead,rows)=>rows.length?`<div style="margin-top:14px"><b>${title} <span class="muted">${rows.length}</span></b><div class="muted" style="font-size:14px">${lead}</div><ul style="margin:6px 0 0;padding-left:20px;line-height:1.7">${rows.join('')}</ul></div>`:'';
  const few=(a,k)=>a.length>k?a.slice(0,k).concat(`<li class="muted">… 그 밖에 ${a.length-k}건</li>`):a;
  const baseH=Object.keys(C.base).map(id=>{const b=C.base[id];
    return`<div style="margin-top:14px"><b>🌱 바탕 다지기 · ${esc(baseNm(id))}</b><div class="muted" style="font-size:14px">통과 ${b.pass.length}명 · 해 봤지만 아직 ${b.fail.length}명 · 안 해 봄 ${b.none}명</div>
      ${b.fail.length?`<ul style="margin:6px 0 0;padding-left:20px;line-height:1.7">${b.fail.map(r=>`<li><b>${esc(nm(r.s))}</b> · ${r.n}문제 중 ${r.ok}문제 한 번에 · ${r.t}번 해 봄 <span class="muted">· ${md(r.d)}</span></li>`).join('')}</ul>`:''}</div>`}).join('');
  const LD=/** @type {any} */(window).HG_LADDER,LH=LD&&typeof LD.teacherHTML==='function'?LD.teacherHTML(students,nm):'';
  const any=(LH?1:0)+C.cx.length+C.down.length+C.tr.length+C.ok.length+C.q.length+Object.keys(C.base).reduce((a,id)=>a+C.base[id].pass.length+C.base[id].fail.length,0);
  box.innerHTML=`<div class="t-head"><h2>🌱🌳 걸음 판정 <span class="muted" style="font-size:15px">${n?`학생 ${n}명`:''}</span></h2></div>
    <details class="t-info"><summary style="cursor:pointer;min-height:40px;display:flex;align-items:center;font-size:var(--fs-14);color:var(--ink-soft)">ⓘ 이 상자는?</summary><p class="muted t-lead">걸음은 '쉬웠나요?'가 아니라 푼 기록으로 오르내려요. <b>🌱로 내려간 학생</b>은 바탕을 같이 봐 주면 좋고, <b>🌳 맛보기 중</b>인 학생은 다음 날 뒤 [복습 추천]에서 3문제 중 2문제를 맞히면 확정돼요.</p></details>
    ${any?'':'<p class="muted t-empty" style="margin:0">아직 걸음이 바뀐 학생이 없어요. 한걸음 차시 마무리를 풀면 여기에 모여요.</p>'}
    ${sec('🌱 바탕 다지기가 열린 차시','한걸음에서 거듭 막혀 첫걸음으로 내려갔어요. 먼저 이야기해 볼 학생이에요.',C.down.map(r=>li(r,r.wb?` · 안내한 바탕: <b>${esc(baseNm(r.wb))}</b>`:'')))}
    ${sec('🌳 맛보기 중','당일 기준을 채우고 두걸음 문을 열었어요. 아직 확정 전이에요.',few(C.tr.map(r=>li(r,r.cn?` · 확인 ${r.cok}/${r.cn}`:'')),30))}
    ${sec('🌳 확정','며칠 뒤에도 한 번에 맞혀서 두걸음이 확정됐어요.',few(C.ok.map(r=>li(r)),30))}
    ${sec('🌿 도전할 수 있어요','기준을 채웠지만 아직 도전을 누르지 않았어요.',few(C.q.map(r=>li(r)),30))}
    ${sec('🌳 복합 문제 · 한 번에 / 쪼개서','쪼개서 풀기를 누르거나 단계로 푼 문제는 도움 받음으로 따로 세요.',few(C.cx.map(r=>`<li><b>${esc(nm(r.s))}</b> · ${esc(lesNm(r.l))} · 한 번에 ${r.f} · 쪼개서 ${r.h} <span class="muted">/ ${r.n}문제</span></li>`),30))}
    ${any?baseH:''}${LH}`;   /* [T102] 🌿 유형 익히기 계단 기록 */
}
window.HG_TJ={collect,teacher,baseNm};
})();
