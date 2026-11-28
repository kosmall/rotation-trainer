import { afterAll, describe, expect, it } from 'vitest';
import { loadParams } from '../../src/forever/data/load';
import { MY_GEAR, registerGearProfile } from '../../src/forever/stats';
import { rulesFromLevels, runTuneTask, tuneBuild, type TuneBudget, type TuneCtx, type TuneResult, type TuneRunner, type TuneTask } from '../../src/forever/tune';
import { DEFAULT_SETTINGS } from '../../src/forever/web/api';
import { discoverOptions } from '../../src/forever/web/discover';
import { discoverPool } from '../../src/forever/web/discover-client';
import { copyOfBuiltIn, type CustomBuildData } from '../../src/forever/web/custom';
import type { RotationGenes } from '../../src/forever/rotation-genes';

const WEAK: RotationGenes = { coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' };
const build: CustomBuildData = { ...copyOfBuiltIn('DT_SS', 'Tune run weak'), genes: WEAK };
const budget: TuneBudget = { scanSessions: 4, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] };
const ctx: TuneCtx = { build, fromLevel: 50, toLevel: 52, profile: 'average', params: loadParams({ session_pulls: 5 }), mobs: 1, seed: 31, minGainPct: 1, budget };

/** A runner that runs the tasks one by one and records what it was given. */
const recording = (): { run: TuneRunner; kinds: string[] } => {
  const kinds: string[] = [];
  const run: TuneRunner = async (tasks, onDone) =>
    tasks.map((t) => {
      kinds.push(t.kind);
      const r = runTuneTask(t);
      onDone(r);
      return r;
    });
  return { run, kinds };
};

describe('tuneBuild', () => {
  it('scans, decides and verifies a weak build: rules, a gain on fresh seeds, three stages in order', async () => {
    const { run } = recording();
    const seen = new Map<string, number>();
    const [plan] = await tuneBuild([ctx], run, (stage, _done, total) => seen.set(stage, total));
    expect([...seen]).toEqual([['scan', 3], ['walk', 1], ['verify', 3]]);
    expect(plan).toBeDefined();
    expect(plan?.rules.length).toBeGreaterThan(0);
    expect(plan?.rules).toEqual(rulesFromLevels(plan?.levels ?? [], ctx));
    expect(plan?.verify.map((v) => v.level)).toEqual([50, 51, 52]);
    expect(plan?.gainPct).toBeGreaterThan(10);
    expect(plan?.planAvgKph).toBeGreaterThan(plan?.baseAvgKph ?? Infinity);
    expect(plan).toMatchObject({ mobs: 1, minGainPct: 1, fromLevel: 50, toLevel: 52 });
  });
  it('one plan per pull size, its rules scoped to that pull size', async () => {
    const plans = await tuneBuild([ctx, { ...ctx, mobs: 2 }], recording().run);
    expect(plans.map((p) => p.mobs)).toEqual([1, 2]);
    expect(plans.every((p) => p.rules.every((r) => r.minMobs === p.mobs && r.maxMobs === p.mobs))).toBe(true);
  });
  it('without a significant gain of the threshold there are no rules, no verification and no gain', async () => {
    const { run, kinds } = recording();
    const [plan] = await tuneBuild([{ ...ctx, minGainPct: 1000 }], run);
    expect(plan).toMatchObject({ rules: [], verify: [], gainPct: 0 });
    expect(plan?.planAvgKph).toBe(plan?.baseAvgKph);
    expect(kinds).not.toContain('tune-verify');
  });
  it('a reversed range sends no tasks and gives an empty plan', async () => {
    const { run, kinds } = recording();
    const [plan] = await tuneBuild([{ ...ctx, fromLevel: 52, toLevel: 50 }], run);
    expect(kinds).toEqual([]);
    expect(plan).toMatchObject({ rules: [], levels: [], verify: [], gainPct: 0 });
  });
  it('a build with no talents and a template build both finish with a plan', async () => {
    const one = { ...ctx, fromLevel: 50, toLevel: 50 };
    const [empty] = await tuneBuild([{ ...one, build: { ...build, name: 'Tune empty', picks: [] } }], recording().run);
    expect(empty?.levels).toHaveLength(1);
    const [template] = await tuneBuild([{ ...one, build: copyOfBuiltIn('DEMO_PACT_R1', 'Tune template') }], recording().run);
    expect(template?.levels).toHaveLength(1);
  });
  it('is deterministic for the same contexts', async () => {
    expect(await tuneBuild([ctx], recording().run)).toEqual(await tuneBuild([ctx], recording().run));
  });
});

describe('tune tasks on the worker pool', () => {
  afterAll(() => registerGearProfile(null));
  const options = discoverOptions(DEFAULT_SETTINGS, 'quick');
  const inline = (signal: AbortSignal) => discoverPool<TuneTask, TuneResult>(options, 1, signal, () => null);
  const scan = (level: number, c: TuneCtx = ctx): TuneTask => ({ kind: 'tune-scan', ctx: c, level });

  it('runs tasks and returns the results in task order, as running them directly does', async () => {
    const out = await inline(new AbortController().signal).runner([scan(51), scan(50)], () => undefined);
    expect(out).toEqual([runTuneTask(scan(51)), runTuneTask(scan(50))]);
    expect(out.map((r) => (r.kind === 'tune-scan' ? r.scan.level : -1))).toEqual([51, 50]);
  });
  it('the profile "mine" needs the totals of the items and uses them', async () => {
    const mine = { ...ctx, profile: MY_GEAR };
    await expect(inline(new AbortController().signal).runner([scan(50, mine)], () => undefined)).rejects.toThrow(/gear/);
    const gear = { stamina: 100, intellect: 100, spirit: 50, armor: 0, spellPower: 50, shadowSpellPower: 0, critPct: 0, hitPct: 0 };
    const [r] = await inline(new AbortController().signal).runner([scan(50, { ...mine, gear })], () => undefined);
    expect(r?.kind).toBe('tune-scan');
  });
  it('an aborted pool rejects with an AbortError', async () => {
    const ctl = new AbortController();
    ctl.abort();
    await expect(inline(ctl.signal).runner([scan(50)], () => undefined)).rejects.toMatchObject({ name: 'AbortError' });
  });
});
