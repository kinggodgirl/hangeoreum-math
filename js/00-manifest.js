/* ───────── 한 걸음 수학 파일 목록 (T75) ─────────
 * 앱이 쓰는 파일을 적는 곳은 여기 한 곳뿐이에요.
 *  - index.html은 scripts를 이 순서대로 불러와요.
 *  - tests/verify.mjs는 같은 순서로 불러 검사해요.
 *  - 📍 위치 복사(js/09-debug-loc.js)는 lessons·gens에서 파일 이름을 찾아요.
 * 새 JS 파일 = scripts에 한 줄. 새 차시 = lessons에 한 줄.
 * 순서가 곧 실행 순서예요. 앞 파일이 만든 이름을 뒤 파일이 써요.
 */
window.HG_MANIFEST = {
  scripts: [
    'js/01-core.js',            // 공용 유틸·DB 저장·키패드·채점
    'js/01u-ui.js',             // 공용 화면 조각(HG_UI): 단추·카드·안내 글·위치 줄·SVG 색
    'js/02-unit-solid.js',      // 차시 정보 + 홈·단원·내 기록·차시 화면
    'js/02-solid-concept.js',   // 입체도형 개념 카드·탐구 활동
    'js/02-solid-explore.js',   // 입체도형 탐구 화면·정다면체
    'js/02-solid-login.js',     // 로그인·서버 연결
    'js/02-solid-types.js',     // 입체도형 교과서 유형·문제 유형
    'js/02-solid-sync.js',      // 기록 맞추기·로그인 화면
    'js/01h-hooks.js',          // 화면 끼울 자리(HG_HOOKS): 홈·내 기록에 기능 덧붙이기
    'js/03-teacher.js',         // 교사 화면
    'js/04-games.js',           // 게임 공용: 길잡이 포인트·축하·다면체 그림
    'js/04-games-shop.js',      // 꾸미기 상점·캡슐 뽑기
    'js/04-games-classboss.js', // 우리 반 보스전
    'js/04-games-baseball.js',  // 숫자야구
    'js/04-games-raid.js',      // 오늘의 보스 도전
    'js/04s-sea.js',            // 좌표 해전
    'js/05-calc.js',            // 기초 연산: 공용 도구·그림·곱셈구구·단계 풀이
    'js/05-calc-base.js',       // 기초 연산 주제 ① 기초 다지기 (글·문제)
    'js/05-calc-solid.js',      // 기초 연산 주제 ② 입체도형에서 쓰는 계산
    'js/05-calc-mid.js',        // 기초 연산 주제 ③ 중1 핵심 연산
    'js/05-calc-keys.js',       // 기초 연산: 핵심 낱말·생각하는 법
    'js/05-calc-map.js',        // 기초 연산: 연결 지도 단일 원본 HG_CALCMAP (T249)
    'js/05-calc-list.js',       // 기초 연산: 문제 풀기·목록 화면·사다리·연결 지도
    'js/05-calc-drill.js',      // 기초 연산: 주제 화면·시작점 찾기·오늘의 계산·길잡이
    'js/05f-add-facts.js',      // 덧셈·뺄셈 사실 표 HG_ADDF (T134)
    'js/05m-calc-firm.js',      // 기초 연산 '단단히 익힘' 표시 HG_FIRM (T136)
    'js/05u-calc-auto.js',      // 기초 연산 별 규칙·작업기억 바로 떠올리기 HG_AUTO (T233)
    'js/05v-calc-mix.js',       // 기초 연산 헷갈리는 계산 구별하기 HG_MIX (T234)
    'js/05a-calc-assign.js',    // 교사가 오늘의 계산 주제 정하기 HG_ASSIGN (T137, 서버 SQL은 supabase/assign.sql · 아직 미적용)
    'js/05t-calc-signal.js',    // 기초 연산 '도움 필요' 신호(막힘 · 빨라지지 않음) HG_CSIG (T138)
    'js/06-unit-int.js',        // 정수와 유리수
    'js/06c-unit-circle.js',    // 원과 부채꼴 생성기
    'js/02c-concept-plus.js',   // 개념 보기 보완 카드
    'js/02r-solid-rot.js',      // 회전체 생성기
    'js/02v-solid-vol.js',      // 겉넓이·부피 생성기
    'js/06d-unit-graph.js',     // 좌표평면과 그래프 생성기
    'js/06p-unit-prime.js',     // Ⅰ 소인수분해: 단원 등록 · 수 도우미 · 그림 · 생성기 (T132)
    'js/06k-temp-kit.js',       // 임시판 단원 공용 틀 HG_TEMP (T133)
    'js/06x-unit-expr.js',      // Ⅲ 문자와 식 임시판: 단원 등록 · 생성기 (T133)
    'js/06y-unit-geo.js',       // Ⅴ 기본 도형 · Ⅵ 다각형 임시판: 단원 등록 · 그림 · 생성기 (T133)
    'js/06z-unit-stat.js',      // Ⅷ 자료의 정리와 해석 임시판: 단원 등록 · 그림 · 생성기 (T133)
    'js/06g-goal.js',           // 나의 길
    'js/05d-calc-diag.js',      // 시작점 찾기 2판: 정답 + 응답시간 · 적응형 (T149)
    'js/boss-bank.js',          // 보스 도전 문제 은행
    'js/02t-track-engine.js',   // 3탭 × 3걸음 화면 틀(엔진)
    'js/02p-pick-play.js',      // 부엉극장 '골라 보기' 공용 조작 HG_PICK (T95)
    'js/02j-judge.js',          // 걸음 판정: 🌳 도전 문 · 다음 날 확정 · 🌱 바탕 다지기 (T88)
    'js/02m-map.js',            // 중1 개념 지도: 칸과 필수 바탕 연결의 원본 (T89)
    'js/02b-base.js',           // 의미 바탕 다지기: 몇 배일까?(곱셈적 추론) (T90)
    'lessons/cent/parts.js',    // 차시 cent: 그림·조작·생성기 (T77 시범 폴더)
    'lessons/cent/content.js',  // 차시 cent: 글(장면 말·문제 글) + 등록
    'lessons/_circle/parts.js',  // 차시 arc · sector: 같이 쓰는 그림·조작 (T78)
    'lessons/_circle/ladder.js', // 원과 부채꼴 단원 🌿 계단 문제: sector (T105)
    'lessons/arc/parts.js',
    'lessons/arc/content.js',
    'lessons/sector/parts.js',
    'lessons/sector/content.js',
    'lessons/_solid/parts.js',   // 입체도형 10차시: 같이 쓰는 그림·조작 (T78)
    'lessons/_solid/ladder.js',  // 입체도형 단원 🌿 계단 문제: volume · cone (T104)
    'lessons/_solid/ladder-area.js', // 겉넓이 4차시 🌿 계단 문제: 마지막 칸은 전개도 (T125)
    'lessons/poly/parts.js',
    'lessons/poly/content.js',
    'lessons/regular/parts.js',
    'lessons/regular/content.js',
    'lessons/rotation/parts.js',
    'lessons/rotation/content.js',
    'lessons/rotprop/parts.js',
    'lessons/rotprop/content.js',
    'lessons/area/parts.js',
    'lessons/area/content.js',
    'lessons/area2/parts.js',
    'lessons/area2/content.js',
    'lessons/volume/parts.js',
    'lessons/volume/content.js',
    'lessons/conearea/parts.js',
    'lessons/conearea/content.js',
    'lessons/conearea2/parts.js',
    'lessons/conearea2/content.js',
    'lessons/cone/parts.js',
    'lessons/cone/content.js',
    'lessons/_graph/parts.js',   // 좌표평면과 그래프 6차시: 같이 쓰는 그림·조작 (T78)
    'lessons/coord/parts.js',
    'lessons/coord/ladder.js',   // 🌿 계단 문제 (T227)
    'lessons/coord/content.js',
    'lessons/graph/parts.js',
    'lessons/graph/content.js',
    'lessons/prop/parts.js',
    'lessons/_graph/ladder.js',  // 좌표평면과 그래프 단원 🌿 계단 문제: inv · propg · invg (T103, prop/parts.js 뒤)
    'lessons/prop/content.js',
    'lessons/propg/content.js',
    'lessons/inv/parts.js',
    'lessons/inv/content.js',
    'lessons/invg/content.js',
    'lessons/_prime/parts.js',   // Ⅰ 소인수분해 3차시: 같이 쓰는 부엉 쌤 조작 그림 (T132)
    'lessons/_prime/ladder.js',  // Ⅰ 소인수분해 단원 🌿 계단 문제 (T132)
    'lessons/prime/content.js',
    'lessons/pfac/content.js',
    'lessons/gcflcm/content.js',
    'lessons/_expr/content.js',  // Ⅲ 문자와 식 임시판 7차시 글 + 등록 (T133)
    'lessons/_geo/content.js',   // Ⅴ 기본 도형 · Ⅵ 다각형 임시판 8차시 글 + 등록 (T133)
    'lessons/_stat/content.js',  // Ⅷ 자료의 정리와 해석 임시판 4차시 글 + 등록 (T133)
    'js/02l-ladder.js',         // 🌿 유형 익히기: 목표 문제 → 직행 또는 계단 (T101, 차시 글 뒤에 불러요)
    'js/02s-ladder-stuck.js',   // 🌿 계단: 막히면 그 칸 연산 잇기 HG_STUCK (T227, 좌표 계단부터)
    'js/09-debug-loc.js',       // 📍 위치 복사(테스트 계정)
    'js/09j-jump.js',           // 🧭 바로 가기(테스트 계정): #go=차시.걸음.탭.유형.칸 (T105)
    'js/09t-test-tools.js',     // 🧪 테스트 도구(테스트 계정): 되돌리기 · 바로 가기 고르기(T118)
    'js/09l-lesson-home.js',    // 차시 첫 화면 '지금 할 일'(T114)
    'js/09f-prob-focus.js',     // 공용 문제 화면 집중 화면(T120)
    'js/09o-owl-snap.js',       // 개념 보기 무대에 자석처럼 다시 붙기(T217)
    'js/09n-home-tidy.js',      // 홈 정리: 길잡이 진행 막대 · 바로 가기 · 단원 접기(T115)
    'js/09s-pwa.js',            // 앱으로 설치 · 오프라인 저장(sw.js) (T124, 홈 정리 뒤)
    'js/09r-report.js',         // ⚑ 학생 문제 신고 팝업
    'js/09a-ask.js',            // 🙋 모르겠어요 기록 · 교사 모아 보기 (T87)
    'js/09v-habit.js',          // 공부법 칭찬 한마디 HG_HABIT: 짧게 매일 · 날 두고 다시 · 틀린 것 다시 (T224)
    'js/02w-move.js',           // 부드러운 움직임 도구 HG_MOVE: 이어 주기 · 부채꼴 · 숫자 세기 (T259, 그림극 기준 2-1 다 10번)
    'js/09x-see.js',            // 🦉 그림으로 먼저 보기 HG_SEE: 기초 연산 칸(부호가 다른 덧셈)을 직접 해 보는 한 장면 (T262)
    'js/09x-see-more.js',       // 🦉 그림으로 먼저 보기 장면 일곱 개 더: 분수 나누기 · 분수 곱하기 · 소수 바꾸기 · 부호 뺄셈 · 나머지 · 10 만들기 · 받아올림 (T263)
    'js/09y-make.js',           // 🦉 답을 만들어야 넘어가는 그림극 도구 HG_MAKE: 숫자판 · 그림 누르기 · 움직임 (T268)
    'js/09y-make-signed.js',    // 🦉 부호가 있는 덧셈: 첫날 점수 카드 그림극 · 틀렸을 때 그 문제의 수로 카드 지우기 (T270)
    'js/09y-make-fdconv.js',    // 🦉 분수와 소수 바꾸기: 첫날 100칸 판 그림극 · 틀렸을 때 내 답을 판에 칠해 대 보기 (T274)
    'js/09y-make-divr.js',      // 🦉 나머지가 있는 나눗셈: 첫날 구슬 묶기 그림극 · 틀렸을 때 그 문제의 수로 내 답만큼 묶어 보기 (T277)
    'js/09y-make-add.js',       // 🦉 덧셈 · 뺄셈(10 만들기): 첫날 달걀판 그림극 · 틀렸을 때 그 문제의 수로 달걀판 (T276)
    'js/09y-make-signsub.js',   // 🦉 부호가 있는 뺄셈: 첫날 점수 카드 그림극(감점을 없애면 올라가요) · 틀렸을 때 내 답을 점수 자에 대 보고 그 문제의 수로 카드 없애기 (T272)
    'js/09y-make-add2.js',      // 🦉 두 자리 덧셈 · 뺄셈: 첫날 돈 바꾸기 · 수 모형 그림극 · 틀렸을 때 그 문제의 수로 수 모형 (T275)
    'js/09y-make-frac.js',      // 🦉 분수 더하기 · 빼기: 첫날 그림극 · 틀렸을 때 내 답을 막대에 대 보기 (T268)
    'js/09y-make-fracdiv.js',   // 🦉 분수 나누기: 첫날 장보기 그림극 · 틀렸을 때 내 답만큼 이은 막대를 대 보고 조각 세기 (T279)
    'js/09y-make-mixed.js',     // 🦉 대분수와 가분수: 첫날 그림극(통째를 조각으로) · 틀렸을 때 내 답을 조각으로 놓아 보기 (T273)
    'js/09y-make-fracmul.js',   // 🦉 분수 곱하기: 첫날 초콜릿 · 막대 그림극 · 틀렸을 때 내 답을 막대에 대 보기 (T278)
    'js/09u-help.js',           // ✋ 도움 단추 하나: 손 들기 · 🙋 모르겠어요 · ⚑ 이상해요 (T157)
    'js/09m-me-growth.js',      // 내 기록 '처음과 지금' HG_GROW (T142)
    'js/09k-week-goal.js',      // 학생이 고르는 주간 목표 HG_WEEK (T139)
    'js/09e-me-tidy.js',        // 내 기록 정리: 숫자 한 줄 · 접기 · 로그아웃 한 번 더 묻기 (T146)
    'js/03j-teacher-judge.js',  // 교사 화면 '걸음 판정' 모음 (T91)
    'js/03m-teacher-map.js',     // 교사 화면 우리 반 개념 지도: 반 기록을 개념 지도 위에 (T100)
    'js/09h-howtour.js',        // 둘러보기
    'js/09w-welcome.js',        // 처음 왔나요? · 다음에 할 일
    'js/09d-routine.js',        // 첫 화면 하루 루틴: 길잡이를 맨 위로 · 복습 → 바탕 → 차시 (T92)
    'js/09p-place.js',          // 처음 배치: 차시 출발점 찾기 6문제 → 걸음 (T99)
    'js/09g-goalmap.js',        // 목표 띠 · 한 걸음 수학 지도 (T81)
    'js/09k-deep.js',           // 📖 개념 자세히 배우기 HG_DEEP: #deep-차시 (T140)
    'lessons/pfac/deep.js',     // 차시 pfac 개념 자세히 배우기 글 (T140)
    'lessons/prime/deep.js',    // 차시 prime 개념 자세히 배우기 글: 타일 · 거듭제곱 (T143)
    'js/04b-boss-mix.js',       // 보스전 문제 섞기
    'js/02s-split19.js',        // 15→19차시 기록 옮기기
    'js/07-print-omr-boot.js',  // 인쇄·OMR·라우터·첫 실행 (끝에서 두 번째)
    'js/08-deco.js',            // 화면 꾸미기 후처리 (맨 끝)
  ],
  /* 화면에만 붙어서 자동 검사에서는 문법만 보는 파일 */
  domOnly: ['js/08-deco.js'],
  /* 차시 → 걸음 내용(track: HG_TRACKS.register) · 문제 생성기(gen) 파일. 교과서 순서(Ⅰ → Ⅲ 임시판 → Ⅴ · Ⅵ 다각형 임시판 → Ⅷ 임시판 → Ⅳ → Ⅵ → Ⅶ) */
  lessons: {
    prime:     { track: 'lessons/prime/content.js', parts: 'lessons/_prime/parts.js', shared: 'lessons/_prime/parts.js', gen: 'js/06p-unit-prime.js' },
    pfac:      { track: 'lessons/pfac/content.js', parts: 'lessons/_prime/parts.js', shared: 'lessons/_prime/parts.js', gen: 'js/06p-unit-prime.js' },
    gcflcm:    { track: 'lessons/gcflcm/content.js', parts: 'lessons/_prime/parts.js', shared: 'lessons/_prime/parts.js', gen: 'js/06p-unit-prime.js' },
    xvar:      { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    xlin:      { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    xadd:      { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    eqsol:     { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    eqpr:      { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    lsolve:    { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    lword:     { track: 'lessons/_expr/content.js', gen: 'js/06x-unit-expr.js' },
    pline:     { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    bangle:    { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    posr:      { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    paral:     { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    tricon:    { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    congr:     { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    pgon1:     { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    pgon2:     { track: 'lessons/_geo/content.js', gen: 'js/06y-unit-geo.js' },
    repval:    { track: 'lessons/_stat/content.js', gen: 'js/06z-unit-stat.js' },
    stemlf:    { track: 'lessons/_stat/content.js', gen: 'js/06z-unit-stat.js' },
    fdist:     { track: 'lessons/_stat/content.js', gen: 'js/06z-unit-stat.js' },
    relf:      { track: 'lessons/_stat/content.js', gen: 'js/06z-unit-stat.js' },
    coord:     { track: 'lessons/coord/content.js', parts: 'lessons/coord/parts.js', shared: 'lessons/_graph/parts.js', gen: 'js/06d-unit-graph.js' },
    graph:     { track: 'lessons/graph/content.js', parts: 'lessons/graph/parts.js', shared: 'lessons/_graph/parts.js', gen: 'js/06d-unit-graph.js' },
    prop:      { track: 'lessons/prop/content.js', parts: 'lessons/prop/parts.js', shared: 'lessons/_graph/parts.js', gen: 'js/06d-unit-graph.js' },
    propg:     { track: 'lessons/propg/content.js', parts: 'lessons/_graph/parts.js', shared: 'lessons/_graph/parts.js', gen: 'js/06d-unit-graph.js' },
    inv:       { track: 'lessons/inv/content.js', parts: 'lessons/inv/parts.js', shared: 'lessons/_graph/parts.js', gen: 'js/06d-unit-graph.js' },
    invg:      { track: 'lessons/invg/content.js', parts: 'lessons/_graph/parts.js', shared: 'lessons/_graph/parts.js', gen: 'js/06d-unit-graph.js' },
    arc:       { track: 'lessons/arc/content.js', parts: 'lessons/arc/parts.js', shared: 'lessons/_circle/parts.js', gen: 'js/06c-unit-circle.js' },
    cent:      { track: 'lessons/cent/content.js', parts: 'lessons/cent/parts.js', gen: 'js/06c-unit-circle.js' },
    sector:    { track: 'lessons/sector/content.js', parts: 'lessons/sector/parts.js', shared: 'lessons/_circle/parts.js', gen: 'js/06c-unit-circle.js' },
    poly:      { track: 'lessons/poly/content.js', parts: 'lessons/poly/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02-solid-types.js' },
    regular:   { track: 'lessons/regular/content.js', parts: 'lessons/regular/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02-solid-types.js' },
    rotation:  { track: 'lessons/rotation/content.js', parts: 'lessons/rotation/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02r-solid-rot.js' },
    rotprop:   { track: 'lessons/rotprop/content.js', parts: 'lessons/rotprop/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02r-solid-rot.js' },
    area:      { track: 'lessons/area/content.js', parts: 'lessons/area/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02v-solid-vol.js' },
    area2:     { track: 'lessons/area2/content.js', parts: 'lessons/area2/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02v-solid-vol.js' },
    volume:    { track: 'lessons/volume/content.js', parts: 'lessons/volume/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02v-solid-vol.js' },
    conearea:  { track: 'lessons/conearea/content.js', parts: 'lessons/conearea/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02v-solid-vol.js' },
    conearea2: { track: 'lessons/conearea2/content.js', parts: 'lessons/conearea2/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02v-solid-vol.js' },
    cone:      { track: 'lessons/cone/content.js', parts: 'lessons/cone/parts.js', shared: 'lessons/_solid/parts.js', gen: 'js/02v-solid-vol.js' },
  },
  /* 걸음 내용 없이 생성기만 있는 차시(정수와 유리수) */
  gens: {
    sign: 'js/06-unit-int.js', numline: 'js/06-unit-int.js', abs: 'js/06-unit-int.js',
    iadd: 'js/06-unit-int.js', isub: 'js/06-unit-int.js',
  },
};
