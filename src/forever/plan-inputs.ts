// What `forever:plan` takes from a discovery result, and where the plan's own settings differ from the ones the discovery ran on
// (the Life Tap policy and the other parameters a result was computed with are not stored by name, only as changed parameters).

import { loadParams } from './data/load';
import type { Params } from './types';

/** The part of a discovery result's `meta` the plan reads. */
export interface DiscoveryMeta {
  level: number;
  profile: string;
  mobs: number;
  /** Parameters that differ from the defaults of `params.json`. */
  changedParams: Record<string, unknown>;
}

/** The level, gear profile and pull size a plan uses unless the player says otherwise: the ones of the discovery. */
export function planDefaults(meta: DiscoveryMeta): { level: number; profile: string; mobs: 1 | 2 } {
  if (meta.mobs !== 1 && meta.mobs !== 2) throw new RangeError(`the plan supports 1 or 2 mobs per pull, the discovery has ${meta.mobs}`);
  return { level: meta.level, profile: meta.profile, mobs: meta.mobs };
}

const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** Lines (Polish) naming what a plan uses that the discovery did not: level, profile, pull size and every parameter with another value. */
export function planMismatches(meta: DiscoveryMeta, planned: { level: number; profile: string; mobs: number; params: Params }): string[] {
  const out: string[] = [];
  if (meta.level !== planned.level) out.push(`poziom: szukanie ${meta.level}, plan ${planned.level}`);
  if (meta.profile !== planned.profile) out.push(`profil sprzętu: szukanie ${meta.profile}, plan ${planned.profile}`);
  if (meta.mobs !== planned.mobs) out.push(`liczba mobów na pull: szukanie ${meta.mobs}, plan ${planned.mobs}`);
  const defaults = loadParams() as unknown as Record<string, unknown>;
  const used = planned.params as unknown as Record<string, unknown>;
  const searched = (k: string): unknown => (k in meta.changedParams ? meta.changedParams[k] : defaults[k]);
  const keys = new Set([...Object.keys(meta.changedParams), ...Object.keys(used).filter((k) => !same(used[k], defaults[k]))]);
  for (const k of [...keys].sort()) if (!same(searched(k), used[k])) out.push(`parametr ${k}: szukanie ${String(searched(k))}, plan ${String(used[k])}`);
  return out;
}
