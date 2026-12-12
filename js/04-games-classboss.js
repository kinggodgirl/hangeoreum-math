/* ───────── 게임: 우리 반 보스전(viewBoss·viewBossView) (T79에서 나눔) ───────── */
/* 우리 반 보스전: 반 친구들이 이번 주에 받은 포인트의 합 = 보스에게 준 데미지 */
const BOSSES=[{id:'golem',nm:'큐브 골렘',mesh:'cube',c:'#a3adbf'},{id:'sphinx',nm:'피라미드 스핑크스',mesh:'y4',c:'#e9c46a'},{id:'turtle',nm:'육각기둥 거북',mesh:'p6',c:'#7cc6a4'},
  {id:'witch',nm:'정팔면체 마녀',mesh:'oct',c:'#b8a1ff'},{id:'drake',nm:'정십이면체 드래곤',mesh:'dod',c:'#ff8f7a'},{id:'king',nm:'정이십면체 대왕',mesh:'ico',c:'#6fb4ff'}];
const weekNo=ws=>Math.floor(Date.parse(ws+'T00:00:00Z')/864e5/7);
function bossPlan(st){const H=Math.max(50,NUM(st.per_student)*Math.max(NUM(st.members),5)),wi=weekNo(st.week_start)||0,dmg=NUM(st.damage),stages=[];let thr=0;
  for(let k=0;k<6;k++){const hp=Math.round(H*(1+0.5*k)/10)*10;stages.push({k,hp,boss:BOSSES[(wi+k)%BOSSES.length],start:thr,end:thr+hp});thr+=hp}
  return{stages,dmg,cur:stages.find(s=>dmg<s.end)||null,defeated:stages.filter(s=>dmg>=s.end)}}
function bossSVG(b,size,yaw){const cx=size/2,cy=size*0.54,r=size*0.33,u=r/40;const{svg}=solidSVG(avMesh(b.mesh),{yaw,pitch:0.3,cx,cy,r,color:b.c,sw:Math.max(1.3,size/60)});
  return`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><ellipse cx="${cx}" cy="${(cy+r*1.1).toFixed(1)}" rx="${(r*0.9).toFixed(1)}" ry="${(r*0.14).toFixed(1)}" fill="rgba(29,38,64,.14)"/>${svg}${faceSVG(null,cx,cy+r*0.04,u,true)}</svg>`}
const winSVG=()=>`<svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true"><path d="M70 40h80v40a40 40 0 0 1-80 0z" fill="#ffd23f" stroke="#1d2640" stroke-width="4" stroke-linejoin="round"/><path d="M70 52H48a22 22 0 0 0 22 30M150 52h22a22 22 0 0 1-22 30" fill="none" stroke="#1d2640" stroke-width="4"/><path d="M100 118h20v26h-20z" fill="#ffd23f" stroke="#1d2640" stroke-width="4"/><rect x="76" y="144" width="68" height="18" rx="4" fill="#1d2640"/><path d="M110 56l5 10 11 1.6-8 7.8 2 11-10-5.3-10 5.3 2-11-8-7.8 11-1.6z" fill="#fff"/></svg>`;
const GAME={st:null,off:false,at:0,busy:false,ptsT:null};
const isMissingFn=e=>!!e&&(e.status===404||/Could not find the function|PGRST202|알 수 없는 요청/.test(e.message||''));
const ptsKey=()=>'hangeoreum-pts:'+(AUTH?AUTH.sid:'');
function queuePts(n){if(!isStudent()||!(n>0))return;const P=OBJ(lsGet(ptsKey(),{})),d=today();P[d]=NUM(P[d])+n;lsSet(ptsKey(),P);clearTimeout(GAME.ptsT);GAME.ptsT=setTimeout(flushPts,1200)}
let ptsBusy=false;
async function flushPts(){if(!isStudent()||ptsBusy||GAME.off)return;ptsBusy=true;const key=ptsKey();let sent=false;
  try{let P=OBJ(lsGet(key,{}));const cut=addDays(today(),-3);
    for(const d of Object.keys(P).sort()){if(d<cut){delete P[d];lsSet(key,P);continue}
      while(NUM(P[d])>0){const n=Math.min(NUM(P[d]),200);await API.call('hg_add_points',{p_token:AUTH.token,p_pts:n,p_day:d});sent=true;P=OBJ(lsGet(key,{}));P[d]=Math.max(0,NUM(P[d])-n);if(!P[d])delete P[d];lsSet(key,P)}}}
  catch(e){if(isMissingFn(e)){GAME.off=true;renderBossBits()}else if(isAuthErr(e))authExpired()}
  finally{ptsBusy=false;if(sent&&($('#bossCard')||$('#bossHost')))loadClass(true)}}
