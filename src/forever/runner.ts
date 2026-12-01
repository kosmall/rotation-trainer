// Sessions of consecutive pulls with carried mana/HP, rest breaks (Life Tap, drink, eat), and the
// aggregated per-cell metrics (build x level x gear profile) including kills per hour.

import { ranksAt, type BuildVariant, type PicksOptions } from './builds';
import { grantDemonicEnergiesMana, simulatePull, type PullConfig } from './fight';
import { rankAt } from './spells';
import { effectNum, rank as rk, soulHarvest, sacrificeDemon, summonDemon, type DemonState } from './effects';
import { lifeTapWanted, needsBreak } from './policy';
import { consumeShadowsAt, demonsAt, gcdMs, healthFunnelAt, healthRegenPerSec, lifeTapGain, lifeTapHealthCost, playerStatsFor, spiritManaRegenPerSec, walkManaRegen } from './stats';
import type { DataRotation } from './rotation-spec';
import type { Ranks } from './talents';
import type { Params, StatDelta } from './types';

export interface CellConfig {
  variant: BuildVariant;
  level: number;
  profile: string;
  params: Params;
  mobs?: 1 | 2 | 3;
  /** Talent ranks override (optimizer); default: the variant's picks at the level (see `picks`). */
  ranks?: Ranks;
  picks?: PicksOptions;
  /** A rotation given as data (build discovery); default: the variant's built-in rotation code. */
  rotation?: DataRotation;
  /** Extra stats on top of the gear profile (equivalency points). */
  statDelta?: StatDelta;
}

export interface RestInput {
  mana: number;
  hp: number;
  maxMana: number;
  maxHp: number;
  drinkPerSec: number;
  foodPerSec: number;
  params: Params;
}

export interface RestPlan {
  drinkSec: number;
  eatSec: number;
  restSec: number;
  mana: number;
  hp: number;
}

const REST_CAP_SEC = 600;

/**
 * A food and water break (only taken when HP is below `break_hp_pct`): eat until HP is full. With
 * `eat_and_drink_together` the warlock drinks only while eating (as little as possible; Life Tap
 * fills the rest of the mana afterwards); otherwise he also drinks to `rest_to_mana_pct`. A break for
 * mana alone (HP already full, `break_mana_pct`) always drinks to the target.
 */
export function planRest(i: RestInput): RestPlan {
  const p = i.params;
  const targetMana = i.maxMana * (p.drink_to_mana_pct > 0 ? p.drink_to_mana_pct : p.rest_to_mana_pct);
  const targetHp = i.maxHp * p.rest_to_hp_pct;
  const eatSec = i.hp >= targetHp ? 0 : i.foodPerSec > 0 ? Math.min(REST_CAP_SEC, (targetHp - i.hp) / i.foodPerSec) : REST_CAP_SEC;
  const needDrink = i.mana >= targetMana ? 0 : i.drinkPerSec > 0 ? Math.min(REST_CAP_SEC, (targetMana - i.mana) / i.drinkPerSec) : REST_CAP_SEC;
  let drinkSec: number;
  let restSec: number;
  if (!p.eat_and_drink_together) {
    drinkSec = needDrink;
    restSec = eatSec + drinkSec;
  } else if (p.drink_to_mana_pct > 0) {
    drinkSec = needDrink;
    restSec = Math.max(eatSec, drinkSec);
  } else if (eatSec > 0) {
    drinkSec = Math.min(needDrink, eatSec);
    restSec = eatSec;
  } else {
    // Nothing to eat (a break for mana alone): drinking is the whole break, otherwise it would last 0 s and restore nothing.
    drinkSec = needDrink;
    restSec = needDrink;
  }
  return { eatSec, drinkSec, restSec, mana: Math.min(i.maxMana, i.mana + i.drinkPerSec * drinkSec), hp: Math.max(i.hp, targetHp) };
}

