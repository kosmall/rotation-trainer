import { describe, expect, it } from 'vitest';
import { VARIANT_IDS } from '../../src/forever/builds';
import { DEFAULT_AXES, renderSensitivity, sensitivity } from '../../src/forever/sensitivity';
import { collectVerify } from '../../src/forever/verify';

const small = { levels: [45, 55], profile: 'average', sessions: 4, seed: 1, baseParams: { session_pulls: 6 } };

describe('sensitivity', () => {
  it('the base value of an axis never changes the winner; the ranking lists all builds', () => {
    const rep = sensitivity({ ...small, axes: [{ param: 'transition_sec', values: [8], note: 'base' }] });
    expect(rep.rows[0]!.winnerChangedAt).toEqual([]);
    expect(rep.rows[0]!.ranking[45]).toHaveLength(VARIANT_IDS.length);
    expect(rep.winnerFlippers).toEqual([]);
  });
  it('an extreme value is reported when it flips the winner; the table renders', () => {
    const rep = sensitivity({ ...small, builds: ['AFF_WRACK', 'DEMO_PACT_R1'], axes: [{ param: 'mob_dmg_mult', values: [1, 40], note: 'x' }] });
    const text = renderSensitivity(rep);
    expect(text).toContain('| mob_dmg_mult | 40 |');
    expect(text).toContain('Base winners');
  });
  it('the default axes cover the verify list of the task', () => {
    const params = new Set(DEFAULT_AXES.map((a) => a.param));
    for (const p of ['downrank_penalty_model', 'sb_r1_coeff_mult', 'sb_r2_coeff_mult', 'mob_hp_mult', 'mob_hp_slope', 'brand_scale', 'brand_mult', 'agony_ramp', 'life_tap_spirit_coeff']) expect(params.has(p as never)).toBe(true);
  });
  it('has the health axes around the measured trend: a multiplier on top of it and the slope itself', () => {
    const axis = (p: string) => DEFAULT_AXES.find((a) => a.param === p);
    expect(axis('mob_hp_mult')?.values).toEqual([0.8, 1, 1.25]);
    expect(axis('mob_hp_slope')?.values).toEqual([0, 0.012, 0.02]);
  });
  it('every default axis parameter is a registered verify assumption or a documented rule', () => {
    const names = new Set(collectVerify().map((a) => a.name));
    for (const a of DEFAULT_AXES) if (!['mobs_per_pull', 'use_drain_soul_finisher', 'break_hp_pct'].includes(a.param)) expect(names.has(a.param), a.param).toBe(true);
  });
});
