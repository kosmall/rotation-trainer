// The weight of a level in the leveling time: the XP the level needs (cmangos `player_xp_for_level`, data/xp.json).
// A path through several levels takes about XP(level) / kills-per-hour(level) per level, if the kills a level needs
// grow with its XP. Framework-free.

import xpJson from './data/xp.json';

/** How the levels of a path are weighted: 'equal' every level the same (the former rule), 'xp' by the XP the level needs. */
export type Weighting = 'equal' | 'xp';

/** The weightings in the order a view offers them (the default first). */
export const WEIGHTINGS: readonly Weighting[] = ['xp', 'equal'];

const TABLE = xpJson.xpForNextLevel as Readonly<Record<string, number>>;
const FIRST_LEVEL = 1;
const LAST_LEVEL = 59;
/** Weights are XP over this, so a path's cost stays a small number. */
const XP_UNIT = 100_000;

/** XP to go from `level` to the next one (integer levels 1-59); anything else is a RangeError. */
export function xpForNext(level: number): number {
  if (!Number.isInteger(level) || level < FIRST_LEVEL || level > LAST_LEVEL) throw new RangeError(`no XP table for level ${level} (levels ${FIRST_LEVEL}-${LAST_LEVEL})`);
  return TABLE[String(level)] as number;
}

/** 'equal': 1 at any level (never throws); 'xp': the XP the level needs, in units of 100000. */
export function levelWeight(level: number, weighting: Weighting): number {
  return weighting === 'xp' ? xpForNext(level) / XP_UNIT : 1;
}

/** The weights of `count` consecutive levels from `firstLevel`. */
export function levelWeights(firstLevel: number, count: number, weighting: Weighting): number[] {
  return Array.from({ length: count }, (_, i) => levelWeight(firstLevel + i, weighting));
}
