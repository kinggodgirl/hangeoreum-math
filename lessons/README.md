# lessons/ — 차시 폴더 (T77부터, 시범: cent)

차시 하나 = 폴더 하나. 같은 차시만 고치는 작업은 이 폴더만 열면 돼요.

| 파일 | 담는 것 | 언제 고치나 |
| :--- | :--- | :--- |
| `content.js` | **글**: 부엉 쌤 장면 말·확인 질문, 맞을까? 아닐까?, 따라 풀기, 대표 예제, 빠른 구별 문구, 핵심 정리, 전략표, 복합 이름 + `HG_TRACKS.register` | 문구·순서·정답·보기를 바꿀 때 (대부분의 수정) |
| `parts.js` | **동작**: SVG 그림 함수, 부엉극장 조작 그림(`play…`), 복합 문제 생성기. `window.HG_LES.<차시>`로 content.js에 내줘요 | 그림 모양·조작 방식·생성되는 문제를 바꿀 때 |
| `check.mjs` | **이 차시 자기 검사**: 정답이 보기에 있는지, 그림이 그려지는지 등. `node tests/verify.mjs`가 저절로 돌려요 | 이 차시에만 있는 규칙을 지키고 싶을 때 |

- 불러오는 순서: `js/00-manifest.js`의 `scripts`에 `parts.js` → `content.js`, `lessons`에 `{ track: content.js, parts: parts.js, gen: … }`.
- 두 파일 모두 `(() => { … })()`로 감싸요(공용 이름을 만들지 않아요).
- 글(`content.js`)에는 설계 용어(비사례·역산·오개념·쌍둥이·Step·스키마)를 쓰지 않아요(자동 검사 `tests/checks/06-student-words.mjs`).
- 숫자를 바꾸면 바로 옆 그림(`fig: … ctTwoSec({a:40, …})`)의 숫자도 같이 바꿔요.
- 다른 차시를 옮길 때: 차시 파일에서 글 블록(장면·문항 배열·register)만 `content.js`로, 나머지는 `parts.js`로. 옮긴 뒤 화면 HTML이 예전과 같은지 비교해요(T77 인계 참고).
