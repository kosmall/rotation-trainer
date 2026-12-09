// The Voidwalker as measured in two combat logs (28 Nov 2026, level 35, no pet talents); see
// reports/forever_log_validation.md. Only the Voidwalker was measured: other demons keep their stand-ins.
// Since the Blizzard hotfix of 8 Dec 2026 every demon has 25% more health (base and Stamina scaling) and 20% less melee damage.
import { afterAll, describe, expect, it } from 'vitest';
import { loadVariant } from '../../src/forever/builds';
import classic from '../../src/forever/data/classic_base.json';
import { loadParams } from '../../src/forever/data/load';
import { simulatePull } from '../../src/forever/fight';
import { armorReduction, mobAt, MY_GEAR, petBaseAt, registerGearProfile } from '../../src/forever/stats';
import type { Params } from '../../src/forever/types';

const gear = (stamina: number) => registerGearProfile({ stamina, intellect: 50, spirit: 20, armor: 300, spellPower: 108, shadowSpellPower: 0, critPct: 5, hitPct: 0 });
/** A Voidwalker pull at a level, long enough for several Torments, against a mob that hurts nobody. */
const pull = (level: number, params: Partial<Params>, extra: { startPetMana?: number } = {}) => {
  gear(40);
  return simulatePull(
    { variant: loadVariant('DT_SS_NOCOE'), level, profile: MY_GEAR, ranks: {}, params: loadParams({ mob_hp_mult: 5, mob_dmg_mult: 0, ...params }), trace: true, ...extra },
    1,
  );
};
const torments = (trace: readonly string[]) => trace.filter((l) => l.includes('pet torment')).length;
const noRegen: Partial<Params> = { pet_combat_mana_pct_per_sec: 0 };

describe('the Voidwalker measured in game', () => {
  afterAll(() => registerGearProfile(null));

  it('health: 1661 at 81 Stamina of the master and 1753 at 127 as measured, 25% more since the 8 Dec hotfix', () => {
    // the gnome warlock has 41 Stamina of their own at level 35
    for (const [stamina, health] of [[81, 1661], [127, 1753]] as const) {
      gear(stamina - 41);
      const r = simulatePull({ variant: loadVariant('DT_SS_NOCOE'), level: 35, profile: MY_GEAR, ranks: {}, params: loadParams() }, 1);
      expect(Math.round(r.petMaxHp)).toBe(Math.round(health * 1.25));
    }
  });

  it('melee: 17.3 damage per swing as measured, misses included, on a mob of level 31 (392 swings), 20% less since the 8 Dec hotfix', () => {
    const perSwing = petBaseAt('voidwalker', 35).meleeAvg * (1 - armorReduction(mobAt(31).armor, 35)) * loadParams().pet_hit_chance;
    expect(perSwing).toBeCloseTo(17.33 * 0.8, 1);
  });

  it('the other demons keep their stand-ins, with the 8 Dec hotfix', () => {
    const base = classic as unknown as { pet: Record<string, Record<string, { hp: number }>>; petMeleeAvgPerSwing: Record<string, Record<string, number>> };
    for (const kind of ['imp', 'succubus'] as const) {
      expect(petBaseAt(kind, 40).hp).toBeCloseTo(base.pet[kind]!['40']!.hp * 1.15 * 1.25, 6);
      expect(petBaseAt(kind, 40).meleeAvg).toBeCloseTo((base.petMeleeAvgPerSwing[kind]?.['40'] ?? 0) * 0.8, 6);
    }
  });

  it.each([[15, 20], [25, 40], [35, 65], [45, 90], [55, 115]])('level %i: each Torment costs %i mana, the rank known there', (level, cost) => {
    const r = pull(level, noRegen, { startPetMana: 3 * cost - 1 });
    expect(torments(r.trace)).toBe(2);
    expect(r.endPetMana).toBeCloseTo(cost - 1, 6);
  });

  it('mana in a fight: 0.65% of the maximum per second', () => {
    const r = pull(35, {}, { startPetMana: 0 });
    const gained = r.endPetMana + 65 * torments(r.trace);
    expect(gained).toBeCloseTo(0.0065 * r.petMaxMana * r.pullSec, 0);
  });

  it('between fights: 0.63% of health and 1.15% of mana per second', () => {
    expect(loadParams().pet_ooc_regen_pct_per_sec).toBeCloseTo(0.0063, 6);
    expect(loadParams().pet_ooc_mana_pct_per_sec).toBeCloseTo(0.0115, 6);
  });
});
