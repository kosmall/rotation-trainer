import baseJson from './data/classic_base.json';
import levelsJson from './data/levels.json';
import type { PetRule } from './builds';
import { petRuleAt, type LevelRule } from './level-rules';
import type { Params, PetKind, StatDelta } from './types';
import type { Ranks } from './talents';
import { effectNum } from './effects';
import type { GearTotals } from './web/gear';

type Pair = [number, number];
interface BaseRow { hp: number; mana: number }
interface StatRow { str: number; agi: number; sta: number; int: number; spi: number }
interface MobRow { hp: number; armor: number; swing: number }
interface PetRow { hp: number; mana: number; armor: number; sta: number }
const BASE = baseJson as unknown as {
  warlock: Record<string, BaseRow>;
  gnomeWarlockBase: Record<string, StatRow>;
  mob: Record<string, MobRow>;
  pet: Record<string, Record<string, PetRow>>;
  petMeleeAvgPerSwing: Record<string, Record<string, number>>;
  foreverObserved: { manaBaseOffset: number; gnomeMaxManaMult: number };
};
const LV = levelsJson as unknown as {
  profiles: Record<string, Record<string, Pair> | string | boolean>;
  consumables: { drinkMult: number; foodMult: number; drink: { fromLevel: number; manaPerSec: number }[]; food: { fromLevel: number; hpPerSec: number }[] };
  demonArmor: { ranks: [number, number][] };
  pets: Record<string, Record<string, unknown>>;
};

export const PROFILE_IDS: readonly string[] = ['quest', 'average', 'good'];

/** The profile id of the player's own items (their totals are registered per job, see `registerGearProfile`). */
export const MY_GEAR = 'mine';
let myGear: GearTotals | null = null;
export function registerGearProfile(totals: GearTotals | null): void {
  myGear = totals;
}

/**
 * The table level a (possibly out-of-table) level stands for. The Classic tables have level 1 and levels 10-60 only, so the
 * rule is explicit: the level is rounded to a whole level, levels 2-9 use the level 10 row and levels above 60 the level 60
 * row, and everything else that grows with the level (gear profile growth, mana base offset, consumable rates) uses this same
 * table level, so fractional or clamped levels never mix rounded tables with unrounded growth. A level below 1 or a
 * non-finite one is a caller bug and throws. The UI and API only reach whole levels 10-60.
 */
export function statLevel(level: number): number {
  if (!Number.isFinite(level) || level < 1) throw new RangeError(`level ${level}: expected a finite level of at least 1`);
  const r = Math.round(level);
  return r <= 1 ? 1 : Math.min(60, Math.max(10, r));
}

const clampLevel = (level: number): string => String(statLevel(level));

/** GCD in ms: fixed 1.5 s unless haste shortens it (`haste_shortens_gcd`), never below `min_gcd_ms`. */
export function gcdMs(hastePct: number, params: Params): number {
  if (!params.haste_shortens_gcd) return params.gcd_ms;
  return Math.max(params.min_gcd_ms, Math.round(params.gcd_ms / (1 + hastePct / 100)));
}

/** Cast time with haste; haste always shortens casts. */
export function hastedCastMs(baseMs: number, hastePct: number): number {
  return Math.round(baseMs / (1 + hastePct / 100));
}

/** Milliseconds of GCD a cast leaves unused: casts shorter than the GCD do not speed up the next spell. */
export function gcdWasteMs(castMs: number, gcd: number): number {
  return castMs > 0 && castMs < gcd ? gcd - castMs : 0;
}

export interface MobStats { hp: number; swing: number; armor: number }

/** Normal same-level mob (WoW Classic data, classic_base.json); levels outside the table follow `statLevel`. */
export function mobAt(level: number): MobStats {
  const m = BASE.mob[clampLevel(level)] as MobRow;
  return { hp: m.hp, swing: m.swing, armor: m.armor };
}

