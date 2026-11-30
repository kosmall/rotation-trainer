import { describe, expect, it } from 'vitest';
import type { Params } from '../../src/forever/types';
import { DEFAULT_SETTINGS, paramsOf, type Settings } from '../../src/forever/web/api';
import { ROBUST_FULL, ROBUST_QUICK, robustScenarios } from '../../src/forever/web/robust';

const ids = (s: Settings) => robustScenarios(s).map((x) => x.id);
const by = (s: Settings, id: string) => robustScenarios(s).find((x) => x.id === id)!;

describe('robustScenarios', () => {
  it('for the default settings: the base, the uncertain estimates, the other pull size, two other gears, two other policies', () => {
    expect(ids(DEFAULT_SETTINGS)).toEqual(['base', 'hp125', 'hpclassic', 'pet70', 'pet130', 'drain70', 'downrank-partial', 'downrank-classic', 'pessimistic', 'mobs', 'profile-quest', 'profile-good', 'policy-NO_LIFE_TAP', 'policy-USER']);
    const base = by(DEFAULT_SETTINGS, 'base');
    expect(base.params).toEqual(paramsOf(DEFAULT_SETTINGS));
    expect([base.profile, base.mobs]).toEqual(['average', 1]);
    expect(base.label).toBe('Założenia bazowe');
  });
  it('changes only the parameter a scenario is about', () => {
    const base = paramsOf(DEFAULT_SETTINGS);
    // the base is the measured trend of mob health (30 Nov combat log): one scenario is the old Classic health, one is more health on top of the trend
    expect(by(DEFAULT_SETTINGS, 'hpclassic').params).toEqual({ ...base, mob_hp_slope: 0 });
    expect(by(DEFAULT_SETTINGS, 'hp125').params).toEqual({ ...base, mob_hp_mult: 1.25 });
    expect(by(DEFAULT_SETTINGS, 'pet70').params).toEqual({ ...base, pet_dmg_mult: 0.7 });
    expect(by(DEFAULT_SETTINGS, 'pet130').params).toEqual({ ...base, pet_dmg_mult: 1.3 });
    expect(by(DEFAULT_SETTINGS, 'drain70').params).toEqual({ ...base, drain_dmg_mult: 0.7 });
    // low spell ranks (Shadow Bolt rank 1 or 2 as a filler) lose spell power in the game, by an unknown rule: half of the Classic penalty, and all of it
    expect(by(DEFAULT_SETTINGS, 'downrank-partial').params).toEqual({ ...base, downrank_penalty_model: 'partial' });
    expect(by(DEFAULT_SETTINGS, 'downrank-classic').params).toEqual({ ...base, downrank_penalty_model: 'classic' });
    expect(by(DEFAULT_SETTINGS, 'downrank-classic').label).toBe('Niska ranga czaru: kara jak w Classic');
    expect(by(DEFAULT_SETTINGS, 'downrank-partial').label).toBe('Niska ranga czaru: połowa kary z Classic');
    expect(by(DEFAULT_SETTINGS, 'pessimistic').params).toEqual({ ...base, mob_hp_mult: 1.25, pet_dmg_mult: 0.7, drain_dmg_mult: 0.7 });
    expect(by(DEFAULT_SETTINGS, 'pessimistic').label).toBe('Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7)');
    expect(by(DEFAULT_SETTINGS, 'hpclassic').label).toBe('HP mobów jak w Classic');
    expect(by(DEFAULT_SETTINGS, 'hp125').label).toBe('HP mobów ×1,25 ponad zmierzony trend');
  });
  it('the other pull size is the other number of mobs', () => {
    const one = by(DEFAULT_SETTINGS, 'mobs');
    expect([one.mobs, one.label]).toEqual([2, '2 moby na pull']);
    const two = by({ ...DEFAULT_SETTINGS, mobs: 2 }, 'mobs');
    expect([two.mobs, two.label]).toEqual([1, '1 mob na pull']);
  });
  it('the other pull size also takes the Life Tap policy made for it, when the base is one of the two pull-size policies', () => {
    expect(by(DEFAULT_SETTINGS, 'mobs').params).toEqual(paramsOf({ ...DEFAULT_SETTINGS, mobs: 2, policy: 'BEST_2MOB' }));
    const two: Settings = { ...DEFAULT_SETTINGS, mobs: 2, policy: 'BEST_2MOB' };
    expect(by(two, 'mobs').params).toEqual(paramsOf({ ...two, mobs: 1, policy: 'BEST_1MOB' }));
    // another base policy stays as it is
    const mine: Settings = { ...DEFAULT_SETTINGS, policy: 'USER' };
    expect(by(mine, 'mobs').params).toEqual(paramsOf({ ...mine, mobs: 2 }));
  });
  it('the other gears are the first two profiles that differ from the base', () => {
    expect(ids({ ...DEFAULT_SETTINGS, profile: 'quest' }).filter((i) => i.startsWith('profile-'))).toEqual(['profile-average', 'profile-good']);
    expect(ids({ ...DEFAULT_SETTINGS, profile: 'good' }).filter((i) => i.startsWith('profile-'))).toEqual(['profile-quest', 'profile-average']);
    expect(ids({ ...DEFAULT_SETTINGS, profile: 'mine' }).filter((i) => i.startsWith('profile-'))).toEqual(['profile-quest', 'profile-average']);
    const q = by(DEFAULT_SETTINGS, 'profile-quest');
    expect([q.profile, q.mobs, q.label]).toEqual(['quest', 1, 'Sprzęt: questowy']);
    expect(q.params).toEqual(paramsOf(DEFAULT_SETTINGS));
  });
  it('a policy that is the base is not repeated; the others carry the parameters of the policy', () => {
    expect(ids({ ...DEFAULT_SETTINGS, policy: 'NO_LIFE_TAP' }).filter((i) => i.startsWith('policy-'))).toEqual(['policy-USER']);
    expect(ids({ ...DEFAULT_SETTINGS, policy: 'USER' }).filter((i) => i.startsWith('policy-'))).toEqual(['policy-NO_LIFE_TAP']);
    const none = by(DEFAULT_SETTINGS, 'policy-NO_LIFE_TAP');
    expect(none.params).toEqual(paramsOf({ ...DEFAULT_SETTINGS, policy: 'NO_LIFE_TAP' }));
    expect(none.params.sb_filler_lifetap_when_oom).toBe(false);
    expect(none.label).toBe('Polityka: Bez Life Tapa');
  });
  it('measured values given as overrides sit under the values a scenario is about, so they never cancel a scenario', () => {
    const o = (id: string, ov: Partial<Params>) => robustScenarios(DEFAULT_SETTINGS, ov).find((x) => x.id === id)!;
    // a measured mob health becomes the base and the other scenarios, but HP x1.25 and the Classic health stay what their labels say
    expect(o('base', { mob_hp_mult: 1.3 }).params.mob_hp_mult).toBe(1.3);
    expect(o('pet70', { mob_hp_mult: 1.3 }).params.mob_hp_mult).toBe(1.3);
    // the scenarios are about the measured base: x1.25 of it, and the Classic health whatever the measured multiplier is
    expect(o('hp125', { mob_hp_mult: 1.3 }).params.mob_hp_mult).toBeCloseTo(1.3 * 1.25, 9);
    expect(o('hpclassic', { mob_hp_mult: 1.3 }).params).toMatchObject({ mob_hp_slope: 0, mob_hp_mult: 1 });
    expect(o('pessimistic', { mob_hp_mult: 1.3 }).params.mob_hp_mult).toBeCloseTo(1.3 * 1.25, 9);
    // a measured slope of the health trend becomes the base, but the Classic-health scenario keeps slope 0
    expect(o('base', { mob_hp_slope: 0.02 }).params.mob_hp_slope).toBe(0.02);
    expect(o('pet70', { mob_hp_slope: 0.02 }).params.mob_hp_slope).toBe(0.02);
    expect(o('hpclassic', { mob_hp_slope: 0.02 }).params.mob_hp_slope).toBe(0);
    // the same for the downrank model
    expect(o('base', { downrank_penalty_model: 'classic' }).params.downrank_penalty_model).toBe('classic');
    expect(o('downrank-partial', { downrank_penalty_model: 'classic' }).params.downrank_penalty_model).toBe('partial');
    // a policy scenario keeps its policy: a measured Life Tap threshold applies to the base, not to another policy
    expect(o('base', { lt_combat_mana_pct: 0.5 }).params.lt_combat_mana_pct).toBe(0.5);
    expect(o('policy-NO_LIFE_TAP', { lt_combat_mana_pct: 0.5 }).params.lt_combat_mana_pct).toBe(0);
    expect(o('policy-USER', { lt_combat_mana_pct: 0.5 }).params.lt_combat_mana_pct).toBe(paramsOf({ ...DEFAULT_SETTINGS, policy: 'USER' }).lt_combat_mana_pct);
    // and without overrides nothing changes
    expect(robustScenarios(DEFAULT_SETTINGS, {})).toEqual(robustScenarios(DEFAULT_SETTINGS));
  });
  it('keeps the Spellstone and Eureka of the settings in every scenario', () => {
    const s: Settings = { ...DEFAULT_SETTINGS, spellstone: true, eureka: 'pull_start' };
    for (const x of robustScenarios(s)) {
      expect(x.params.haste_pct).toBe(2);
      expect(x.params.shadow_spell_power_bonus).toBe(21);
      expect(x.params.eureka_policy).toBe('pull_start');
    }
  });
  it('gives every scenario its own parameters object', () => {
    const all = robustScenarios(DEFAULT_SETTINGS);
    expect(new Set(all.map((x) => x.params)).size).toBe(all.length);
    all[1]!.params.mob_hp_mult = 99;
    expect(all[0]!.params.mob_hp_mult).toBe(paramsOf(DEFAULT_SETTINGS).mob_hp_mult);
    expect(robustScenarios(DEFAULT_SETTINGS)[1]!.params.mob_hp_mult).toBe(1.25);
  });
  it('has a quick and a full budget in sessions per cell', () => {
    expect(ROBUST_QUICK.sessions).toBe(6);
    expect(ROBUST_FULL.sessions).toBe(16);
  });
});
