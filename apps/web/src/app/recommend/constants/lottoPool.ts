/** 로또 6/45 본번호 전체 풀(1~45). 추천 생성은 이 풀을 그대로 쓴다. */

export const FULL_LOTTO_POOL: readonly number[] = Object.freeze(
  Array.from({ length: 45 }, (_, i) => i + 1),
);
