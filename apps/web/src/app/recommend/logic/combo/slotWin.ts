import { TOP_BAND_RANK } from '@/app/combination/constants/topRank';
import type { ComboWinKey } from '@/app/combination/types/window';
import { WINDOWS } from '@/lib/statsWindow';

/** 조합 분석의 표 순서대로 10세트씩 배정한다. */
export const slotWinKey = (slotRank: number): ComboWinKey =>
  (WINDOWS[Math.floor((slotRank - 1) / TOP_BAND_RANK)] ?? WINDOWS[2]).key;

export const slotBandRank = (slotRank: number): number =>
  ((slotRank - 1) % TOP_BAND_RANK) + 1;

export const SLOT_TEXT = WINDOWS.map(({ label, windowSize }, i) => {
  const start = i * TOP_BAND_RANK;
  return `${start + 1}~${start + TOP_BAND_RANK}세트: ${label}(${windowSize}회)`;
}).join(' · ');
