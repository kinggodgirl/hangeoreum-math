/* ───────── 기록 맞추기(이 기기 ↔ 서버)·로그인 화면(viewLogin) (T79에서 나눔) ───────── */
/* base = 이 기기가 마지막으로 서버와 맞춘 기록의 버전(_ts).
   이 기기의 _ts ≠ base → 아직 올리지 않은 변경이 있음. 서버의 _ts ≠ base → 다른 기기에서 바뀜. 둘 다면 합친다. */
const baseKey=()=>'hangeoreum-base:'+(AUTH?AUTH.sid:'');
const getBase=()=>+lsGet(baseKey(),0)||0;
const setBase=(v,d)=>{lsSet(baseKey(),+v||0);lsSet(baseKey()+':pts',(d&&d._me&&+d._me.pts)||0)};
const getBasePts=()=>+lsGet(baseKey()+':pts',0)||0;
const localDirty=()=>isStudent()&&(+DB._ts||0)!==getBase();
const STALE_MS=2*60*1000;
function mergeVal(x,y){if(x===undefined||x===null)return y;if(y===undefined||y===null)return x;
  if(typeof x==='boolean'&&typeof y==='boolean')return x||y;
  if(typeof x==='number'&&typeof y==='number')return Math.max(x,y);
  if(typeof x==='string'&&typeof y==='string')return x>y?x:y;
  if(Array.isArray(x)||Array.isArray(y))return y;
  if(typeof x==='object'&&typeof y==='object'){const o={};new Set([...Object.keys(x),...Object.keys(y)]).forEach(k=>{o[k]=mergeVal(x[k],y[k])});return o}
  return y}
function mergeDB(L,S){L=L||{};S=S||{};const out={},newer=(+L._ts||0)>(+S._ts||0)?L:S;
  new Set([...Object.keys(L),...Object.keys(S)]).forEach(k=>{const a=L[k],b=S[k];
    if(a===undefined){out[k]=b;return}if(b===undefined){out[k]=a;return}
    if(k==='_ts'||k==='_last'){out[k]=newer[k];return}
    if(k==='_shop'&&a&&b){const o=mergeVal(a,b);o.eq=(newer[k]&&newer[k].eq)||o.eq;out[k]=o;return}
    if(k==='_rev'){const m=new Map();[...(Array.isArray(b)?b:[]),...(Array.isArray(a)?a:[])].forEach(x=>{if(!x||typeof x!=='object')return;const id=x.g+'|'+x.seed,o=m.get(id);
      if(!o||(x.stage||0)>(o.stage||0)||((x.stage||0)===(o.stage||0)&&String(x.due)>String(o.due)))m.set(id,x)});out[k]=[...m.values()];return}
    if(k==='_drill'){const o=mergeVal(a,b);const bs=[a&&a.best,b&&b.best].filter(v=>typeof v==='number');if(bs.length)o.best=Math.min(...bs);out[k]=o;return}
    if(k==='_me'&&a&&b){const o=mergeVal(a,b);const la=a.last||'',lb=b.last||'';o.streak=(la===lb?Math.max(a.streak||0,b.streak||0):(la>lb?a.streak:b.streak))||0;
      if(Array.isArray(a.days)||Array.isArray(b.days))o.days=[...new Set([...(Array.isArray(a.days)?a.days:[]),...(Array.isArray(b.days)?b.days:[])])].filter(x=>typeof x==='string').sort().slice(-14);
      if(a.badges&&b.badges){o.badges={};new Set([...Object.keys(a.badges),...Object.keys(b.badges)]).forEach(x=>{o.badges[x]=[a.badges[x],b.badges[x]].filter(Boolean).sort()[0]})}
      out[k]=o;return}
    if(a&&b&&typeof a==='object'&&typeof b==='object'&&(a.prac||b.prac)){const o=mergeVal(Object.assign({},a,{prac:null}),Object.assign({},b,{prac:null}));
      o.prac=!a.prac?b.prac:!b.prac?a.prac:((a.prac.solved||0)>=(b.prac.solved||0)?a.prac:b.prac);out[k]=o;return}
    out[k]=mergeVal(a,b)});
  return out}
