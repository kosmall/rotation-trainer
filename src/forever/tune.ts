// Rotation tuner: for the talents a build has at each level, finds the rotation (maintained effects, their
// time-to-kill floor, filler) that plays best there, and turns the levels where a change is clearly worth it
// into level rules. Three stages, each independent per level except the decision: scan (candidates on cheap
// sessions, best ones confirmed on other seeds), walk (change only when the confirmed gain is significant and
// at least `minGainPct`), verify (the finished plan against the build on later seeds). Framework-free.

import { customVariant, ranksAt, type BuildVariant, type CustomBuildData } from './builds';
import { pairedDiff, type MetricDiff } from './duel';
import type { LevelRule } from './level-rules';
import { buildRotation, FILLERS, rotationId, WRACK_FLOOR, type FillerGene, type MinTtk, type RotationGenes, MIN_TTKS } from './rotation-genes';
import { runCell, type SessionResult } from './runner';
import type { Ranks } from './talents';
import type { Params } from './types';
import type { GearTotals } from './web/gear';

/** The last level the simulator covers: a rule range that reaches it stays open-ended. */
const LAST_LEVEL = 59;

export interface TuneBudget {
  /** Sessions per candidate in the scan (shared seeds). */
  scanSessions: number;
  /** Sessions the best candidates and the build are confirmed on (other seeds). */
  confirmSessions: number;
  /** Sessions of the final comparison of the plan and the build (later seeds). */
  verifySessions: number;
  /** Candidates per level that go on to the confirmation. */
  keep: number;
  minTtks: readonly MinTtk[];
  fillers: readonly FillerGene[] | 'all';
}

