import { describe, expect, it } from 'vitest';
import { applyTunedRules, atLevel, checkRules, genesAt, MAX_RULES, overlappingRules, parseRules, petRuleAt, ruleMatches, sortRules, type LevelRule } from '../../src/forever/level-rules';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import type { PetKind } from '../../src/forever/types';

const G1: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 6, drainSoulFinisher: false, filler: 'drain_life' };
const G2: RotationGenes = { ...G1, immolate: true };

describe('ruleMatches', () => {
  it('matches inside its level and pull bounds, open bounds are unlimited', () => {
    const r: LevelRule = { fromLevel: 45, toLevel: 50, minMobs: 2, genes: G1 };
    expect([ruleMatches(r, 44, 2), ruleMatches(r, 45, 2), ruleMatches(r, 50, 3), ruleMatches(r, 51, 2), ruleMatches(r, 47, 1)]).toEqual([false, true, true, false, false]);
    const open: LevelRule = { pet: 'imp' };
    expect([ruleMatches(open, 1, 1), ruleMatches(open, 60, 3)]).toEqual([true, true]);
  });
});

describe('genesAt', () => {
  it('takes the first matching rule that sets genes, else the build genes', () => {
    const rules: LevelRule[] = [{ fromLevel: 45, pet: 'imp' }, { fromLevel: 45, genes: G1 }, { fromLevel: 45, genes: G2 }];
    expect(genesAt({ genes: G2, rules }, 46, 1)).toEqual(G1);
    expect(genesAt({ genes: G2, rules }, 44, 1)).toEqual(G2);
    expect(genesAt({ rules }, 44, 1)).toBeUndefined();
    expect(genesAt({}, 50, 1)).toBeUndefined();
  });
});

describe('petRuleAt', () => {
  it('only rules that set a pet count, independent of the genes fields', () => {
    const rules: LevelRule[] = [{ fromLevel: 45, genes: G1 }, { fromLevel: 40, toLevel: 50, pet: 'succubus' }];
    expect(petRuleAt(rules, 46, 1)).toBe('succubus');
    expect(petRuleAt(rules, 52, 1)).toBeUndefined();
    expect(petRuleAt(undefined, 46, 1)).toBeUndefined();
  });
});

describe('atLevel', () => {
  it('resolves genes and pet for a level without mutating the variant', () => {
    const v = { id: 'x', pet: 'imp' as PetKind | null, genes: G1 as RotationGenes | undefined, rules: [{ fromLevel: 45, genes: G2, pet: 'voidwalker' as PetKind }] as LevelRule[] };
    const before = JSON.stringify(v);
    const at45 = atLevel(v, 45, 1);
    expect([at45.genes, at45.pet]).toEqual([G2, 'voidwalker']);
    const at44 = atLevel(v, 44, 1);
    expect([at44.genes, at44.pet]).toEqual([G1, 'imp']);
    expect(JSON.stringify(v)).toBe(before);
    expect('genes' in atLevel({ ...v, genes: undefined, rules: [] }, 50, 1)).toBe(false);
  });
});

describe('parseRules', () => {
  it('returns [] for a non-array and drops every invalid rule', () => {
    expect(parseRules(undefined)).toEqual([]);
    expect(parseRules('x')).toEqual([]);
    const bad: unknown[] = [
      { fromLevel: 50, toLevel: 40, pet: 'imp' },
      { fromLevel: 0, pet: 'imp' },
      { fromLevel: 45.5, pet: 'imp' },
      { minMobs: 2, maxMobs: 1, pet: 'imp' },
      { maxMobs: 4, pet: 'imp' },
      { pet: 'dog' },
      {},
      { genes: { ...G1, filler: 'nope' } },
      null,
    ];
    for (const r of bad) expect(parseRules([r])).toEqual([]);
  });
  it('keeps valid rules with their known fields only, at most MAX_RULES', () => {
    expect(parseRules([{ fromLevel: 45, pet: 'imp', extra: 1 }, { genes: G1, minMobs: 2 }])).toEqual([{ fromLevel: 45, pet: 'imp' }, { genes: G1, minMobs: 2 }]);
    expect(parseRules(Array.from({ length: 25 }, () => ({ pet: 'imp' }))).length).toBe(MAX_RULES);
  });
});

describe('checkRules', () => {
  it('throws a readable error naming the rule and the field', () => {
    expect(() => checkRules([{ pet: 'imp' }, { fromLevel: 50, toLevel: 40, pet: 'imp' }])).toThrow(/"rules"\[1\].*"toLevel".*"fromLevel"/);
    expect(() => checkRules([{ fromLevel: 45 }])).toThrow(/"rules"\[0\].*"pet" or "genes"/);
    expect(() => checkRules(Array.from({ length: 21 }, () => ({ pet: 'imp' })))).toThrow(/at most 20/);
    expect(() => checkRules('x')).toThrow(/"rules"/);
  });
  it('returns the rules when all are valid and [] for undefined', () => {
    expect(checkRules(undefined)).toEqual([]);
    expect(checkRules([{ fromLevel: 45, genes: G1 }])).toEqual([{ fromLevel: 45, genes: G1 }]);
  });
});

describe('overlappingRules', () => {
  it('reports rules that overlap in levels and pulls and set the same field', () => {
    const rules: LevelRule[] = [{ fromLevel: 40, toLevel: 50, genes: G1 }, { fromLevel: 45, genes: G2 }, { fromLevel: 60, pet: 'imp' }, { fromLevel: 30, toLevel: 40, pet: 'imp' }];
    expect(overlappingRules(rules)).toEqual([[0, 1]]);
    expect(overlappingRules([{ genes: G1, maxMobs: 1 }, { genes: G2, minMobs: 2 }])).toEqual([]);
  });
});

describe('sortRules', () => {
  it('orders by fromLevel (missing = 0) and keeps the order of equal ones', () => {
    const a: LevelRule = { fromLevel: 50, pet: 'imp' };
    const b: LevelRule = { pet: 'succubus' };
    const c: LevelRule = { fromLevel: 50, pet: 'felhunter' };
    expect(sortRules([a, b, c])).toEqual([b, a, c]);
  });
});

describe('applyTunedRules', () => {
  it('strips the rotation from overlapping rules, keeps pets, drops emptied rules, adds and sorts', () => {
    const existing: LevelRule[] = [
      { fromLevel: 40, toLevel: 60, genes: G1, pet: 'succubus' },
      { fromLevel: 30, toLevel: 35, genes: G1 },
      { fromLevel: 20, toLevel: 25, pet: 'imp' },
      { fromLevel: 46, toLevel: 48, genes: G1 },
    ];
    const tuned: LevelRule[] = [{ fromLevel: 45, toLevel: 50, minMobs: 1, maxMobs: 1, genes: G2 }];
    expect(applyTunedRules(existing, tuned)).toEqual([
      { fromLevel: 20, toLevel: 25, pet: 'imp' },
      { fromLevel: 30, toLevel: 35, genes: G1 },
      { fromLevel: 40, toLevel: 60, pet: 'succubus' },
      { fromLevel: 45, toLevel: 50, minMobs: 1, maxMobs: 1, genes: G2 },
    ]);
  });
});
