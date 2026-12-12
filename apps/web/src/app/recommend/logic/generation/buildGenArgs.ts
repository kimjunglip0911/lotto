import { FULL_LOTTO_POOL } from '@/app/recommend/constants/lottoPool';
import { buildPastWinningKeys } from '@/app/recommend/logic/generation/pastWinKeys';
import { winSamples } from '@/lib/pickStatsHistory';
import type { WinningNumberRow } from '@/lib/accu-nums/types';

/** 이력·기준 회차로 생성 입력(표본·풀)을 만든다. 번호 풀은 1~45 전체다. */

export const buildGenArgs = (
  fullHistory: readonly WinningNumberRow[],
  selectedDraw: number,
) => ({
  bandWindowHistories: winSamples(fullHistory, selectedDraw),
  pastWinningKeys: buildPastWinningKeys(fullHistory, selectedDraw),
  excludedNumbers: [] as number[],
  numberPool: [...FULL_LOTTO_POOL],
});
