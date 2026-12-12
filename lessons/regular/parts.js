/* [T78] 차시 regular — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.regular */
(()=>{
'use strict';
const {BL,BLs,INK,OCT_NETS,OK,RD,octHinges,octOpp,octTri,svgB,tx}=window.HG_LES._solid;

/* ── 교과서식 2D · 전개도 · 복합 SVG 도우미 (문제 그림 스포일러 없음) ── */
const figRegFan=(n,k,ok,quiz=false)=>{
  const fan=typeof fanSVG==='function'?fanSVG(n,k,152,{plain:quiz}).replace(/<svg[^>]*>|<\/svg>/g,''):`<circle cx="76" cy="76" r="45" fill="${ok?BLs:'#fbe9e9'}" stroke="${INK}" stroke-width="2"/>`;
  if(quiz)return svgB(220,164,`<g transform="translate(34,6)">${fan}</g>`,'한 꼭짓점에 모인 정다각형');
  return svgB(240,174,`<g transform="translate(44,0)">${fan}</g>${tx(120,162,`${n===3?'정삼각형':n===4?'정사각형':'정육각형'} ${k}개 합 = ${(n-2)*180/n*k}° ${ok?'< 360° ○':'(입체 ✕)'}`,ok?OK:RD,13,true)}`);
};
/* 전개도 SVG(교과서식). ask: 묻는 면 번호(0부터, 파랑 = 주어진 것), -1이면 모두 같은 색. vis면 '접는 과정 보기' 버튼 */
function octNetSVG(ni,ask=-1,vis=false){
  const N=OCT_NETS[ni],s=46,m=10,h=Math.sqrt(3)/2,T=N.cells.map(([c,r])=>octTri(N,c,r));
  const W=Math.round((Math.max(...N.cells.map(c=>c[0]))/2+1)*s+2*m),Hh=Math.round((Math.max(...N.cells.map(c=>c[1]))+1)*h*s+2*m);
  const g=T.map((tr,i)=>{const P=tr.map(p=>[m+p[0]*s,m+p[1]*s]),cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3;
    return`<polygon points="${P.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${i===ask?BLs:'#fff'}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`+tx(cx.toFixed(1),(cy+5).toFixed(1),String(i+1),i===ask?BL:INK,15,true)}).join('');
  const svg=svgB(W,Hh,g,'정팔면체 전개도');
  return vis?`${svg}<div style="text-align:center;margin-top:6px"><button type="button" class="btn ghost oct-fold-btn" data-net="${ni}" data-ask="${ask}">▶ 접는 과정 보기</button></div>`:svg;
}
/* 숫자 뒤 조사: 받침 있으면(1·3·6·7·8) 과/이, 없으면(2·4·5) 와/가 */
const octJo=(n,a,b)=>[0,1,3,6,7,8].includes(n%10)?a:b;
/* 복합 C2 문제 만들기(seed → 전개도 · 묻는 면 · 보기). 정답은 octOpp(접어서 계산)에서만 나와요 */
function octC2Data(seed){
  const r=(seed*22695477+1)>>>0,ni=(r>>>3)%OCT_NETS.length,N=OCT_NETS[ni],H=octHinges(N),O=octOpp(N),ask=(r>>>7)%8,ans=O[ask];
  const nb=[];H.par.forEach((p,j)=>{if(p===ask)nb.push(j);if(j===ask&&p>=0)nb.push(p)});
  const [ca,ra]=N.cells[ask],[cb,rb]=N.cells[ans];
  const row=ra===rb&&Math.abs(ca-cb)===3&&[1,2].every(k=>N.cells.some(([c,rr])=>rr===ra&&c===Math.min(ca,cb)+k));
  const pool=[...nb,...[0,1,2,3,4,5,6,7].filter(j=>j!==ask&&j!==ans&&!nb.includes(j)).sort((a,b)=>((a*7+r)%11)-((b*7+r)%11))].filter(j=>j!==ans);
  const ch=[ans,...[...new Set(pool)].slice(0,3)].sort((a,b)=>a-b).map(j=>`면 ${j+1}`);
  return{ni,ask,ans,row,choices:ch};
}

/* [T41] regular 첫걸음 A 빠른 구별(선생님 요청: A의 목표는 스키마 만들기).
   정다면체(○)와 정다면체가 아닌 것(✕)을 나란히 돌려 보며 '무엇이 다른지' 스스로 찾게 해요.
   종류 0·1 면 비교(같은 색 면 = 똑같은 모양) → 2·3 꼭짓점 비교(같은 색 점 = 모인 면의 수가 같음) → 4 두 조건 정리 → 5~9 처음 보는 입체에 적용.
   '왜 5가지뿐인가(각의 합 < 360°)'는 🌿 한걸음 몫이라 여기서 묻지 않아요(부엉 쌤 장면 ② lv 2 · 대표 예제 4). */
const REGC_F=['#fde3c3','#cfe0fb','#cdeccf'],REGC_V=['#bf5500','#2a4d9e','#2b7a4b'];
/* 면을 모양(변 길이 묶음)별로 칠해요: 가장 많은 모양 = 주황, 다른 모양 = 파랑·초록 */
const regFaceHL=(v,m)=>{
  const sig=m.F.map(f=>f.map((a,j)=>{const b=f[(j+1)%f.length];return Math.hypot(m.V[a][0]-m.V[b][0],m.V[a][1]-m.V[b][1],m.V[a][2]-m.V[b][2]).toFixed(2)}).sort().join(','));
  const cnt={};sig.forEach(s=>cnt[s]=(cnt[s]||0)+1);const ord=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
  v.fcol=i=>REGC_F[ord.indexOf(sig[i])%3];
};
/* 꼭짓점을 모인 면의 수별로 칠해요 */
const regDeg=m=>m.V.map((_,i)=>m.F.filter(f=>f.includes(i)).length);
const regVertHL=(v,m)=>{
  const d=regDeg(m),cnt={};d.forEach(x=>cnt[x]=(cnt[x]||0)+1);const ord=Object.keys(cnt).map(Number).sort((a,b)=>cnt[b]-cnt[a]||a-b);
  v.mode='v';v.vcol=i=>REGC_V[ord.indexOf(d[i])%3];
};
/* [T42] 모인 면이 deg개인 꼭짓점 중 지금 앞쪽에 보이는 하나를 골라 그 꼭짓점과 모인 면을 칠해요(돌려 놓아도 보이는 곳) */
const regFanHL=deg=>(v,m)=>{const d=regDeg(m);let best=-1,bz=-1e9;m.V.forEach((p,i)=>{if(d[i]!==deg)return;const z=v.proj(p)[2];if(z>bz){bz=z;best=i}});
  v.mode='v';v.vcol=i=>i===best?'#bf5500':null;v.fcol=i=>m.F[i].includes(best)?'#f7c97f':null};
/* 정다면체가 아닌 입체(모든 면이 정다각형인 것도 있어요). 답이 하나로 정해지게 REG_NON_F는 꼭짓점마다 면 3개씩(조건 ②는 맞음), REG_NON_V는 면이 모두 합동인 정삼각형(조건 ①은 맞음)만 써요. */
const hexPrismEq=()=>prism(regPoly(6,0.9),0.9);                      /* 정육각형 2 + 정사각형 6 (꼭짓점마다 3개씩이라 조건 ②는 맞아요) */
const triPrismEq=()=>{const R=1.0;return prism(regPoly(3,R),R*Math.sqrt(3))}; /* 정삼각형 2 + 정사각형 3 */
function pentBipyr(R=1.15){const B=regPoly(5,R),a=2*R*Math.sin(Math.PI/5),h=Math.sqrt(a*a-R*R);
  const V=[...B.map(p=>[p[0],p[1],0]),[0,0,h],[0,0,-h]],F=[];for(let i=0;i<5;i++){const j=(i+1)%5;F.push([i,j,5],[j,i,6])}return makeMesh(V,F)}
const REG_NON_F=[{nm:'직육면체',mk:()=>cuboid(),why:'직육면체의 면은 <b>직사각형</b>이에요. 네 변의 길이가 같지 않아서 정다각형이 아니에요.'},
  {nm:'육각기둥',mk:hexPrismEq,why:'면이 모두 정다각형이지만 <b>정육각형과 정사각형</b>이 섞여 있어요. 모든 면이 <b>합동</b>(똑같은 모양)이어야 해요.'},
  {nm:'삼각기둥',mk:triPrismEq,why:'면이 모두 정다각형이지만 <b>정삼각형과 정사각형</b>이 섞여 있어요. 모든 면이 <b>합동</b>이어야 해요.'}];
const bipM=m=>(m.bip=true,m);
const REG_NON_V=[{nm:'삼각쌍뿔',mk:()=>bipM(bipyramid()),deg:'3개인 곳과 4개인 곳'},{nm:'오각쌍뿔',mk:()=>bipM(pentBipyr()),deg:'4개인 곳과 5개인 곳'}];
const REG_KEYS=['tet','cube','oct','dod','ico'];
const REG_PAIR=['면의 모양','꼭짓점에 모인 면의 수'];
const REG_COND=['모든 면이 합동인 정다각형이에요','각 꼭짓점에 모인 면의 수가 같아요','모든 면이 삼각형이에요','두 밑면이 평행해요'];
const REG_APPLY=['정다면체예요','아니에요 · 면이 모두 합동인 정다각형이 아니에요','아니에요 · 꼭짓점마다 모인 면의 수가 달라요'];
const regMesh=(mesh,hl,cap)=>({mesh,hl,cap,yaw:mesh.bip?-0.25:-0.5,pitch:mesh.bip?0.22:0.35,pad:0.38});
const regQPair=(what)=>`<small class="muted">1단계 · 비교하며 찾기</small><br>왼쪽은 <b>정다면체</b>, 오른쪽은 정다면체가 <b>아니에요</b>. 둘 다 돌려 보며 비교해요. <b>무엇이 다를까요?</b><br><small>${what}</small>`;
const regQApply='<small class="muted">3단계 · 처음 보는 입체</small><br>이 입체도형은 <b>정다면체</b>일까요?<br><small>면의 모양과 꼭짓점에 모인 면의 수를 하나씩 확인해요.</small>';
function regularRapid(k,seed){
  const r=(seed*2654435761)>>>0,S=key=>SOLIDS[key];
  switch(k){
    case 0:{const pair=r%2?['cube',REG_NON_F[0]]:['dod',{nm:'오각기둥',mk:()=>TYPE.prism.mk(5),why:'오각기둥은 밑면은 정오각형인데 옆면은 <b>직사각형</b>이에요.'}];
      return{fig:{items:[regMesh(S(pair[0]).mk(),regFaceHL,`${S(pair[0]).name} ○`),regMesh(pair[1].mk(),regFaceHL,`${pair[1].nm} ✕`)]},q:regQPair('같은 색 면 = 똑같은 모양의 면이에요.'),choices:REG_PAIR,ans:REG_PAIR[0],
        why:`${S(pair[0]).name}는 모든 면이 똑같은 정다각형이에요. ${pair[1].why} → 정다면체는 <b>모든 면이 합동인 정다각형</b>이어야 해요.`}}
    case 1:{const pair=r%2?['cube',REG_NON_F[1]]:['tet',REG_NON_F[2]];
      return{fig:{items:[regMesh(S(pair[0]).mk(),regFaceHL,`${S(pair[0]).name} ○`),regMesh(pair[1].mk(),regFaceHL,`${pair[1].nm} ✕`)]},q:regQPair('같은 색 면 = 똑같은 모양의 면이에요.'),choices:REG_PAIR,ans:REG_PAIR[0],
        why:`${S(pair[0]).name}는 면이 모두 똑같은 정다각형이에요. ${pair[1].why}`}}
    case 2:case 3:{const reg=k===2?'oct':'ico',non=REG_NON_V[k===2?0:1];
      return{fig:{items:[regMesh(S(reg).mk(),regVertHL,`${S(reg).name} ○`),regMesh(non.mk(),regVertHL,`${non.nm} ✕`)]},q:regQPair('두 입체 모두 면은 똑같은 정삼각형이에요. 같은 색 점 = 모인 면의 수가 같은 꼭짓점이에요.'),choices:REG_PAIR,ans:REG_PAIR[1],
        why:`면은 둘 다 합동인 정삼각형이에요. 그런데 ${non.nm}는 꼭짓점에 모인 면이 <b>${non.deg}</b>이 섞여 있어요. ${S(reg).name}는 모든 꼭짓점에 ${reg==='oct'?4:5}개씩! → 정다면체는 <b>각 꼭짓점에 모인 면의 수가 같아야</b> 해요.`}}
    case 4:return{fig:{items:[regMesh(S('cube').mk(),regFaceHL,'정육면체 ○'),regMesh(bipM(bipyramid()),regVertHL,'삼각쌍뿔 ✕')]},
      q:'<small class="muted">2단계 · 정리</small><br>비교하며 찾은 <b>정다면체의 조건</b>을 <b>모두</b> 골라요.',choices:REG_COND,both:REG_COND.slice(0,2),ans:REG_COND[0],bothMsg:'👍 맞아요! 조건이 <b>하나 더</b> 있어요. 나머지 하나도 골라 보세요.',
      why:'맞아요! 정다면체는 ① <b>모든 면이 합동인 정다각형</b>이고 ② <b>각 꼭짓점에 모인 면의 수가 같은</b> 다면체예요. 둘 중 하나라도 아니면 정다면체가 아니에요.'};
    case 5:case 8:{const key=REG_KEYS[(r+(k===8?2:0))%5],d=regDeg(S(key).mk())[0];
      return{fig:regMesh(S(key).mk(),null),q:regQApply,choices:REG_APPLY,ans:REG_APPLY[0],why:`${S(key).name}예요. 모든 면이 합동인 정다각형이고, 모든 꼭짓점에 면이 ${d}개씩 모여요. → 정다면체예요!`}}
    case 6:{const N=REG_NON_F[r%3];return{fig:regMesh(N.mk(),null),q:regQApply,choices:REG_APPLY,ans:REG_APPLY[1],why:`${N.nm}예요. ${N.why}`}}
    case 7:{const N=REG_NON_V[r%2];return{fig:regMesh(N.mk(),null),q:regQApply,choices:REG_APPLY,ans:REG_APPLY[2],why:`${N.nm}예요. 면은 모두 합동인 정삼각형이지만, 꼭짓점에 모인 면이 <b>${N.deg}</b>이 섞여 있어요.`}}
    default:return r%2?regularRapid(6,seed+1):regularRapid(7,seed+1);
  }
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.regular={REG_APPLY,bipM,figRegFan,hexPrismEq,octC2Data,octJo,octNetSVG,regFaceHL,regFanHL,regMesh,regVertHL,regularRapid};
})();
