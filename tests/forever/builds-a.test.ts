// A_SB_R1 and A_WRACK: the best Shadow Bolt rank 1 build and the best Affliction build with Wrack for levels 40-50 of
// the 3 Dec 2026 search (reports/sb1-vs-wrack-2026-12-03), completed to level 60: built-in builds. A_SB_R1_DL: A_SB_R1
// retuned for levels 40-59 (reports/a-sb-r1-tuning-2026-12-03), Shadow Bolt rank 1 to level 45 and Drain Life from 46.
import { describe, expect, it } from 'vitest';
import hybrid from '../../reports/a-sb-r1-tuning-2026-12-03/hybryda.build.json';
import { customVariant, loadVariant, picksAt, ranksAt, VARIANT_IDS, type CustomBuildData } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { dataRotationOf } from '../../src/forever/rotation-spec';
import { runCell } from '../../src/forever/runner';
import { validatePicks } from '../../src/forever/talents';
import { DEFAULT_SETTINGS, paramsOf } from '../../src/forever/web/api';
import { familyOf } from '../../src/ui/forever/charts/chartModel';

const kph = (id: string, level: number, mobs: 1 | 2 = 1): number =>
  runCell({ variant: loadVariant(id), level, profile: 'average', params: paramsOf(mobs === 1 ? DEFAULT_SETTINGS : { ...DEFAULT_SETTINGS, mobs, policy: 'BEST_2MOB' }), mobs }, 60, 1).metrics.killsPerHour;
const spells = (id: string, level: number, mobs: 1 | 2): string[] => dataRotationOf(loadVariant(id), loadParams(), { level, mobs }).steps.map((s) => s.spell);

describe('A_SB_R1: Demonology, Succubus with a sacrificed Voidwalker, three DoTs and Shadow Bolt rank 1', () => {
  const v = loadVariant('A_SB_R1');
  it('is a built-in demonology build next to DEMO_SAC_SB1', () => {
    expect(VARIANT_IDS).toEqual(expect.arrayContaining(['A_SB_R1', 'DEMO_SAC_SB1']));
    expect([v.pet, v.sacrificed]).toEqual(['succubus', 'voidwalker']);
    expect(familyOf('A_SB_R1')).toBe('demonology');
  });
  it('has the polished talents at 40, Demonic Pact being the 31st point', () => {
    expect(ranksAt(v, 40)).toEqual({
      improved_health_funnel: 2, unholy_power: 5, demonic_aegis: 2, fel_vitality: 3, demonic_energies: 2, improved_sayaad: 3,
      demonic_sacrifice: 1, demonic_brand: 3, soul_link: 1, demonic_knowledge: 3, master_demonologist: 5, demonic_pact: 1,
    });
    expect(picksAt(v, 40)[30]).toBe('demonic_pact');
  });
  it('spends the points 41-50 and 51-59 as polished and has a legal order of 51 points', () => {
    expect(picksAt(v, 50).slice(31)).toEqual(['improved_life_tap', 'improved_life_tap', 'improved_corruption', 'suppression', 'suppression', 'improved_drains', 'improved_drains', 'improved_drains', 'bane', 'improved_corruption']);
    expect(picksAt(v, 59).slice(41)).toEqual(['improved_corruption', 'fel_concentration', 'fel_concentration', 'fel_concentration', 'improved_corruption', 'improved_corruption', 'improved_bane_of_agony', 'pandemic', 'pandemic']);
    expect(picksAt(v, 60)).toHaveLength(51);
    expect(validatePicks(picksAt(v, 60)).ok).toBe(true);
  });
  it('plays three DoTs with their own time-to-kill floors, Shadow Bolt rank 1, Drain Life at low health and Searing Pain after the DoTs', () => {
    expect(v.genes).toMatchObject({
      coe: false, agony: true, corruption: true, siphon: false, immolate: true, filler: 'sb_r1',
      alt: { when: 'hp_lt_70', filler: 'drain_life' }, brandAfterDots: true, dotTtk: { agony: 12, corruption: 12, immolate: 0 },
    });
  });
  it('drops Immolate at 44, 51-52 and from 58, with one mob only', () => {
    expect(v.rules?.map((r) => [r.fromLevel, r.toLevel ?? null, r.minMobs, r.maxMobs, r.genes?.immolate])).toEqual([[44, 44, 1, 1, false], [51, 52, 1, 1, false], [58, null, 1, 1, false]]);
    expect(spells('A_SB_R1', 44, 1)).not.toContain('immolate');
    expect(spells('A_SB_R1', 44, 2)).toContain('immolate');
    expect(spells('A_SB_R1', 45, 1)).toContain('immolate');
    expect(spells('A_SB_R1', 53, 1)).toContain('immolate');
    expect(spells('A_SB_R1', 58, 1)).not.toContain('immolate');
  });
  it('stays near the kills per hour of the search (113.4 at 40 and 131.7 at 50 on the default settings; 115.6 and 131.0 since the hotfixes of 8 and 11 Dec 2026)', () => {
    expect(kph('A_SB_R1', 40)).toBeGreaterThan(109);
    expect(kph('A_SB_R1', 40)).toBeLessThan(118);
    expect(kph('A_SB_R1', 50)).toBeGreaterThan(126);
    expect(kph('A_SB_R1', 50)).toBeLessThan(137);
  });
});

