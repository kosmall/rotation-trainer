// The build the level 40 search found on the measured mob health (reports/mob-hp-2026-11-30): a built-in build.
import { describe, expect, it } from 'vitest';
import { loadVariant, picksAt, ranksAt, VARIANT_IDS } from '../../src/forever/builds';
import { runCell } from '../../src/forever/runner';
import { validatePicks } from '../../src/forever/talents';
import { DEFAULT_SETTINGS, paramsOf } from '../../src/forever/web/api';
import { familyOf } from '../../src/ui/forever/charts/chartModel';

const ID = 'DEMO_SAC_SB1';

describe('DEMO_SAC_SB1: Demonology, Succubus with a sacrificed Voidwalker, three DoTs and Shadow Bolt rank 1', () => {
  it('is a built-in build', () => {
    expect(VARIANT_IDS).toContain(ID);
  });
  it('has the 31 talents of the search at level 40, Demonic Pact being the 31st point', () => {
    const v = loadVariant(ID);
    expect(ranksAt(v, 40)).toEqual({
      improved_health_funnel: 2, improved_imp: 3, unholy_power: 4, improved_voidwalker: 1, fel_vitality: 2, demonic_energies: 2, improved_sayaad: 3,
      demonic_sacrifice: 1, demonic_brand: 3, soul_link: 1, demonic_knowledge: 3, master_demonologist: 5, demonic_pact: 1,
    });
    expect(picksAt(v, 40)).toHaveLength(31);
    expect(picksAt(v, 40)[30]).toBe('demonic_pact');
    expect(ranksAt(v, 39).demonic_pact ?? 0).toBe(0);
  });
  it('spends the points 41-59 as planned and has a legal order to level 60', () => {
    const v = loadVariant(ID);
    expect(picksAt(v, 59)).toHaveLength(50);
    expect(picksAt(v, 59).slice(31, 36)).toEqual(['fel_vitality', 'improved_life_tap', 'improved_corruption', 'improved_corruption', 'improved_corruption']);
    expect(validatePicks(picksAt(v, 60)).ok).toBe(true);
  });
  it('plays Succubus with a sacrificed Voidwalker and is a demonology build in the charts', () => {
    const v = loadVariant(ID);
    expect([v.pet, v.sacrificed]).toEqual(['succubus', 'voidwalker']);
    expect(familyOf(ID)).toBe('demonology');
  });
  it('plays the rotation of the search and the two rotation changes of the plan', () => {
    const v = loadVariant(ID);
    expect(v.genes).toMatchObject({ agony: true, corruption: true, immolate: true, coe: false, minTtkSec: 6, filler: 'sb_r1', alt: { when: 'hp_lt_70', filler: 'drain_life' } });
    expect(v.rules?.map((r) => [r.fromLevel, r.toLevel ?? null, r.genes?.filler])).toEqual([[49, 53, 'drain_life'], [54, null, 'drain_life']]);
    expect(v.rules?.[1]?.genes).toMatchObject({ coe: true, immolate: false });
  });
  it('reproduces the kills per hour of the search at level 40 (112.5 on the default settings)', () => {
    const kph = runCell({ variant: loadVariant(ID), level: 40, profile: 'average', params: paramsOf(DEFAULT_SETTINGS), mobs: 1 }, 60, 1).metrics.killsPerHour;
    expect(kph).toBeGreaterThan(108);
    expect(kph).toBeLessThan(117);
  });
});
