import { describe, expect, it } from 'vitest';
import { slotBandRank, slotWinKey } from '@/app/recommend/logic/combo/slotWin';

describe('slotWinKey / slotBandRank', () => {
  it.each([
    [1, '18m'],
    [11, '24m'],
    [21, '30m'],
  ] as const)('%i세트부터 10개는 %s의 1~10등을 쓴다', (start, key) => {
    for (let i = 0; i < 10; i++) {
      expect(slotWinKey(start + i)).toBe(key);
      expect(slotBandRank(start + i)).toBe(i + 1);
    }
  });
});
