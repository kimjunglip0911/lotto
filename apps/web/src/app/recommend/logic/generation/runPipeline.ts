import { fetchGenerationInputs } from '@/app/recommend/logic/generation/fetchInputs';
import { buildGenArgs } from '@/app/recommend/logic/generation/buildGenArgs';
import { finishGeneration } from '@/app/recommend/logic/generation/finishGen';
import { assertSetsNonEmpty } from '@/app/recommend/logic/generation/validateGenSets';
import { generateCombinationBasedSets } from '@/app/recommend/logic/combo';
import type {
  GenerationPhaseHandlers,
  GenerationPipelineResult,
} from '@/app/recommend/types/generationHook';

/** 30세트 생성·저장 파이프라인(React 상태 없음) */

export const runRecommendGeneration = async (
  apiUrl: string,
  selectedDraw: number,
  phases?: GenerationPhaseHandlers,
): Promise<GenerationPipelineResult> => {
  const { fullHistory, comboRows } = await fetchGenerationInputs(apiUrl);
  const args = buildGenArgs(fullHistory, selectedDraw);
  const { sets, summaryLines, warning } = await generateCombinationBasedSets(
    comboRows,
    args.numberPool,
    selectedDraw,
    {
      pastWinningKeys: args.pastWinningKeys,
      appearHist: fullHistory,
    },
  );
  assertSetsNonEmpty(sets, summaryLines);
  phases?.onSummaryReady?.(summaryLines);
  phases?.onSaving?.();
  return finishGeneration({
    apiUrl,
    selectedDraw,
    excludedNumbers: args.excludedNumbers,
    sets,
    summaryLines,
    warning,
  });
};
