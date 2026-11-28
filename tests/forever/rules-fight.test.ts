import { describe, expect, it } from 'vitest';
import { loadVariant, VARIANT_IDS, type BuildVariant } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { buildRotation, type RotationGenes } from '../../src/forever/rotation-genes';
import { dataRotationOf, rotationSpec } from '../../src/forever/rotation-spec';
import { runCell } from '../../src/forever/runner';
import { demonLearned, demonsAt } from '../../src/forever/stats';

const p = loadParams({ session_pulls: 5 });
const base = loadVariant('DEMO_PACT_R1');
const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 6, drainSoulFinisher: false, filler: 'drain_life' };
const raw = (v: BuildVariant, level: number, mobs: 1 | 2 | 3 = 1, rotation?: ReturnType<typeof buildRotation>) =>
  runCell({ variant: v, level, profile: 'average', params: p, mobs, ...(rotation ? { rotation } : {}) }, 3, 7).raw;

/** The demon choice as it was written before level rules existed. */
const before = (b: BuildVariant, level: number, mobs: number) => {
  const rule = b.pet_rules?.find((r) => level >= (r.fromLevel ?? 1) && level <= (r.toLevel ?? 60) && mobs >= (r.minMobs ?? 1) && mobs <= (r.maxMobs ?? 99));
  let pet = rule ? rule.pet : b.pet;
  if (pet !== null && !demonLearned(pet, level)) pet = demonLearned('voidwalker', level) ? 'voidwalker' : 'imp';
  const sacrificed = b.sacrificed !== null && demonLearned(b.sacrificed, level) ? b.sacrificed : null;
  return { pet, sacrificed };
};

describe('a build without rules plays as before', () => {
  it('demonsAt equals the pre-rules choice for every known build, level and pull size', () => {
    for (const id of VARIANT_IDS) {
      const v = loadVariant(id);
      for (let level = 1; level <= 59; level++) for (const mobs of [1, 2, 3]) expect(demonsAt(v, level, mobs)).toEqual(before(v, level, mobs));
    }
  });
  it('empty rules change nothing in a simulation', () => {
    expect(raw({ ...base, rules: [] }, 45)).toEqual(raw(base, 45));
  });
});

describe('rotation rules', () => {
  it('plays the genes of a rule from its level, the build rotation before it', () => {
    const v: BuildVariant = { ...base, rules: [{ fromLevel: 45, genes: G }] };
    expect(raw(v, 45)).toEqual(raw(base, 45, 1, buildRotation(G, p)));
    expect(raw(v, 44)).toEqual(raw(base, 44));
    expect(raw(v, 45)).not.toEqual(raw(base, 45));
  });
  it('a rule scoped to 2+ pulls leaves 1-mob pulls on the build rotation', () => {
    const v: BuildVariant = { ...base, rules: [{ fromLevel: 40, minMobs: 2, genes: G }] };
    expect(raw(v, 45, 1)).toEqual(raw(base, 45, 1));
    expect(raw(v, 45, 2)).toEqual(raw(base, 45, 2, buildRotation(G, p)));
    expect(raw(v, 45, 3)).toEqual(raw(base, 45, 3, buildRotation(G, p)));
    const single: BuildVariant = { ...base, rules: [{ fromLevel: 40, maxMobs: 1, genes: G }] };
    expect(raw(single, 45, 3)).toEqual(raw(base, 45, 3));
  });
  it('a rule rotation whose spells are not known at that level still plays on', () => {
    const wrack: RotationGenes = { ...G, filler: 'wrack' };
    const v: BuildVariant = { ...base, rules: [{ fromLevel: 41, genes: wrack }] };
    const run = raw(v, 41);
    expect(run.every((s) => s.kills > 0)).toBe(true);
    expect(run).toEqual(raw(base, 41, 1, buildRotation(wrack, p)));
  });
});

describe('demon rules', () => {
  it('a rule demon replaces the build demon and an unlearned demon is stood in for', () => {
    const v: BuildVariant = { ...base, pet: 'imp', rules: [{ pet: 'felhunter' }] };
    expect(demonsAt(v, 25, 1).pet).toBe('voidwalker');
    expect(demonsAt(v, 30, 1).pet).toBe('felhunter');
  });
  it('rules come first, pet_rules still apply where no rule sets a demon', () => {
    const v: BuildVariant = { ...loadVariant('DEMO_PACT_R1_PET'), rules: [{ fromLevel: 40, pet: 'felhunter' }] };
    expect(demonsAt(v, 35, 1).pet).toBe('succubus');
    expect(demonsAt(v, 35, 2).pet).toBe('voidwalker');
    expect(demonsAt(v, 45, 2).pet).toBe('felhunter');
  });
});

describe('rotation spec at a level', () => {
  const v: BuildVariant = { ...base, rules: [{ fromLevel: 45, genes: G }] };
  it('uses the genes of the matching rule', () => {
    expect(rotationSpec(v, p, { level: 45, mobs: 1 }).steps).toEqual(buildRotation(G, p).steps);
    expect(dataRotationOf(v, p, { level: 45 }).steps).toEqual(buildRotation(G, p).steps);
  });
  it('is the build rotation before the rule and without a level', () => {
    expect(rotationSpec(v, p, { level: 44, mobs: 1 }).steps).toEqual(rotationSpec(base, p).steps);
    expect(rotationSpec(v, p).steps).toEqual(rotationSpec(base, p).steps);
    expect(dataRotationOf(v, p).steps).toEqual(dataRotationOf(base, p).steps);
  });
});
