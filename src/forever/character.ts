// "Moja postać": what a character should do next. The points already spent stay; the best path to the last level
// is searched with the player's own build (rotation, demon and level rules played as they are), and the path is
// compared with the order the player planned. Framework-free.

import { customVariant, type CustomBuildData } from './builds';
import { COMPLETE_FULL, COMPLETE_QUICK, completeBuilds, harmonicKph, type CompleteBudget, type CompleteCtx, type CompleteResult, type CompleteRunner, type CompleteTask } from './discover/complete';
import type { Combo } from './discover/space';
import { pointsAtLevel, TALENT_BY_ID, validatePicks } from './talents';
import { TUNE_FULL, TUNE_QUICK, type TuneBudget, type TunePlan, type TuneResult, type TuneTask } from './tune';
import type { Params } from './types';
import { DEFAULT_GENES } from './web/custom';
import type { GearTotals } from './web/gear';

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
  tune?: TunePlan;
  /** The spent points and the path as a new build (the player's rotation, demon and rules kept). */
  result: CustomBuildData;
}

export type CharacterTask = CompleteTask | TuneTask;
export type CharacterResult = CompleteResult | TuneResult;
export type CharacterRunner = (tasks: CharacterTask[], onDone: (r: CharacterResult) => void) => Promise<CharacterResult[]>;

/** The points the character has at a level: the first of the build's picks. */
export const prefixOf = (build: CustomBuildData, level: number): string[] => build.picks.slice(0, pointsAtLevel(level));

/** Talents (each once, in order) the model has no effect for. */
export function unmodelledIn(picks: readonly string[]): string[] {
  return [...new Set(picks)].filter((id) => TALENT_BY_ID.get(id)?.status === 'unmodelled');
}

/** The best path of points from the ones spent to the last level, for the build as the player plays it. */
export async function characterPlan(input: CharacterInput, run: CharacterRunner, progress?: (stage: string, done: number, total: number) => void): Promise<CharacterPlan> {
  const { build, level, profile, mobs, params, seed, gear } = input;
  const toLevel = input.toLevel ?? LAST_LEVEL;
  const spent = prefixOf(build, level);
  const fromLevel = 9 + spent.length;
  const resultName = `Plan od L${level}: ${build.name}`.slice(0, 40).trim();
  const empty = (): CharacterPlan => ({ level, fromLevel, toLevel, spent, path: [], avgKph: 0, greedyAvgKph: 0, spentUnmodelled: unmodelledIn(spent), result: { ...build, name: resultName, picks: [...spent] } });
  if (fromLevel >= toLevel) return empty();

  // the variant that plays the points already spent; its talent order is never read (ranks are always explicit)
  const play = customVariant({ ...build, name: `${resultName} (start)`, picks: spent });
  const row = { rank: 1, label: build.name, combo: { id: 'player', genes: DEFAULT_GENES, pets: { pet: play.pet, sacrificed: play.sacrificed } } as Combo, ranks: validatePicks(spent).ranks, play };
  const base = { fromLevel, toLevel, profile, mobs, params, seed, ...(gear ? { gear } : {}) };
  const [found] = await completeBuilds([row], base, input.budget.complete, run as unknown as CompleteRunner, progress);
  if (!found) return empty();

  const path: CharacterPathRow[] = found.perLevel.map((p) => ({ level: p.level, pick: p.pick, kph: p.kph, spendNow: p.level <= level, unmodelled: TALENT_BY_ID.get(p.pick)?.status === 'unmodelled' }));
  let plan: CharacterPlan['plan'];
  const planned = build.picks.slice(spent.length, spent.length + found.path.length);
  if (planned.length > 0) {
    // the finals of the search use these sessions and seeds, so the two are comparable
    const ctx: CompleteCtx = { combo: row.combo, baseRanks: row.ranks, fromLevel, toLevel, profile, mobs, params, sessions: input.budget.complete.finalSessions, seed: seed + 7777, play, ...(gear ? { gear } : {}) };
    const [fin] = (await run([{ kind: 'complete-final', row: 0, choice: 0, which: 'best', ctx, path: planned }], () => progress?.('plan', 1, 1))) as CompleteResult[];
    if (fin?.kind === 'complete-final') plan = { levels: planned.length, avgKph: harmonicKph(fin.kph), bestAvgKph: harmonicKph(found.perLevel.slice(0, planned.length).map((p) => p.kph)) };
  }
  return {
    level,
    fromLevel,
    toLevel,
    spent,
    path,
    avgKph: found.avgKph,
    greedyAvgKph: found.greedyAvgKph,
    ...(plan ? { plan } : {}),
    spentUnmodelled: unmodelledIn(spent),
    result: { ...build, name: resultName, picks: [...spent, ...found.path] },
  };
}
