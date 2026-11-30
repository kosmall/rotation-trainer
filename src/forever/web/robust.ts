// The scenarios a completed path is tested in, derived from the player's settings: other estimates of the model, the other
// pull size, other gear, other Life Tap policies. Each scenario is plain data (it goes to a worker as it is).

import { PROFILE_IDS } from '../stats';
import type { Params } from '../types';
import type { RobustScenario } from '../robust';
import { loadParams } from '../data/load';
import { overridesOf, POLICIES, type Settings } from './api';

/** Sessions per path and scenario (my proposal; a quick or a full discovery). */
export const ROBUST_QUICK = { sessions: 6 } as const;
export const ROBUST_FULL = { sessions: 16 } as const;

const PROFILE_LABEL: Record<string, string> = { quest: 'questowy', average: 'przeciętny', good: 'dobry' };
const POLICY_ALTERNATIVES = ['NO_LIFE_TAP', 'USER'] as const;
/** The policy made for the other pull size. */
const PULL_POLICY: Readonly<Record<string, string>> = { BEST_1MOB: 'BEST_2MOB', BEST_2MOB: 'BEST_1MOB' };

/**
 * The base settings and the scenarios around them: the uncertain estimates (`mob_hp_mult`, `mob_hp_slope`, `pet_dmg_mult`, `drain_dmg_mult`,
 * `downrank_penalty_model`) alone, the first three together, the other number of mobs, the first two gear profiles that differ from the base, and the policies "Bez Life Tapa" and
 * "Reguła użytkownika" unless one is the base. Every scenario has its own `params`. `overrides` are measured values of the model's
 * assumptions (`forever:plan --param`).
 */
export function robustScenarios(settings: Settings, overrides: Partial<Params> = {}): RobustScenario[] {
  const baseOv = overridesOf(settings) as Record<string, unknown>;
  const make = (id: string, label: string, patch: Partial<Settings> = {}, extra: Partial<Params> = {}): RobustScenario => {
    const s: Settings = { ...settings, ...patch };
    const own = overridesOf(s) as Record<string, unknown>;
    // measured values (`overrides`) replace the model's defaults in every scenario, but never the values the scenario is about:
    // its `extra` parameters and what its settings change (the policy, also when it falls back to the default of a parameter)
    const changed = new Set([...Object.keys(baseOv), ...Object.keys(own)].filter((k) => JSON.stringify(baseOv[k]) !== JSON.stringify(own[k])));
    const measured = Object.fromEntries(Object.entries(overrides).filter(([k]) => !changed.has(k)));
    return { id, label, profile: s.profile, mobs: s.mobs, params: { ...loadParams({ ...own, ...measured } as Partial<Params>), ...extra } };
  };
  const otherMobs: 1 | 2 = settings.mobs === 1 ? 2 : 1;
  // a measured health multiplier is part of the base: the scenarios are x1.25 of it, and the Classic health (no trend, no multiplier)
  const hpMult = overrides.mob_hp_mult ?? 1;
  return [
    make('base', 'Założenia bazowe'),
    // the base has the measured trend of mob health (combat log of 30 Nov, levels 30-35, extrapolated above): more of it, and none of it
    make('hp125', 'HP mobów ×1,25 ponad zmierzony trend', {}, { mob_hp_mult: hpMult * 1.25 }),
    make('hpclassic', 'HP mobów jak w Classic', {}, { mob_hp_slope: 0, mob_hp_mult: 1 }),
    make('pet70', 'Obrażenia peta ×0,7', {}, { pet_dmg_mult: 0.7 }),
    make('pet130', 'Obrażenia peta ×1,3', {}, { pet_dmg_mult: 1.3 }),
    make('drain70', 'Drain ×0,7', {}, { drain_dmg_mult: 0.7 }),
    // a low rank (Shadow Bolt rank 1 as a filler) loses spell power in the game by a rule nobody has published
    make('downrank-partial', 'Niska ranga czaru: połowa kary z Classic', {}, { downrank_penalty_model: 'partial' }),
    make('downrank-classic', 'Niska ranga czaru: kara jak w Classic', {}, { downrank_penalty_model: 'classic' }),
    make('pessimistic', 'Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7)', {}, { mob_hp_mult: hpMult * 1.25, pet_dmg_mult: 0.7, drain_dmg_mult: 0.7 }),
    // the policies of the two pull sizes go with their pull size: the other pull size is played with its own policy
    make('mobs', otherMobs === 1 ? '1 mob na pull' : '2 moby na pull', { mobs: otherMobs, ...(PULL_POLICY[settings.policy] ? { policy: PULL_POLICY[settings.policy] as string } : {}) }),
    ...PROFILE_IDS.filter((p) => p !== settings.profile)
      .slice(0, 2)
      .map((p) => make(`profile-${p}`, `Sprzęt: ${PROFILE_LABEL[p] ?? p}`, { profile: p })),
    ...POLICY_ALTERNATIVES.filter((p) => p !== settings.policy).map((p) => make(`policy-${p}`, `Polityka: ${POLICIES[p]?.label ?? p}`, { policy: p })),
  ];
}