describe('A_SB_R1_DL: A_SB_R1 retuned, Shadow Bolt rank 1 to level 45 and Drain Life from 46', () => {
  const v = loadVariant('A_SB_R1_DL');
  const steps = (level: number, mobs: 1 | 2): string[] => dataRotationOf(v, loadParams(), { level, mobs }).steps.map((s) => s.id);
  it('is a built-in demonology build next to A_SB_R1, with the same pets and the same talents at 40', () => {
    expect(VARIANT_IDS).toEqual(expect.arrayContaining(['A_SB_R1_DL', 'A_SB_R1']));
    expect([v.pet, v.sacrificed, v.rotation, v.filler, v.rank]).toEqual(['succubus', 'voidwalker', 'demonology', 'shadow_bolt', 1]);
    expect(familyOf('A_SB_R1_DL')).toBe('demonology');
    expect(ranksAt(v, 40)).toEqual(ranksAt(loadVariant('A_SB_R1'), 40));
  });
  it('spends the points 41-60 as polished for Drain Life, Nightfall instead of Bane, and has a legal order of 51 points', () => {
    expect(picksAt(v, 50).slice(31)).toEqual(['improved_life_tap', 'improved_life_tap', 'improved_corruption', 'improved_corruption', 'improved_corruption', 'improved_drains', 'improved_drains', 'improved_drains', 'suppression', 'suppression']);
    expect(picksAt(v, 60).slice(41)).toEqual(['fel_concentration', 'improved_corruption', 'fel_concentration', 'improved_corruption', 'fel_concentration', 'nightfall', 'improved_bane_of_agony', 'improved_bane_of_agony', 'pandemic', 'pandemic']);
    expect(ranksAt(v, 60)).toMatchObject({ improved_corruption: 5, fel_concentration: 3, nightfall: 1, improved_bane_of_agony: 2, pandemic: 2 });
    expect(ranksAt(v, 60)).not.toHaveProperty('bane');
    expect(picksAt(v, 60)).toHaveLength(51);
    expect(validatePicks(picksAt(v, 60)).ok).toBe(true);
  });
  it('keeps the rotation of A_SB_R1 as its base and has three rules for 1 mob and three for 2 mobs', () => {
    expect(v.genes).toEqual(loadVariant('A_SB_R1').genes);
    expect(v.rules?.map((r) => [r.fromLevel, r.toLevel ?? null, r.minMobs, r.maxMobs, r.genes?.filler, r.genes?.alt?.when ?? null])).toEqual([
      [44, 45, 1, 1, 'sb_r1', 'hp_lt_70'], [49, 57, 1, 1, 'drain_life', null], [46, null, 1, 1, 'drain_life', 'ttk_le_5'],
      [44, 45, 2, 2, 'sb_r1', 'hp_lt_70'], [46, 55, 2, 2, 'drain_life', 'ttk_le_5'], [56, null, 2, 2, 'drain_life', 'ttk_le_5'],
    ]);
  });
  it('plays Shadow Bolt rank 1 to 45 and Drain Life from 46, finishing with Shadow Bolt rank 1 except at 49-57 with 1 mob', () => {
    expect(steps(43, 1)).toEqual(expect.arrayContaining(['immolate', 'filler_shadow_bolt', 'alt_filler_drain_life']));
    expect(steps(45, 1)).toEqual(expect.arrayContaining(['filler_shadow_bolt', 'alt_filler_drain_life']));
    expect(steps(45, 1)).not.toContain('immolate');
    expect(steps(45, 2)).toContain('immolate');
    for (const [level, mobs] of [[46, 1], [58, 1], [50, 2]] as const) {
      expect(steps(level, mobs), `${level}, ${mobs} mob(s)`).toEqual(expect.arrayContaining(['filler_drain_life', 'alt_filler_shadow_bolt']));
      expect(steps(level, mobs), `${level}, ${mobs} mob(s)`).not.toContain('immolate');
    }
    expect(steps(50, 1)).toContain('filler_drain_life');
    expect(steps(50, 1)).not.toContain('alt_filler_shadow_bolt');
  });
  it('casts Searing Pain after the DoTs, except before them with 2 mobs at 44-55', () => {
    const brandFirst = (level: number, mobs: 1 | 2): boolean => steps(level, mobs).indexOf('brand_refresh') < steps(level, mobs).indexOf('bane_of_agony');
    expect([brandFirst(43, 2), brandFirst(44, 2), brandFirst(55, 2), brandFirst(56, 2)]).toEqual([false, true, true, false]);
    expect([brandFirst(44, 1), brandFirst(50, 1), brandFirst(59, 1)]).toEqual([false, false, false]);
  });
  it('plays exactly like importing hybryda.build.json of the report (levels 42, 50 and 59, 1 and 2 mobs)', () => {
    const imported = customVariant(hybrid as unknown as CustomBuildData);
    expect(picksAt(imported, 60)).toEqual(picksAt(v, 60));
    for (const level of [42, 50, 59])
      for (const mobs of [1, 2] as const) {
        const run = (variant: typeof v) => runCell({ variant, level, profile: 'average', params: loadParams({ session_pulls: 12 }), mobs }, 4, 3).metrics;
        const { variant: _a, ...a } = run(v);
        const { variant: _b, ...b } = run(imported);
        expect(a, `L${level}, ${mobs} mob(s)`).toEqual(b);
      }
  });
  it('plays as A_SB_R1 to 43 and is faster from 46 (136.7 kills per hour at 50 on the default settings since the hotfixes of 8 and 11 Dec 2026, 136.2 before them)', () => {
    expect(kph('A_SB_R1_DL', 43)).toBe(kph('A_SB_R1', 43));
    const at50 = kph('A_SB_R1_DL', 50);
    expect(at50).toBeGreaterThan(131);
    expect(at50).toBeLessThan(142);
    expect(at50).toBeGreaterThan(kph('A_SB_R1', 50));
    expect(kph('A_SB_R1_DL', 54)).toBeGreaterThan(kph('A_SB_R1', 54));
    expect(kph('A_SB_R1_DL', 52, 2)).toBeGreaterThan(kph('A_SB_R1', 52, 2));
  });
});

