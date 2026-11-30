// The three builds of docs/forever-build-40-45.md are built in: each plays like importing its file from the report.
import { describe, expect, it } from 'vitest';
import finalAsp from '../../reports/night-2026-11-30/final_A_sp.build.json';
import finalM1 from '../../reports/night-2026-11-30/final_m1.build.json';
import finalM2 from '../../reports/night-2026-11-30/final_m2.build.json';
import { VARIANT_IDS, customVariant, loadOrder, loadVariant, type CustomBuildData } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { runCell } from '../../src/forever/runner';
import { familyOf } from '../../src/ui/forever/charts/chartModel';

const BUILT_IN = [
  ['DEMO_VWSAC_SB', 'final_m1', 'succubus', 'voidwalker'],
  ['DEMO_VWSAC_SP', 'final_A_sp', 'succubus', 'voidwalker'],
  ['DEMO_IMPSAC_DL', 'final_m2', 'voidwalker', 'imp'],
] as const;
const FILES = { final_m1: finalM1, final_A_sp: finalAsp, final_m2: finalM2 };
const file = (name: keyof typeof FILES): CustomBuildData => FILES[name] as unknown as CustomBuildData;

describe('the documented builds as built-in variants', () => {
  it.each(BUILT_IN)('%s is %s.build.json: pet, sacrifice, rotation and the 50 points of the file', (id, name, pet, sacrificed) => {
    expect(VARIANT_IDS).toContain(id);
    const v = loadVariant(id);
    const f = file(name);
    expect([v.pet, v.sacrificed]).toEqual([pet, sacrificed]);
    expect(v.genes).toEqual(f.genes);
    expect(loadOrder(v.order).slice(0, f.picks.length)).toEqual(f.picks);
    expect(familyOf(id)).toBe('demonology');
  });

  it.each(BUILT_IN)('%s plays exactly like the imported file (levels 12, 42 and 59, 1 and 2 mobs)', (id, name) => {
    const imported = customVariant(file(name));
    for (const level of [12, 42, 59])
      for (const mobs of [1, 2] as const) {
        const run = (variant: typeof imported) => runCell({ variant, level, profile: 'average', params: loadParams({ session_pulls: 12 }), mobs }, 4, 3).metrics;
        const { variant: _a, ...a } = run(loadVariant(id));
        const { variant: _b, ...b } = run(imported);
        expect(a, `${id} L${level} ${mobs} mobs`).toEqual(b);
      }
  });
});
