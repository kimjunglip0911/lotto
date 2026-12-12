# 조합 분석 (combination)

## 목적

본번호 6개(보너스 제외)의 자리별 출현 비율을 **1년 6개월(78회)·2년(104회)·2년 6개월(130회)** 순서로 나란히 보여 줍니다. 각 자리의 10등까지 표시하고 이력이 부족하면 있는 회차만 집계합니다.

## 주요 파일

| 경로 | 역할 |
|:---|:---|
| `page.tsx` | 레이아웃·`Header`/`Sidebar`·`useCombinationAnalysisData`·`CombinationMain` 조립 |
| `ui/CombinationMain.tsx` | 로딩·에러·기간별 세 표 레이아웃 |
| `ui/table/` | 구간별 번호 확률 표 UI(자리별 10등) |
| `hooks/useCombinationAnalysisData.ts` | 마운트 시 저장본·기간 집계 GET |
| `api/loadStored.ts` | `/api/analysis/combination` 조회 |
| `@/lib/statsWindow.ts` · `@/lib/pickStatsHistory.ts` | 추천과 공유하는 기간 정의와 회차 선택 |
| `logic/windows.ts` | 최근 78·104·130회 집계 |
| `logic/topRanks.ts` | 화면용 10등 자르기 |
| `logic/rankPositionBands.ts` | 자리별 band 1등~꼴등 순위(추천과 공유) |
| `logic/eligibleBands.ts` | 추천 채택: 1%↑ 목록·자리별 1등 순환 |
| `logic/buildPositionBandDistribution.ts` | 구간별 분포 순수 함수(서버 재집계와 공유) |
| `logic/storedRows.ts` · `fromStored.ts` | 저장 행 매핑 |
| `constants/bandLabels.ts` | 번호대 라벨·폭 상수(1단위 45구간) |
| `types/index.ts` | 집계 행 타입 |
| `tests/` | 비율·순위·저장 매핑·1% 순환 테스트 |

## 로컬에서 확인

루트 `run.bat` 또는 `cd apps/web && npm run dev` 후 `http://localhost:1060/combination`으로 이동합니다. `apps/web/.env.local`의 `DATABASE_URL`이 필요합니다.
테스트는 `apps/web`에서 `npm run test -- src/app/combination/tests`로 실행합니다.

## 주의

- GET 응답의 `windows` 키는 `18m`, `24m`, `30m` 순서입니다. `windowSize`는 기간 상한, `totalDraws`는 실제 회차 수입니다.
- 표는 최신 회차까지, 추천은 선택한 회차 직전까지 집계합니다. 추천은 표 순서대로 각각 10세트를 만듭니다.
- `combo_pos_bands`의 전체 이력 집계는 호환용으로 최상위 `rows`에 남습니다. 세 표와 추천 순위에는 사용하지 않습니다.
- 추천번호확인에서 당첨번호를 저장하면 전체 이력을 다시 집계해 저장본을 덮어씁니다.
- GET 시 저장 테이블이 비어 있으면 서버가 `lotto_winners`로 한 번 채웁니다.
- 화면은 자리별 10등까지, 그 안의 0.x% 행도 보여 줍니다. 추천 생성만 1% 미만을 건너뜁니다.
- `recommend`가 `eligibleBands`·`rankPositionBands`·`numberToBand`를 import합니다.
