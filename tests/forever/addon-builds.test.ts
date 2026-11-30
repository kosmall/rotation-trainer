// The addon reads a build's rotation as steps plus level rules: the first rule matching the level and pull size wins.
import { describe, expect, it } from 'vitest';
import { addonRules } from '../../src/forever/addon-builds';
import { loadVariant, VARIANT_IDS } from '../../src/forever/builds';
import { loadParams } from '../../src/forever/data/load';
import { rotationSpec } from '../../src/forever/rotation-spec';
import { POLICIES } from '../../src/forever/web/api';

const params = loadParams({ ...POLICIES.BEST_1MOB!.params, eureka_policy: 'first_affected' });

describe('level rules for the addon', () => {
  it('a build without level rules has none', () => {
    expect(addonRules(loadVariant('DT_SS'), params)).toBeUndefined();
    expect(addonRules(loadVariant('DEMO_PACT_R1_PET'), params)).toBeUndefined();
  });

  it('DEMO_SAC_SB1: one rule per rotation change, with its level and pull bounds and its own steps', () => {
    const rules = addonRules(loadVariant('DEMO_SAC_SB1'), params)!;
    expect(rules.map(({ steps: _s, ...bounds }) => bounds)).toEqual([
      { fromLevel: 49, toLevel: 53, minMobs: 1, maxMobs: 1 },
      { fromLevel: 54, minMobs: 1, maxMobs: 1 },
    ]);
    expect(rules[0]!.steps.filter((s) => s.filler).map((s) => s.spell)).toContain('drain_life');
    expect(rules[1]!.steps.map((s) => s.spell)).toContain('curse_of_elements');
    expect(rules[1]!.steps.map((s) => s.spell)).not.toContain('immolate');
  });

  it('for every build, level and pull size the exported data gives the steps the simulator plays', () => {
    for (const id of VARIANT_IDS) {
      const v = loadVariant(id);
      const steps = rotationSpec(v, params).steps;
      const rules = addonRules(v, params) ?? [];
      for (let level = 10; level <= 60; level++)
        for (const mobs of [1, 2, 3]) {
          const rule = rules.find((r) => level >= (r.fromLevel ?? 1) && level <= (r.toLevel ?? 60) && mobs >= (r.minMobs ?? 1) && mobs <= (r.maxMobs ?? 99));
          expect(rule?.steps ?? steps, `${id} L${level} ${mobs} mobs`).toEqual(rotationSpec(v, params, { level, mobs }).steps);
        }
    }
  });
});
