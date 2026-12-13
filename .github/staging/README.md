# 시범 사이트 (T232)

- 본 사이트(학생용): `https://kinggodgirl.github.io/hangeoreum-math/` ← `main` 갈래
- 시범 사이트(선생님 확인용): `https://kinggodgirl.github.io/hangeoreum-math/test/` ← `test` 갈래

`.github/workflows/pages.yml`이 `main`이나 `test`에 무엇이 들어올 때마다 두 갈래를 함께 올려요.
(GitHub 설정 → Pages → Source가 **GitHub Actions**여야 해요.)

시범 사이트는 올릴 때만 이렇게 바뀌어요(저장소 파일은 그대로).
- `config.js`의 서버 주소를 비워 **체험 모드**: 진짜 서버(Supabase)에 연결하지 않아요. 학생 기록을 읽지도 쓰지도 않아요.
- `staging-head.js`: 브라우저 저장 칸 이름 앞에 `hgtest:`를 붙여 본 사이트 기록과 섞이지 않게.
- `staging-tail.js`: 맨 위 보라 줄과 '시범' 표시, 테스트 계정 1-20-50은 아무 비밀번호로 로그인(체험용 가짜 서버에 없으면 만들어요). 교사 화면 체험 비밀번호는 `demo1234`.
- `main`에 새로 들어온 것은 `test`에 저절로 합쳐요(겹쳐서 못 합치면 그 실행만 건너뛰고 Actions에 경고).
