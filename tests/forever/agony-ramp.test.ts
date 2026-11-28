import { afterAll, describe, expect, it } from 'vitest';
import { loadVariant } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { simulatePull } from '../../src/forever/fight';
import { MY_GEAR, registerGearProfile } from '../../src/forever/stats';

// A level 35 character of a combat log recorded in game (28 Nov 2026): spell power 108, Improved Bane of Agony 2,
// Shadow Mastery 1. Bane of Agony rank 3 ticked for 24 (ticks 1-4), 32 (ticks 5-8) and 40 (ticks 9-12).
const ticksAt = (spellPower: number): number[] => {
  registerGearProfile({ stamina: 100, intellect: 100, spirit: 50, armor: 0, spellPower, shadowSpellPower: 0, critPct: 0, hitPct: 20 });
  const r = simulatePull(
    {
      variant: loadVariant('DT_SS_NOCOE'),
      level: 35,
      profile: MY_GEAR,
      ranks: { improved_bane_of_agony: 2, shadow_mastery: 1 },
      // a mob that outlives the whole effect and does not hurt anyone
      params: loadParams({ mob_hp_mult: 20, mob_dmg_mult: 0 }),
      trace: true,
    },
    1,
  );
  return r.trace.flatMap((l) => /tick bane_of_agony (\d+)$/.exec(l)?.[1] ?? []).map(Number).slice(0, 12);
};

describe('Bane of Agony ramp', () => {
  afterAll(() => registerGearProfile(null));

  it('deals the ticks measured in game: only the base damage ramps, spell power adds the same to every tick', () => {
    expect(ticksAt(108)).toEqual([24, 24, 24, 24, 32, 32, 32, 32, 40, 40, 40, 40]);
  });

  it('without spell power the ramp is the base alone: half, full and one and a half of 14, with the talents', () => {
    // 14 x (0.5 | 1 | 1.5) x 1.10 (Improved Bane of Agony) x 1.02 (Shadow Mastery)
    expect(ticksAt(0)).toEqual([8, 8, 8, 8, 16, 16, 16, 16, 24, 24, 24, 24]);
  });
});
