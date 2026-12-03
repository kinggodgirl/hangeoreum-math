/* ───────── 게임: 오늘의 보스 도전(raidOpen) (T79에서 나눔) ───────── */
/* ───────── 오늘의 보스 도전 (T05): 혼자 하는 미니 게임 ─────────
   입장권: 오늘의 계산을 끝내면 하루 1번 무료 · 그다음은 20포인트로 2번 더(하루 최대 3판)
   방식(RAID_MODES)은 주마다 바꿀 수 있게 나눠 두었어요. 지금은 '폭탄 방어전' 하나예요.
   문제는 js/boss-bank.js(window.BOSS_BANK)에서 가져와요.
   포인트는 '끝까지 하기 · 다시 맞히기 · 새 도전'에 주고, 큰 보상은 보물상자(물건)로 줘요.
   [T84] 이기면 판마다 승리 보상 RAID.WIN(50)포인트를 꼭 줘요(선생님 2026-12-03: 입장료에 비해 너무 작다 → 적어도 50). 보스 종류와 상관없이 같아요. */
const RAID={COST:20,WIN:50,PAID_MAX:2,POT:10,HP:{normal:650,hard:600},SEC:{normal:40,hard:60},HEARTS:3,GAUGE_MS:1600,GAUGE_PER:650,GOLD:3.5,GOOD:11,PARRY_MS:650,BASE:100,NEED_LES:3};
/* [T30] 보스 고르기(선생님 결정): 약화 = 🌱 첫걸음 문제 · 일반 = 🌿 한걸음 문제 · 광폭 = 🌳 두걸음 문제.
   학생이 고른 걸음(길)은 그대로 두고 보스만 골라요. 보상은 같고, 광폭일수록 희귀 아이템 확률만 올라가요 */
const RAID_BOSS={weak:{nm:'약화 보스',ic:'🩹',lv:1,hp:550,sec:0,parry:800,rare:0.6,star:1,d:'🌱 첫걸음 문제가 나와요'},normal:{nm:'일반 보스',ic:'⚔️',lv:2,hp:650,sec:0,parry:650,rare:1,star:2,d:'🌿 한걸음 문제가 나와요'},rage:{nm:'광폭 보스',ic:'🔥',lv:3,hp:750,sec:10,parry:550,rare:1.8,star:3,d:'🌳 두걸음 문제(복합 문제 포함)가 나와요'}};
const RAID_MODES={defense:{nm:'폭탄 방어전',d:'보스가 던지는 문제 폭탄이 성벽에 닿기 전에 풀어서 터뜨려요.'}};
const raidModeNow=()=>'defense';
const DICE=[null,
  {nm:'보스 분노',ic:'😡',d:'문제마다 시간 −5초. 대신 이기면 무조건 황금 상자!'},
  {nm:'행운의 방패',ic:'🍀',d:'첫 실수 1번은 자동으로 막아 줘요.'},
  {nm:'시간의 모래시계',ic:'⏳',d:'문제마다 시간 +10초.'},
  {nm:'정밀 조준',ic:'🎯',d:'PERFECT 황금 존이 2배로 넓어져요.'},
  {nm:'강타 버프',ic:'💪',d:'이번 판 데미지 1.5배!'},
  {nm:'잭팟!',ic:'🎰',d:'데미지 2배 + 이기면 보물상자를 2번 열어요!'}];
const DICE_FACE=['','⚀','⚁','⚂','⚃','⚄','⚅'];
function raidBoss(d=today()){const w=Math.floor((Date.parse(d+'T00:00:00Z')/864e5+3)/7);return BOSSES[((w%BOSSES.length)+BOSSES.length)%BOSSES.length]}
function raidDay(){const R=DB._raid=OBJ(DB._raid),t=today();R.days=OBJ(R.days);Object.keys(R.days).forEach(k=>{if(k<addDays(t,-3))delete R.days[k]});
  const D=R.days[t]=OBJ(R.days[t]);D.f=NUM(D.f);D.p=NUM(D.p);R.w=NUM(R.w);R.g=NUM(R.g);return{R,D}}
/* 보스전 문은 '교과서 한 걸음'에서 해결한 차시가 RAID.NEED_LES개 이상일 때 열려요. 해결 = 걸음 마무리 또는 같이 풀기/혼자 풀기 3문제 */
const lesSolved=id=>{if(typeof lessonTrackDone==='function'&&lessonTrackDone(id)>=1)return true;const p=DB[id];return!!p&&(NUM(p.steps)>0||(!!p.prac&&NUM(p.prac.solved)>=3))};
const raidLessons=()=>LESSONS.filter(l=>l.ready&&!l.hidden&&(typeof OPEN_UNITS==='undefined'||!l.unit||OPEN_UNITS.includes(l.unit)));
const raidSolved=()=>raidLessons().filter(l=>lesSolved(l.id));
function raidPool(tier){const ok=new Set(raidSolved().map(l=>l.id));return((window.BOSS_BANK||{})[tier]||[]).filter(it=>!it.les||ok.has(it.les))}
function raidTix(){const{D}=raidDay(),t=today(),drill=NUM(dayState().c.drill)>0||OBJ(DB._drill).last===t,les=raidSolved().length,open=les>=RAID.NEED_LES;
  return{drill,les,open,free:open&&drill&&!D.f,paidLeft:open&&D.f?Math.max(0,RAID.PAID_MAX-D.p):0,played:D.f+D.p}}
