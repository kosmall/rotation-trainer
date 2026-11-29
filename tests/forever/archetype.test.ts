import { describe, expect, it } from 'vitest';
import { loadVariant, ranksAt } from '../../src/forever/builds';
import { archetypeKey, archetypeLabel, archetypeOfRow, MAX_OTHER_ARCHETYPES, pickOtherArchetypes } from '../../src/forever/discover/archetype';
import type { Combo } from '../../src/forever/discover/space';
import { TALENT_BY_ID } from '../../src/forever/talents';
import type { Tree } from '../../src/forever/types';

const pets = (pet: 'imp' | 'voidwalker' | 'succubus' | null, sacrificed: 'imp' | 'voidwalker' | 'succubus' | null = null) => ({ pet, sacrificed });

describe('archetypeKey', () => {
  it('names the trees with at least 10 points, the pet and the sacrificed pet when the sacrifice is live', () => {
    expect(archetypeKey({ aff: 0, demo: 31, destro: 0 }, pets('imp', 'voidwalker'), true)).toBe('demo|imp|voidwalker');
    expect(archetypeKey({ aff: 0, demo: 31, destro: 0 }, pets('imp', 'voidwalker'), false)).toBe('demo|imp|-');
    expect(archetypeKey({ aff: 11, demo: 20, destro: 0 }, pets('voidwalker'), false)).toBe('aff+demo|voidwalker|-');
    expect(archetypeKey({ aff: 10, demo: 0, destro: 21 }, pets(null), false)).toBe('aff+destro|-|-');
  });
  it('uses the biggest tree when none reaches 10 points (low levels), the first on a tie', () => {
    expect(archetypeKey({ aff: 4, demo: 5, destro: 2 }, pets('imp'), false)).toBe('demo|imp|-');
    expect(archetypeKey({ aff: 3, demo: 3, destro: 0 }, pets('imp'), false)).toBe('aff|imp|-');
  });
});

describe('archetypeLabel', () => {
  it('reads as trees, pet and sacrifice', () => {
    expect(archetypeLabel('demo|imp|voidwalker')).toBe('Demonology · Imp (pośw. Voidwalker)');
    expect(archetypeLabel('aff+demo|voidwalker|-')).toBe('Affliction + Demonology · Voidwalker');
    expect(archetypeLabel('destro|-|-')).toBe('Destruction · bez peta');
  });
});

describe('archetypeOfRow', () => {
  it('counts the points of a row by tree and takes its pets', () => {
    const ranks = ranksAt(loadVariant('DT_SS'), 40);
    const combo: Combo = { id: 'x|y', genes: {} as Combo['genes'], pets: { pet: 'voidwalker', sacrificed: null } };
    const tally: Record<Tree, number> = { aff: 0, demo: 0, destro: 0 };
    for (const [id, n] of Object.entries(ranks)) tally[TALENT_BY_ID.get(id)!.tree] += n;
    const [trees, pet, sacrificed] = archetypeOfRow({ ranks, combo }).split('|');
    expect(trees).toBe((['aff', 'demo', 'destro'] as Tree[]).filter((t) => tally[t] >= 10).join('+') || trees);
    expect(pet).toBe('voidwalker');
    expect(sacrificed).toBe('-');
  });
});

describe('pickOtherArchetypes', () => {
  type R = { id: string; a: string; kph: number };
  const of = (r: R) => r.a;
  const kph = (r: R) => r.kph;
  const rows: R[] = [
    { id: 'a1', a: 'A', kph: 100 },
    { id: 'b1', a: 'B', kph: 90 },
    { id: 'b2', a: 'B', kph: 95 },
    { id: 'c1', a: 'C', kph: 80 },
    { id: 'c2', a: 'C', kph: 80 },
    { id: 'd1', a: 'D', kph: 120 },
  ];
  it('takes the best row of every archetype that is not covered, best first', () => {
    expect(pickOtherArchetypes(rows, of, new Set(['A']), kph).map((r) => r.id)).toEqual(['d1', 'b2', 'c1']);
  });
  it('keeps the first row on a tie', () => {
    expect(pickOtherArchetypes(rows, of, new Set(['A', 'B', 'D']), kph).map((r) => r.id)).toEqual(['c1']);
  });
  it('caps the number of archetypes and gives nothing when all are covered', () => {
    expect(pickOtherArchetypes(rows, of, new Set(), kph, 2).map((r) => r.id)).toEqual(['d1', 'a1']);
    expect(pickOtherArchetypes(rows, of, new Set(['A', 'B', 'C', 'D']), kph)).toEqual([]);
    expect(MAX_OTHER_ARCHETYPES).toBe(6);
  });
});
