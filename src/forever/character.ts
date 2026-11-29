// "Moja postać": what a character should do next. The points already spent stay; the best path to the last level
// is searched with the player's own build (rotation, demon and level rules played as they are), and the path is
// compared with the order the player planned. Framework-free.

import { createRng } from '../engine/rng';
import { customVariant, type BuildVariant, type CustomBuildData } from './builds';
import { applyTunedRules, MAX_RULES } from './level-rules';
import { COMPLETE_FULL, COMPLETE_QUICK, completeBuilds, greedyPath, weightedKph, type CompleteBudget, type CompleteCtx, type CompleteResult, type CompleteRunner, type CompleteTask } from './discover/complete';
import type { Combo } from './discover/space';
import { modelledKey, randomMove } from './discover/talent-search';
import { killsPerHour, runCell } from './runner';
import { MY_GEAR, registerGearProfile } from './stats';
import { pointsAtLevel, TALENT_BY_ID, validatePicks, type Ranks } from './talents';
import { TUNE_FULL, TUNE_QUICK, tuneBuild, type TuneBudget, type TuneCtx, type TunePlan, type TuneResult, type TuneRunner, type TuneTask } from './tune';
import type { Params } from './types';
import { DEFAULT_GENES } from './web/custom';
import type { GearTotals } from './web/gear';
import { levelWeight, type Weighting } from './xp';

/** The last level the simulator covers. */
const LAST_LEVEL = 59;

export interface CharacterInput {
  build: CustomBuildData;
  /** The character's level: the first `pointsAtLevel(level)` points of the build are spent. */
  level: number;
  /** The level the path ends at (default 59). */
  toLevel?: number;
  profile: string;
  mobs: 1 | 2 | 3;
  params: Params;
  seed: number;
  /** `tune` absent: the rotation is not tuned. */
  budget: { complete: CompleteBudget; tune?: TuneBudget };
  /** Totals of the player's items, for the profile `mine`. */
  gear?: GearTotals;
  /** How the levels of the path are weighted (absent: every level the same). */
  weighting?: Weighting;
}

export const CHARACTER_FULL = { complete: COMPLETE_FULL, tune: TUNE_FULL };
export const CHARACTER_QUICK = { complete: COMPLETE_QUICK, tune: TUNE_QUICK };

export interface CharacterPathRow {
  level: number;
  pick: string;
  kph: number;
  /** The level is not above the character's: the point can be spent now. */
  spendNow: boolean;
  /** The model has no effect for this talent (it may still open a row). */
  unmodelled: boolean;
}

export interface CharacterPlan {
  level: number;
  fromLevel: number;
  toLevel: number;
  /** The points that stay. */
  spent: string[];
  path: CharacterPathRow[];
  /** Harmonic mean of kills per hour over the path's levels (final evaluation); 0 for an empty path. */
  avgKph: number;
  greedyAvgKph: number;
  /** The order the player planned after the spent points, against the found path on the same levels. */
  plan?: { levels: number; avgKph: number; bestAvgKph: number };
  spentUnmodelled: string[];
  /** The weighting the averages above were made with (absent: every level the same). */
  weighting?: Weighting;
  tune?: TunePlan;
  /** The tuned rules were not attached to `result`: with the build's own rules they would exceed the limit. */
  rulesSkipped?: boolean;
  /** The spent points and the path as a new build (the player's rotation, demon and rules kept). */
  result: CustomBuildData;
}

export type CharacterTask = CompleteTask | TuneTask | RespecTask;
export type CharacterResult = CompleteResult | TuneResult | RespecResult;
export type CharacterRunner = (tasks: CharacterTask[], onDone: (r: CharacterResult) => void) => Promise<CharacterResult[]>;

/** The points the character has at a level: the first of the build's picks. */
export const prefixOf = (build: CustomBuildData, level: number): string[] => build.picks.slice(0, pointsAtLevel(level));

/** Talents (each once, in order) the model has no effect for. */
export function unmodelledIn(picks: readonly string[]): string[] {
  return [...new Set(picks)].filter((id) => TALENT_BY_ID.get(id)?.status === 'unmodelled');
}

