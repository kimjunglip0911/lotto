import { useMemo } from 'react';
import { TOP_BAND_RANK } from '../../constants/topRank';
import { rankPositionBandRows } from '../../logic/rankPositionBands';
import { takeTopRanks } from '../../logic/topRanks';
import type { ComboWinView } from '../../types';
import { BandHead } from './bandHead';
import { PositionBandRows } from './positionBand/PositionBandRows';

type Props = Omit<ComboWinView, 'key'>;

/** 기간별 주6 자리 번호대 비율. 화면은 10등까지 보여 준다. */
export function PositionBandProbabilityTable({ label, windowSize, totalDraws, rows }: Props) {
  const rankedRows = useMemo(() => takeTopRanks(rankPositionBandRows(rows)), [rows]);

  return (
    <section className="min-w-0 rounded-2xl border border-card-border/30 bg-card-bg/60 p-4 space-y-3">
      <div>
        <h3 className="text-xl font-semibold text-white">구간별 번호 확률 · {label}</h3>
        <p className="text-xs text-slate-400 mt-1">
          최근 {windowSize}회 중 저장된 회차의 본번호 6개만 집계합니다. 보너스는 제외합니다.
          자리별로 1~45번의 출현 비율을 계산해 {TOP_BAND_RANK}등까지 표시합니다.
        </p>
      </div>
      <p className="text-[11px] text-slate-500">집계 회차 {totalDraws.toLocaleString()}건</p>
      {totalDraws === 0 ? (
        <p className="text-sm text-slate-300">집계할 당첨 이력이 없습니다.</p>
      ) : (
        <div className="overflow-x-auto overflow-y-auto max-h-[60vh] rounded-lg border border-card-border/20">
          <table className="w-full whitespace-nowrap text-xs text-left border-collapse">
            <BandHead />
            <tbody>
              <PositionBandRows rows={rankedRows} />
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
