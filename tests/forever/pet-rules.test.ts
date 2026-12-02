import { describe, expect, it } from 'vitest';
import { loadOrder, loadVariant, VARIANT_IDS } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { runCell } from '../../src/forever/runner';
import { demonsAt } from '../../src/forever/stats';
import { POLICIES } from '../../src/forever/web/api';
import type { Params } from '../../src/forever/types';

const petsAt = (build: string, mobs: number, levels: number[]) => levels.map((l) => demonsAt(loadVariant(build), l, mobs).pet);
// the Life Tap policy of the study (the one the app picks by default for the pull size)
const kph = (build: string, level: number, mobs: 1 | 2 | 3, over: Partial<Params> = {}) =>
  runCell({ variant: loadVariant(build), level, profile: 'average', params: loadParams({ ...POLICIES[mobs === 1 ? 'BEST_1MOB' : 'BEST_2MOB']!.params, ...over }), mobs }, 150, 11).metrics.killsPerHour;

describe('builds that change the demon by level and pull size', () => {
  it('affliction keeps the Voidwalker at 20-29: the Succubus did not pay once the demon kept its health', () => {
    // Measured 27 Nov 2026 with the carried-over demon health and mana: the Succubus lost 15-30 kills per hour at 22 and 28.
    for (const build of ['AFF_WRACK_SH_PET', 'DT_SS_WRACK_50_PET']) {
      expect(petsAt(build, 1, [20, 22, 28, 29])).toEqual(['voidwalker', 'voidwalker', 'voidwalker', 'voidwalker']);
      expect(petsAt(build, 2, [20, 25, 29])).toEqual(['voidwalker', 'voidwalker', 'voidwalker']);
    }
  });

  it('demonology takes the Voidwalker on 2 and 3 mob pulls at every level, the Succubus on single mob pulls', () => {
    // 2 mobs: the Voidwalker wins at every level 25-50 measured (by 2-5 kills per hour from 39 on, by a lot below 36).
    const b = 'DEMO_PACT_R1_PET';
    expect(petsAt(b, 1, [12, 20, 40, 59])).toEqual(['voidwalker', 'succubus', 'succubus', 'succubus']);
    expect(petsAt(b, 2, [20, 39, 40, 59])).toEqual(['voidwalker', 'voidwalker', 'voidwalker', 'voidwalker']);
    expect(petsAt(b, 3, [20, 40, 41, 59])).toEqual(['voidwalker', 'voidwalker', 'voidwalker', 'voidwalker']);
  });

  it('keeps the base build otherwise: same talents (but for Soul Harvest taken early), same rotation', () => {
    for (const [variant, base] of [['DT_SS_WRACK_50_PET', 'DT_SS_WRACK_50'], ['DEMO_PACT_R1_PET', 'DEMO_PACT_R1']] as const) {
      const a = loadVariant(base);
      expect({ ...loadVariant(variant), id: a.id, pet_rules: undefined }).toEqual({ ...a, pet_rules: undefined });
    }
    const early = loadOrder(loadVariant('AFF_WRACK_SH_PET').order);
    const old = loadOrder(loadVariant('AFF_WRACK').order);
    expect(early.slice(5, 7)).toEqual(['soul_harvest', 'soul_harvest']);
    expect([...early].sort()).toEqual([...old].sort());
  });

  it('are better where the study found them better', () => {
    // With the demon's health and mana carried over, the Wrack builds' Succubus rule is gone (same pet as the base build at
    // 20-29), so the two are equal there. The demonology gain from the Voidwalker on 2 and 3 mobs stays.
    expect(kph('DT_SS_WRACK_50_PET', 22, 1)).toBe(kph('DT_SS_WRACK_50', 22, 1));
    // At 24 the margin was over 30 until 28 Nov: with the Voidwalker as measured in game (weaker, slower to recover)
    // it is about 7 kills per hour there (20 against 13, both builds die often), also with Consume Shadows.
    // Since the 1 Dec 2026 hotfix (outdoor mobs +20%, modelled as mob_dmg_mult 1.15) two mobs at level 24 are too much for both: 0.1 against 0.0
    // kills per hour with a demon dying about 22 times an hour (before it 15 against 0), so the rule can only be "not worse".
    expect(kph('DEMO_PACT_R1_PET', 24, 2)).toBeGreaterThanOrEqual(kph('DEMO_PACT_R1', 24, 2));
    expect(kph('DEMO_PACT_R1_PET', 50, 3)).toBeGreaterThan(kph('DEMO_PACT_R1', 50, 3) + 30);
  });

  it('the guide scenarios are gone', () => {
    expect(VARIANT_IDS.some((id) => /^(HB|TF|CWF|TAV)_/.test(id))).toBe(false);
    expect(() => loadVariant('CWF_AFF_SUC')).toThrow(/unknown build/);
  });
});
