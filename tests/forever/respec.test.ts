import { afterAll, describe, expect, it } from 'vitest';
import { loadVariant, picksAt } from '../../src/forever/builds';
import type { Weighting } from '../../src/forever/xp';
import { characterPlan, pairedTimeGain, respecAdvice, respecLevels, respecVerdict, type CharacterInput, type CharacterResult, type CharacterRunner, type RespecBudget, type RespecRow } from '../../src/forever/character';
import { loadParams } from '../../src/forever/data/load';
import { MY_GEAR, registerGearProfile } from '../../src/forever/stats';
import { DEFAULT_SETTINGS } from '../../src/forever/web/api';
import { copyOfBuiltIn, type CustomBuildData } from '../../src/forever/web/custom';
import { discoverOptions } from '../../src/forever/web/discover';
import { runAnyTask, type AnyTask } from '../../src/forever/web/discover-tasks';

afterAll(() => registerGearProfile(null));

describe('respecLevels', () => {
  it('is the level and every fifth level from 40 that still leaves a level to play', () => {
    expect(respecLevels(35, 59)).toEqual([35, 40, 45, 50, 55]);
    expect(respecLevels(47, 59)).toEqual([47, 50, 55]);
    expect(respecLevels(58, 59)).toEqual([58]);
    expect(respecLevels(59, 59)).toEqual([]);
    expect(respecLevels(35, 52)).toEqual([35, 40, 45, 50]);
  });
});

describe('pairedTimeGain and the verdict', () => {
  it('no difference is no gain and not significant', () => {
    expect(pairedTimeGain([10, 10, 10, 10], [10, 10, 10, 10])).toEqual({ gainPct: 0, significant: false });
  });
  it('a faster respec is a significant positive gain, the reverse a negative one, one session proves nothing', () => {
    const a = pairedTimeGain([10, 10.2, 9.8, 10.1], [8, 8.2, 7.8, 8.1]);
    expect(a.significant).toBe(true);
    expect(a.gainPct).toBeCloseTo(24.9, 0);
    const b = pairedTimeGain([8, 8.2, 7.8, 8.1], [10, 10.2, 9.8, 10.1]);
    expect(b.significant).toBe(true);
    expect(b.gainPct).toBeLessThan(0);
    expect(pairedTimeGain([10], [8]).significant).toBe(false);
  });
  it('the verdict needs both the significance and the threshold', () => {
    const row = (gainPct: number, significant: boolean): RespecRow => ({ level: 50, stayAvgKph: 100, respecAvgKph: 100, gainPct, significant, changes: [] });
    expect(respecVerdict(row(3, true), 5)).toBe(false);
    expect(respecVerdict(row(8, false), 5)).toBe(false);
    expect(respecVerdict(row(8, true), 5)).toBe(true);
    expect(respecVerdict(row(5, true), 5)).toBe(true);
  });
});

describe('respecAdvice', () => {
  const options = discoverOptions(DEFAULT_SETTINGS, 'quick');
  // The fixtures ("right" and "wasteful" talents) were set on Classic mob health, so the slope stays 0 here
  const params = loadParams({ session_pulls: 5, mob_hp_slope: 0 });
  const budget: RespecBudget = { evals: 500, searchSessions: 3, confirmSessions: 8 };
  const run = (): { run: CharacterRunner; calls: () => number } => {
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
  const input = (build: CustomBuildData, level: number, toLevel: number): CharacterInput => ({ build, level, toLevel, profile: 'average', mobs: 1, params, seed: 7, budget: { complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 } } });
  // Demonology talents under the affliction rotation and Voidwalker of DT_SS: about 107 against 125 kills/h at level 50
  const wasteful: CustomBuildData = { ...copyOfBuiltIn('DT_SS', 'RS waste'), picks: picksAt(loadVariant('DEMO_PACT_MAXRANK'), 60) };
  const good = copyOfBuiltIn('DT_SS', 'RS good');
  // A build already close to the best at level 50-54. DT_SS was that until the 1 Dec 2026 hotfix (Stamina 15 health per point, food and drink +25%, mobs +15% in the model);
  // since then a respec gains about 9% over it (Fel Concentration, Improved Voidwalker, Wrack), so the "no respec" case uses the Demonic Sacrifice build.
  const right = copyOfBuiltIn('DEMO_SAC_SB1', 'RS right');
  const advise = async (build: CustomBuildData, level: number, toLevel: number, r = run(), weighting?: Weighting, b: RespecBudget = budget) => {
    const inp: CharacterInput = { ...input(build, level, toLevel), ...(weighting ? { weighting } : {}) };
    const plan = await characterPlan(inp, r.run);
    return { rows: await respecAdvice(plan, inp, b, r.run), plan, inp };
  };

  it('finds a significant gain for a build whose points are wasted, and names the talents that change', async () => {
    const { rows } = await advise(wasteful, 50, 54);
    const row = rows[0] as RespecRow;
    expect(row.level).toBe(50);
    expect(row.significant).toBe(true);
    expect(row.gainPct).toBeGreaterThan(5);
    expect(row.respecAvgKph).toBeGreaterThan(row.stayAvgKph);
    expect(row.changes.length).toBeGreaterThan(0);
    expect(row.changes.every((c) => c.from !== c.to)).toBe(true);
    expect(respecVerdict(row, 5)).toBe(true);
  }, 120000);
  it('does not advise a respec for a build that already has the right talents', async () => {
    const { rows } = await advise({ ...right, picks: right.picks.slice(0, 41) }, 50, 54);
    expect(respecVerdict(rows[0] as RespecRow, 5)).toBe(false);
  }, 120000);
  it('gives one row per level of respecLevels, in order, and the same rows for the same input', async () => {
    const a = await advise({ ...good, picks: good.picks.slice(0, 39) }, 47, 58);
    expect(a.rows.map((r) => r.level)).toEqual(respecLevels(47, 58));
    const b = await advise({ ...good, picks: good.picks.slice(0, 39) }, 47, 58);
    expect(b.rows).toEqual(a.rows);
  }, 180000);
  it('weights the levels of both arms: equal is the former advice, xp changes the figures', async () => {
    const small: RespecBudget = { evals: 30, searchSessions: 2, confirmSessions: 4 };
    const g = { ...good, picks: good.picks.slice(0, 41) };
    const none = await advise(g, 50, 52, run(), undefined, small);
    const eq = await advise(g, 50, 52, run(), 'equal', small);
    const xp = await advise(g, 50, 52, run(), 'xp', small);
    expect(eq.rows).toEqual(none.rows);
    expect(xp.rows.map((r) => r.level)).toEqual(none.rows.map((r) => r.level));
    expect(Math.abs((xp.rows[0] as RespecRow).stayAvgKph - (none.rows[0] as RespecRow).stayAvgKph)).toBeGreaterThan(1e-6);
  }, 180000);
  it('sends no task when there is no level left to respec at', async () => {
    const r = run();
    const inp = input(good, 59, 59);
    const plan = await characterPlan(inp, r.run);
    const before = r.calls();
    expect(await respecAdvice(plan, inp, budget, r.run)).toEqual([]);
    expect(r.calls()).toBe(before);
  });
  it('needs the totals of the items for the profile "mine"', async () => {
    const r = run();
    const inp = input({ ...good, picks: good.picks.slice(0, 41) }, 50, 52);
    const plan = await characterPlan(inp, r.run);
    await expect(respecAdvice(plan, { ...inp, profile: MY_GEAR }, budget, r.run)).rejects.toThrow(/gear/);
  }, 60000);
});
