# 눈 굴리기

**바로 하기: https://jinyungstudio-source.github.io/snow-roll/**

눈덩이가 되어 겨울 눈밭을 굴러다니는 3D 웹 게임.

- **혼자 굴리기:** 굴릴수록 커지고, 커지면 나무도 넘깁니다. 부딪히지 않고 굴리면 점수 배율이 최대 ×5까지 오릅니다. 산과 얼어붙은 강, 크리스마스 마을을 지나며 드물게 나타나는 것 여덟 가지를 찾습니다. 기록과 점수, 위치는 브라우저에 저장돼 이어지고, 구글로 로그인하면 계정에도 저장돼 다른 기기에서 이어집니다.
- **같이 굴리기:** 모두의 눈밭에서 접속한 사람들과 만나거나, 방을 만들어 링크로 친구만 부릅니다. 한 눈밭에 최대 8명입니다. 시간 제한 없이 아무 때나 들어오고 나갑니다. 상대에게 세게 들이받으면 점수의 10%(1등이면 20%)를 뺏습니다. 첫 화면에는 이번 주에 점수를 가장 많이 모은 세 사람이 🥇🥈🥉로 나오고, 한국 시간 월요일 0시에 새로 시작합니다. 위에 점수 순위, 오른쪽에 친구 위치가 나옵니다.
- **조작:** WASD·방향키 굴리기, Space 점프, 마우스 드래그 화면 회전, Esc 멈춤, M 소리. 터치는 왼쪽을 끌어 굴리고 오른쪽을 끌어 화면을 돌립니다.

## 개발

```
npm install
npm run build
```

`game.js`(게임)와 `net.js`(서버 연결)를 고치고 빌드하면 페이지가 쓰는 `game.bundle.js`가 만들어집니다. 배포할 때 `index.html`의 `?v=` 숫자를 올립니다. 오래된 태블릿을 위해 Chrome 64 문법으로 변환하므로 새 API(`.at()`, `replaceAll` 등)와 CSS `inset`, flex `gap`은 쓰지 않습니다.

같이 굴리기는 파이어베이스 실시간 데이터베이스와 익명 로그인을 씁니다. 구글 로그인 기록은 `account.js`가 `saves/<uid>`에 둡니다. 콘솔에서 Authentication의 Google 로그인을 켜고 승인된 도메인에 `jinyungstudio-source.github.io`를 넣어야 동작합니다. 기록 고르기 규칙은 `node --test test/record.test.mjs`로 시험합니다. 웹 설정은 `firebase-config.js`에, 접근 규칙은 `database.rules.json`에 있고 `firebase deploy --only auth,database`로 올립니다. 내 컴퓨터에서는 `firebase emulators:start --project demo-snow`를 켜고 주소에 `?emu`를 붙이면 실제 서버 없이 시험할 수 있습니다.
