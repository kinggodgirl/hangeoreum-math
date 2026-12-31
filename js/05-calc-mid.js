/* ───────── 기초 연산 주제 ③ 중1 핵심 연산 (T79에서 나눔) ───────── */
CALC.push(
 /* ═══ 중1 핵심 연산 ═══ */
 /* [T268] 분수 더하기 · 빼기(선생님 2026-12-29, 총정리 2-3 사). 첫날은 '생각하는 법' 자리에서 그림극(ways[0].scene, js/09y-make-frac.js) 한 번, 다음 날부터는 문제예요.
    kind: 'same' 같은 분모 · 'multi' 한쪽이 배수 · 'unlike' 서로 다른 분모(별 1, 합이 1보다 작은 더하기) · 'add' · 'sub'(별 2)
          'not' · 'notm' 계산하지 않고 '답이 될 수 없는 것' 고르기(L = 3. 별에는 없고 별 2 묶음과 복습에만 나와요)
    fr: 틀렸을 때 그 문제의 수로 그림을 그려요({P:[[분자,분모],[분자,분모]], op}) · plan: 한 묶음의 차례(쉬운 것부터) · rev: 복습 때 낼 문제(상자 번호가 홀수면 계산, 짝수면 뜻, 같은 날 두 문제면 하나씩) */
 {id:'fracop',grp:'mid',nm:'분수 더하기·빼기',use:'유리수의 덧셈·뺄셈과 일차방정식',lv:['별 1 · 통분해서 더하기','별 2 · 더하기·빼기 섞어서'],
  ways:[{t:'통분해서 분모 맞추기',scene:1,idea:`${FR(1,2)} + ${FR(1,4)}는 조각 크기가 달라요. <b>분모를 같게(통분)</b> 만든 뒤 분자끼리 더해요.`,
     ex(r){const[d1,d2]=pick(r,[[2,4],[2,6],[3,6],[4,8]]),m=d2/d1,n1=1,n2=1,nn=n1*m+n2,g=gcd_(nn,d2),p=nn/g,q=d2/g;
       return{q:`${FR(n1,d1)} + ${FR(n2,d2)}`,fig:svgBars(n1*m,d2,n1,d1),ans:p/q,type:'sn',ansText:q===1?String(p):`${p}/${q}`,
         steps:[S_(`분모를 ${d2}로 통분 · ${FR(n1,d1)}의 새 분자`,M_(`${n1} × ${m}`),n1*m),S_('분자끼리 더해요',M_(`${n1*m} + ${n2}`),nn),S_('분수로 답해요 ( / 단추 사용 )','',p/q,'sn')]}},
     why:{q:`${FR(1,2)} + ${FR(1,4)}에서 왜 통분을 할까요?`,choices:['조각 크기를 같게 맞춰야 더할 수 있어서','분모끼리 더하기 위해서','숫자를 크게 만들려고'],ans:0,ok:'조각 크기(분모)가 같아야 몇 조각인지 바로 더할 수 있어요.'}}],
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));return L===1?P(1,'same','multi','multi','unlike','unlike'):[...P(2,...shuffle(r,['add','add','sub','sub'])),...P(3,pick(r,['not','notm'])),...P(2,...shuffle(r,['add','sub','sub']))]},
  rev:(s,n)=>{const two=NUM(s.stars)>1;return(Math.max(1,NUM(s.box))+n)%2?(two?{L:2}:{L:1,kind:'unlike'}):{L:3,kind:two?'':'not'}},
  gen:(()=>{
   /* 분모 짝. 공통분모가 15까지라 그림에서 조각을 셀 수 있어요 */
   const SAME=[[5,5],[7,7],[8,8],[9,9]],MULTI=[[2,4],[2,6],[3,6],[2,8],[4,8],[3,9],[5,10]],UNLIKE=[[2,3],[3,4],[2,5],[4,6],[3,5],[2,7]];
   const fmt=(n,d)=>{const g=gcd_(n,d);return g===d?String(n/g):`${n/g}/${d/g}`};
   /* 약분된 진분수 두 개를 조건 ok에 맞을 때까지 골라요 */
   const two=(r,D,ok)=>{for(;;){let[b,d]=pick(r,D);if(r()<0.5)[b,d]=[d,b];const a=ri(r,1,b-1),c=ri(r,1,d-1);if(gcd_(a,b)===1&&gcd_(c,d)===1&&ok(a/b,c/d))return[[a,b],[c,d]]}};
   function calc(kind,r){const op=kind==='sub'?'−':'+',add=op==='+';
     const P=two(r,kind==='same'?SAME:kind==='multi'?MULTI:kind==='unlike'?UNLIKE:[...MULTI,...UNLIKE,...UNLIKE],(x,y)=>!add?x>y:x!==y&&(x+y<1||(kind==='add'&&r()<0.4)));
     const[[a,b],[c,d]]=P,L=lcm_(b,d),A=a*L/b,B=c*L/d,S=add?A+B:A-B,at=fmt(S,L),last=Object.assign(S_('분수로 답해요 ( / 단추 )','',S/L,'sn'),{ansText:at});
     return{q:`${FR(a,b)} ${op} ${FR(c,d)}`,ans:S/L,type:'sn',ansText:at,kind,fr:{P,op},
       steps:b===d?[S_(`분모는 그대로, 분자끼리 ${add?'더해요':'빼요'}`,M_(`${A} ${op} ${B}`),S),last]
         :[S_(`공통분모는? (${J(b,'과','와')} ${d}의 최소공배수)`,'',L),S_(`통분한 분자의 ${add?'합':'차'}`,M_(`${A} ${op} ${B}`),S),last],
       /* [T269] 가상 학생 검사에서 걸린 두 실수도 이름을 알려 줘요: 분모만 통분하고 분자는 그대로 · 빼기에서 위끼리 아래끼리 */
       errs:[add?E_((a+c)/(b+d),b===d?'분모끼리 더했어요. 분모는 그대로 두고 분자만 더해요.':'분모끼리, 분자끼리 그냥 더했어요. 통분해서 분모를 맞춰요.'):E_((A+B)/L,'더했어요. 빼기예요.'),
         ...(b===d?[]:!add&&a===c?[E_(0,'분자끼리만 뺐어요. 조각 크기가 다르니 통분부터 해요.')]:[E_(Math.abs(add?a+c:a-c)/L,'분모만 바꾸고 분자는 그대로 뒀어요. 분자도 같이 바꿔요.')]),
         ...(add||b===d||a===c?[]:[E_(Math.abs(a-c)/Math.abs(b-d),'분자끼리, 분모끼리 그냥 뺐어요. 통분해서 분모를 맞춰요.')])]}}
   /* 계산하지 않고 고르기: 보기 셋 = 진짜 답 · 될 수 있는 다른 답 · 될 수 없는 답 하나.
      더하기는 '절반 이상에 더했는데 절반보다 작은 것'(위끼리 아래끼리 더한 답), 빼기는 '절반 이하에서 뺐는데 절반보다 큰 것'(더한 답)이라 절반과 견주면 알 수 있어요 */
   function sense(r){for(;;){const add=r()<0.5,P=two(r,[...MULTI,...UNLIKE],(x,y)=>x+y<1&&(add?Math.max(x,y)>=0.5:x>y&&x<=0.5));
     const[[a,b],[c,d]]=P,L=lcm_(b,d),A=a*L/b,B=c*L/d,S=add?A+B:A-B,big=add&&c/d>a/b?[c,d]:[a,b],v=big[0]/big[1];
     const no=add?`${a+c}/${b+d}`:fmt(A+B,L);if(add?(a+c)/(b+d)>0.45:(A+B)/L<0.55)continue;
     const may=[S+1,S-1,S+2].find(m=>m>0&&m<L&&(add?m/L>v+0.05:m/L<v-0.05));if(!may)continue;
     const ok=[fmt(S,L),fmt(may,L)],ch=shuffle(r,[...ok,no]),why=add?'답이 될 수 있어요. 더하면 처음보다 길어져요.':'답이 될 수 있어요. 빼면 처음보다 짧아져요.';
     return{q:`계산하지 않고 골라요.<br>${FR(a,b)} ${add?'+':'−'} ${FR(c,d)}<br>답이 될 수 <b>없는</b> 것은?`,type:'choice',mathChoices:true,choices:ch,ans:no,kind:add?'not':'notm',fr:{P,op:add?'+':'−'},
       errc:{[ok[0]]:why,[ok[1]]:why},steps:[S_(`${FR(...big)}보다 ${add?'짧은':'긴'} 것은?`,'',no,'choice',ch)],
       hk:add?{w:'더하면 길어져요',say:'두 막대를 이어 붙이면 처음 막대보다 길어져요.',eq:''}:{w:'빼면 짧아져요',say:'막대에서 떼어 내면 처음 막대보다 짧아져요.',eq:''}}}}
   return(L,r)=>L===3?sense(r):calc(L===1?pick(r,['same','multi','multi','unlike','unlike']):pick(r,['add','sub']),r)})()},
 /* [T279] 분수 나누기(선생님 2026-12-31, 총정리 2-3 사). 첫날은 '생각하는 법' 자리에서 장보기 그림극(ways[0].scene, js/09y-make-fracdiv.js) 한 번, 다음 날부터는 문제예요.
    kind: 별 1 몇 번 들어가는지 세기(답이 자연수) 'nu' 자연수 ÷ 단위분수 · 'su' 같은 분모 · 'fu' 분수 ÷ 단위분수 · 'nn' 자연수 ÷ 분수
          별 2 뒤집어 곱하기 'rec' 역수 고르기 · 'uf' 자연수 ÷ 분수 · 'ff' 분수 ÷ 분수 / 별 3 섞기 'fn' 분수 ÷ 자연수도
          'not' · 'notn' 계산하지 않고 '답이 될 수 없는 것' 고르기(L = 4. 별에는 없고 별 3 묶음과 복습에만 나와요)
    fr: 틀렸을 때 그 문제의 수로 그림을 그려요({P:[[분자,분모],[분자,분모]], op:'÷'}, 자연수는 분모 1). 같은 조각이 12분의 1까지라 그림에서 셀 수 있어요 */
 {id:'fracdiv',grp:'mid',nm:'분수 나누기',use:'유리수의 나눗셈, 반비례 y = a/x, 일차식 ÷ 분수',lv:['별 1 · 몇 번 들어가는지 세기','별 2 · 뒤집어 곱하기','별 3 · 분수 나누기 섞어서'],
  ways:[{t:'나누기는 몇 번 들어가는지 세기',scene:1,idea:`${FR(1,2)} ÷ ${FR(1,4)}는 ${FR(1,2)} 안에 ${FR(1,4)}이 <b>몇 번 들어가는지</b> 세는 거예요. 2번 들어가요. ÷ 뒤의 분수를 <b>뒤집어서(역수) 곱해도</b> 같아요.`,
     ex(r){const a=ri(r,1,3),b=pick(r,[2,3,4]),c=pick(r,[1,2]),d=b*ri(r,1,2),num=a*d,den=b*c,g=gcd_(num,den),p=num/g,q=den/g;
       return{q:`${FR(a,b)} ÷ ${FR(c,d)}`,ans:p/q,type:'sn',ansText:q===1?String(p):`${p}/${q}`,
         steps:[S_(`뒤 분수 ${FR(c,d)}를 뒤집으면 분자는?`,'',d),S_('분자끼리 곱해요',M_(`${a} × ${d}`),num),S_('분모끼리 곱해요',M_(`${b} × ${c}`),den),S_('약분한 답은?','',p/q,'sn')]}},
     why:{q:`${FR(2,3)} ÷ ${FR(4,5)}를 곱셈으로 바꾸면?`,choices:[`${2}/${3} × ${5}/${4}`,`${3}/${2} × ${4}/${5}`,`${2}/${3} × ${4}/${5}`],ans:0,ok:'나누는 수(뒤의 분수)만 위아래를 뒤집어 곱해요.'}},
   {t:'자연수로 나누면 분모가 커져요',idea:`${FR(2,3)} ÷ 4는 ${FR(2,3)}을 <b>4조각으로 더 나누는</b> 거예요. 분모에 4를 곱해 ${FR(2,12)} = ${FR(1,6)}.`,
     ex(r){const a=ri(r,1,3),b=pick(r,[3,4,5]),c=ri(r,2,4),g=gcd_(a,b*c),p=a/g,q=b*c/g;return{q:`${FR(a,b)} ${M_('÷ '+c)}`,fig:svgBars(a,b,a,b),ans:p/q,type:'sn',ansText:q===1?String(p):`${p}/${q}`,
       steps:[S_(`÷ ${c}는 분모에 ${J(c,'을','를')} 곱해요 · 새 분모`,M_(`${b} × ${c}`),b*c),S_('분수로 답해요 ( / 단추 )','',p/q,'sn')]}},
     why:{q:`${FR(1,2)} ÷ 3은 ${FR(1,2)}보다 클까요, 작을까요?`,choices:['작아요 (더 잘게 나눠서)','커요','같아요'],ans:0,ok:'나누면 한 조각이 더 작아져요. 1/2 ÷ 3 = 1/6이에요.'}}],
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));return L===1?P(1,'nu','su','fu','su','nn'):L===2?P(2,'rec','uf','ff','ff','ff'):[...P(3,...shuffle(r,['ff','fn','uf','ff'])),...P(4,pick(r,['not','notn'])),...P(3,...shuffle(r,['fn','ff','ff']))]},
  rev:(s,n)=>{const two=NUM(s.stars)>1;return(Math.max(1,NUM(s.box))+n)%2?(two?{L:3}:{L:1,kind:'nn'}):{L:4,kind:two?'':'not'}},
  gen:(()=>{
   const fmt=(n,d)=>{const g=gcd_(n,d);return d===g?String(n/g):`${n/g}/${d/g}`},X=p=>p[1]===1?M_(p[0]):FR(p[0],p[1]);
   const PROPER=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[5,6],[1,8],[3,8],[5,8]];
   const HK={w:'몇 번 들어가는지 세기',say:'나누기는 뒤 수가 앞 수 안에 <b>몇 번 들어가는지</b> 세는 거예요. 1보다 작은 조각은 여러 번 들어가요.',eq:'3 ÷ 1/4 = 12'};
   const big='1보다 작은 조각은 여러 번 들어가서 답이 더 커져요.';
   /* 별 1: 몇 번 들어가는지 세면 되는 문제(답이 자연수) */
   function count(kind,r){let a,b=1,c=1,d,steps,errs;
     if(kind==='nu'){do{a=ri(r,1,4);d=ri(r,2,6)}while(a*d>16);
       steps=[S_(`1 안에 ${FR(1,d)}이 몇 번 들어가나요?`,'',d),S_(`${a} 안에는 몇 번 들어가나요?`,M_(`${a} × ${d}`),a*d)];
       errs=[E_(a/d,`곱했어요. ${big}`),...(a>1?[E_(d,`1 안에 들어가는 수예요. ${a} 안에는 더 많이 들어가요.`)]:[])]}
     else if(kind==='su'){do{b=d=ri(r,4,9);c=ri(r,1,3);a=c*ri(r,2,4)}while(a>=b||gcd_(a,b)>1||gcd_(c,b)>1);
       steps=[S_('분모가 같아요. 분자끼리 나눠요',M_(`${a} ÷ ${c}`),a/c)];
       errs=[E_(a/c/b,'분모를 남겼어요. 몇 번 들어가는지 센 수가 답이에요.'),E_(a*c/(b*b),`그대로 곱했어요. ${big}`),E_((a-c)/b,'뺐어요. 몇 번 들어가는지 세요.')]}
     else if(kind==='fu'){[b,d]=pick(r,[[2,4],[2,6],[2,8],[3,6],[3,9],[4,8],[2,10],[5,10]]);do{a=ri(r,1,b-1)}while(gcd_(a,b)>1);
       steps=[S_(`${FR(a,b)}${J(a,'을','를').slice(String(a).length)} 분모 ${d}${J(d,'으로','로').slice(String(d).length)} 통분하면 분자는?`,M_(`${a} × ${d/b}`),a*d/b),S_(`${FR(1,d)}이 몇 번 들어가나요?`,'',a*d/b)];
       errs=[E_(a/(b*d),`그대로 곱했어요. ${big}`),E_(d/b,`${FR(1,b)} 안에 들어가는 수예요. ${FR(a,b)} 안에는 더 많이 들어가요.`)]}
     else{[c,d]=pick(r,[[2,3],[2,5],[3,4],[3,5],[4,5]]);a=c*(c===2?ri(r,1,2):1);
       steps=[S_(`${a} 안에 ${FR(1,d)}은 몇 개인가요?`,M_(`${a} × ${d}`),a*d),S_(`${c}개씩 묶으면 몇 묶음인가요?`,M_(`${a*d} ÷ ${c}`),a*d/c)];
       errs=[E_(a*c/d,`그대로 곱했어요. ${big}`),E_(a*d,`${FR(1,d)} 조각의 수예요. ${c}개씩 묶어야 해요.`)]}
     const P=[[a,b],[c,d]],ans=a*d/(b*c);return{q:`${X(P[0])} ${M_('÷')} ${X(P[1])}`,ans,type:'sn',ansText:String(ans),kind,fr:{P,op:'÷'},hk:HK,steps,errs:[...errs,E_(1/ans,`앞 ${b===1?'수':'분수'}를 뒤집었어요. ÷ 뒤의 분수만 뒤집어요.`)].filter(e=>e.a>0&&Math.abs(e.a-ans)>1e-9)}}
   /* 별 2 · 3: 뒤집어 곱하기 */
   function flip(kind,r){let a,b=1,c,d;
     if(kind==='fn'){do{a=ri(r,1,5);b=ri(r,2,6)}while(a>=b||gcd_(a,b)>1);do{c=ri(r,2,4)}while(b*c>24);const at=fmt(a,b*c);
       return{q:`${FR(a,b)} ${M_('÷ '+c)}`,ans:a/(b*c),type:'sn',ansText:at,kind,fr:{P:[[a,b],[c,1]],op:'÷'},
         steps:[S_(`${M_('÷ '+c)}${J(c,'은','는').slice(String(c).length)} ${M_('×')} ${FR(1,c)} · 분모끼리 곱하면`,M_(`${b} × ${c}`),b*c),S_('분수로 답해요 ( / 단추 )','',a/(b*c),'sn')],
         errs:[E_(a*c/b,'곱했어요. 자연수로 나누면 분모에 곱해요.'),E_(a/(b+c),'분모에 더했어요. 분모에 곱해요.'),E_(b*c/a,'답이 거꾸로 됐어요. 자연수로 나누면 처음보다 작아져요.')]}}
     if(kind==='uf'){a=ri(r,1,3);[c,d]=pick(r,PROPER.filter(p=>p[0]>1&&p[1]<=5))}
     else do{[a,b]=pick(r,PROPER);[c,d]=pick(r,PROPER)}while((a===c&&b===d)||lcm_(b,d)>12);
     const num=a*d,den=b*c,at=fmt(num,den);
     return{q:`${X([a,b])} ${M_('÷')} ${FR(c,d)}`,ans:num/den,type:'sn',ansText:at,kind,fr:{P:[[a,b],[c,d]],op:'÷'},
       steps:[S_('뒤 분수를 뒤집어 분자끼리 곱해요',M_(`${a} × ${d}`),num),S_('분모끼리 곱해요',M_(`${b} × ${c}`),den),S_('분수로 답해요 ( / 단추 )','',num/den,'sn')],
       errs:[E_((a*c)/(b*d),'뒤 분수를 뒤집지 않고 그대로 곱했어요. 나누기는 역수를 곱해요.'),E_((b*c)/(a*d),`앞 ${b===1?'수':'분수'}를 뒤집었어요. ÷ 뒤의 분수만 뒤집어요.`),...(b===d?[E_(a/c/b,'분모를 남겼어요. 분모가 같으면 분자끼리 나눈 수가 답이에요.')]:[])]}}
   function rec(r){if(r()<0.4){const n=ri(r,2,9),ok=`1/${n}`,ch=shuffle(r,[ok,String(n),`${n}/${n}`,`−${n}`]);return{q:`${M_(n)}의 역수는?`,type:'choice',choices:ch,mathChoices:true,ans:ok,kind:'rec',errc:{[String(n)]:'그대로예요. 자연수는 분모가 1인 분수예요. 위아래를 바꿔요.',[`${n}/${n}`]:`${n}/${n}은 1이에요. ${n}/1의 위아래를 바꿔요.`,[`−${n}`]:'역수는 부호를 바꾸는 게 아니라 위아래를 바꾸는 거예요.'},steps:[S_(`${n} = ${n}/1 · 위아래를 바꾸면`,'',ok,'choice',ch)]}}
     let a=ri(r,1,8),b=ri(r,2,9);while(a===b||gcd_(a,b)>1){a=ri(r,1,8);b=ri(r,2,9)}const ok=a===1?String(b):`${b}/${a}`,ch=shuffle(r,[ok,`${a}/${b}`,`−${a}/${b}`,`1/${a*b}`].filter((x,k,A)=>A.indexOf(x)===k));
     return{q:`${FR(a,b)}의 역수는?`,type:'choice',choices:ch,mathChoices:true,ans:ok,kind:'rec',errc:{[`${a}/${b}`]:'그대로예요. 분자와 분모의 자리를 바꿔요.',[`−${a}/${b}`]:'역수는 부호를 바꾸는 게 아니라 위아래를 바꾸는 거예요.',[`1/${a*b}`]:'분자와 분모를 곱하지 않아요. 자리만 바꿔요.'},steps:[S_('분자와 분모의 자리를 바꾸면','',ok,'choice',ch)]}}
   /* 계산하지 않고 고르기: 보기 셋 = 진짜 답 · 될 수 있는 다른 답 · 될 수 없는 답 하나.
      1보다 작은 수로 나누면 처음보다 커져야 하고('not', 될 수 없는 답 = 그대로 곱한 답), 자연수로 나누면 작아져야 해요('notn', 될 수 없는 답 = 자연수를 곱한 답) */
   function sense(kind,r){for(;;){const up=kind?kind==='not':r()<0.5;let a,b=1,c,d=1,ok,no;
     if(up){if(r()<0.5)a=ri(r,2,4);else[a,b]=pick(r,PROPER.filter(p=>p[1]<=5));[c,d]=pick(r,PROPER.filter(p=>p[1]<=5));if(a===c&&b===d)continue;
       const[n,m]=[a*d,b*c];ok=[fmt(n,m),fmt(n+m,m)];no=fmt(a*c,b*d)}
     else{[a,b]=pick(r,PROPER.filter(p=>p[1]<=5));c=ri(r,2,4);ok=[fmt(a,b*c),fmt(a,b*(c+1))];no=fmt(a*c,b)}
     const ch=shuffle(r,[...ok,no]);if(new Set(ch).size<3)continue;
     const why=up?'답이 될 수 있어요. 1보다 작은 수로 나누면 처음보다 커져요.':'답이 될 수 있어요. 자연수로 나누면 처음보다 작아져요.';
     return{q:`계산하지 않고 골라요.<br>${X([a,b])} ${M_('÷')} ${X([c,d])}<br>답이 될 수 <b>없는</b> 것은?`,type:'choice',mathChoices:true,choices:ch,ans:no,kind:up?'not':'notn',fr:{P:[[a,b],[c,d]],op:'÷'},
       errc:{[ok[0]]:why,[ok[1]]:why},steps:[S_(`${X([a,b])}보다 ${up?'작은':'큰'} 것은?`,'',no,'choice',ch)],
       hk:up?{w:'작은 조각은 여러 번 들어가요',say:'1보다 작은 수로 나누면 여러 번 들어가서 처음 수보다 커져요.',eq:''}:{w:'여럿으로 나누면 작아져요',say:'똑같이 여럿으로 나누면 한 묶음은 처음보다 작아요.',eq:''}}}}
   return(L,r)=>{const k=L===4?'':L===1?pick(r,['nu','su','fu','nn']):L===2?pick(r,['rec','uf','ff','ff','ff','ff']):pick(r,['ff','ff','fn','fn','uf']);
     return L===4?sense('',r):k==='rec'?rec(r):L===1?count(k,r):flip(k,r)}})()},
 {id:'fdconv',grp:'mid',nm:'분수와 소수 바꾸기',use:'유리수의 크기 비교, 상대도수, 계수가 소수인 방정식',lv:['별 1 · 분수를 소수로 바꾸기','별 2 · 분수 ↔ 소수 섞어서'],
  ways:[{t:'분모를 10이나 100으로',scene:1,idea:`${FR(3,5)}는 분모·분자에 2를 곱해 ${FR(6,10)}, 그래서 <b>0.6</b>이에요. 분모를 10이나 100으로 만들면 소수가 바로 보여요.`,
     ex(r){const[d,m]=pick(r,[[2,5],[5,2],[4,25],[20,5],[25,4]]);let n=ri(r,1,d-1);while(gcd_(n,d)>1)n=ri(r,1,d-1);const T=d*m,ans=r3_(n/d);return{q:`${FR(n,d)}${J(n,'을','를').slice(String(n).length)} 소수로`,ans,
       steps:[S_(`분모를 ${josaRo(String(T))} · 분자에도 ${J(m,'을','를')} 곱하면`,M_(`${n} × ${m}`),n*m),S_(`${FR(n*m,T)}${J(n*m,'을','를').slice(String(n*m).length)} 소수로 쓰면`,'',ans)]}},
     why:{q:`${FR(7,10)}을 소수로 쓰면?`,choices:['0.7','7.10','0.07'],ans:0,ok:'10분의 7은 0.1이 7개라서 0.7이에요.'}}],
  /* [T274] 한 묶음의 차례(쉬운 것부터). 100분의 몇(hun)이 묶음마다 두 번이라 21/100을 2.1로 쓰는 학생은 별을 못 받아요. 별 2에는 뜻 문제 하나 */
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));return L===1?P(1,'ten','hun','d10','hun','d100'):[...P(2,...shuffle(r,['hun','d100','back','back'])),...P(3,pick(r,['not1','noth'])),...P(2,...shuffle(r,['d10','hun','back']))]},
  rev:(s,n)=>{const two=NUM(s.stars)>1;return(Math.max(1,NUM(s.box))+n)%2?(two?{L:2}:{L:1,kind:'d100'}):{L:3,kind:''}},
  gen:(()=>{
   const eul=n=>J(n,'을','를').slice(String(n).length),D10=[[2,5],[5,2]],D100=[[4,25],[20,5],[25,4],[50,2]];
   /* 실수 답 → 이름. 정답과 같은 값 · 겹치는 값은 빼요 */
   const errs=(ans,list)=>list.filter(([a],i,A)=>isFinite(a)&&Math.abs(a-ans)>1e-9&&A.findIndex(x=>Math.abs(x[0]-a)<1e-9)===i).map(([a,m])=>E_(a,m));
   const JOIN='분자와 분모 사이에 점만 찍었어요. 1보다 작은 분수는 0.으로 시작해요.',NODOT='소수점을 빠뜨렸어요.';
   /* 분수 → 소수. kind: ten 10분의 몇 · hun 100분의 몇 · d10 분모 2 · 5 · d100 분모 4 · 20 · 25 · 50 */
   function f2d(kind,r){
     if(kind==='ten'||kind==='hun'){const T=kind==='ten'?10:100;let n=ri(r,1,T-1);while(T===100&&n%10===0)n=ri(r,1,99);const ans=r3_(n/T);
       return{q:`${FR(n,T)}${eul(n)} 소수로 나타내면?`,ans,kind,mk:{n,d:T,to:'dec'},steps:[S_(`${T===10?'0.1':'0.01'}이 몇 개?`,'',n),S_('소수로 쓰면','',ans)],
         errs:errs(ans,T===10?[[n/100,'10분의 몇은 소수 첫째 자리까지예요.'],[n,NODOT],[+`${n}.1`,JOIN]]:[[n/10,'100분의 몇은 소수 둘째 자리까지 써요. 0.01이 몇 개예요.'],[n,NODOT],[n/1000,'100분의 몇은 소수 둘째 자리까지예요.'],[+`${n}.1`,JOIN]])}}
     const[d,m]=pick(r,kind==='d10'?D10:D100);let n=ri(r,1,d-1);while(gcd_(n,d)>1)n=ri(r,1,d-1);const T=d*m,ans=r3_(n/d);
     return{q:`${FR(n,d)}${eul(n)} 소수로 나타내면?`,ans,kind,mk:{n,d,to:'dec'},steps:[S_(`분모 ${d}에 무엇을 곱하면 ${T}?`,'',m),S_('분자에도 똑같이 곱해요',M_(`${n} × ${m}`),n*m),S_('소수로 쓰면','',ans)],
       errs:errs(ans,[[n/10**String(n).length,'분자를 그대로 소수점 뒤에 썼어요. 분모를 10이나 100으로 먼저 바꿔요.'],[+`${n}.${d}`,JOIN],[n*m,NODOT],[T===100?n*m/10:n*m/100,T===100?'100분의 몇은 소수 둘째 자리까지 써요.':'10분의 몇은 소수 첫째 자리까지예요.'],[n/10,'분자를 그대로 소수로 썼어요. 분모를 10이나 100으로 먼저 바꿔요.']])}}
   /* 소수 → 기약분수 고르기 */
   function back(r){const T=r()<0.5?10:100,N=T===10?pick(r,[2,4,5,6,8]):pick(r,[4,5,8,12,15,25,35,45,48,75]),g=gcd_(N,T),ok=`${N/g}/${T/g}`,x=r3_(N/T);
     const ch=shuffle(r,[ok,`${N}/${T}`,`${N}/${T*10}`,`${T/g}/${N/g}`].filter((v,k,A)=>A.indexOf(v)===k));
     return{q:`${M_(x)}${eul(x)} 기약분수로 나타내면?`,type:'choice',choices:ch,mathChoices:true,ans:ok,kind:'back',mk:{n:N,d:T,to:'frac'},
       errc:{[`${N}/${T}`]:'크기는 맞아요! 그런데 더 약분할 수 있어요. 최대공약수로 나눠 봐요.',[`${N}/${T*10}`]:`자리를 하나 더 옮겼어요. ${J(x,'은','는')} ${T===10?'0.1':'0.01'}이 ${N}개예요.`,[`${T/g}/${N/g}`]:'분자와 분모가 바뀌었어요.'},
       steps:[S_(`${M_(x)}${J(x,'은','는').slice(String(x).length)} ${T===10?'0.1':'0.01'}이 몇 개?`,'',N),S_(`${FR(N,T)}의 분자와 분모의 최대공약수`,'',g),S_('약분하면','',ok,'choice',ch)]}}
   /* 계산하지 않고 고르기: 보기 셋 = 진짜 답 · 될 수 있는 다른 답 · 될 수 없는 답 하나.
      not1 = 판 하나도 안 되는데 1보다 큰 것(분자.분모로 이어 쓴 답), noth = 절반보다 많은데 0.5보다 작은 것(분자를 소수점 뒤에 쓴 답) */
   function sense(r){for(;;){const half=r()<0.5,[d,m]=pick(r,[...D10,...D100]);let n=ri(r,1,d-1);if(gcd_(n,d)>1)continue;const v=n/d,T=d*m;
     if(half&&(v<0.56||n/10**String(n).length>0.44))continue;
     const no=half?String(r3_(n/10**String(n).length)):`${n}.${d}`,may=[v+0.1,v-0.1,v+0.05,v-0.05].map(r3_).find(x=>x<0.96&&x>(half?0.56:0.04)&&String(x)!==no);if(!may)continue;
     const ok=[String(r3_(v)),String(may)],ch=shuffle(r,[...ok,no]),why=half?'답이 될 수 있어요. 절반(0.5)보다 커요.':'답이 될 수 있어요. 1보다 작아요.';
     return{q:`계산하지 않고 골라요.<br>${FR(n,d)}${eul(n)} 소수로<br>답이 될 수 <b>없는</b> 것은?`,type:'choice',choices:ch,ans:no,kind:half?'noth':'not1',mk:{n,d,to:'dec',sense:1},
       errc:{[ok[0]]:why,[ok[1]]:why},steps:[S_(half?'0.5보다 작은 것은?':'1보다 큰 것은?','',no,'choice',ch)],
       hk:half?{w:'절반보다 많아요',say:`분자가 분모의 절반보다 크면 판을 절반 넘게 칠해요. 0.5보다 커요.`,eq:''}:{w:'1보다 작아요',say:'분자가 분모보다 작으면 판 하나를 다 못 채워요. 1보다 작아요.',eq:''}}}}
   return(L,r)=>L===3?sense(r):L===1?f2d(pick(r,['ten','hun','d10','d100','d100']),r):r()<0.5?back(r):f2d(pick(r,['hun','d10','d100']),r)})()},
 {id:'dec',grp:'mid',nm:'소수 계산',use:'유리수 덧셈·뺄셈과 방정식의 소수 계수',lv:['별 1 · × 10, × 100, ÷ 10','별 2 · 소수 더하고 빼기','별 3 · 소수 곱셈과 계산 섞어서'],
  ways:[{t:'× 10은 소수점을 오른쪽으로',idea:`${M_('2.4 × 10')}은 소수점이 <b>오른쪽으로 한 칸</b> 움직여 ${M_('24')}. ÷ 10은 <b>왼쪽으로 한 칸</b>이에요.`,
     ex(r){const a=ri(r,12,89)/10;return{q:M_(`${a} × 10`),ans:r3_(a*10),steps:[S_('소수점을 오른쪽으로 한 칸 옮겨요',M_(`${a} × 10`),r3_(a*10))]}},
     why:{q:`${M_('3.5 × 10')}에서 소수점은 어느 쪽으로 갈까요?`,choices:['오른쪽으로 한 칸 (35)','왼쪽으로 한 칸 (0.35)','움직이지 않아요'],ans:0,ok:'10을 곱하면 수가 10배 커지므로 소수점이 오른쪽으로 한 칸 가요.'}},
   {t:'소수점 자리 맞추어 더하기·빼기',idea:`${M_('2.4 + 0.35')}는 ${M_('2.40 + 0.35')}처럼 <b>소수점 자리를 맞춘 뒤</b> 계산해요.`,
     ex(r){const a=ri(r,12,48)/10,b=ri(r,11,45)/100,s=r3_(a+b);return{q:M_(`${a} + ${b}`),ans:s,steps:[S_(`${a}을 소수 둘째 자리까지 쓰면 ${a.toFixed(2)} · 100배한 합`,M_(`${Math.round(a*100)} + ${Math.round(b*100)}`),Math.round(s*100)),S_('소수점을 제자리에 찍어요','',s)]}},
     why:{q:`${M_('1.5 + 0.23')}을 ${M_('0.38')}로 쓰면 틀리는 까닭은?`,choices:['소수점 자리를 맞추지 않고 끝자리를 맞췄어요','1.5가 더 커서','소수는 더할 수 없어서'],ans:0,ok:'1.5는 1.50이에요. 소수점끼리 세로로 나란히 맞춰야 해요.'}},
   {t:'자연수처럼 곱하고 소수점 찍기',idea:`${M_('0.4 × 6')}은 먼저 ${M_('4 × 6 = 24')}를 하고, 소수 첫째 자리니까 <b>한 칸</b> 찍어 ${M_('2.4')}예요.`,
     ex(r){const a=ri(r,2,9),b=ri(r,2,8),s=r3_(a*b/10);return{q:M_(`${(a/10).toFixed(1)} × ${b}`),ans:s,steps:[S_('자연수처럼 곱해요',M_(`${a} × ${b}`),a*b),S_('소수점 한 칸 찍어요','',s)]}},
     why:{q:`${M_('0.3 × 4')}의 답은?`,choices:['1.2','12','0.12'],ans:0,ok:'3 × 4 = 12에서 소수점 한 칸을 옮기면 1.2예요.'}}],
  /* [T281] 한 묶음의 차례: 한 가지 실수(0 붙이기 · 끝자리 맞춰 더하기 · 소수점 빠뜨리기)가 묶음마다 두 문제 넘게 걸리게(가상 학생 검사, 선생님 2026-12-31) */
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));return L===1?P(1,'x10','d10','x10','x100',pick(r,['d10','x100'])):L===2?P(2,'sub','add','add','subd',pick(r,['add','subd'])):[...P(3,'mul','mul'),...shuffle(r,[...P(1,'x10','x100','d10'),...P(2,'add','subd'),...P(3,'mul')])]},
  gen(L,r){const k=L===1?pick(r,['x10','x100','d10']):L===2?pick(r,['add','add','sub','subd']):r()<0.4?pick(r,['x10','x100','d10','add','sub','subd']):'mul';
   /* 0을 붙여 쓴 답(8.1 × 10 = 8.10)은 수로는 처음 수와 같아요 */
   if(k==='x10'){const n=ri(r,11,95),a=r3_((n%10?n:n+1)/10);return{kind:k,q:M_(`${a} × 10`),ans:r3_(a*10),steps:[S_('소수점을 오른쪽으로 한 칸',M_(`${a} × 10`),r3_(a*10))],errs:[E_(a,'뒤에 0을 붙여도 소수는 같은 수예요. ×&nbsp;10은 소수점을 오른쪽으로 한 칸 옮겨요.'),E_(r3_(a/10),'왼쪽으로 옮겼어요. × 10은 수가 커지니 오른쪽으로 한 칸이에요.'),E_(r3_(a*100),'두 칸 옮겼어요. × 10은 한 칸이에요.')]}}
   if(k==='x100'){const a=r3_(ri(r,12,95)/100);return{kind:k,q:M_(`${a} × 100`),ans:r3_(a*100),steps:[S_('소수점을 오른쪽으로 두 칸',M_(`${a} × 100`),r3_(a*100))],errs:[E_(a,'뒤에 0을 붙여도 소수는 같은 수예요. ×&nbsp;100은 소수점을 오른쪽으로 두 칸 옮겨요.'),E_(r3_(a*10),'한 칸만 옮겼어요. × 100은 두 칸이에요.')]}}
   if(k==='d10'){const a=ri(r,12,95);return{kind:k,q:M_(`${a} ÷ 10`),ans:r3_(a/10),steps:[S_('소수점을 왼쪽으로 한 칸',M_(`${a} ÷ 10`),r3_(a/10))],errs:[E_(a*10,'곱했어요. ÷ 10은 수가 작아지니 왼쪽으로 한 칸이에요.')]}}
   if(k==='add'){const n=ri(r,11,89),m=ri(r,11,59),a=r3_((m%10?m:m+1)/10),b=r3_((n%10?n:n+1)/100),ans=r3_(a+b);
       return{kind:k,q:M_(`${a} + ${b}`),ans,steps:[S_('소수점 자리를 맞춰 100배로 생각해요',M_(`${Math.round(a*100)} + ${Math.round(b*100)}`),Math.round(ans*100)),S_('소수점을 제자리에 찍어요','',ans)],
         errs:[E_(r3_((Math.round(a*10)+Math.round(b*100))/100),'소수점 자리를 맞추지 않았어요. 소수 첫째 자리 뒤에 0을 붙여 맞춰요.')]}}
   if(k==='subd'){/* 자릿수가 다른 빼기: 3.5 − 0.25 → 3.50 − 0.25 */
     const m=ri(r,21,89),A=m%10?m:m+1,n=ri(r,11,89),B=n%10?n:n+1,a=r3_(A/10),b=r3_(B/100),ans=r3_(a-b),e=[E_(r3_(Math.abs(A-B)/100),'소수점 자리를 맞추지 않고 끝자리를 맞췄어요. 소수 첫째 자리 뒤에 0을 붙여 맞춰요.')];
     e.push(E_(r3_((A*10-(B-B%10)+B%10)/100),`${a.toFixed(2)}의 끝자리는 0이에요. 0에서 ${B%10}을 뺄 수 없으니 윗자리에서 빌려 와요.`));e.push(E_(r3_(a+b),'더했어요. 빼기예요.'));
     return{kind:k,q:M_(`${a} − ${b}`),ans,steps:[S_('소수점 자리를 맞춰 100배로 생각해요',M_(`${A*10} − ${B}`),Math.round(ans*100)),S_('소수점을 제자리에 찍어요','',ans)],errs:uniqErr(e,ans)}}
   if(k==='sub'){const m=ri(r,21,85),n=ri(r,5,19),a=r3_((m%10?m:m+1)/10),b=r3_((n===10?11:n)/10),ans=r3_(a-b);
     return{kind:k,q:M_(`${a} − ${b}`),ans,steps:[S_('10배한 자연수로 빼요',M_(`${Math.round(a*10)} − ${Math.round(b*10)}`),Math.round(ans*10)),S_('소수점 한 칸 찍어요','',ans)],
       errs:[E_(r3_(a+b),'더했어요. 빼기예요.'),E_(Math.round(ans*10),'소수점을 빠뜨렸어요.')]}}
   const a=ri(r,2,9),b=ri(r,2,9),ans=r3_(a*b/10);
   return{kind:'mul',q:M_(`${(a/10).toFixed(1)} × ${b}`),ans,steps:[S_('자연수처럼 곱해요',M_(`${a} × ${b}`),a*b),S_('소수점 한 칸 찍어요','',ans)],
     errs:[E_(a*b,'소수점을 찍는 걸 빠뜨렸어요.'),E_(r3_(a*b/100),'소수점을 두 칸 찍었어요. 한 칸만 옮겨요.')]}}},
 {id:'gcd',grp:'mid',nm:'약수·배수 기초',use:'약분·통분과 소인수분해',lv:['별 1 · 약수 찾기','별 2 · 최대공약수','별 3 · 최대공약수·최소공배수 섞어서'],
  ways:[{t:'약수는 나누어떨어지는 수',idea:`12의 약수는 12를 <b>나머지 없이 나누는 수</b>예요. ${M_('1, 2, 3, 4, 6, 12')}.`,
     ex(r){const n=pick(r,[12,16,18,20,24]),ok=pick(r,[2,3,4,6].filter(x=>n%x===0));const bad=[5,7,9,11].filter(x=>n%x!==0).slice(0,2);const ch=shuffle(r,[String(ok),...bad.map(String)]);
       return{q:`다음 중 ${M_(n)}의 약수는?`,type:'choice',choices:ch,mathChoices:true,ans:String(ok),steps:[S_(`${n}을 나누어떨어지게 하는 수는?`,'',String(ok),'choice',ch)]}},
     why:{q:'4가 12의 약수인 까닭은?',choices:['12 ÷ 4가 나누어떨어져서','4가 12보다 작아서','4가 짝수라서'],ans:0,ok:'12 ÷ 4 = 3으로 나머지가 0이라서 약수예요.'}},
   {t:'최대공약수와 최소공배수',idea:`12와 18을 <b>둘 다 나누는 가장 큰 수</b>는 6(최대공약수), <b>둘의 공통 배수 중 가장 작은 수</b>는 36(최소공배수)이에요.`,
     ex(r){const g=pick(r,[3,4,6]),a=g*2,b=g*3;return{q:`${M_(a)}${J(a,'과','와').slice(String(a).length)} ${M_(b)}의 최대공약수`,ans:g,steps:[S_(`${J(a,'과','와')} ${J(b,'을','를')} 둘 다 나누는 가장 큰 수는?`,'',g)]}},
     why:{q:'분수를 한 번에 약분할 때 쓰면 좋은 것은?',choices:['최대공약수','최소공배수','두 수의 합'],ans:0,ok:'분자와 분모의 최대공약수로 나누면 한 번에 기약분수가 돼요.'}}],
  gen(L,r){if(L===3&&r()<0.45)L=2;
   if(L===1){const n=pick(r,[12,15,16,18,20,24,28,30]),divs=[];for(let i=2;i<n;i++)if(n%i===0)divs.push(i);
     const ok=pick(r,divs),bads=[3,4,5,6,7,8,9,11].filter(x=>n%x!==0);const ch=shuffle(r,[String(ok),...shuffle(r,bads).slice(0,3).map(String)]);
     return{q:`다음 중 ${M_(n)}의 약수는?`,type:'choice',choices:ch,mathChoices:true,ans:String(ok),
       steps:[S_(`${n}을 나머지 없이 나누는 수를 골라요`,'',String(ok),'choice',ch)]}}
   if(L===2){const g=pick(r,[2,3,4,5,6,8]),[p,q]=pick(r,[[2,3],[3,4],[3,5],[2,5],[4,5]]),a=g*p,b=g*q;
     return{q:`${M_(a)}${J(a,'과','와').slice(String(a).length)} ${M_(b)}의 최대공약수`,ans:g,steps:[S_(`${J(a,'과','와')} ${J(b,'을','를')} 둘 다 나누는 가장 큰 수`,'',g)],
       errs:[E_(lcm_(a,b),'최소공배수를 구했어요. 최대공약수는 둘 다 나누는 가장 큰 수예요.'),E_(1,'1보다 큰 공통 약수가 있어요.')]}}
   const g=pick(r,[2,3,4,5,6]),[p,q]=pick(r,[[2,3],[3,4],[2,5],[3,5]]),a=g*p,b=g*q,lm=lcm_(a,b);
   return{q:`${M_(a)}${J(a,'과','와').slice(String(a).length)} ${M_(b)}의 최소공배수`,ans:lm,steps:[S_('먼저 최대공약수를 찾아요','',g),S_('최소공배수',M_(`${g} × ${p} × ${q}`),lm)],
     errs:[E_(g,'최대공약수를 구했어요. 최소공배수는 공통 배수 중 가장 작은 수예요.'),E_(a*b,'두 수를 그냥 곱했어요. 최대공약수로 한 번 나눠야 최소공배수가 돼요.')]}}},
 {id:'ratio',grp:'mid',nm:'비 간단히 하기',use:'비례식, 중심각·호·넓이의 비, 정비례',lv:['별 1 · 자연수의 비','별 2 · 소수의 비','별 3 · 분수·소수·자연수의 비 섞어서'],
  ways:[{t:'앞과 뒤를 같은 수로 나누기',idea:`비의 앞과 뒤를 <b>같은 수로 나누어도</b> 비는 같아요. ${M_('12 : 18')}은 둘 다 6으로 나누면 ${M_('2 : 3')}이에요.`,
     ex(r){const[a,b]=ratioPair(r),g=ratioG(a,b);return{q:M_(`${a} : ${b}`)+'을 가장 간단한 자연수의 비로',ans:`${a/g} : ${b/g}`,type:'choice',choices:[`${a/g} : ${b/g}`],steps:[S_('두 수의 최대공약수',M_(`${J(a,'과','와')} ${b}`),g),S_('앞',M_(`${a} ÷ ${g}`),a/g),S_('뒤',M_(`${b} ÷ ${g}`),b/g)]}},
     why:{q:`${M_('12 : 18')}과 ${M_('2 : 3')}은 같은 비일까요?`,choices:['네, 둘 다 6으로 나눴을 뿐이에요','아니요, 수가 작아졌어요','앞만 같아요'],ans:0,ok:'앞과 뒤를 같은 수로 나누면 비는 그대로예요.'}},
   {t:'소수·분수는 먼저 자연수로',idea:`소수는 <b>× 10</b>, 분수는 <b>분모의 최소공배수</b>를 앞과 뒤에 똑같이 곱해 자연수로 만든 다음 나눠요. 예) ${FR(1,2)} : ${FR(1,3)} → × 6 → ${M_('3 : 2')}`,
     ex(r){const d1=2,d2=3;return{q:`${FR(1,d1)} : ${FR(1,d2)}을 가장 간단한 자연수의 비로`,ans:'3 : 2',type:'choice',choices:['3 : 2'],steps:[S_('분모 2와 3의 최소공배수',M_('2와 3'),6),S_('앞',`${FR(1,2)} ${M_('× 6')}`,3),S_('뒤',`${FR(1,3)} ${M_('× 6')}`,2)]}},
     why:{q:`${M_('0.6 : 0.9')}를 자연수의 비로 바꾸려면?`,choices:['앞과 뒤에 똑같이 10을 곱해요','앞에만 10을 곱해요','0.6에서 0.9를 빼요'],ans:0,ok:'앞과 뒤에 같은 수를 곱해야 비가 그대로예요. 6 : 9 → 2 : 3'}}],
  gen(L,r){if(L===3){const x=r();if(x<0.2)L=1;else if(x<0.45)L=2}
   if(L===1){const[a,b]=ratioPair(r),g=ratioG(a,b);return ratioQ(r,M_(`${a} : ${b}`),a,b,[S_('두 수의 최대공약수',M_(`${J(a,'과','와')} ${b}`),g),S_('앞을 나누면',M_(`${a} ÷ ${g}`),a/g),S_('뒤를 나누면',M_(`${b} ÷ ${g}`),b/g)])}
   if(L===2){let a,b;do{[a,b]=ratioPair(r)}while(a%10===0&&b%10===0);const g=ratioG(a,b),A=a/10,B=b/10;
     return ratioQ(r,M_(`${A} : ${B}`),a,b,[S_('앞과 뒤에 10을 곱하면 · 앞',M_(`${A} × 10`),a),S_('뒤',M_(`${B} × 10`),b),S_('최대공약수로 나누면 · 앞',M_(`${a} ÷ ${g}`),a/g),S_('뒤',M_(`${b} ÷ ${g}`),b/g)],{[`${a} : ${b}`]:'자연수로 바꾼 다음, 최대공약수로 한 번 더 나눠요.'})}
   let d1,d2,n1,n2;do{d1=ri(r,2,6);d2=ri(r,2,6);n1=ri(r,1,d1-1);n2=ri(r,1,d2-1)}while(d1===d2||ratioG(n1,d1)>1||ratioG(n2,d2)>1);
   const Lc=d1*d2/ratioG(d1,d2),a=n1*Lc/d1,b=n2*Lc/d2,g=ratioG(a,b),st=[S_(`분모 ${J(d1,'과','와')} ${d2}의 최소공배수`,M_(`${J(d1,'과','와')} ${d2}`),Lc),S_('앞에 곱하면',`${FR(n1,d1)} ${M_('× '+Lc)}`,a),S_('뒤에 곱하면',`${FR(n2,d2)} ${M_('× '+Lc)}`,b)];
   if(g>1)st.push(S_('최대공약수로 나누면 · 앞',M_(`${a} ÷ ${g}`),a/g),S_('뒤',M_(`${b} ÷ ${g}`),b/g));
   return ratioQ(r,`${FR(n1,d1)} : ${FR(n2,d2)}`,a,b,st,{[`${n1} : ${n2}`]:'분자끼리만 쓰면 안 돼요. 분모의 최소공배수를 앞과 뒤에 똑같이 곱해요.',[`${d2*n1} : ${d1*n2}`]:'곱한 수가 앞과 뒤에서 달라요. 같은 수(분모의 최소공배수)를 곱해요.'})}},
 {id:'signed',grp:'mid',nm:'부호가 있는 덧셈',use:'정수와 유리수의 덧셈, 수직선',lv:['별 1 · 같은 부호 더하기','별 2 · 다른 부호 더하기','별 3 · 섞어서 더하기'],
  ways:[{t:'같은 부호는 합치고, 다른 부호는 차이',scene:1,idea:`${M_('(−3) + (−5)')}는 같은 음수끼리라 합쳐서 ${M_('−8')}. ${M_('(+7) + (−4)')}는 부호가 다르니 큰 쪽(+) 부호에 차이 ${M_('7 − 4 = 3')}을 붙여 ${M_('+3')}이에요.`,
     ex(r){const a=ri(r,3,9),b=ri(r,2,8);return{q:M_(`(−${a}) + (−${b})`),ans:-(a+b),type:'sn',steps:[S_('같은 − 부호끼리 · 숫자를 더해요',M_(`${a} + ${b}`),a+b),S_('공통 부호 −를 붙여요','',-(a+b),'sn')]}},
     why:{q:`${M_('(+4) + (−9)')}의 부호는 무엇일까요?`,choices:['− (9가 4보다 커서)','+ (앞의 수가 +라서)','부호가 없어요'],ans:0,ok:'부호가 다를 때는 절댓값이 큰 수의 부호를 따라가요.'}}],
  /* [T270] 첫날은 '생각하는 법' 자리에서 점수 카드 그림극(ways[0].scene, js/09y-make-signed.js) 한 번, 틀리면 그 문제의 수(mk)로 카드 그림.
     plan = 한 묶음의 차례(쉬운 것부터, 별 2 · 3에는 계산하지 않고 고르는 뜻 문제 하나) · rev = 복습 때 계산 ↔ 뜻 번갈아 · gen(4) = 뜻 문제('답이 될 수 없는 것은?', 단계에 안 보여요) */
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));return L===1?[...P(1,'pos'),...P(1,...shuffle(r,['neg','neg','neg','pos']))]:L===2?[...P(2,'small','small'),...P(4,'not'),...P(2,'big','big')]:[...P(1,'neg'),...P(2,'small'),...shuffle(r,[...P(1,'neg'),...P(2,'big','big','small')]),...P(4,'not'),...P(2,'big')]},
  rev:(s,n)=>NUM(s.stars)>1&&(Math.max(1,NUM(s.box))+n)%2===0?{L:4,kind:'not'}:{L:Math.max(1,Math.min(3,NUM(s.stars)))},
  gen(L,r){if(L===3)L=r()<0.4?1:2;
   if(L===4){   /* 계산하지 않고 고르기: 보기 셋 = 진짜 답 · 될 수 있는 다른 답 · 될 수 없는 답 하나(감점을 받았는데 올라가거나, 득점을 받았는데 내려간 답) */
     let a0=ri(r,2,9),b0=ri(r,2,9);const t=ri(r,0,2);if(t===2&&b0>=2*a0)[a0,b0]=[b0,a0];   /* 감점 + 감점: 뺀 답(−|a−b|)이 처음보다 높아야 '될 수 없는 답'이에요 */
     const a=t?-a0:a0,b=t===1?b0:-b0,ans=a+b,up=b>0,no=t===2?-Math.abs(a0-b0):up?-(a0+b0):a0+b0;
     const ok=[sgnTxt(ans),sgnTxt(ans+(up?1:-1))],ch=shuffle(r,[...ok,sgnTxt(no)]),why=up?'답이 될 수 있어요. 득점을 받으면 처음보다 올라가요.':'답이 될 수 있어요. 감점을 받으면 처음보다 내려가요.';
     return{q:`계산하지 않고 골라요.<br>${M_(`(${sgnTxt(a)}) + (${sgnTxt(b)})`)}<br>답이 될 수 <b>없는</b> 것은?`,type:'choice',mathChoices:true,choices:ch,ans:sgnTxt(no),kind:'not',mk:{a,b},errc:{[ok[0]]:why,[ok[1]]:why},
       steps:[S_(`처음 ${M_(sgnTxt(a))}점에서 ${up?'득점':'감점'}을 받았어요. ${up?'내려간':'올라간'} 것은?`,'',sgnTxt(no),'choice',ch)]}}
   if(L===1){const a=ri(r,2,9),b=ri(r,2,9),neg=r()<0.65;
     if(neg)return{q:M_(`(−${a}) + (−${b})`),ans:-(a+b),type:'sn',kind:'neg',mk:{a:-a,b:-b},steps:[S_('같은 − 부호 · 숫자를 더해요',M_(`${a} + ${b}`),a+b),S_('− 부호를 붙여요','',-(a+b),'sn')],
       errs:[E_(a+b,'부호가 빠졌어요. 음수끼리 더하면 음수(−)예요.'),E_(-Math.abs(a-b),'빼기를 했어요. 같은 부호끼리는 숫자를 더해요.')]}
     return{q:M_(`(+${a}) + (+${b})`),ans:a+b,type:'sn',kind:'pos',mk:{a,b},steps:[S_('같은 + 부호 · 숫자를 더해요',M_(`${a} + ${b}`),a+b),S_('부호까지 쓰면','',a+b,'sn')],errs:[E_(-(a+b),'양수끼리 더하면 양수예요.')]}}
   if(L===2){let a=ri(r,2,10),b=ri(r,2,10);if(a===b)b++;const flip=r()<0.5,A=flip?-a:a,B=flip?b:-b,ans=A+B,big=Math.max(a,b),sm=Math.min(a,b);
     return{q:M_(`(${sgnTxt(A)}) + (${sgnTxt(B)})`),ans,type:'sn',kind:big<=6?'small':'big',mk:{a:A,b:B},steps:[S_('부호가 다르니 두 수의 차이',M_(`${big} − ${sm}`),big-sm),S_('절댓값이 큰 수의 부호를 붙이면?','',ans,'sn')],
       errs:[E_(-ans,'부호가 반대예요. 절댓값이 더 큰 수의 부호를 따라가요.'),E_(ans>0?(a+b):-(a+b),'부호가 다를 때는 더하지 않고 차이를 구해요.'),E_(ans>0?-(a+b):(a+b),'숫자를 더했어요. 부호가 다르면 서로 지워져서 차이만 남아요.')]}}}},
 {id:'signsub',grp:'mid',nm:'부호가 있는 뺄셈',use:'정수와 유리수의 뺄셈, 두 점 사이의 거리',lv:['별 1 · 빼기를 덧셈으로 바꾸기','별 2 · 부호가 있는 뺄셈 섞어서'],
  ways:[{t:'빼기는 부호 바꿔 더하기',scene:1,idea:`${M_('(+3) − (−5)')}는 빼기를 더하기로, 뒤의 부호를 반대로 바꿔 ${M_('(+3) + (+5) = +8')}로 계산해요.`,
     ex(r){const a=ri(r,2,8),b=ri(r,2,7);return{q:M_(`(+${a}) − (−${b})`),ans:a+b,type:'sn',steps:[S_('− (−)는 + (+)로 바뀌어요 · 계산하면',M_(`${a} + ${b}`),a+b),S_('부호까지 쓰면','',a+b,'sn')]}},
     why:{q:`${M_('(+2) − (−6)')}을 덧셈으로 바르게 바꾼 것은?`,choices:['(+2) + (+6)','(+2) + (−6)','(−2) + (+6)'],ans:0,ok:'빼는 수(−6)의 부호만 반대로(+6) 바꿔서 더해요.'}}],
  /* [T272] 첫날은 '생각하는 법' 자리에서 점수 카드 그림극(ways[0].scene, js/09y-make-signsub.js) 한 번, 틀리면 그 문제의 수(mk, 답 = a − b)로 카드 그림.
     문제 종류(kind): pn 양수 − 음수 · np 음수 − 양수 · nx 음수 − 음수(0을 넘어 +) · nk 음수 − 음수(−로 남음) · px 양수 − 양수(0을 넘어 −) · pk 양수 − 양수(그냥 뺄셈).
     '부호를 떼고 큰 수 − 작은 수'는 nx · pk에서만, '부호는 앞 수를 따라감'은 nk · pk에서만 우연히 맞아서 묶음(plan)에 하나씩만 넣어요.
     plan = 한 묶음의 차례(그림극에서 본 '음수 빼기'부터, 별 2에는 계산하지 않고 고르는 뜻 문제 하나) · rev = 복습 때 계산 ↔ 뜻 번갈아 · gen(3) = 뜻 문제('답이 될 수 없는 것은?', 단계에 안 보여요) */
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));return L===1?P(1,'pn','pn',...shuffle(r,['nx','nk','np'])):[...P(2,...shuffle(r,['pn','np','px','nx'])),...P(3,'not'),...P(2,...shuffle(r,['nk','pk','px']))]},
  rev:(s,n)=>(Math.max(1,NUM(s.box))+n)%2?{L:Math.max(1,Math.min(2,NUM(s.stars)))}:{L:3,kind:'not'},
  gen:(()=>{
   /* 두 수: 숫자는 서로 다르고(답이 0이 아니에요) 합이 12까지(틀렸을 때 카드로 셀 수 있게) */
   const two=(kind,r)=>{for(;;){const a=ri(r,1,9),b=ri(r,1,9);if(a===b||a+b>12)continue;
     if(kind==='pn')return[a,-b];if(kind==='np')return[-a,b];if(kind==='nx'&&a<b||kind==='nk'&&a>b)return[-a,-b];if(kind==='px'&&a<b||kind==='pk'&&a>b)return[a,b]}};
   function calc(kind,r){const[A,B]=two(kind,r),a=Math.abs(A),b=Math.abs(B),ans=A-B,d=Math.abs(a-b),far=A*B<0,to=`(${sgnTxt(A)}) + (${sgnTxt(-B)})`;
     const naked=far?`부호를 떼고 숫자만 뺐어요. ${B<0?`−${J(b,"을","를")} 빼면 ${b}만큼 커져요`:`+${J(b,"을","를")} 빼면 ${b}만큼 작아져요`}.`:`숫자를 그냥 더했어요. 덧셈으로 바꾸면 ${to}. 부호가 다르니 차이를 구해요.`;
     return{q:M_(`(${sgnTxt(A)}) − (${sgnTxt(B)})`),ans,type:'sn',kind,mk:{a:A,b:B},steps:[S_(`덧셈으로 바꿔요 · (${sgnTxt(A)}) + ( ? )에서 ?는`,'',-B,'sn'),S_(`${to}를 계산하면`,'',ans,'sn')],
       errs:[E_(A+B,B<0?`−${J(b,"을","를")} 그대로 더했어요. 음수를 빼면 반대로 ${b}만큼 커져요.`:`빼기인데 +${J(b,"을","를")} 더했어요. 양수를 빼면 ${b}만큼 작아져요.`),E_(-ans,`부호가 반대예요. 덧셈으로 바꾸면 ${to}예요.`),
         ...(far?[E_(d,naked),E_(-d,naked)]:[E_(a+b,naked),E_(-(a+b),naked)])]}}
   /* 계산하지 않고 고르기: 보기 셋 = 진짜 답 · 될 수 있는 다른 답 · 될 수 없는 답 하나(음수를 뺐는데 처음 수보다 작거나, 양수를 뺐는데 처음 수보다 큰 답 = 잘 알려진 실수의 답) */
   function sense(r){for(;;){const[A,B]=two(pick(r,['pn','np','nx','nk','px','pk']),r),a=Math.abs(A),b=Math.abs(B),ans=A-B,up=B<0,d=Math.abs(a-b),bad=v=>v!==0&&(up?v<A:v>A);
     const no=pick(r,[A+B,A+B,d,-d].filter(bad)),may=pick(r,[ans+1,ans-1].filter(v=>v!==0&&!bad(v)&&v!==A));if(no===undefined||may===undefined)continue;
     const ok=[sgnTxt(ans),sgnTxt(may)],ch=shuffle(r,[...ok,sgnTxt(no)]),why=up?'답이 될 수 있어요. 음수를 빼면 처음 수보다 커져요.':'답이 될 수 있어요. 양수를 빼면 처음 수보다 작아져요.';
     return{q:`계산하지 않고 골라요.<br>${M_(`(${sgnTxt(A)}) − (${sgnTxt(B)})`)}<br>답이 될 수 <b>없는</b> 것은?`,type:'choice',mathChoices:true,choices:ch,ans:sgnTxt(no),kind:'not',mk:{a:A,b:B},errc:{[ok[0]]:why,[ok[1]]:why},
       steps:[S_(`처음 수 ${M_(sgnTxt(A))}에서 ${up?'음수':'양수'}를 뺐어요. 처음보다 ${up?'작은':'큰'} 것은?`,'',sgnTxt(no),'choice',ch)],
       hk:up?{w:'음수를 빼면 커져요',say:'감점을 없애면 점수가 올라가요.',eq:''}:{w:'양수를 빼면 작아져요',say:'득점을 없애면 점수가 내려가요.',eq:''}}}}
   return(L,r)=>L===3?sense(r):calc(pick(r,L===1?['pn','pn','nx','nk','np']:['pn','np','px','px','nx','nk','pk']),r)})()},
 {id:'signmul',grp:'mid',nm:'부호가 있는 곱셈·나눗셈',use:'정수와 유리수의 곱셈·나눗셈, 정비례·반비례에서 a 구하기',lv:['별 1 · 두 수의 곱셈·나눗셈 부호','별 2 · 셋 곱하기와 곱셈·나눗셈 섞어서'],
  ways:[{t:'부호 먼저, 숫자는 나중',idea:`곱셈·나눗셈은 <b>부호부터</b> 정해요. 같은 부호면 +, 다른 부호면 −. 숫자는 그냥 곱하고 나눠요.`,
     ex(r){const a=ri(r,2,6),b=ri(r,2,6);return{q:M_(`(−${a}) × (−${b})`),ans:a*b,type:'sn',steps:[S_('두 수의 부호는?','','같아요','choice',['같아요','달라요']),S_('숫자끼리 곱해요',M_(`${a} × ${b}`),a*b),S_('같은 부호면 +, 다른 부호면 − · 답은?','',a*b,'sn')]}},
     why:{q:`${M_('(−2) × (−5)')}의 부호는?`,choices:['+ (같은 부호라서)','− (음수가 있어서)','부호가 없어요'],ans:0,ok:'음수 × 음수 = 양수예요.'}},
   {t:'음수의 개수 세기',idea:`여러 수를 곱할 때는 <b>음수가 몇 개인지</b> 세요. 짝수 개면 +, 홀수 개면 −예요.`,
     ex(r){const a=ri(r,2,4),b=ri(r,2,3),c=ri(r,2,3);return{q:M_(`(−${a}) × (+${b}) × (−${c})`),ans:a*b*c,type:'sn',steps:[S_('음수는 몇 개?','',2),S_('숫자끼리 곱해요',M_(`${a} × ${b} × ${c}`),a*b*c),S_('짝수 개면 +, 홀수 개면 − · 답은?','',a*b*c,'sn')]}},
     why:{q:`${M_('(−1) × (−1) × (−1)')}의 부호는?`,choices:['− (음수가 3개)','+ (음수끼리 곱해서)','부호가 없어요'],ans:0,ok:'음수 2개는 +, 하나 더 곱하면 다시 −예요.'}}],
  /* [T280] 한 묶음의 차례. '음수가 있으면 답도 −'로 외운 학생이 별을 받지 못하게 음수끼리(nn) 문제를 꼭 넣어요.
     kind: 'pnm' 다른 부호 곱셈 · 'pnd' 다른 부호 나눗셈 · 'nnm' 음수끼리 곱셈 · 'nnd' 음수끼리 나눗셈 · 'pp' 양수끼리 · 't0'~'t3' 셋 곱하기(음수의 개수) */
  plan:(L,r)=>{const P=(l,...k)=>k.map(kind=>({L:l,kind}));
    return L===1?[...P(1,'pnm'),...P(1,...shuffle(r,['nnm','nnd','pnd',pick(r,['pnm','nnm'])]))]
      :[...P(1,'pnd'),...shuffle(r,[...P(1,'nnm','nnd'),...P(2,'t2','t2','t3','t3','t1')])]},
  gen(L,r){if(L===2&&r()<0.35)L=1;
   if(L===1){const a=ri(r,2,9),b=ri(r,2,9),u=r(),[sa,sb]=u<0.4?[-1,-1]:u<0.65?[1,-1]:u<0.9?[-1,1]:[1,1],mul=r()<0.55,nn=sa<0&&sb<0,pp=sa>0&&sb>0;   /* sa · sb = 문제에 보이는 두 수의 부호 */
     const kind=pp?'pp':(nn?'nn':'pn')+(mul?'m':'d'),S0=S_('두 수의 부호는?','',sa===sb?'같아요':'달라요','choice',['같아요','달라요']),x=mul?'':'나눗셈도 ';
     const why=nn?`음수가 있다고 답이 늘 −는 아니에요. ${x}음수끼리는 같은 부호라서 +예요.`:pp?'둘 다 양수예요. 같은 부호라서 +예요.':`두 수의 부호가 달라요. ${x}다른 부호끼리는 −예요.`;
     if(mul){const A=sa*a,B=sb*b,ans=A*B;return{q:M_(`(${sgnTxt(A)}) × (${sgnTxt(B)})`),ans,type:'sn',kind,steps:[S0,S_('숫자끼리 곱해요',M_(`${a} × ${b}`),a*b),S_('같은 부호면 +, 다른 부호면 − · 답은?','',ans,'sn')],
       errs:[E_(-ans,why),...(A+B!==ans?[E_(A+B,'더했어요. 곱하기예요.')]:[])]}}
     const D=sa*a*b,B=sb*b,ans=sa*sb*a;return{q:M_(`(${sgnTxt(D)}) ÷ (${sgnTxt(B)})`),ans,type:'sn',kind,steps:[S0,S_('숫자끼리 나눠요',M_(`${a*b} ÷ ${b}`),a),S_('같은 부호면 +, 다른 부호면 − · 답은?','',ans,'sn')],
       errs:[E_(-ans,why),E_(D*B,'곱했어요. 나누기예요.')]}}
   const n=[ri(r,1,4),ri(r,2,3),ri(r,2,3)],u=r(),neg=u<0.4?2:u<0.65?3:u<0.9?1:0,sgn=shuffle(r,[0,1,2].map(k=>k<neg?-1:1)),V=n.map((x,k)=>x*sgn[k]),ab=n[0]*n[1]*n[2],ans=V[0]*V[1]*V[2];
   return{q:M_(V.map(v=>`(${sgnTxt(v)})`).join(' × ')),ans,type:'sn',kind:'t'+neg,steps:[S_('음수는 몇 개?','',neg),S_('숫자끼리 곱해요',M_(n.join(' × ')),ab),S_('짝수 개면 +, 홀수 개면 − · 답은?','',ans,'sn')],
     errs:[E_(-ans,['음수가 없어요. 답은 +예요.','음수가 1개예요. 홀수 개라서 −예요.','음수가 있다고 답이 늘 −는 아니에요. 음수가 2개면 +예요.','음수가 3개예요. 둘은 +가 되고, 하나가 남아서 −예요.'][neg])]}}});
