import { describe, expect, it } from 'vitest';
import { customVariant, ranksAt } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { greedyPath, runCompleteTask, weightedKph, type CompletedBuild, type CompleteCtx, type CompleteResult, type CompleteRunner, type CompleteTask } from '../../src/forever/discover/complete';
import type { Combo } from '../../src/forever/discover/space';
import { legalNext } from '../../src/forever/discover/talent-search';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import { evaluateRobustness, ROBUST_SEED_OFFSET, robustKey, summarizeRobustness, type RobustCandidate, type RobustScenario } from '../../src/forever/robust';
import type { Ranks } from '../../src/forever/talents';
import { copyOfBuiltIn } from '../../src/forever/web/custom';

const sc = (...ids: string[]) => ids.map((id) => ({ id, label: `L-${id}` }));

describe('summarizeRobustness', () => {
  it('measures the loss against the best path of each scenario, wins and the worst scenario, and ranks by the mean loss', () => {
    const r = summarizeRobustness(
      [
        { id: 'A', label: 'a', kph: [100, 80] },
        { id: 'B', label: 'b', kph: [90, 95] },
      ],
      sc('s1', 's2'),
    );
    expect(r.bestKph).toEqual([100, 95]);
    const [first, second] = r.rows;
    expect(first?.id).toBe('B');
    expect(first?.regretPct[0]).toBeCloseTo(10, 9);
    expect(first?.regretPct[1]).toBe(0);
    expect(first?.meanRegretPct).toBeCloseTo(5, 9);
    expect(first?.maxRegretPct).toBeCloseTo(10, 9);
    expect(first?.wins).toBe(1);
    expect(first?.worstScenario).toBe('s1');
    expect(second?.id).toBe('A');
    expect(second?.regretPct[1]).toBeCloseTo(100 * (1 - 80 / 95), 9);
    expect(second?.meanRegretPct).toBeCloseTo((100 * (1 - 80 / 95)) / 2, 9);
    expect(second?.worstScenario).toBe('s2');
    expect(r.scenarios).toEqual(sc('s1', 's2'));
  });
  it('identical paths all win everywhere, have no worst scenario and are ordered by id', () => {
    const r = summarizeRobustness(
      [
        { id: 'b', label: 'b', kph: [100, 90] },
        { id: 'a', label: 'a', kph: [100, 90] },
      ],
      sc('s1', 's2'),
    );
    expect(r.rows.map((x) => x.id)).toEqual(['a', 'b']);
    expect(r.rows.every((x) => x.wins === 2 && x.maxRegretPct === 0 && x.worstScenario === '')).toBe(true);
  });
  it('a path with the larger mean loss is last even with more wins; equal means are broken by the max loss', () => {
    const r = summarizeRobustness(
      [
        { id: 'wins', label: 'w', kph: [100, 100, 100, 50] },
        { id: 'steady', label: 's', kph: [99, 99, 99, 99] },
      ],
      sc('1', '2', '3', '4'),
    );
    expect(r.rows.map((x) => x.id)).toEqual(['steady', 'wins']);
    expect(r.rows[1]?.wins).toBe(3);
    const tie = summarizeRobustness(
      [
        { id: 'spiky', label: 'x', kph: [100, 80] },
        { id: 'flat', label: 'y', kph: [90, 90] },
        { id: 'top', label: 'z', kph: [90, 100] },
      ],
      sc('1', '2'),
    );
    // spiky: 0 and 20 (mean 10, max 20); flat: 10 and 10 (mean 10, max 10); top: 10 and 0 (mean 5)
    expect(tie.rows.map((x) => x.id)).toEqual(['top', 'flat', 'spiky']);
  });
  it('one path and a scenario whose best is 0 give no NaN', () => {
    const one = summarizeRobustness([{ id: 'a', label: 'a', kph: [100, 0] }], sc('1', '2'));
    expect(one.rows[0]?.regretPct).toEqual([0, 0]);
    expect(one.rows[0]?.meanRegretPct).toBe(0);
    const zero = summarizeRobustness([{ id: 'a', label: 'a', kph: [0] }, { id: 'b', label: 'b', kph: [0] }], sc('1'));
    expect(zero.rows.every((x) => Number.isFinite(x.meanRegretPct))).toBe(true);
  });
});

