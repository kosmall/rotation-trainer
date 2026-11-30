import { describe, expect, it } from 'vitest';
import { loadVariant, picksAt, ranksAt } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import type { CompletedBuild } from '../../src/forever/discover/complete';
import type { LevelRule } from '../../src/forever/level-rules';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import { runTuneTask, type TuneBudget, type TunePlan, type TuneRunner } from '../../src/forever/tune';
import { parseBuild } from '../../src/forever/web/custom';
import { completedBuild, tuneCompleted } from '../../src/forever/web/discover';

const WEAK: RotationGenes = { coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' };
const budget: TuneBudget = { scanSessions: 4, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] };
// Classic mob health (slope 0): the fixture was set on it; with the Forever trend a rule is found even above a threshold of 1e9% (the gain is unbounded, apparently because the weak rotation kills nothing)
const base = { profile: 'average', mobs: 1 as const, params: loadParams({ session_pulls: 5, mob_hp_slope: 0 }), seed: 31 };
const run: TuneRunner = async (tasks, onDone) => tasks.map((t) => { const r = runTuneTask(t); onDone(r); return r; });

/** A completed build on the DT_SS talents from level 49 to 51 that plays a weak rotation. */
function completed(): CompletedBuild {
  const v = loadVariant('DT_SS');
  const at49 = picksAt(v, 49);
  return {
    rank: 1, label: 'weak', combo: { id: 'weak|imp>-', genes: WEAK, pets: { pet: 'imp', sacrificed: null } }, baseRanks: ranksAt(v, 49), fromLevel: 49, toLevel: 51,
    path: picksAt(v, 51).slice(at49.length), perLevel: [], avgKph: 1, greedyPath: [], greedyAvgKph: 1, searchCost: 1, greedySearchCost: 1,
  };
}
const plan = (rules: LevelRule[]): TunePlan => ({ mobs: 1, minGainPct: 1, fromLevel: 50, toLevel: 51, levels: [], rules, verify: [], baseAvgKph: 1, planAvgKph: 1, gainPct: 0 });

describe('a completed build with a rotation plan', () => {
  it('saves the rules of its plan, and they load back', () => {
    const rule: LevelRule = { fromLevel: 50, toLevel: 51, minMobs: 1, maxMobs: 1, genes: { ...WEAK, agony: true, filler: 'drain_life' } };
    const b = completedBuild({ ...completed(), tune: plan([rule]) }, []);
    expect(b.rules).toEqual([rule]);
    expect(parseBuild(JSON.parse(JSON.stringify(b))).rules).toEqual([rule]);
  });
  it('has no rules key without a plan or when the plan changes nothing', () => {
    expect('rules' in completedBuild(completed(), [])).toBe(false);
    expect('rules' in completedBuild({ ...completed(), tune: plan([]) }, [])).toBe(false);
  });
});

describe('tuneCompleted', () => {
  it('tunes the levels after the found one and returns the builds with their plan', async () => {
    const [c] = await tuneCompleted([completed()], base, budget, run);
    expect(c?.tune).toMatchObject({ mobs: 1, fromLevel: 50, toLevel: 51 });
    expect(c?.tune?.rules.length).toBeGreaterThan(0);
    expect(c?.tune?.gainPct).toBeGreaterThan(10);
    expect(c?.rank).toBe(1);
  });
  it('gives a plan without rules when no change reaches the threshold', async () => {
    const [c] = await tuneCompleted([completed()], { ...base, minGainPct: 1000 }, budget, run);
    expect(c?.tune?.rules).toEqual([]);
  });
});
