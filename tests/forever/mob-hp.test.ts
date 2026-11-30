// Mob health that depends on the level: the Classic table times 1 + mob_hp_slope x (60 - level), measured in the combat log of 30 Nov 2026 (ledger section 14).
import { describe, expect, it } from 'vitest';
import { loadVariant } from '../../src/forever/builds';
import baseJson from '../../src/forever/data/classic_base.json';
import { loadParams } from '../../src/forever/data/load';
import { simulatePull } from '../../src/forever/fight';
import { mobAt, mobHp, mobHpFactor } from '../../src/forever/stats';
import { collectVerify } from '../../src/forever/verify';

const observed = (baseJson as unknown as { foreverObserved: { mobHp: Record<string, number> } }).foreverObserved.mobHp;

describe('mob health by level', () => {
  it('matches the six measured levels within 1%', () => {
    const p = loadParams();
    const levels = Object.keys(observed).map(Number);
    expect(levels).toEqual([30, 31, 32, 33, 34, 35]);
    for (const level of levels) expect(Math.abs(mobHp(level, p) / (observed[String(level)] as number) - 1), `level ${level}`).toBeLessThan(0.01);
  });
  it('slope 0 gives the Classic table', () => {
    const p = loadParams({ mob_hp_slope: 0 });
    for (const level of [30, 40, 55]) expect(mobHp(level, p)).toBe(mobAt(level).hp);
  });
  it('composes with mob_hp_mult', () => {
    expect(mobHpFactor(40, loadParams({ mob_hp_mult: 1.25 }))).toBeCloseTo(1.25 * (1 + 0.012 * 20), 6);
  });
  it('is above 1 below level 60 and exactly the multiplier from level 60', () => {
    const p = loadParams();
    expect(mobHpFactor(59, p)).toBeGreaterThan(1);
    expect(mobHpFactor(60, p)).toBe(1);
    expect(mobHpFactor(80, p)).toBe(1);
    expect(mobHpFactor(60, loadParams({ mob_hp_mult: 2 }))).toBe(2);
  });
  it('the fight uses it', () => {
    const run = (overrides: Record<string, number>) =>
      simulatePull({ variant: loadVariant('AFF_WRACK'), level: 33, profile: 'average', params: loadParams(overrides) }, 1).rates.mobHp;
    expect(run({})).toBeCloseTo(mobHp(33, loadParams()), 6);
    expect(run({ mob_hp_slope: 0 })).toBe(mobAt(33).hp);
  });
  it('the slope is a registered verify assumption', () => {
    expect(collectVerify().some((a) => a.name === 'mob_hp_slope')).toBe(true);
  });
});
