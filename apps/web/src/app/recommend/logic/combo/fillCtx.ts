import type { GeneratedSet } from '@/app/recommend/types/generatedSet';
import type { WinMap } from '@/lib/statsWindow';
import type {
  PositionDrawCountLookup,
  PositionRankLookup,
} from '@/app/recommend/helpers/positionRankLookup';

type WinStats = {
  histCounts: readonly number[];
  positionRankLookup: PositionRankLookup;
  positionDrawCountLookup: PositionDrawCountLookup;
};

/** 조합 중복과 사용량은 전체 세트가 공유하고, 순위와 출현 횟수만 기간별로 둔다. */
export type FillCtx = {
  poolByBand: ReadonlyMap<number, number[]>;
  minSum: number;
  maxSum: number;
  targetsByRank: Map<number, number[]>;
  laddersByRank: Map<number, number[][]>;
  usedKeys: Set<string>;
  usage: Map<number, number>;
  innerSlotUsage: Map<string, number>;
  stats: WinMap<WinStats>;
  repairYieldEvery: number;
  profileSlots: (GeneratedSet | null)[];
  pastWinningKeys: ReadonlySet<string>;
};