export const TUNE_FULL: TuneBudget = { scanSessions: 8, confirmSessions: 40, verifySessions: 40, keep: 3, minTtks: MIN_TTKS, fillers: 'all' };
export const TUNE_QUICK: TuneBudget = { scanSessions: 4, confirmSessions: 20, verifySessions: 20, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_max', 'searing_pain', 'sb_r1'] };

export interface TuneCtx {
  build: CustomBuildData;
  fromLevel: number;
  toLevel: number;
  profile: string;
  params: Params;
  mobs: 1 | 2 | 3;
  seed: number;
  /** A change needs at least this gain in percent (and a significant paired difference). */
  minGainPct: number;
  budget: TuneBudget;
  /** Totals of the player's items, for the profile `mine` (a worker has no access to the browser storage). */
  gear?: GearTotals;
}

const STAGE_SEED = { scan: 5, confirm: 6, verify: 7 } as const;
/** Session seeds of a stage: disjoint from the discovery stages and from each other. */
export const tuneSeed = (ctx: Pick<TuneCtx, 'seed'>, stage: keyof typeof STAGE_SEED): number => ctx.seed * 1_000_000 + STAGE_SEED[stage] * 100_000;

/** The build as the tuner compares against: its own rotation (genes or template) with the rotation removed from its rules (rules that set a demon stay). */
export function tuneBase(ctx: Pick<TuneCtx, 'build'>): BuildVariant {
  const { rules: all, ...rest } = customVariant(ctx.build);
  const rules = (all ?? []).flatMap((r): LevelRule[] => {
    const { genes: _rotation, ...keep } = r;
    return keep.pet ? [keep] : [];
  });
  return rules.length > 0 ? { ...rest, rules } : rest;
}

const WRACK_FAMILY = (f: FillerGene): boolean => WRACK_FLOOR[f] !== undefined || f === 'wrack_single_then_drain_life';

/**
 * Every rotation worth trying at a level with these talents: the four effects that need no talent (Siphon Life only with
 * its talent) in every combination, each time-to-kill floor and each filler (the Wrack ones only with Wrack). The finisher,
 * per-effect floors and second filler stay as the base has them (a second filler equal to the candidate's filler is dropped).
 */
export function tuneGrid(base: RotationGenes | undefined, ranks: Ranks, b: TuneBudget): RotationGenes[] {
  const wrack = (ranks.wrack ?? 0) > 0;
  const siphons = (ranks.siphon_life ?? 0) > 0 ? [false, true] : [false];
  const fillers = (b.fillers === 'all' ? FILLERS : b.fillers).filter((f) => wrack || !WRACK_FAMILY(f));
  const finisher = base?.drainSoulFinisher ?? (ranks.soul_harvest ?? 0) > 0;
  const out: RotationGenes[] = [];
  const seen = new Set<string>();
  for (let m = 0; m < 16; m++)
    for (const siphon of siphons)
      for (const minTtkSec of b.minTtks)
        for (const filler of fillers) {
          const g: RotationGenes = {
            coe: (m & 1) !== 0,
            agony: (m & 2) !== 0,
            corruption: (m & 4) !== 0,
            siphon,
            immolate: (m & 8) !== 0,
            minTtkSec,
            drainSoulFinisher: finisher,
            filler,
            ...(base?.alt && base.alt.filler !== filler ? { alt: base.alt } : {}),
            ...(base?.dotTtk ? { dotTtk: base.dotTtk } : {}),
          };
          const id = rotationId(g);
          if (seen.has(id)) continue;
          seen.add(id);
          out.push(g);
        }
  return out;
}

/** What a level's scan found: the build on the confirmation seeds, and its best candidates there. */
export interface LevelScan {
  level: number;
  base: { raw: SessionResult[]; kph: number };
  cands: { genes: RotationGenes; raw: SessionResult[]; kph: number }[];
}

/** Sessions of one rotation at a level: `null` plays the build's own rotation. */
function cell(ctx: TuneCtx, variant: BuildVariant, level: number, genes: RotationGenes | null, sessions: number, seed: number): { raw: SessionResult[]; kph: number } {
  const r = runCell({ variant, level, profile: ctx.profile, params: ctx.params, mobs: ctx.mobs, ranks: ranksAt(variant, level), ...(genes ? { rotation: buildRotation(genes, ctx.params) } : {}) }, sessions, seed);
  return { raw: r.raw, kph: r.metrics.killsPerHour };
}

/** The grid on cheap sessions, then the best `keep` candidates and the build on the confirmation seeds. */
export function scanLevel(ctx: TuneCtx, level: number): LevelScan {
  const variant = tuneBase(ctx);
  const b = ctx.budget;
  const baseId = variant.genes ? rotationId(variant.genes) : null;
  const scored = tuneGrid(variant.genes, ranksAt(variant, level), b)
    .filter((g) => rotationId(g) !== baseId)
    .map((g) => ({ genes: g, id: rotationId(g), kph: cell(ctx, variant, level, g, b.scanSessions, tuneSeed(ctx, 'scan')).kph }))
    .sort((x, y) => y.kph - x.kph || (x.id < y.id ? -1 : 1))
    .slice(0, b.keep);
  const seed = tuneSeed(ctx, 'confirm');
  return {
    level,
    base: cell(ctx, variant, level, null, b.confirmSessions, seed),
    cands: scored.map((c) => ({ genes: c.genes, ...cell(ctx, variant, level, c.genes, b.confirmSessions, seed) })).sort((x, y) => y.kph - x.kph),
  };
}

/** One level of a plan: the rotation played (`null` = the build's own), whether it differs from the level before, and the confirmed kills per hour. */
export interface TunedLevel {
  level: number;
  genes: RotationGenes | null;
  changed: boolean;
  kph: number;
  baseKph: number;
}

export type Evaluate = (level: number, genes: RotationGenes | null) => { raw: SessionResult[]; kph: number };

/**
 * Levels in order, starting on the build's own rotation: the best candidate of a level replaces the rotation in use only
 * when the paired 95% interval of its gain over it is above zero and the gain is at least `minGainPct`. The build's own
 * rotation is also a candidate once another one is in use. `evaluate` supplies sessions the scan did not run.
 */
export function walkLevels(ctx: TuneCtx, scans: readonly LevelScan[], evaluate?: Evaluate): TunedLevel[] {
  const variant = tuneBase(ctx);
  const baseId = variant.genes ? rotationId(variant.genes) : null;
  const run: Evaluate = evaluate ?? ((level, genes) => cell(ctx, variant, level, genes, ctx.budget.confirmSessions, tuneSeed(ctx, 'confirm')));
  const idOf = (g: RotationGenes | null): string => (g === null ? 'base' : rotationId(g));
  const out: TunedLevel[] = [];
  let current: RotationGenes | null = null;
  for (const scan of [...scans].sort((a, b) => a.level - b.level)) {
    const curId = idOf(current);
    const cur: { raw: SessionResult[]; kph: number } = current === null ? scan.base : (scan.cands.find((c) => rotationId(c.genes) === curId) ?? run(scan.level, current));
    const options: { genes: RotationGenes | null; raw: SessionResult[]; kph: number }[] = scan.cands.filter((c) => rotationId(c.genes) !== curId);
    if (current !== null) options.push({ genes: null, ...scan.base });
    let best: { genes: RotationGenes | null; kph: number; mean: number; significant: boolean } | null = null;
    for (const o of options) {
      const d: MetricDiff = pairedDiff(o.raw, cur.raw).killsPerHour;
      if (best === null || d.mean > best.mean) best = { genes: o.genes, kph: o.kph, mean: d.mean, significant: d.significant };
    }
    let kph = cur.kph;
    if (best !== null && best.significant && best.mean > 0 && (100 * best.mean) / cur.kph >= ctx.minGainPct) {
      // a candidate that is the build's own rotation is the base itself
      current = best.genes !== null && idOf(best.genes) === baseId ? null : best.genes;
      kph = current === null ? scan.base.kph : best.kph;
    }
    out.push({ level: scan.level, genes: current, changed: idOf(current) !== idOf(out.length > 0 ? (out[out.length - 1] as TunedLevel).genes : null), kph, baseKph: scan.base.kph });
  }
  return out;
}

/** Consecutive levels with the same rotation become one rule for the pull size they were tuned for; a range that reaches the last level stays open-ended. */
export function rulesFromLevels(levels: readonly TunedLevel[], ctx: Pick<TuneCtx, 'mobs' | 'toLevel'>): LevelRule[] {
  const out: LevelRule[] = [];
  let range: { from: number; to: number; genes: RotationGenes } | null = null;
  const flush = (): void => {
    if (!range) return;
    const open = range.to >= LAST_LEVEL && ctx.toLevel >= LAST_LEVEL;
    out.push({ fromLevel: range.from, ...(open ? {} : { toLevel: range.to }), minMobs: ctx.mobs, maxMobs: ctx.mobs, genes: range.genes });
    range = null;
  };
  for (const l of [...levels].sort((a, b) => a.level - b.level)) {
    if (!l.genes) {
      flush();
      continue;
    }
    if (range && rotationId(range.genes) === rotationId(l.genes) && l.level === range.to + 1) range.to = l.level;
    else {
      flush();
      range = { from: l.level, to: l.level, genes: l.genes };
    }
  }
  flush();
  return out;
}
