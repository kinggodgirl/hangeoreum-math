# 한 걸음 수학 — 멀티-AI 협업 가이드 (AGENTS.md)

이 저장소는 **빌드 도구 없이 GitHub Pages에서 바로 동작하는 순수 HTML/CSS/JS** 중1 수학 기초학력 웹앱입니다.
여러 AI(**Antigravity**, **Claude Code 클라우드 앱** 등)가 동시에 작업할 때 충돌을 방지하고 안정성을 유지하기 위해 아래 규칙을 반드시 따르세요.

## 1. 파일 구조 및 담당 영역

| 파일 | 역할 | 수정 시 주의사항 |
| :--- | :--- | :--- |
| `js/00-manifest.js` | **파일 목록 한 곳**(T75): JS 불러오는 순서(`scripts`), 차시 → 걸음·생성기 파일(`lessons`). `index.html`·`tests/verify.mjs`·📍 버튼이 모두 이걸 읽어요 | 새 JS 파일 = `scripts`에 한 줄, 새 차시 = `lessons`에 한 줄. 순서 = 실행 순서 |
| `index.html` | 화면 뼈대, CSS, 목록대로 JS 불러오기 | JS는 직접 적지 않아요(자동 검사가 막아요) |
| `tokens.css` | **디자인 값 한 곳**(T80): 색(`--ink`·`--accent`=주어진 것·`--ask`=구할 것·`--hi`=지금 할 것 · `--line` 꾸밈 선 · `--line-strong` 누르는 곳 테두리(T145) · `--fill` 묶는 칸 바탕(T252) …)·글자 크기(`--fs-12`~`--fs-24`)·모서리(`--r-xs`~`--r-pill`) | 다른 CSS는 `var(--이름)`만 써요. 이 색들을 CSS에 직접 적으면 자동 검사가 막아요(`tests/checks/08-tokens.mjs`) |
| `styles.css` | 전체 스타일시트 | 색·글자 크기·둥글기는 `tokens.css`의 `var(--…)`로 |
| `deco.css` | Fluent Emoji 3D 아이콘·축하 연출 보조 스타일 | `styles.css`와 충돌 없도록 분리 유지 |
| `shop-3d.css` | 꾸미기 상점 3D 아바타·캡슐 뽑기 스타일 | `styles.css`, `deco.css`와 분리 유지 |
| `js/01-core.js` | 공통 유틸, `DB` 저장/정리(`save`, `tidyDB`), 3D 뷰어, 용어 사전, 키패드(`answerUI`, `check`), 문제 신고(`repMount`)(팝업은 `js/09r-report.js`가 바꿔 끼움), 단계 문제 렌더러(틀렸을 때 힌트는 단계 `hintAfter` → 문제 `hintAfter` → 1번째 틀림부터, T157) | `localStorage` 키 이름(`STORE_KEY`)과 `DB` 기존 필드 호환성 유지 |
| `js/01u-ui.js` | **공용 화면 조각** `HG_UI`(T80): `btn`·`card`·`muted`·`chip`·`crumbs`·`esc`, SVG 색 `HG_UI.C`(`ink`·`given`·`ask`·`ok`·`bad` …, `tokens.css`와 같은 값) | 새로 만들거나 고치는 화면부터 써요(예전 코드는 그대로). 모양은 CSS가 정해요 |
| `js/02-unit-solid.js` · `js/02-solid-*.js` | (T79에서 6개로 나눔) `02-unit-solid.js` 차시 정보·홈·단원·내 기록·차시 화면(`viewHome`·`viewUnit`·`viewMe`·`viewLesson`) · `02-solid-concept.js` 개념 카드·탐구 활동 · `02-solid-explore.js` 탐구 화면·정다면체 · `02-solid-login.js` 로그인·서버 연결(`API.call`) · `02-solid-types.js` 교과서 유형·문제 유형(`PTYPES`) · `02-solid-sync.js` 기록 맞추기(`pushDB`·`pullDB`)·로그인 화면(`viewLogin`) | 서버 RPC 이름(`hg_*`) 임의 변경 금지. 새 차시는 `lessons/<차시>/` 폴더로 |
| `js/02p-pick-play.js` | 🦉 부엉극장 **'골라 보기'** `HG_PICK`(T95): 3D 장면에 직접 해 보기를 넣는 공용 조작. 장면에 `play:HG_PICK({key, at, goal, ans, choices?, predict?, ok, no})`, 그 박자에 `task:'key'`. 그림 속 입체를 누르거나(`ans` = 순서) 그림 밑 버튼에서 골라요(`choices`). `predict:true`는 '예상해 보기'(한 번 고르면 넘어감) | 말로 알려 주기 **전에** 먼저 고르게 해요. `at`이 과제 박자 자리와 다르면 자동 검사(`tests/checks/T95-pick.mjs`)가 알려 줘요 |
| `js/02j-judge.js` | **걸음 판정** `HG_JUDGE`(T88): 🌿→🌳는 한걸음 차시 마무리 당일 기준을 채운 학생에게만 '도전'(맛보기 한 문제) → 다음 날 뒤 [복습 추천]으로 확정, 🌿→🌱는 거듭 막히면 자동('바탕 다지기가 열렸어요'), 🌳 걸음 단추 잠금. 규칙은 파일 위쪽 화면 없는 함수들(`qualifies`·`onReview`·`onRescue`·`isOpen`) | 숫자·규칙을 바꿀 땐 이 파일과 `tests/checks/T88-judge.mjs`만. 엔진에는 `HG_JUDGE.*` 끼울 자리 7곳(지우지 않아요) |
| `js/02l-ladder.js` | **🌿 유형 익히기 계단** `HG_LADDER`(T101): 유형을 열면 **목표 문제 먼저** → 한 번에 맞히면 그 유형 끝(직행), 틀리거나 '단계로 배우기'면 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 거꾸로 구하기(③을 맞혀야 끝). 차시 글에 `ladder:{유형번호:{goal, ex, s2:[…], rev, mix?}}`를 등록한 유형만 바뀌어요(지금 `prop` 1·2, `cent` 1·2·3, `inv` 1·2, `propg` 2, `invg` 2. 그래프 단원 문제는 `lessons/_graph/ladder.js`, T103. `volume` 1·2, `cone` 1·2는 `lessons/_solid/ladder.js`, T104. `sector` 1~4는 `lessons/_circle/ladder.js`, T105. 겉넓이 `area` 1 · `area2` 1 · `conearea` 1 · `conearea2` 1은 `lessons/_solid/ladder-area.js`, T125). **마지막 칸(③)의 뜻**(선생님 결정 2026-12-05): 풀이 순서만 외워서는 못 풀고 뜻을 알아야 푸는 문제. 보통은 거꾸로 구하기, 겉넓이는 전개도로 구하기(`revName` · `revShort`로 칸 이름). `ladderOdd`는 차시 마무리에 한 문제만 섞는 '그 개념이 아닌 문제'. 문제에 `calc:{base\|topic, explain}`을 주면 ①·②에 '계산이 어렵나요?'. [복습 추천]도 계단 유형은 목표 꼴(`revKey`, T102), 교사 화면 '걸음 판정' 상자에 계단 기록(`collectAll`·`teacherHTML`) | 규칙은 파일 위쪽 화면 없는 함수(`stages`·`advance`·`direct`·`practice`)와 `tests/checks/T101-ladder.mjs`. 엔진에는 끼울 자리 2줄(`mount`·`practice`). 문제는 차시 `parts.js`에, 목표 문제는 안내 단계 없이·거꾸로 구하기는 답 하나에 계산 도움 없이(자동 검사). 판단형 유형(○×)에는 계단을 두지 않아요 |
| `js/02s-ladder-stuck.js` | **🌿 계단 막히면 그 칸 연산 잇기** `HG_STUCK`(T227, 선생님 결정 2026-12-14, 좌표 계단부터): 계단 글에 `stuck:1` → '계산이 어렵나요?'를 늘 보이지 않고, 그 칸 연산 탓인 오답(단계 `op` · `wop`) · 40초 멈춤일 때만 "이 칸은 ○○을 써요. 같이 볼까요?". 다음 날 `DB._needCalc` | 규칙은 `wrongOp` · `bump`(화면 없음)와 `tests/checks/T227-ladder-stuck.mjs`. 엔진 끼울 자리: 01-core `opt.onWrong` 1줄, 02l `L.stuck` |
| `js/02m-map.js` | **중1 개념 지도** `HG_CMAP`(T89): 칸(개념) 122개와 필수 바탕 연결의 원본. 한 줄 = `[칸 id, 이름, 단원, '바탕 칸들', 꼬리표]`(`L:차시` · `C` 기초 연산 주제 · `M` 의미 바탕 · `''` 내용 없음). `baseOf(차시)` · `weakBase(차시, 기록)` | 연결을 고칠 땐 이 파일의 줄만(선생님 확정 연결은 `tests/checks/T89-map.mjs`가 지켜요). 새 차시를 만들면 그 칸에 `L:차시id`를 붙여요(자동 검사). 바탕은 칸마다 3개 이하 · 순환 금지. `HG_MAP`(한 걸음 수학 지도, `js/09g-goalmap.js`)과 다른 것 |
| `js/02b-base.js` | **의미 바탕 다지기** `HG_BASE`(T90): 계산 절차가 아니라 뜻을 아는지 보는 짧은 활동 `#base-칸id`. 첫 칸 `mult` '몇 배일까?'(곱셈적 추론, 6문제 중 5문제 한 번에 맞히면 통과). 개념 지도의 `M` 칸과 짝 | 새 칸은 `TOPICS`에 한 묶음. 문제는 표·그림 먼저, 말은 짧게, 계산 없이 판단·틀린 풀이 찾기·까닭 고르기. 답은 `choice`·`num`만(자동 검사 `tests/checks/T90-base.mjs`) |
| `js/01h-hooks.js` | **화면 끼울 자리** `HG_HOOKS`(T76): 홈·내 기록에 기능을 덧붙이는 곳. `HG_HOOKS.on('home', fn, 순서)` · `on('me', …)`. 하나가 오류를 내도 나머지는 그려져요 | `viewHome`·`viewMe`를 덮어쓰지 않아요(자동 검사가 막아요). 지금 순서: home 10 좌표 해전 · 20 나의 길 · 30 엔진 · 35 길잡이를 맨 위로(T92) · 38 주간 목표 줄(T139) · 40 처음 왔나요 · 60 홈 정리(T115) · 70 설치 버튼(T124), me 20 나의 길 · 25 🙋 모르겠어요 목록(T87) · 30 엔진 · 40 처음과 지금(T142) · 45 주간 목표 지난 4주(T139) · 90 내 기록 정리(T146) |
| `js/09p-place.js` | **처음 배치** `HG_PLACE`(T99): 걸음을 정한 적도 시작한 적도 없는 차시에 들어오면 제목 밑에 '🧭 어디서 시작할까요?' 카드. 선수 개념 2개(뜻 바탕 → 기초 연산 → 앞 차시 순) 4문항 + 이 차시 기본 유형 2문항 → 🌱(선수 60% 미만 또는 한 개념 2문항 모두 틀림) · 🌳(선수 전부 + 기본 2문항을 단계 없이) · 🌿(그 밖). '그냥 시작할게요'도 있어요 | 규칙은 `decide`(화면 없음)와 `tests/checks/T99-place.mjs`만. 엔진 `viewTrackLesson`에 `HG_PLACE.offer` 1줄 |
| `js/09j-jump.js` | **🧭 바로 가기** `HG_JUMP`(T105, 테스트 계정 1-20-50 전용): 주소 끝에 `#go=차시.걸음.탭.유형.칸`(예: `#go=prop.2.steps.1.rev`)을 붙이면 그 화면으로 바로 가요. 걸음 1·2·3, 탭 `concept`·`steps`·`practice`, 칸 `goal`·`ex`·`s2`·`s2b`·`rev`·`done`. 선생님께 "이 화면을 봐 주세요"라고 할 때 이 링크를 줘요 | 테스트 계정의 그 차시 걸음·계단 칸만 바꿔요(다른 학생은 아무 일 없음). 엔진에는 유형 자동 열기 1줄(`HG_JUMP.takeType`). 규칙은 `parse`·`ladderState`와 `tests/checks/T105-sector-jump.mjs` |
| `js/09t-test-tools.js` | **🧪 테스트 도구** `HG_TEST`(T118, 테스트 계정 1-20-50 전용): 📍 위 🧪 버튼 → 되돌리기(복습 추천 다시 보이기 · 이 차시 기록 지우기) + 이 차시를 '이런 학생'으로(`PRESETS`, T123) + 날짜 하루 넘기기(이 탭에서만 `today()`가 뒤 날짜, 맨 위 빨간 띠) + 바로 가기 고르기(`#go=…`) | 새 되돌리기는 `ACTS`에 한 줄(지울 맨 위 칸 이름). 서버와 합쳐도 되살아나지 않게 `HG_JUMP.holdKeys`. 다른 계정은 아무 일 없음(자동 검사 `tests/checks/T118-test-tools.mjs`) |
| `sw.js` · `js/09s-pwa.js` | **앱으로 설치 · 오프라인 저장** `HG_PWA`(T124): `sw.js`는 '새 판 먼저'(같은 사이트 GET만: 인터넷이 되면 늘 서버에서 받고 저장, 안 될 때만 저장한 것). 설치할 수 있으면 홈에 '앱으로 설치하기' 버튼(home 70번). `refresh()`는 저장한 것 지우고 새로 받기 | '저장한 것 먼저'로 바꾸지 않아요(새로 올린 것이 안 보이게 돼요. 자동 검사 `tests/checks/T124-pwa.mjs`). 되돌릴 땐 `sw.js`를 아무것도 하지 않는 판으로 바꿔 올려요(이미 등록된 기기 때문) |
| `js/09n-home-tidy.js` | **새 홈 구조** `HG_HOME2`(T115 · T119): 홈을 다 그린 뒤(home 60번) 화면만 바꿔요. 로그인 전에는 **처음 화면**(이름 · 도는 입체 · 로그인 / 둘러보기), 로그인하면 **큰 칸 다섯 개**(오늘의 길잡이 · 교과서 차시 · 기초 연산 · 놀이 · 내 기록), 칸을 누르면 그 내용만(‹ 홈 · 뒤로 가기). 길잡이 진행 막대 · 복습 추천 띠 모양 · 지금 하는 단원만 펴기도 여기 | 조각은 지우지 않고 `h2-hide`로 가리기만. 어느 조각이 어느 칸인지는 `groupOf`(화면 없음, 모르는 조각은 길잡이 칸). 기록 · 길잡이 규칙 · `viewHome`은 건드리지 않아요(자동 검사 `tests/checks/T115-home-tidy.mjs`) |
| `js/09e-me-tidy.js` | **내 기록 정리** `HG_ME2`(T146): 내 기록을 다 그린 뒤(me 90번) 숫자 한 줄(포인트 · 연속 · 배지 · 숙달) → 나의 길 → 🙋(있을 때만) → 캐릭터 → 받은 배지, 못 받은 배지(🔒) · 차시별 진도표 · 포인트 받는 방법은 접기, 로그인 상자는 맨 아래 · 로그아웃은 한 번 더 묻기. 단원 화면 · 홈 단원 카드의 '다음 차시 하나만 진하게'는 `js/09n-home-tidy.js`(`nextIn`, 길잡이와 같은 차시) | 조각은 지우지 않고 자리만 옮겨요. 기록은 읽지도 쓰지도 않아요(자동 검사 `tests/checks/T146-home-me.mjs`) |
| `js/09f-prob-focus.js` | **공용 문제 화면 집중 화면** `HG_PFOCUS`(T120): 차시의 유형 익히기 · 차시 마무리에서 문제가 그려지면 그 카드가 화면 전체(‹ · 차시 이름 · ⭐, 아래 고정 막대). 틀린 보기 ✕ 표시는 `renderProblem`을 쓰는 모든 화면 | `renderProblem`을 고치지 않고 감싸요. 계단(`.ld`) · 기초 연산 · 개념 보기에는 손대지 않아요. 어디서 쓸지는 `where`(화면 없음)와 `tests/checks/T120-prob-focus.mjs` |
| `js/09u-help.js` | **✋ 도움 단추 하나** `HG_HELP`(T157, 선생님 결정 2026-12-12): 학생에게 떠 있는 단추는 ✋ 하나. 누르면 ✋ 선생님 불러요(손 들기 · 로그인 학생) · 🙋 모르겠어요(`js/09a-ask.js` 창) · ⚑ 이 문제가/이 화면이 이상해요(`js/09r-report.js` 창) 가운데 골라요. 문제 화면은 보이지 않는 자리 표시 `.rep-row[hidden]`(`_hgRep` · `_hgAsk`)를 찾아 '이 문제'로 열어요. 어느 화면에서나 머리줄 ⭐ 오른쪽(T254, 선생님 결정 2026-12-21: 떠 있지 않아요) | 무엇을 보일지는 `items`(화면 없음)와 `tests/checks/T157-help-names.mjs`. `js/03-teacher.js`의 `helpBtn()`은 `HG_HELP.sync()`만. 문제 아래 🙋 · ⚑ 줄을 다시 만들지 않아요 |
| `js/09v-habit.js` | **공부법 칭찬 한마디** `HG_HABIT`(T224, 선생님 결정 2026-12-12): 공부법을 설명하지 않고 해낸 직후 한마디. 세 가지만 — 짧게 매일(`daily`, 길잡이를 다 한 날) · 날을 두고 다시(`again`, 복습 추천을 한 번에 맞힘) · 틀린 것을 바로 다시(`fix`, 틀린 뒤 다시 풀어 맞힘) | 말은 `line` 한 곳(선생님 말투 검토). 끼울 자리 3줄(`js/04-games.js` · `js/02t-track-engine.js` · `js/01-core.js`). 새 한마디를 더할 땐 선생님께 먼저 여쭤요. 기록은 쓰지 않아요(`tests/checks/T224-habit.mjs`) |
| `js/02w-move.js` | **부드러운 움직임 도구** `HG_MOVE`(T259, 선생님 2026-12-21): `tween(from, to, ms, step)` · `wait` · `sector` · `roll` · `mix` · `ease`. 그림극 그림을 툭 바꾸지 않고 이어서 변하게 할 때 써요(설계 총정리 2-1 다 10번, 본보기는 그 절에 적힌 시범) | 화면을 그리지 않아요(부르는 쪽 `step`이 그려요). 움직임 줄이기 기기에서는 바로 끝 모습(자동 검사 `tests/checks/T259-move.mjs`). 차시 그림극의 `play`에서 써요 |
| `js/09x-see.js` · `js/09x-see-more.js` | **🦉 그림으로 먼저 보기** `HG_SEE`(T262 · T263 · T264, 선생님 결정 2026-12-21): 기초 연산 칸에서 '왜 그렇게 계산하는지'를 학생이 직접 해 보는 한 장면(고르는 길, 칸 화면의 작은 한 줄 문 → 끝나면 '연습하러 가기'). 지금 `signed` 부호가 다른 덧셈(수직선 뛰기 → 방향 예상 → 서로 지우기). `fracop`은 T268에서 답을 만드는 장면으로 바뀌었어요(아래 줄). `09x-see-more.js`(T263)에 여덟 칸 더: `fracdiv` 분수 나누기(몇 번 들어가나) · `frac` 분수 곱하기(셋으로 나눈 한 묶음) · `fdconv` 분수와 소수(100칸 모눈) · `mixed` 대분수와 가분수(조각 모아 통째) · `signsub` 부호가 있는 뺄셈(반대쪽으로 뛰기) · `add` 10 만들기(10칸 틀) · `add2` 받아올림(일 모형 10개 → 십 모형). 화면 = 말(자리 고정) → 그림 → 그림 아래 큰 식 → 막대. **보완(T264)**: 연습 · 오늘의 계산에서 틀리면 '🦉 그림으로 다시 보기' 한 줄(`afterWrong`, 보고 나면 그 문제로) · 같은 갈래는 같은 그림(`MODEL`: 분수 `bar` · 소수 `grid` · 부호 `line` · 자연수 `count`) · 장면 끝 '왜 그럴까요?' 고르기(`why`) | 새 장면은 `SCENES`에 한 묶음(`nm` · `beats` · `run(ctl)`), 움직임은 `HG_MOVE`로 학생이 누른 뒤에만. 구구단처럼 외워서 빨라져야 하는 칸에는 두지 않아요. 기록은 쓰지 않아요. 다른 파일에서는 `HG_SEE.add(id, 장면)`. 규칙은 화면 없는 함수(`hopAct` · `cancel` · `HG_SEE.calc`)와 `tests/checks/T262-see.mjs` · `T263-see-more.mjs`. 끼울 자리 2줄(`js/05-calc-drill.js` `viewCalcTopic`) + 1줄(`js/05-calc-list.js` `drillRun` 틀림). 장면마다 `model` · `why{q, opts, ans, ok}`가 있어야 해요(`tests/checks/T264-see-plus.mjs`). 기준은 설계 총정리 2-3 사. 말은 선생님 말투 검토 전 |
| `js/09y-make.js` · `js/09y-make-frac.js` | **🦉 답을 만들어야 넘어가는 그림극** `HG_MAKE`(T268, 선생님 결정 2026-12-29, 분수 더하기 · 빼기부터): `09y-make.js`는 공용 판(말 → 그림 → 큰 식 → 숫자판, `say` · `num` · `fill` · `tap` · `next` · SVG 도우미), `09y-make-frac.js`는 `fracop` 장면 둘. `first` = 첫날 한 번('생각하는 법' 자리, `ways[0].scene`, `HG_SEE.way`), `solve(q, v)` = 틀렸을 때 그 문제의 수와 내가 쓴 답을 막대에 대 보기(`HG_SEE.afterWrong` · `HG_SEE.solve`, 문제에 `fr:{P:[[분자,분모],[분자,분모]], op}`가 있어야 해요). 칸 글(`js/05-calc-mid.js`)의 `plan`(한 묶음의 차례 · 쉬운 것부터)과 `rev`(복습 때 계산 ↔ 뜻 번갈아), 단계에 안 보이는 뜻 문제 `gen(3)`('답이 될 수 없는 것은?')도 T268 | 새 칸은 `HG_SEE.add(id, {make:1, run, solve, …})`. 고르기만으로 끝까지 갈 수 있는 장면은 만들지 않아요. 규칙은 화면 없는 함수(`HG_MAKE.frac`: `parse` · `judge` · `least` · `fits` · `answer`)와 `tests/checks/T268-make-frac.mjs`. 기준은 설계 총정리 2-3 사. 다른 칸으로 넓힐 땐 선생님께 먼저 시안을 보여 드려요. 말은 선생님 말투 검토 전 |
| `js/09y-make-signed.js` | **🦉 부호가 있는 덧셈 그림극**(T270, 선생님 2026-12-31 "분수 더하기 빼기에 맞춰 나머지도 다 보강"): 점수 카드(득점 +1 · 감점 −1 한 장씩은 짝이 돼 지워져요) + 점수 자(수직선). `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 그 문제의 수(`mk:{a, b}`)로 카드를 놓고 부호와 장수 두 칸만 다시. 칸 글(`js/05-calc-mid.js` `signed`)의 `plan` · `rev` · 뜻 문제 `gen(4)`도 T270 | 규칙은 화면 없는 함수(`HG_MAKE.signed`: `parse` · `left` · `slip`)와 `tests/checks/T270-make-signed.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=signed`. 나머지 여덟 칸도 칸마다 `js/09y-make-칸.js`로. 말은 선생님 말투 검토 전 |
| `js/09y-make-fracdiv.js` | **🦉 분수 나누기 그림극**(T279, 선생님 2026-12-31): 장보기(6천 원으로 2천 원 · 천 원 · 500원짜리를 몇 개 살까 → 나누기는 몇 번 들어가는지 세기, ÷ ½ = × 2). `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 그 문제의 수(`fr:{P, op:'÷'}`, 자연수는 분모 1)로 내 답만큼 뒤 수를 이은 막대를 앞 수 밑에 대 보고 조각을 세어 다시 답 만들기(`count` 딱 떨어짐 · `same` 같은 조각으로 바꿔 조각 수끼리 · `share` 자연수로 나누기). 칸 글(`js/05-calc-mid.js` `fracdiv`)의 별 1 '몇 번 들어가는지 세기' · `plan` · `rev` · 뜻 문제 `gen(4)`도 T279 | 규칙은 화면 없는 함수(`HG_MAKE.fdiv`: `parse` · `answer` · `pieces` · `mode` · `judge` · `slip`)와 `tests/checks/T279-make-fracdiv.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=fracdiv`(그림의 `data-c` 꼬리표를 세요). 분수 곱하기(`js/09y-make-fracmul.js`)와 같은 막대 · '조각' 말. 말과 장보기 비유는 선생님 말투 검토 전 |
| `js/09y-make-fdconv.js` | **🦉 분수와 소수 바꾸기 그림극**(T274, 선생님 2026-12-31): 100칸 판(10줄 · 100칸). 분수를 칠한 판을 10줄이나 100칸으로 바꿔 세면 소수. `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 그 문제의 수(`mk:{n, d, to}`)와 내가 쓴 답을 판 둘에 칠해 대 보고 줄 · 낱칸(또는 덩이 수) 두세 칸만 다시. 칸 글(`js/05-calc-mid.js` `fdconv`)의 `plan` · `rev` · 뜻 문제 `gen(3)`도 T274 | 규칙은 화면 없는 함수(`HG_MAKE.fdconv`: `base` · `rects` · `cells` · `parse` · `amt` · `slip`)와 `tests/checks/T274-make-fdconv.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=fdconv`(그림극을 하는 법 `tests/tools/vs-fdconv.mjs`, 그림의 `data-c` 표시를 세요). 말은 선생님 말투 검토 전 |
| `js/09y-make-divr.js` | **🦉 나머지가 있는 나눗셈 그림극**(T277, 선생님 2026-12-31): 구슬 더미를 눌러 묶기 → 덜 묶고 멈춘 답을 더 묶어 보기 → 묶음 수를 넣어 구슬로 대 보기(넘지 않는 가장 큰 곱) → 혼자 하나. `solve(q, v)`는 그 문제의 수(`mk:{n, d, ask}`)로 내 답만큼 묶어 보고(덜 묶었으면 남은 구슬을 눌러 더 묶어요) 묶음 수 · 남은 수 두 칸만 다시. 칸 글(`js/05-calc-base.js` `divr`)의 `plan` · `rev` · 뜻 문제 `gen(3)`(나머지가 될 수 없는 · 있는 것)도 T277 | 규칙은 화면 없는 함수(`HG_MAKE.divr`: `parse` · `judge` · `implied`)와 `tests/checks/T277-make-divr.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=divr`. 말은 선생님 말투 검토 전 |
| `js/09y-make-add.js` | **🦉 덧셈 · 뺄셈(10 만들기) 그림극**(T276): 달걀판(10칸 틀) + 밖의 낱개. 꽉 찬 한 판은 세지 않아도 10, 뺄 때는 밖의 것부터 쓰고 모자란 만큼만 판에서. `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 그 문제의 수(`mk:{a, b, op}`)로 두 칸만 다시. 칸 글(`js/05-calc-base.js` `add`)의 `plan` · `rev` · 뜻 문제 `gen(4)` · 생각하는 법 하나도 T276 | 규칙은 화면 없는 함수(`HG_MAKE.add`: `parse` · `kind` · `split` · `slip` · `odd`)와 `tests/checks/T276-make-add.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=add`. 말은 선생님 말투 검토 전(비유 = 달걀판) |
| `js/09y-make-signsub.js` | **🦉 부호가 있는 뺄셈 그림극**(T272, 선생님 2026-12-31 "전부 다 쓰레드 개별로 열어서 각자 고쳐"): 부호 덧셈과 같은 점수 카드 + 점수 자. 빼기 = 없애기(감점 카드를 없애면 올라가고 득점 카드를 없애면 내려가요). `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 내 답을 점수 자에 대 보고 그 문제의 수(`mk:{a, b}`, 답 = a − b)로 카드를 없애 부호와 장수 두 칸만 다시. 칸 글(`js/05-calc-mid.js` `signsub`)의 문제 종류 `kind` · `plan` · `rev` · 뜻 문제 `gen(3)`도 T272 | 규칙은 화면 없는 함수(`HG_MAKE.signsub`: `parse` · `cards` · `judge` · `slip`)와 `tests/checks/T272-make-signsub.mjs`(틀린 규칙 하나로는 별을 못 받는 묶음). 확인은 `node tests/tools/vstudent-calc.mjs --only=signsub`. 말은 선생님 말투 검토 전 |
| `js/09y-make-fracmul.js` | **🦉 분수 곱하기 그림극**(T278, 선생님 2026-12-31): 초콜릿 칸(½ × 12 = 12칸의 절반) + 분수 막대(처음 막대의 조각마다 잘라 묶음으로 나누고 몇 묶음만 가져요). `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 그 문제의 수(`fr:{P, op:'×'}` 또는 `fr:{u, cells, rest, t}`)와 내가 쓴 답을 처음 막대에 대 보고 두 칸만 다시. 칸 글(`js/05-calc-solid.js` `frac`)의 `plan` · `rev` · 뜻 문제 `gen(4)`도 T278 | 규칙은 화면 없는 함수(`HG_MAKE.fracmul`: `product` · `judge` · `slip` · `rowsOf`)와 `tests/checks/T278-make-fracmul.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=frac`(그림극을 누르는 법은 `tests/tools/vstudent-fracmul.mjs`). 말은 선생님 말투 검토 전 |
| `js/09y-make-add2.js` | **🦉 두 자리 덧셈 · 뺄셈 그림극**(T275, 선생님 2026-12-31 "전부 다 쓰레드 개별로 열어서 각자 고쳐"): 돈 바꾸기(천 원 10장 = 만 원 1장)에서 시작해 수 모형(십 모형 · 일 모형)으로 10개를 묶어 올리고, 모자라면 십 모형 하나를 일 모형 10개로 바꿔요. `first` 첫날 한 번 · `solve(q, v)` 틀렸을 때 그 문제의 수(`mk:{a, b, op}`)로 모형을 놓고 두세 칸만 다시 넣은 뒤 내 답을 모형으로 놓아 견줘요(612는 백 모형 6개). 칸 글(`js/05-calc-base.js` `add2`)의 `plan` · `rev` · 뜻 문제 `gen(4)` · 실수 이름 말(이어 쓰기 · 십의 자리 그대로)도 T275. 생각하는 법은 그림극 하나(예전 '수직선에서 뛰어 내려가기'는 뺐어요) | 규칙은 화면 없는 함수(`HG_MAKE.add2`: `parse` · `parts` · `slip`)와 `tests/checks/T275-make-add2.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=add2`(그림에 `data-boxes` · `data-n`이 있으면 도구가 세어서 채워요). 예전 장면(`js/09x-see-more.js`의 `add2`)은 이 파일이 덮어써요. 말은 선생님 말투 검토 전 |
| `js/09y-make-mixed.js` | **🦉 대분수와 가분수 그림극**(T273, 선생님 2026-12-31): 돈 바꾸기(천 원 한 장 = 500원 2개 → 통째 하나 = 분모만큼 조각). 통째를 잘라 세기 → 이어 쓴 12/3을 조각으로 놓아 보기 → 거꾸로 묶기. 칸 글(`js/05-calc-base.js` `mixed`)의 `plan` · `rev` · 뜻 문제 `gen(4)` · `mk:{w, n, d, ask}`도 T273 | 규칙과 검사는 `tests/checks/T273-*.mjs`. 확인은 `node tests/tools/vstudent-calc.mjs --only=mixed`. 비유는 설계 총정리 2-3 사의 다섯 가지 안에서 |
| `js/09l-lesson-home.js` | **차시 첫 화면 '지금 할 일'** `HG_LHOME`(T114): `#차시`로 들어오면 제목 밑에 상자 하나 + 큰 버튼 하나(🌿은 남은 유형을 바로 열어요), 걸음 버튼 글자 · 휴대폰 탭 한 줄 스타일도 여기 | 무엇을 할 차례인지는 `next`(화면 없음)와 `tests/checks/T114-lesson-home.mjs`만. 기록은 읽기만. 엔진에는 끼울 자리 4줄 |
| `js/09k-deep.js` · `lessons/<차시>/deep.js` | **📖 개념 자세히 배우기** `HG_DEEP`(T140): 학생이 골라서 들어가는 깊은 개념 코스 `#deep-차시`(마디 `#deep-차시-2`). 개념 보기 탭(세 걸음) 맨 위에 문 하나. 마디 = 큰 물음 → 먼저 예상(`predict`, 틀려도 꾸짖지 않음) → 그림·표·식으로 까닭(`say`) → 스스로 확인(`check`: 틀리면 까닭 한 줄 + 숫자가 바뀐 비슷한 문제 `alt`, 또 틀리면 풀이) → 한 줄 정리(`key`). 직접 해 보기(`play(slot, done)`, 해낼 때까지 다음 없음, T143). 기록 `DB._deep[차시]`. 지금 `prime`(2마디) · `pfac`(5마디) | 진도·걸음 판정과 따로예요. 새 차시는 `lessons/<차시>/deep.js`에 `HG_DEEP.register` 한 묶음 + 목록에 한 줄(자동 검사 `tests/checks/T140-deep.mjs`: 예상이 먼저, 오답마다 까닭, 까닭 글에 정답 금지) |
| `js/09d-routine.js` | **첫 화면 하루 루틴** `HG_ROUTINE`(T92): 홈에서 '오늘의 길잡이'를 큰 소개글 위로 올리고(home 35번), 길잡이 앞에 '바탕 다지기' 줄을 붙여요(🌱로 내려간 차시의 바탕, 또는 🌱 학생이 시작할 차시의 뜻 바탕). 순서는 복습 추천 띠 → 바탕 다지기 → 오늘의 계산·차시 | `guideSteps`를 `window.guideSteps`로 감싸요. 줄을 정하는 규칙은 `rows`·`baseTarget`(화면 없는 함수) |
| `lessons/<차시>/` | **차시 폴더**(T77, 시범 `cent`): `content.js` 글(장면 말·문제 글·정답) + 등록 · `parts.js` 그림·조작·생성기 · `check.mjs` 자기 검사 | 글만 고칠 땐 `content.js`만 열어요. 자세히 `lessons/README.md` |
| `js/03-teacher.js` | 교사 대시보드(`viewTeacher`, `openStu`, `dataSummary`, `loadReports`, `renderOmr`) | 기초 연산 오개념(`_calcErrs`), 취약 구구단(`_facts`), 문제 신고, OMR 집계 유지 |
| `js/03j-teacher-judge.js` | 교사 화면 **'🌱🌳 걸음 판정' 모음** `HG_TJ`(T91): 🌱로 내려간 학생·차시(안내한 바탕) · 🌳 도전 중 · 확정 · 도전할 수 있는 학생 · 바탕 다지기 통과 여부. `collect(학생들)`은 화면 없이 모으기 | 읽기만 해요(`jd`·`_base`). `js/03-teacher.js`에는 상자(`tJudge`)와 `render()`의 `HG_TJ.teacher` 2줄 훅 |
| `js/03m-teacher-map.js` | 교사 화면 **'🗺️ 우리 반 개념 지도'** `HG_TMAP`(T100): 개념 지도 칸마다 반 학생의 ⚠ 흔들림(바탕 못 넘음·🌱로 내려감·출발점 찾기 🌱·시작점 찾기에서 틀리고 별 0개)과 ✓ 다짐 수를 겹쳐 보여 줘요. 칸을 누르면 학생 이름과 바탕·이어지는 칸 | 읽기만 해요. `js/03-teacher.js`에는 상자(`tMap`)와 `render()`의 `HG_TMAP.teacher` 2줄 훅 |
| `teacher-plus.css` | 교사 화면 편의 기능(📅 이번 주 · 쿠폰 · 표 머리줄 단원 묶음) 보조 스타일 | `styles.css`와 분리 유지 · 교사 화면 로직은 `js/03-teacher.js` |
| `js/04-games*.js` | (T79에서 5개로 나눔) `04-games.js` 길잡이 포인트(옛 오늘의 미션 자리, `checkMissions`)·축하·다면체 그림 · `04-games-shop.js` 꾸미기 상점(3D 아바타·모자·캡슐 뽑기) · `04-games-classboss.js` 우리 반 보스전 · `04-games-baseball.js` 숫자야구 · `04-games-raid.js` 오늘의 보스 도전(`raidOpen`) | `DB._me` 포인트·배지·`DB._shop` 구조 유지 |
| `js/04s-sea.js` · `sea.css` · `supabase/sea.sql` | ⚓ 좌표 해전(T11): 좌표평면 배 찾기 2인 대결(`hg_sea_*`)·컴퓨터 연습. 전역은 `viewSea`·`viewSeaGame`·`viewSeaCpu`만 | 포인트는 숫자야구 장부(`hg_bb_ledger.sea_id`)를 같이 써요 |
| `js/05-calc*.js` | 기초 연산(T79에서 7개로 나눔): `05-calc.js` 공용 도구·그림·곱셈구구·단계 풀이 · **주제 글** `05-calc-base.js`(기초 다지기)·`05-calc-solid.js`(입체도형 계산)·`05-calc-mid.js`(중1 핵심, `CALC`에 이어 붙임) · `05-calc-keys.js` 핵심 낱말(`KEYS`)·`LINKS` · `05-calc-list.js` 문제 풀기·목록(`viewCalc`)·`EXAM_FOCUS`·사다리(`CALC_PATHS`) · `05-calc-drill.js` 주제 화면·시작점 찾기(`DIAG`)·오늘의 계산(`viewDrill`)·길잡이 | 주제 글만 고칠 땐 갈래 파일 하나만 열어요. 시험 범위 변경 시 `EXAM_FOCUS`와 `EXAM_TAG`만 우선 수정 |
| `js/05f-add-facts.js` · `js/05m-calc-firm.js` · `js/05t-calc-signal.js` · `js/05a-calc-assign.js` · `supabase/assign.sql` | **연산 앱에서 옮긴 기능**(T134~T142, 2026-12-11): `HG_ADDF` 덧셈·뺄셈 사실 표 20칸 + 문제 꼬리표 `tag`(덧셈 표 칸 `'5+8'`, 나눗셈 1·2단계는 구구단 칸) · `HG_FIRM` '오래 기억 ✓'(옛 이름 단단히)(마지막 별 + box ≥ 3, 표시만) · `HG_CSIG` 교사 '기초 연산 도움 신호'(막힘 · 빨라지지 않음) · `HG_ASSIGN` 교사가 오늘의 계산 주제 정하기(**쓰지 않아요**: 선생님 결정 2026-12-31, 교사 상자는 `TEACHER_ON=false`로 감춤 · 서버 `assign.sql`은 적용하지 않음, T284). 주간 목표 `js/09k-week-goal.js`(`HG_WEEK`) · 처음과 지금 `js/09m-me-growth.js`(`HG_GROW`) | 끼울 자리: `factRecord` 첫 두 줄 · `calcQ`의 `mk` · 주제 연습 끝 · `drillPlan` 집중 칸·섞기 · 교사 상자 `tCalcSig`·`tAssign`. 규칙은 각 파일의 화면 없는 함수와 `tests/checks/T134`~`T142-*.mjs` |
| `js/06-unit-int.js` | 정수와 유리수 단원(`unit: 'int'`) | `LESSONS`, `STEPGEN`, `CALC_FOR`, `TERMS`, `BADGES` 확장 블록 |
| `js/06c-unit-circle.js` | 원과 부채꼴 단원(`unit: 'circle'`, 차시 `arc` · `cent` · `sector`). 입체도형 사이트에서 함께 열림(`OPEN_UNITS`) | 함수 안에 넣어 전역 이름을 만들지 않음 · 그림은 SVG(`fig.svg`) |
| `js/06p-unit-prime.js` · `lessons/_prime/` | Ⅰ 소인수분해 단원(`unit: 'pfact'`, 차시 `prime` · `pfac` · `gcflcm`, T132): 단원 등록 · 수 도우미(`fac`·`facTxt`·`pw` 위첨자) · 그림 · 생성기는 `06p`, 부엉 쌤 조작은 `_prime/parts.js`, 🌿 계단 6유형은 `_prime/ladder.js` | 거듭제곱은 유니코드 위첨자(2³)로(보기 단추는 글자만 보여 줘요). 숫자·거듭제곱 뒤 조사는 `HG_LES._prime.nj`. 점검 학습지 OMR(4판 19칸)에는 아직 못 담아요. 단원에 `guideLast:1` → 오늘의 길잡이·지금 차시 차례에서 맨 뒤(선생님 결정 2026-12-11) |
| `js/06k-temp-kit.js` · `js/06x-unit-expr.js` · `js/06y-unit-geo.js` · `js/06z-unit-stat.js` · `lessons/_expr/` · `lessons/_geo/` · `lessons/_stat/` | **임시판 단원**(T133, 선생님 검토 전): Ⅲ 문자의 사용과 식(`expr`: `xvar`·`xlin`·`xadd`) · 일차방정식(`leq`: `eqsol`·`eqpr`·`lsolve`·`lword`) · Ⅴ 기본 도형(`basic`: `pline`·`bangle`·`posr`·`paral`·`tricon`·`congr`) · Ⅵ 다각형(`pgon`: `pgon1`·`pgon2`) · Ⅷ 자료의 정리와 해석(`stat`: `repval`·`stemlf`·`fdist`·`relf`). 공용 틀 `HG_TEMP`(`unit`·`types`·`spec`·`scene`·`guide`), 단원별 생성기·그림은 `06x`·`06y`·`06z`, 차시 글은 단원 폴더 `content.js` 하나에 여러 차시 | 부엉 쌤은 차시마다 한 장면(골라 보기), 🌿 계단 · 맞을까? 아닐까? · 조작 그림은 아직 없어요. 다듬을 땐 그 차시를 `lessons/<차시>/`로 옮겨 prime처럼. 단원마다 `guideLast`(단원 차례 번호) → 오늘의 길잡이에서 지금 단원들 뒤. 음수는 `−3`(`njP`가 맞춰요), 자동 검사 `tests/checks/T133-temp-units.mjs` |
| `js/06g-goal.js` | 나의 길: 학생이 고르는 목표 3갈래(`GOALS`: 🌱 `calc` · 🌿 `base` · 🌳 `up`), 기록 추천(`goalRec`), 홈 카드·길잡이·기초 연산 화면 연결. 교사 화면은 `goalOf`·`goalBadge`로 표시 | 홈·내 기록은 끼울 자리(`HG_HOOKS` 20번), `viewCalc`는 감싸서 덧붙여요. 추천 규칙을 바꿀 땐 `goalRec`만 고쳐요 |
| `js/boss-bank.js` · `boss-raid.css` | 오늘의 보스 도전(T05) 문제 은행(`window.BOSS_BANK={normal,hard}`)과 전투 화면 스타일. 게임 로직은 `js/04-games-raid.js`(`raidOpen`) | 문제는 배열 끝에 한 칸씩 덧붙이기 · 규격은 파일 맨 위 주석 |
| `js/07-print-omr-boot.js` | 단원 필터링, 점검 학습지 인쇄, OMR 사진 채점, 라우터(`route`) 및 초기 실행 | 마지막(`08-deco.js` 직전, 부트 담당)에 로드되어야 함 |
| `js/08-deco.js` | 화면에 Fluent Emoji 3D 아이콘과 색종이 축하 효과 덧붙이기 | 화면 로직은 건드리지 않고 DOM 후처리만 담당 |
| `COLLAB.md` · `tasks/` | **작업 보드 안내**(짧음) · **작업 쪽지** `tasks/Txx.md`(할 일·허용 파일·인계, T75부터) | 보드 보기 `node tests/board.mjs`. 옛 보드·인계 로그는 `docs/log/T00-T74.md`(보관본) |
| `docs/AGENT-ONBOARDING.md` | **새 AI 에이전트 첫날 안내서**: 작업 흐름 10단계, 차시별 파일 지도, 공용 파일(한 번에 한 에이전트), 선생님 판단 기준, 위치·코드 보고 읽는 법, 선생님께 답하는 법 | 새 에이전트에게 맡길 때 0절 프롬프트를 붙여 넣어요 |
| `docs/NAMES.md` | **학생 화면 이름 사전**(T154): 걸음 · 탭 · 구별하기/따라 풀기 · 계단 · 단계 · 마디가 각각 하는 일과 겹치지 않게 하는 약속 | 학생에게 보이는 새 이름을 만들거나 버튼 글을 고칠 때 먼저 봐요. '단계'는 문제 안 풀이 순서에만 |
| `docs/specs/` | 작업별 교과서 스펙·설계 문서(`Txx-*.md`) | 저작권 원문 대신 요약 스펙·유형·완료 조건을 공유하는 폴더 |
| `tests/verify.mjs` · `tests/checks/` | 문법 + 생성기·채점 검사. `tests/checks/*.mjs`는 저절로 함께 돌아요(목록·차시 등록 칸·파일 크기·공용 이름 수) | `main` 반영/PR 전 반드시 실행. **새 검사는 `tests/checks/`에 새 파일로**(verify.mjs에 덧붙이지 않기). 무엇이 있는지는 **`docs/CHECKS.md`**(저절로 만들어요, T178): 검사를 더하거나 고치면 `node tests/tools/checks-doc.mjs` · 규칙 검사는 근거 절이 바뀌면 같이 바꾸거나 없애요 |
| `tests/scope.mjs` · `tests/types.mjs` · `tests/smoke.mjs` | CI가 함께 돌려요: 쪽지 허용 파일 밖 고침 막기 · TypeScript 형식 검사(검사만, 새 지적이 늘면 실패) · 실제 브라우저로 모든 화면 열어 보기 | 로컬에선 typescript·playwright가 있으면 돌고 없으면 건너뛰어요 |
| `types/hg.d.ts` | 공용 약속(차시 등록 칸 `HGTrackSpec` 등)의 뜻과 모양. 실행되지 않는 설명서 | 엔진에 새 칸을 만들면 여기와 `tests/checks/02-track-spec.mjs`에 한 줄씩 |