describe('A_WRACK: Affliction, Voidwalker, Agony, Corruption and Siphon Life with Wrack', () => {
  const v = loadVariant('A_WRACK');
  it('is a built-in affliction build next to AFF_WRACK', () => {
    expect(VARIANT_IDS).toEqual(expect.arrayContaining(['A_WRACK', 'AFF_WRACK']));
    expect([v.pet, v.sacrificed]).toEqual(['voidwalker', null]);
    expect(familyOf('A_WRACK')).toBe('affliction');
  });
  it('has the polished Affliction talents at 40, Pandemic already 3/3', () => {
    expect(ranksAt(v, 40)).toEqual({
      improved_life_tap: 2, suppression: 2, improved_corruption: 5, grim_reach: 1, improved_bane_of_agony: 2, fel_concentration: 1,
      pandemic: 3, malevolence: 5, siphon_life: 1, soul_siphon: 3, shadow_mastery: 5, wrack: 1,
    });
  });
  it('spends the points 41-50 and 51-59 as polished and has a legal order of 51 points', () => {
    expect(picksAt(v, 50).slice(31)).toEqual(['fel_concentration', 'fel_concentration', 'unholy_power', 'unholy_power', 'unholy_power', 'unholy_power', 'unholy_power', 'demonic_energies', 'improved_voidwalker', 'improved_voidwalker']);
    expect(picksAt(v, 59).slice(41)).toEqual(['improved_voidwalker', 'fel_vitality', 'fel_vitality', 'fel_vitality', 'demonic_aegis', 'demonic_aegis', 'demonic_embrace', 'improved_shadow_bolt', 'improved_health_funnel']);
    expect(picksAt(v, 60)).toHaveLength(51);
    expect(validatePicks(picksAt(v, 60)).ok).toBe(true);
  });
  it('plays Agony, Corruption and Siphon Life with Wrack, Shadow Bolt while the pet is dead, and has no level rules', () => {
    expect(v.genes).toMatchObject({
      coe: false, agony: true, corruption: true, siphon: true, immolate: false, minTtkSec: 6, filler: 'wrack',
      alt: { when: 'pet_dead', filler: 'sb_max' }, dotTtk: { siphon: 12 },
    });
    expect(v.rules).toBeUndefined();
    expect(spells('A_WRACK', 45, 1)).toContain('wrack');
  });
  it('stays near the kills per hour of the search (102.8 at 40 on the default settings; 102.3 since the 8 Dec 2026 hotfix), behind A_SB_R1 at 40 and 50', () => {
    const at40 = kph('A_WRACK', 40);
    expect(at40).toBeGreaterThan(98);
    expect(at40).toBeLessThan(107);
    expect(kph('A_SB_R1', 40)).toBeGreaterThan(at40);
    expect(kph('A_SB_R1', 50)).toBeGreaterThan(kph('A_WRACK', 50));
  });
});
