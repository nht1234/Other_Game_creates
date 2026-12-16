/**
 * 결정론적 난수 생성기.
 *
 * 게임 상태에 시드를 저장해두면 세이브/로드, 리플레이, 테스트에서
 * 동일한 결과를 재현할 수 있다. 전투 중 Math.random()을 절대 쓰지 말 것.
 */

export interface RngState {
  /** 현재 내부 상태 (부호 없는 32비트) */
  s: number;
}

/** 문자열 시드를 32비트 정수로 해시한다. */
export function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function createRng(seed: string | number): RngState {
  const s = typeof seed === 'number' ? seed >>> 0 : hashSeed(seed);
  // 0은 축퇴 상태를 만들 수 있으므로 피한다.
  return { s: s === 0 ? 0x9e3779b9 : s };
}

/** mulberry32 — 빠르고 분포가 고른 32비트 PRNG. [0, 1) 반환. */
export function next(state: RngState): number {
  state.s = (state.s + 0x6d2b79f5) >>> 0;
  let t = state.s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** min 이상 max 이하의 정수 */
export function int(state: RngState, min: number, max: number): number {
  if (max < min) [min, max] = [max, min];
  return min + Math.floor(next(state) * (max - min + 1));
}

/** min 이상 max 미만의 실수 */
export function float(state: RngState, min: number, max: number): number {
  return min + next(state) * (max - min);
}

/** 확률 p(0~1)로 true */
export function chance(state: RngState, p: number): boolean {
  if (p <= 0) return false;
  if (p >= 1) return true;
  return next(state) < p;
}

/** 배열에서 하나를 균등하게 고른다. */
export function pick<T>(state: RngState, items: readonly T[]): T {
  if (items.length === 0) throw new Error('rng.pick: 빈 배열');
  return items[int(state, 0, items.length - 1)] as T;
}

/** 가중치 기반 선택. weight가 0 이하인 항목은 제외된다. */
export function pickWeighted<T>(
  state: RngState,
  items: readonly T[],
  weightOf: (item: T) => number,
): T {
  let total = 0;
  for (const item of items) total += Math.max(0, weightOf(item));
  if (total <= 0) return pick(state, items);
  let roll = next(state) * total;
  for (const item of items) {
    roll -= Math.max(0, weightOf(item));
    if (roll < 0) return item;
  }
  return items[items.length - 1] as T;
}

/** Fisher-Yates. 원본을 바꾸지 않고 새 배열을 돌려준다. */
export function shuffle<T>(state: RngState, items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = int(state, 0, i);
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** 평균 1.0 주변의 변동폭. spread=0.1 이면 0.9 ~ 1.1 */
export function variance(state: RngState, spread: number): number {
  return float(state, 1 - spread, 1 + spread);
}