export interface SessionResult {
  seed: number;
  totalSec: number;
  kills: number;
  pulls: number;
  pullSec: number;
  restSec: number;
  drinkSec: number;
  eatSec: number;
  lifeTapSec: number;
  transitionSec: number;
  resummonSec: number;
  deathSec: number;
  /** Time spent channelling Health Funnel between pulls (part of restSec). */
  funnelSec: number;
  /** Consume Shadows channels of the Voidwalker, and the time they added beyond Health Funnel and food (part of restSec). */
  consumeUses: number;
  consumeSec: number;
  /** The demon's health fraction at the start of each pull, summed, and the pulls with a demon. */
  petStartHpSum: number;
  petPulls: number;
  breaks: number;
  pullsWithoutBreak: number;
  deaths: number;
  petDeaths: number;
  manaSpent: number;
  manaFromLifeTap: number;
  damageTaken: number;
  healed: number;
  /** Net health lost (damage taken minus healed) as a fraction of maximum health, summed over the pulls: the player's, and the demon's (pulls with a demon). */
  hpLostFrac: number;
  petHpLost: number;
  petHpLostFrac: number;
  gcdBusyMs: number;
  castWasteMs: number;
  castCount: number;
  ttkPerMob: number[];
  threatSwitches: number;
  timeouts: number;
  eurekaUses: number;
}

/**
 * The seed of pull `i` of a session. Up to the largest integer a double holds exactly it is the original
 * `sessionSeed * 100003 + i` (so every result for the usual seeds stays as it was). Above that the product
 * is rounded and neighbouring pulls collapse onto one value, so a 32-bit hash of the pair is used instead.
 */