/** Forever mob health over the Classic table: `mob_hp_mult` x (1 + `mob_hp_slope` x (60 - level)); the slope part is 0 from level 60. */
export function mobHpFactor(level: number, params: Pick<Params, 'mob_hp_mult' | 'mob_hp_slope'>): number {
  return params.mob_hp_mult * (1 + params.mob_hp_slope * Math.max(0, 60 - level));
}

export function mobHp(level: number, params: Pick<Params, 'mob_hp_mult' | 'mob_hp_slope'>): number {
  return mobAt(level).hp * mobHpFactor(level, params);
}

export interface PlayerStats {
  level: number;
  maxHp: number;
  maxMana: number;
  stamina: number;
  intellect: number;
  spellPower: number;
  spirit: number;
  critPct: number;
  hitPct: number;
  armor: number;
  foodHpPerSec: number;
  drinkManaPerSec: number;
}

const prof = (profile: string, key: string, level: number): number => {
  if (profile === MY_GEAR) {
    if (!myGear) throw new Error('my gear: no items were given to the job');
    return (myGear as unknown as Record<string, number>)[key] ?? 0;
  }
  const p = (LV.profiles as Record<string, Record<string, Pair>>)[profile];
  if (!p || !p[key]) throw new Error(`unknown gear profile ${profile}`);
  const [at40, per] = p[key] as Pair;
  return Math.max(0, at40 + per * (level - 40));
};

/**
 * Stamina to health: the first 20 points give 1 each, the rest 15 each (Blizzard hotfix 1 Dec 2026: "now provides 15 health
 * per point (was 10 health per point) of Stamina above 20 points"; Classic and Forever until 30 Nov: 10).
 */
export const HEALTH_PER_STAMINA = 15;
export function healthFromStamina(sta: number): number {
  return Math.min(sta, 20) + HEALTH_PER_STAMINA * Math.max(sta - 20, 0);
}

/** Classic Intellect to mana: the first 20 points give 1 each, the rest 15 each. */
export function manaFromIntellect(int: number): number {
  return Math.min(int, 20) + 15 * Math.max(int - 20, 0);
}

function consumableRate(list: { fromLevel: number; manaPerSec?: number; hpPerSec?: number }[], level: number, key: 'manaPerSec' | 'hpPerSec'): number {
  let rate = list[0]?.[key] ?? 0;
  for (const c of list) if (level >= c.fromLevel) rate = c[key] ?? rate;
  return rate;
}

/** Maximum health: Classic base health of the level + Stamina conversion (verified at level 1: 43 and 53). */
export function maxHealthOf(level: number, stamina: number): number {
  return Math.round((BASE.warlock[clampLevel(level)] as BaseRow).hp + healthFromStamina(stamina));
}

/** Forever base mana minus Classic base mana: +31 at level 1 (measured), 0 at level 31 (measured), linear between, 0 above. */
export function manaBaseOffset(level: number): number {
  const o = BASE.foreverObserved as unknown as { manaBaseOffset: number; manaBaseOffsetZeroFromLevel: number };
  if (level <= 1) return o.manaBaseOffset;
  if (level >= o.manaBaseOffsetZeroFromLevel) return 0;
  return (o.manaBaseOffset * (o.manaBaseOffsetZeroFromLevel - level)) / (o.manaBaseOffsetZeroFromLevel - 1);
}

/**
 * Maximum mana: (Classic base mana + the measured Forever offset (31 at level 1, 0 from level 31) + Intellect conversion) x racial
 * multiplier (gnome Expansive Mind +5% maximum mana). Verified at level 1: human Intellect 22 -> 140,
 * gnome Intellect 25 -> 194.
 */
export function maxManaOf(level: number, intellect: number, racialMult = 1): number {
  const base = (BASE.warlock[clampLevel(level)] as BaseRow).mana + manaBaseOffset(statLevel(level));
  return Math.round((base + manaFromIntellect(intellect)) * racialMult);
}

