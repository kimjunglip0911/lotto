import { expect, it } from 'vitest';
import { FULL_LOTTO_POOL } from '@/app/recommend/constants/lottoPool';
import { tryFillOneSlot } from '@/app/recommend/logic/combo/fillOne';
import { startGen } from '@/app/recommend/logic/combo/genStart';

it('1등 조합이 중복이면 각 기간에서 출현 횟수가 가장 적은 자리를 교체한다', async () => {
  // 같은 1등 조합에서 78회는 1구, 104회는 2구, 130회는 3구의 출현 횟수가 가장 작다.
  const hist = Array.from({ length: 160 }, (_, i) => ({
    draw_no: 160 - i,
    num1: i < 30 || i >= 130 ? 2 : 1,
    num2: i < 20 || (i >= 78 && i < 104) ? 11 : 10,
    num3: i < 15 || (i >= 94 && i < 130) ? 21 : 20,
    num4: 30,
    num5: 40,
    num6: 45,
    bonus_num: 9,
  }));
  const gen = startGen([], FULL_LOTTO_POOL, 161, {
    appearHist: hist,
    pastWinningKeys: new Set(['1,10,20,30,40,45']),
    repairYieldEvery: 0,
  });
  if ('result' in gen) throw new Error('생성 입력 없음');
  for (const slot of [0, 10, 20]) expect(await tryFillOneSlot(gen.ctx, slot)).toBe(true);
  const sets = gen.ctx.profileSlots;
  expect(sets[0]).toMatchObject({ num1: 2, num2: 10, num3: 20 });
  expect(sets[10]).toMatchObject({ num1: 1, num2: 11, num3: 20 });
  expect(sets[20]).toMatchObject({ num1: 1, num2: 10, num3: 21 });
});