describe('evaluateRobustness with a recording runner', () => {
  const params = loadParams({ session_pulls: 5 });
  const base = { combo: { id: 'x|y', genes: {} as Combo['genes'], pets: { pet: 'imp', sacrificed: null } } as Combo, baseRanks: {}, fromLevel: 49, toLevel: 51, profile: 'average', mobs: 1 as const, params, sessions: 99, seed: 5 };
  const scenarios: RobustScenario[] = [
    { id: 's1', label: 'one', profile: 'average', mobs: 1, params },
    { id: 's2', label: 'two', profile: 'good', mobs: 2, params: { ...params, mob_hp_mult: 1.5 } },
  ];
  const candidates = (weighting?: 'xp'): RobustCandidate[] => [
    { id: 'A', label: 'a', ctx: { ...base, ...(weighting ? { weighting } : {}) }, path: ['p1', 'p2'] },
    { id: 'B', label: 'b', ctx: { ...base, ...(weighting ? { weighting } : {}) }, path: ['q1', 'q2'] },
  ];
  const fake = (): { run: CompleteRunner; seen: CompleteTask[] } => {
    const seen: CompleteTask[] = [];
    return {
      seen,
      run: async (tasks, onDone) =>
        tasks.map((t) => {
          seen.push(t);
          const r: CompleteResult = { kind: 'complete-final', row: t.row, choice: t.choice, which: 'best', kph: [120 - 10 * t.row - t.choice, 100 - 10 * t.row - t.choice] };
          onDone(r);
          return r;
        }),
    };
  };
  it('sends one complete-final task per path and scenario on the same sessions and seed', async () => {
    const f = fake();
    const progress: [number, number][] = [];
    await evaluateRobustness(candidates(), scenarios, { sessions: 3, seed: 7 }, f.run, (d, t) => progress.push([d, t]));
    expect(f.seen).toHaveLength(4);
    expect(f.seen.every((t) => t.kind === 'complete-final')).toBe(true);
    const tasks = f.seen as Extract<CompleteTask, { kind: 'complete-final' }>[];
    expect(new Set(tasks.map((t) => t.ctx.seed))).toEqual(new Set([7 + ROBUST_SEED_OFFSET]));
    expect(ROBUST_SEED_OFFSET).toBe(8888);
    expect(tasks.every((t) => t.ctx.sessions === 3)).toBe(true);
    expect(tasks.map((t) => [t.row, t.choice])).toEqual([[0, 0], [0, 1], [1, 0], [1, 1]]);
    expect(tasks[1]?.ctx.profile).toBe('good');
    expect(tasks[1]?.ctx.mobs).toBe(2);
    expect(tasks[1]?.ctx.params.mob_hp_mult).toBe(1.5);
    expect(tasks[0]?.ctx.params.mob_hp_mult).toBe(params.mob_hp_mult);
    expect(tasks[2]?.path).toEqual(['q1', 'q2']);
    expect(progress.at(-1)).toEqual([4, 4]);
    expect(scenarios[1]?.params.mob_hp_mult).toBe(1.5);
  });
  it('fills the table with the path average, weighted by the path weighting', async () => {
    const plain = await evaluateRobustness(candidates(), scenarios, { sessions: 3, seed: 7 }, fake().run);
    const a = plain.rows.find((r) => r.id === 'A')!;
    expect(a.kph[0]).toBeCloseTo(2 / (1 / 120 + 1 / 100), 9);
    const xp = await evaluateRobustness(candidates('xp'), scenarios, { sessions: 3, seed: 7 }, fake().run);
    expect(xp.rows.find((r) => r.id === 'A')!.kph[0]).toBeCloseTo(weightedKph([120, 100], 50, 'xp'), 9);
  });
});

describe('evaluateRobustness with the simulator', () => {
  const p = loadParams({ session_pulls: 5 });
  const v = customVariant(copyOfBuiltIn('DEMO_PACT_R1', 'RB play'));
  const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'drain_life' };
  const combo: Combo = { id: 'player|imp>-', genes: G, pets: { pet: 'imp', sacrificed: null } };
  const ctx = (extra: Partial<CompleteCtx> = {}): CompleteCtx => ({ combo, baseRanks: ranksAt(v, 49), fromLevel: 49, toLevel: 51, profile: 'average', mobs: 1, params: p, sessions: 1, seed: 5, play: v, ...extra });
  const run: CompleteRunner = async (list, onDone) => list.map((t) => (onDone(runCompleteTask(t)), runCompleteTask(t)));
  const scenarios: RobustScenario[] = [
    { id: 'base', label: 'base', profile: 'average', mobs: 1, params: p },
    { id: 'hp', label: 'hp 1.5', profile: 'average', mobs: 1, params: loadParams({ session_pulls: 5, mob_hp_mult: 1.5 }) },
  ];
  // a second legal path: another first point, then the first legal point each time
  const other = (): string[] => {
    const greedy = greedyPath(ctx(), new Map());
    const first = legalNext(ranksAt(v, 49)).find((id) => id !== greedy[0]) as string;
    let r: Ranks = { ...ranksAt(v, 49), [first]: 1 };
    const path = [first];
    const next = legalNext(r)[0] as string;
    r = { ...r, [next]: (r[next] ?? 0) + 1 };
    path.push(next);
    return path;
  };
  it('a tougher mob costs every path kills per hour, and the order of the paths changes nothing', async () => {
    const paths: RobustCandidate[] = [
      { id: 'greedy', label: 'g', ctx: ctx(), path: greedyPath(ctx(), new Map()) },
      { id: 'other', label: 'o', ctx: ctx(), path: other() },
    ];
    const r = await evaluateRobustness(paths, scenarios, { sessions: 2, seed: 5 }, run);
    for (const row of r.rows) expect(row.kph[1]).toBeLessThan(row.kph[0] as number);
    const back = await evaluateRobustness([...paths].reverse(), scenarios, { sessions: 2, seed: 5 }, run);
    for (const row of r.rows) expect(back.rows.find((x) => x.id === row.id)?.kph).toEqual(row.kph);
  });
});

describe('robustKey', () => {
  const done = (rank: number, avgKph: number, weighting?: 'xp' | 'equal'): CompletedBuild => ({ rank, avgKph, ...(weighting ? { weighting } : {}) }) as CompletedBuild;
  it('changes with the set, the order, the speed and the weighting of the completions, and not otherwise', () => {
    const a = [done(1, 100, 'xp'), done(2, 90, 'xp')];
    expect(robustKey(a)).toBe(robustKey([done(1, 100, 'xp'), done(2, 90, 'xp')]));
    expect(robustKey(a)).not.toBe(robustKey([a[0] as CompletedBuild]));
    expect(robustKey(a)).not.toBe(robustKey([a[1] as CompletedBuild, a[0] as CompletedBuild]));
    expect(robustKey(a)).not.toBe(robustKey([done(1, 101, 'xp'), done(2, 90, 'xp')]));
    expect(robustKey(a)).not.toBe(robustKey([done(1, 100, 'equal'), done(2, 90, 'xp')]));
    expect(robustKey([done(1, 100)])).toBe(robustKey([done(1, 100, 'equal')]));
  });
});