async function loadClass(force){if(!isStudent()||GAME.off)return null;if(GAME.busy)return GAME.st;if(!force&&GAME.st&&Date.now()-GAME.at<15000){renderBossBits();return GAME.st}GAME.busy=true;
  try{const st=await API.call('hg_class_status',{p_token:AUTH.token});if(!isStudent())return null;GAME.st=st;GAME.at=Date.now();bossRewards(st);return st}
  catch(e){if(isMissingFn(e))GAME.off=true;else if(isAuthErr(e))authExpired();return null}
  finally{GAME.busy=false;renderBossBits()}}
function bossRewards(st){if(!st||!(NUM(st.my)>0))return;bossPlan(st).defeated.forEach(s=>{const n=10+5*s.k;if(award(n,'boss:'+st.week_start+':'+s.k)){bump('boss');setTimeout(()=>celebrate(`우리 반이 ${josa(s.boss.nm,'을','를')} 물리쳤어요! 보너스 +${n}`),400)}})}
const offHTML=()=>`<div class="g-head"><b class="t">우리 반 보스전</b></div><p class="muted" style="margin:6px 0 0">선생님이 서버에 게임 설정을 추가하면 열려요.</p>`;
/* 우리 반 보스전은 잠시 숨겨 둬요(나중에 보완해서 다시 열기: true로). 포인트 집계·교사 크게 띄우기는 그대로 동작 */
const CLASS_BOSS_ON=false;
function bossCardHTML(){if(CLASS_BOSS_ON)return bossCardBase()+raidStripHTML();const b=raidBoss();
  return`<div class="g-head"><b class="t">오늘의 보스 도전</b><span class="k">이번 주 보스</span></div><div class="boss-mini"><div class="bm-pic">${bossSVG(b,90,0.5)}</div><div class="bm-info"><b>${esc(b.nm)}</b><small>문제 폭탄을 풀어 터뜨리고 보물상자를 열어요</small></div></div>${raidStripHTML(true)}`}
function bossCardBase(){
  if(!isStudent())return`<div class="g-head"><b class="t">우리 반 보스전</b></div><p style="margin:6px 0 12px">로그인하면 반 친구들과 함께 이번 주 보스를 물리쳐요. 내가 받은 포인트만큼 보스에게 데미지가 들어가요.</p><a class="btn" href="#login">로그인하기</a>`;
  if(GAME.off)return offHTML();
  const st=GAME.st;if(!st)return`<div class="g-head"><b class="t">우리 반 보스전</b></div><p class="muted">불러오는 중…</p>`;
  const pl=bossPlan(st),c=pl.cur;
  if(!c)return`<div class="g-head"><b class="t">우리 반 보스전</b><span class="k">${st.grade}학년 ${st.klass}반</span></div><div class="boss-mini"><div class="bm-pic">${winSVG().replace('width="220" height="220"','width="84" height="84"')}</div><div class="bm-info"><b>이번 주 보스를 모두 물리쳤어요!</b><small>참여 ${NUM(st.active)}/${NUM(st.members)}명 · 내 데미지 <span class="rm">${NUM(st.my)}</span></small></div></div><a class="btn primary" href="#boss">보스전 보기 →</a>`;
  const left=c.end-pl.dmg,pct=Math.max(0,Math.min(100,left/c.hp*100));
  return`<div class="g-head"><b class="t">우리 반 보스전</b><span class="k">${st.grade}학년 ${st.klass}반 · 이번 주 ${c.k+1}단계</span></div>
   <div class="boss-mini"><div class="bm-pic">${bossSVG(c.boss,90,0.5)}</div><div class="bm-info"><b>${c.boss.nm}</b><div class="hpbar"><i style="width:${pct.toFixed(1)}%"></i></div><small>체력 <span class="rm">${left}</span> / ${c.hp} · 참여 ${NUM(st.active)}/${NUM(st.members)}명 · 내 데미지 <span class="rm">${NUM(st.my)}</span></small></div></div>
   <a class="btn primary" href="#boss">보스전 보기 →</a>`}
