/* ───────── 로그인·서버 연결(API.call, 서버 RPC 이름 hg_* 바꾸지 않기) (T79에서 나눔) ───────── */
/* ───────── 2단계: 로그인 · 서버 연결 ───────── */
const CFG=window.HG_CONFIG||{};
const LIVE=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const API={async call(fn,args={},o={}){
  if(!LIVE)return MOCK.call(fn,args);
  let r;try{r=await fetch(String(CFG.supabaseUrl).replace(/\/+$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',keepalive:!!o.keepalive,
    headers:Object.assign({'apikey':CFG.supabaseAnonKey,'Content-Type':'application/json'},/^eyJ/.test(CFG.supabaseAnonKey)?{'Authorization':'Bearer '+CFG.supabaseAnonKey}:{}),body:JSON.stringify(args)})}
  catch(e){const er=new Error('서버에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.');er.net=true;throw er}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok){const er=new Error((j&&(j.message||j.hint))||('서버 오류가 났어요 ('+r.status+')'));er.status=r.status;throw er}
  return j}};
const isAuthErr=e=>/다시 로그인/.test((e&&e.message)||'');
/* 체험 모드: 서버를 연결하기 전, 이 기기 안에서 똑같이 흉내 내는 가짜 서버 */
const MOCK=(()=>{
  const KEY='hangeoreum-demo-server-v1';let S=null;
  const tok=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
  const newPin=()=>String(crypto.getRandomValues(new Uint16Array(1))[0]%10000).padStart(4,'0');
  const nowISO=()=>new Date().toISOString();
  const fail=m=>{const e=new Error(m);e.status=400;throw e};
  const lockMsg=u=>`비밀번호를 여러 번 틀려서 잠시 잠겼어요. ${Math.ceil((u-Date.now())/60000)}분 뒤에 다시 해 보세요.`;
  function load(){if(S)return S;S=lsGet(KEY,null);if(!S||S.v!==2){S=seedDemo();lsSet(KEY,S)}return S}
  function sidOf(t){const x=S.sessions[t];if(!x||x.teacher||x.exp<Date.now()||!S.students[x.sid])fail('로그인이 끝났어요. 다시 로그인해 주세요.');return x.sid}
  function needT(t){const x=S.sessions[t];if(!x||!x.teacher||x.exp<Date.now())fail('교사 로그인이 필요해요. 다시 로그인해 주세요.')}
  const wkStart=d=>addDays(d,-((new Date(d+'T00:00:00').getDay()+6)%7));
  const psum=(sid,a,b)=>Object.entries(S.points[sid]||{}).reduce((x,[d,v])=>d>=a&&d<=b?x+v:x,0);
  function classJson(g,k,sid,teacher){const t=today(),ws=wkStart(t),mem=Object.values(S.students).filter(s=>s.grade===g&&s.klass===k).sort((a,b)=>a.num-b.num);
    let dmg=0,act=0;mem.forEach(s=>{const v=psum(s.sid,ws,t);dmg+=v;if(v>0)act++});
    const days=range(7).map(i=>{const d=addDays(ws,i);return mem.reduce((x,s)=>x+((S.points[s.sid]||{})[d]||0),0)});
    const weeks=[];for(let w=1;w<=8;w++){const a=addDays(ws,-7*w),v=mem.reduce((x,s)=>x+psum(s.sid,a,addDays(a,6)),0);if(v>0)weeks.push({w:a,damage:v})}
    return{grade:g,klass:k,today:t,week_start:ws,members:mem.length,active:act,damage:dmg,my:sid?psum(sid,ws,t):null,per_student:S.settings[g+'-'+k]||50,days,weeks,
      students:teacher?mem.map(s=>({num:s.num,pts:psum(s.sid,ws,t)})):null}}
  /* 방과후 반 (체험 모드: 다른 반 학생 몇 명과 예시 반 하나) */
  function GR(){if(!S.groups){const r=mulberry(7);[['1-2-4'],['1-3-11'],['1-4-7'],['2-1-3']].forEach(([sid])=>{if(!S.students[sid]){const[g,k,n]=sid.split('-').map(Number);S.students[sid]={sid,grade:g,klass:k,num:n,pin:'1234',failed:0,lock:0,last_seen:new Date(Date.now()-ri(r,0,3)*864e5).toISOString()}}});
    S.groups={seq:2,list:[{id:1,name:'화목 방과후',sids:['1-1-3','1-1-5','1-1-12','1-2-4','1-3-11','1-4-7','2-1-3']}]}}return S.groups}
  const dropSessions=sid=>Object.keys(S.sessions).forEach(k=>{if(S.sessions[k].sid===sid)delete S.sessions[k]});
  const F={
    hg_login({p_sid,p_pin}){const s=S.students[p_sid];if(!s)return{ok:false,msg:'등록되지 않은 번호예요. 학년, 반, 번호를 확인해 주세요.'};
      if(s.lock>Date.now())return{ok:false,msg:lockMsg(s.lock)};
      if(s.pin!==p_pin){s.failed++;if(s.failed>=5){s.failed=0;s.lock=Date.now()+6e5;return{ok:false,msg:'비밀번호를 5번 틀려서 10분 동안 잠겼어요. 모르면 선생님께 물어보세요.'}}return{ok:false,msg:`비밀번호가 맞지 않아요. (${5-s.failed}번 더 틀리면 잠겨요)`}}
      s.failed=0;s.lock=0;s.last_seen=nowISO();const t=tok();S.sessions[t]={sid:s.sid,exp:Date.now()+180*864e5};return{ok:true,token:t,sid:s.sid,grade:s.grade,klass:s.klass,num:s.num}},
    hg_logout({p_token}){delete S.sessions[p_token];return{ok:true}},
    hg_get_progress({p_token}){const sid=sidOf(p_token);S.students[sid].last_seen=nowISO();const p=S.progress[sid];return p?{data:p.data,updated_at:p.updated_at}:{data:{},updated_at:null}},
    hg_save_progress({p_token,p_data}){const sid=sidOf(p_token);if(!p_data||typeof p_data!=='object'||Array.isArray(p_data))fail('저장할 기록의 모양이 올바르지 않아요.');const at=nowISO();S.progress[sid]={data:p_data,updated_at:at};S.students[sid].last_seen=at;return{ok:true,updated_at:at}},
    hg_log_attempt(a){const sid=sidOf(a.p_token);if(!['steps','practice','review'].includes(a.p_kind)||!a.p_lesson)fail('풀이 기록의 모양이 올바르지 않아요.');
      S.attempts.push({sid,lesson:a.p_lesson,kind:a.p_kind,mode:a.p_mode||null,gen:a.p_gen||null,seed:a.p_seed??null,ptype:a.p_ptype||null,good:!!a.p_good,wrongs:a.p_wrongs||0,step_wrongs:a.p_step_wrongs||null,revealed:a.p_revealed||null,created_at:nowISO()});
      if(S.attempts.length>4000)S.attempts.splice(0,S.attempts.length-4000);return{ok:true}},
    hg_teacher_login({p_password}){const T=S.teacher;if(T.lock>Date.now())return{ok:false,msg:lockMsg(T.lock)};
      if(p_password!==T.pw){T.failed++;if(T.failed>=5){T.failed=0;T.lock=Date.now()+6e5;return{ok:false,msg:'비밀번호를 5번 틀려서 10분 동안 잠겼어요.'}}return{ok:false,msg:'교사 비밀번호가 맞지 않아요.'}}
      T.failed=0;const t=tok();S.sessions[t]={teacher:true,exp:Date.now()+12*36e5};return{ok:true,token:t}},
    hg_t_change_password({p_token,p_old,p_new}){needT(p_token);if(p_old!==S.teacher.pw)return{ok:false,msg:'지금 비밀번호가 맞지 않아요.'};if(!p_new||p_new.length<6)return{ok:false,msg:'새 비밀번호는 6자 이상으로 정해 주세요.'};S.teacher.pw=p_new;return{ok:true}},
    hg_t_create_students({p_token,p_grade,p_klass,p_from,p_to}){needT(p_token);if(!(p_grade>=1&&p_grade<=3&&p_klass>=1&&p_klass<=20&&p_from>=1&&p_to<=50&&p_from<=p_to))fail('학년은 1~3, 반은 1~20, 번호는 1~50 사이로 정해 주세요.');
      const out=[];for(let i=p_from;i<=p_to;i++){const sid=`${p_grade}-${p_klass}-${i}`;if(S.students[sid])out.push({sid,num:i,pin:null,existed:true});else{const pn=newPin();S.students[sid]={sid,grade:p_grade,klass:p_klass,num:i,pin:pn,failed:0,lock:0,last_seen:null};out.push({sid,num:i,pin:pn,existed:false})}}return out},
    hg_t_reset_pin({p_token,p_sid}){needT(p_token);const s=S.students[p_sid];if(!s)fail('그 학생을 찾을 수 없어요.');s.pin=newPin();s.failed=0;s.lock=0;dropSessions(p_sid);return{sid:p_sid,pin:s.pin}},
    hg_t_delete_student({p_token,p_sid}){needT(p_token);delete S.students[p_sid];delete S.progress[p_sid];delete S.points[p_sid];S.attempts=S.attempts.filter(a=>a.sid!==p_sid);dropSessions(p_sid);GR().list.forEach(g=>g.sids=g.sids.filter(x=>x!==p_sid));return{ok:true}},
    hg_t_overview({p_token}){needT(p_token);GR();const wk=Date.now()-7*864e5;return Object.values(S.students).sort((a,b)=>a.grade-b.grade||a.klass-b.klass||a.num-b.num).map(s=>({sid:s.sid,grade:s.grade,klass:s.klass,num:s.num,last_seen:s.last_seen,locked:s.lock>Date.now(),
      data:(S.progress[s.sid]||{}).data||{},updated_at:(S.progress[s.sid]||{}).updated_at||null,attempts_7d:S.attempts.filter(a=>a.sid===s.sid&&Date.parse(a.created_at)>wk).length,week_pts:psum(s.sid,wkStart(today()),'9999')}))},
    hg_add_points({p_token,p_pts,p_day}){const sid=sidOf(p_token),t=today();let d=p_day||t;if(d>t||d<addDays(t,-3))d=t;const P=S.points[sid]=S.points[sid]||{};
      const add=Math.min(Math.min(Math.max(+p_pts||0,0),200),Math.max(0,500-(P[d]||0)));if(add>0)P[d]=(P[d]||0)+add;return{ok:true,added:add}},
    hg_class_status({p_token}){const sid=sidOf(p_token),s=S.students[sid];return classJson(s.grade,s.klass,sid,false)},
    hg_t_class_status({p_token,p_grade,p_klass}){needT(p_token);if(!(p_grade>=1&&p_grade<=3&&p_klass>=1&&p_klass<=20))fail('학년은 1~3, 반은 1~20 사이로 정해 주세요.');return classJson(p_grade,p_klass,null,true)},
    hg_t_set_boss({p_token,p_grade,p_klass,p_per_student}){needT(p_token);if(!(p_per_student>=10&&p_per_student<=500))fail('보스 체력은 학생 1명당 10~500 사이로 정해 주세요.');S.settings[p_grade+'-'+p_klass]=p_per_student;return{ok:true}},
    hg_t_step_stats({p_token,p_days}){needT(p_token);const since=Date.now()-(p_days||30)*864e5,g={};
      S.attempts.forEach(a=>{if(a.mode!=='steps'||!a.step_wrongs||Date.parse(a.created_at)<=since)return;a.step_wrongs.forEach((w,i)=>{const k=a.lesson+'|'+a.ptype+'|'+(i+1);
        const x=g[k]=g[k]||{lesson:a.lesson,ptype:a.ptype,gen:a.gen,seed:a.seed,step:i+1,n:0,wrong:0,revealed:0};x.n++;if(w>0)x.wrong++;if(a.revealed&&a.revealed[i]>0)x.revealed++})});
      return Object.values(g).sort((a,b)=>a.lesson.localeCompare(b.lesson)||String(a.ptype).localeCompare(String(b.ptype))||a.step-b.step)},
    hg_t_student_attempts({p_token,p_sid,p_limit}){needT(p_token);return S.attempts.filter(a=>a.sid===p_sid).slice(-(p_limit||40)).reverse()},
    hg_ping({p_token,p_loc,p_prog}){const sid=sidOf(p_token),L=(S.live=S.live||{})[sid]=(S.live||{})[sid]||{};L.loc=String(p_loc||L.loc||'').slice(0,80);L.loc_at=nowISO();if(p_prog)L.prog_at=nowISO();S.students[sid].last_seen=nowISO();return{ok:true,help:!!L.help_at}},
    hg_help({p_token,p_on,p_loc}){const sid=sidOf(p_token),L=(S.live=S.live||{})[sid]=(S.live||{})[sid]||{};L.loc_at=nowISO();if(p_loc)L.loc=String(p_loc).slice(0,80);L.help_at=p_on?(L.help_at||nowISO()):null;L.help_loc=p_on?(p_loc||L.help_loc):null;return{ok:true,help:!!p_on}},
    hg_t_live({p_token,p_grade,p_klass}){needT(p_token);const d0=new Date();d0.setHours(0,0,0,0);const lv=S.live||{};
      return{now:nowISO(),students:Object.values(S.students).filter(s=>s.grade===p_grade&&s.klass===p_klass).sort((a,b)=>a.num-b.num).map(s=>{const L=lv[s.sid]||{};
        return{sid:s.sid,num:s.num,last_seen:s.last_seen,loc:L.loc||null,loc_at:L.loc_at||null,prog_at:L.prog_at||null,help_at:L.help_at||null,help_loc:L.help_loc||null,ack_at:L.ack_at||null,
          att:S.attempts.filter(a=>a.sid===s.sid&&Date.parse(a.created_at)>=d0.getTime()).slice(-60)}})}},
    hg_report(a){const sid=a.p_token?sidOf(a.p_token):null;if(!a.p_lesson||!a.p_reason)fail('신고 내용의 모양이 올바르지 않아요.');const R=S.reports=S.reports||[];
      R.push({id:(R.length?R[R.length-1].id:0)+1,sid,lesson:a.p_lesson,gen:a.p_gen,seed:a.p_seed,ptype:a.p_ptype,step:a.p_step,reason:a.p_reason,note:a.p_note,ctx:a.p_ctx,done:false,created_at:nowISO()});if(R.length>200)R.shift();return{ok:true}},
    hg_t_reports({p_token,p_all}){needT(p_token);return(S.reports||[]).filter(r=>p_all||!r.done).slice().reverse().map(r=>{const s=S.students[r.sid]||{};return Object.assign({},r,{grade:s.grade,klass:s.klass,num:s.num})})},
    hg_t_report_done({p_token,p_id,p_done}){needT(p_token);const r=(S.reports||[]).find(x=>x.id===p_id);if(r)r.done=p_done!==false;return{ok:true}},
    hg_t_groups({p_token}){needT(p_token);return GR().list.map(g=>({id:g.id,name:g.name,sids:g.sids.filter(x=>S.students[x]).sort()}))},
    hg_t_group_save({p_token,p_id,p_name}){needT(p_token);const nm=String(p_name||'').trim();if(nm.length<1||nm.length>30)fail('반 이름은 1~30자로 정해 주세요.');const G=GR();
      if(p_id==null){if(G.list.length>=30)fail('방과후 반은 30개까지 만들 수 있어요.');const g={id:G.seq++,name:nm,sids:[]};G.list.push(g);return{ok:true,id:g.id}}
      const g=G.list.find(x=>x.id===p_id);if(!g)fail('그 방과후 반을 찾을 수 없어요.');g.name=nm;return{ok:true,id:g.id}},
    hg_t_group_del({p_token,p_id}){needT(p_token);const G=GR();G.list=G.list.filter(x=>x.id!==p_id);return{ok:true}},
    hg_t_group_members({p_token,p_id,p_sids,p_on}){needT(p_token);const g=GR().list.find(x=>x.id===p_id);if(!g)fail('그 방과후 반을 찾을 수 없어요.');const before=g.sids.length;
      if(p_on)(p_sids||[]).forEach(x=>{if(S.students[x]&&!g.sids.includes(x))g.sids.push(x)});else g.sids=g.sids.filter(x=>!(p_sids||[]).includes(x));return{ok:true,n:Math.abs(g.sids.length-before)}},
    hg_t_live_sids({p_token,p_sids}){needT(p_token);const d0=new Date();d0.setHours(0,0,0,0);const lv=S.live||{},want=new Set(p_sids||[]);
      return{now:nowISO(),students:Object.values(S.students).filter(s=>want.has(s.sid)).sort((a,b)=>a.grade-b.grade||a.klass-b.klass||a.num-b.num).map(s=>{const L=lv[s.sid]||{};
        return{sid:s.sid,grade:s.grade,klass:s.klass,num:s.num,last_seen:s.last_seen,loc:L.loc||null,loc_at:L.loc_at||null,prog_at:L.prog_at||null,help_at:L.help_at||null,help_loc:L.help_loc||null,ack_at:L.ack_at||null,
          att:S.attempts.filter(a=>a.sid===s.sid&&Date.parse(a.created_at)>=d0.getTime()).slice(-60)}})}},
    hg_t_step_stats_sids({p_token,p_days,p_sids}){const keep=S.attempts,want=new Set(p_sids||[]);S.attempts=keep.filter(a=>want.has(a.sid));try{return F.hg_t_step_stats({p_token,p_days})}finally{S.attempts=keep}},
    hg_t_ack({p_token,p_sid}){needT(p_token);const L=(S.live=S.live||{})[p_sid]=(S.live||{})[p_sid]||{};L.ack_at=nowISO();L.help_at=null;L.help_loc=null;return{ok:true}}};

  /* 숫자야구 (체험 모드: 방을 만들면 3초 뒤 체험용 친구가 들어와 같이 해요) */
  const BBX=()=>{S.bb=S.bb||{games:[],guesses:[],ledger:[],seq:1};S.bbconf=S.bbconf||{};return S.bb};
  const bbconf=sid=>{const s=S.students[sid]||{};const c=(BBX(),S.bbconf)[s.grade+'-'+s.klass]||{};return{on:c.on!==false,max:c.max==null?20:c.max}};
  const bbLed=sid=>BBX().ledger.filter(l=>l.sid===sid).reduce((a,l)=>a+l.delta,0);
  const bbAvail=sid=>{const d=(S.progress[sid]||{}).data||{},m=d._me||{},sh=d._shop||{};return(typeof m.pts==='number'?Math.max(0,Math.floor(m.pts)):0)-(typeof sh.spent==='number'?Math.max(0,Math.floor(sh.spent)):0)+bbLed(sid)};
  const bbTodayN=sid=>BBX().games.filter(g=>(g.host===sid||g.guest===sid)&&g.status!=='cancelled'&&g.day===today()).length;
  const bbPaused=g=>[g.host,g.guest].some(sid=>sid&&S.students[sid]&&!bbconf(sid).on);
  const bbValid=(p,d)=>typeof p==='string'&&new RegExp('^[1-9]{'+d+'}$').test(p)&&new Set(p).size===d;
  const bbP=sid=>{const s=S.students[sid];return s?{grade:s.grade,klass:s.klass,num:s.num}:null};
  const pickOne=a=>a[Math.floor(Math.random()*a.length)];
  function bbFinish(g,w,reason){if(g.status!=='playing')return;g.status='done';g.winner=w;g.reason=reason;g.turn=null;g.updated=Date.now();
    if(g.stake>0){if(w==='draw')BBX().ledger.push({sid:g.host,game:g.id,delta:g.stake},{sid:g.guest,game:g.id,delta:g.stake});else BBX().ledger.push({sid:w==='host'?g.host:g.guest,game:g.id,delta:2*g.stake})}}
  function bbStep(g,who,solved){if(who==='host'){if(solved)g.hostSolved=g.round;g.turn='guest';g.turnAt=Date.now()}
    else if(solved)bbFinish(g,g.hostSolved===g.round?'draw':'guest','solved');else if(g.hostSolved===g.round)bbFinish(g,'host','solved');else if(g.round>=15)bbFinish(g,'draw','rounds');else{g.round++;g.turn='host';g.turnAt=Date.now()}}
  function bbStart(g){if(g.stake>0){if(bbAvail(g.host)<g.stake||bbAvail(g.guest)<g.stake){g.status='cancelled';g.reason='points';return false}BBX().ledger.push({sid:g.host,game:g.id,delta:-g.stake},{sid:g.guest,game:g.id,delta:-g.stake})}
    g.status='playing';g.turn='host';g.round=1;g.turnAt=Date.now();g.updated=Date.now();return true}
  function bbTick(g){const now=Date.now();
    if(g.status==='waiting'){if(now-g.createdAt>15*60e3){g.status='cancelled';g.reason='expired';return}
      if(now-g.createdAt>3000){const h=S.students[g.host],mates=Object.values(S.students).filter(s=>s.sid!==g.host&&s.grade===h.grade&&s.klass===h.klass);const m=pickOne(mates);
        if(m){g.guest=m.sid;g.bot=true;g.status='setup';g.updated=now;g.guestSecret=pickOne(bbAll(g.digits));if(g.stake>0&&bbAvail(m.sid)<g.stake)BBX().ledger.push({sid:m.sid,game:null,delta:g.stake})}}
      return}
    if(g.status==='setup'&&now-g.updated>3*60e3){g.status='cancelled';g.reason='setup_timeout';return}
    if(g.status==='playing'){if(bbPaused(g)){g.turnAt=now;return}
      if(g.bot&&g.turn==='guest'&&now-g.turnAt>1800){const mine=BBX().guesses.filter(x=>x.game===g.id&&x.who==='guest'),q=bbBotGuess(g.digits,mine,2),r=bbScore(g.hostSecret,q);
        BBX().guesses.push({game:g.id,who:'guest',rnd:g.round,guess:q,s:r.s,b:r.b});bbStep(g,'guest',r.s===g.digits);return}
      if(now-g.turnAt>90e3){BBX().guesses.push({game:g.id,who:g.turn,rnd:g.round,guess:null,s:0,b:0});const k=g.turn==='host'?'hostTo':'guestTo';g[k]=(g[k]||0)+1;
        if(g[k]>=2)bbFinish(g,g.turn==='host'?'guest':'host','timeout');else bbStep(g,g.turn,false)}}}
  const bbMine=(sid,id)=>{const g=BBX().games.find(x=>x.id===+id&&(x.host===sid||x.guest===sid));if(!g)fail('경기를 찾을 수 없어요.');bbTick(g);return g};
  const bbActive=g=>['waiting','setup','playing'].includes(g.status);
  Object.assign(F,{
    hg_bb_lobby({p_token}){const sid=sidOf(p_token),s=S.students[sid],c=bbconf(sid);BBX().games.filter(bbActive).forEach(bbTick);
      const mine=BBX().games.filter(g=>bbActive(g)&&(g.host===sid||g.guest===sid)).pop(),meOf=g=>g.host===sid?'host':'guest';
      const open=BBX().games.filter(g=>g.status==='waiting'&&g.host!==sid&&S.students[g.host]&&S.students[g.host].grade===s.grade&&S.students[g.host].klass===s.klass).slice(-10).reverse().map(g=>({code:g.code,num:S.students[g.host].num,stake:g.stake,digits:g.digits}));
      const done=BBX().games.filter(g=>g.status==='done'&&(g.host===sid||g.guest===sid));
      return{available:bbAvail(sid),ledger:bbLed(sid),on:c.on,max:c.max,today:bbTodayN(sid),limit:10,grade:s.grade,klass:s.klass,num:s.num,mine:mine?{id:mine.id,code:mine.code,status:mine.status}:null,open,
        record:{w:done.filter(g=>g.winner===meOf(g)).length,l:done.filter(g=>g.winner&&g.winner!=='draw'&&g.winner!==meOf(g)).length,d:done.filter(g=>g.winner==='draw').length},
        recent:done.slice(-8).reverse().map(g=>({id:g.id,at:new Date(g.updated).toISOString(),stake:g.stake,digits:g.digits,winner:g.winner,reason:g.reason,me:meOf(g),opp:bbP(g.host===sid?g.guest:g.host),delta:BBX().ledger.filter(l=>l.game===g.id&&l.sid===sid).reduce((a,l)=>a+l.delta,0)}))}},
    hg_bb_create({p_token,p_stake,p_digits}){const sid=sidOf(p_token),c=bbconf(sid);if(!c.on)return{ok:false,msg:'선생님이 지금은 숫자야구를 꺼 두었어요.'};
      if(![0,5,10,20,50].includes(p_stake))return{ok:false,msg:'판돈은 0, 5, 10, 20, 50 중에서 골라 주세요.'};if(p_stake>c.max)return{ok:false,msg:`지금은 판돈을 ${c.max}포인트까지만 걸 수 있어요.`};
      if(bbTodayN(sid)>=10)return{ok:false,msg:'오늘은 숫자야구를 10판 다 했어요. 내일 또 해요!'};const av=bbAvail(sid);if(p_stake>av)return{ok:false,msg:`쓸 수 있는 포인트가 ${Math.max(av,0)}점이라 ${p_stake}점을 걸 수 없어요.`};
      const pl=BBX().games.find(g=>g.status==='playing'&&(g.host===sid||g.guest===sid));if(pl)return{ok:false,msg:'진행 중인 경기가 있어요.',game:pl.id};
      BBX().games.forEach(g=>{if(['waiting','setup'].includes(g.status)&&(g.host===sid||g.guest===sid)){g.status='cancelled';g.reason='replaced'}});
      let code;do{code=String(1000+Math.floor(Math.random()*9000))}while(BBX().games.some(g=>g.code===code&&bbActive(g)));
      const g={id:BBX().seq++,code,host:sid,guest:null,stake:p_stake,digits:p_digits===4?4:3,status:'waiting',round:1,createdAt:Date.now(),updated:Date.now(),day:today()};BBX().games.push(g);return{ok:true,game:g.id,code}},
    hg_bb_join({p_token,p_code}){const sid=sidOf(p_token);const g=BBX().games.filter(x=>x.code===p_code&&x.status==='waiting').pop();if(g)bbTick(g);
      if(!g||g.status!=='waiting')return{ok:false,msg:'그 번호의 방이 없어요. 방 번호를 다시 확인해 주세요.'};if(g.host===sid)return{ok:false,msg:'내가 만든 방이에요. 친구가 들어오기를 기다려요.',game:g.id};
      const c=bbconf(sid);if(!c.on)return{ok:false,msg:'선생님이 지금은 숫자야구를 꺼 두었어요.'};if(bbTodayN(sid)>=10)return{ok:false,msg:'오늘은 숫자야구를 10판 다 했어요. 내일 또 해요!'};
      const av=bbAvail(sid);if(g.stake>av)return{ok:false,msg:`이 방의 판돈은 ${g.stake}포인트인데, 쓸 수 있는 포인트가 ${Math.max(av,0)}점이에요.`};
      g.guest=sid;g.status='setup';g.updated=Date.now();return{ok:true,game:g.id}},
    hg_bb_secret({p_token,p_game,p_secret}){const sid=sidOf(p_token),g=bbMine(sid,p_game);if(g.status!=='setup')return{ok:false,msg:'지금은 숫자를 정할 수 없어요.'};
      if(!bbValid(p_secret,g.digits))return{ok:false,msg:`1~9 중 서로 다른 숫자 ${g.digits}개로 정해 주세요.`};if(g.host===sid)g.hostSecret=p_secret;else g.guestSecret=p_secret;g.updated=Date.now();
      if(g.hostSecret&&g.guestSecret&&!bbStart(g))return{ok:false,msg:'포인트가 모자란 사람이 있어서 경기가 취소됐어요.'};return{ok:true}},
    hg_bb_guess({p_token,p_game,p_guess}){const sid=sidOf(p_token),g=bbMine(sid,p_game),me=g.host===sid?'host':'guest';if(g.status!=='playing')return{ok:false,msg:'경기가 끝났어요.'};
      if(bbPaused(g))return{ok:false,msg:'선생님이 잠시 멈췄어요.'};if(g.turn!==me)return{ok:false,msg:'상대 차례예요.'};if(!bbValid(p_guess,g.digits))return{ok:false,msg:`1~9 중 서로 다른 숫자 ${g.digits}개를 골라 주세요.`};
      const r=bbScore(me==='host'?g.guestSecret:g.hostSecret,p_guess);BBX().guesses.push({game:g.id,who:me,rnd:g.round,guess:p_guess,s:r.s,b:r.b});g[me+'To']=0;bbStep(g,me,r.s===g.digits);return{ok:true,s:r.s,b:r.b}},
    hg_bb_state({p_token,p_game}){const sid=sidOf(p_token),g=bbMine(sid,p_game),me=g.host===sid?'host':'guest';
      return{id:g.id,code:g.code,status:g.status,me,stake:g.stake,digits:g.digits,round:g.round,turn:g.turn||null,my_turn:g.status==='playing'&&g.turn===me,
        turn_left:g.status==='playing'?Math.max(0,90-Math.floor((Date.now()-g.turnAt)/1000)):null,my_secret:(me==='host'?g.hostSecret:g.guestSecret)||null,
        opp_secret:g.status==='done'?(me==='host'?g.guestSecret:g.hostSecret):null,opp_ready:!!(me==='host'?g.guestSecret:g.hostSecret),winner:g.winner||null,reason:g.reason||null,
        host:bbP(g.host),guest:bbP(g.guest),guesses:BBX().guesses.filter(x=>x.game===g.id).map(x=>({who:x.who,rnd:x.rnd,guess:x.guess,s:x.s,b:x.b})),paused:bbPaused(g),
        delta:BBX().ledger.filter(l=>l.game===g.id&&l.sid===sid).reduce((a,l)=>a+l.delta,0),ledger:bbLed(sid)}},
    hg_bb_leave({p_token,p_game}){const sid=sidOf(p_token),g=bbMine(sid,p_game);if(['waiting','setup'].includes(g.status)){g.status='cancelled';g.reason='left'}else if(g.status==='playing')bbFinish(g,g.host===sid?'guest':'host','forfeit');return{ok:true}},
    hg_t_bb({p_token,p_grade,p_klass}){needT(p_token);BBX();const c=S.bbconf[p_grade+'-'+p_klass]||{},mem=new Set(Object.values(S.students).filter(s=>s.grade===p_grade&&s.klass===p_klass).map(s=>s.sid));
      const gs=BBX().games.filter(g=>mem.has(g.host)||mem.has(g.guest));
      const stu=[...mem].map(sid=>{const d=gs.filter(g=>g.status==='done'&&(g.host===sid||g.guest===sid)),meOf=g=>g.host===sid?'host':'guest';return{num:S.students[sid].num,games:d.length,w:d.filter(g=>g.winner===meOf(g)).length,l:d.filter(g=>g.winner&&g.winner!=='draw'&&g.winner!==meOf(g)).length,d:d.filter(g=>g.winner==='draw').length,net:bbLed(sid)}}).filter(x=>x.games).sort((a,b)=>a.num-b.num);
      return{on:c.on!==false,max:c.max==null?20:c.max,active:gs.filter(g=>['setup','playing'].includes(g.status)).length,today:gs.filter(g=>g.status!=='cancelled'&&g.day===today()).length,
        games:gs.slice(-40).reverse().map(g=>({id:g.id,at:new Date(g.createdAt).toISOString(),status:g.status,stake:g.stake,digits:g.digits,winner:g.winner||null,reason:g.reason||null,round:g.round,host:bbP(g.host),guest:bbP(g.guest)})),students:stu}},
    hg_t_bb_set({p_token,p_grade,p_klass,p_on,p_max}){needT(p_token);if(![0,5,10,20,50].includes(p_max))fail('최대 판돈은 0, 5, 10, 20, 50 중에서 골라 주세요.');BBX();S.bbconf[p_grade+'-'+p_klass]={on:!!p_on,max:p_max};return{ok:true}}});
  function seedDemo(){const st={v:2,points:{},settings:{},teacher:{pw:'demo1234',failed:0,lock:0},students:{},progress:{},attempts:[],sessions:{}};
    const r=mulberry(20261121),now=Date.now();
    const prof={'area:cyl':[.15,.2,.45,.55,.3],'area:tri':[.25,.1,.35,.2],'area:box':[.1,.15,.3,.15],'types:prism':[.3,.4,.1,.25],'types:pyramid':[.35,.45,.1,.3],'types:frustum':[.4,.45,.12,.35],'poly:prism':[.1,.15,.2,.1],'poly:pyramid':[.15,.2,.25,.1]};
    const seedOf={};for(let sd=1;sd<500&&Object.keys(seedOf).length<8;sd++)['polyStep','typesStep','areaStep'].forEach(g=>{const pt=GEN[g](sd).ptype;if(!seedOf[pt])seedOf[pt]={g,sd}});
    for(let n=1;n<=20;n++){const sid='1-1-'+n,active=r()<0.85;
      st.students[sid]={sid,grade:1,klass:1,num:n,pin:'1234',failed:0,lock:0,last_seen:active?new Date(now-ri(r,0,5)*864e5-ri(r,0,10)*36e5).toISOString():null};
      if(!active)continue;const d={},lv=ri(r,1,3);
      LESSONS.filter(l=>l.ready).forEach((l,i)=>{if(i<lv)d[l.id]={concept:true,explore:r()<.8,steps:ri(r,0,4),prac:{solved:ri(r,0,12),streak:ri(r,0,3),level:r()<.25?2:1,fails:0,retry:[]}}});
      d._me={pts:ri(r,15,280),last:today(),streak:ri(r,0,4),once:{},cnt:{},badges:{first:today()}};
      if(r()<.6)d._rev=range(ri(r,1,4)).map(()=>({g:'areaStep',seed:ri(r,1,999),lid:'area',due:addDays(today(),ri(r,-1,3)),stage:0}));
      d._ts=now-ri(r,1,4)*864e5;st.progress[sid]={data:d,updated_at:new Date(d._ts).toISOString()};
      const cnt=ri(r,4,12);for(let k=0;k<cnt;k++){const pt=pick(r,Object.keys(prof)),S0=seedOf[pt];if(!S0)continue;const P=prof[pt];
        const swa=P.map(q=>r()<q?ri(r,1,3):0),rva=swa.map(w=>w>=3&&r()<.6?1:0);
        st.attempts.push({sid,lesson:pt.split(':')[0],kind:'steps',mode:'steps',gen:S0.g,seed:S0.sd,ptype:pt,good:!rva.some(x=>x),wrongs:swa.reduce((a,b)=>a+b,0),step_wrongs:swa,revealed:rva,created_at:new Date(now-ri(r,0,19)*864e5-ri(r,0,20)*36e5).toISOString()})}}
    st.attempts.sort((a,b)=>a.created_at.localeCompare(b.created_at));
    const t0=today(),ws=wkStart(t0),nd=Math.round((Date.parse(t0)-Date.parse(ws))/864e5);
    Object.values(st.students).forEach(s=>{if(!s.last_seen)return;const P=st.points[s.sid]={};
      for(let i=0;i<=nd;i++)if(r()<0.55)P[addDays(ws,i)]=ri(r,4,32);
      for(let w=1;w<=3;w++)for(let i=0;i<7;i++)if(r()<0.4)P[addDays(ws,i-7*w)]=ri(r,5,40)});
    return st}
  async function call(fn,args){load();await sleep(120);if(!F[fn]){const e=new Error('알 수 없는 요청이에요.');e.status=404;throw e}
    const r=F[fn](JSON.parse(JSON.stringify(args||{})));lsSet(KEY,S);return r}
  function reset(){S=null;try{localStorage.removeItem(KEY)}catch(e){}}
  return{call,reset};
})();

/* 학생 로그인 상태와 기록 동기화 */
const whoLabel=a=>`${a.grade}학년 ${a.klass}반 ${a.num}번`;
const LESSON_OF={polyStep:'poly',poly:'poly',typesStep:'types',types:'types',areaStep:'area',area:'area',regularStep:'regular',regular:'regular'};
