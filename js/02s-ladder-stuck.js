/* [T227] 🌿 계단 '막히면 그 칸 연산 잇기' HG_STUCK — 선생님 2026-12-14 결정(교육 상담 스레드로 전해 받음). 좌표 계단(유형 1 · 2)에서 먼저 해 보고 넓혀요(넓히기는 따로 여쭤요).
 * 늘 보이던 '계산이 어렵나요?' 대신: 계단 글(ladder)에 stuck:1을 주면, 막힘 신호가 올 때만 그 자리에서 한 줄 권해요("이 칸은 ○○을 써요. 같이 볼까요?", 누르기 하나).
 * 칸(문제 단계)마다 op:{topic, nm} = 쓰는 연산 · 뜻 꼬리표. 틀린 답이 그 연산 탓인지는 단계의 wop(s) → {topic, nm} | null(없으면 op).
 * 막힘 신호: ① 그 연산 탓인 오답 ② 한 칸에서 IDLE_MS 동안 아무것도 안 누름(처음 40초, 기록 보고 고쳐요) ③ 계단 중간에 나감(기록만) ④ 🙋 모르겠어요(가장 확실한 신호, HG_ASK.open을 감싸 그 칸 꼬리표로 기록 · 🙋 창이 이미 도움이라 권함은 띄우지 않아요).
 * 신호가 오면 DB._needCalc = 그 연산(권함을 안 눌러도 다음 날 오늘의 길잡이 · 오늘의 계산 '집중할 칸'으로).
 * 기록: DB[차시].ld[유형].sk = {칸 이름:{w 틀림, i 멈춤}} · 교사 화면은 HG_LADDER.teacherHTML의 '계단 칸에서 막힌 곳'.
 * 틀려도 괜찮다는 한마디는 처음 한 번만(DB._me.once.ldok). 말은 AI가 썼고 선생님 말투 검토 전이에요.
 */
(()=>{
'use strict';
const IDLE_MS=40000;
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const sv=()=>{if(typeof save==='function')save()};
/** 받침에 맞춰 을/를 */
const eul=w=>{const c=String(w||'').trim().slice(-1).charCodeAt(0);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'을':'를'};
/** 화면 없음: 틀린 단계 s가 어떤 연산 탓인지({topic, nm} | null) */
function wrongOp(s){if(!isObj(s))return null;if(typeof s.wop==='function'){const o=s.wop(s);return isObj(o)&&o.topic?o:null}return isObj(s.op)&&s.op.topic?s.op:null}
/** 화면 없음: 칸 기록 하나 늘리기. kind 'w' 틀림 · 'i' 멈춤 */
function bump(R,cell,kind){if(!isObj(R)||!cell)return;R.sk=isObj(R.sk)?R.sk:{};const c=isObj(R.sk[cell])?R.sk[cell]:(R.sk[cell]={w:0,i:0});c[kind]=(Number(c[kind])||0)+1}
const offer=op=>`💡 이 칸은 <b>${op.nm}</b>${eul(op.nm)} 써요. 같이 볼까요?`;
let live=null;   /* 지켜보는 문제는 늘 하나(화면을 새로 그리면 옛 것은 조용히 끝내요) */
const OK_LINE='틀려도 괜찮아요. 어디서 막혔는지 같이 찾아요.';
/** 문제 하나 지켜보기. o={main, prob, cell, R, lid, show(op, 줄 HTML)|null}. 돌려줌 {step(i), wrong(s), end()} */
/* 🙋 모르겠어요 창을 열면 지금 지켜보는 칸에 막힘으로 남겨요(한 번만 감싸요) */
function hookAsk(){const A=/** @type {any} */(window).HG_ASK;if(!A||typeof A.open!=='function'||A.open._stk)return;const f=A.open;A.open=function(){try{if(live)live.ask()}catch(e){}return f.apply(this,arguments)};A.open._stk=1}
function watch(o){
  if(live)live.end();hookAsk();
  const steps=(o.prob&&o.prob.steps)||[];let cur=0,fired=false,done=false,t=null;
  const opAt=i=>{const s=steps[i];return s&&isObj(s.op)&&s.op.topic?s.op:null};
  const fire=(op,kind)=>{bump(o.R,o.cell,kind);
    if(op&&o.show){DB._needCalc={id:op.topic,from:o.lid,at:Date.now()};if(!fired){fired=true;o.show(op,offer(op))}}
    sv()};
  const arm=()=>{clearTimeout(t);if(done)return;t=setTimeout(()=>{if(done||!o.main.isConnected)return;fire(opAt(cur),'i')},IDLE_MS)};
  /* 주소가 바뀌어도 이 문제가 화면에 그대로거나, 같은 차시 유형 익히기를 다시 그린 것이면(바로 가기 · 화면 새로 그림) 나간 게 아니에요 */
  const stay=()=>{const h=String(location.hash||'');return h.indexOf('#go=')===0||h.indexOf('#'+o.lid+'-steps')===0};
  const leave=()=>setTimeout(()=>{if(done)return;if(o.main.isConnected){window.addEventListener('hashchange',leave,{once:true});return}if(stay())return;done=true;clearTimeout(t);bump(o.R,o.cell,'i');const op=opAt(cur);if(op&&o.show)DB._needCalc={id:op.topic,from:o.lid,at:Date.now()};sv()},300);
  o.main.addEventListener('pointerdown',arm,true);window.addEventListener('hashchange',leave,{once:true});arm();
  const me={
    step(i){cur=i;arm()},
    wrong(s){const op=wrongOp(s);fire(op,'w');
      const u=isObj(DB._me)?DB._me:null;if(u&&!(isObj(u.once)&&u.once.ldok)){u.once=isObj(u.once)?u.once:{};u.once.ldok=1;sv();
        const d=document.createElement('div');d.className='ld-okline';d.textContent=OK_LINE;o.main.appendChild(d)}},
    ask(){if(done)return;bump(o.R,o.cell,'i');const op=opAt(cur);if(op&&o.show)DB._needCalc={id:op.topic,from:o.lid,at:Date.now()};sv()},
    end(){done=true;clearTimeout(t);window.removeEventListener('hashchange',leave)}};
  live=me;return me;
}
window.HG_STUCK={IDLE_MS,wrongOp,bump,offer,watch};
})();