const wkLabel=w=>{const d=new Date(w+'T00:00:00');return`${d.getMonth()+1}월 ${d.getDate()}일부터 한 주`};
function trophyHTML(st){const W=Array.isArray(st.weeks)?st.weeks:[];
  const rows=W.map(w=>({w:w.w,list:bossPlan(Object.assign({},st,{week_start:w.w,damage:w.damage})).defeated})).filter(r=>r.list.length);
  return`<div class="card panel"><h2>우리 반 트로피</h2>${rows.length?`<div class="trophies">${rows.map(r=>`<div class="tro"><small>${wkLabel(r.w)}</small><span>${r.list.map(s=>`<span class="tro-b" title="${s.boss.nm}">${bossSVG(s.boss,44,0.5)}</span>`).join('')}</span></div>`).join('')}</div>`:'<p class="muted" style="margin-bottom:0">지난 8주 동안 물리친 보스가 여기에 모여요.</p>'}</div>`}
function weekBarsHTML(st){const dayN=['월','화','수','목','금','토','일'],days=Array.isArray(st.days)?st.days.map(NUM):[0,0,0,0,0,0,0],mx=Math.max(10,...days),ti=Math.round((Date.parse(st.today+'T00:00:00Z')-Date.parse(st.week_start+'T00:00:00Z'))/864e5);
  return days.map((v,i)=>`<div class="wb ${i===ti?'today':''}"><span class="bar"><i style="height:${Math.round(v/mx*100)}%"></i></span><small>${dayN[i]}</small><small class="rm">${v||''}</small></div>`).join('')}
function renderBossPage(host,st,opt={}){host._st=st;const pl=bossPlan(st),c=pl.cur,big=!!opt.big;const left=c?c.end-pl.dmg:0,pct=c?Math.max(0,Math.min(100,left/c.hp*100)):0;
  host.innerHTML=`<div class="card panel arena-card ${big?'big':''}">
   <div class="arena-top"><span class="stage-tag">${c?`이번 주 보스 · 강함 ${c.k+1}`:'이번 주 완전 승리'}</span><span class="muted">${st.grade}학년 ${st.klass}반 · 보스는 매주 월요일에 새로 나타나요</span></div>
   <div class="arena"><div class="boss-pic"></div><div class="dmg-layer"></div>${opt.teacher?'':`<div class="arena-me" title="내 캐릭터">${avatarThumb(myEq(),big?110:86)}<small>나</small></div>`}</div>
   <h2 class="boss-name">${c?c.boss.nm:'이번 주 보스를 모두 물리쳤어요!'}</h2>
   ${c?`<div class="hpbar big" role="img" aria-label="보스 체력 ${left} / ${c.hp}"><i style="width:${pct.toFixed(1)}%"></i><span class="hpt">체력 <b class="rm hpl">${left}</b> / ${c.hp}</span></div>`:''}
   <div class="arena-stats"><div class="stat"><small>이번 주 우리 반 데미지</small><b class="rm aDmg">${pl.dmg}</b></div><div class="stat"><small>참여한 친구</small><b class="aAct">${NUM(st.active)}/${NUM(st.members)}명</b></div>${opt.teacher?'':`<div class="stat"><small>내가 준 데미지</small><b class="rm aMy">${NUM(st.my)}</b></div>`}</div>
   <div class="roadmap" aria-label="이번 주 보스 순서">${pl.stages.map(s=>`<span class="rd ${pl.dmg>=s.end?'down':c&&s.k===c.k?'cur':''}"><span class="rdp">${bossSVG(s.boss,big?64:46,0.5)}</span><small>${s.k+1}단계</small>${pl.dmg>=s.end?'<i>격파</i>':''}</span>`).join('')}</div>
   <div class="wbars" aria-label="요일별 우리 반 데미지">${weekBarsHTML(st)}</div></div>
  ${opt.teacher?'':`<div class="card panel"><h2>데미지를 주는 방법</h2><p style="margin-top:0">포인트를 받으면 <b>그만큼 보스에게 데미지</b>가 들어가요. 정답보다 <b>끝까지 해 보는 것</b>에 포인트를 더 많이 줘요.</p>
    <div class="dmg-ways"><span>단계 문제 끝까지 <b class="rm">10</b></span><span>연습 문제 <b class="rm">1~5</b></span><span>오늘의 계산 <b class="rm">5+</b></span><span>오늘의 길잡이 한 줄 <b class="rm">3</b> · 다 하면 <b class="rm">+10</b></span><span>탐구 활동 <b class="rm">2~5</b></span><span>개념 처음 읽기 <b class="rm">5</b></span></div>
    <p class="muted" style="margin-bottom:0">우리 반이 보스를 물리치면, 이번 주에 한 번이라도 데미지를 준 친구 모두 보너스 포인트를 받아요.</p></div>`}
  ${trophyHTML(st)}`;
  const pic=$('.boss-pic',host);if(c)mountSpin(pic,y=>bossSVG(c.boss,big?330:240,y),{speed:0.5});else pic.innerHTML=winSVG()}