## 2. 공유 데이터 계약 (`DB` JSON)

`DB`는 학생 기기 `localStorage`와 Supabase에 JSON으로 동기화됩니다(서버 저장 한도 300KB).
- `DB._me`: 포인트(`pts`), 연속 일수(`streak`), 최근 학습일 목록(`days`), 1회 보상(`once`), 배지(`badges`)
- `DB._shop`: 꾸미기 상점 보유·착용 상태(`own`, `eq`, `spent`, `gachaDay`, `gachaCnt`, `freeGachaDay`)
- `DB._calc[topicId]`: `stars`(0~주제의 단계 수), `unlock`(1~단계 수) · 단계 수는 `lv` 배열 길이(기본 3, `pi`는 5), `calcLvN(id)`로 구해요, `best`, `ways`, `box`(0~5), `due`(YYYY-MM-DD)
- `DB._calcDiag`: 시작점 찾기 결과(`d`, `res`, `lvRes`, `plan`). 2판(T149, `js/05d-calc-diag.js` `HG_DIAG`)은 `v:2`, `flu{주제:'bad'|'slow'|'ok'}`, `slow[주제]`, `t{주제:[생각 ms]}`, `k` 한 번 누르는 ms, `n` 문항 수를 더해요. `plan`은 예전처럼 흔들림만, 시간은 정답·잠금을 바꾸지 않고 복습 간격만(느림 내일·탄탄 이틀 뒤)
- `DB._calcErrs`: 기초 연산 오개념 누적(`{tid, m, n, d}`, `tidyDB()`에서 상위 25건 유지)
- `DB._facts[key]`: 곱셈구구 36칸 익힘 상태(`lv`, `d`, `n`, `w`)
- `DB._addFacts[key]`: 덧셈·뺄셈 사실 표 20칸(T134, `js/05f-add-facts.js` `HG_ADDF`). key는 작은 수 먼저 `'5+8'`, 값은 구구단과 같은 `{lv, d, n, w}`. 뺄셈 `13 − 5`도 같은 칸. `factRecord`가 `+`가 든 꼬리표를 여기로 넘겨요
- `DB._calc[id].last3`: 그 주제 연습 최근 3번 `[[단계, 처음 맞힘 %], …]`(T138, `js/05t-calc-signal.js` `HG_CSIG`). 같은 단계 3번 모두 70% 미만이고 그 단계 별이 없으면 교사 화면 '막힘'
- `DB._factMs['월요일 날짜']`: 구구단(`f`)·덧셈 표(`a`) 맞힌 문제의 주별 응답 시간 `[합 ms, 수]`, 최근 8주만(T138). 3주째 줄지 않으면 교사 화면 '빨라지지 않음'
- `DB._calc[id].first`: 그 주제를 처음 연습한 날의 처음 맞힘 `{d, L 단계, pct}`, 한 번만 써요(T142, `js/09m-me-growth.js` `HG_GROW`) · `DB._factFirst`: 구구단·덧셈 표 처음 주 `{w 월요일, f·a 익힘 칸 수, fms·ams 평균 ms}`, 그 주 동안만 고쳐 써요. 내 기록 '처음과 지금'(me 40번)
- `DB._wgoal`: 학생이 고르는 주간 목표(T139, `js/09k-week-goal.js` `HG_WEEK`). `{w 이번 주 월요일, n 목표 일수 2~5(기본 3), c 직접 골랐는지, dd 오늘의 계산을 끝낸 날들, h 최근 8주 [{w, n, k, done}]}`. 포인트 없음, 달성하면 글자 도장만
- `DB._goal`: 나의 길(`k`: `calc`|`base`|`up`, 고른 날 `d`, 그때 추천 `rec`, 최근 6번 기록 `h`)
- `DB._raid`: 오늘의 보스 도전(`days[날짜]={f 무료 사용, p 유료 횟수}`, `w` 승, `g` 판, `beat` 물리친 보스) · 상자 보상은 `DB._shop`의 `bonusGot/bonusUsed`, `shieldGot/shieldUsed`, `couponPcs`, `own['frame:b-*']`, `own['title:*']`(늘어나기만 하는 값으로 저장)
- `DB._rev`, `DB._omr`: 복습 노트, 학생 OMR 자가 채점 기록
- `DB._calcPre`: 오늘의 계산 ⭐ 미리 도전(`{id,n,d,miss,day}`, T36) · `DB._calcSkip[topicId]`: 미리 도전 이틀 연속 정답이면 건너뛰기(T36)
- `DB._split19`: 15→19차시 기록 옮기기 표시와 원본 백업(`bak`, T35) — 한 번만 옮겨요
- `DB._unitTrack[unitId]`: 갈림길에서 그 단원만 올린 걸음(1~3). 나의 길을 바꿔도 새 길보다 높은 단원은 지켜요(T38)
- `DB[lid].owlPlay[키]`: 부엉 쌤 '직접 해 보기' 시도 기록(`{n 시도, ok1 처음에 맞힘, ok, e:{틀린 까닭:횟수}}`, 예: coord `nl`·`pair`(`swap` x·y 바꿔 찍음, `sign`, `far`)·`visit`·`axis`·`axisQ`, T49). 장면에 `play(slot, ctl)`, 박자에 `task:'키'`, 확인 질문에 `hints`(오답별 힌트)·`key`·`errs`를 주면 엔진이 처리해요
- `DB._ask[id]`: 🙋 모르겠어요 기록(T87, `js/09a-ask.js`). `{t 만든 시각 ms, l 차시, g 생성기, s seed, k 고른 칩, m 메모, c 📍 위치 짧은 판(400자), ok 학생이 '이제 알겠어요' ms, x 지움 ms}`. id로 묶은 객체라 기기 병합에서 지워지지 않고, 40개를 넘으면 오래된 끝난 것부터 정리. 교사 '✓ 같이 풀었어요'는 교사 기기 `hangeoreum-t-asks`에만
- `DB[lid].jd`: 걸음 판정 기록(T88, `js/02j-judge.js`). `{q 당일 기준을 채운 날, c 'try' 도전 중|'ok' 확정, cd 도전을 연 날, okd 확정한 날, cn·cok 확정 확인(푼 수·한 번에 맞힌 수), vd 한걸음을 마친 날, vn·vok 한걸음 지연 확인, r:{d,n} 그날 '2번 연속 틀림' 횟수, w:{d,n} 그날 안내 없이 연달아 틀린 문제 수(T211), dn 첫걸음으로 내린 날, dw 내린 까닭('rescue'·'streak'·'reveal'·'late', T211), wb 그때 안내한 바탕 id(T89)}`. 교사 화면은 `HG_JUDGE.summary(data)`로 차시별 `ok`·`try`·`q`·`down`
- `DB[lid].ld[유형번호]`: 🌿 유형 익히기 계단 기록(T101, `js/02l-ladder.js`). `{sk:{칸 이름:{w 틀림, i 멈춤}} 막힘 기록(T227 `HG_STUCK`), st 지금 칸(0 목표 · 1 예제 · 2~ 목표 꼴 · 끝 거꾸로), done 'd' 직행|'l' 계단, d 끝낸 날, h '계산이 어렵나요?'를 누른 횟수, gs 목표 문제 seed}`. 교사 화면은 `HG_LADDER.collectAll(학생들)`(T102, '걸음 판정' 상자 끝)
- `DB._base[칸id]`: 의미 바탕 다지기 기록(T90, `js/02b-base.js`). `{d 마지막으로 한 날, ok 한 번에 맞힌 수, n 문항 수, t 시도 횟수, pass 통과한 날}`. 교사 화면은 `HG_BASE.summary(data)`
- `DB[lid].place`: 처음 배치(T99, `js/09p-place.js`). `{d 날짜, tr 정한 걸음, pre [한 번에 맞힌 수, 선수 문항 수], std [맞힌 수, 기본 문항 수], weak 흔들린 바탕 id}` 또는 건너뛰면 `{d, skip:1}`. 결과는 `DB[lid].track`에도 넣어요
- `DB._deep[차시]`: 📖 개념 자세히 배우기 기록(T140, `js/09k-deep.js`). `{s:{마디번호:{d 마친 날, ok 확인 질문을 처음에 맞힌 수, n 확인 질문 수}}, done 모든 마디를 처음 마친 날}`
- `DB[lid].t3c[꼴]`: 🌳 복합 문제 꼴별 기록(T240) `{s 처음 푼 날, n 푼 수, f 단계 없이 한 번에, h 도움 받음}`. `s`가 있으면 그 꼴은 답 하나 + '쪼개서 풀기'(`HG_TRACKS.t3Rec` · `t3Seen`)
- `DB.coord.nlDiv`: 🌿 좌표 유형 1 '한 칸 나누기' 고른 기록 `{n 확인 수, mix 분자 · 분모 혼동 수, last:[고른 수, 분모]}`(T227) · `DB._me.once.ldok`: 계단 '틀려도 괜찮아요' 한마디를 본 표시
- `DB._rt`: 하루 루틴 그날 표시(T92, `js/09d-routine.js`). `{d 날짜, wb 오늘 안내한 바탕 id}`. 날이 바뀌면 새로 써요
- `DB._mis`: 오늘의 길잡이를 다 한 날 연속(`streak`, `last`). 길잡이 줄 +3은 `_me.once['mis:날짜:les|drill']`, 다 하면 +10은 `'misall:날짜'`(T38, 옛 오늘의 미션 카드 대신)

