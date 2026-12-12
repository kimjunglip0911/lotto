import type { WinningNumberRow } from '@/lib/accu-nums/types';
import { winSamples } from '@/lib/pickStatsHistory';
import { WINDOWS } from '@/lib/statsWindow';
import type { ComboWinView } from '../types/window';
import { buildPositionBandDistribution } from './buildPositionBandDistribution';

/** 최신 당첨 이력을 추천과 같은 기간 순서로 집계한다. */
export const toWindows = (winners: readonly WinningNumberRow[]): ComboWinView[] => {
  const samples = winSamples(winners);
  return WINDOWS.map((win) => ({
    ...win,
    ...buildPositionBandDistribution(samples[win.key]),
  }));
};
