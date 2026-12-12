/* ───────── 기초 연산: 기초 다지기 + 입체도형에서 쓰는 계산 ─────────
   학습부진 학생을 위한 설계 (학습과학·수학 학습부진 지원 연구에 근거)
   · 명시적 지도와 단계적 철회: 보기(예시) → 생각 질문(자기 설명) → 같이(빈칸 채우기) → 혼자
   · 구체물-그림-식: 10칸 틀, 십 막대, 수직선, 점 배열, 묶음, 막대, 넓이 모형 (혼자 단계에서는 그림을 뺌)
   · 인출 연습 + 간격 반복: 주제마다 복습 상자(1·2·4·7·14일), 오늘의 계산이 복습할 주제를 섞어서 냄(섞어 풀기)
   · 오류별 피드백(오개념 진단), 언제든 '쪼개서 풀기', 연속으로 틀리면 도움 제안, 도움 뒤에는 비슷한 문제로 다시
   · 곱셈구구: 아는 것 사이에 모르는 것을 끼워 반복, 빠르고 정확하게 맞힌 날로 '익힘' 판단(시간은 보이지 않음)
   · 처음에 시작점 찾기, 읽어 주기, 시간 재기는 기본으로 끔(수학 불안 줄이기) */
const M_=v=>`<span class="rm">${v}</span>`,N_=`<span class="math">n</span>`;
const J=(n,a,b)=>josa(String(n),a,b),IY=n=>J(n,'이에요','예요'),IYs=n=>IY(n).slice(String(n).length);
const S_=(t,q,ans,type,choices)=>({t,q,ans,type:type||'num',choices});
const E_=(a,m,pi)=>({a,m,pi});
/* 원의 둘레·넓이 (π 계산 2~5단계) — 선생님 방식
   둘레: "둘레 보면 π! π는 지름을 둘레로 바꾸는 마법" → 지름 구하기 → 지름에 π
   넓이: "원을 직사각형으로 바꿔요. 가로는 반둘레, 세로는 반지름" → 반둘레(반지름에 π) × 반지름
   hk: 이 문제의 💡 힌트(KEYS보다 먼저 써요) */
