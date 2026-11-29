import { describe, expect, it } from 'vitest';
import { levelWeight, levelWeights, WEIGHTINGS, xpForNext } from '../../src/forever/xp';

describe('xpForNext', () => {
  it('is the cmangos table of XP to the next level, strictly increasing over levels 1-59', () => {
    expect(xpForNext(1)).toBe(400);
    expect(xpForNext(10)).toBe(7600);
    expect(xpForNext(35)).toBe(67100);
    expect(xpForNext(40)).toBe(90700);
    expect(xpForNext(59)).toBe(209800);
    for (let l = 2; l <= 59; l++) expect(xpForNext(l)).toBeGreaterThan(xpForNext(l - 1));
  });
  it('rejects a level outside the table and names it', () => {
    expect(() => xpForNext(60)).toThrow(RangeError);
    expect(() => xpForNext(0)).toThrow(/\b0\b/);
    expect(() => xpForNext(35.5)).toThrow(/35\.5/);
  });
});

describe('level weights', () => {
  it('equal is 1 at any level, even beyond the table, and never throws', () => {
    expect(levelWeight(35, 'equal')).toBe(1);
    expect(levelWeight(70, 'equal')).toBe(1);
    expect(levelWeight(0, 'equal')).toBe(1);
  });
  it('xp is the XP to the next level over 100000, so late levels weigh more', () => {
    expect(levelWeight(36, 'xp')).toBe(71600 / 100000);
    expect(levelWeight(59, 'xp') / levelWeight(36, 'xp')).toBeCloseTo(209800 / 71600, 12);
  });
  it('levelWeights lists the weights of consecutive levels', () => {
    expect(levelWeights(36, 3, 'xp')).toEqual([71600, 76100, 80800].map((x) => x / 100000));
    expect(levelWeights(36, 3, 'equal')).toEqual([1, 1, 1]);
    expect(levelWeights(36, 0, 'xp')).toEqual([]);
  });
  it('lists both weightings, xp first', () => {
    expect(WEIGHTINGS).toEqual(['xp', 'equal']);
  });
});
