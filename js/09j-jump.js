/* [T105] 테스트 계정(1-20-50) 전용 '바로 가기' — HG_JUMP
 * 주소 끝에 #go=차시.걸음.탭.유형.칸 을 붙이면 그 화면으로 바로 가요. AI가 "이 화면을 봐 주세요"라고 할 때 링크로 줘요.
 *   예) #go=prop.2.steps.1.rev   정비례의 뜻과 식 · 🌿 · 유형 익히기 · 유형 1 · ③ 거꾸로 구하기
 *       #go=cent.2.practice       중심각과 호 · 🌿 · 차시 마무리
 *   걸음 1 🌱 · 2 🌿 · 3 🌳 / 탭 concept · steps · practice / 칸 goal · ex · s2 · s2b · rev · done(끝낸 화면)
 * 하는 일: 테스트 계정의 그 차시 걸음과 계단 칸을 바꾼 뒤 그 탭을 열어요(테스트 계정 기록만 바뀌어요. 다른 학생은 아무 일도 없어요).
 * 엔진에는 끼울 자리 1줄(유형 자동 열기: HG_JUMP.takeType).
 */
(()=>{
'use strict';
const TABS=['concept','steps','practice'];
/** '#go=prop.2.steps.1.rev' → {lid, tr, tab, no, st} 또는 null (화면 없음) */
function parse(hash){
  const m=/^#?go=([a-z0-9]+)(?:\.([123]))?(?:\.(concept|steps|practice))?(?:\.(\d+))?(?:\.(goal|ex|s2|s2b|rev|done))?$/.exec(String(hash||''));
  if(!m)return null;
  return{lid:m[1],tr:m[2]?+m[2]:2,tab:m[3]||'steps',no:m[4]?+m[4]:0,st:m[5]||''};
}
/** 계단 칸 이름 → 기록에 넣을 값. L이 없으면(계단이 없는 유형) null */
function ladderState(L,st){
  const H=/** @type {any} */(window).HG_LADDER;if(!H||!L||!st)return null;
  const S=H.stages(L),want=st==='s2'?'s20':st==='s2b'?'s21':st;
  if(st==='done')return{st:S.length-1,done:'l'};
  const i=S.indexOf(want);return i<0?null:{st:i};
}
let pendingType=null;
/** 엔진이 유형 익히기를 열 때 물어봐요: 바로 열 유형 번호(없으면 0). 화면이 두 번 그려질 수 있어서 3초 동안은 같은 답을 줘요 */
function takeType(lid){if(pendingType&&pendingType.lid===lid&&Date.now()-pendingType.at<3000)return pendingType.no;return 0}
const isTest=()=>{const L=/** @type {any} */(window).HG_LOC;return!!(L&&typeof L.isTestAccount==='function'&&L.isTestAccount())};
function go(){
  const J=parse(typeof location==='object'?location.hash:'');if(!J)return false;
  if(typeof LESSONS==='undefined'||typeof DB!=='object'||!DB)return false;
  const tell=t=>{if(typeof toast==='function')toast(t)};
  if(!isTest()){tell('바로 가기는 테스트 계정(1-20-50)으로 로그인했을 때만 돼요.');location.replace('#home');return true}
  const Les=LESSONS.find(l=>l.id===J.lid&&l.ready);
  if(!Les){tell(`'${J.lid}' 차시를 찾지 못했어요.`);location.replace('#home');return true}
  const D=/** @type {any} */(DB),p=D[J.lid]=D[J.lid]&&typeof D[J.lid]==='object'?D[J.lid]:{};
  p.track=J.tr;
  if(J.no&&J.tab==='steps'){
    const sp=window.HG_TRACKS&&HG_TRACKS.specs[J.lid],H=/** @type {any} */(window).HG_LADDER,L=H&&H.ladderOf(sp,J.no),ns=ladderState(L,J.st||'goal');
    if(ns){p.ld=p.ld&&typeof p.ld==='object'?p.ld:{};const gs=p.ld[J.no]&&p.ld[J.no].gs;p.ld[J.no]=Object.assign(gs?{gs}:{},ns)}
    pendingType={lid:J.lid,no:J.no,at:Date.now()};
  }
  if(typeof save==='function')save();
  tell(`🧭 ${Les.no}차시 ${Les.title}${J.no?` · 유형 ${J.no}`:''} 화면이에요.`);
  location.replace('#'+J.lid+'-'+J.tab);
  return true;
}
/* 주소가 바뀔 때, 그리고 처음 열 때(앱이 다 뜬 뒤) 한 번 */
if(typeof addEventListener==='function')addEventListener('hashchange',()=>{try{go()}catch(e){}});
let tries=0;const first=()=>{try{if(typeof route==='function'&&typeof LESSONS!=='undefined'){go();return}}catch(e){return}if(++tries<40)setTimeout(first,150)};
if(typeof setTimeout==='function')setTimeout(first,0);

window.HG_JUMP={parse,ladderState,takeType,go};
})();
