/* [T100] 교사 화면 '🗺️ 우리 반 개념 지도' — 반 학생들 기록을 중1 개념 지도(js/02m-map.js) 위에 겹쳐 봐요
   칸 하나 = 개념 하나. 칸에 '흔들림'(빨강 쪽)과 '다짐'(초록 쪽) 학생 수를 붙이고, 누르면 누구인지와 그 칸의 바탕·이어지는 칸을 보여 줘요.
   읽는 것(쓰는 것 없음, 새 DB 필드 없음):
     뜻 바탕 칸(M)  _base[칸].pass → 다짐 · 해 봤는데 통과 못 함 → 흔들림
     기초 연산 칸(C) _calc[칸].stars ≥ 1 → 다짐 · 시작점 찾기에서 틀리고 별 0개 → 흔들림
     차시 칸(L)     걸음 판정 확정·도전 중·기준 채움, 또는 🌿 이상 마침 → 다짐 · 🌱로 내려감, 처음 배치 🌱 → 흔들림
     처음 배치(T99)의 '흔들린 바탕'(place.weak)도 그 칸의 흔들림으로 세요.
   교사 화면 '🙋 지금 도울 학생' 탭에서 HG_TMAP.teacher(상자, 학생들, 이름 함수)를 불러요(js/03-teacher.js 2줄 훅). */
