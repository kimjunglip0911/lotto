import { generateAndSaveSets } from '@/app/recommend/api/recommend/generateSave';
import { APPLIED_RULE_IDS } from '@/app/recommend/constants/generationRules';
import { TARGET_SET_COUNT } from '@/app/recommend/constants/comboThresholds';
import { buildPayloadSets } from '@/app/recommend/helpers/genPayload';
import { buildSuccessStatusMessage } from '@/app/recommend/helpers/genMessages';
import { orderSetsByProfileSlots } from '@/app/recommend/logic/combo';
import type { GeneratedSet } from '@/app/recommend/types/generatedSet';
import type { GenerationPipelineResult } from '@/app/recommend/types/generationHook';

/** 만든 30세트를 저장하고 화면용 결과를 돌린다. */

type FinishInput = {
  apiUrl: string;
  selectedDraw: number;
  excludedNumbers: readonly number[];
  sets: GeneratedSet[];
  summaryLines: string[];
  warning: string | null;
};

export const finishGeneration = async (
  input: FinishInput,
): Promise<GenerationPipelineResult> => {
  const ruleIds = [...APPLIED_RULE_IDS];
  const generatedData = await generateAndSaveSets(input.apiUrl, {
    drawNo: input.selectedDraw,
    appliedRuleIds: ruleIds,
    excludedNumbers: [...input.excludedNumbers],
    sets: buildPayloadSets(input.sets, ruleIds, input.excludedNumbers),
  });
  return {
    orderedSets: orderSetsByProfileSlots(generatedData),
    summaryLines: input.summaryLines,
    statusMessage: buildSuccessStatusMessage({
      drawNo: input.selectedDraw,
      count: generatedData.length,
      targetCount: TARGET_SET_COUNT,
      infoMessage: null,
      warning: input.warning,
    }),
  };
};
