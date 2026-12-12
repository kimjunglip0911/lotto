import { describe, expect, it } from 'vitest';
import type { WinningNumberRow } from '@/lib/accu-nums/types';
import { toWindows } from '../logic/windows';
import type { ComboWinView } from '../types/window';

const row = (drawNo: number, num1: number): WinningNumberRow => ({
  draw_no: drawNo,
  num1,
  num2: 3,
  num3: 4,
  num4: 5,
  num5: 6,
  num6: 7,
  bonus_num: 8,
});

const pos1 = (view: ComboWinView, label: string): number =>
  view.rows.find((r) => r.position === 1 && r.bandLabel === label)?.drawCount ?? -1;

describe('toWindows', () => {
  it('입력 순서와 무관하게 최근 78·104·130회만 집계한다', () => {
    const draws = Array.from({ length: 200 }, (_, i) => row(200 - i, i < 78 ? 1 : 2));
    const views = toWindows(draws);
    expect(views.map((v) => v.key)).toEqual(['18m', '24m', '30m']);
    expect(views.map((v) => v.label)).toEqual(['1년 6개월', '2년', '2년 6개월']);
    expect(views.map((v) => v.windowSize)).toEqual([78, 104, 130]);
    expect(views.map((v) => v.totalDraws)).toEqual([78, 104, 130]);
    expect(views.map((v) => pos1(v, '2'))).toEqual([0, 26, 52]);
    expect(views.every((v) => v.rows.length === 270)).toBe(true);
  });

  it('이력이 부족한 기간만 실제 회차 수로 집계한다', () => {
    const views = toWindows(Array.from({ length: 90 }, (_, i) => row(i + 1, 1)));
    expect(views.map((v) => v.totalDraws)).toEqual([78, 90, 90]);
    expect(views.map((v) => pos1(v, '1'))).toEqual([78, 90, 90]);
  });

  it('이력이 없으면 세 구간 모두 빈 집계다', () => {
    const views = toWindows([]);
    expect(views).toHaveLength(3);
    expect(views.every((v) => v.totalDraws === 0 && v.rows.length === 0)).toBe(true);
  });
});
