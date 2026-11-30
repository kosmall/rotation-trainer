// The addon holds one rotation per build: builds whose rotation changes with the level (level rules) are not exported to it.
import { describe, expect, it } from 'vitest';
import { addonBuildIds } from '../../src/forever/addon-builds';
import { loadVariant, VARIANT_IDS } from '../../src/forever/builds';

describe('builds the addon can show', () => {
  it('leaves out the built-in build with level rules and keeps every other one', () => {
    const ids = addonBuildIds(VARIANT_IDS);
    expect(ids).not.toContain('DEMO_SAC_SB1');
    expect(ids).toEqual(expect.arrayContaining(['DT_SS', 'DEMO_PACT_R1', 'DEMO_VWSAC_SB', 'DEMO_IMPSAC_DL']));
    expect(ids).toHaveLength(VARIANT_IDS.length - VARIANT_IDS.filter((id) => loadVariant(id).rules?.length).length);
  });
  it('keeps the order of the ids and exports no build that has level rules', () => {
    const ids = addonBuildIds(VARIANT_IDS);
    expect(ids).toEqual(VARIANT_IDS.filter((id) => ids.includes(id)));
    for (const id of ids) expect(loadVariant(id).rules?.length ?? 0, id).toBe(0);
  });
});
