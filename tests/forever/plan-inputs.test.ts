import { describe, expect, it } from 'vitest';
import { loadParams } from '../../src/forever/data/load';
import { planDefaults, planMismatches, type DiscoveryMeta } from '../../src/forever/plan-inputs';
import { DEFAULT_SETTINGS, paramsOf } from '../../src/forever/web/api';

const meta = (over: Partial<DiscoveryMeta> = {}): DiscoveryMeta => ({ level: 40, profile: 'average', mobs: 1, changedParams: {}, ...over });

describe('planDefaults', () => {
  it('takes the level, profile and pull size from the discovery', () => {
    expect(planDefaults(meta({ level: 45, profile: 'good', mobs: 2 }))).toEqual({ level: 45, profile: 'good', mobs: 2 });
  });
  it('refuses a pull size the plan cannot play', () => {
    expect(() => planDefaults(meta({ mobs: 3 }))).toThrow(/1 or 2 mobs/);
  });
});

describe('planMismatches', () => {
  const planned = (over: Record<string, unknown> = {}) => ({ level: 40, profile: 'average', mobs: 1 as const, params: loadParams(over as never), ...{} });
  it('says nothing when the plan is what the discovery ran on', () => {
    expect(planMismatches(meta(), planned())).toEqual([]);
    const policy = paramsOf({ ...DEFAULT_SETTINGS, level: 40, policy: 'BEST_1MOB' });
    const changed = Object.fromEntries(Object.entries(policy).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify((loadParams() as unknown as Record<string, unknown>)[k])));
    expect(planMismatches(meta({ changedParams: changed }), { level: 40, profile: 'average', mobs: 1, params: policy })).toEqual([]);
  });
  it('names a different level, profile and pull size', () => {
    const out = planMismatches(meta({ level: 45, profile: 'good', mobs: 2 }), planned());
    expect(out).toHaveLength(3);
    expect(out.join(' ')).toMatch(/poziom/);
    expect(out.join(' ')).toMatch(/profil/);
    expect(out.join(' ')).toMatch(/moby|mobów|mob/);
  });
  it('names the parameters (the Life Tap policy among them) that differ from the ones the discovery ran on', () => {
    // the discovery ran on the raw defaults, the plan on the policy of the app
    const policy = paramsOf({ ...DEFAULT_SETTINGS, level: 40, policy: 'BEST_1MOB' });
    const out = planMismatches(meta(), { level: 40, profile: 'average', mobs: 1, params: policy });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((l) => l.startsWith('parametr '))).toBe(true);
    expect(out.join('\n')).toContain('break_hp_pct');
    // the other way round: the discovery ran on a policy, the plan on the defaults
    const back = planMismatches(meta({ changedParams: { break_hp_pct: 0.4 } }), planned());
    expect(back).toEqual(['parametr break_hp_pct: szukanie 0.4, plan 0.3']);
  });
});
