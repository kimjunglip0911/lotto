import { NUMBER_RANGE_MAX } from '@/lib/accu-nums/constants';
import { WINDOWS } from '@/lib/statsWindow';
import type { CombinationGenerationOptions, CombinationGenerationResult } from './genTypes';
import { SLOT_TEXT } from './slotWin';

export const uniquePool = (numberPool: readonly number[]) =>
  [...new Set(numberPool)].filter((n) => n >= 1 && n <= NUMBER_RANGE_MAX).sort((a, b) => a - b);

export const emptyResult = (
  summaryLines: string[],
  extra: string,
  warning: string,
): CombinationGenerationResult => ({
  sets: [],
  summaryLines: [...summaryLines, extra],
  warning,
});

export const bandRankSummary = (samples: CombinationGenerationOptions['samples']): string => {
  const short = samples && WINDOWS.some((w) => samples[w.key].length < w.windowSize);
  const counts = short ? WINDOWS.map((w) => `${samples[w.key].length}회`).join('·') : '';
  const note = counts ? ` (실제 표본: ${counts})` : '';
  return `자리대: ${samples ? SLOT_TEXT : '저장본'}${note} · 각 1~10등(1% 이상, 10등 다음은 1등)`;
};
