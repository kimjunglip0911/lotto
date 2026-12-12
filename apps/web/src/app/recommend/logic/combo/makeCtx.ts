import { mapWindows } from '@/lib/statsWindow';
import { rankPositionBandRows } from '@/app/combination/logic/rankPositionBands';
import { COMBO_RANK_SLOT_ORDER } from '@/app/recommend/constants/comboSlots';
import { buildPoolByBand, buildHistCounts } from '@/app/recommend/logic/repair';
import {
  buildPositionDrawCountLookup,
  buildPositionRankLookup,
} from '@/app/recommend/helpers/positionRankLookup';
import type { FillCtx } from '@/app/recommend/logic/combo/fillCtx';
import type { flatsOrStored } from './winFlats';

type CtxArgs = ReturnType<typeof flatsOrStored> & {
  poolSorted: readonly number[];
  minSum: number;
  maxSum: number;
  targetsByRank: Map<number, number[]>;
  laddersByRank: Map<number, number[][]>;
  referenceDrawNo: number;
  repairYieldEvery: number;
  pastWinningKeys: ReadonlySet<string>;
};

export const makeFillCtx = (args: CtxArgs): FillCtx => {
  const usage = new Map<number, number>();
  for (const n of args.poolSorted) usage.set(n, 0);
  return {
    poolByBand: buildPoolByBand([...args.poolSorted]),
    minSum: args.minSum,
    maxSum: args.maxSum,
    targetsByRank: args.targetsByRank,
    laddersByRank: args.laddersByRank,
    usedKeys: new Set<string>(),
    usage,
    innerSlotUsage: new Map<string, number>(),
    stats: mapWindows(({ key }) => {
      const ranked = rankPositionBandRows(args.flats[key]);
      return {
        histCounts: buildHistCounts(args.samples?.[key] ?? [], args.referenceDrawNo),
        positionRankLookup: buildPositionRankLookup(ranked),
        positionDrawCountLookup: buildPositionDrawCountLookup(ranked),
      };
    }),
    repairYieldEvery: args.repairYieldEvery,
    profileSlots: Array.from({ length: COMBO_RANK_SLOT_ORDER.length }, () => null),
    pastWinningKeys: args.pastWinningKeys,
  };
};