## 3. Antigravity ↔ Claude Code 클라우드 협업 프로토콜

두 AI가 GitHub 저장소(`kinggodgirl/hangeoreum-math`)를 중심으로 사용자(비전공자 선생님)의 코드 리뷰 부담 없이 **자동 검증 후 자율적으로 반영·머지**하기 위한 규칙입니다.

1. **작업 시작 전 필독**: `main` 최신 기준으로 설계지침 한 장 `docs/design/README.md`(그 차례가 가리키는 총정리 절만 이어서), `AGENTS.md`, `COLLAB.md`(짧음), 스펙 문서(`docs/specs/Txx-*.md`, 있으면)를 읽고, `node tests/board.mjs`로 진행 중 작업을 본 뒤 내 쪽지 `tasks/Txx.md`(할 일·허용 파일)를 만들어요. 옛 기록(`docs/log/`)은 통째로 읽지 말고 필요한 줄만 찾아요(토큰 아끼기).
2. **자동 검증 후 AI 자율 반영 (사용자 코드 리뷰 생략)**:
   - 코드 수정 시 반드시 `node tests/verify.mjs` 통과를 먼저 확인한 뒤 `main`에 반영하세요(문서 전용 수정은 즉시 반영 가능).
   - **Antigravity**: 검증 통과 후 `main`에 직접 반영하고 쪽지 `tasks/Txx.md` 상태를 갱신합니다.
   - **Claude Code 클라우드 앱**: `verify.mjs` 통과 후 `main` 직접 반영 또는 머지가 가능하면 바로 반영합니다. 클라우드 환경 제약으로 `claude/*` 브랜치 PR만 생성할 수 있는 경우, PR 제목 맨 앞에 `[Txx]`를 붙여 올리면 **Antigravity가 교차 검토와 GitHub Actions(`Verify Hangeoreum Math`) 통과를 확인한 뒤 대신 머지**합니다(선생님이 직접 코드를 보고 머지할 필요 없음).