const titleChip=id=>{if(!id||id==='none')return'';const it=shopItem('title',id);return it&&it.id===id?`<div class="ti-chip on-av">🏅 ${it.nm}</div>`:''};
/* 연속 보호 방패: 하루(이상) 빠졌을 때, 가진 방패만큼 연속 일수를 이어 줘요 */
function shieldCheck(){const M=me(),t=today(),y=addDays(t,-1);if(!M.last||M.last>=y||NUM(M.streak)<2)return;
  let gap=0,d=M.last;while(d<y&&gap<8){d=addDays(d,1);gap++}
  if(gap<1||gap>shieldLeft())return;const S=shopState();S.shieldUsed=NUM(S.shieldUsed)+gap;M.last=y;save();
  setTimeout(()=>toast(`🛡️ 연속 보호 방패 ${gap}개를 써서 연속 ${M.streak}일이 그대로 이어졌어요!`),300)}
award=(f=>function(n,k,w){shieldCheck();return f(n,k,w)})(award);

function raidStripHTML(short){const t=raidTix(),n=(t.free?1:0)+t.paidLeft;
  return`<a class="raid-strip" href="#boss"><span>⚔️ <b>${short?'도전하러 가기 →':'오늘의 보스 도전'}</b>${short?'':' · '+esc(raidBoss().nm)}</span><small>${!t.open?`주요 학습 ${t.les}/${RAID.NEED_LES}차시 해결하면 열려요`:t.free?'무료 입장권 있어요!':t.drill?(n?`추가 입장 ${n}번 가능`:'오늘은 다 했어요'):'오늘의 계산을 끝내면 무료 입장'}</small></a>`}
function raidLootCount(){const S=shopState(),fr=shopCat('frame').items.filter(i=>i.bossOnly),ti=shopCat('title').items.filter(i=>i.bossOnly);
  return{tix:bonusLeft(),shield:shieldLeft(),pcs:NUM(S.couponPcs)%3,coupons:Math.floor(NUM(S.couponPcs)/3),fr:fr.filter(i=>owns('frame',i.id)).length,frN:fr.length,ti:ti.filter(i=>owns('title',i.id)).length,tiN:ti.length}}
function raidLobby(host){if(!host)return;const b=raidBoss(),t=raidTix(),{R}=raidDay(),L=raidLootCount(),mode=RAID_MODES[raidModeNow()];
  const btns=!t.open?`<a class="btn primary" href="#unit-${UNIT_ID}">주요 학습 하러 가기 → (해결한 차시 ${t.les}/${RAID.NEED_LES})</a>`:t.free?`<button type="button" class="btn primary raidGo" data-pay="0">🎟️ 무료 입장권으로 도전!</button>`
    :!t.drill?`<a class="btn primary" href="#drill">오늘의 계산 하고 무료 입장권 받기 →</a>`
    :t.paidLeft?`<button type="button" class="btn primary raidGo" data-pay="1">${RAID.COST}포인트로 한 번 더 (오늘 ${t.paidLeft}번 남음)</button>`
    :`<span class="muted">오늘 도전은 다 했어요. 내일 새 입장권이 생겨요!</span>`;
  host.innerHTML=`<div class="card panel raid-lobby">
    <div class="rl-top"><div class="rl-pic"></div><div class="rl-info"><span class="stage-tag">이번 주 보스 · ${mode.nm}</span><h2>${esc(b.nm)}</h2>
      <p>${mode.d} 정답을 맞히면 <b>타이밍 게이지</b>를 눌러 더 세게! 틀리면 번쩍 뜨는 <b>🛡️ 막기</b>를 재빨리 눌러요.</p>
      <div class="rl-act">${btns}</div>
      ${t.open?`<p class="rl-les">📚 내가 해결한 차시 <b>${t.les}개</b>의 개념만 문제로 나와요: ${raidSolved().map(l=>esc(l.title)).join(' · ')}</p>`:`<p class="rl-les">🔒 <b>주요 학습</b>에서 차시를 <b>${RAID.NEED_LES}개 이상</b> 해결하면 열려요. (같이 풀기를 끝까지 하거나, 혼자 풀기 3문제) · 지금 <b>${t.les}/${RAID.NEED_LES}</b></p>`}
      <small class="muted">하루 최대 3판${R.g?` · 내 전적 ${R.w}승 / ${R.g}판`:''}</small></div></div>
    <div class="rl-loot">
      <a href="#shop" title="상점에서 쓸 수 있어요">🎟️ 캡슐 뽑기권 <b class="rm">${L.tix}</b></a>
      <span title="하루 빠져도 연속 일수를 지켜 줘요">🛡️ 연속 보호 방패 <b class="rm">${L.shield}</b></span>
      <span title="조각 3개 = 쿠폰 1장">🎫 대면 수업 쿠폰 조각 <b class="rm">${L.pcs}/3</b>${L.coupons?` · 완성 쿠폰 <b class="rm">${L.coupons}</b>장 (선생님께 보여 주세요)`:''}</span>
      <a href="#shop">🖼️ 보스 한정 프레임 <b class="rm">${L.fr}/${L.frN}</b> · 칭호 <b class="rm">${L.ti}/${L.tiN}</b></a></div></div>`;
  mountSpin($('.rl-pic',host),y=>bossSVG(b,150,y),{speed:0.5});
  $$('.raidGo',host).forEach(x=>x.onclick=()=>raidOpen(x.dataset.pay==='1',()=>raidLobby(host)))}

