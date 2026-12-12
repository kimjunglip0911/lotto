'use client';

import { parseComboStrategyRank } from '@/app/recommend/logic/combo/orderSets';
import { lookupForSlot, type WinLookups } from '@/app/recommend/logic/combo/winLookup';
import type { GeneratedSet } from '@/app/recommend/types/generatedSet';
import { SetRankTable } from '@/app/recommend/ui/result/SetRankTable';

/** 생성된 추천 세트 목록(구간·순위·번호 표) */

type Props = {
  sets: GeneratedSet[];
  rankLookup: WinLookups;
};

export const SetList = ({ sets, rankLookup }: Props) => {
  if (sets.length === 0) return null;
  return (
    <div className="pt-1 space-y-3">
      <p className="text-slate-100 font-semibold">생성된 추천 세트</p>
      <p className="text-[11px] text-slate-500">
        각 기간에서 자리별 1~10등을 순서대로 사용합니다.
        이미 쓴 번호면 그 자리만 다음 등수로 넘기고, 10등 다음은 1등부터 다시 갑니다.
        표의 순위는 현재 기간 기준이며, 번호는 1구~6구 순서입니다.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {sets.map((set, index) => (
          <SetRankTable
            key={`${set.method}-${set.num1}-${set.num2}-${index}`}
            set={set}
            index={index}
            rankLookup={lookupForSlot(rankLookup, parseComboStrategyRank(set.strategy))}
          />
        ))}
      </div>
    </div>
  );
};