3. **비전공자 선생님을 위한 3대 안전장치**:
   - **테스트 게이트**: `node tests/verify.mjs` 통과 없이 `main`에 코드를 반영하지 않습니다.
   - **충돌 방지 (파일 소유권 & 신규 차시 분리)**: 쪽지 `tasks/Txx.md`의 **허용 파일** 만 수정합니다(CI `tests/scope.mjs`가 확인). 새 차시는 공용 파일(`js/02-unit-solid.js` 등)에 직접 누적하지 말고 `js/06c-unit-circle.js`처럼 **IIFE(`(() => { ... })()`)로 감싼 독립 파일**(`js/02r-solid-rot.js`, `js/02v-solid-vol.js` 등)로 분리하며, 공용 파일(`js/00-manifest.js`, `js/02-unit-solid.js`, `styles.css`, `tests/verify.mjs`) 수정은 1~3줄 최소 훅으로 제한합니다. 새 파일은 80KB 이하·맨 바깥 이름 8개 이하(자동 검사).
   - **즉시 롤백 가능한 커밋 단위**: 모든 커밋 메시지와 PR 제목에 `[Txx]` 작업 ID를 명시해(`예: feat(solid): [T04] 기둥·뿔 차시 구현`), 문제 발생 시 해당 작업 커밋만 즉시 되돌릴 수 있게 유지합니다.