function raidPick(tier,G){/* [T30] 차시 그림 문제를 먼저 섞어 봐요(js/04b-boss-mix.js). 안 나오면 보스 문제 은행 */
  if(window.BOSS_MIX){const mq=BOSS_MIX.pick(tier,G);if(mq)return mq}
  if(tier==='auto')tier=raidBankTier(G);
  const B=raidPool(tier);if(!B.length)return null;const want=G.units[G.qi%G.units.length];let q=null,qit=null,qsd=0;
  for(let k=0;k<40;k++){const it=B[Math.floor(Math.random()*B.length)],sd=1+Math.floor(Math.random()*99998);let c;try{c=typeof it==='function'?it(mulberry(sd)):Object.assign({},it)}catch(e){continue}
    if(!c||!c.q)continue;if(it.les&&!c.les)c.les=it.les;if(G.used.has(c.q)&&k<36)continue;q=c;qit=it;qsd=sd;if(k<30&&c.unit!==want)continue;break}
  if(!q)return null;G.used.add(q.q);if(q.type==='choice')q.choices=shuffle(Math.random,q.choices||[]);if(!q.type)q.type='num';
  if(window.BOSS_MIX)BOSS_MIX.bankSrc(q,tier,((window.BOSS_BANK||{})[tier]||[]).indexOf(qit),qsd);return q}

function raidChestSVG(gold,size=96){const c=gold?['#ffd23f','#c98a00','#fff3b0']:['#cfd6e4','#7d889e','#f2f5fa'];
  return`<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="36" ry="5" fill="rgba(0,0,0,.18)"/>
   <rect x="14" y="44" width="72" height="42" rx="6" fill="${c[0]}" stroke="#1d2640" stroke-width="3.5"/><path class="lid" d="M14 46 V34 a12 12 0 0 1 12-12 h48 a12 12 0 0 1 12 12 V46 z" fill="${c[2]}" stroke="#1d2640" stroke-width="3.5"/>
   <rect x="14" y="44" width="72" height="8" fill="${c[1]}" stroke="#1d2640" stroke-width="3"/><rect x="42" y="40" width="16" height="20" rx="3" fill="#1d2640"/><circle cx="50" cy="49" r="3" fill="${c[0]}"/>
   ${gold?'<path d="M24 30l3 5 5 1-4 3 1 6-5-3-5 3 1-6-4-3 5-1z" fill="#fff"/>':''}</svg>`}

/* 보물상자 내용: 꽝 없음. 이번 주 보스의 한정 프레임·칭호가 섞여 있어요 */
function raidLoot(gold,boss,rare){rare=rare||1;const S=shopState(),fr=shopCat('frame').items.find(i=>i.bossOnly===boss.id),ti=shopCat('title').items.find(i=>i.bossOnly===boss.id);
  const W=[['pts',gold?20:35],['tix',gold?22:12],['shield',gold?15:20],['coupon',18]];
  if(fr&&!owns('frame',fr.id))W.push(['frame',(gold?15:8)*rare]);if(ti&&!owns('title',ti.id))W.push(['title',(gold?10:4)*rare]);W[1][1]*=rare;
  if(!gachaInfo().pool.length)W.splice(1,1);
  let roll=Math.random()*W.reduce((a,b)=>a+b[1],0),k=W[0][0];for(const w of W){roll-=w[1];if(roll<=0){k=w[0];break}}
  const n=gold?15+Math.floor(Math.random()*11):8+Math.floor(Math.random()*5);
  return{pts:{k,ic:'💰',nm:`포인트 주머니 +${n}`,d:'바로 쓸 수 있는 포인트예요.',n},tix:{k,ic:'🎟️',nm:'캡슐 뽑기권 1장',d:'상점에서 하루 횟수와 상관없이, 아직 없는 캐릭터만 나와요.'},
    shield:{k,ic:'🛡️',nm:'연속 보호 방패 1개',d:'하루 빠져도 연속 일수를 지켜 줘요.'},coupon:{k,ic:'🎫',nm:'대면 수업 쿠폰 조각 1개',d:'3개 모으면 방과후 수업 보너스 쿠폰 1장!'},
    frame:fr&&{k,ic:'🖼️',nm:`보스 한정 프레임 ‘${fr.nm}’`,d:'상점 프로필 프레임에서 바로 쓸 수 있어요.',id:fr.id,cls:fr.cls},
    title:ti&&{k,ic:'🏅',nm:`보스 한정 칭호 ‘${ti.nm}’`,d:'상점 칭호 탭에서 달 수 있어요.',id:ti.id}}[k]}
