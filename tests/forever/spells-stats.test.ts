import { describe, expect, it } from 'vitest';
import { loadParams, walkVerify } from '../../src/forever/data/load';
import spellsJson from '../../src/forever/data/spells.json';
import levelsJson from '../../src/forever/data/levels.json';
import { castMsOf, downrankFactor, getSpell, rankAt } from '../../src/forever/spells';
import { gcdMs, gcdWasteMs, hastedCastMs, lifeTapGain, mobAt, playerStatsFor, combatRegenPerSec, walkManaRegen, spiritManaRegenPerSec, healthRegenPerSec, healthFromStamina, manaFromIntellect, petBaseAt, demonArmorOf, maxHealthOf, maxManaOf, manaBaseOffset } from '../../src/forever/stats';

const sb = getSpell('shadow_bolt');
const r1 = rankAt('shadow_bolt', 1, 40)!;
const r2 = rankAt('shadow_bolt', 2, 40)!;

describe('Shadow Bolt ranks and Bane', () => {
  it('rank 1 and 2 match the task', () => {
    // rank 1 damage is 12-17 in game (tooltip with 0 spell damage, 30 Nov 2026); the wiki value was 12-16
    expect([r1.castMs, r1.mana, r1.min, r1.max]).toEqual([1700, 25, 12, 17]);
    expect([r2.castMs, r2.mana, r2.min, r2.max]).toEqual([2200, 40, 22, 27]);
  });
  it('rank 1 cast is 1.7 s without Bane, 1.2 s with Bane 5/5 at 0.1 s per rank', () => {
    const p = loadParams();
    expect(castMsOf(sb, r1, 0, p)).toBe(1700);
    expect(castMsOf(sb, r1, 5, p)).toBe(1200);
    expect(castMsOf(sb, r1, 2, p)).toBe(1500);
  });
  it('Bane 5/5 at 0.2 s per rank gives 0.7 s and never drops below the 0.5 s floor', () => {
    const p = loadParams({ bane_per_rank: 0.2 });
    expect(castMsOf(sb, r1, 5, p)).toBe(700);
    expect(castMsOf(sb, r2, 5, p)).toBe(1200);
    expect(castMsOf(sb, r1, 5, loadParams({ bane_per_rank: 0.5 }))).toBe(500);
  });
  it('Bane 5/5 on rank 2 at 0.1 s per rank is 1.7 s', () => {
    expect(castMsOf(sb, r2, 5, loadParams())).toBe(1700);
  });
  it('Bane does not touch Wrack or Corruption', () => {
    const p = loadParams();
    expect(castMsOf(getSpell('corruption'), rankAt('corruption', 'max', 40)!, 5, p)).toBe(2000);
  });
  it('max rank follows the level', () => {
    expect(rankAt('shadow_bolt', 'max', 40)!.rank).toBe(6);
    expect(rankAt('shadow_bolt', 'max', 52)!.rank).toBe(8);
    expect(rankAt('shadow_bolt', 'max', 59)!.rank).toBe(8);
    expect(rankAt('corruption', 'max', 3)).toBeUndefined();
  });
});

describe('Drain Life ranks (hotfix 11 Dec 2026)', () => {
  it('ranks 1-4 leech 20% more and rank 5 9% more than the Wowhead tooltips (10, 14, 22, 28, 39 and 51 per second), rank 6 is unchanged', () => {
    const wowhead = [10, 14, 22, 28, 39, 51];
    const mult = [1.2, 1.2, 1.2, 1.2, 1.09, 1];
    const ranks = getSpell('drain_life').ranks;
    expect(ranks.map((r) => r.level)).toEqual([14, 22, 30, 38, 46, 54]);
    ranks.forEach((r, i) => expect(r.tickDmg, `rank ${r.rank}`).toBeCloseTo(wowhead[i]! * mult[i]!, 10));
    expect(rankAt('drain_life', 'max', 50)!.tickDmg).toBeCloseTo(42.51, 10);
  });
});

describe('downrank penalty model', () => {
  it('none is 1, classic < 1 below level 20, partial strictly between', () => {
    expect(downrankFactor('none', 1)).toBe(1);
    expect(downrankFactor('classic', 1)).toBeCloseTo(1 - 19 * 0.0375, 6);
    const partial = downrankFactor('partial', 1);
    expect(partial).toBeGreaterThan(downrankFactor('classic', 1));
    expect(partial).toBeLessThan(1);
    expect(downrankFactor('classic', 20)).toBe(1);
  });
});

describe('GCD, haste and wasted cast time', () => {
  it('GCD follows haste by default and ignores it when disabled', () => {
    expect(gcdMs(0, loadParams())).toBe(1500);
    expect(gcdMs(20, loadParams())).toBe(1250);
    expect(gcdMs(20, loadParams({ haste_shortens_gcd: false }))).toBe(1500);
    expect(gcdMs(100, loadParams({ haste_shortens_gcd: true }))).toBe(1000);
  });
  it('a 1.2 s cast wastes 0.3 s of the GCD; casts at or above the GCD waste nothing', () => {
    expect(gcdWasteMs(1200, 1500)).toBe(300);
    expect(gcdWasteMs(1500, 1500)).toBe(0);
    expect(gcdWasteMs(3000, 1500)).toBe(0);
    expect(gcdWasteMs(0, 1500)).toBe(0);
  });
  it('haste shortens cast times', () => {
    expect(hastedCastMs(3000, 50)).toBe(2000);
  });
});

