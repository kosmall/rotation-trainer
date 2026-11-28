import { describe, expect, it } from 'vitest';
import { customId, customVariant, loadVariant, variantFromJson } from '../../src/forever/builds';
import type { LevelRule } from '../../src/forever/level-rules';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import { CUSTOM_STORAGE_KEY, emptyBuild, exportBuild, loadCustom, parseBuild } from '../../src/forever/web/custom';

const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 6, drainSoulFinisher: false, filler: 'drain_life' };
const rule: LevelRule = { fromLevel: 45, genes: G };
const bad = { fromLevel: 50, toLevel: 40, pet: 'imp' };
const base = { name: 'R', picks: ['suppression'], rotation: 'affliction', filler: 'wrack', rank: 'max', pet: 'imp', sacrificed: null };

describe('custom builds with level rules', () => {
  it('customVariant registers a copy of the rules and has no key without rules', () => {
    const rules: LevelRule[] = [rule, { pet: 'succubus', maxMobs: 1 }];
    customVariant({ ...emptyBuild('R1'), picks: ['suppression'], rules });
    expect(loadVariant(customId('R1')).rules).toEqual(rules);
    expect(loadVariant(customId('R1')).rules).not.toBe(rules);
    customVariant({ ...emptyBuild('R2'), picks: ['suppression'] });
    expect('rules' in loadVariant(customId('R2'))).toBe(false);
  });
  it('customVariant throws a readable error on an invalid rule', () => {
    expect(() => customVariant({ ...emptyBuild('R3'), picks: [], rules: [{ pet: 'dog' as never }] })).toThrow(/invalid "rules"\[0\]/);
  });
  it('parseBuild keeps valid rules and drops invalid ones, the build still loads', () => {
    expect(parseBuild({ ...base, rules: [rule, bad] }).rules).toEqual([rule]);
    expect('rules' in parseBuild({ ...base, rules: [bad] })).toBe(false);
    expect('rules' in parseBuild(base)).toBe(false);
  });
  it('round trips through export and import, genes with alt and dotTtk included', () => {
    const rich: RotationGenes = { ...G, alt: { when: 'hp_lt_50', filler: 'sb_max' }, dotTtk: { agony: 0 } };
    const b = parseBuild({ ...base, rules: [{ pet: 'succubus', fromLevel: 20, toLevel: 29 }, { fromLevel: 45, minMobs: 1, maxMobs: 1, genes: rich }] });
    expect(b.rules).toHaveLength(2);
    expect(parseBuild(JSON.parse(exportBuild(b)))).toEqual(b);
  });
  it('loadCustom loads stored builds with and without rules', () => {
    const store = new Map<string, string>([[CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [base, { ...base, name: 'H', rules: [rule] }], active: 'H', included: [] })]]);
    const s = loadCustom({ getItem: (k) => store.get(k) ?? null, setItem: () => undefined });
    expect(s.builds.map((b) => b.name)).toEqual(['R', 'H']);
    expect(s.builds[0]!.rules).toBeUndefined();
    expect(s.builds[1]!.rules).toEqual([rule]);
  });
  it('keeps the first 20 rules of a longer list', () => {
    expect(parseBuild({ ...base, rules: Array.from({ length: 21 }, (_, i) => ({ fromLevel: i + 1, pet: 'imp' })) }).rules).toHaveLength(20);
  });
  it('variantFromJson accepts rules and rejects invalid ones with a readable error', () => {
    const order = loadVariant('DEMO_PACT_R1').order;
    expect(variantFromJson({ id: 'F1', order, rules: [rule] }).rules).toEqual([rule]);
    expect(() => variantFromJson({ id: 'F2', order, rules: [rule, bad] })).toThrow(/invalid "rules"\[1\]/);
  });
});