function schedulePush(ms){clearTimeout(SYNC.timer);SYNC.timer=setTimeout(()=>pushDB(),ms)}
async function pushDB(keepalive){if(!isStudent()||SYNC.busy||!localDirty())return;SYNC.busy=true;
  try{if(!keepalive&&Date.now()-SYNC.contact>STALE_MS){if(!await pullDB(true))return;if(!localDirty())return}
    const snap=JSON.parse(JSON.stringify(DB));
    await API.call('hg_save_progress',{p_token:AUTH.token,p_data:snap},{keepalive});
    setBase(snap._ts,snap);SYNC.contact=Date.now();SYNC.last=new Date();SYNC.err=null;flushOutbox()}
  catch(e){SYNC.err=e.message;if(isAuthErr(e))authExpired()}
  finally{SYNC.busy=false;updateWho();if(isStudent()&&!SYNC.err&&localDirty())schedulePush(1500)}}
function refreshAfterPull(){updatePill();route(true)}  /* 화면이 예전 기록 객체를 붙잡고 있지 않게 다시 그린다 */
async function pullDB(fromPush){if(!isStudent())return false;if(!fromPush&&(SYNC.busy||SYNC.pulling))return false;SYNC.pulling=true;
  try{const r=await API.call('hg_get_progress',{p_token:AUTH.token});const srv=(r&&r.data&&typeof r.data==='object'&&!Array.isArray(r.data))?r.data:{};
    if(!isStudent())return false;
    const st=+srv._ts||0;SYNC.contact=Date.now();SYNC.err=null;if(!SYNC.last)SYNC.last=new Date();
    if(st!==getBase()){
      if(!localDirty())DB=srv;
      else{const gained=Math.max(0,((DB._me&&+DB._me.pts)||0)-getBasePts());DB=mergeDB(DB,srv);
        if(DB._me)DB._me.pts=((srv._me&&+srv._me.pts)||0)+gained;DB._ts=Date.now()}
      lsSet(storeKey(),DB);setBase(st,srv);refreshAfterPull()}
    if(!fromPush&&localDirty())schedulePush(300);
    flushOutbox();return true}
  catch(e){SYNC.err=e.message;if(isAuthErr(e))authExpired();return false}
  finally{SYNC.pulling=false;updateWho()}}
async function settleSync(){for(let i=0;i<60&&(SYNC.busy||SYNC.pulling);i++)await sleep(100);if(localDirty())await pushDB()}
const obKey=()=>'hangeoreum-outbox:'+(AUTH?AUTH.sid:'');
function logAttempt(o){if(!isStudent())return;const item={p_lesson:o.lesson,p_kind:o.kind,p_good:!!o.good,p_wrongs:o.wrongs||0,p_mode:o.mode||null,p_gen:o.gen||null,p_seed:o.seed??null,p_ptype:o.ptype||null,p_step_wrongs:o.stepWrongs||null,p_revealed:o.revealed||null};
  const ob=lsGet(obKey(),[]);ob.push(item);lsSet(obKey(),ob.slice(-300));flushOutbox()}
let obBusy=false;
async function flushOutbox(){if(!isStudent()||obBusy)return;const key=obKey();let ob=lsGet(key,[]);if(!ob.length)return;obBusy=true;
  try{while(ob.length){try{await API.call('hg_log_attempt',Object.assign({p_token:AUTH.token},ob[0]))}catch(e){if(e.net||isAuthErr(e))throw e}ob.shift();lsSet(key,ob)}}
  catch(e){if(isAuthErr(e))authExpired()}finally{obBusy=false}}
function authExpired(){if(!isStudent())return;clearTimeout(SYNC.timer);AUTH=null;try{localStorage.removeItem(AUTH_KEY)}catch(e){}loadDB();updatePill();updateWho();toast('로그인이 끝났어요. 다시 로그인해 주세요.')}
async function studentLogin(sid,pin){const r=await API.call('hg_login',{p_sid:sid,p_pin:pin});if(!r||!r.ok)return r||{ok:false,msg:'로그인하지 못했어요.'};
  AUTH={role:'student',token:r.token,sid:r.sid,grade:r.grade,klass:r.klass,num:r.num};lsSet(AUTH_KEY,AUTH);loadDB();SYNC.last=null;SYNC.err=null;SYNC.contact=0;GAME.st=null;GAME.off=false;markActive();updatePill();updateWho();await pullDB();return r}