function raidApply(x){const S=shopState();
  if(x.k==='pts')award(x.n,null,'보물상자 포인트 주머니');
  else if(x.k==='tix')S.bonusGot=NUM(S.bonusGot)+1;
  else if(x.k==='shield')S.shieldGot=NUM(S.shieldGot)+1;
  else if(x.k==='coupon'){S.couponPcs=NUM(S.couponPcs)+1;if(S.couponPcs%3===0)setTimeout(()=>celebrate('🎫 쿠폰 조각 3개! 대면 수업 보너스 쿠폰 1장이 완성됐어요'),900)}
  else if(x.k==='frame')S.own['frame:'+x.id]=1;
  else if(x.k==='title')S.own['title:'+x.id]=1;
  save()}

function raidOpen(paid,onClose){
  const old=$('.raid-ov');if(old)old.remove();
  const boss=raidBoss(),ov=el(`<div class="raid-ov" role="dialog" aria-modal="true" aria-label="오늘의 보스 도전"><div class="raid-box"><div class="raid-top"></div><div class="raid-stage"></div></div></div>`);
  document.body.appendChild(ov);document.body.classList.add('raid-lock');
  const top=$('.raid-top',ov),stage=$('.raid-stage',ov);let G=null,keyFn=null,timers=[],closed=false;
  const later=(f,ms)=>{const id=setTimeout(()=>{if(!closed)f()},ms);timers.push(id);return id};
  const close=()=>{if(closed)return;closed=true;timers.forEach(clearTimeout);ov.remove();document.body.classList.remove('raid-lock');removeEventListener('keydown',onKey,true);removeEventListener('hashchange',close);activeBox=null;if(window.BOSS_MIX)BOSS_MIX.reset();if(onClose)onClose()};
  const onKey=e=>{if(e.key==='Escape'&&(!G||G.over)){close();return}if((e.key===' '||e.code==='Space')&&keyFn){e.preventDefault();e.stopPropagation();keyFn()}};
  addEventListener('keydown',onKey,true);addEventListener('hashchange',close);
  const buzz=ms=>{try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}};

  /* 1) 준비: 난이도 · 물약 */
  function prep(){const ptsNeed=()=>(paid?RAID.COST:0)+(opt.time?RAID.POT:0)+(opt.heart?RAID.POT:0);
    top.innerHTML=`<b>⚔️ ${esc(boss.nm)} · 준비</b><button type="button" class="btn ghost raid-x">닫기</button>`;$('.raid-x',top).onclick=close;
    const draw=()=>{const need=ptsNeed(),lack=need>balance();
      stage.innerHTML=`<div class="rp-prep"><div class="rp-boss"></div>
        <h3>어떤 보스와 싸울까요?</h3><p class="rp-note">내 길은 그대로예요. 보스마다 나오는 문제 걸음이 달라요. 보상은 같아요. 이기면 <b>${RAID.WIN}포인트</b>와 보물상자, 셀수록 <b>희귀 아이템</b>이 잘 나와요.</p><div class="rp-modes three">${Object.entries(RAID_BOSS).map(([k,m])=>`<button type="button" class="rp-mode ${opt.mode===k?'on':''}" data-t="${k}"><b>${m.ic} ${m.nm}</b><small>${m.d} · 체력 ${m.hp} · 문제마다 ${RAID.SEC.normal+m.sec}초</small><small class="rp-rare">희귀 아이템 ${'★'.repeat(m.star)}${'☆'.repeat(3-m.star)}</small></button>`).join('')}</div>
        <h3>물약 (선택)</h3><div class="rp-pots">
          <button type="button" class="rp-pot ${opt.time?'on':''}" data-p="time">⏳ 시간 연장 +15초 <small>${RAID.POT}포인트</small></button>
          <button type="button" class="rp-pot ${opt.heart?'on':''}" data-p="heart">❤️ 예비 하트 +1 <small>${RAID.POT}포인트</small></button></div>
        <p class="rp-cost">${need?`이번 판에 쓸 포인트 <b class="rm">${need}</b> · 쓸 수 있는 포인트 <b class="rm">${balance()}</b>`:'🎟️ 무료 입장권을 써요.'}${lack?` <span class="bad">· ${need-balance()}포인트가 모자라요</span>`:''}</p>
        <button type="button" class="btn primary rp-go" ${lack?'disabled':''}>🎲 운명의 주사위 굴리고 시작!</button></div>`;
      mountSpin($('.rp-boss',stage),y=>bossSVG(boss,120,y),{speed:0.6});
      $$('.rp-mode',stage).forEach(b=>b.onclick=()=>{opt.mode=b.dataset.t;draw()});
      $$('.rp-pot',stage).forEach(b=>b.onclick=()=>{opt[b.dataset.p]=!opt[b.dataset.p];draw()});
      $('.rp-go',stage).onclick=()=>{const t=raidTix(),need=ptsNeed();if(paid?!t.paidLeft:!t.free){toast('입장권이 없어요.');close();return}if(!raidPool('normal').length&&!raidPool('hard').length){toast('아직 낼 문제가 없어요. 주요 학습을 먼저 해요.');return}if(need>balance()){draw();return}
        const{R,D}=raidDay();if(paid)D.p+=1;else D.f=1;R.g+=1;if(need)shopState().spent+=need;save();updatePill();dice()}};
    const opt={mode:'normal',time:false,heart:false};draw();
    prep.opt=opt}

  /* 2) 운명의 주사위 */
  function dice(){const opt=prep.opt,face=1+Math.floor(Math.random()*6),D=DICE[face];
    top.innerHTML=`<b>🎲 운명의 주사위</b>`;
    stage.innerHTML=`<div class="rd-wrap"><div class="rd-die" aria-live="polite">⚀</div><div class="rd-res"></div></div>`;
    const die=$('.rd-die',stage);let k=0;const spin=()=>{die.textContent=DICE_FACE[1+(k++%6)];if(k<14)later(spin,50+k*12)};if(!reduced)spin();
    later(()=>{die.textContent=DICE_FACE[face];die.classList.add('land');buzz(30);
      $('.rd-res',stage).innerHTML=`<div class="rd-buff f${face}"><span class="ic">${D.ic}</span><b>${face} · ${D.nm}</b><small>${D.d}</small></div><button type="button" class="btn primary rd-go">전투 시작! (스페이스)</button>`;
      const go=()=>{keyFn=null;start(opt,face)};$('.rd-go',stage).onclick=go;keyFn=go},reduced?200:1150)}

  /* 3) 전투 */
  function start(opt,face){const tier='auto',BM=RAID_BOSS[opt.mode]||RAID_BOSS.normal,maxH=RAID.HEARTS+(opt.heart?1:0);
    G={tier,mode:opt.mode,bm:BM,face,hp:BM.hp,max:BM.hp,hearts:maxH,maxH,sec:RAID.SEC.normal+BM.sec+(face===3?10:0)-(face===1?5:0)+(opt.time?15:0),
      luck:face===2,guard:false,combo:0,best:0,allCombo:false,perfect:0,good:0,hits:0,shots:0,missed:[],used:new Set(),units:shuffle(Math.random,raidUnits(tier)),qi:0,over:false,asked:[],mult:face===6?2:face===5?1.5:1,zone:face===4?2:1};
    stage.innerHTML=`<div class="rb-arena"><div class="rb-boss"><div class="rb-hp"><i></i><span></span></div><div class="rb-pic"></div></div>
      <div class="rb-lane"><div class="rb-bomb"><span class="bi">💣</span><b class="bt"></b></div></div><div class="rb-wall" aria-hidden="true"></div><div class="rb-me" title="내 캐릭터">${avatarThumb(myEq(),58)}</div><div class="rb-fx"></div></div>
      <div class="rb-card"><div class="rb-meta"></div><div class="rb-q"></div><div class="rb-ans"></div></div>`;
    mountSpin($('.rb-pic',stage),y=>bossSVG(boss,108,y),{speed:0.7});drawTop();drawHP();next()}
  function drawTop(){if(!G)return;const D=DICE[G.face];
    top.innerHTML=`<span class="rh-hearts" aria-label="하트 ${G.hearts}개">${'❤️'.repeat(G.hearts)}${'🤍'.repeat(Math.max(0,G.maxH-G.hearts))}</span><span class="rh-buff" title="${D.d}">${D.ic} ${D.nm}</span>${G.combo>=2?`<span class="rh-combo">PERFECT ×${G.combo}</span>`:''}${G.allCombo?'<span class="rh-combo gold">황금 상자 승급!</span>':''}<button type="button" class="btn ghost raid-x">그만하기</button>`;
    const x=$('.raid-x',top);x.onclick=()=>{if(G.over){close();return}if(x.dataset.sure){finish(false,true);return}x.dataset.sure=1;x.textContent='정말 그만할까요? 한 번 더 누르면 끝나요'}}
  function drawHP(){const i=$('.rb-hp i',stage),s=$('.rb-hp span',stage);if(i)i.style.width=Math.max(0,G.hp/G.max*100).toFixed(1)+'%';if(s)s.textContent=`체력 ${Math.max(0,G.hp)} / ${G.max}`}
  function fx(html,cls){const lay=$('.rb-fx',stage);if(!lay)return;const d=el(`<span class="rfx ${cls||''}">${html}</span>`);lay.appendChild(d);later(()=>d.remove(),1400)}
  function next(){if(!G||G.over)return;const q=raidPick(G.tier,G);G.qi++;
    if(!q){stage.innerHTML='<p class="muted">문제를 불러오지 못했어요. 새로 고침해 주세요.</p>';return}
    G.q=q;G.shots++;G.state='ans';
    $('.rb-meta',stage).innerHTML=`<span class="rb-unit">${esc(q.unit||'')}</span><span>폭탄 ${G.shots}번째</span>`;$('.rb-q',stage).innerHTML=q.q;G.asked.push(q);if(window.BOSS_MIX)BOSS_MIX.show(stage,q,G);
    const bomb=$('.rb-bomb',stage);bomb.className='rb-bomb';bomb.style.top='0%';
    const box=$('.rb-ans',stage);box.innerHTML='';box.appendChild(answerUI(q,v=>{if(G.state!=='ans')return;const ok=check(q,v);
      if(ok==='nopi'){toast('답 끝에 π를 붙여요.');return false}if(ok==='nosign'){toast('부호(+, −)를 붙여요.');return false}
      if(ok===true){if(window.BOSS_MIX)BOSS_MIX.miss(q,true);hitPhase();return true}wrong(String(v));return true}));
    const t0=performance.now(),lim=(G.sec+(q.extraSec||0))*1000,bt=$('.bt',bomb);
    const tick=now=>{if(closed||G.over||G.state!=='ans'||G.q!==q)return;const p=Math.min(1,(now-t0)/lim),left=Math.ceil((lim-(now-t0))/1000);
      bomb.style.top=(p*100).toFixed(2)+'%';bt.textContent=Math.max(0,left);bomb.classList.toggle('hurry',left<=10);
      if(p>=1){wrong(null);return}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
  /* 정답 → 저스트 타이밍 게이지 */
  function hitPhase(){G.state='gauge';G.hits++;const box=$('.rb-ans',stage),gw=RAID.GOLD*G.zone,ow=RAID.GOOD;
    box.innerHTML=`<div class="rg"><p class="rg-t">정답! 가운데 <b>황금 존</b>에 맞춰 누르면 PERFECT!</p><div class="rg-bar"><i class="rg-good" style="left:${50-ow}%;width:${ow*2}%"></i><i class="rg-gold" style="left:${50-gw}%;width:${gw*2}%"></i><b class="rg-cur"></b></div>
      <button type="button" class="btn primary rg-hit">지금! (스페이스)</button></div>`;
    activeBox=null;const cur=$('.rg-cur',box),t0=performance.now(),per=reduced?1200:RAID.GAUGE_PER;let done=false,p=0;
    const tick=now=>{if(done||closed||!G||G.over)return;const ph=((now-t0)/per)%2;p=ph<1?ph:2-ph;cur.style.left=(p*100).toFixed(2)+'%';if(now-t0>=RAID.GAUGE_MS){hit(null);return}requestAnimationFrame(tick)};
    const hit=pp=>{if(done)return;done=true;keyFn=null;const d=Math.abs((pp==null?-1:pp)*100-50);
      const g=pp==null?'late':d<=gw?'perfect':d<=ow?'good':'miss';strike(g)};
    const tap=e=>{if(e)e.preventDefault();hit(p)};$('.rg-hit',box).onclick=tap;$('.rg-bar',box).onpointerdown=tap;keyFn=tap;requestAnimationFrame(tick)}
  function strike(g){if(!G||G.over)return;const m={perfect:2,good:1.3,miss:1,late:1}[g],dmg=Math.round(RAID.BASE*m*G.mult);
    if(g==='perfect'){G.perfect++;G.combo++;G.best=Math.max(G.best,G.combo);if(G.combo>=3&&!G.allCombo){G.allCombo=true;later(()=>toast('🌟 PERFECT 3연속! 이기면 황금 상자로 승급해요'),500)}}else{G.combo=0;if(g==='good')G.good++}
    G.hp-=dmg;const bomb=$('.rb-bomb',stage);if(bomb)bomb.classList.add('fly');
    fx(`${g==='perfect'?'PERFECT!':g==='good'?'GOOD!':'명중!'} <b>−${dmg}</b>`,g);buzz(g==='perfect'?[20,30,40]:25);
    const pic=$('.rb-pic',stage);if(pic&&!reduced){pic.classList.remove('hit');void pic.offsetWidth;pic.classList.add('hit')}
    $('.rb-ans',stage).innerHTML=`<p class="rg-t">${g==='perfect'?'⚡ 완벽한 타이밍! 데미지 2배':g==='good'?'좋아요! 데미지 1.3배':'정답이라 기본 데미지는 그대로 들어가요.'}</p>`;
    drawTop();drawHP();later(()=>{if(G.hp<=0)finish(true);else next()},1100)}
  /* 오답·시간 초과 → 1.2초 긴급 막기 */
  function wrong(v){if(G.state!=='ans')return;G.state='hurt';G.combo=0;const q=G.q;G.missed.push({q,v});if(window.BOSS_MIX)BOSS_MIX.miss(q,false);activeBox=null;
    const bomb=$('.rb-bomb',stage);if(bomb){bomb.style.top='100%';bomb.classList.add('boom')}
    $('.rb-ans',stage).innerHTML=`<p class="rg-t">${v==null?'⏰ 시간이 다 됐어요!':'앗, 아쉬워요!'} 정답은 <b>${esc(fmtAns(q))}</b> · 끝나고 다시 볼 수 있어요.</p>`;drawTop();
    if(G.luck){G.luck=false;fx('🍀 행운의 방패가 막았어요!','guard');later(next,1500);return}
    if(G.guard){later(()=>hurt(),500);return}
    later(()=>{const ar=$('.rb-arena',stage);if(!ar)return;const b=el('<button type="button" class="rp-parry">🛡️ 막기!</button>');
      b.style.left=(4+Math.random()*70)+'%';b.style.top=(6+Math.random()*62)+'%';ar.appendChild(b);let done=false;
      const ok=e=>{if(e)e.preventDefault();if(done)return;done=true;keyFn=null;b.remove();G.guard=true;fx('⚡ 저스트 가드!','guard');buzz([15,20,15]);later(next,1300)};
      b.onpointerdown=ok;b.onclick=ok;keyFn=ok;later(()=>{if(done)return;done=true;keyFn=null;b.remove();hurt()},(G.bm&&G.bm.parry)||RAID.PARRY_MS)},450)}
  function hurt(){if(!G||G.over)return;G.hearts--;fx('💥 성벽이 흔들려요! 하트 −1','hurt');buzz(120);const a=$('.rb-arena',stage);if(a&&!reduced){a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake')}
    drawTop();later(()=>{if(G.hearts<=0)finish(false);else next()},1300)}

  /* 4) 끝: 이기면 보물상자 → 복기 */
  function finish(win,quit){if(G.over)return;G.over=true;G.state='end';keyFn=null;activeBox=null;const{R}=raidDay();if(win){R.w+=1;R.beat=OBJ(R.beat);R.beat[boss.id]=1}save();
    const gold=win&&(G.face===1||G.allCombo),picks=win?(G.face===6?2:1):0,got=[];
    const pts=[];const give=(n,k,why)=>{if(award(n,k,why))pts.push(`+${n} ${why}`)};
    if(!quit){give(5,'boss:'+today()+':raidfin','보스전을 끝까지 했어요')}
    if(win){give(RAID.WIN,null,'보스를 물리쳤어요');give(10,'rboss:'+boss.id,`${boss.nm} 첫 승리 (새 도전)`)}
    if(win)chest(gold,picks,got,()=>summary(win,gold,got,pts,quit));else summary(win,gold,got,pts,quit)}
  function chest(gold,left,got,done){top.innerHTML=`<b>🎁 ${gold?'황금':'은'} 보물상자</b>`;
    const L=[0,1,2].map(()=>raidLoot(gold,boss,G.bm&&G.bm.rare));
    stage.innerHTML=`<div class="rc-wrap"><h3>${josa(boss.nm,'을','를')} 물리쳤어요! 상자를 하나 골라요${left>1?` <small>(잭팟! ${left}번 열어요)</small>`:''}</h3>
      <div class="rc-row">${L.map((_,i)=>`<button type="button" class="rc-chest ${gold?'gold':''}" data-i="${i}" aria-label="${i+1}번 상자">${raidChestSVG(gold)}</button>`).join('')}</div><div class="rc-res" aria-live="polite"></div></div>`;
    if(!got.length)celebrate('');
    $$('.rc-chest',stage).forEach(b=>b.onclick=()=>{if(stage.dataset.busy)return;stage.dataset.busy=1;const i=+b.dataset.i,x=L[i];b.classList.add('shake2');
      later(()=>{b.classList.remove('shake2');b.classList.add('open');raidApply(x);got.push(x);celebrate(`${x.ic} ${x.nm}!`);
        $$('.rc-chest',stage).forEach((c,j)=>{c.disabled=true;if(j!==i){c.classList.add('peek');c.insertAdjacentHTML('beforeend',`<span class="rc-peek">${L[j].ic}<small>${esc(L[j].nm)}</small></span>`)}});
        $('.rc-res',stage).innerHTML=`<div class="rc-got"><span class="ic">${x.ic}</span><b>${esc(x.nm)}</b><small>${esc(x.d)}</small></div><button type="button" class="btn primary rc-next">${left>1?'한 번 더 열기!':'결과 보기'}</button>`;
        $('.rc-next',stage).onclick=()=>{delete stage.dataset.busy;if(left>1)chest(gold,left-1,got,done);else done()}},reduced?100:900)})}
  function summary(win,gold,got,pts,quit){let retry=0;
    top.innerHTML=`<b>${win?'🏆 승리!':quit?'도전 끝':'💥 이번엔 아쉬워요'}</b><button type="button" class="btn ghost raid-x">닫기</button>`;$('.raid-x',top).onclick=close;
    const t=raidTix(),more=t.free||t.paidLeft;
    stage.innerHTML=`<div class="rs-wrap"><div class="rs-head ${win?'win':''}"><div class="rs-pic"></div><div><h3>${win?`${josa(boss.nm,'을','를')} 물리쳤어요!`:quit?'여기까지 했어요.':`${boss.nm}에게 이번엔 졌어요.`}</h3>
        <p>${win?(gold?'황금 상자를 열었어요!':'은 상자를 열었어요!'):'괜찮아요. 놓친 문제를 다시 풀면 다음 판이 훨씬 쉬워져요.'}</p></div></div>
      <div class="rs-stats"><span>맞힌 폭탄 <b class="rm">${G.hits}</b>/${G.shots}</span><span>PERFECT <b class="rm">${G.perfect}</b></span><span>최고 연속 <b class="rm">${G.best}</b></span><span>남은 하트 <b class="rm">${Math.max(0,G.hearts)}</b></span></div>
      ${got.length?`<div class="rs-got">${got.map(x=>`<span>${x.ic} ${esc(x.nm)}</span>`).join('')}</div>`:''}
      ${pts.length?`<p class="rs-pts">받은 포인트: ${pts.join(' · ')}</p>`:''}
      ${G.missed.length?`<h3>💡 놓친 문제 핵심 복기</h3><p class="muted" style="margin-top:0">다시 풀어서 맞히면 문제마다 <b>+2</b> (이번 판 최대 2문제)</p><ol class="rs-miss">${G.missed.map((m,i)=>`<li data-i="${i}"><span class="rb-unit">${esc(m.q.unit||'')}</span><div class="rs-q">${m.q.q}</div>
        <div class="rs-tip">정답 <b>${esc(fmtAns(m.q))}</b>${m.v!=null?` <span class="muted">(내 답: ${esc(m.v)})</span>`:' <span class="muted">(시간 초과)</span>'}<br>${m.q.tip||''}</div><button type="button" class="btn t-mini rs-retry">다시 풀어 보기</button><div class="rs-box"></div></li>`).join('')}</ol>`:'<p class="rs-clean">🌟 놓친 문제 없이 끝냈어요!</p>'}
      <div class="rs-act">${more?`<button type="button" class="btn primary rs-again">${t.free?'무료 입장권으로 또 도전':`${RAID.COST}포인트로 한 번 더`}</button>`:''}<button type="button" class="btn rs-close">닫기</button></div></div>`;
    const rp=$('.rs-pic',stage);if(win)rp.innerHTML=raidChestSVG(gold,90);else mountSpin(rp,y=>bossSVG(boss,90,y),{speed:0.5});
    $('.rs-close',stage).onclick=close;const ag=$('.rs-again',stage);if(ag)ag.onclick=()=>{const tt=raidTix();paid=!tt.free;G=null;prep()};
    $$('.rs-miss li',stage).forEach(li=>{const m=G.missed[+li.dataset.i],btn=$('.rs-retry',li),bx=$('.rs-box',li);
      btn.onclick=()=>{btn.remove();$('.rs-tip',li).classList.add('hide');const q=Object.assign({},m.q);bx.appendChild(answerUI(q,v=>{const ok=check(q,v);if(ok==='nopi'){toast('답 끝에 π를 붙여요.');return false}if(ok!==true)return false;
        bx.innerHTML=`<p class="rs-ok">맞혔어요! ${retry<2?'':'(포인트는 이번 판 2문제까지)'}</p>`;$('.rs-tip',li).classList.remove('hide');if(retry<2){retry++;award(2,null,'놓친 문제를 다시 풀어 맞혔어요')}activeBox=null;return true}))}})
    if(window.BOSS_MIX)BOSS_MIX.summary(stage,G)}
  prep()}
const BOSS_BANK_UNITS=()=>((window.BOSS_BANK||{}).units||['원과 부채꼴','입체도형','좌표평면과 그래프']).slice();
/* 이 학생이 실제로 받을 수 있는 단원만 돌아가며 내요 */
/* [T30] 보스 문제 은행: 광폭 보스(🌳)일 때 어려운 문제를 반쯤 섞어요 */
function raidBankTier(G){return G&&G.mode==='rage'&&raidPool('hard').length&&Math.random()<0.5?'hard':'normal'}
function raidUnits(tier){const u=new Set();(tier==='auto'?raidPool('normal').concat(raidPool('hard')):raidPool(tier)).forEach(it=>{try{const q=typeof it==='function'?it(Math.random):it;if(q&&q.unit)u.add(q.unit)}catch(e){}});return u.size?[...u]:BOSS_BANK_UNITS()}