/**
 * Player stats at a level: the gnome warlock's base stats and the warlock's base health and mana
 * (WoW Classic tables), plus the gear profile, Stamina and Intellect conversion, Gnome Expansive Mind
 * (+5% maximum mana), Demonic Embrace (+3% Stamina per rank) and Fel Vitality (+5% mana per rank).
 */
export function playerStatsFor(level: number, profile: string, ranks: Ranks, delta: StatDelta = {}): PlayerStats {
  const lv = statLevel(level);
  const base = BASE.gnomeWarlockBase[String(lv)] as StatRow;
  const sta = (base.sta + prof(profile, 'stamina', lv) + (delta.stamina ?? 0)) * (1 + effectNum('demonic_embrace', 'staminaMultPerRank') * (ranks['demonic_embrace'] ?? 0));
  const int = base.int + prof(profile, 'intellect', lv) + (delta.intellect ?? 0);
  const maxHp = maxHealthOf(level, sta);
  const maxMana = Math.round(maxManaOf(level, int, BASE.foreverObserved.gnomeMaxManaMult) * (1 + effectNum('fel_vitality', 'playerManaPerRank') * (ranks['fel_vitality'] ?? 0)));
  return {
    level,
    maxHp,
    maxMana,
    stamina: sta,
    intellect: int,
    spellPower: prof(profile, 'spellPower', lv) + (delta.spellPower ?? 0),
    spirit: base.spi + prof(profile, 'spirit', lv) + (delta.spirit ?? 0),
    critPct: prof(profile, 'critPct', lv) + (delta.critPct ?? 0),
    hitPct: prof(profile, 'hitPct', lv) + (delta.hitPct ?? 0),
    armor: base.agi * 2 + prof(profile, 'armor', lv),
    foodHpPerSec: consumableRate(LV.consumables.food, lv, 'hpPerSec') * LV.consumables.foodMult,
    drinkManaPerSec: consumableRate(LV.consumables.drink, lv, 'manaPerSec') * LV.consumables.drinkMult,
  };
}

export function demonArmorOf(level: number, ranks: Ranks): number {
  let armor = 0;
  for (const [lv, a] of LV.demonArmor.ranks) if (level >= lv) armor = a;
  return armor * (1 + effectNum('demonic_aegis', 'demonArmorMultPerRank') * (ranks['demonic_aegis'] ?? 0));
}

/** Physical damage reduction from armor (Classic formula, capped at 75%). */
export function armorReduction(armor: number, level: number): number {
  return Math.min(0.75, armor / (armor + 400 + 85 * level));
}

/** Health Life Tap costs: rank base + Spirit term (assumed, see params life_tap_spirit_coeff). */
export function lifeTapHealthCost(rankBase: number, spirit: number, params: Params): number {
  return rankBase + params.life_tap_spirit_coeff * spirit;
}

/** Mana gained by Life Tap: health cost x conversion x (1 + Improved Life Tap). */
export function lifeTapGain(rankBase: number, spirit: number, ranks: Ranks, params: Params): number {
  return lifeTapHealthCost(rankBase, spirit, params) * params.life_tap_mana_per_health * (1 + effectNum('improved_life_tap', 'gainMultPerRank') * (ranks['improved_life_tap'] ?? 0));
}

/** Spirit mana regeneration per second outside the five-second rule: warlock (Spirit/5 + 15) per 2 s tick (Classic, cmangos). */
export function spiritManaRegenPerSec(spirit: number): number {
  return (spirit / 5 + 15) / 2;
}

/** Out-of-combat health regeneration per second: warlock (Spirit x 0.12 + 1.5) per 2 s tick (Classic, cmangos). */
export function healthRegenPerSec(spirit: number): number {
  return (spirit * 0.12 + 1.5) / 2;
}

/** The part of Soul Harvest that changes mana regeneration (see `soulHarvest` in effects.ts). */
export interface RegenBuff { bonus: number; castingShare: number }

/**
 * Mana regeneration per second while fighting (always inside the five-second rule): `fsr_regen_fraction`
 * of base, or under Soul Harvest base x (1 + bonus) x castingShare (2/2: 200% of base, 1/2: 75%).
 */
