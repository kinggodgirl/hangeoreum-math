/* ───────── 게임: 길잡이 포인트 · 꾸미기 상점 · 우리 반 보스전 ───────── */
const hashStr=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
function celebrate(msg){if(msg)toast(msg);if(reduced)return;const box=el('<div class="confetti" aria-hidden="true"></div>');
  const cols=['#ffe266','#8ec5ff','#ff8f8f','#7fdcb8','#c7a7ff','#ffb59b'];
  for(let i=0;i<36;i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=cols[i%cols.length];p.style.animationDelay=(Math.random()*0.35)+'s';p.style.setProperty('--dx',(Math.random()*160-80)+'px');p.style.setProperty('--r',(Math.random()*720-360)+'deg');box.appendChild(p)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),2600)}

/* [T38] 오늘의 미션 = 오늘의 길잡이 (총정리 2-10 다). 따로 있던 미션 카드(옛 단계 문제·연습 문제·용어 카드 숫자)는 없애고,
   길잡이 줄 하나를 끝낼 때마다 +3, 다 하면 보너스 +10. 연속 일수는 '길잡이 다 한 날 연속 n일'(DB._mis {streak,last} 그대로 씀).
   포인트 1회 열쇠: 'mis:날짜:줄 이름'(les·drill) · 'misall:날짜' — tidyDB가 60일 지난 것을 지워요. 배지 mission5는 길잡이 다 한 날 수(cnt.misall). */
function dayState(){const t=today();let D=DB._day;if(!D||typeof D!=='object'||D.d!==t)D=DB._day={d:t,c:{},t:{},m:null};D.c=OBJ(D.c);D.t=OBJ(D.t);return D}
function dayBump(k,n=1){const D=dayState();D.c[k]=NUM(D.c[k])+n;checkMissions()}
function dayTerm(key){const D=dayState();if(D.t[key])return;D.t[key]=1;D.c.term=Object.keys(D.t).length;checkMissions()}
function missionStreak(){const S=OBJ(DB._mis),t=today();return(S.last===t||S.last===addDays(t,-1))?NUM(S.streak):0}
const guideRowKey=(x,i)=>x.les?'les':x.d6?'drill':'g'+i;
let _misBusy=false;
function checkMissions(){if(_misBusy||typeof guideSteps!=='function'||!DB||typeof DB!=='object')return;_misBusy=true;
  try{const D=dayState(),S=guideSteps();if(!Array.isArray(S)||!S.length)return;let got=0;
    S.forEach((x,i)=>{if(x.done&&award(3,'mis:'+D.d+':'+guideRowKey(x,i),'오늘의 길잡이 한 줄을 끝냈어요')){got++;toast(`오늘의 길잡이 · ${x.t} 끝! (+3)`)}});
    if(S.every(x=>x.done)&&award(10,'misall:'+D.d,'오늘의 길잡이를 다 했어요')){const M=DB._mis=OBJ(DB._mis);M.streak=(M.last===addDays(D.d,-1))?NUM(M.streak)+1:1;M.last=D.d;bump('misall');setTimeout(()=>celebrate(`오늘의 길잡이를 다 했어요! 보너스 +10 · 연속 ${M.streak}일`),700);got++}
    if(got)save()}
  catch(e){}finally{_misBusy=false}}
