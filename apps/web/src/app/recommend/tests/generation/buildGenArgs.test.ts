import { describe, expect, it } from 'vitest';
import type { WinningNumberRow } from '@/lib/accu-nums/types';
import { buildGenArgs } from '@/app/recommend/logic/generation/buildGenArgs';

const mk = (
  draw_no: number,
  nums: [number, number, number, number, number, number],
  bonus_num: number,
): WinningNumberRow => ({
  draw_no,
  num1: nums[0],
  num2: nums[1],
  num3: nums[2],
  num4: nums[3],
  num5: nums[4],
  num6: nums[5],
  bonus_num,
});

describe('buildGenArgs pool', () => {
  it('최근 반복 번호도 1~45 풀에 남긴다', () => {
    const history = [
      mk(1, [1, 2, 3, 4, 5, 6], 7),
      mk(2, [1, 8, 9, 10, 11, 12], 7),
    ];
    const { excludedNumbers, numberPool } = buildGenArgs(history, 3);
    expect(excludedNumbers).toEqual([]);
    expect(numberPool).toHaveLength(45);
    expect(numberPool).toContain(1);
    expect(numberPool).toContain(7);
  });
});

describe('buildGenArgs band window', () => {
  it('기준 회차와 이후 기록을 빼고 세 기간을 자르되 과거 당첨 조합은 모두 보존한다', () => {
    const history = Array.from({ length: 170 }, (_, i) =>
      mk(i + 1, [i === 0 ? 1 : 2, 3, 4, 5, 6, 7], 8),
    );
    const args = buildGenArgs(history, 161);
    const samples = Object.values(args.bandWindowHistories);
    expect(samples.map((s) => s.length)).toEqual([78, 104, 130]);
    expect(samples.map((s) => s[0]?.draw_no)).toEqual([83, 57, 31]);
    expect(samples.every((s) => s.at(-1)?.draw_no === 160)).toBe(true);
    expect(args.pastWinningKeys.has('1,3,4,5,6,7')).toBe(true);
    expect('gapHistory' in args).toBe(false);
    expect('zeroPool' in args).toBe(false);
  });
});