describe('stats and Life Tap', () => {
  it('Life Tap scales with Spirit and Improved Life Tap', () => {
    const p = loadParams();
    expect(lifeTapGain(220, 100, {}, p)).toBeGreaterThan(lifeTapGain(220, 50, {}, p));
    expect(lifeTapGain(220, 100, { improved_life_tap: 2 }, p)).toBeGreaterThan(lifeTapGain(220, 100, {}, p));
  });
  it('better gear profiles have more spell power and mana', () => {
    const q = playerStatsFor(50, 'quest', {});
    const g = playerStatsFor(50, 'good', {});
    expect(g.spellPower).toBeGreaterThan(q.spellPower);
    expect(g.maxMana).toBeGreaterThan(q.maxMana);
  });
  it('mob damage per swing is positive and never drops from one level to the next (A2-003)', () => {
    for (let L = 10; L <= 60; L++) {
      expect(mobAt(L).swing, `level ${L}`).toBeGreaterThan(0);
      if (L > 10) expect(mobAt(L).swing, `level ${L} vs ${L - 1}`).toBeGreaterThanOrEqual(mobAt(L - 1).swing);
    }
  });
  it('mobs get tougher with level and clamp outside the table', () => {
    expect(mobAt(50).hp).toBeGreaterThan(mobAt(40).hp);
    expect(mobAt(41).hp).toBeGreaterThan(mobAt(40).hp);
    expect(mobAt(20).hp).toBeGreaterThan(mobAt(10).hp);
    expect(mobAt(5).hp).toBe(mobAt(10).hp);
    expect(mobAt(70).hp).toBe(mobAt(60).hp);
  });
  it('Soul Harvest while casting: 2/2 gives 200% of base (+100%, all kept), 1/2 gives 75% (+50%, half kept)', () => {
    const p = loadParams();
    const base = spiritManaRegenPerSec(100);
    expect(combatRegenPerSec(100, p, null)).toBe(0);
    expect(combatRegenPerSec(100, p, { bonus: 1, castingShare: 1 })).toBeCloseTo(base * 2, 6);
    expect(combatRegenPerSec(100, p, { bonus: 0.5, castingShare: 0.5 })).toBeCloseTo(base * 0.75, 6);
  });
  it('walk between mobs: Soul Harvest also regenerates inside the five-second rule, and only its real overlap counts', () => {
    const p = { ...loadParams(), transition_sec: 8, fsr_sec: 5 };
    const base = spiritManaRegenPerSec(100);
    const r2 = { bonus: 1, castingShare: 1 };
    const r1 = { bonus: 0.5, castingShare: 0.5 };
    // No Soul Harvest: regen only after the five-second rule (3 s).
    expect(walkManaRegen(100, p, r2, 0)).toBeCloseTo(base * 3, 6);
    // Whole walk under the buff: 5 s casting rule at (1+b)*share, then 3 s at (1+b).
    expect(walkManaRegen(100, p, r2, 10)).toBeCloseTo(base * (5 * 2 + 3 * 2), 6);
    expect(walkManaRegen(100, p, r1, 10)).toBeCloseTo(base * (5 * 0.75 + 3 * 1.5), 6);
    // Buff ends 1 s after the five-second rule: 5 s at (1+b)*share, 1 s at (1+b), 2 s at base.
    expect(walkManaRegen(100, p, r2, 6)).toBeCloseTo(base * (5 * 2 + 1 * 2 + 2), 6);
    // Buff ends inside the five-second rule: 3 s at (1+b)*share, then 3 s at base.
    expect(walkManaRegen(100, p, r1, 3)).toBeCloseTo(base * (3 * 0.75 + 3), 6);
    expect(walkManaRegen(100, p, r1, 10)).toBeLessThan(walkManaRegen(100, p, r2, 10));
  });
});

describe('Improved Corruption', () => {
  it('5/5 makes Corruption instant; 3/5 leaves 0.8 s', () => {
    const p = loadParams();
    const c = getSpell('corruption');
    const r = rankAt('corruption', 'max', 50)!;
    expect(castMsOf(c, r, 0, p, 2000)).toBe(0);
    expect(castMsOf(c, r, 0, p, 1200)).toBe(800);
  });
});