async function studentLogout(){if(!isStudent())return true;clearTimeout(SYNC.timer);clearTimeout(GAME.ptsT);await flushPts();await settleSync();await flushOutbox();
  const ok=!localDirty()&&!lsGet(obKey(),[]).length;if(!Object.keys(OBJ(lsGet(ptsKey(),{}))).length)try{localStorage.removeItem(ptsKey())}catch(e){}API.call('hg_logout',{p_token:AUTH.token}).catch(()=>{});
  if(ok){try{[storeKey(),baseKey(),baseKey()+':pts',obKey(),bbLedKey()].forEach(k=>localStorage.removeItem(k))}catch(e){}}  /* 함께 쓰는 기기에 기록을 남기지 않기 (서버에 다 저장된 경우만) */
  AUTH=null;SYNC.err=null;GAME.st=null;try{localStorage.removeItem(AUTH_KEY)}catch(e){}loadDB();updatePill();updateWho();
  if(!ok)toast('인터넷이 연결되지 않아 아직 못 올린 기록은 이 기기에 남겨 두었어요. 다음에 이 기기로 로그인하면 올라가요.');return ok}
function syncText(){if(!isStudent())return'';const d=localDirty();if(SYNC.err&&d)return'저장하지 못했어요. 인터넷이 연결되면 다시 저장해요.';if(d||SYNC.busy)return'저장하는 중…';
  return SYNC.last?`서버에 저장했어요 · ${SYNC.last.toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'})}`:'서버와 연결하는 중…'}
function updateWho(){const c=$('#whoChip');if(!c)return;if(STANDALONE){c.style.display='none';return}
  if(isStudent()){const d=localDirty(),st=SYNC.err&&d?'bad':(d||SYNC.busy)?'wait':'ok';c.innerHTML=`<i class="dot ${st}"></i><span class="wl">${whoLabel(AUTH)}</span><span class="ws">${AUTH.klass}반 ${AUTH.num}번</span>`;c.href='#me';c.title=syncText()}
  else{c.innerHTML='로그인';c.href='#login';c.title=''}
  const sb=$('.syncNow');if(sb)sb.textContent=syncText();
  const ft=$('#foot');if(ft&&ft.firstChild&&ft.firstChild.nodeType===3)ft.firstChild.nodeValue=isStudent()?'':'로그인하면 기록이 학교 서버에, 아니면 이 기기에만 저장돼요. · '}   /* [T253] 로그인한 뒤에는 로그인 안내를 빼요 */
document.addEventListener('visibilitychange',()=>{if(!isStudent())return;
  if(document.visibilityState==='hidden'){if(localDirty()&&Date.now()-SYNC.contact<STALE_MS){clearTimeout(SYNC.timer);pushDB(true)}}  /* 오래 연결이 없었으면 다음에 합쳐서 올린다 */
  else{maybeConfirmWho();if(Date.now()-SYNC.contact>30000)pullDB()}});