4. **PR/커밋 인계 양식**: PR을 올리거나 커밋을 남길 때 아래 항목을 명확히 적습니다.
   - **작업 ID**: 예) `[T04]`
   - **변경 파일 목록**: 수정/신규 파일 요약
   - **검증 결과**: `node tests/verify.mjs` 통과 여부(문서 전용일 경우 그 사유)
   - **상대 AI 인계 메모**: 다음 작업자나 머지 담당 AI가 주의할 점, DB/HTML 훅 변경 여부 등
5. **역할 강점 분담**:
   - **Antigravity**: Supabase DB 마이그레이션·어드바이저 점검(MCP 직결), `tests/verify.mjs` 확장·문서·저장소 정비, 교과서 PDF 기반 스펙 작성(`docs/specs/`), Claude Code PR 교차 검증·대리 머지, 독립 차시 구현.
   - **Claude Code 클라우드**: 기존 차시·기초 연산의 선생님 풀이 톤에 맞춘 신규 차시 구현, UI/문제 생성기 고도화, 교차 리뷰.
6. **공통 기술·문체 원칙**:
   - **빌드 도구 금지**: Webpack, Vite, TypeScript 컴파일 단계를 추가하지 마세요. TypeScript는 **검사만**(`tests/types.mjs`, JS 그대로). React·Tailwind도 쓰지 않아요(선생님 결정 2026-12-03).
   - **검증 필수**: 코드 수정 후 반드시 `node tests/verify.mjs`를 실행해 모든 JS 문법과 문제 생성기·채점·오개념 진단이 통과하는지 확인하세요.
   - **어조 유지**: 학생에게 보이는 모든 안내 문구는 따뜻하고 쉬운 한국어 해요체를 사용합니다.
