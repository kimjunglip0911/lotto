import { COMBO_RANK_SLOT_ORDER } from '@/app/recommend/constants/comboSlots';
import { buildBandLadderForRankCascade } from '@/app/recommend/logic/combo/buildLadder';
import { slotBandRank, slotWinKey } from '@/app/recommend/logic/combo/slotWin';
import type { WinFlats } from '@/app/recommend/logic/combo/winFlats';

/** 세트 묶음에 해당하는 기간에서만 1~10등 후보를 순환한다. */
export const buildRankLadders = (flats: WinFlats) => {
  const targetsByRank = new Map<number, number[]>();
  const laddersByRank = new Map<number, number[][]>();
  for (const slot of COMBO_RANK_SLOT_ORDER) {
    const flat = flats[slotWinKey(slot)];
    const bandRank = slotBandRank(slot);
    const ladder = buildBandLadderForRankCascade([flat], bandRank);
    if (!ladder) continue;
    targetsByRank.set(slot, ladder.map((rungs) => rungs[0]!));
    laddersByRank.set(slot, ladder);
  }
  return { targetsByRank, laddersByRank };
};
