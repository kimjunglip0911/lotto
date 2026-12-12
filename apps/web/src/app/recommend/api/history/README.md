# history API 모듈

## 목적

- 최신 회차까지 전체 당첨 이력을 조회하는 공용 함수를 제공한다.
- 추천 생성과 순위 표시에서는 이 전체 조회 대신 `@/lib/accu-nums/api`의 `fetchWinningNumbersRange`에 기준 회차를 넘겨 직전 이력만 요청한다.
- 조회 책임을 `fetchDraws.ts`, `fetchRange.ts`, `winningHistory.ts`로 나눠 유지보수를 쉽게 만든다.

## 실행 방법

- 상위 코드에서 `fetchWinningFullHistory(apiUrl)`를 호출한다.
- 내부 동작 순서
  - `fetchDraws.ts`: accu-nums API로 회차 목록 조회 후 숫자 회차만 정제
  - `winningHistory.ts`: 빈 회차 여부 판단 및 최신 회차 계산
  - `fetchRange.ts`: `latest + 1` 상한 규칙으로 범위 조회 후 행 검증

## 환경 변수

- 이 모듈은 직접 환경 변수를 읽지 않는다.
- 호출부에서 전달한 `apiUrl`을 사용해 서버 주소를 결정한다.

## 주의사항

- 회차 목록 응답이 배열이 아니면 즉시 예외를 던진다.
- 범위 조회 응답이 배열이 아니면 즉시 예외를 던진다.
- 회차 목록이 비어 있으면 범위 조회를 하지 않고 `[]`를 반환한다.
- 범위 조회는 `draw_no` 상한이 미포함이므로 `latest + 1`을 사용해야 최신 회차가 포함된다.
