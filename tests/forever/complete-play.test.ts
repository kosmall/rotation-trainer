import { afterAll, describe, expect, it } from 'vitest';
import { customVariant, ranksAt, type BuildVariant } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { completeBuilds, kphAt, runCompleteTask, type CompleteCtx, type CompleteRunner, type CompleteTask } from '../../src/forever/discover/complete';
import type { Combo } from '../../src/forever/discover/space';
import { buildRotation, type RotationGenes } from '../../src/forever/rotation-genes';
import { runCell } from '../../src/forever/runner';
import { MY_GEAR, registerGearProfile } from '../../src/forever/stats';
import { copyOfBuiltIn } from '../../src/forever/web/custom';

const p = loadParams({ session_pulls: 5 });
const v = customVariant(copyOfBuiltIn('DEMO_PACT_R1', 'CP play'));
const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'drain_life' };
// a label only: when a row plays a variant these genes are never played
const combo: Combo = { id: 'player|imp>-', genes: { ...G, coe: true }, pets: { pet: 'imp', sacrificed: null } };
const ctx = (play: BuildVariant, extra: Partial<CompleteCtx> = {}): CompleteCtx => ({ combo, baseRanks: extra.baseRanks ?? ranksAt(play, 49), fromLevel: 49, toLevel: 51, profile: 'average', mobs: 1, params: p, sessions: 3, seed: 5, play, ...extra });
const direct = (variant: BuildVariant, level: number, rotation?: ReturnType<typeof buildRotation>): number =>
  runCell({ variant, level, profile: 'average', params: p, mobs: 1, ranks: ranksAt(variant, level), ...(rotation ? { rotation } : {}) }, 3, 5).metrics.killsPerHour;

afterAll(() => registerGearProfile(null));

describe('the completion engine plays a build variant as it is', () => {
  it('plays the template rotation of the variant', () => {
    expect(kphAt(ctx(v), 50, ranksAt(v, 50), new Map())).toBe(direct(v, 50));
  });
  it('follows the level rules of the variant', () => {
    const ruled: BuildVariant = { ...v, rules: [{ fromLevel: 50, genes: G }] };
    expect(kphAt(ctx(ruled), 50, ranksAt(ruled, 50), new Map())).toBe(direct(ruled, 50, buildRotation(G, p)));
    expect(kphAt(ctx(ruled), 49, ranksAt(ruled, 49), new Map())).toBe(direct(v, 49));
  });
  it('never needs the talent order of the variant (a worker has not registered it)', () => {
    const unregistered: BuildVariant = { ...v, order: 'custom:missing' };
    expect(kphAt(ctx(unregistered, { baseRanks: ranksAt(v, 49) }), 50, ranksAt(v, 50), new Map())).toBe(direct(v, 50));
  });
});

describe('a row that plays a variant', () => {
  const base = { fromLevel: 49, toLevel: 50, profile: 'average', mobs: 1 as const, params: p, seed: 5 };
  const budget = { restarts: 1, sessions: 2, maxSims: 4, finalSessions: 2 };
  const recorded = (play: BuildVariant | undefined): { tasks: CompleteTask[]; done: ReturnType<typeof completeBuilds> } => {
    const tasks: CompleteTask[] = [];
    const run: CompleteRunner = async (list, onDone) =>
      list.map((t) => {
        tasks.push(t);
        const r = runCompleteTask(t);
        onDone(r);
        return r;
      });
    return { tasks, done: completeBuilds([{ rank: 1, label: 'x', combo, ranks: ranksAt(v, 49), ...(play ? { play } : {}) }], base, budget, run) };
  };
  it('has one rotation: no switched filler, no variant without the curse', async () => {
    const { tasks, done } = recorded(v);
    const [c] = await done;
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks.every((t) => t.choice === 0)).toBe(true);
    expect(c?.switched).toBeUndefined();
    expect(c?.noCurse).toBeUndefined();
  });
  it('the same row without a variant still tries the other rotations (control)', async () => {
    const { tasks, done } = recorded(undefined);
    await done;
    expect(tasks.some((t) => t.choice === 1)).toBe(true);
  });
});

describe('completion tasks and the profile "mine"', () => {
  const task = (extra: Partial<CompleteCtx>): CompleteTask => ({ kind: 'complete-greedy', row: 0, choice: 0, ctx: ctx(v, { toLevel: 50, profile: MY_GEAR, ...extra }) });
  it('need the totals of the items', () => {
    expect(() => runCompleteTask(task({}))).toThrow(/gear/);
  });
  it('use them when they come with the task', () => {
    const gear = { stamina: 100, intellect: 100, spirit: 50, armor: 0, spellPower: 50, shadowSpellPower: 0, critPct: 0, hitPct: 0 };
    expect(runCompleteTask(task({ gear })).kind).toBe('complete-path');
  });
});
