# 번호 추천 (`/recommend`)

## 목적

선택한 회차 **이전**의 당첨 본번호 6개로 자리별 순위를 계산합니다. 1~45 전체에서 기간별로 10세트씩, 총 30세트를 만들어 저장합니다.

| 세트 | 표본 | 키 | 시작 순위 |
|:---|:---|:---|:---|
| 1~10 | 1년 6개월(78회) | `18m` | 1~10등 |
| 11~20 | 2년(104회) | `24m` | 1~10등 |
| 21~30 | 2년 6개월(130회) | `30m` | 1~10등 |

`/combination`은 최신 이력까지 집계합니다. 과거 회차의 추천에는 해당 회차와 이후 기록이 포함되지 않습니다. 이력이 부족하면 각 기간에 있는 만큼만 사용하며, 이력이 없으면 저장하지 않습니다.

## 실행·환경 변수

- 개발: 루트 `run.bat` 또는 `cd apps/web && npm run dev` → `http://localhost:1060/recommend`
- `DATABASE_URL` — Supabase Session pooler (서버 전용)
- 검증: `apps/web`에서 `npm run test -- src/app/recommend/tests src/app/combination/tests`, `npm run typecheck`, `npm run lint`

## 주요 모듈

- `@/lib/statsWindow.ts` · `@/lib/pickStatsHistory.ts` — 조합 분석과 공유하는 기간 정의 및 표본 선택
- `logic/generation/fetchInputs.ts` · `buildGenArgs.ts` — 기준 회차로 `winning-numbers-range` 조회, 기간별 이력과 과거 당첨 조합 준비
- `logic/generation/runPipeline.ts` · `finishGen.ts` — 생성, 서버 저장, 응답 검증 및 결과 정렬
- `logic/combo/slotWin.ts` · `winFlats.ts` · `bandMaps.ts` — 세트별 기간과 시작 순위, 자리별 후보
- `logic/combo/generate.ts` · `fillRange.ts` · `findOneSet.ts` — 30개 슬롯을 채우고 중복 처리
- `logic/repair/sequentialPick.ts` — 1구부터 6구까지 순서대로 선택
- `hooks/usePositionRankLookup.ts` · `logic/combo/winLookup.ts` — 해당 기간으로 표시 순위 계산
- `ui/result/SetList.tsx` · `SetRankTable.tsx` — 세트별 구간·순위·번호 표

## 주의사항

- 출현 비율 1% 이상인 자리별 10등까지 사용합니다. 같은 세트에서 이미 쓴 번호면 그 자리만 다음 순위로 넘기고 10등 다음은 1등입니다.
- 과거 당첨 조합은 **130회보다 오래된 이력까지** 본번호 6개로 비교합니다. 같은 30세트 안의 중복도 차단합니다.
- 중복 시 해당 기간에서 자리별 출현 횟수가 적은 번호부터 하나씩 교체를 시도합니다. 빈 슬롯은 직전 세트까지 다시 시도할 수 있습니다.
- 최근 반복 번호도 후보이며 `excluded_numbers`는 빈 배열입니다. 홀짝·합계 필터와 번호당 3회 한도는 사용하지 않습니다.
- `strategy`는 `combo:rank1`~`combo:rank30`이며 저장 요청에는 `stats-window-18m-24m-30m`을 포함합니다.
- 화면은 현재 기간으로 순위를 표시합니다. 새 기준으로 번호를 바꾸려면 다시 생성해야 하며 저장 시 해당 회차의 기존 추천을 교체합니다.
- 추천 화면은 전체 세트를 보여 주고 홈(`/`)은 10세트 단위로 표시합니다. 이전 폴백 세트에는 `조합 폴백` 배지가 붙습니다.
