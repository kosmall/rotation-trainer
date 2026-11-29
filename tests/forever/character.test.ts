import { describe, expect, it } from 'vitest';
import { characterPlan, prefixOf, unmodelledIn, type CharacterInput, type CharacterResult, type CharacterRunner } from '../../src/forever/character';
import { loadParams } from '../../src/forever/data/load';
import { TALENT_BY_ID, validatePicks } from '../../src/forever/talents';
import { DEFAULT_SETTINGS } from '../../src/forever/web/api';
import { copyOfBuiltIn, type CustomBuildData } from '../../src/forever/web/custom';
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
