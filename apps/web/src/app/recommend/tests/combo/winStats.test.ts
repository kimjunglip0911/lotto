import { describe, expect, it } from 'vitest';
import { FULL_LOTTO_POOL } from '@/app/recommend/constants/lottoPool';
import { rankAtPosition } from '@/app/recommend/helpers/positionRankLookup';
import { startGen } from '@/app/recommend/logic/combo/genStart';
import { lookupForSlot, lookupsFromHist } from '@/app/recommend/logic/combo/winLookup';

const row = (draw: number, first: number) => ({
  draw_no: draw, num1: first, num2: 10, num3: 20, num4: 30, num5: 40, num6: 45, bonus_num: 9,
});

describe('기간별 생성과 표시 순위', () => {
  it('기준 회차 직전 78·104·130회의 1구 1등이 각각 1·2·3번이다', () => {
    // 최신 78회는 1번 우세, 앞선 26회씩에는 2번과 3번, 그 이전은 4번만 나온다.
    const counts = [[1, 35], [2, 16], [3, 27], [2, 26], [3, 26], [4, 60]];
    const prior = counts.flatMap(([n, count]) => Array<number>(count).fill(n))
      .map((n, i) => row(190 - i, n));
    const future = Array.from({ length: 80 }, (_, i) => row(191 + i, 5));
    const result = startGen([], FULL_LOTTO_POOL, 191, { appearHist: [...prior, ...future] });
    if ('result' in result) throw new Error('생성 입력 없음');
    const ranks = lookupsFromHist(prior);
    for (const [slot, num] of [[1, 1], [11, 2], [21, 3]]) {
      expect(result.ctx.targetsByRank.get(slot)?.[0]).toBe(num - 1);
      expect(rankAtPosition(lookupForSlot(ranks, slot), 1, num)).toBe(1);
    }
    const text = result.lines.join(' ');
    expect(text).toContain('1년 6개월(78회)');
    expect(text).toContain('2년(104회)');
    expect(text).toContain('2년 6개월(130회)');
  });

  it('직전 이력이 비어 있으면 전체 저장본으로 대체하지 않는다', () => {
    const stored = Array.from({ length: 6 }, (_, i) => ({
      position: i + 1, bandLabel: String(i + 1), drawCount: 200, percentage: 100,
    }));
    const result = startGen(stored, FULL_LOTTO_POOL, 1, { appearHist: [] });
    expect('result' in result && result.result.sets).toEqual([]);
  });

  it('표본이 빠졌거나 기준 회차 이후의 번호가 섞인 입력은 거부한다', () => {
    const past = [row(1, 1)];
    for (const bad of [[], [row(2, 2)], [row(3, 3)]]) {
      const samples = { '18m': past, '24m': bad, '30m': past };
      const result = startGen([], FULL_LOTTO_POOL, 2, { samples });
      expect('result' in result && result.result.sets).toEqual([]);
    }
  });
});
