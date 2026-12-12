import { buildPositionBandDistribution } from '@/app/combination/logic/buildPositionBandDistribution';
import { rankPositionBandRows } from '@/app/combination/logic/rankPositionBands';
import {
  buildPositionRankLookup,
  type PositionRankLookup,
} from '@/app/recommend/helpers/positionRankLookup';
import { withSortedMains } from '@/app/recommend/logic/combo/sortMains';
import { slotWinKey } from '@/app/recommend/logic/combo/slotWin';
import type { WinningNumberRow } from '@/lib/accu-nums/types';
import { winSamples } from '@/lib/pickStatsHistory';
import { mapWindows, type WinMap } from '@/lib/statsWindow';

export type WinLookups = WinMap<PositionRankLookup>;

const EMPTY_LOOKUP: PositionRankLookup = new Map();

/** 세트 등수에 맞는 기간 순위표. 없으면 빈 표. */
export const lookupForSlot = (
  lookups: WinLookups | undefined,
  slotRank: number,
): PositionRankLookup => lookups?.[slotWinKey(slotRank)] ?? EMPTY_LOOKUP;

/** 기준 회차 이전 이력으로 세트 묶음별 순위표를 만든다. */
export const lookupsFromHist = (rows: readonly WinningNumberRow[]): WinLookups => {
  const samples = winSamples(rows);
  return mapWindows(({ key }) => {
    const flat = buildPositionBandDistribution(samples[key].map(withSortedMains));
    return buildPositionRankLookup(rankPositionBandRows(flat.rows));
  });
};