export function combatRegenPerSec(spirit: number, params: Params, soulHarvest: RegenBuff | null): number {
  const base = spiritManaRegenPerSec(spirit);
  if (soulHarvest && soulHarvest.bonus > 0) return base * (1 + soulHarvest.bonus) * Math.max(soulHarvest.castingShare, params.fsr_regen_fraction);
  return base * params.fsr_regen_fraction;
}

/**
 * Mana regenerated on the walk to the next mob (`transition_sec`), with Soul Harvest running for the
 * first `shLeftSec` of it. The first `fsr_sec` are inside the five-second rule (regen as in combat),
 * the rest is normal Spirit regen, raised by the Soul Harvest bonus while it still runs.
 */
export function walkManaRegen(spirit: number, params: Params, soulHarvest: RegenBuff, shLeftSec: number): number {
  const base = spiritManaRegenPerSec(spirit);
  const total = params.transition_sec;
  const fsr = Math.min(params.fsr_sec, total);
  const sh = Math.max(0, Math.min(shLeftSec, total));
  const shInFsr = Math.min(sh, fsr);
  const shAfterFsr = Math.max(0, sh - fsr);
  const inFsr = combatRegenPerSec(spirit, params, soulHarvest) * shInFsr + combatRegenPerSec(spirit, params, null) * (fsr - shInFsr);
  const afterFsr = base * (total - fsr) + base * soulHarvest.bonus * shAfterFsr;
  return inFsr + afterFsr;
}

export interface ConsumeShadows {
  mana: number;
  heal: number;
  channelSec: number;
}

/** The Consume Shadows rank known at a level (Improved Voidwalker applied to the healing), or undefined before level 18. */
export function consumeShadowsAt(level: number, ranks: Readonly<Record<string, number>>): ConsumeShadows | undefined {
  const data = (LV.pets.voidwalker as { consumeShadows: { channelSec: number; ranks: [number, number, number][] } }).consumeShadows;
  const r = [...data.ranks].reverse().find(([from]) => level >= from);
  if (!r) return undefined;
  const talent = 1 + effectNum('improved_voidwalker', 'tormentEffectPerRank') * (ranks['improved_voidwalker'] ?? 0);
  return { mana: r[1], heal: r[2] * talent, channelSec: data.channelSec };
}

/** Mana of the Voidwalker's Torment rank known at a level (rank 1 below its level). */
export function tormentManaAt(level: number): number {
  const ranks = (LV.pets.voidwalker as { tormentRanks: [number, number][] }).tormentRanks;
  return [...ranks].reverse().find(([from]) => level >= from)?.[1] ?? ranks[0]![1];
}

export function petData(kind: string): Record<string, unknown> {
  const d = LV.pets[kind];
  if (!d) throw new Error(`unknown pet ${kind}`);
  return d;
}

/** Is the demon learned at this level (data `unlock`: Imp 1, Voidwalker 10, Succubus 20, Felhunter 30)? */
export const demonLearned = (kind: PetKind, level: number): boolean => level >= (petData(kind).unlock as number);

/**
 * The demons a build really has at a level: its own, or until that one is learned the Voidwalker (the Imp before
 * level 10), as a player would. A demon the build sacrifices must be learned too, otherwise nothing is sacrificed.
 */
export function demonsAt(
  build: { pet: PetKind | null; sacrificed: PetKind | null; pet_rules?: readonly PetRule[]; rules?: readonly LevelRule[] },
  level: number,
  mobs = 1,
): { pet: PetKind | null; sacrificed: PetKind | null } {
  const ruled = petRuleAt(build.rules, level, mobs);
  const rule = ruled ? undefined : build.pet_rules?.find((r) => level >= (r.fromLevel ?? 1) && level <= (r.toLevel ?? 60) && mobs >= (r.minMobs ?? 1) && mobs <= (r.maxMobs ?? 99));
  let pet = ruled ?? (rule ? rule.pet : build.pet);
  if (pet !== null && !demonLearned(pet, level)) pet = demonLearned('voidwalker', level) ? 'voidwalker' : 'imp';
  const sacrificed = build.sacrificed !== null && demonLearned(build.sacrificed, level) ? build.sacrificed : null;
  return { pet, sacrificed };
}

