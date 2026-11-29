import { describe, expect, it } from 'vitest';
import { customVariant, ranksAt } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { completeBuilds, greedyPath, harmonicKph, pathCost, runCompleteTask, weightedKph, type CompleteCtx, type CompleteRunner, type KphCache } from '../../src/forever/discover/complete';
import type { Combo } from '../../src/forever/discover/space';
import { legalNext, modelledKey } from '../../src/forever/discover/talent-search';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import type { Ranks } from '../../src/forever/talents';
import { copyOfBuiltIn } from '../../src/forever/web/custom';
import { xpForNext } from '../../src/forever/xp';

const p = loadParams({ session_pulls: 5 });
const v = customVariant(copyOfBuiltIn('DEMO_PACT_R1', 'CW play'));
const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'drain_life' };
// a label only: a row that plays a variant never plays these genes
const combo: Combo = { id: 'player|imp>-', genes: G, pets: { pet: 'imp', sacrificed: null } };
const ctx = (extra: Partial<CompleteCtx> = {}): CompleteCtx => ({ combo, baseRanks: ranksAt(v, 49), fromLevel: 49, toLevel: 51, profile: 'average', mobs: 1, params: p, sessions: 1, seed: 5, play: v, ...extra });

describe('harmonicKph and weightedKph', () => {
  it('without weights is the harmonic mean, with equal weights it is the same number', () => {
    expect(harmonicKph([100, 50, 80])).toBe(3 / (1 / 100 + 1 / 50 + 1 / 80));
    expect(harmonicKph([100, 50, 80], [1, 1, 1])).toBe(harmonicKph([100, 50, 80]));
    expect(weightedKph([100, 50, 80], 36, 'equal')).toBe(harmonicKph([100, 50, 80]));
    expect(weightedKph([100, 50, 80], 36)).toBe(harmonicKph([100, 50, 80]));
  });
  it('xp weights give sum(w) / sum(w / kph) over consecutive levels', () => {
    const w = [58, 59].map((l) => xpForNext(l));
    expect(weightedKph([200, 100], 58, 'xp')).toBeCloseTo((w[0]! + w[1]!) / (w[0]! / 200 + w[1]! / 100), 9);
  });
  it('slow late levels cost more than slow early levels', () => {
    const kph = Array.from({ length: 24 }, (_, i) => 140 - (30 * i) / 23);
    expect(weightedKph(kph, 36, 'xp')).toBeLessThan(weightedKph(kph, 36, 'equal'));
  });
});

describe('the cost of a path', () => {
  const path: string[] = [];
  const seeded = (): KphCache => {
    const cache: KphCache = new Map();
    let r: Ranks = { ...ranksAt(v, 49) };
    const kph = [140, 120, 100];
    path.length = 0;
    kph.forEach((k, i) => {
      const id = legalNext(r)[0] as string;
      path.push(id);
      r = { ...r, [id]: (r[id] ?? 0) + 1 };
      cache.set(`${50 + i}|${modelledKey(r)}`, k);
    });
    return cache;
  };
  it('is the sum of weight / kph, equal weights being the sum of 1 / kph (nothing is simulated: the cache has every level)', () => {
    const cache = seeded();
    const kph = [140, 120, 100];
    const eq = pathCost(ctx(), path, cache);
    expect(eq.cost).toBe(1 / 140 + 1 / 120 + 1 / 100);
    const xp = pathCost(ctx({ weighting: 'xp' }), path, cache);
    expect(xp.cost).toBeCloseTo(kph.reduce((a, k, i) => a + xpForNext(50 + i) / 100000 / k, 0), 12);
    expect(xp.kph).toEqual(kph);
  });
});

describe('the greedy path and the completion', () => {
  it('the greedy path does not depend on the weighting (a level is weighed by itself)', () => {
    expect(greedyPath(ctx({ weighting: 'xp' }), new Map())).toEqual(greedyPath(ctx(), new Map()));
  });
  const base = { fromLevel: 49, toLevel: 51, profile: 'average', mobs: 1 as const, params: p, seed: 5 };
  const budget = { restarts: 1, sessions: 2, maxSims: 4, finalSessions: 2 };
  const run: CompleteRunner = async (list, onDone) =>
    list.map((t) => {
      const r = runCompleteTask(t);
      onDone(r);
      return r;
    });
  const row = { rank: 1, label: 'x', combo, ranks: ranksAt(v, 49), play: v };
  it('reports the weighting and averages the path by it', async () => {
    const [c] = await completeBuilds([row], { ...base, weighting: 'xp' }, budget, run);
    expect(c?.weighting).toBe('xp');
    const kph = (c?.perLevel ?? []).map((l) => l.kph);
    expect(kph).toHaveLength(2);
    expect(c?.avgKph).toBeCloseTo(weightedKph(kph, 50, 'xp'), 9);
    expect(c?.greedyAvgKph).toBeGreaterThan(0);
  });
  it('without a weighting the result has no weighting and the plain harmonic mean', async () => {
    const [c] = await completeBuilds([row], base, budget, run);
    expect(c && 'weighting' in c).toBe(false);
    expect(c?.avgKph).toBe(harmonicKph((c?.perLevel ?? []).map((l) => l.kph)));
  });
});
