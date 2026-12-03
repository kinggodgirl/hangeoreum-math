# lessons/ — 차시 폴더 (T77 시범 cent, T78 19차시 전부)

차시 하나 = 폴더 하나. 같은 차시만 고치는 작업은 이 폴더만 열면 돼요.

| 파일 | 담는 것 | 언제 고치나 |
| :--- | :--- | :--- |
| `content.js` | **글**: 부엉 쌤 장면 말·확인 질문, 맞을까? 아닐까?, 따라 풀기, 대표 예제, 빠른 구별 문구, 핵심 정리, 전략표, 복합 이름 + `HG_TRACKS.register` | 문구·순서·정답·보기를 바꿀 때 (대부분의 수정) |
| `parts.js` | **동작**: 이 차시에만 쓰는 SVG 그림 함수, 부엉극장 조작 그림(`play…`), 복합 문제 생성기. `window.HG_LES.<차시>`로 content.js에 내줘요(없는 차시도 있어요) | 그림 모양·조작 방식·생성되는 문제를 바꿀 때 |
| `../_단원/parts.js` | 단원 차시들이 **같이 쓰는** 그림·도우미(`_circle`·`_solid`·`_graph`). `window.HG_LES._단원` | 여러 차시 그림을 한꺼번에 바꿀 때(공용 파일: 한 번에 한 에이전트) |
| `check.mjs` | **이 차시 자기 검사**: 정답이 보기에 있는지, 그림이 그려지는지 등. `node tests/verify.mjs`가 저절로 돌려요 | 이 차시에만 있는 규칙을 지키고 싶을 때 |

- 불러오는 순서: `js/00-manifest.js`의 `scripts`에 `_단원/parts.js` → 차시마다 `parts.js` → `content.js`. `lessons`에 `{ track, parts, shared, gen }`.
- `check.mjs`는 지금 `cent`에만 있어요. 다른 차시는 `lessons/cent/check.mjs`를 복사하고 `LID`만 바꾸면 돼요.
- 두 파일 모두 `(() => { … })()`로 감싸요(공용 이름을 만들지 않아요).
- 글(`content.js`)에는 설계 용어(비사례·역산·오개념·쌍둥이·Step·스키마)를 쓰지 않아요(자동 검사 `tests/checks/06-student-words.mjs`).
- 숫자를 바꾸면 바로 옆 그림(`fig: … ctTwoSec({a:40, …})`)의 숫자도 같이 바꿔요.
- **부엉 쌤 장면 박자에 쓸 수 있는 칸**(`content.js`): `say` 말 · `hl` 강조할 곳 · `fig` 이 박자부터 바꿀 그림 · `exp` 표정 · `task:'키'` 직접 해 보기(해낼 때까지 안 넘어감) · `tag:{t, on, at}` 그림 옆 **이름표** · `big:true` **말로 이목 집중**. 3D 장면의 직접 해 보기는 장면에 `play:HG_PICK({…})`. 쓰는 규칙은 `AGENTS.md` 6절 '🦉 부엉극장 규칙', 자세한 방법은 `docs/AGENT-ONBOARDING.md` 4-3절.
- 새 차시를 만들 때: `lessons/<새 id>/content.js`(+ 필요하면 `parts.js`), 목록 `js/00-manifest.js`에 줄 추가. 차시 하나에만 쓰는 그림은 그 차시 `parts.js`에, 두 차시 이상이 쓰면 `_단원/parts.js`로 옮겨요.
