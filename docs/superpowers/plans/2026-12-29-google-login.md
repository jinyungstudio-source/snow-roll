# Google Login Implementation Plan

**Goal:** 구글 로그인하면 기록이 계정에 저장되고, 화면의 점수·배율이 다시 들어와도 남는다.

**Architecture:** 고르는 규칙은 순수 함수(`record.js`), 파이어베이스 로그인·저장은 `account.js`, 화면 연결은 `game.js`.

**Spec:** docs/superpowers/specs/2026-12-29-google-login-design.md

## Global Constraints
- Chrome 64 문법(`npm run build`), flex `gap`·CSS `inset` 금지.
- 아티팩트 안에서는 로그인 UI를 숨긴다.
- main에는 콘솔 설정 뒤에 올린다.

## Review Focus
- 계정 기록을 읽기 전에는 계정에 쓰지 않는다(빈 기록으로 덮어쓰기 방지).
- 다른 계정의 기기 기록은 합치지 않는다.
- 로그인한 채 지운 기록이 다른 기기에서 되살아나지 않는다.
- 로그인한 사람이 "같이 굴리기"를 해도 로그아웃되지 않는다.
- 깨진 계정 기록은 무시한다.

## Task 1: record.js (test/record.test.mjs)
- `parseRecord(str) -> object|null`
- `newer(a, b) -> boolean`: `wiped`가 큰 쪽, 같으면 `total`이 큰 쪽.
- `pickRecord(local, cloud, uid) -> 'local'|'cloud'|'blank'`: `local.uid`가 다른 계정이면 cloud(없으면 blank).
- [ ] 실패하는 테스트 → 구현 → `node --test` 통과 → 커밋

## Task 2: account.js, net.js, game.js, index.html, database.rules.json
- `net.js`: `export firebase() -> {auth, db}`, 익명 로그인 전에 `auth.authStateReady()`.
- `account.js`: `createAccount({read, apply, onUser}) -> {signIn(), signOut(), save()}`, 저장 위치 `saves/<uid>`(JSON 문자열, 트랜잭션).
- 규칙: 본인 + 구글 로그인만 읽기·쓰기, 2000자 미만 문자열.
- [ ] 에뮬레이터 브라우저 테스트(점수 유지, 로그인, 저장, 다른 기기 불러오기, 지우기, 같이 굴리기) → 빌드 → `?v=10`, README → 커밋
