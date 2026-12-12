import type { WindowSpec } from '@/lib/statsWindow';
import type { PositionBandDistributionRow } from './distribution';

export type ComboWinKey = WindowSpec['key'];

/** windowSize는 기간 상한, totalDraws는 실제 표본 수. */
export type ComboWinView = WindowSpec & {
  totalDraws: number;
  rows: PositionBandDistributionRow[];
};
