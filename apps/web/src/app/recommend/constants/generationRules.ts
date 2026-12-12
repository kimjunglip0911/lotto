import { WINDOWS } from '@/lib/statsWindow';

/** 추천 생성·저장 시 서버에 기록하는 적용 규칙 ID */
export const APPLIED_RULE_IDS = [
  'full-pool-45',
  'combination-rank-30sets',
  `stats-window-${WINDOWS.map((w) => w.key).join('-')}`,
  'pos-band-ranks-1-10',
  'pos-band-ladder-fallback',
  'pos-band-pct-ge-1-wrap',
  'unused-pool-tail-fill',
] as const;