describe('Classic base data and formulas (cmangos)', () => {
  it('Stamina and Intellect conversion: first 20 points give 1, then 15 health (hotfix 1 Dec 2026, was 10) and 15 mana', () => {
    expect(healthFromStamina(20)).toBe(20);
    expect(healthFromStamina(45)).toBe(20 + 25 * 15);
    expect(manaFromIntellect(79)).toBe(20 + 59 * 15);
  });
  it('Classic warlock regeneration: mana (Spirit/5 + 15) per 2 s, health (Spirit x 0.12 + 1.5) per 2 s', () => {
    expect(spiritManaRegenPerSec(75)).toBeCloseTo(15, 6);
    expect(healthRegenPerSec(75)).toBeCloseTo(5.25, 6);
  });
  it('level 1 measured in game before the 1 Dec hotfix (10 health per Stamina): gnome (Sta 20, Int 25) 43 health and 194 mana; human (Sta 21, Int 22) 53 health (now 58) and 140 mana', () => {
    expect(maxHealthOf(1, 20)).toBe(43);
    expect(maxHealthOf(1, 21)).toBe(58);
    expect(maxManaOf(1, 25, 1.05)).toBe(194);
    expect(maxManaOf(1, 22)).toBe(140);
  });
  it('level 31 measured in game before the 1 Dec hotfix: gnome Stamina 72 gave 938 health (now 938 + 5 x 52 = 1198), Intellect 89 gives 1815 mana (no base mana offset)', () => {
    expect(maxHealthOf(31, 72)).toBe(938 + 5 * 52);
    expect(maxManaOf(31, 89, 1.05)).toBe(1815);
    expect(manaBaseOffset(1)).toBe(31);
    expect(manaBaseOffset(31)).toBe(0);
    expect(manaBaseOffset(50)).toBe(0);
    expect(manaBaseOffset(16)).toBeCloseTo(15.5, 6);
  });
  it('gnome warlock at level 40: base stats from player_levelstats and warlock base health and mana', () => {
    const s = playerStatsFor(40, 'quest', {});
    // base HP 634 + stamina (45 + 20 gear, 15 health per point above 20 since the 1 Dec 2026 hotfix); mana (923 + Intellect (79 + 20)) x 1.05 (no Forever offset above level 31)
    expect(s.maxHp).toBe(Math.round(634 + 20 + 15 * (65 - 20)));
    expect(s.maxMana).toBe(Math.round((923 + 20 + 15 * (99 - 20)) * 1.05));
    expect(s.spirit).toBe(75 + 10);
  });
  it('Demonic Embrace raises health through Stamina, Fel Vitality raises mana', () => {
    const a = playerStatsFor(50, 'average', {});
    expect(playerStatsFor(50, 'average', { demonic_embrace: 5 }).maxHp).toBeGreaterThan(a.maxHp);
    expect(playerStatsFor(50, 'average', { fel_vitality: 3 }).maxMana).toBeCloseTo(a.maxMana * 1.15, -1);
  });
  it('vendor drink and food rates follow the Forever tooltips of 25 Nov by level, times 1.25 (hotfix 1 Dec 2026)', () => {
    expect(playerStatsFor(40, 'average', {}).drinkManaPerSec).toBeCloseTo((1.25 * 1915) / 30, 1);
    expect(playerStatsFor(50, 'average', {}).drinkManaPerSec).toBeCloseTo((1.25 * 2821) / 30, 1);
    expect(playerStatsFor(50, 'average', {}).foodHpPerSec).toBeCloseTo((1.25 * 2065) / 30, 1);
  });
  it('normal mobs: Classic health at level 40 and 50, armor from class level stats', () => {
    expect(mobAt(40).hp).toBe(1753);
    expect(mobAt(50).hp).toBe(2769);
    expect(mobAt(50).armor).toBe(2999);
  });
  it('pets: base health with the 10 Nov +15%, Voidwalker +40, scaled by what was measured in game and +25% (8 Dec); demon armor ranks by level', () => {
    expect(petBaseAt('voidwalker', 40).hp).toBeCloseTo((2052 + 40) * 1.15 * 0.7535 * 1.25, 6);
    expect(demonArmorOf(45, {})).toBe(390);
    expect(demonArmorOf(45, { demonic_aegis: 2 })).toBeCloseTo(390 * 1.3, 6);
  });
});

describe('unconfirmed data is flagged for the owner (A2-008, A2-010)', () => {
  it('Immolate (derived direct damage, single-source rank levels) carries verify with a reason', () => {
    const immolate = spellsJson.spells.find((x: { id: string }) => x.id === 'immolate') as { verify?: boolean; source: string };
    expect(immolate.verify).toBe(true);
    expect(immolate.source).toMatch(/DERIVED/);
  });
  it('the guessed food durations of levels 1-24 are flagged, the tooltip rows are not', () => {
    const flagged = walkVerify(levelsJson.consumables, 'consumables', []).map((i) => i.path);
    expect(flagged).toEqual(['consumables.food[0]', 'consumables.food[1]', 'consumables.food[2]']);
    expect(levelsJson.consumables.food.slice(0, 3).map((f) => f.fromLevel)).toEqual([1, 5, 15]);
    const src = levelsJson.consumables.source;
    expect(src.split('could not be parsed').length - 1).toBe(1); // the sentence is no longer duplicated
  });
});