export function pullSeed(sessionSeed: number, i: number): number {
  const plain = sessionSeed * 100003 + i;
  if (Math.abs(plain) <= Number.MAX_SAFE_INTEGER) return plain;
  const text = `${sessionSeed}:${i}`;
  let h = 0x811c9dc5;
  for (let k = 0; k < text.length; k++) {
    h ^= text.charCodeAt(k);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function killsPerHour(kills: number, totalSec: number): number {
  return totalSec > 0 ? (3600 * kills) / totalSec : 0;
}

export function runSession(cfg: CellConfig, seed: number): SessionResult {
  const { variant, level, params } = cfg;
  const ranks = cfg.ranks ?? ranksAt(variant, level, cfg.picks);
  const stats = playerStatsFor(level, cfg.profile, ranks, cfg.statDelta);
  const gcd = gcdMs(params.haste_pct, params);
  const ltRank = rankAt('life_tap', 'max', level);
  const out: SessionResult = {
    seed, totalSec: 0, kills: 0, pulls: 0, pullSec: 0, restSec: 0, drinkSec: 0, eatSec: 0, lifeTapSec: 0, transitionSec: 0, resummonSec: 0, deathSec: 0, breaks: 0,
    pullsWithoutBreak: 0, deaths: 0, petDeaths: 0, funnelSec: 0, consumeUses: 0, consumeSec: 0, petStartHpSum: 0, petPulls: 0, manaSpent: 0, manaFromLifeTap: 0, damageTaken: 0, healed: 0, hpLostFrac: 0, petHpLost: 0, petHpLostFrac: 0, gcdBusyMs: 0, castWasteMs: 0, castCount: 0, ttkPerMob: [],
    threatSwitches: 0, timeouts: 0, eurekaUses: 0,
  };
  let mana = stats.maxMana * params.rest_to_mana_pct;
  let hp = stats.maxHp * params.rest_to_hp_pct;
  const pull: PullConfig = { variant, level, profile: cfg.profile, params, mobs: cfg.mobs, ranks, statDelta: cfg.statDelta, ...(cfg.rotation ? { rotation: cfg.rotation } : {}) };
  const ltCost = ltRank ? lifeTapHealthCost(ltRank.base ?? 0, stats.spirit, params) : 0;
  // Soul Harvest left when the last pull ended; whatever time passes before the next pull (death, resummon, walk, taps, funnel, break) is taken off it.
  let shLeftMs = 0;
  // Gnome Eureka!: cooldown and buff left, as they were when the last pull ended; the time since then is taken off at the next pull.
  let eurekaCdMs = 0;
  let eurekaBuffMs = 0;
  let lastPullEndSec = 0;
  const sh = soulHarvest(ranks);
  const ltGain = ltRank ? lifeTapGain(ltRank.base ?? 0, stats.spirit, ranks, params) : 0;
  const funnel = healthFunnelAt(level, ranks);
  const consume = consumeShadowsAt(level, ranks);
  // The demon's health between pulls: undefined = full (just summoned).
  let petHp: number | undefined;
  let petMax = 0;
  // The demon's mana between pulls, same convention: undefined = full. An Imp has no mana regeneration (as in the fight).
  let petMana: number | undefined;
  let petMaxMana = 0;
  let petKindLast: string | null = null;
  const petRegen = (sec: number): void => {
    if (petHp !== undefined) petHp = Math.min(petMax, petHp + petMax * params.pet_ooc_regen_pct_per_sec * sec);
    if (petMana !== undefined && petKindLast !== 'imp') petMana = Math.min(petMaxMana, petMana + petMaxMana * params.pet_ooc_mana_pct_per_sec * sec);
  };
  // Demonic Sacrifice: the buff of a sacrificed Voidwalker (mana) or Felhunter (health) ticks all the time, as in the fight.
  const own = demonsAt(variant, level, cfg.mobs ?? params.mobs_per_pull);
  let demons: DemonState = { out: null, sacrificed: null };
  if (own.sacrificed && rk(ranks, 'demonic_sacrifice') > 0) demons = sacrificeDemon({ out: own.sacrificed, sacrificed: null });
  if (own.pet) demons = summonDemon(demons, own.pet, rk(ranks, 'demonic_pact') > 0);
  const sacOn = rk(ranks, 'demonic_sacrifice') > 0;
  const sacManaPerSec = sacOn && demons.sacrificed === 'voidwalker' ? (effectNum('demonic_sacrifice', 'voidwalkerManaPctPer4s') * stats.maxMana) / 4 : 0;
  const sacHpPerSec = sacOn && demons.sacrificed === 'felhunter' ? (effectNum('demonic_sacrifice', 'felhunterHealPctPer4s') * stats.maxHp) / 4 : 0;
  /** Out-of-combat time during which only the sacrifice regenerates (the walk, drinking and eating have their own rates). */
  const sacRegen = (sec: number): void => {
    if (sec <= 0) return;
    mana = Math.min(stats.maxMana, mana + sacManaPerSec * sec);
    hp = Math.min(stats.maxHp, hp + sacHpPerSec * sec);
  };
  /** Life Tap time of the current walk to the next mob: the first `transition_sec` of it is free (the tap is instant, cast while walking). */
  let walkTapSec = 0;
  /** Between mobs: Life Tap by the rules (it spends HP). Returns the number of taps. */
  const tapBetweenMobs = (): number => {
    let taps = 0;
    while (ltRank && taps < 40 && mana < stats.maxMana && hp - ltCost >= stats.maxHp * params.lt_safety_hp_pct && lifeTapWanted(mana, stats.maxMana, hp, stats.maxHp, params, true)) {
      const got = Math.min(ltGain, stats.maxMana - mana);
      mana += got;
      hp -= ltCost;
      out.manaFromLifeTap += got;
      // Demonic Energies: the living demon gets its share of the mana as in the fight (undefined = full, nothing to add).
      if (petMana !== undefined) petMana = grantDemonicEnergiesMana(ranks, got, petMana, petMaxMana);
      taps++;
    }
    if (taps > 0) {
      const tapSec = (taps * gcd) / 1000;
      const paidBefore = Math.max(0, walkTapSec - params.transition_sec);
      walkTapSec += tapSec;
      const paid = Math.max(0, walkTapSec - params.transition_sec) - paidBefore;
      out.lifeTapSec += tapSec;
      out.restSec += paid;
      out.totalSec += paid;
      sacRegen(paid);
    }
    return taps;
  };
  for (let i = 0; i < params.session_pulls; i++) {
    // Between mobs: Life Tap by the rules first (it spends HP), then food and water if HP is below the break threshold.
    walkTapSec = 0;
    tapBetweenMobs();
    // Consume Shadows: a hurt Voidwalker heals itself for its own mana, out of combat only. It has to stand still for
    // the channel, which it can do while the warlock channels Health Funnel or eats; what is left over is waited for.
    let consumeWaitSec = 0;
    if (consume && petKindLast === 'voidwalker' && petHp !== undefined && petMana !== undefined && petHp < petMax * params.pet_consume_below_pct && petMana >= consume.mana) {
      petMana -= consume.mana;
      petHp = Math.min(petMax, petHp + consume.heal);
      consumeWaitSec = consume.channelSec;
      out.consumeUses++;
    }
    const funnelBefore = out.funnelSec;
    let breakSec = 0;
    // Health Funnel a hurt demon: one channel, standing still, paid with health (food restores it in the next break).
    if (funnel && petHp !== undefined && petHp < petMax * params.pet_funnel_below_pct) {
      const floor = stats.maxHp * params.lt_safety_hp_pct;
      let sec = 0;
      while (sec < funnel.channelSec && petHp < petMax * params.pet_funnel_to_pct) {
        const cost = funnel.costPerSec + (sec === 0 ? funnel.costBase : 0);
        if (hp - cost < floor) break;
        hp -= cost;
        petHp = Math.min(petMax, petHp + funnel.healPerSec);
        petRegen(1);
        sacRegen(1);
        sec++;
      }
      out.funnelSec += sec;
      out.restSec += sec;
      out.totalSec += sec;
    }
    if (needsBreak(hp, stats.maxHp, params, mana, stats.maxMana)) {
      const plan = planRest({ mana, hp, maxMana: stats.maxMana, maxHp: stats.maxHp, drinkPerSec: stats.drinkManaPerSec + (params.drink_adds_spirit_regen ? spiritManaRegenPerSec(stats.spirit) : 0), foodPerSec: stats.foodHpPerSec, params });
      if (plan.restSec > 0) {
        mana = plan.mana;
        hp = plan.hp;
        out.restSec += plan.restSec;
        out.drinkSec += plan.drinkSec;
        out.eatSec += plan.eatSec;
        out.breaks++;
        breakSec = plan.restSec;
        out.totalSec += plan.restSec;
        petRegen(plan.restSec);
        sacRegen(plan.restSec);
        // The break leaves HP full and mana lower than the between-mobs rule wants: tap again on the way to the next mob.
        tapBetweenMobs();
      } else out.pullsWithoutBreak++; // already at the targets: no break to take
    } else out.pullsWithoutBreak++;
    const waitSec = Math.max(0, consumeWaitSec - (out.funnelSec - funnelBefore) - breakSec);
    if (waitSec > 0) {
      out.consumeSec += waitSec;
      out.restSec += waitSec;
      out.totalSec += waitSec;
      mana = Math.min(stats.maxMana, mana + spiritManaRegenPerSec(stats.spirit) * waitSec);
      hp = Math.min(stats.maxHp, hp + healthRegenPerSec(stats.spirit) * waitSec);
      petRegen(waitSec);
      sacRegen(waitSec);
      // health came back while waiting: the between-mobs rule may want another tap
      tapBetweenMobs();
    }
    const gapMs = (out.totalSec - lastPullEndSec) * 1000;
    const r = simulatePull(
      { ...pull, startPetHp: petHp, startPetMana: petMana, startMana: mana, startHp: hp, startSoulHarvestMs: Math.max(0, shLeftMs - gapMs), startEurekaCdMs: Math.max(0, eurekaCdMs - gapMs), startEurekaBuffMs: Math.max(0, eurekaBuffMs - gapMs) },
      pullSeed(seed, i),
    );
    out.eurekaUses += r.eurekaUses;
    eurekaCdMs = r.eurekaCdLeftMs;
    eurekaBuffMs = r.eurekaBuffLeftMs;
    out.pulls++;
    out.kills += r.mobsKilled;
    out.pullSec += r.pullSec;
    out.totalSec += r.pullSec;
    lastPullEndSec = out.totalSec;
    out.manaSpent += r.manaSpent;
    out.manaFromLifeTap += r.manaFromLifeTap;
    out.lifeTapSec += (r.lifeTapCount * gcd) / 1000;
    out.damageTaken += r.damageTaken;
    out.healed += r.healed;
    if (r.maxHp > 0) out.hpLostFrac += (r.damageTaken - r.healed) / r.maxHp;
    if (r.petMaxHp > 0) {
      out.petHpLost += r.petHpLost - r.petHpHealed;
      out.petHpLostFrac += (r.petHpLost - r.petHpHealed) / r.petMaxHp;
    }
    out.gcdBusyMs += r.gcdBusyMs;
    out.castWasteMs += r.castWasteMs;
    out.castCount += r.castCount;
    out.threatSwitches += r.threatSwitches;
    if (r.timedOut) out.timeouts++;
    if (r.mobsKilled > 0) out.ttkPerMob.push(r.pullSec / r.mobsKilled);
    mana = r.endMana;
    hp = r.endHp;
    if (r.petMaxHp > 0) {
      out.petPulls++;
      out.petStartHpSum += petHp === undefined ? 1 : petHp / r.petMaxHp;
      petMax = r.petMaxHp;
      petMaxMana = r.petMaxMana;
      petKindLast = r.petKind;
      // a demon that died is summoned again (the penalty below) with full health and mana
      petHp = r.petDied ? undefined : r.endPetHp;
      petMana = r.petDied ? undefined : r.endPetMana;
    }
    if (r.playerDied) {
      out.deaths++;
      out.deathSec += params.death_penalty_sec;
      out.totalSec += params.death_penalty_sec;
      mana = stats.maxMana * params.rest_to_mana_pct;
      hp = stats.maxHp * params.rest_to_hp_pct;
      petHp = undefined;
      petMana = undefined;
    }
    if (r.petDied) {
      out.petDeaths++;
      out.resummonSec += params.pet_resummon_sec;
      out.totalSec += params.pet_resummon_sec;
    }
    out.transitionSec += params.transition_sec;
    out.totalSec += params.transition_sec;
    // Spirit mana regeneration resumes `fsr_sec` after the last cast (Classic five-second rule); Soul Harvest
    // keeps running after the kill and regenerates inside that rule too. Health regenerates out of combat.
    shLeftMs = r.soulHarvestLeftMs;
    // The buff runs down during the death penalty and the resummon, which come before the walk.
    const shAtWalkSec = Math.max(0, r.soulHarvestLeftMs / 1000 - (r.playerDied ? params.death_penalty_sec : 0) - (r.petDied ? params.pet_resummon_sec : 0));
    mana = Math.min(stats.maxMana, mana + walkManaRegen(stats.spirit, params, sh, shAtWalkSec));
    hp = Math.min(stats.maxHp, hp + healthRegenPerSec(stats.spirit) * params.transition_sec);
    sacRegen(params.transition_sec);
    petRegen(params.transition_sec);
  }
  return out;
}

export interface CellMetrics {
  variant: string;
  level: number;
  profile: string;
  sessions: number;
  kills: number;
  killsPerHour: number;
  killsPerHourStd: number;
  ttkMean: number;
  ttkStd: number;
  manaPerKill: number;
  netManaPerKill: number;
  hpPerKill: number;
  /** Net health lost per kill as a percent of the warlock's maximum health. */
  hpPctPerKill: number;
  /** The same for the demon (health, percent of its maximum); null without a demon. */
  petHpPerKill: number | null;
  petHpPctPerKill: number | null;
  drinkSecPerKill: number;
  eatSecPerKill: number;
  lifeTapSecPerKill: number;
  restSecPerKill: number;
  downtimeShare: number;
  breaksPerHour: number;
  killsPerBreak: number;
  breakFreePullPct: number;
  gcdUtil: number;
  gcdWasteSecPerKill: number;
  gcdWasteShare: number;
  deathsPerHour: number;
  petDeathsPerHour: number;
  /** The demon's mean health at the start of a pull, percent; null without a demon. */
  petHpStartPct: number | null;
  funnelSecPerKill: number;
  threatSwitchesPerKill: number;
  timeoutPct: number;
  eurekaPerHour: number;
}

const mean = (xs: readonly number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
export const std = (xs: readonly number[]): number => {
  if (xs.length < 2) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / (xs.length - 1));
};

export function aggregate(cfg: CellConfig, sessions: readonly SessionResult[]): CellMetrics {
  const sum = (f: (s: SessionResult) => number): number => sessions.reduce((a, s) => a + f(s), 0);
  const kills = sum((s) => s.kills);
  const total = sum((s) => s.totalSec);
  const pulls = sum((s) => s.pulls);
  const perKill = (x: number): number => (kills > 0 ? x / kills : 0);
  const downtime = sum((s) => s.restSec + s.resummonSec + s.deathSec);
  const ttks = sessions.flatMap((s) => s.ttkPerMob);
  return {
    variant: cfg.variant.id, level: cfg.level, profile: cfg.profile, sessions: sessions.length, kills,
    killsPerHour: killsPerHour(kills, total),
    killsPerHourStd: std(sessions.map((s) => killsPerHour(s.kills, s.totalSec))),
    ttkMean: perKill(sum((s) => s.pullSec)),
    ttkStd: std(ttks),
    manaPerKill: perKill(sum((s) => s.manaSpent)),
    netManaPerKill: perKill(sum((s) => s.manaSpent - s.manaFromLifeTap)),
    hpPerKill: perKill(sum((s) => s.damageTaken - s.healed)),
    hpPctPerKill: perKill(100 * sum((s) => s.hpLostFrac)),
    petHpPerKill: sum((s) => s.petPulls) > 0 ? perKill(sum((s) => s.petHpLost)) : null,
    petHpPctPerKill: sum((s) => s.petPulls) > 0 ? perKill(100 * sum((s) => s.petHpLostFrac)) : null,
    drinkSecPerKill: perKill(sum((s) => s.drinkSec)),
    eatSecPerKill: perKill(sum((s) => s.eatSec)),
    lifeTapSecPerKill: perKill(sum((s) => s.lifeTapSec)),
    restSecPerKill: perKill(sum((s) => s.restSec)),
    downtimeShare: total > 0 ? downtime / total : 0,
    breaksPerHour: total > 0 ? (3600 * sum((s) => s.breaks)) / total : 0,
    killsPerBreak: sum((s) => s.breaks) > 0 ? kills / sum((s) => s.breaks) : kills,
    breakFreePullPct: pulls > 0 ? (100 * sum((s) => s.pullsWithoutBreak)) / pulls : 0,
    gcdUtil: sum((s) => s.pullSec) > 0 ? sum((s) => s.gcdBusyMs) / 1000 / sum((s) => s.pullSec) : 0,
    gcdWasteSecPerKill: perKill(sum((s) => s.castWasteMs) / 1000),
    gcdWasteShare: sum((s) => s.gcdBusyMs) > 0 ? sum((s) => s.castWasteMs) / sum((s) => s.gcdBusyMs) : 0,
    deathsPerHour: total > 0 ? (3600 * sum((s) => s.deaths)) / total : 0,
    petDeathsPerHour: total > 0 ? (3600 * sum((s) => s.petDeaths)) / total : 0,
    petHpStartPct: sum((s) => s.petPulls) > 0 ? (100 * sum((s) => s.petStartHpSum)) / sum((s) => s.petPulls) : null,
    funnelSecPerKill: perKill(sum((s) => s.funnelSec)),
    threatSwitchesPerKill: perKill(sum((s) => s.threatSwitches)),
    timeoutPct: pulls > 0 ? (100 * sum((s) => s.timeouts)) / pulls : 0,
    eurekaPerHour: total > 0 ? (3600 * sum((s) => s.eurekaUses)) / total : 0,
  };
}

/** Runs `sessions` sessions (seeds seed+1..seed+n) and aggregates; `raw` keeps them for paired duels. */
export function runCell(cfg: CellConfig, sessions: number, seed: number): { metrics: CellMetrics; raw: SessionResult[] } {
  const raw: SessionResult[] = [];
  for (let i = 1; i <= sessions; i++) raw.push(runSession(cfg, seed + i));
  return { metrics: aggregate(cfg, raw), raw };
}
