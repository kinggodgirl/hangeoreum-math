/* [T133] Ⅷ 자료의 정리와 해석('stat') — 임시판. 단원 등록 · 그림(표 · 줄기와 잎 그림 · 히스토그램) · 문제 생성기.
   차시 글은 lessons/_stat/content.js, 공용 틀은 js/06k-temp-kit.js(HG_TEMP). 글 · 숫자는 AI가 썼고 선생님 검토 전이에요. */
(()=>{
'use strict';
const K=window.HG_TEMP,{njP,choices,box,T_,INK,BL,BLs,HL,HLs,GY,LN,fig}=K;

K.unit('stat',{name:'자료의 정리와 해석',ch:'자료의 정리와 해석',sub:'1학년 2학기 · Ⅷ단원',start:'자료의 정리와 해석 시작하기'},[
  {id:'repval',title:'대푯값',sub:'평균 · 중앙값 · 최빈값',tb:'01 대푯값'},
  {id:'stemlf',title:'줄기와 잎 그림',sub:'자료를 줄기와 잎으로 정리하기',tb:'02 자료의 정리와 해석'},
  {id:'fdist',title:'도수분포표와 히스토그램',sub:'계급 · 도수 · 히스토그램',tb:'02 자료의 정리와 해석'},
  {id:'relf',title:'상대도수',sub:'(그 계급의 도수) ÷ (도수의 총합)',tb:'02 자료의 정리와 해석'}]);

const R=seed=>mulberry(seed>>>0);
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sum=a=>a.reduce((s,v)=>s+v,0);

/* ── 그림 ── */
/** 자료 카드 한 줄 */
function dataSVG(vals,o={}){const n=vals.length,cw=44,w=Math.max(240,n*cw+24),x0=(w-n*cw)/2;
  return box(w,70,vals.map((v,i)=>`<rect x="${x0+i*cw+3}" y="14" width="${cw-6}" height="40" rx="8" fill="${o.hl&&o.hl.includes(i)?HLs:'#f6f8fc'}" stroke="${LN}"/>`+T_(x0+i*cw+cw/2,40,String(v),{s:16})).join(''),'자료 '+vals.join(', '),w)}
/** 표: rows [[머리, 값…]…], 첫 줄은 머리줄 · '?'는 주황 */
function tableSVG(rows,o={}){const cols=rows[0].length,cw=o.cw||[110].concat(Array(cols-1).fill(70)),rh=34,w=cw.reduce((s,v)=>s+v,0)+4,h=rows.length*rh+4;let s='',x;
  rows.forEach((r,i)=>{x=2;r.forEach((c,j)=>{const t=String(c),q=/\?|x/.test(t)&&i>0;s+=`<rect x="${x}" y="${2+i*rh}" width="${cw[j]}" height="${rh}" fill="${i===0?BLs:q?HLs:'#fff'}" stroke="${LN}"/>`+T_(x+cw[j]/2,2+i*rh+23,t,{s:14,c:q?HL:INK,w:i===0?700:400});x+=cw[j]})});
  return box(w,h,s,o.lab||'표',w)}
/** 줄기와 잎: data → (줄기 = 십의 자리) */
function stemSVG(vals){const st={};vals.slice().sort((a,b)=>a-b).forEach(v=>{const k=Math.floor(v/10);(st[k]=st[k]||[]).push(v%10)});
  const ks=Object.keys(st).map(Number).sort((a,b)=>a-b),rows=[['줄기','잎']].concat(ks.map(k=>[String(k),st[k].join('  ')]));
  return tableSVG(rows,{cw:[70,220],lab:'줄기와 잎 그림'})+`<p class="muted" style="font-size:var(--fs-13);margin:4px 0 0">(${ks[0]} | ${st[ks[0]][0]} → ${ks[0]*10+st[ks[0]][0]})</p>`}
/** 히스토그램: start, width, freq[] */
function histSVG(start,wd,fr,o={}){const n=fr.length,mx=Math.max(...fr),W=300,H=170,bw=W/n,x0=40,y0=190,sy=H/Math.max(mx,1);
  let s=`<line x1="${x0}" y1="${y0}" x2="${x0+W+10}" y2="${y0}" stroke="${INK}"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-H-10}" stroke="${INK}"/>`;
  for(let v=0;v<=mx;v++)if(v%(mx>8?2:1)===0)s+=T_(x0-8,y0-v*sy+5,String(v),{s:12,a:'end',c:GY})+(v?`<line x1="${x0}" y1="${y0-v*sy}" x2="${x0+W}" y2="${y0-v*sy}" stroke="${LN}" stroke-dasharray="3 3"/>`:'');
  fr.forEach((f,i)=>{s+=`<rect x="${x0+i*bw}" y="${y0-f*sy}" width="${bw}" height="${f*sy}" fill="${o.hi===i?HLs:BLs}" stroke="${o.hi===i?HL:BL}"/>`});
  for(let i=0;i<=n;i++)s+=T_(x0+i*bw,y0+18,String(start+i*wd),{s:12});
  if(o.poly){const P=[[x0-bw/2,y0]].concat(fr.map((f,i)=>[x0+i*bw+bw/2,y0-f*sy])).concat([[x0+W+bw/2,y0]]);s+=`<polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${HL}" stroke-width="2"/>`}
  return box(W+60,215,s+(o.unit?T_(x0+W+20,y0+18,o.unit,{s:11,c:GY,a:'start'}):'')+T_(x0+6,y0-H-14,'(명)',{s:11,c:GY,a:'start'}),'히스토그램')}

/* ── 대푯값(repval) ── */
GEN.repMean=seed=>{const r=R(seed),n=ri(r,4,6),m=ri(r,6,18),v=[...Array(n)].map(()=>m+ri(r,-4,4));v[n-1]+=(n-sum(v)%n)%n;
  const s=sum(v);
  return njP({ptype:'repval:t1',title:`다음 자료의 <b>평균</b>을 구하시오.`,fig:fig(()=>dataSVG(v)),finalQ:'평균은?',steps:[
    {tag:'변량의 총합',q:'자료를 모두 더하면?',type:'num',ans:s,hint:'하나도 빠뜨리지 않고 더해요.'},
    {tag:'평균',q:'평균은?',type:'num',ans:s/n,hint:`${s} ÷ ${n}(자료의 개수)`,ok:`평균 = ${s} ÷ ${n} = ${s/n}`}]})};
GEN.repMed=seed=>{const r=R(seed+3),odd=seed%2===1,n=odd?pick(r,[5,7]):pick(r,[4,6]);let v;
  for(let t=0;t<40;t++){v=[...Array(n)].map(()=>ri(r,1,30));const S=v.slice().sort((a,b)=>a-b);if(odd||(S[n/2-1]+S[n/2])%2===0)break}
  const S=v.slice().sort((a,b)=>a-b),med=odd?S[(n-1)/2]:(S[n/2-1]+S[n/2])/2;
  return njP({ptype:'repval:t2',title:`다음 자료의 <b>중앙값</b>을 구하시오.`,fig:fig(()=>dataSVG(v)),finalQ:'중앙값은?',steps:[
    {tag:'작은 값부터 늘어놓기',q:`작은 값부터 늘어놓았을 때 ${odd?'가운데 값':(n/2)+'번째 값'}은?`,type:'num',ans:odd?med:S[n/2-1],hint:'먼저 작은 값부터 차례로 늘어놓아요.'},
    {tag:'중앙값',q:'중앙값은?',type:'num',ans:med,hint:odd?'자료가 홀수 개면 한가운데 값이에요.':`자료가 짝수 개면 가운데 두 값 ${S[n/2-1]}, ${S[n/2]}의 평균이에요.`,ok:`${S.join(', ')} → 중앙값 ${med}`}]})};
GEN.repMode=seed=>{const r=R(seed+5),mo=ri(r,2,9),others=shuffle(r,[1,2,3,4,5,6,7,8,9,10].filter(x=>x!==mo)).slice(0,4),v=shuffle(r,[mo,mo,mo,others[0],others[0],others[1],others[2],others[3]]);
  return njP({ptype:'repval:t3',title:`다음은 학생 8명이 한 달 동안 읽은 책의 수예요. <b>최빈값</b>을 구하시오.`,fig:fig(()=>dataSVG(v)),finalQ:'최빈값은?',steps:[
    {tag:'가장 많이 나온 값',q:'최빈값은?',type:'num',ans:mo,suffix:'권',hint:'가장 여러 번 나온 값을 찾아요. 몇 번 나왔는지가 아니라 그 값이에요.',ok:`${mo}이 3번으로 가장 많아요 → 최빈값 ${mo}권`}]})};

/* ── 줄기와 잎 그림(stemlf) ── */
const stemData=r=>{const lo=pick(r,[1,2,3,4,5]),n=ri(r,10,14),v=[...Array(n)].map(()=>ri(r,lo*10,lo*10+29));return uniqSort(v)};
const uniqSort=v=>v.slice().sort((a,b)=>a-b);
GEN.stemRead=seed=>{const r=R(seed+7),v=stemData(r),k=seed%3,cut=v[Math.floor(v.length/2)];
  const Q=[[`자료는 모두 몇 개인가요?`,v.length,'개','잎의 개수를 모두 세요.'],[`가장 큰 값과 가장 작은 값의 차는?`,v[v.length-1]-v[0],'','가장 큰 값은 마지막 줄기의 마지막 잎, 가장 작은 값은 첫 줄기의 첫 잎이에요.'],
    [`${cut} 이상인 자료는 몇 개인가요?`,v.filter(x=>x>=cut).length,'개',`${cut}도 포함해서 세요.`]][k];
  return njP({ptype:'stemlf:t1',title:'다음 줄기와 잎 그림을 보고 물음에 답하시오. '+Q[0],fig:fig(()=>stemSVG(v)),finalQ:Q[0],steps:[
    {tag:'줄기와 잎 읽기',q:Q[0],type:'num',ans:Q[1],suffix:Q[2],hint:Q[3],ok:`답: ${Q[1]}${Q[2]}`}]})};

/* ── 도수분포표와 히스토그램(fdist) ── */
const FD=r=>{const start=pick(r,[10,20,30,40,140,150]),wd=pick(r,[5,10]),n=5,fr=[...Array(n)].map(()=>ri(r,1,9));return{start,wd,fr,tot:sum(fr)}};
GEN.fdistMiss=seed=>{const r=R(seed+11),{start,wd,fr,tot}=FD(r),mi=ri(r,0,4),rows=[['계급','도수']].concat(fr.map((f,i)=>[`${start+i*wd} 이상 ~ ${start+(i+1)*wd} 미만`,i===mi?'?':String(f)])).concat([['합계',String(tot)]]);
  return njP({ptype:'fdist:t1',title:'다음 도수분포표에서 <b>?</b>에 알맞은 도수를 구하시오.',fig:fig(()=>tableSVG(rows,{cw:[170,70],lab:'도수분포표'})),finalQ:'? 의 도수는?',steps:[
    {tag:'다른 도수의 합',q:'? 를 뺀 나머지 도수의 합은?',type:'num',ans:tot-fr[mi],hint:'합계를 빼고 나머지 칸을 더해요.'},
    {tag:'빠진 도수',q:'? 의 도수는?',type:'num',ans:fr[mi],hint:`${tot} − ${tot-fr[mi]}`,ok:`${tot} − ${tot-fr[mi]} = ${fr[mi]}`}]})};
GEN.fdistHist=seed=>{const r=R(seed+13),{start,wd,fr,tot}=FD(r),k=seed%3;
  if(k===0)return njP({ptype:'fdist:t2',title:'다음 히스토그램에서 <b>직사각형의 넓이의 합</b>을 구하시오.',fig:fig(()=>histSVG(start,wd,fr)),finalQ:'넓이의 합은?',steps:[
    {tag:'도수의 총합',q:'도수의 총합은?',type:'num',ans:tot,suffix:'명',hint:'막대의 높이를 모두 더해요.'},
    {tag:'넓이의 합',q:'넓이의 합은?',type:'num',ans:tot*wd,hint:`(계급의 크기) × (도수의 총합) = ${wd} × ${tot}`,ok:`${wd} × ${tot} = ${tot*wd}`}]});
  const hi=fr.indexOf(Math.max(...fr)),lo=start+hi*wd;
  if(k===1)return njP({ptype:'fdist:t2',title:'다음 히스토그램에서 <b>도수가 가장 큰 계급의 도수</b>를 구하시오.',fig:fig(()=>histSVG(start,wd,fr)),finalQ:'도수는?',steps:[
    {tag:'가장 높은 막대',q:'도수가 가장 큰 계급의 도수는?',type:'num',ans:fr[hi],suffix:'명',hint:'가장 높은 막대의 높이를 읽어요.',ok:`${lo} 이상 ${lo+wd} 미만 계급, ${fr[hi]}명`}]});
  return njP({ptype:'fdist:t2',title:`다음 히스토그램에서 <b>${start+3*wd} 이상</b>인 학생은 몇 명인지 구하시오.`,fig:fig(()=>histSVG(start,wd,fr)),finalQ:'몇 명?',steps:[
    {tag:'해당 계급 찾기',q:`${start+3*wd} 이상인 계급의 도수를 모두 더하면?`,type:'num',ans:fr[3]+fr[4],suffix:'명',hint:'오른쪽 두 막대의 높이를 더해요.',ok:`${fr[3]} + ${fr[4]} = ${fr[3]+fr[4]}명`}]})};

/* ── 상대도수(relf) ── */
const RT=[20,25,40,50];
const relRows=(r,tot)=>{let fr,t=0;do{fr=[...Array(4)].map(()=>ri(r,1,Math.floor(tot/5)));t++}while(sum(fr)>=tot&&t<50);fr.push(tot-sum(fr));return fr};
GEN.relCalc=seed=>{const r=R(seed+17),tot=pick(r,RT),fr=relRows(r,tot),i=ri(r,0,4),rel=Math.round(fr[i]/tot*1000)/1000;
  const rows=[['계급','도수']].concat(fr.map((f,j)=>[`${j+1}번째 계급`,String(f)])).concat([['합계',String(tot)]]);
  return njP({ptype:'relf:t1',title:`다음 도수분포표에서 <b>${i+1}번째 계급의 상대도수</b>를 구하시오.`,fig:fig(()=>tableSVG(rows,{cw:[130,70],lab:'도수분포표'})),finalQ:'상대도수는?',steps:[
    {tag:'상대도수',q:'상대도수는? (소수로)',type:'num',ans:rel,hint:`(그 계급의 도수) ÷ (도수의 총합) = ${fr[i]} ÷ ${tot}`,ok:`${fr[i]} ÷ ${tot} = ${rel}`}]})};
GEN.relBack=seed=>{const r=R(seed+19),tot=pick(r,[20,40,50,100,200]),p=pick(r,[0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4]),f=Math.round(tot*p);
  return njP({ptype:'relf:t2',title:`도수의 총합이 <b>${tot}</b>인 자료에서 어떤 계급의 상대도수가 <b>${p}</b>일 때, 이 계급의 도수를 구하시오.`,fig:null,finalQ:'도수는?',steps:[
    {tag:'도수 = 총합 × 상대도수',q:'이 계급의 도수는?',type:'num',ans:f,hint:`${tot} × ${p}`,ok:`${tot} × ${p} = ${f}`}]})};

/* ── 유형 등록 ── */
K.types('repval',[
  {no:1,nm:'평균',key:'평균 = (변량의 총합) ÷ (변량의 개수)',gen:GEN.repMean},
  {no:2,nm:'중앙값',key:'<b>작은 값부터</b> 늘어놓고 한가운데 값(짝수 개면 가운데 두 값의 평균)',gen:GEN.repMed},
  {no:3,nm:'최빈값',key:'가장 <b>많이 나온 값</b>(횟수가 아니라 그 값)',gen:GEN.repMode}],{calc:['add','div'],lesNo:'Ⅷ-1'});
K.types('stemlf',[
  {no:1,nm:'줄기와 잎 그림 읽기',key:'줄기 = 큰 자리 숫자, 잎 = 일의 자리 숫자 · <b>잎의 개수 = 자료의 개수</b>',gen:GEN.stemRead}],{calc:['place'],lesNo:'Ⅷ-2'});
K.types('fdist',[
  {no:1,nm:'도수분포표',key:'빠진 도수 = (도수의 총합) − (나머지 도수의 합)',gen:GEN.fdistMiss},
  {no:2,nm:'히스토그램',key:'막대의 높이 = 도수 · 넓이의 합 = (계급의 크기) × (도수의 총합)',gen:GEN.fdistHist}],{calc:['add','mul'],lesNo:'Ⅷ-3'});
K.types('relf',[
  {no:1,nm:'상대도수 구하기',key:'상대도수 = (그 계급의 도수) ÷ (도수의 총합)',gen:GEN.relCalc},
  {no:2,nm:'상대도수로 도수 구하기',key:'도수 = (도수의 총합) × (상대도수)',gen:GEN.relBack}],{calc:['fdconv','dec'],lesNo:'Ⅷ-4'});

const U='1학년 · 자료의 정리와 해석';
K.addT('대푯값',{k:U,b:'<p>자료 전체의 특징을 하나의 수로 나타낸 값이에요. 평균, 중앙값, 최빈값이 있어요.</p>'});
K.addT('중앙값',{k:U,b:'<p>자료를 작은 값부터 늘어놓았을 때 한가운데 있는 값이에요.</p>'});
K.addT('최빈값',{k:U,b:'<p>자료에서 가장 많이 나타나는 값이에요.</p>'});
K.addT('계급',{k:U,b:'<p>변량을 일정한 간격으로 나눈 구간이에요. 구간의 너비가 계급의 크기예요.</p>'});
K.addT('도수',{k:U,b:'<p>각 계급에 속하는 자료의 개수예요.</p>'});
K.addT('히스토그램',{k:U,b:'<p>도수분포표를 직사각형 막대로 나타낸 그래프예요. 가로는 계급, 세로는 도수예요.</p>'});
K.addT('상대도수',{k:U,b:'<p>(그 계급의 도수) ÷ (도수의 총합). 상대도수의 합은 언제나 1이에요.</p>'});

window.HG_LES=window.HG_LES||{};
window.HG_LES._stat={dataSVG,tableSVG,stemSVG,histSVG};
})();
