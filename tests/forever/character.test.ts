import { describe, expect, it } from 'vitest';
import { characterPlan, prefixOf, unmodelledIn, type CharacterInput, type CharacterResult, type CharacterRunner } from '../../src/forever/character';
import { customVariant } from '../../src/forever/builds';
import { harmonicKph, weightedKph } from '../../src/forever/discover/complete';
import { loadParams } from '../../src/forever/data/load';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import type { TuneBudget } from '../../src/forever/tune';
import { TALENT_BY_ID, validatePicks } from '../../src/forever/talents';
import { DEFAULT_SETTINGS } from '../../src/forever/web/api';
import { copyOfBuiltIn, loadCustom, saveCustom, uniqueName, type CustomBuildData, type CustomState } from '../../src/forever/web/custom';
import { discoverOptions } from '../../src/forever/web/discover';
import { runAnyTask, type AnyTask } from '../../src/forever/web/discover-tasks';

const options = discoverOptions(DEFAULT_SETTINGS, 'quick');
const params = loadParams({ session_pulls: 5 });
const budget = { complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 } };
/** Runs the tasks one by one and counts the calls. */
const inline = (): { run: CharacterRunner; calls: () => number } => {
  let n = 0;
  return {
    calls: () => n,
    run: async (tasks, onDone) => {
      n++;
      return tasks.map((t) => {
        const r = runAnyTask(options, t as AnyTask) as CharacterResult;
        onDone(r);
        return r;
      });
    },
  };
};
const input = (build: CustomBuildData, level: number, toLevel?: number): CharacterInput => ({ build, level, ...(toLevel ? { toLevel } : {}), profile: 'average', mobs: 1, params, seed: 7, budget });
const full = copyOfBuiltIn('DT_SS', 'CH plan');

describe('characterPlan: the weighting of levels', () => {
  it('echoes the weighting and averages the path by it', async () => {
    const xp = await characterPlan({ ...input(full, 50, 52), weighting: 'xp' }, inline().run);
    expect(xp.weighting).toBe('xp');
    expect(xp.avgKph).toBeCloseTo(weightedKph(xp.path.map((r) => r.kph), xp.fromLevel + 1, 'xp'), 9);
    const eq = await characterPlan({ ...input(full, 50, 52), weighting: 'equal' }, inline().run);
    expect(eq.weighting).toBe('equal');
    expect(eq.avgKph).toBeCloseTo(harmonicKph(eq.path.map((r) => r.kph)), 9);
  });
  it('equal weighting is the same plan as no weighting (and the plan then has no weighting)', async () => {
    const none = await characterPlan(input(full, 50, 52), inline().run);
    const eq = await characterPlan({ ...input(full, 50, 52), weighting: 'equal' }, inline().run);
    expect('weighting' in none).toBe(false);
    expect(eq.path).toEqual(none.path);
    expect(eq.avgKph).toBe(none.avgKph);
    expect(eq.greedyAvgKph).toBe(none.greedyAvgKph);
    expect(eq.result.picks).toEqual(none.result.picks);
    expect(eq.plan).toEqual(none.plan);
  });
});

describe('characterPlan: the path from the points already spent', () => {
  it('keeps the points of the level and plans the following levels', async () => {
    const plan = await characterPlan(input(full, 50, 52), inline().run);
    expect(plan.spent).toEqual(full.picks.slice(0, 41));
    expect(plan.fromLevel).toBe(50);
    expect(plan.path.map((r) => r.level)).toEqual([51, 52]);
    expect(plan.path.some((r) => r.spendNow)).toBe(false);
    expect(validatePicks([...plan.spent, ...plan.path.map((r) => r.pick)]).ok).toBe(true);
    expect(plan.avgKph).toBeGreaterThan(0);
    expect(plan.result.picks).toEqual([...plan.spent, ...plan.path.map((r) => r.pick)]);
    expect(plan.result.name).toBe('Plan od L50: CH plan');
  });
  it('compares with the order the player planned, only when there is one', async () => {
    const withPlan = await characterPlan(input(full, 50, 52), inline().run);
    expect(withPlan.plan?.levels).toBe(2);
    expect(withPlan.plan?.avgKph).toBeGreaterThan(0);
    const cut = await characterPlan(input({ ...full, picks: full.picks.slice(0, 41) }, 50, 52), inline().run);
    expect(cut.plan).toBeUndefined();
  });
  it('points the build has not spent yet are "wydaj teraz"', async () => {
    const plan = await characterPlan(input({ ...full, picks: full.picks.slice(0, 39) }, 50, 52), inline().run);
    expect(plan.fromLevel).toBe(48);
    expect(plan.path.map((r) => r.level)).toEqual([49, 50, 51, 52]);
    expect(plan.path.map((r) => r.spendNow)).toEqual([true, true, false, false]);
  });
  it('names the result so that a numbered copy still fits the 40 characters of a saved name (both survive a reload)', async () => {
    const long = { ...full, name: 'Kazimierzowski (demonology)', picks: full.picks.slice(0, 51) };
    const plan = await characterPlan(input(long, 59), inline().run);
    const second = { ...plan.result, name: uniqueName(plan.result.name, [plan.result.name]) };
    expect(second.name.length).toBeLessThanOrEqual(40);
    let stored = '';
    const state: CustomState = { builds: [plan.result, second], active: second.name, included: [] };
    saveCustom({ getItem: () => stored, setItem: (_k, v) => void (stored = v) }, state);
    const back = loadCustom({ getItem: () => stored, setItem: () => undefined });
    expect(back.builds.map((b) => b.name)).toEqual([plan.result.name, second.name]);
    expect(back.active).toBe(second.name);
  });
  it('has nothing to plan at the last level and sends no task', async () => {
    const r = inline();
    const plan = await characterPlan(input(full, 59), r.run);
    expect(plan.path).toEqual([]);
    expect(plan.avgKph).toBe(0);
    expect(plan.result.picks).toEqual(full.picks.slice(0, 50));
    expect(r.calls()).toBe(0);
  });
  it('gives the same plan for the same input and leaves the build as it was', async () => {
    const before = JSON.stringify(full);
    const a = await characterPlan(input(full, 50, 52), inline().run);
    expect(await characterPlan(input(full, 50, 52), inline().run)).toEqual(a);
    expect(JSON.stringify(full)).toBe(before);
  });
});

