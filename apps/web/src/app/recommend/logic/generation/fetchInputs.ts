import { fetchWinningNumbersRange } from '@/lib/accu-nums/api';
import { buildGenArgs } from './buildGenArgs';

/** 전체 집계 대신 선택한 회차 직전까지의 이력으로 표본과 과거 당첨 조합을 만든다. */
export const fetchGenerationInputs = async (apiUrl: string, drawNo: number) => {
  const rows = await fetchWinningNumbersRange(drawNo, { baseUrl: apiUrl });
  return buildGenArgs(rows, drawNo);
};
