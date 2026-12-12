/** 일반 이력 조회의 기본 크기와 상한 없는 조회. */
export const STATS_WINDOW_DRAWS = 13;
export const STATS_WINDOW_ALL = Number.POSITIVE_INFINITY;

/** 조합 분석 표와 추천 세트 묶음의 공통 순서. 1년은 52회로 계산한다. */
export const WINDOWS = [
  { key: '18m', label: '1년 6개월', windowSize: 78 },
  { key: '24m', label: '2년', windowSize: 104 },
  { key: '30m', label: '2년 6개월', windowSize: 130 },
] as const;

export type WindowSpec = (typeof WINDOWS)[number];
export type WinMap<T> = Record<WindowSpec['key'], T>;

/** 같은 기간 키를 사용해 생성용 통계와 표시용 순위표를 만든다. */
export const mapWindows = <T>(make: (win: WindowSpec) => T): WinMap<T> => {
  const pairs = WINDOWS.map((win) => [win.key, make(win)] as const);
  return Object.fromEntries(pairs) as WinMap<T>;
};
