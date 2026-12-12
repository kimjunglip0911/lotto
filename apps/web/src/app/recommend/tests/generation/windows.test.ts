import { afterEach, expect, it, vi } from 'vitest';
import { runRecommendGeneration } from '@/app/recommend/logic/generation/runPipeline';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('선택 회차 직전 이력만 요청하고 새 기간 규칙으로 30세트를 저장한다', async () => {
  const rows = Array.from({ length: 90 }, (_, i) => {
    const n = (i % 30) + 1;
    return {
      draw_no: i + 1, num1: n, num2: n + 2, num3: n + 4, num4: n + 6,
      num5: n + 8, num6: n + 10, bonus_num: 45,
    };
  });
  const reads: string[] = [];
  vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
    if (init?.method === 'POST') {
      expect(url).toBe('/api/recommend/generate-and-save');
      const body = JSON.parse(String(init.body));
      expect(body.draw_no).toBe(91);
      expect(body.applied_rule_ids).toContain('stats-window-18m-24m-30m');
      return Response.json(body.sets);
    }
    reads.push(url);
    return Response.json(rows);
  });

  const result = await runRecommendGeneration('', 91);
  expect(reads).toEqual(['/api/analysis/accu-nums/winning-numbers-range?draw_no=91']);
  expect(result.orderedSets).toHaveLength(30);
  result.orderedSets.forEach((set, i) => {
    expect(set.strategy).toBe(`combo:rank${i + 1}`);
    expect(set.applied_rule_ids).toContain('stats-window-18m-24m-30m');
  });
  expect(result.summaryLines.join(' ')).toContain('실제 표본: 78회·90회·90회');
});