/** The best path of points from the ones spent to the last level, for the build as the player plays it, and its rotation per level. */
export async function characterPlan(input: CharacterInput, run: CharacterRunner, progress?: (stage: string, done: number, total: number) => void): Promise<CharacterPlan> {
  const { build, level, profile, mobs, params, seed, gear, weighting } = input;
  const toLevel = input.toLevel ?? LAST_LEVEL;
  const spent = prefixOf(build, level);
  const fromLevel = 9 + spent.length;
  // 36, not 40: a numbered copy (" 2", " 10") of a saved plan must still fit the 40 characters a stored name keeps
  const resultName = `Plan od L${level}: ${build.name}`.slice(0, 36).trim();

  let found: Awaited<ReturnType<typeof completeBuilds>>[number] | undefined;
  let plan: CharacterPlan['plan'];
  if (fromLevel < toLevel) {
    // the variant that plays the points already spent; its talent order is never read (ranks are always explicit)
    const play = customVariant({ ...build, name: `${resultName} (start)`, picks: spent });
    const row = { rank: 1, label: build.name, combo: { id: 'player', genes: DEFAULT_GENES, pets: { pet: play.pet, sacrificed: play.sacrificed } } as Combo, ranks: validatePicks(spent).ranks, play };
    const base = { fromLevel, toLevel, profile, mobs, params, seed, ...(gear ? { gear } : {}), ...(weighting ? { weighting } : {}) };
    [found] = await completeBuilds([row], base, input.budget.complete, run as unknown as CompleteRunner, progress);
    const planned = found ? build.picks.slice(spent.length, spent.length + found.path.length) : [];
    if (found && planned.length > 0) {
      // the finals of the search use these sessions and seeds, so the two are comparable
      const ctx: CompleteCtx = { combo: row.combo, baseRanks: row.ranks, fromLevel, toLevel, profile, mobs, params, sessions: input.budget.complete.finalSessions, seed: seed + 7777, play, ...(gear ? { gear } : {}), ...(weighting ? { weighting } : {}) };
      const [fin] = (await run([{ kind: 'complete-final', row: 0, choice: 0, which: 'best', ctx, path: planned }], () => progress?.('plan', 1, 1))) as CompleteResult[];
      if (fin?.kind === 'complete-final') plan = { levels: planned.length, avgKph: weightedKph(fin.kph, fromLevel + 1, weighting), bestAvgKph: weightedKph(found.perLevel.slice(0, planned.length).map((p) => p.kph), fromLevel + 1, weighting) };
    }
  }

  const path: CharacterPathRow[] = (found?.perLevel ?? []).map((p) => ({ level: p.level, pick: p.pick, kph: p.kph, spendNow: p.level <= level, unmodelled: TALENT_BY_ID.get(p.pick)?.status === 'unmodelled' }));
  let result: CustomBuildData = { ...build, name: resultName, picks: [...spent, ...(found?.path ?? [])] };

  // the rotation per level, from the character's level on (the tuner compares with the build's own rotation, so a build
  // whose tuned rules would not fit next to its own, or for which nothing changes, keeps its rules as they are)
  let tune: TunePlan | undefined;
  let rulesSkipped = false;
  if (input.budget.tune) {
    const from = Math.max(level, 10);
    const ctx: TuneCtx = { build: result, fromLevel: from, toLevel, profile, params, mobs, seed, minGainPct: 1, budget: input.budget.tune, ...(gear ? { gear } : {}) };
    [tune] = await tuneBuild([ctx], run as unknown as TuneRunner, (stage, done, total) => progress?.(`tune-${stage}`, done, total));
    if (tune && tune.rules.length > 0) {
      const merged = applyTunedRules(build.rules ?? [], tune.rules, [{ fromLevel: from, toLevel, mobs }]);
      if (merged.length <= MAX_RULES) result = { ...result, rules: merged };
      else rulesSkipped = true;
    }
  }

  return {
    level,
    fromLevel,
    toLevel,
    spent,
    path,
    avgKph: found?.avgKph ?? 0,
    greedyAvgKph: found?.greedyAvgKph ?? 0,
    ...(plan ? { plan } : {}),
    spentUnmodelled: unmodelledIn(spent),
    ...(weighting ? { weighting } : {}),
    ...(tune ? { tune } : {}),
    ...(rulesSkipped ? { rulesSkipped } : {}),
    result,
  };
}

// ---- respec advisor -----------------------------------------------------------------------------

export interface RespecBudget {
  /** Talent builds the local search evaluates. */
  evals: number;
  /** Sessions per evaluation of the search. */
  searchSessions: number;
  /** Sessions the two arms are compared on (other seeds than the search). */
  confirmSessions: number;
}