describe('talents the model has no effect for', () => {
  it('unmodelledIn lists each such talent once, in order', () => {
    expect(unmodelledIn(['grim_reach', 'suppression', 'grim_reach'])).toEqual(['grim_reach']);
    expect(unmodelledIn(['suppression'])).toEqual([]);
    expect(prefixOf(full, 35)).toEqual(full.picks.slice(0, 26));
  });
  it('the plan lists them among the spent points and flags them on the path', async () => {
    const plan = await characterPlan(input(full, 50, 52), inline().run);
    expect(plan.spentUnmodelled).toEqual(unmodelledIn(plan.spent));
    for (const row of plan.path) expect(row.unmodelled).toBe(TALENT_BY_ID.get(row.pick)?.status === 'unmodelled');
  });
});

describe('characterPlan: the rotation per level on the path', () => {
  const WEAK: RotationGenes = { coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' };
  const G1: RotationGenes = { ...WEAK, agony: true, filler: 'drain_life' };
  const tune: TuneBudget = { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] };
  const weak: CustomBuildData = { ...copyOfBuiltIn('DT_SS', 'CH weak'), genes: WEAK };
  const tuned = (b: CustomBuildData, level: number, to?: number): CharacterInput => ({ ...input(b, level, to), budget: { ...budget, tune } });

  it('proposes rotation rules for the levels from the character level, scoped to the pull size', async () => {
    const plan = await characterPlan(tuned(weak, 50, 52), inline().run);
    expect(plan.tune).toMatchObject({ fromLevel: 50, toLevel: 52, mobs: 1 });
    expect(plan.tune?.rules.length).toBeGreaterThan(0);
    expect(plan.result.rules?.length).toBeGreaterThan(0);
    expect(plan.result.rules?.every((r) => r.minMobs === 1 && r.maxMobs === 1)).toBe(true);
    expect(() => customVariant(plan.result)).not.toThrow();
  });
  it('keeps the rules of the build outside the tuned levels', async () => {
    const plan = await characterPlan(tuned({ ...weak, name: 'CH rules', rules: [{ fromLevel: 20, toLevel: 30, genes: G1 }] }, 50, 52), inline().run);
    expect(plan.result.rules).toContainEqual({ fromLevel: 20, toLevel: 30, genes: G1 });
    expect(plan.result.rules?.length).toBeGreaterThan(1);
  });
  it('leaves the rules of the build as they are when the tuner finds no change', async () => {
    const own: CustomBuildData = { ...weak, name: 'CH own', rules: [{ fromLevel: 45, toLevel: 60, genes: G1 }] };
    const plan = await characterPlan({ ...tuned(own, 50, 52), budget: { ...budget, tune: { ...tune, keep: 1, minTtks: [6], fillers: ['sb_r1'] } } }, inline().run);
    if (plan.tune?.rules.length === 0) expect(plan.result.rules).toEqual(own.rules);
    else expect(plan.result.rules?.length).toBeGreaterThan(0);
  });
  it('does not tune without a tune budget', async () => {
    const plan = await characterPlan(input(weak, 50, 52), inline().run);
    expect(plan.tune).toBeUndefined();
    expect(plan.result.rules).toBeUndefined();
  });
  it('with every point spent it still tunes the character level (one level)', async () => {
    const kinds: string[] = [];
    const r = inline();
    const run: CharacterRunner = async (tasks, onDone) => {
      kinds.push(...tasks.map((t) => t.kind));
      return r.run(tasks, onDone);
    };
    const plan = await characterPlan(tuned(weak, 59), run);
    expect(plan.path).toEqual([]);
    expect(plan.tune).toMatchObject({ fromLevel: 59, toLevel: 59 });
    expect(kinds.filter((k) => k === 'tune-scan')).toHaveLength(1);
    expect(kinds.some((k) => k.startsWith('complete-'))).toBe(false);
  });
  it('does not attach tuned rules that would make more than 20 rules', async () => {
    const crowded: CustomBuildData = { ...weak, name: 'CH crowded', rules: Array.from({ length: 20 }, (_, i) => ({ fromLevel: i + 1, toLevel: i + 1, pet: 'imp' as const })) };
    const plan = await characterPlan(tuned(crowded, 50, 52), inline().run);
    expect(plan.result.rules).toHaveLength(20);
    expect(plan.rulesSkipped).toBe(true);
    expect(() => customVariant(plan.result)).not.toThrow();
  });
});