function piSvg(area,useD,rr){const C=80,R=58,lab=useD?`${2*rr} cm`:`${rr} cm`;
  return`<svg class="pifig" viewBox="0 0 160 160" width="150" height="150" role="img" aria-label="${useD?'지름':'반지름'} ${lab}인 원"><circle cx="${C}" cy="${C}" r="${R}" fill="${area?'#e8eefb':'none'}" stroke="#1d2433" stroke-width="2.4"/><circle cx="${C}" cy="${C}" r="3" fill="#1d2433"/>`+
    (useD?`<line x1="${C-R}" y1="${C}" x2="${C+R}" y2="${C}" stroke="#2a4d9e" stroke-width="3"/>`:`<line x1="${C}" y1="${C}" x2="${C+R}" y2="${C}" stroke="#2a4d9e" stroke-width="3"/>`)+
    `<text x="${useD?C:C+R/2}" y="${C-9}" text-anchor="middle" font-size="17" font-family="Times New Roman,serif" fill="#1d2433">${lab}</text>${area?'':`<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#e0832a" stroke-width="4" stroke-dasharray="7 5"/>`}</svg>`}
/* 원을 잘라 지그재그로 붙인 직사각형: 가로 = 반둘레, 세로 = 반지름 */
function svgZig(lb='가로 = 반둘레 (반지름 × π)',ls='= 반지름'){const n=8,W=220,H=70,x0=20,y0=16,w=W/n;let g='';
  for(let k=0;k<n;k++){const x=x0+k*w,up=k%2===0;
    g+=up?`<path d="M ${x} ${y0+H} Q ${x+w} ${y0+H+7} ${x+2*w} ${y0+H} L ${x+w} ${y0} Z" fill="${k%4===0?'#cfdcf5':'#e8eefb'}" stroke="#1d2433" stroke-width="1.3"/>`
        :`<path d="M ${x} ${y0} Q ${x+w} ${y0-7} ${x+2*w} ${y0} L ${x+w} ${y0+H} Z" fill="${k%4===1?'#fde3c8':'#fff1e2'}" stroke="#1d2433" stroke-width="1.3"/>`}
  return`<svg class="zigfig" viewBox="0 0 ${W+110} ${H+58}" width="${W+110}" role="img" aria-label="원을 잘라 붙인 직사각형"><clipPath id="zc"><rect x="${x0+w/2}" y="${y0-8}" width="${W}" height="${H+16}"/></clipPath><g clip-path="url(#zc)">${g}</g>`+
    `<line x1="${x0+w/2}" y1="${y0+H+22}" x2="${x0+w/2+W}" y2="${y0+H+22}" stroke="#e0832a" stroke-width="2.5"/><text x="${x0+w/2+W/2}" y="${y0+H+42}" text-anchor="middle" font-size="15" fill="#b35f12">${lb}</text>`+
    `<line x1="${x0+w/2+W+12}" y1="${y0}" x2="${x0+w/2+W+12}" y2="${y0+H}" stroke="#2a4d9e" stroke-width="2.5"/><text x="${x0+w/2+W+20}" y="${y0+H/2+5}" font-size="15" fill="#2a4d9e">세로</text><text x="${x0+w/2+W+20}" y="${y0+H/2+23}" font-size="13" fill="#2a4d9e">${ls}</text></svg>`}
const HK_CIRC={w:'둘레 보면 π',say:'π는 <b>지름</b>을 둘레로 바꾸는 마법이에요. 반지름이면 × 2 해서 지름을 만들고, 지름에 π를 붙이면 둘레!',eq:'반지름 5 → 지름 10 → 둘레 10π'};
const HK_AREA={w:'원을 직사각형으로',say:'원을 잘게 잘라 지그재그로 붙이면 <b>직사각형</b>이 돼요. 가로는 <b>반둘레</b>(반지름에 π), 세로는 <b>반지름</b>. 넓이 = 가로 × 세로!',eq:'반지름 5 → 가로 5π, 세로 5 → 넓이 25π',fig:svgZig};
const uniqErr=(errs,ans)=>errs.filter((e,i)=>e.a!==ans&&errs.findIndex(x=>x.a===e.a)===i);
function piCirc(r,fig){const useD=fig&&r()<0.4,rr=ri(r,2,8),d=2*rr;
  const q=fig?`<div class="pifigw">${piSvg(false,useD,rr)}</div>그림의 원의 <b>둘레의 길이</b>`:`반지름 ${M_(rr+' cm')}인 원의 둘레<br>${M_('2 × π × '+rr)}`;
  const st=[useD?S_('지름 찾기 (그림에 지름이 있어요)',M_('지름'),d):S_('지름 구하기 (반지름 × 2)',M_(`${rr} × 2`),d),S_('지름에 π를 붙이면 둘레',M_(`${d} × π`),d,'pi')];
  const errs=[E_(rr,'π는 <b>지름</b>을 둘레로 바꿔요. 반지름을 지름으로 먼저 바꿔 볼까요?',true),E_(rr*rr,'넓이를 구했어요. 둘레는 지름에 π를 붙여요.',true)];
  if(useD)errs.push(E_(2*d,'지름에 바로 π를 붙여요. 지름을 또 2배 하지 않아요.',true));
  return{q,ans:d,type:'pi',suffix:'cm',steps:st,errs:uniqErr(errs,d),hk:Object.assign({},HK_CIRC,fig?{say:'그림에서 <b>지름</b>을 찾아요. 반지름만 있으면 × 2. 지름에 π를 붙이면 둘레!'}:{})}}
function piArea(r,fig){const useD=fig&&r()<0.4,rr=ri(r,2,8),d=2*rr,ans=rr*rr;
  const q=fig?`<div class="pifigw">${piSvg(true,useD,rr)}</div>그림의 원의 <b>넓이</b>`:`반지름 ${M_(rr+' cm')}인 원의 넓이<br>${M_(`π × ${rr}²`)}`;
  const st=[];if(useD)st.push(S_('반지름 찾기 (지름 ÷ 2)',M_(`${d} ÷ 2`),rr));
  st.push(S_('가로 = 반둘레 (반지름에 π)',M_(`${rr} × π`),rr,'pi'),S_('세로 = 반지름',M_('세로'),rr),S_('넓이 = 가로 × 세로',M_(`${rr}π × ${rr}`),ans,'pi'));
  const errs=[E_(2*rr*rr,'가로는 둘레의 <b>반</b>이에요. 반둘레 × 반지름으로 해 봐요.',true),E_(2*rr,'둘레를 구했어요. 넓이는 원을 직사각형으로 바꿔서 가로 × 세로예요.',true)];
  if(useD)errs.push(E_(d*d,'지름을 그대로 썼어요. 세로는 반지름(지름 ÷ 2)이에요.',true));
  return{q,ans,type:'pi',suffix:'cm²',steps:st,errs:uniqErr(errs,ans),hk:HK_AREA}}
const BOX='<span class="cbox">?</span>';
const FR=(n,d)=>`<span class="frs"><span>${n}</span><span>${d}</span></span>`;
let SVGID=0;
/* ── 그림 (구체물 → 그림 → 식) ── */
function svgSplit(a,b,o={}){const t=Math.floor(a/10)*10,u=a-t;const W=260,H=96,x0=34,y0=22,w1=Math.round((W-x0-10)*t/a),w2=W-x0-10-w1;
  return`<svg class="cfig" viewBox="0 0 ${W} ${H+34}" width="${W}" role="img" aria-label="${a} 곱하기 ${b}를 ${t} 곱하기 ${b}와 ${u} 곱하기 ${b}로 나눈 그림">
   <rect x="${x0}" y="${y0}" width="${w1}" height="${H-y0}" fill="#cfe0fb" stroke="#1d2640" stroke-width="2"/><rect x="${x0+w1}" y="${y0}" width="${w2}" height="${H-y0}" fill="#fde2b8" stroke="#1d2640" stroke-width="2"/>
   <text x="${x0+w1/2}" y="15" text-anchor="middle" class="ct">${t}</text><text x="${x0+w1+w2/2}" y="15" text-anchor="middle" class="ct">${u}</text><text x="${x0-8}" y="${(y0+H)/2+6}" text-anchor="end" class="ct">${b}</text>
   <text x="${x0+w1/2}" y="${(y0+H)/2+6}" text-anchor="middle" class="ct${o.ask?' sm':''}">${o.ask?`${t} × ${b}`:t*b}</text><text x="${x0+w1+w2/2}" y="${(y0+H)/2+6}" text-anchor="middle" class="ct${o.ask?' sm':''}">${o.ask?`${u} × ${b}`:u*b}</text>
   <text x="${W/2}" y="${H+26}" text-anchor="middle" class="ct sm">${o.ask?`${a} × ${b}`:`${t} × ${b} + ${u} × ${b}`}</text></svg>`}
function svgGrid(n){const c=Math.min(16,Math.floor(150/n)),W=n*c+60;let g='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)g+=`<rect x="${30+j*c}" y="${8+i*c}" width="${c-2}" height="${c-2}" rx="2" fill="#cfe0fb"/>`;
  return`<svg class="cfig" viewBox="0 0 ${W} ${n*c+40}" width="${W}" role="img" aria-label="한 변에 ${n}칸인 정사각형">${g}<text x="${30+n*c/2}" y="${n*c+32}" text-anchor="middle" class="ct sm">${n} × ${n}</text><text x="22" y="${8+n*c/2+5}" text-anchor="end" class="ct sm">${n}</text></svg>`}
function svgHalf(a,h){return`<svg class="cfig" viewBox="0 0 230 130" width="230" role="img" aria-label="밑변 ${a}, 높이 ${h}인 삼각형은 직사각형의 절반"><rect x="30" y="14" width="170" height="90" fill="none" stroke="#1d2640" stroke-width="1.6" stroke-dasharray="6 4"/>
  <polygon points="30,104 200,104 120,14" fill="#cfe0fb" stroke="#1d2640" stroke-width="2"/><line x1="120" y1="14" x2="120" y2="104" stroke="#b42335" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="115" y="124" text-anchor="middle" class="ct sm">밑변 ${a}</text><text x="126" y="66" class="ct sm" fill="#b02a2a">높이 ${h}</text></svg>`}
/* [T170] o.bare: 문제용 — 식·남은 수 글 없이 그림만(선생님 2026-12-12) */
function svgTenFrame(a,b,o={}){const need=10-a,rest=b-need,c=26,W=10*c+40,H=o.bare?2*c+16:2*c+46;let g='';
  const frame=(x0,fill)=>{for(let i=0;i<10;i++){const x=x0+(i%5)*c,y=8+Math.floor(i/5)*c;g+=`<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#fff" stroke="#1d2640" stroke-width="1.5"/>`;const f=fill(i);if(f)g+=`<circle cx="${x+c/2}" cy="${y+c/2}" r="${c*0.33}" fill="${f}"/>`}};
  frame(10,i=>i<a?'#2a64c8':'#bf5500');frame(30+5*c,i=>i<rest?'#bf5500':null);
  if(!o.bare)g+=`<text x="${10+2.5*c}" y="${2*c+32}" text-anchor="middle" class="ct sm">${a} + ${need} = 10</text><text x="${30+7.5*c}" y="${2*c+32}" text-anchor="middle" class="ct sm">남은 ${rest}</text>`;
  return`<svg class="cfig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${o.bare?`10칸 틀 두 개: 파란 점 ${a}개와 주황 점 ${b}개`:`10칸 틀: ${a}에 ${need}를 채워 10을 만들고 ${rest}가 남아요`}">${g}</svg>`}
function svgBlocks(a,b){const u=7,rw=u*1.6;let g='',y=8;[a,b].forEach(n=>{const T=Math.floor(n/10),O=n%10;let x=50;g+=`<text x="40" y="${y+u*5+6}" text-anchor="end" class="ct">${n}</text>`;
    for(let i=0;i<T;i++){g+=`<rect x="${x}" y="${y}" width="${rw}" height="${u*10}" rx="2" fill="#cfe0fb" stroke="#1d2640" stroke-width="1.3"/>`;for(let k=1;k<10;k++)g+=`<line x1="${x}" y1="${y+k*u}" x2="${x+rw}" y2="${y+k*u}" stroke="#1d2640" stroke-width=".5"/>`;x+=rw+5}
    x+=10;for(let i=0;i<O;i++){const cx=x+(i%5)*(u+5),cy=y+u*10-(Math.floor(i/5)+1)*(u+5);g+=`<rect x="${cx}" y="${cy}" width="${u+1}" height="${u+1}" rx="1.5" fill="#fde2b8" stroke="#1d2640" stroke-width="1.2"/>`}
    y+=u*10+16});
  return`<svg class="cfig" viewBox="0 0 300 ${y}" width="300" role="img" aria-label="${a}와 ${b}를 십 막대와 낱개로 나타낸 그림">${g}</svg>`}
function svgJumps(s,Js,o={}){const id=++SVGID,pts=[s];Js.forEach(j=>pts.push(pts[pts.length-1]-j));const lo=pts[pts.length-1]-3,hi=s+3,W=320,X=v=>20+(v-lo)/(hi-lo)*(W-40),col=['#2a64c8','#bf5500'];
  let g=`<defs>${Js.map((_,i)=>`<marker id="ah${id}_${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${col[i%2]}"/></marker>`).join('')}</defs><line x1="14" y1="84" x2="${W-10}" y2="84" stroke="#1d2640" stroke-width="2"/>`;
  pts.forEach((p,idx)=>{const hide=o.ask&&idx===pts.length-1;g+=`<line x1="${X(p)}" y1="76" x2="${X(p)}" y2="92" stroke="#1d2640" stroke-width="2"/><text x="${X(p)}" y="110" text-anchor="middle" class="ct sm"${hide?' fill="#b0600e" font-weight="700"':''}>${hide?'?':p}</text>`});
  for(let i=0;i<Js.length;i++){const x1=X(pts[i]),x2=X(pts[i+1]),mx=(x1+x2)/2,h=Math.min(46,Math.abs(x1-x2)*0.45+12);
    g+=`<path d="M${x1} 76 Q${mx} ${76-h*1.6} ${x2+3} 76" fill="none" stroke="${col[i%2]}" stroke-width="2.2" marker-end="url(#ah${id}_${i})"/><text x="${mx}" y="${76-h*0.8-6}" text-anchor="middle" class="ct sm" fill="${i%2?'#b0600e':'#1f4fa0'}">−${Js[i]}</text>`}
  return`<svg class="cfig" viewBox="0 0 ${W} 118" width="${W}" role="img" aria-label="수직선: ${s}에서 ${Js.join(', ')}만큼 차례로 뛰어 내려가요">${g}</svg>`}
function svgArray(R,C,o={}){const c=Math.min(20,Math.floor(220/C)),r=c*0.32,y0=24,rowW=C*c,leftW=o.div?48:36,capTxt=o.div?(o.ask?`모두 ${o.div}개 → ${R}줄로 똑같이`:`${R} × ${C} = ${o.div}`):'',boxW=leftW+rowW+20,W=capTxt?Math.max(boxW,Math.ceil(capTxt.length*12.5)+20):boxW,x0=Math.round((W-boxW)/2)+leftW,H=y0+R*c+(o.split||o.cross||o.div?36:12);let g='';
  if(o.div)for(let i=0;i<R;i++)g+=`<rect x="${x0-4}" y="${y0+i*c+1}" width="${rowW+8}" height="${c-2}" rx="6" fill="#eef4ff" stroke="#b9cef2" stroke-width="1"/>`;
  for(let i=0;i<R;i++)for(let j=0;j<C;j++){const cx=x0+j*c+c/2,cy=y0+i*c+c/2,last=o.cross&&j===C-1,p2=o.split&&j>=o.split;g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${last?'#d9dde6':p2?'#bf5500':'#2a64c8'}"/>`;
    if(last)g+=`<path d="M${cx-r} ${cy-r}L${cx+r} ${cy+r}M${cx+r} ${cy-r}L${cx-r} ${cy+r}" stroke="#b42335" stroke-width="1.6"/>`}
  const rLab=o.div?`${R}줄`:R,cLab=o.div?(o.ask?'?개':`${C}개`):C,cFill=o.div?(o.ask?'#b0600e':'#1f4fa0'):'';
  g+=`<text x="${x0-10}" y="${y0+R*c/2+5}" text-anchor="end" class="ct sm">${rLab}</text><text x="${x0+rowW/2}" y="${y0-8}" text-anchor="middle" class="ct sm"${cFill?` fill="${cFill}" font-weight="700"`:''}>${cLab}</text>`;
  if(o.split){const xs=x0+o.split*c;g+=`<line x1="${xs}" y1="${y0-4}" x2="${xs}" y2="${y0+R*c+4}" stroke="#1d2640" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${x0+o.split*c/2}" y="${y0+R*c+24}" text-anchor="middle" class="ct sm">${R} × ${o.split}</text><text x="${xs+(C-o.split)*c/2}" y="${y0+R*c+24}" text-anchor="middle" class="ct sm">${R} × ${C-o.split}</text>`}
  if(o.cross)g+=`<text x="${x0+rowW/2}" y="${y0+R*c+24}" text-anchor="middle" class="ct sm">${R} × 10 − ${R}</text>`;
  if(o.div)g+=`<text x="${W/2}" y="${y0+R*c+26}" text-anchor="middle" class="ct sm">${capTxt}</text>`;
  const al=o.div?(o.ask?`모두 ${o.div}개를 ${R}줄로 똑같이 나눈 그림, 한 줄에 몇 개인지 찾아요`:`모두 ${o.div}개를 ${R}줄로 나누면 한 줄에 ${C}개`):`한 줄에 ${C}개씩 ${R}줄인 점 배열`;
  return`<svg class="cfig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${al}">${g}</svg>`}
const svgArray2=(a,b)=>`<div class="figrow">${svgArray(a,b)}<b class="rm">=</b>${svgArray(b,a)}</div>`;
function svgGroups(T,d,n,cap){const k=T/d,gc=Math.ceil(Math.sqrt(k)),gr=Math.ceil(k/gc),c=14,gw=gc*c+12,gh=gr*c+12,capTxt=cap||`${d}묶음 중 ${n}묶음`,boxW=d*(gw+8)+12,W=Math.max(boxW,Math.ceil(capTxt.length*13.5)+20),ox=Math.round((W-boxW)/2),H=gh+40;let g='';
  for(let i=0;i<d;i++){const x=ox+10+i*(gw+8),on=i<n;g+=`<rect x="${x}" y="6" width="${gw}" height="${gh}" rx="8" fill="${on?'#fde2b8':'#fff'}" stroke="${on?'#bf5500':'#1d2640'}" stroke-width="1.6"/>`;
    for(let j=0;j<k;j++)g+=`<circle cx="${x+6+(j%gc)*c+c/2}" cy="${12+Math.floor(j/gc)*c+c/2}" r="4.5" fill="#2a64c8"/>`}
  g+=`<text x="${W/2}" y="${gh+32}" text-anchor="middle" class="ct sm">${capTxt}</text>`;
  return`<svg class="cfig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${T}개를 ${d}묶음으로 똑같이 나눈 것 중 ${n}묶음">${g}</svg>`}
function svgBars(A,B,p,q,o={}){const W=280,x0=60,w=W-x0-10,h=26;let g='';const bar=(y,n,d,lab,ask)=>{for(let i=0;i<d;i++)g+=`<rect x="${x0+i*w/d}" y="${y}" width="${w/d}" height="${h}" fill="${i<n?'#fde2b8':'#fff'}" stroke="#1d2640" stroke-width="1.4"/>`;g+=`<text x="${x0-10}" y="${y+h/2+6}" text-anchor="end" class="ct"${ask?' fill="#b0600e" font-weight="700"':''}>${lab}</text>`};
  bar(10,A,B,`${A}/${B}`);bar(10+h+18,p,q,o.ask?'?':`${p}/${q}`,o.ask);g+=`<line x1="${x0+w*p/q}" y1="4" x2="${x0+w*p/q}" y2="${10+2*h+24}" stroke="#b42335" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  return`<svg class="cfig" viewBox="0 0 ${W} ${2*h+40}" width="${W}" role="img" aria-label="${B}칸 중 ${A}칸과 ${q}칸 중 ${p}칸은 길이가 같아요">${g}</svg>`}
function svgRound(a,R){const lo=R-10,hi=R+10,W=300,X=v=>20+(v-lo)/(hi-lo)*(W-40);let g=`<line x1="14" y1="54" x2="${W-14}" y2="54" stroke="#1d2640" stroke-width="2"/>`;
  for(let v=lo;v<=hi;v++){const big=v%10===0;g+=`<line x1="${X(v)}" y1="${big?44:49}" x2="${X(v)}" y2="${big?64:59}" stroke="#1d2640" stroke-width="${big?2:1}"/>`;if(big)g+=`<text x="${X(v)}" y="82" text-anchor="middle" class="ct sm">${v}</text>`}
  g+=`<circle cx="${X(a)}" cy="54" r="6" fill="#bf5500"/><text x="${X(a)}" y="34" text-anchor="middle" class="ct sm" fill="#b0600e">${a}</text>`;
  return`<svg class="cfig" viewBox="0 0 ${W} 90" width="${W}" role="img" aria-label="수직선에서 ${a}는 ${R}에 가장 가까워요">${g}</svg>`}
function svgMeter(){let g=`<rect x="20" y="16" width="260" height="34" fill="#fff6dc" stroke="#1d2640" stroke-width="1.6"/>`;for(let i=0;i<=100;i+=5){const x=20+i*2.6,big=i%10===0;g+=`<line x1="${x}" y1="16" x2="${x}" y2="${big?32:26}" stroke="#1d2640" stroke-width="${big?1.4:.8}"/>`;if(i%50===0)g+=`<text x="${x}" y="68" text-anchor="${i===0?'start':i===100?'end':'middle'}" class="ct sm">${i} cm</text>`}
  return`<svg class="cfig" viewBox="0 0 300 96" width="300" role="img" aria-label="1 m 자는 100 cm">${g}<text x="150" y="90" text-anchor="middle" class="ct sm">1 m = 100 cm</text></svg>`}
function svgSqm(){let g=`<rect x="70" y="10" width="120" height="120" fill="#cfe0fb" stroke="#1d2640" stroke-width="2"/>`;for(let i=1;i<10;i++)g+=`<line x1="${70+i*12}" y1="10" x2="${70+i*12}" y2="130" stroke="#1d2640" stroke-width=".4"/><line x1="70" y1="${10+i*12}" x2="190" y2="${10+i*12}" stroke="#1d2640" stroke-width=".4"/>`;
  g+=`<text x="130" y="150" text-anchor="middle" class="ct sm">100 cm</text><text x="62" y="75" text-anchor="end" class="ct sm">100 cm</text><text x="130" y="172" text-anchor="middle" class="ct sm">1 m² = 100 × 100 cm²</text>`;
  return`<svg class="cfig" viewBox="0 0 260 180" width="260" role="img" aria-label="한 변이 100 cm인 정사각형">${g}</svg>`}
function svgLiter(){const s=90,d=36,x=60,y=40;
  return`<svg class="cfig" viewBox="0 0 270 ${y+s+54}" width="270" role="img" aria-label="한 모서리가 10 cm인 정육면체 그릇은 1 L"><polygon points="${x},${y} ${x+s},${y} ${x+s+d},${y-d*0.7} ${x+d},${y-d*0.7}" fill="#dbe8fb" stroke="#1d2640" stroke-width="1.8"/><polygon points="${x+s},${y} ${x+s+d},${y-d*0.7} ${x+s+d},${y+s-d*0.7} ${x+s},${y+s}" fill="#b9d0f3" stroke="#1d2640" stroke-width="1.8"/><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#cfe0fb" stroke="#1d2640" stroke-width="1.8"/>
   <text x="${x+s/2}" y="${y+s+20}" text-anchor="middle" class="ct sm">10 cm</text><text x="${x-8}" y="${y+s/2+5}" text-anchor="end" class="ct sm">10 cm</text><text x="${x+s+d/2+6}" y="${y+s-d*0.35+18}" class="ct sm">10 cm</text>
   <text x="${x+s/2+20}" y="${y+s+46}" text-anchor="middle" class="ct sm">1 L = 1000 cm³ = 1000 mL</text></svg>`}
function svgGridRect(a,b){const c=Math.min(30,Math.floor(220/a)),x0=46,y0=12,W=x0+a*c+16,H=y0+b*c+32;let g='';
  for(let i=0;i<b;i++)for(let j=0;j<a;j++)g+=`<rect x="${x0+j*c}" y="${y0+i*c}" width="${c}" height="${c}" fill="${i===0?'#fde2b8':'#cfe0fb'}" stroke="#1d2640" stroke-width="1.2"/>`;
  g+=`<text x="${x0+a*c/2}" y="${y0+b*c+22}" text-anchor="middle" class="ct sm">한 줄에 ${a}칸</text><text x="${x0-8}" y="${y0+b*c/2+5}" text-anchor="end" class="ct sm">${b}줄</text>`;
  return`<svg class="cfig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="한 줄에 ${a}칸씩 ${b}줄인 직사각형">${g}</svg>`}
const ordFig=parts=>`<div class="ordfig">${parts.map(p=>Array.isArray(p)?`<span class="grp">${M_(p[0])}<small>먼저</small></span>`:M_(p)).join('')}</div>`;
/* ── 읽어 주기 (그림 + 소리: 글을 읽는 부담 덜기) ── */
const canSpeak=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function sayText(h){let s=String(h).replace(/<span class="frs"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,' $2분의 $1 ').replace(/<sup>(\d+)<\/sup>⁄<sub>(\d+)<\/sub>/g,' $2분의 $1 ').replace(/\{\?\}/g,' 얼마 ');
  s=stripTags(s);[[/cm²/g,'제곱센티미터'],[/cm³/g,'세제곱센티미터'],[/m²/g,'제곱미터'],[/m³/g,'세제곱미터'],[/mm/g,'밀리미터'],[/cm/g,'센티미터'],[/mL/g,'밀리리터'],[/(\d)\s*m\b/g,'$1 미터'],[/(\d)\s*L\b/g,'$1 리터'],
   [/²/g,'의 제곱'],[/³/g,'의 세제곱'],[/×/g,' 곱하기 '],[/÷/g,' 나누기 '],[/−/g,' 빼기 '],[/\+/g,' 더하기 '],[/=/g,' 는 '],[/π/g,'파이'],[/⅓/g,'3분의 1'],[/½/g,'2분의 1'],[/¾/g,'4분의 3'],[/\?/g,' 얼마 '],[/→/g,', ']].forEach(([a,b])=>{s=s.replace(a,b)});
  return s.replace(/\s+/g,' ').trim()}
function speak(text,btn){if(!canSpeak)return;const ss=speechSynthesis;if(ss.speaking||ss.pending){ss.cancel();$$('.say.on').forEach(b=>b.classList.remove('on'));if(btn&&btn.dataset.sp==='1'){btn.dataset.sp='';return}}
  const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.rate=0.92;const v=ss.getVoices().find(x=>/^ko/i.test(x.lang));if(v)u.voice=v;
  if(btn){btn.classList.add('on');btn.dataset.sp='1';u.onend=u.onerror=()=>{btn.classList.remove('on');btn.dataset.sp=''}}ss.speak(u)}
const sayBtn=()=>canSpeak?`<button type="button" class="say" aria-label="읽어 주기">🔊 듣기</button>`:'';
const stopSpeak=()=>{try{if(canSpeak)speechSynthesis.cancel()}catch(e){}};
/* ── 주제 상태 · 복습 상자(간격 반복) ── */
const gcd_=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const lcm_=(a,b)=>Math.abs(a*b)/gcd_(a,b);
const r3_=v=>Math.round(v*1000)/1000;
const calcLenPref=()=>lsGet('hangeoreum-calc-len',5)===10?10:5;
function recordCalcErr(tid,msg){if(!tid||!msg)return;const E=DB._calcErrs=OBJ(DB._calcErrs),plain=stripTags(msg).slice(0,90),k=tid+':'+plain.slice(0,36);const cur=OBJ(E[k]);E[k]={tid,m:plain,n:NUM(cur.n)+1,d:today()};save()}
const BOX_DAYS=[0,1,2,4,7,14];
function calcState(id){const C=DB._calc=OBJ(DB._calc);const s=C[id]=OBJ(C[id]);const N=calcLvN(id);s.stars=Math.min(N,NUM(s.stars));s.unlock=Math.min(N,Math.max(1,NUM(s.unlock)||1));s.best=OBJ(s.best);s.n=NUM(s.n);s.ways=OBJ(s.ways);s.box=Math.min(5,NUM(s.box));if(typeof s.due!=='string')s.due='';return s}
/* 주제마다 단계 수가 달라요(기본 3, π 계산은 5) */
const calcLvN=id=>((typeof CALC!=='undefined'&&CALC.find(t=>t.id===id))||{}).lv?.length||3;
const calcDone=id=>NUM(calcPeek(id).stars)>=calcLvN(id);
const calcMaxLv=id=>{const s=calcPeek(id);return Math.min(calcLvN(id),Math.max(NUM(s.stars)+1,NUM(s.unlock)||1))};
const calcPeek=id=>OBJ(OBJ(DB._calc)[id]);
const calcStars=()=>CALC.reduce((a,t)=>a+Math.min(calcLvN(t.id),NUM(calcPeek(t.id).stars)),0);
const calcStarted=id=>{const s=calcPeek(id);return NUM(s.stars)>0||NUM(s.n)>0||NUM(s.box)>0||Object.keys(OBJ(s.ways)).length>0};
const calcDue=id=>{if(id==='facts'||!calcStarted(id))return false;const d=calcPeek(id).due;return!d||d<=today()};
const dueList=()=>CALC.filter(t=>calcDue(t.id)).sort((a,b)=>String(calcPeek(a.id).due||'').localeCompare(String(calcPeek(b.id).due||'')));
function calcSchedule(id,score){const s=calcState(id);if(score>=8){s.box=Math.min(5,s.box+1);s.due=addDays(today(),BOX_DAYS[s.box])}else{s.box=score>=5?Math.max(1,s.box):1;s.due=addDays(today(),1)}}
const starRow=(n,N=3)=>`<span class="stars" aria-label="별 ${n}개">${range(N).map(i=>i+1).map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('')}</span>`;
const CALC_LV=['별 1 · 쉬운 수','별 2 · 조금 큰 수','별 3 · 입체도형 문제처럼'];
/* ── 곱셈구구: 36칸(순서를 바꿔도 같으니까), 칸마다 익힘 정도 ──
   0 아직 · 1 연습 중 · 2 빠르게 맞힘 · 3 익힘(다른 날 두 번 빠르게) · 4 오래 기억(일주일 뒤에도) */
const FACTS=[];for(let a=2;a<=9;a++)for(let b=a;b<=9;b++)FACTS.push([a,b]);
const fk=(a,b)=>a<b?a+'x'+b:b+'x'+a;
const FACT_LV=([a,b])=>(a<=3||a===5||b===5)?1:(a===4||b===9)?2:3;
const FAST_MS=4000;
const fs0=k=>{const s=OBJ(OBJ(DB._facts)[k]);return{lv:Math.min(4,NUM(s.lv)),d:typeof s.d==='string'?s.d:''}};
function factRecord(k,ok,ms){if(typeof HG_CSIG==='object')HG_CSIG.ms(k,ok,ms);   /* [T138] 주별 응답 시간 */
  if(/\+/.test(k)&&typeof HG_ADDF==='object')return HG_ADDF.record(k,ok,ms);   /* [T134] 덧셈 표 칸은 덧셈 표로 */
  const F=DB._facts=OBJ(DB._facts),s=F[k]=OBJ(F[k]),t=today();s.lv=Math.min(4,NUM(s.lv));s.n=NUM(s.n)+1;
  if(!ok){s.lv=s.lv>=3?2:1;s.w=NUM(s.w)+1;return}
  if(!(ms<=FAST_MS)){if(s.lv<1)s.lv=1;return}
  if(s.lv<=1){s.lv=2;s.d=t}else if(s.lv===2&&s.d!==t){s.lv=3;s.d=t}else if(s.lv===3&&s.d&&Math.round((Date.parse(t)-Date.parse(s.d))/864e5)>=7){s.lv=4;s.d=t}}
const factsKnown=()=>FACTS.filter(([a,b])=>fs0(fk(a,b)).lv>=3).length;
function pickFact(r,pool,uniform){if(uniform)return pick(r,pool);const W=[3,4,3,1,0.5],ws=pool.map(([a,b])=>W[fs0(fk(a,b)).lv]);let t=r()*ws.reduce((x,y)=>x+y,0);for(let i=0;i<pool.length;i++){t-=ws[i];if(t<=0)return pool[i]}return pool[pool.length-1]}
function factSteps(a,b){if(a>b)[a,b]=[b,a];
  if(a===2)return[S_(`${J(b,'을','를')} 두 번 더해요`,M_(`${b} + ${b}`),2*b)];
  if(a===5||b===5){const o=a===5?b:a;return[S_('10을 곱해요',M_(`${o} × 10`),10*o),S_('반으로 나눠요',M_(`${10*o} ÷ 2`),5*o)]}
  if(b===9)return[S_('10을 곱해요',M_(`${a} × 10`),10*a),S_(`${J(a,'을','를')} 한 번 빼요`,M_(`${10*a} − ${a}`),9*a)];
  if(a===3)return[S_('두 배',M_(`${b} + ${b}`),2*b),S_('한 번 더 더해요',M_(`${2*b} + ${b}`),3*b)];
  if(a===4)return[S_('두 배',M_(`${b} + ${b}`),2*b),S_('한 번 더 두 배',M_(`${2*b} + ${2*b}`),4*b)];
  const c=b-5;return[S_('아는 곱: 5묶음',M_(`${a} × 5`),5*a),S_(`남은 ${c}묶음`,M_(`${a} × ${c}`),a*c),S_('더해요',M_(`${5*a} + ${a*c}`),a*b)]}
function factErrs(a,b){const e=[E_(a+b,'더했어요. ×는 같은 수를 여러 번 더하는 곱하기예요.')];[[a,b-1],[a,b+1],[a-1,b],[a+1,b]].forEach(([x,y])=>{if(x>=1&&y>=1&&x*y!==a*b)e.push(E_(x*y,`한 묶음 차이가 나요. ${M_(`${x} × ${y} = ${x*y}`)}${IYs(x*y)}. 아는 곱에서 더하거나 빼서 확인해요.`))});return e}
function factItem(f,r){const[a,b]=f,[x,y]=r()<0.5?[a,b]:[b,a];return{q:M_(`${x} × ${y}`),ans:a*b,fact:fk(a,b),steps:factSteps(a,b),errs:factErrs(a,b),tid:'facts'}}
function factSet(L,r,count=10){const own=shuffle(r,FACTS.filter(f=>FACT_LV(f)===L)).sort((p,q)=>fs0(fk(...p)).lv-fs0(fk(...q)).lv),lower=shuffle(r,FACTS.filter(f=>FACT_LV(f)<L));
  const base=own.slice(0,count);let i=0;while(base.length<count&&i<lower.length)base.push(lower[i++]);
  const items=shuffle(r,base).map(f=>Object.assign(factItem(f,r),{lv:L}));
  const maxT=count<=5?1:3,gaps=count<=5?[2]:[2,4];
  const targets=items.filter(q=>fs0(q.fact).lv<=1).slice(0,maxT),out=items.slice();   /* 점진적 반복: 모르는 칸은 간격을 늘려 다시 */
  targets.forEach(t=>{let p=out.indexOf(t);gaps.forEach(g=>{p=Math.min(out.length,p+g);out.splice(p,0,Object.assign({},t,{extra:true}))})});
  return out}
/* ── 한 단계씩 풀기 ── */
const stepFill=s=>M_(s.type==='pi'?(s.ans===1?'':s.ans)+'π':s.type==='sn'?(s.ansText||sgnTxt(s.ans)):s.ans);
function stepQ(s,filled){const box=`<b class="swa">${filled?stepFill(s):BOX}</b>`;return s.q&&s.q.includes('{?}')?s.q.replace('{?}',box):s.q?`${s.q} = ${box}`:box}
function stepWalk(host,steps,{onDone,lead,prefill=0,focus=false}={}){let i=prefill,shown=0;
  host.innerHTML=`<div class="swalk${focus?' sw-focus':''}">${lead?`<p class="swlead">${lead}</p>`:''}${focus?'<div class="swtrail" hidden></div>':''}<ol class="swlist">${steps.map((s,k)=>`<li data-k="${k}" class="${k<prefill?'given':''}"><span class="swt">${focus&&steps.length>1?`<b class="swidx">${k+1}/${steps.length}</b>`:''}${s.t}${k<prefill&&!focus?' <em class="swgiven">같이 했어요</em>':''}</span><span class="swq">${stepQ(s,k<prefill)}</span></li>`).join('')}</ol><div class="swin"></div><div class="swmsg flmsg" aria-live="polite"></div></div>`;
  const show=()=>{if(focus){const tr=$('.swtrail',host);if(tr){tr.innerHTML=steps.slice(0,i).map((st,k)=>k<prefill?`<span class="swtr given"><small>앞부분</small> ${stepQ(st,true)}</span>`:`<span class="swtr done">✓ ${stepQ(st,true)}</span>`).join('');tr.hidden=i===0}}
    $$('.swlist li',host).forEach((li,k)=>{if(focus)li.hidden=k!==i;li.classList.toggle('done',k<i&&k>=prefill);li.classList.toggle('on',k===i);li.classList.toggle('later',k>i)});
    const s=steps[i],box=$('.swin',host);box.innerHTML='';let miss=0;window.__cs=s;
    if(!s){if(focus){const ol=$('.swlist',host);if(ol)ol.hidden=true}onDone&&onDone(shown);return}
    box.appendChild(answerUI({type:s.type,choices:s.choices},v=>{const c=check({type:s.type,ans:s.ans},v),m=$('.swmsg',host),li=$(`.swlist li[data-k="${i}"]`,host);
      if(c===true){$('.swa',li).innerHTML=stepFill(s);m.textContent='';i++;show();return true}
      if(c==='nopi'){m.textContent='π 단추를 눌러 π를 붙여요.';return false}
      if(c==='nosign'){m.textContent='+ 또는 − 부호를 붙여 답해요.';return false}
      miss++;if(miss>=2){$('.swa',li).innerHTML=stepFill(s);li.classList.add('shown');shown++;m.innerHTML=`이 단계의 답: ${stepFill(s)} · 다음 단계로 가요.`;const k=i;setTimeout(()=>{if(i===k){i++;show()}},reduced?0:1400);return true}
      m.textContent='한 번 더 계산해 봐요. 앞 단계의 답을 이용해요.';return false}))};
  show()}
