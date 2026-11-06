import { describe, expect, it } from 'vitest';
import { sliceLatestStatsHistory } from '@/lib/pickStatsHistory';
import { EQUAL_WINDOW } from '../constants/window';
import { buildEqualExclude } from '../logic/buildExclude';
import { buildEqualBuckets } from '../logic/buildBuckets';
import { draw } from './fixtures';

describe('equal window slice', () => {
  it('최근 EQUAL_WINDOW회만 집계에 반영한다', () => {
    const rows = [
      draw(1, [40, 41, 42, 43, 44, 45], 39),
      draw(2, [1, 2, 3, 4, 5, 6], 7),
      draw(3, [1, 2, 3, 4, 5, 6], 7),
      draw(4, [1, 2, 3, 4, 5, 6], 7),
      draw(5, [1, 2, 3, 4, 5, 6], 7),
      draw(6, [1, 2, 3, 4, 5, 6], 7),
      draw(7, [1, 2, 3, 4, 5, 6], 7),
    ];
    const windowRows = sliceLatestStatsHistory(rows, EQUAL_WINDOW);
    const buckets = buildEqualBuckets(windowRows);
    expect(windowRows).toHaveLength(4);
    expect(buckets.zero).toContain(40);
    expect(buckets.threePlus).toContain(1);
  });

  it('6회 안이어도 최근 4회 밖 2회 출현은 제외하지 않는다', () => {
    const rows = [
      draw(1, [30, 31, 32, 33, 34, 35], 36),
      draw(2, [30, 31, 32, 33, 34, 35], 36),
      draw(3, [10, 11, 12, 13, 14, 15], 16),
      draw(4, [10, 11, 12, 13, 14, 15], 16),
      draw(5, [1, 2, 3, 4, 5, 6], 7),
      draw(6, [1, 2, 3, 4, 5, 6], 7),
      draw(7, [20, 21, 22, 23, 24, 25], 26),
      draw(8, [20, 21, 22, 23, 24, 25], 26),
    ];
    const windowRows = sliceLatestStatsHistory(rows, EQUAL_WINDOW);
    const excluded = buildEqualExclude(windowRows);
    expect(windowRows).toHaveLength(4);
    expect(excluded).toEqual(expect.arrayContaining([20, 26]));
    expect(excluded).not.toContain(10);
    expect(excluded).not.toContain(16);
  });
});