7. **작업 종료 시 인계**: 쪽지 `tasks/Txx.md`의 `상태:`를 `완료`로 바꾸고 `## 인계`에 한 단락 남깁니다(`COLLAB.md`는 고치지 않아요).

## 4. 패치 zip 적용 절차 (오프라인/비상용 구 절차: `hg-patch_*.zip`)

기본 협업 방식은 **3절의 GitHub 자율 반영·머지 + `tasks/` 쪽지** 입니다. 아래 절차는 오프라인 환경에서 수동 zip 패치를 전달받았을 때만 예외적으로 사용합니다.

- **작업 폴더 위치(2026-11 변경)**: 최상위 폴더는 `C:\Users\<계정>\OneDrive - 대청중학교\ai`이고, 한걸음 수학 자료와 패치 zip은 그 안의 `한걸음 수학` 폴더에서 찾아요. 없으면 `~/Downloads/`도 확인해요.

1. `git pull origin main`으로 최신 상태를 맞춘 뒤, 파일명의 `<작업요약>`으로 새 브랜치(`feat/<작업요약>`)를 만듭니다.
2. 압축 안의 `HANDOFF.md`를 먼저 읽고, 거기 적힌 파일들만 저장소에 반영합니다(`HANDOFF.md`는 커밋하지 않고 삭제).
3. 반영 후 `node tests/verify.mjs`를 실행해 통과하면 `HANDOFF.md`의 추천 메시지로 커밋하고 푸시합니다.
4. 충돌이나 테스트 실패가 나면 강제로 덮어쓰지 말고 원인만 요약해서 알려 줍니다.

