import { buildPositionBandDistribution } from '@/app/combination/logic/buildPositionBandDistribution';
import type { PositionBandDistributionRow } from '@/app/combination/types';
import type { CombinationGenerationOptions } from './genTypes';
import { winSamples } from '@/lib/pickStatsHistory';
import { mapWindows, type WinMap } from '@/lib/statsWindow';

export type WinFlats = WinMap<readonly PositionBandDistributionRow[]>;

/** 이력을 전달하지 않은 이전 호출만 저장본을 쓴다. 빈 이력은 빈 집계로 둔다. */
export const flatsOrStored = (
  stored: readonly PositionBandDistributionRow[],
  options: CombinationGenerationOptions,
  refDraw: number,
) => {
  const hist = options.appearHist;
  const samples = options.samples ?? (hist && winSamples(hist, refDraw));
  const flats = mapWindows(({ key, windowSize }) => {
    if (!samples) return stored;
    const rows = samples[key];
    if (!rows?.length || rows.length > windowSize || rows.some((r) => r.draw_no >= refDraw)) {
      return [];
    }
    return buildPositionBandDistribution(rows).rows;
  });
  return { flats, samples };
};