function hitFx(host,n){const pic=$('.boss-pic',host),lay=$('.dmg-layer',host);
  if(pic&&!reduced){pic.classList.remove('hit');void pic.offsetWidth;pic.classList.add('hit');setTimeout(()=>pic.classList.remove('hit'),500)}
  if(lay){const d=el(`<span class="dmg">-${n}</span>`);d.style.left=(28+Math.random()*44)+'%';d.style.top=(20+Math.random()*30)+'%';lay.appendChild(d);setTimeout(()=>d.remove(),1300)}}
function defeatFx(host,cur){const pic=$('.boss-pic',host);if(pic)pic.classList.add('down');const ar=$('.arena',host);if(ar)ar.appendChild(el('<span class="stamp">격파!</span>'));celebrate(cur?`${josa(cur.boss.nm,'을','를')} 물리쳤어요!`:'')}
function updateBossPage(host,st,opt={}){const old=host._st;if(!old||old.week_start!==st.week_start){renderBossPage(host,st,opt);return}
  const a=bossPlan(old),b=bossPlan(st),ka=a.cur?a.cur.k:6,kb=b.cur?b.cur.k:6;host._st=st;
  if(kb!==ka){if(kb>ka){defeatFx(host,a.cur);setTimeout(()=>{if(host.isConnected)renderBossPage(host,host._st,opt)},1800)}else renderBossPage(host,st,opt);return}
  if(b.cur){const left=b.cur.end-b.dmg,i=$('.hpbar i',host),L=$('.hpl',host);if(i)i.style.width=Math.max(0,Math.min(100,left/b.cur.hp*100)).toFixed(1)+'%';if(L)L.textContent=left}
  const set=(s,v)=>{const e=$(s,host);if(e)e.textContent=v};set('.aDmg',b.dmg);set('.aAct',`${NUM(st.active)}/${NUM(st.members)}명`);set('.aMy',NUM(st.my));
  const wb=$('.wbars',host);if(wb)wb.innerHTML=weekBarsHTML(st);
  if(b.dmg>a.dmg)hitFx(host,b.dmg-a.dmg)}
function renderBossBits(){const c=$('#bossCard');if(c)c.innerHTML=bossCardHTML();
  const h=$('#bossHost');if(!h||location.hash!=='#boss')return;
  if(GAME.off){h._st=null;h.innerHTML=`<div class="card panel">${offHTML()}</div>`;return}
  if(GAME.st){if(h._st)updateBossPage(h,GAME.st,{});else renderBossPage(h,GAME.st,{})}}