export const RESPEC_FULL: RespecBudget = { evals: 500, searchSessions: 6, confirmSessions: 40 };
export const RESPEC_QUICK: RespecBudget = { evals: 150, searchSessions: 3, confirmSessions: 20 };

/** The levels a respec is looked at: the character's level and every fifth level from 40, while at least one level is left to play. */
export function respecLevels(level: number, toLevel: number): number[] {
  return [...new Set([level, 40, 45, 50, 55].filter((x) => x >= level && x >= 10 && x <= toLevel - 1))].sort((a, b) => a - b);
}

/** The gain of the respec arm over the staying one from the total time per session (Σ 1/kills per hour over the levels), paired by session. */
export function pairedTimeGain(stay: readonly number[], respec: readonly number[]): { gainPct: number; significant: boolean } {
  const n = Math.min(stay.length, respec.length);
  if (n === 0) return { gainPct: 0, significant: false };
  const d = Array.from({ length: n }, (_, i) => (stay[i] as number) - (respec[i] as number));
  const mean = (xs: readonly number[]): number => xs.reduce((a, x) => a + x, 0) / xs.length;
  const md = mean(d);
  const sd = n > 1 ? Math.sqrt(d.reduce((a, x) => a + (x - md) ** 2, 0) / (n - 1)) : 0;
  const half = n > 1 ? (1.96 * sd) / Math.sqrt(n) : 0;
  const respecMean = mean(respec.slice(0, n));
  return { gainPct: respecMean > 0 ? 100 * (mean(stay.slice(0, n)) / respecMean - 1) : 0, significant: n > 1 && (md - half > 0 || md + half < 0) };
}

export interface RespecCtx {
  /** The build as the player plays it (its rotation, demon and rules); the talents come as explicit ranks. */
  play: BuildVariant;
  spent: string[];
  /** The path of the plan: `path[i]` is the point of level `fromLevel + 1 + i`. */
  path: string[];
  fromLevel: number;
  toLevel: number;
  /** The level of the respec. */
  level: number;
  profile: string;
  mobs: 1 | 2 | 3;
  params: Params;
  seed: number;
  budget: RespecBudget;
  gear?: GearTotals;
  weighting?: Weighting;
}

export type RespecTask = { kind: 'respec-at'; ctx: RespecCtx };

export interface RespecRow {
  level: number;
  /** Harmonic mean of kills per hour on the levels from the respec level on, staying on the path. */
  stayAvgKph: number;
  respecAvgKph: number;
  gainPct: number;
  significant: boolean;
  /** Talents whose ranks change in the respec (by name). */
  changes: { talent: string; from: number; to: number }[];
}

export type RespecResult = { kind: 'respec-at'; row: RespecRow };

/** "Opłaca się": the gain is significant and at least the threshold. */
export const respecVerdict = (row: RespecRow, minGainPct: number): boolean => row.significant && row.gainPct >= minGainPct;

const ranksOf = (picks: readonly string[]): Ranks => validatePicks(picks).ranks;
const SEARCH_SEED = 8;
const CONFIRM_SEED = 9;

/**
 * Respec at one level: from the talents the path has there, a local search for better ones (same rotation and demon), a
 * greedy path from them to the last level, and both arms on the levels from there on, on seeds no search used.
 */
