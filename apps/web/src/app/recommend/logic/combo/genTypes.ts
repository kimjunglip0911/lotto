import type { FillCtx } from '@/app/recommend/logic/combo/fillCtx';
import type { GeneratedSet } from '@/app/recommend/types/generatedSet';
import type { WinningNumberRow } from '@/lib/accu-nums/types';
import type { WinMap } from '@/lib/statsWindow';

export type StartGen =
  | { ctx: FillCtx; lines: string[] }
  | { result: CombinationGenerationResult };

export type CombinationGenerationResult = {
  sets: GeneratedSet[];
  summaryLines: string[];
  warning: string | null;
};

export type CombinationGenerationOptions = {
  repairYieldEvery?: number;
  pastWinningKeys?: ReadonlySet<string>;
} & (
  | { samples: WinMap<readonly WinningNumberRow[]>; appearHist?: never }
  | { samples?: never; appearHist?: readonly WinningNumberRow[] }
);