export interface PetBase { hp: number; mana: number; armor: number; meleeAvg: number }

/**
 * Blizzard hotfix 8 Dec 2026, Warlock (developers' note: "The following spells have been updated to reflect the impact of the
 * previously implemented increase in player stamina."): "All Pet Base Health increased by 25%.", "All Pet Health Scaling increased
 * by 25%.", "Pet auto attack damage reduced by 20%. This is a fix to a bug that caused pets to unintentionally receive an increase
 * to the damage they dealt." and "Health Funnel healing increased by 25%." The pet tables (Classic, and the Voidwalker's combat
 * logs of 28 Nov) and the Health Funnel ranks (Wowhead, 27 Nov) are older than the hotfix, so these factors apply on top of them.
 */
export const PET_BASE_HP_HOTFIX_MULT = 1.25;
export const PET_MELEE_HOTFIX_MULT = 0.8;
export const HEALTH_FUNNEL_HOTFIX_MULT = 1.25;
/** Health a demon gains per point of its master's Stamina: 2 (Blizzard, 3 Nov), +25% since the 8 Dec 2026 hotfix. */
export const PET_HP_PER_MASTER_STAMINA = 2 * 1.25;

/**
 * Pet base health (Classic pet_levelstats, +15% hotfix 10 Nov, Voidwalker +40, +25% hotfix 8 Dec), mana, armor and average melee
 * swing (Classic, -20% hotfix 8 Dec). A demon with `measured` factors in levels.json (the Voidwalker, from combat logs of 28 Nov)
 * has its health and melee scaled by them before the hotfix factors.
 */
export function petBaseAt(kind: string, level: number): PetBase {
  const L = clampLevel(level);
  const row = BASE.pet[kind]?.[L] as PetRow | undefined;
  if (!row) return { hp: 0, mana: 0, armor: 0, meleeAvg: 0 };
  const hp = (row.hp + (kind === 'voidwalker' ? 40 : 0)) * (kind === 'felhunter' ? 1 : 1.15);
  const measured = (LV.pets[kind] as { measured?: { baseHpMult: number; meleeMult: number } } | undefined)?.measured;
  const meleeAvg = (BASE.petMeleeAvgPerSwing[kind]?.[L] ?? 0) * (measured?.meleeMult ?? 1) * PET_MELEE_HOTFIX_MULT;
  return { hp: hp * (measured?.baseHpMult ?? 1) * PET_BASE_HP_HOTFIX_MULT, mana: row.mana, armor: row.armor, meleeAvg };
}

export interface HealthFunnel {
  healPerSec: number;
  costBase: number;
  costPerSec: number;
  channelSec: number;
}

/** The Health Funnel rank known at a level (Improved Health Funnel and the 8 Dec 2026 hotfix applied), or undefined before level 12. */
export function healthFunnelAt(level: number, ranks: Readonly<Record<string, number>>): HealthFunnel | undefined {
  const data = (levelsJson as unknown as { healthFunnel: { channelSec: number; ranks: (Omit<HealthFunnel, 'channelSec'> & { level: number })[] } }).healthFunnel;
  const r = [...data.ranks].reverse().find((x) => x.level <= level);
  if (!r) return undefined;
  const talent = ranks['improved_health_funnel'] ?? 0;
  const heal = 1 + effectNum('improved_health_funnel', 'funnelHealPerRank') * talent;
  const cost = 1 - effectNum('improved_health_funnel', 'funnelCostPerRank') * talent;
  return { healPerSec: r.healPerSec * heal * HEALTH_FUNNEL_HOTFIX_MULT, costBase: r.costBase * cost, costPerSec: r.costPerSec * cost, channelSec: data.channelSec };
}
