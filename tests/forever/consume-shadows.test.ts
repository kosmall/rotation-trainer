// Consume Shadows: the Voidwalker heals itself between pulls (Wowhead Forever spells 17767, 17850-17854; also seen
// in a combat log of 28 Nov 2026: 215 mana and 820 health at level 35).
import { describe, expect, it, vi } from 'vitest';
import { loadVariant, ranksAt, type BuildVariant } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import type { PullConfig, PullResult } from '../../src/forever/fight';
import { runSession } from '../../src/forever/runner';
import { consumeShadowsAt } from '../../src/forever/stats';
import type { Params } from '../../src/forever/types';

// Every pull a session plays: what the demon had when it started and what the pull left.
const pulls: { cfg: PullConfig; result: PullResult }[] = [];
vi.mock('../../src/forever/fight', async (orig) => {
  const m = await orig<typeof import('../../src/forever/fight')>();
  return {
    ...m,
    simulatePull: (cfg: PullConfig, seed: number) => {
      const result = m.simulatePull(cfg, seed);
      pulls.push({ cfg, result });
      return result;
    },
  };
});

const vw = loadVariant('AFF_WRACK'); // a Voidwalker
const imp: BuildVariant = { ...loadVariant('DEMO_PACT_R1_NOCOE'), pet: 'imp', sacrificed: null, pet_rules: undefined };
const session = (variant: BuildVariant, params: Partial<Params>, level = 35, seed = 1) => {
  pulls.length = 0;
  // no Demonic Energies, so that Life Tap does not feed the demon between pulls
  const ranks = { ...ranksAt(variant, level), demonic_energies: 0 };
  return runSession({ variant, level, profile: 'average', params: loadParams({ session_pulls: 30, ...params }), mobs: 1, ranks }, seed);
};
/** Nothing else restores the demon and the warlock never stops to eat. */
const only: Partial<Params> = { pet_ooc_regen_pct_per_sec: 0, pet_ooc_mana_pct_per_sec: 0, pet_funnel_below_pct: 0, break_hp_pct: 0 };

describe('Consume Shadows ranks', () => {
  it('by level: mana and health over a 10 s channel, nothing before level 18', () => {
    expect(consumeShadowsAt(17, {})).toBeUndefined();
    expect(consumeShadowsAt(18, {})).toEqual({ mana: 85, heal: 325, channelSec: 10 });
    expect(consumeShadowsAt(35, {})).toEqual({ mana: 215, heal: 839, channelSec: 10 });
    expect(consumeShadowsAt(59, {})).toEqual({ mana: 480, heal: 1969, channelSec: 10 });
  });
  it('Improved Voidwalker adds 10% of the healing per rank', () => {
    expect(consumeShadowsAt(35, { improved_voidwalker: 3 })!.heal).toBeCloseTo(839 * 1.3, 6);
  });
});

describe('Consume Shadows between pulls', () => {
  it('a hurt Voidwalker heals itself for its mana before the next pull', () => {
    const s = session(vw, { ...only, pet_consume_below_pct: 0.99 });
    let used = 0;
    for (let k = 1; k < pulls.length; k++) {
      const prev = pulls[k - 1]!.result;
      const next = pulls[k]!.cfg;
      if (prev.petDied || prev.playerDied) continue;
      const hurt = prev.endPetHp < prev.petMaxHp * 0.99 && prev.endPetMana >= 215;
      expect(next.startPetHp).toBeCloseTo(hurt ? Math.min(prev.petMaxHp, prev.endPetHp + 839) : prev.endPetHp, 6);
      expect(next.startPetMana).toBeCloseTo(hurt ? prev.endPetMana - 215 : prev.endPetMana, 6);
      if (hurt) used++;
    }
    expect(used).toBeGreaterThan(0);
    expect(s.consumeUses).toBe(used);
  });

  it('costs the time of the channel when the warlock has nothing else to stand still for', () => {
    const s = session(vw, { ...only, pet_consume_below_pct: 0.99 });
    expect(s.consumeUses).toBeGreaterThan(0);
    expect(s.consumeSec).toBeCloseTo(10 * s.consumeUses, 6);
    expect(s.restSec).toBeGreaterThanOrEqual(s.consumeSec);
  });

  it('runs alongside food and Health Funnel: only the time beyond them is added', () => {
    const s = session(vw, { pet_consume_below_pct: 0.99, break_hp_pct: 0.99 });
    expect(s.consumeUses).toBeGreaterThan(0);
    expect(s.consumeSec).toBeLessThan(10 * s.consumeUses);
  });

  it('is never used with the rule switched off, by another demon, or before level 18', () => {
    expect(session(vw, { ...only, pet_consume_below_pct: 0 }).consumeUses).toBe(0);
    expect(session(imp, { ...only, pet_consume_below_pct: 0.99 }).consumeUses).toBe(0);
    expect(session(vw, { ...only, pet_consume_below_pct: 0.99 }, 17).consumeUses).toBe(0);
  });
});
