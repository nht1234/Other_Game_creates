import { describe, expect, it } from 'vitest';
import { chance, createRng, int, next, pick, pickWeighted, shuffle } from '../core/rng.ts';

describe('rng', () => {
  it('같은 시드는 같은 수열을 낸다', () => {
    const a = createRng('hello');
    const b = createRng('hello');
    const seqA = Array.from({ length: 20 }, () => next(a));
    const seqB = Array.from({ length: 20 }, () => next(b));
    expect(seqA).toEqual(seqB);
  });

  it('다른 시드는 다른 수열을 낸다', () => {
    const a = createRng('hello');
    const b = createRng('world');
    expect(next(a)).not.toBe(next(b));
  });

  it('next는 항상 [0,1) 범위다', () => {
    const rng = createRng(12345);
    for (let i = 0; i < 2000; i++) {
      const v = next(rng);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('int는 경계를 포함한다', () => {
    const rng = createRng('int');
    const seen = new Set<number>();
    for (let i = 0; i < 500; i++) seen.add(int(rng, 1, 3));
    expect([...seen].sort()).toEqual([1, 2, 3]);
  });

  it('int는 min===max 일 때 그 값을 낸다', () => {
    const rng = createRng('fixed');
    expect(int(rng, 7, 7)).toBe(7);
  });

  it('chance(0)은 항상 false, chance(1)은 항상 true', () => {
    const rng = createRng('c');
    for (let i = 0; i < 50; i++) {
      expect(chance(rng, 0)).toBe(false);
      expect(chance(rng, 1)).toBe(true);
    }
  });

  it('chance 분포가 대략 맞는다', () => {
    const rng = createRng('dist');
    let hits = 0;
    const n = 20000;
    for (let i = 0; i < n; i++) if (chance(rng, 0.3)) hits++;
    expect(hits / n).toBeGreaterThan(0.28);
    expect(hits / n).toBeLessThan(0.32);
  });

  it('pickWeighted는 가중치를 따른다', () => {
    const rng = createRng('w');
    const items = [
      { id: 'a', w: 90 },
      { id: 'b', w: 10 },
    ];
    let a = 0;
    for (let i = 0; i < 5000; i++) {
      if (pickWeighted(rng, items, (x) => x.w).id === 'a') a++;
    }
    expect(a / 5000).toBeGreaterThan(0.85);
    expect(a / 5000).toBeLessThan(0.95);
  });

  it('shuffle은 원본을 바꾸지 않고 같은 원소를 유지한다', () => {
    const rng = createRng('s');
    const src = [1, 2, 3, 4, 5, 6, 7, 8];
    const out = shuffle(rng, src);
    expect(src).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(out.slice().sort((x, y) => x - y)).toEqual(src);
  });

  it('pick은 빈 배열에서 예외를 던진다', () => {
    const rng = createRng('p');
    expect(() => pick(rng, [])).toThrow();
  });
});