export function runRespecTask(t: RespecTask): RespecResult {
  const c = t.ctx;
  if (c.profile === MY_GEAR) {
    if (!c.gear) throw new Error('gear: the profile "mine" needs the totals of your items');
    registerGearProfile(c.gear);
  }
  const X = c.level;
  const searchSeed = c.seed * 1_000_000 + SEARCH_SEED * 100_000;
  const confirmSeed = c.seed * 1_000_000 + CONFIRM_SEED * 100_000;
  const cell = (level: number, ranks: Ranks, sessions: number, seed: number) => runCell({ variant: c.play, level, profile: c.profile, params: c.params, mobs: c.mobs, ranks }, sessions, seed);
  const stayAt = (level: number): Ranks => ranksOf([...c.spent, ...c.path.slice(0, Math.max(0, level - c.fromLevel))]);

  // the local search from the talents the path has at X (first improvement; each distinct build once)
  const stay = stayAt(X);
  const space = { points: pointsAtLevel(X), required: {} };
  const rng = createRng(c.seed * 131 + X);
  let free = stay;
  let best = cell(X, stay, c.budget.searchSessions, searchSeed).metrics.killsPerHour;
  const seen = new Set([modelledKey(stay)]);
  let used = 0;
  let idle = 0;
  while (used < c.budget.evals && idle < 2000) {
    const m = randomMove(free, space, rng);
    const key = m ? modelledKey(m) : null;
    if (!m || key === null || seen.has(key)) {
      idle++;
      continue;
    }
    seen.add(key);
    used++;
    idle = 0;
    const v = cell(X, m, c.budget.searchSessions, searchSeed).metrics.killsPerHour;
    if (v > best) {
      free = m;
      best = v;
    }
  }

  // the way on from the new talents
  const placeholder: Combo = { id: 'player', genes: DEFAULT_GENES, pets: { pet: c.play.pet, sacrificed: c.play.sacrificed } };
  const ctx: CompleteCtx = { combo: placeholder, baseRanks: free, fromLevel: X, toLevel: c.toLevel, profile: c.profile, mobs: c.mobs, params: c.params, sessions: c.budget.searchSessions, seed: searchSeed, play: c.play, ...(c.gear ? { gear: c.gear } : {}), ...(c.weighting ? { weighting: c.weighting } : {}) };
  const after = greedyPath(ctx, new Map());

  // both arms on the same sessions, level by level
  const levels = Array.from({ length: c.toLevel - X + 1 }, (_, i) => X + i);
  const weights = levels.map((l) => levelWeight(l, c.weighting ?? 'equal'));
  const weightSum = weights.reduce((a, w) => a + w, 0);
  const sessions = c.budget.confirmSessions;
  const timeOf = (ranksAt: (level: number) => Ranks): number[] => {
    const total = Array.from({ length: sessions }, () => 0);
    levels.forEach((level, li) => {
      const raw = cell(level, ranksAt(level), sessions, confirmSeed).raw;
      raw.forEach((s, i) => {
        total[i] = (total[i] as number) + (weights[li] as number) / Math.max(killsPerHour(s.kills, s.totalSec), 1e-9);
      });
    });
    return total;
  };
  const stayTime = timeOf(stayAt);
  const respecTime = timeOf((level) => {
    const r: Ranks = { ...free };
    for (const id of after.slice(0, level - X)) r[id] = (r[id] ?? 0) + 1;
    return r;
  });
  const mean = (xs: readonly number[]): number => xs.reduce((a, x) => a + x, 0) / Math.max(1, xs.length);
  const ids = [...new Set([...Object.keys(stay), ...Object.keys(free)])].filter((id) => (stay[id] ?? 0) !== (free[id] ?? 0));
  const changes = ids
    .map((id) => ({ talent: TALENT_BY_ID.get(id)?.name ?? id, from: stay[id] ?? 0, to: free[id] ?? 0 }))
    .sort((a, b) => (a.talent < b.talent ? -1 : a.talent > b.talent ? 1 : 0));
  const gain = pairedTimeGain(stayTime, respecTime);
  return { kind: 'respec-at', row: { level: X, stayAvgKph: weightSum / mean(stayTime), respecAvgKph: weightSum / mean(respecTime), gainPct: gain.gainPct, significant: gain.significant, changes } };
}

/** The respec advice for a plan: one row per level of `respecLevels`, computed in parallel; no task when there is no level to look at. */
export async function respecAdvice(plan: CharacterPlan, input: CharacterInput, budget: RespecBudget, run: CharacterRunner, progress?: (stage: string, done: number, total: number) => void): Promise<RespecRow[]> {
  const levels = respecLevels(plan.level, plan.toLevel);
  if (levels.length === 0) return [];
  const play = customVariant({ ...input.build, name: `${plan.result.name} (doradca)`, picks: plan.spent });
  const path = plan.path.map((r) => r.pick);
  const tasks: CharacterTask[] = levels.map((level) => ({
    kind: 'respec-at',
    ctx: { play, spent: plan.spent, path, fromLevel: plan.fromLevel, toLevel: plan.toLevel, level, profile: input.profile, mobs: input.mobs, params: input.params, seed: input.seed, budget, ...(input.gear ? { gear: input.gear } : {}), ...(input.weighting ? { weighting: input.weighting } : {}) },
  }));
  let done = 0;
  progress?.('respec', 0, tasks.length);
  const out = await run(tasks, () => progress?.('respec', ++done, tasks.length));
  return out.flatMap((r) => (r.kind === 'respec-at' ? [r.row] : [])).sort((a, b) => a.level - b.level);
}
