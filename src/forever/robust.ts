// How robust a completed leveling path is to the assumptions of the model. Every path is simulated in a set of
// scenarios (other estimates, other pull size, gear or Life Tap policy) on the same sessions, and ranked by the loss
// against the best path of each scenario (its "regret"). A path is evaluated with the existing `complete-final`
// task, so the workers need nothing new. Framework-free.

import { weightedKph, type CompletedBuild, type CompleteCtx, type CompleteResult, type CompleteRunner, type CompleteTask } from './discover/complete';
import type { Params } from './types';

/** The robustness sessions use their own seeds: neither the search nor the final evaluation of a completion has seen them. */
export const ROBUST_SEED_OFFSET = 8888;

/** One set of assumptions a path is simulated in. */
export interface RobustScenario {
  id: string;
  label: string;
  profile: string;
  mobs: 1 | 2 | 3;
  params: Params;
}

/** A completed path with the context it was found in (its weighting included). */
export interface RobustCandidate {
  id: string;
  label: string;
  ctx: CompleteCtx;
  path: readonly string[];
}

export interface RobustRow {
  id: string;
  label: string;
  /** Kills per hour of the path in each scenario (indexed like `RobustResult.scenarios`). */
  kph: number[];
  /** `100 * (1 - kph / best)` in each scenario. */
  regretPct: number[];
  /** Scenarios where the path is the best (ties count for every path). */
  wins: number;
  meanRegretPct: number;
  maxRegretPct: number;
  /** Id of the scenario with the largest loss (the first on a tie); empty when the path never loses. */
  worstScenario: string;
}

export interface RobustResult {
  scenarios: { id: string; label: string }[];
  /** The best kills per hour of each scenario over the paths. */
  bestKph: number[];
  /** Most robust first: mean loss, then max loss, then id. */
  rows: RobustRow[];
}

const EPS = 1e-12;

/** Losses, wins and the ranking of paths from their kills per hour in each scenario. */
export function summarizeRobustness(candidates: readonly { id: string; label: string; kph: readonly number[] }[], scenarios: readonly { id: string; label: string }[]): RobustResult {
  const bestKph = scenarios.map((_, s) => candidates.reduce((best, c) => Math.max(best, c.kph[s] ?? 0), 0));
  const rows = candidates.map((c): RobustRow => {
    const kph = scenarios.map((_, s) => c.kph[s] ?? 0);
    const regretPct = kph.map((k, s) => ((bestKph[s] as number) > 0 ? 100 * (1 - k / (bestKph[s] as number)) : 0));
    const maxRegretPct = regretPct.reduce((m, r) => Math.max(m, r), 0);
    const worst = maxRegretPct > EPS ? regretPct.findIndex((r) => r >= maxRegretPct - EPS) : -1;
    return {
      id: c.id,
      label: c.label,
      kph,
      regretPct,
      wins: kph.filter((k, s) => k >= (bestKph[s] as number) - EPS).length,
      meanRegretPct: regretPct.length > 0 ? regretPct.reduce((a, r) => a + r, 0) / regretPct.length : 0,
      maxRegretPct,
      worstScenario: worst >= 0 ? (scenarios[worst] as { id: string }).id : '',
    };
  });
  rows.sort((a, b) => a.meanRegretPct - b.meanRegretPct || a.maxRegretPct - b.maxRegretPct || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return { scenarios: scenarios.map((s) => ({ id: s.id, label: s.label })), bestKph, rows };
}

/**
 * Simulates every path in every scenario (one `complete-final` task each, all on the same sessions and seed, so the paths are
 * compared on equal terms) and summarizes. A path's kills per hour in a scenario is its levels' average with the path's weighting.
 */
export async function evaluateRobustness(
  candidates: readonly RobustCandidate[],
  scenarios: readonly RobustScenario[],
  o: { sessions: number; seed: number },
  run: CompleteRunner,
  progress?: (done: number, total: number) => void,
): Promise<RobustResult> {
  const tasks: CompleteTask[] = candidates.flatMap((c, ci) =>
    scenarios.map((s, si): CompleteTask => ({
      kind: 'complete-final',
      row: ci,
      choice: si,
      which: 'best',
      ctx: { ...c.ctx, profile: s.profile, mobs: s.mobs, params: s.params, sessions: o.sessions, seed: o.seed + ROBUST_SEED_OFFSET },
      path: [...c.path],
    })),
  );
  let done = 0;
  progress?.(0, tasks.length);
  const results = await run(tasks, () => progress?.(++done, tasks.length));
  const table = candidates.map((): number[] => scenarios.map(() => 0));
  for (const r of results as CompleteResult[]) {
    if (r.kind !== 'complete-final') continue;
    const c = candidates[r.row] as RobustCandidate;
    (table[r.row] as number[])[r.choice] = weightedKph(r.kph, c.ctx.fromLevel + 1, c.ctx.weighting);
  }
  return summarizeRobustness(
    candidates.map((c, i) => ({ id: c.id, label: c.label, kph: table[i] as number[] })),
    scenarios,
  );
}

/** Identifies a set of completions: the rank, the speed and the weighting of each, in order. A result made for another key does not belong to them. */
export const robustKey = (completions: readonly CompletedBuild[]): string => JSON.stringify(completions.map((c) => [c.rank, c.avgKph, c.weighting ?? 'equal']));