(()=>{
'use strict';
const OB=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const W=/** @type {any} */(window);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS=()=>typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)?LESSONS:[];

/** 지도에서 보여 줄 칸: 내용이 있는 칸(뜻 바탕·기초 연산·앱 차시). 차시 칸은 차시 하나로 묶어요(정비례 p1~p3 → prop)
 * @returns {{key:string,kind:'mean'|'calc'|'les',nm:string,u:number,cells:string[]}[]} */
function cells(){
  const M=W.HG_CMAP;if(!M)return[];
  const out=[],byLes={};
  M.ids().forEach(id=>{const n=M.NODES[id];
    if(n.mean)out.push({key:id,kind:'mean',nm:W.HG_BASE&&W.HG_BASE.has(id)?W.HG_BASE.TOPICS[id].short:n.nm,u:n.u,cells:[id]});
    else if(n.calc)out.push({key:id,kind:'calc',nm:n.nm,u:n.u,cells:[id]});
    else if(n.les&&LS().some(l=>l.id===n.les)){
      if(byLes[n.les])byLes[n.les].cells.push(id);
      else{const L=LS().find(l=>l.id===n.les);byLes[n.les]={key:n.les,kind:'les',nm:L?L.title:n.les,u:n.u,cells:[id]};out.push(byLes[n.les])}}
  });
  return out;
}
/** 한 학생의 칸 상태: {key: 'weak'|'ok'} (기록이 없는 칸은 빠져요) */
function stateOf(d){
  d=OB(d);const st={},J=W.HG_JUDGE,S=J?J.summary(d):{};
  const bs=OB(d._base),cs=OB(d._calc),dr=OB(OB(d._calcDiag).res);
  Object.keys(bs).forEach(id=>{const b=OB(bs[id]);if(b.pass)st[id]='ok';else if(b.d)st[id]='weak'});
  Object.keys(cs).forEach(id=>{if(Number(OB(cs[id]).stars)>=1)st[id]='ok'});
  Object.keys(dr).forEach(id=>{if(dr[id]===false&&!st[id])st[id]='weak'});
  LS().forEach(L=>{const p=OB(d[L.id]),pl=OB(p.place),s=S[L.id];
    if(s==='down'||(pl.tr===1&&!(Number(p.trackDone)>=1)))st[L.id]='weak';
    else if(s==='ok'||s==='try'||s==='q'||Number(p.trackDone)>=2)st[L.id]='ok';
    if(pl.weak&&st[pl.weak]!=='ok')st[pl.weak]='weak';
    const jd=OB(p.jd);if(s==='down'&&jd.wb&&st[jd.wb]!=='ok')st[jd.wb]='weak';
  });
  return st;
}
/** 반 전체를 모아요(화면 없이). students: [{sid, data}] → {key: {weak:[s], ok:[s]}} */
function collect(students){
  const out={};
  cells().forEach(c=>{out[c.key]={weak:[],ok:[]}});
  (students||[]).forEach(s=>{const st=stateOf(s&&s.data);Object.keys(st).forEach(k=>{if(out[k])out[k][st[k]].push(s)})});
  return out;
}
/** 칸 색: 흔들림이 3명 이상이거나 기록 있는 학생의 1/4 이상 → 'hot', 1명 이상 → 'warm', 다짐만 → 'ok', 기록 없음 → '' */
function tone(c,n){const w=c.weak.length,o=c.ok.length;if(!w&&!o)return'';if(w>=3||(w&&w*4>=Math.max(n,w+o)))return'hot';if(w)return'warm';return'ok'}
/** 칸의 바탕(개념 지도 연결)과 이 칸에 기대는 칸: 보여 주는 칸 단위로 */
function links(key){
  const M=W.HG_CMAP,all=cells(),own=all.find(c=>c.key===key);if(!M||!own)return{pre:[],next:[]};
  const keyOf=id=>{const c=all.find(x=>x.cells.includes(id));return c?c.key:''};
  const pre=new Set(),next=new Set();
  own.cells.forEach(id=>{M.NODES[id].pre.forEach(p=>{const k=keyOf(p);if(k&&k!==key)pre.add(k)})});
  M.ids().forEach(id=>{if(M.NODES[id].pre.some(p=>own.cells.includes(p))){const k=keyOf(id);if(k&&k!==key)next.add(k)}});
  return{pre:[...pre],next:[...next]};
}
function teacher(box,students,nm){
  if(!box)return;
  nm=typeof nm==='function'?nm:(s=>s.sid);
  const M=W.HG_CMAP,all=cells(),C=collect(students),n=(students||[]).length;
  if(!M||!all.length){box.innerHTML='';return}
  const KIND={mean:'뜻',calc:'계산',les:'차시'};
  const TC={hot:'background:var(--bad-soft);border-color:var(--bad)',warm:'background:var(--hi-soft);border-color:var(--ask)',ok:'background:var(--ok-soft);border-color:var(--ok)','':'background:var(--card);border-color:var(--line);color:var(--ink-soft)'};
  const chip=c=>{const x=C[c.key],t=tone(x,n);
    return`<button type="button" class="tm-chip" data-k="${esc(c.key)}" style="display:inline-flex;flex-direction:column;align-items:flex-start;gap:2px;margin:4px;padding:6px 10px;border:2px solid;border-radius:var(--r-xs);font:inherit;text-align:left;cursor:pointer;${TC[t]}">
      <span style="font-size:12px" class="muted">${KIND[c.kind]}</span><b style="font-size:15px">${esc(c.nm)}</b><span style="font-size:13px">${x.weak.length?`⚠ ${x.weak.length}`:''}${x.weak.length&&x.ok.length?' · ':''}${x.ok.length?`✓ ${x.ok.length}`:''}${!x.weak.length&&!x.ok.length?'기록 없음':''}</span></button>`};
  /* [T185] 화면 규칙 4: 기록 없는 칸은 접어 둬요(펴면 지금처럼 단원별 전체 지도). 반 전체에 기록이 없으면 한 줄만 */
  const has=c=>C[c.key].weak.length||C[c.key].ok.length,on=all.filter(has);
  if(!on.length){box.innerHTML=`<div class="t-head"><h2>🗺️ 우리 반 개념 지도 <span class="muted" style="font-size:15px">${n?`학생 ${n}명`:''}</span></h2></div><p class="muted t-lead" style="margin:0">아직 지도에 올릴 기록이 없어요. 학생들이 바탕 다지기 · 기초 연산 · 차시를 하면 칸이 생겨요.</p>`;return}
  const group=list=>M.UNITS.map((u,i)=>({u,i,cs:list.filter(c=>c.u===i)})).filter(g=>g.cs.length);
  const units=group(on),rest=all.length-on.length;
  const hot=all.filter(c=>tone(C[c.key],n)==='hot').sort((a,b)=>C[b.key].weak.length-C[a.key].weak.length);
  box.innerHTML=`<div class="t-head"><h2>🗺️ 우리 반 개념 지도 <span class="muted" style="font-size:15px">${n?`학생 ${n}명`:''}</span></h2></div>
    <details class="t-info"><summary style="cursor:pointer;min-height:40px;display:flex;align-items:center;font-size:var(--fs-14);color:var(--ink-soft)">ⓘ 이 상자는?</summary><p class="muted t-lead">칸 하나가 개념 하나예요. <b>⚠ 흔들림</b>(통과 못 함·🌱로 내려감·내 걸음 찾기에서 흔들림)과 <b>✓ 다짐</b> 학생 수를 겹쳐 봤어요. 칸을 누르면 누구인지, 그 칸의 바탕과 이어지는 칸이 보여요.</p></details>
    ${hot.length?`<p style="margin:0 0 6px"><b>먼저 볼 칸</b> ${hot.slice(0,4).map(c=>`<span class="chip">${esc(c.nm)} ⚠ ${C[c.key].weak.length}</span>`).join(' ')}</p>`:''}
    ${units.map(g=>`<div style="margin-top:10px"><div class="muted" style="font-size:14px;font-weight:700">${esc(g.u)}</div><div>${g.cs.map(chip).join('')}</div></div>`).join('')}
    ${rest?`<details style="margin-top:10px"><summary style="cursor:pointer;min-height:40px;display:flex;align-items:center;font-weight:700">전체 지도 보기 (기록 없는 칸 ${rest}개 포함) ▾</summary>${group(all).map(g=>`<div style="margin-top:10px"><div class="muted" style="font-size:14px;font-weight:700">${esc(g.u)}</div><div>${g.cs.map(chip).join('')}</div></div>`).join('')}</details>`:''}
    <div class="tm-detail" style="margin-top:12px"></div>
    <p class="muted" style="font-size:13px;margin:10px 0 0">색: <span style="${TC.hot};border:2px solid;padding:0 6px;border-radius:var(--r-xs)">흔들림 많음</span> <span style="${TC.warm};border:2px solid;padding:0 6px;border-radius:var(--r-xs)">흔들림 있음</span> <span style="${TC.ok};border:2px solid;padding:0 6px;border-radius:var(--r-xs)">다짐</span> · 지도 연결은 「중1 개념 지도」 초안이에요.</p>`;
  const det=/** @type {any} */(box.querySelector('.tm-detail'));
  box.querySelectorAll('.tm-chip').forEach(b=>{/** @type {any} */(b).onclick=()=>{
    const k=/** @type {any} */(b).dataset.k,c=all.find(x=>x.key===k),x=C[k],L=links(k),nmOf=kk=>(all.find(z=>z.key===kk)||{nm:kk}).nm;
    box.querySelectorAll('.tm-chip').forEach(o=>{const ok=/** @type {any} */(o).dataset.k;/** @type {any} */(o).style.outline=ok===k?'3px solid var(--ink)':L.pre.includes(ok)?'3px dashed var(--accent)':L.next.includes(ok)?'3px dotted var(--ask)':''});
    const names=a=>a.length?a.map(s=>`<b>${esc(nm(s))}</b>`).join(', '):'<span class="muted">없음</span>';
    det.innerHTML=`<div class="card" style="padding:12px;border:1px solid var(--line)"><b>${esc(c.nm)}</b> <span class="muted">(${KIND[c.kind]})</span>
      <div style="margin-top:6px">⚠ 흔들림 ${x.weak.length}명: ${names(x.weak)}</div><div>✓ 다짐 ${x.ok.length}명</div>
      <div class="muted" style="margin-top:6px;font-size:14px">바탕(파란 점선): ${L.pre.length?L.pre.map(nmOf).map(esc).join(', '):'없음'} · 이어지는 칸(주황 점): ${L.next.length?L.next.map(nmOf).map(esc).join(', '):'없음'}</div>
      ${c.kind!=='les'?`<p style="margin:8px 0 0"><a class="t-mini" href="${c.kind==='mean'?'#base-':'#calc-'}${esc(k)}">학생 화면으로 열어 보기</a></p>`:`<p style="margin:8px 0 0"><a class="t-mini" href="#${esc(k)}">차시 열어 보기</a></p>`}</div>`;
  }});
}
W.HG_TMAP={cells,stateOf,collect,tone,links,teacher};
})();
