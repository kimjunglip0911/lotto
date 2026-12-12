import { describe, expect, it } from 'vitest';
import { APPLIED_RULE_IDS } from '@/app/recommend/constants/generationRules';

describe('APPLIED_RULE_IDS', () => {
  it('저장 요청에 새 기간 규칙만 포함한다', () => {
    expect(APPLIED_RULE_IDS.filter((id) => id.startsWith('stats-window-'))).toEqual([
      'stats-window-18m-24m-30m',
    ]);
  });

  it('1~30은 자리대 규칙만 쓰고 간격·0회 ID는 없다', () => {
    expect(APPLIED_RULE_IDS).toContain('pos-band-ranks-1-10');
    expect(APPLIED_RULE_IDS).toContain('pos-band-pct-ge-1-wrap');
    expect(APPLIED_RULE_IDS.some((id) => id.startsWith('gap-'))).toBe(false);
    expect(APPLIED_RULE_IDS).not.toContain('equal-zero-ranks-18-20');
    expect(APPLIED_RULE_IDS).not.toContain('exclude-prev-draw-7');
  });
});