/* 홈 길잡이 카드 아래 한 줄: 받는 포인트와 연속 일수 */
function guidePtsNote(){const sk=missionStreak();return`<p class="g-pts">한 줄 끝낼 때마다 <b class="rm">+3</b> · 다 하면 보너스 <b class="rm">+10</b>${sk?` · 길잡이 다 한 날 <b>연속 ${sk}일</b>`:''}</p>`}
/* 예전 이름(다른 파일·옛 화면이 부를 수 있어요): 카드가 없으니 아무것도 그리지 않아요 */
function missionCardHTML(){return''}
function refreshMissionCard(){}
/* 차시에서 돌아오거나 다른 화면으로 옮길 때 길잡이 줄이 끝났는지 확인해요(차시 화면은 dayBump를 부르지 않아요) */
if(typeof addEventListener==='function')addEventListener('hashchange',()=>setTimeout(()=>{try{if(!/^#teacher/.test(location.hash||''))checkMissions()}catch(e){}},0));
/* 배지 '미션 수집가' 설명을 길잡이 기준으로(01-core.js BADGES는 그대로 두고 글만 바꿔요) */
{const b=typeof BADGES!=='undefined'&&Array.isArray(BADGES)&&BADGES.find(x=>x.k==='mission5');if(b){b.nm='길잡이 수집가';b.d='오늘의 길잡이를 다 한 날 5일'}}

/* 다면체 그리기 (SVG): 볼록 다면체라 앞을 보는 면만 그리면 겹치지 않아요 */
function shadeHex(hex,f){const n=parseInt(hex.slice(1),16);let c=[n>>16&255,n>>8&255,n&255];const to=f>=1?[255,255,255]:[29,38,64],t=f>=1?Math.min(1,f-1):Math.min(1,1-f);c=c.map((v,i)=>Math.round(v+(to[i]-v)*t));return`rgb(${c[0]},${c[1]},${c[2]})`}
function solidSVG(m,{yaw=0.6,pitch=0.36,cx=60,cy=60,r=40,color='#8ec5ff',sw=2.2,stroke='#1d2640'}={}){
  const c=m.c,cY=Math.cos(yaw),sY=Math.sin(yaw),cP=Math.cos(pitch),sP=Math.sin(pitch),s=r/m.R,L=[-0.45,-0.55,0.7],ll=Math.hypot(...L);
  const tr=(x,y,z)=>{const x1=x*cY-y*sY,y1=x*sY+y*cY;return[x1,-(y1*sP+z*cP),-y1*cP+z*sP]};
  const P=m.V.map(p=>tr(p[0]-c[0],p[1]-c[1],p[2]-c[2])),N=m.N.map(n=>tr(n[0],n[1],n[2]));let out='',top=Infinity;
  P.forEach(p=>{const y=cy+p[1]*s;if(y<top)top=y});
  m.F.forEach((f,i)=>{const n=N[i];if(n[2]<=1e-4)return;const d=Math.max(0,(n[0]*L[0]+n[1]*L[1]+n[2]*L[2])/ll);
    out+=`<polygon points="${f.map(k=>(cx+P[k][0]*s).toFixed(1)+','+(cy+P[k][1]*s).toFixed(1)).join(' ')}" fill="${shadeHex(color,0.74+0.46*d)}" stroke="${stroke}" stroke-width="${sw.toFixed(2)}" stroke-linejoin="round"/>`});
  return{svg:out,top}}
const AVM={};
function avMesh(id){if(AVM[id])return AVM[id];const m=id==='tetra'?pyramid(regPoly(3,1.25),1.25*Math.SQRT2):id==='octa'?octahedron(1.3):id==='dodeca'?dodecahedron():id==='icosa'?icosahedron(1.15):(SOLIDS[id]||SOLIDS.cube).mk();return AVM[id]=m}
function faceSVG(kind,x,y,u,boss){const k='#1d2640',e=10*u,f=v=>v.toFixed(1);
  const dot=cx=>`<ellipse cx="${f(cx)}" cy="${f(y-2*u)}" rx="${f(3.4*u)}" ry="${f(4.4*u)}" fill="${k}"/><circle cx="${f(cx+1.2*u)}" cy="${f(y-3.6*u)}" r="${f(1.2*u)}" fill="#fff"/>`;
  if(boss){const eye=d=>`<circle cx="${f(x+d*10*u)}" cy="${f(y-u)}" r="${f(4.6*u)}" fill="#fff" stroke="${k}" stroke-width="${f(1.6*u)}"/><circle cx="${f(x+d*9*u)}" cy="${f(y-0.4*u)}" r="${f(2.1*u)}" fill="${k}"/>`;
    return[-1,1].map(d=>`<path d="M${f(x+d*18*u)} ${f(y-12*u)} L${f(x+d*5*u)} ${f(y-6.5*u)}" stroke="${k}" stroke-width="${f(3.2*u)}" stroke-linecap="round"/>`).join('')+eye(-1)+eye(1)+
      `<path d="M${f(x-10*u)} ${f(y+13*u)} Q${f(x)} ${f(y+6*u)} ${f(x+10*u)} ${f(y+13*u)}" fill="none" stroke="${k}" stroke-width="${f(2.8*u)}" stroke-linecap="round"/><path d="M${f(x-4*u)} ${f(y+9.6*u)} l${f(1.6*u)} ${f(3*u)} l${f(1.6*u)} ${f(-3.4*u)} M${f(x+1*u)} ${f(y+9.4*u)} l${f(1.6*u)} ${f(3*u)} l${f(1.6*u)} ${f(-3.4*u)}" fill="#fff" stroke="${k}" stroke-width="${f(1.1*u)}" stroke-linejoin="round"/>`}
  let s;
  if(kind==='sparkle')s=[-1,1].map(d=>`<circle cx="${f(x+d*e)}" cy="${f(y-2*u)}" r="${f(5.2*u)}" fill="${k}"/><circle cx="${f(x+d*e+1.8*u)}" cy="${f(y-4*u)}" r="${f(1.9*u)}" fill="#fff"/><circle cx="${f(x+d*e-1.6*u)}" cy="${f(y)}" r="${f(0.9*u)}" fill="#fff"/>`).join('');
  else if(kind==='sleepy')s=[-1,1].map(d=>`<path d="M${f(x+d*e-4*u)} ${f(y-2*u)} Q${f(x+d*e)} ${f(y+1.6*u)} ${f(x+d*e+4*u)} ${f(y-2*u)}" fill="none" stroke="${k}" stroke-width="${f(2.2*u)}" stroke-linecap="round"/>`).join('');
  else if(kind==='wink')s=dot(x-e)+`<path d="M${f(x+e-4*u)} ${f(y-u)} L${f(x+e)} ${f(y-4.6*u)} L${f(x+e+4*u)} ${f(y-u)}" fill="none" stroke="${k}" stroke-width="${f(2.2*u)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  else if(kind==='glasses')s=dot(x-e)+dot(x+e)+[-1,1].map(d=>`<circle cx="${f(x+d*e)}" cy="${f(y-2*u)}" r="${f(7*u)}" fill="rgba(255,255,255,.28)" stroke="${k}" stroke-width="${f(1.8*u)}"/>`).join('')+`<path d="M${f(x-3*u)} ${f(y-3*u)} Q${f(x)} ${f(y-5*u)} ${f(x+3*u)} ${f(y-3*u)}" fill="none" stroke="${k}" stroke-width="${f(1.8*u)}"/>`;
  else s=dot(x-e)+dot(x+e);
  return s+[-1,1].map(d=>`<ellipse cx="${f(x+d*17*u)}" cy="${f(y+7.5*u)}" rx="${f(4.6*u)}" ry="${f(2.8*u)}" fill="#ff8fa3" opacity=".55"/>`).join('')+
    `<path d="M${f(x-5*u)} ${f(y+7*u)} Q${f(x)} ${f(y+11*u)} ${f(x+5*u)} ${f(y+7*u)}" fill="none" stroke="${k}" stroke-width="${f(2.2*u)}" stroke-linecap="round"/>`}