## 5. 교과서 참고

교과서(지학사 2022 개정 중학교 수학 1)와 교과서 문제 꼬리표는 **선생님 컴퓨터에만** 있어요(선생님 결정 2026-12-12). 저작권 자료라서 저장소와 프로젝트 폴더에는 넣지 않아요. 위치는 선생님 작업 폴더(4절의 `ai` 폴더) 안 `ai\00_교과서_참고자료\`예요(선생님 2026-12-12). 클라우드 AI는 직접 못 읽으니, 필요한 쪽은 선생님께 요약이나 해당 부분을 부탁드려요. 예전 사본의 짜임은 아래와 같아요.
- `INDEX.md`: 단원별 쪽 번호 목차 (PDF 쪽 = 교과서 쪽). 먼저 이걸 보고 필요한 쪽만 읽어요.
- `수학1_본문_텍스트.txt`: 쪽마다 `===== p.194 =====` 표시가 있는 본문 텍스트.
- Antigravity는 로컬 작업 폴더의 교과서 PDF를 참고해 핵심 문항·조건만 요약한 스펙 문서를 `docs/specs/Txx-*.md`에 올립니다(원문 텍스트 복붙·커밋 금지).

## 6. SVG 도형 표기 표준

- **화면 구성 규칙 15가지 · 공통 그림 규칙 · 부엉 쌤 그림극 규칙**은 설계지침 `docs/design/한걸음수학-설계-제작-규칙-총정리.md` 1-6 · 1-7 나 · 2-1 다에만 있어요(옮겨 적지 않기, 선생님 결정 2026-12-12). 엔진 쓰는 법은 `docs/AGENT-ONBOARDING.md` 4-3 · 4-6절. 아래는 코드 규격만이에요.

- **호의 길이 치수선 (교과서식 `arcDim` 표준 — 전 차시 공통)**:
  - 점선(`stroke-dasharray`, 구 `lenBowD`) 사용 금지.
  - 구성: 반지름 연장선 2개(`R` → `R+32~34`, `stroke-width="1.5"`) + 동심 실선 치수 호(`rd = R+24~26`, `stroke-width="1.5"`, `stroke-linecap="round"`) + 연장선에 맞닿는 양끝 스텔스 화살표(`L=9.2, W=3.1, N=7.0`) + 라벨 중앙 여백(일반각 `span/2 > gapDeg + tipDeg + 2.5`일 때 호 가운데를 비워 `pol(C, rd, mid)`에 배치, 좁은 각은 연속 호 바깥 `pol(C, rd+18, mid)`에 배치) + 단독 미지수 `x` 이탤릭(`Times New Roman, serif`).
  - 참조 구현: `lessons/cent/parts.js` · `js/06c-unit-circle.js`의 `arcDim(C, R, a0, a1, label, opt)`. 앞으로 `sector` 등 다른 차시·문항에서 호의 길이를 그릴 때도 동일 함수·규격을 재사용합니다.
- **공통 SVG 원칙 요약**:
  - 색: 주황(`#bf5500`, T199) = 구할 것(묻는 것), 파랑(`#2a4d9e`) = 주어진 것, 잉크(`#1d2640`) = 기본 도형. 새 코드는 `HG_UI.C.ask`·`.given`·`.ink`, CSS는 `var(--ask)`·`var(--accent)`·`var(--ink)`로 써요(T80).
  - 문제 SVG(`quiz: true`)에는 정답 해설 라벨 금지, 원호 `sweep-flag` 방향과 라벨 겹침은 브라우저에서 육안 확인.
  - 수학 기호(호 `⌒`)는 글꼴/CSS 대신 SVG(`arcSymHTML` / `<span class="arc-sym">`) 사용.