function viewBoss(){crumbs.innerHTML=`<span class="sep">›</span><span>보스전</span>`;
  app.innerHTML=`<div class="unit-head"><div><h1>보스전</h1><p>보스가 던지는 문제 폭탄을 풀어서 터뜨려요. 빠르고 정확해야 이길 수 있어요!</p></div></div><div id="raidHost"></div>${CLASS_BOSS_ON?'<h2 class="raid-sub">우리 반 보스전</h2><div id="bossHost"></div>':''}`;
  raidLobby($('#raidHost',app));if(!CLASS_BOSS_ON)return;
  const h=$('#bossHost',app);
  if(!isStudent()){h.innerHTML=`<div class="card panel"><p style="margin-top:0">로그인하면 우리 반 친구들과 함께 보스전에 참여해요.</p><a class="btn primary" href="#login">로그인하기</a></div>`;return}
  if(GAME.off){h.innerHTML=`<div class="card panel">${offHTML()}</div>`;return}
  h.innerHTML='<div class="card panel"><p class="muted" style="margin:0">불러오는 중…</p></div>';
  if(GAME.st)renderBossPage(h,GAME.st,{});loadClass(true);
  const timer=setInterval(()=>{if(!h.isConnected){clearInterval(timer);return}if(document.visibilityState==='visible')loadClass(true)},10000)}
/* 교사: 보스전 크게 띄우기 (수업 화면) */
function viewBossView(g,k){crumbs.innerHTML=`<span class="sep">›</span><a href="#teacher">교사 화면</a><span class="sep">›</span><span>${g}학년 ${k}반 보스전</span>`;
  if(!tTok()){app.innerHTML=`<div class="login-wrap">${demoBanner()}<div class="card panel login-card"><h1 style="font-size:28px">보스전 크게 띄우기</h1><p class="muted">교사 로그인이 필요해요.</p>${teacherForm()}</div></div>`;wireTeacherForm(app,()=>viewBossView(g,k));return}
  app.innerHTML=`<div class="bv-bar"><a class="btn ghost" href="#teacher">← 교사 화면</a><button type="button" class="btn ghost bvFull">전체 화면</button><span class="muted">8초마다 새로 고쳐요 · 학생 이름과 순위는 보이지 않아요</span></div><div id="bvHost"></div>`;
  $('.bvFull',app).onclick=()=>{const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;if(f)f.call(d)};
  const host=$('#bvHost',app);host.innerHTML='<div class="card panel"><p class="muted" style="margin:0">불러오는 중…</p></div>';
  const fetcher=()=>API.call('hg_t_class_status',{p_token:tTok(),p_grade:g,p_klass:k}).catch(e=>{if(isAuthErr(e)){tSet(null);viewBossView(g,k)}else if(isMissingFn(e))host.innerHTML=`<div class="card panel">${gameSqlHelp()}</div>`;else toast(e.message);return null});
  (async()=>{const st=await fetcher();if(!st||!host.isConnected)return;renderBossPage(host,st,{teacher:true,big:true});
    const timer=setInterval(async()=>{if(!host.isConnected){clearInterval(timer);return}if(document.visibilityState!=='visible')return;const s2=await fetcher();if(s2&&host.isConnected)updateBossPage(host,s2,{teacher:true,big:true})},8000)})()}
const liveSqlHelp=()=>`<p style="margin:0">도움 요청과 학생 현황을 쓰려면 Supabase 대시보드의 <b>SQL Editor</b>에서 <code>supabase/live.sql</code> 내용을 붙여 넣고 한 번 실행해 주세요. (학생 기록은 지워지지 않아요)</p>`;
const gameSqlHelp=()=>`<p style="margin:0">보스전을 열려면 Supabase 대시보드의 <b>SQL Editor</b>에서 <code>supabase/game.sql</code> 내용을 붙여 넣고 한 번 실행해 주세요. 학생 기록은 그대로 남아요.</p>`;


