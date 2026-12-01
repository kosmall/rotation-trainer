// DEMO_SAC_SB1 casts the damage over time effects first and then Searing Pain (Demonic Brand): the player's order.
import { describe, expect, it } from 'vitest';
import { loadVariant } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { simulatePull } from '../../src/forever/fight';
import { buildRotation, parseGenes, rotationId, rotationLabel, type RotationGenes } from '../../src/forever/rotation-genes';
import { dataRotationOf } from '../../src/forever/rotation-spec';

const plain: RotationGenes = { coe: true, agony: true, corruption: true, siphon: false, immolate: true, minTtkSec: 6, drainSoulFinisher: true, filler: 'sb_r1', alt: { when: 'hp_lt_70', filler: 'drain_life' } };
const late: RotationGenes = { ...plain, brandAfterDots: true };
const ids = (g: RotationGenes) => buildRotation(g, loadParams()).steps.map((s) => s.id);

describe('Searing Pain after the damage over time effects', () => {
  it('is a gene: the brand step moves behind the last effect and before the finisher and the fillers; nothing else moves', () => {
    expect(ids(plain).slice(0, 3)).toEqual(['trance_shadow_bolt', 'brand_refresh', 'curse_of_elements']);
    expect(ids(late).slice(0, 8)).toEqual(['trance_shadow_bolt', 'curse_of_elements', 'bane_of_agony', 'corruption', 'immolate', 'brand_refresh', 'drain_soul_finisher', 'alt_filler_drain_life']);
    expect([...ids(late)].sort()).toEqual([...ids(plain)].sort());
    expect(ids({ ...plain, brandAfterDots: false })).toEqual(ids(plain));
  });

  it('is kept by the parser, named in the label and told apart in the id', () => {
    expect(parseGenes(late)).toEqual(late);
    expect(parseGenes(plain)).toEqual(plain);
    expect(parseGenes({ ...plain, brandAfterDots: 'yes' })).toBeUndefined();
    expect(rotationLabel(late)).toContain('Searing Pain after the DoTs');
    expect(rotationLabel(plain)).not.toContain('Searing Pain after');
    expect(rotationId(late)).not.toBe(rotationId(plain));
  });

  it('DEMO_SAC_SB1 has it at every level and pull size', () => {
    const v = loadVariant('DEMO_SAC_SB1');
    for (const [level, mobs] of [[37, 1], [37, 2], [48, 1], [50, 1], [55, 1], [55, 2]] as const) {
      const steps = dataRotationOf(v, loadParams(), { level, mobs }).steps.map((s) => s.spell);
      expect(steps.indexOf('searing_pain'), `L${level} m${mobs}`).toBeGreaterThan(Math.max(steps.indexOf('bane_of_agony'), steps.indexOf('corruption'), steps.indexOf('immolate')));
    }
  });

  it('a pull of DEMO_SAC_SB1 at 37 opens with the three effects, then Searing Pain', () => {
    const trace = simulatePull({ variant: loadVariant('DEMO_SAC_SB1'), level: 37, profile: 'average', params: loadParams(), mobs: 1, trace: true }, 3).trace;
    const casts = trace.flatMap((l) => l.match(/ cast (\w+) /)?.[1] ?? []);
    expect(casts.slice(0, 4)).toEqual(['bane_of_agony', 'corruption', 'immolate', 'searing_pain']);
  });

  it('the other builds keep Searing Pain first', () => {
    for (const id of ['DEMO_VWSAC_SB', 'DEMO_IMPSAC_DL', 'DEMO_PACT_R1']) {
      const steps = dataRotationOf(loadVariant(id), loadParams(), { level: 45, mobs: 1 }).steps.map((s) => s.id);
      expect(steps.indexOf('brand_refresh'), id).toBeLessThan(steps.findIndex((s) => ['bane_of_agony', 'corruption', 'immolate'].includes(s)));
    }
  });
});