addEventListener('online',()=>{if(localDirty())pushDB();flushOutbox();flushPts()});
setInterval(()=>{if(isStudent()&&document.visibilityState==='visible'&&localDirty()&&!SYNC.busy)pushDB()},60000);
let actT=0;['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{const n=Date.now();if(n-actT>20000){actT=n;markActive()}},{passive:true,capture:true}));
/* 함께 쓰는 패드: 한동안 쓰지 않다가 다시 열면 '이 번호가 나 맞나요?' 확인 */
const IDLE_MS=10*60*1000;let whoOpen=false;
function maybeConfirmWho(){if(!isStudent()||whoOpen)return;const la=+lsGet('hangeoreum-active',0)||0;if(!la||Date.now()-la<IDLE_MS){markActive();return}
  whoOpen=true;const ov=el(`<div class="whoov" role="dialog" aria-modal="true" aria-labelledby="whoT"><div class="card panel whocard"><div class="muted">이 기기로 공부하던 사람</div><h2 id="whoT">${whoLabel(AUTH)}</h2>
    <p>나 맞나요? 내 번호가 아니면 로그아웃하고 내 번호로 다시 로그인해 주세요.</p><div class="whobtns"><button type="button" class="btn primary whoYes">네, 저예요</button><button type="button" class="btn whoNo">아니요, 다른 사람이에요</button></div></div></div>`);
  document.body.appendChild(ov);setTimeout(()=>{const y=$('.whoYes',ov);if(y)y.focus()},50);
  $('.whoYes',ov).onclick=()=>{ov.remove();whoOpen=false;markActive()};
  $('.whoNo',ov).onclick=async e=>{e.currentTarget.disabled=true;e.currentTarget.textContent='로그아웃하는 중…';await studentLogout();ov.remove();whoOpen=false;markActive();toast('로그아웃했어요. 내 번호로 로그인해 주세요.');if(location.hash==='#login')route();else location.hash='#login'}}
function demoBanner(){return LIVE?'':`<div class="demo"><b>체험 모드</b> · 아직 서버(Supabase)를 연결하지 않아서, 로그인과 교사 화면이 이 기기 안에서만 흉내 내며 동작해요.<br>체험용 학생: <b>1학년 1반 1~20번</b>, 비밀번호 <b class="rm">1234</b> · 선생님 비밀번호 <b class="rm">demo1234</b></div>`}

/* 로그인 화면 */
function pinPad(onComplete){const w=el(`<div class="pinpad"><div class="pindots" aria-label="입력한 비밀번호 자리 수">${'<i></i>'.repeat(4)}</div><div class="pinkeys">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button type="button" data-k="${k}" aria-label="${k==='⌫'?'지우기':k}">${k}</button>`).join('')}</div></div>`);
  let v='',lock=false;const draw=()=>$$('.pindots i',w).forEach((d,i)=>d.classList.toggle('on',i<v.length));
  const press=k=>{if(lock)return;if(k==='⌫')v=v.slice(0,-1);else if(v.length<4)v+=k;draw();if(v.length===4){lock=true;const val=v;setTimeout(()=>onComplete(val,()=>{v='';lock=false;draw()}),120)}};
  $$('button',w).forEach(b=>b.onclick=()=>press(b.dataset.k));w._press=press;return w}
function teacherForm(){return`<form class="tLogin"><label class="cap" for="tPw">교사 비밀번호</label><input id="tPw" type="password" autocomplete="current-password" class="inp" required><button class="btn primary" style="margin-top:12px">교사 화면 열기</button><div class="flmsg tMsg" role="status"></div></form>`}
function wireTeacherForm(root,after){const f=$('.tLogin',root);if(!f)return;f.onsubmit=async e=>{e.preventDefault();const m=$('.tMsg',root);m.textContent='확인하는 중…';
  try{const r=await API.call('hg_teacher_login',{p_password:$('#tPw',root).value});if(r&&r.ok){tSet(r.token);if(after)after();else if(location.hash==='#teacher')viewTeacher();else location.hash='#teacher'}else m.textContent=(r&&r.msg)||'로그인하지 못했어요.'}catch(err){m.textContent=err.message}}}
let pinKeyHandler=null;
function viewLogin(){
  crumbs.innerHTML=`<span class="sep">›</span><span>로그인</span>`;const last=lsGet('hangeoreum-lastclass',{grade:1,klass:1});
  if(isStudent()){app.innerHTML=`<div class="login-wrap">${demoBanner()}<div class="card panel login-card"><h1 style="font-size:28px">${whoLabel(AUTH)}</h1><p>로그인되어 있어요. 기록은 서버에 저장돼요.</p><p class="muted syncNow">${syncText()}</p>
    <div class="next-row" style="justify-content:flex-start"><a class="btn primary" href="#home">이어서 공부하기</a><button type="button" class="btn lgOut">로그아웃</button></div>
    <p class="muted" style="font-size:15px">학교 패드처럼 여럿이 함께 쓰는 기기라면, 공부를 마친 뒤 꼭 로그아웃해 주세요.</p></div></div>`;
    $('.lgOut',app).onclick=async()=>{await studentLogout();toast('로그아웃했어요.');viewLogin()};return}
  app.innerHTML=`<div class="login-wrap">${demoBanner()}<div class="card panel login-card">
    <div class="seg logtab" role="tablist"><button type="button" class="on" data-t="s" role="tab">학생</button><button type="button" data-t="t" role="tab">선생님</button></div>
    <div class="logS">
      <h1 style="font-size:28px;margin-top:14px">학생 로그인</h1>
      <p class="muted" style="margin-top:4px">로그인하면 다른 기기에서도 이어서 할 수 있고, 선생님이 내 진도를 볼 수 있어요.</p>
      <div class="lg-row"><span class="cap">학년</span><div class="seg lgGrade">${[1,2,3].map(g=>`<button type="button" data-g="${g}" class="${g===last.grade?'on':''}">${g}학년</button>`).join('')}</div></div>
      <div class="lg-row"><label class="cap" for="lgK">반</label><select id="lgK" class="inp sel">${range(20).map(i=>`<option value="${i+1}"${i+1===last.klass?' selected':''}>${i+1}반</option>`).join('')}</select>
        <label class="cap" for="lgN">번호</label><select id="lgN" class="inp sel">${range(50).map(i=>`<option value="${i+1}">${i+1}번</option>`).join('')}</select></div>
      <div class="cap" style="margin-top:14px">비밀번호 4자리 <span class="muted" style="font-weight:400;font-size:14px">· 잊었으면 선생님께 말해 주세요</span></div><div class="lgPin"></div><div class="flmsg lgMsg" role="status"></div>
      <p style="margin:6px 0 0"><a href="#home">로그인 없이 둘러보기</a> <span class="muted" style="font-size:14px">(기록은 이 기기에만 남아요)</span></p>
    </div>
    <div class="logT" hidden><h1 style="font-size:28px;margin-top:14px">선생님 로그인</h1><p class="muted" style="margin-top:4px">교사 화면에서 학생 번호와 비밀번호를 만들고, 진도와 많이 막히는 단계를 볼 수 있어요.</p>${teacherForm()}</div>
  </div></div>`;
  let grade=last.grade||1;
  $$('.lgGrade button',app).forEach(b=>b.onclick=()=>{grade=+b.dataset.g;$$('.lgGrade button',app).forEach(x=>x.classList.toggle('on',x===b))});
  $$('.logtab button',app).forEach(b=>b.onclick=()=>{$$('.logtab button',app).forEach(x=>x.classList.toggle('on',x===b));$('.logS',app).hidden=b.dataset.t!=='s';$('.logT',app).hidden=b.dataset.t!=='t'});
  wireTeacherForm(app);
  const msg=$('.lgMsg',app);
  const pad=pinPad(async(pin,reset)=>{const klass=+$('#lgK',app).value,num=+$('#lgN',app).value,sid=`${grade}-${klass}-${num}`;msg.textContent='확인하는 중…';msg.className='flmsg lgMsg';
    try{const r=await studentLogin(sid,pin);if(r.ok){lsSet('hangeoreum-lastclass',{grade,klass});toast(`${whoLabel(AUTH)}, 반가워요!`);location.hash='#home'}else{msg.textContent=r.msg;msg.className='flmsg lgMsg bad';pad.classList.add('shake');setTimeout(()=>pad.classList.remove('shake'),400);reset()}}
    catch(e){msg.textContent=e.message;msg.className='flmsg lgMsg bad';reset()}});
  $('.lgPin',app).appendChild(pad);
  pinKeyHandler=e=>{if(!pad.isConnected||$('.logS',app).hidden||e.target.closest('input,select,textarea'))return;if(/^[0-9]$/.test(e.key))pad._press(e.key);else if(e.key==='Backspace'){e.preventDefault();pad._press('⌫')}};
}
document.addEventListener('keydown',e=>{if(pinKeyHandler)pinKeyHandler(e)});
