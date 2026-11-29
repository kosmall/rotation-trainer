// The archetype of a found build: the trees that carry it and the demon it plays with. Two builds of the same archetype
// are variations of one idea; the best build of each archetype is what the player compares. Framework-free.

import { validatePicks, type Ranks } from '../talents';
import type { PetKind, Tree } from '../types';
import { sacrificeLive, type Combo } from './space';
import { canonicalPicks } from './talent-search';

/** A tree with at least this many points is part of the archetype. */
export const ARCHETYPE_MIN_POINTS = 10;
/** Most archetypes a discovery returns besides its top. */
export const MAX_OTHER_ARCHETYPES = 6;

const TREES: readonly Tree[] = ['aff', 'demo', 'destro'];
const TREE_NAMES: Record<Tree, string> = { aff: 'Affliction', demo: 'Demonology', destro: 'Destruction' };
const PET_NAMES: Record<PetKind, string> = { imp: 'Imp', voidwalker: 'Voidwalker', succubus: 'Succubus', felhunter: 'Felhunter' };

/**
 * `"<trees>|<pet>|<sacrificed>"`: the trees with at least 10 points in the order aff, demo, destro joined by `+` (none
 * reaches 10 at low levels: the biggest, the first on a tie), the pet or `-`, the sacrificed pet when the sacrifice is live or `-`.
 */
export function archetypeKey(perTree: Record<Tree, number>, pets: { pet: PetKind | null; sacrificed: PetKind | null }, live: boolean): string {
  let trees = TREES.filter((t) => perTree[t] >= ARCHETYPE_MIN_POINTS);
  if (trees.length === 0) trees = [TREES.reduce((best, t) => (perTree[t] > perTree[best] ? t : best), TREES[0] as Tree)];
  return `${trees.join('+')}|${pets.pet ?? '-'}|${live && pets.sacrificed ? pets.sacrificed : '-'}`;
}

/** The archetype of a row of a discovery (its talents and its pets). */
export function archetypeOfRow(row: { ranks: Ranks; combo: Combo }): string {
  const perTree = validatePicks(canonicalPicks(row.ranks)).pointsPerTree;
  return archetypeKey(perTree, row.combo.pets, sacrificeLive(row.combo, row.ranks));
}

/** A key as text: `Demonology · Imp (pośw. Voidwalker)`. */
export function archetypeLabel(key: string): string {
  const [trees = '', pet = '-', sacrificed = '-'] = key.split('|');
  const names = trees.split('+').map((t) => TREE_NAMES[t as Tree] ?? t).join(' + ');
  const petName = pet === '-' ? 'bez peta' : (PET_NAMES[pet as PetKind] ?? pet);
  return `${names} · ${petName}${sacrificed === '-' ? '' : ` (pośw. ${PET_NAMES[sacrificed as PetKind] ?? sacrificed})`}`;
}

/** The best row (highest `kph`, the first on a tie) of every archetype not in `covered`, best first, at most `max`. */
export function pickOtherArchetypes<T>(rows: readonly T[], archetypeOf: (r: T) => string, covered: ReadonlySet<string>, kph: (r: T) => number, max = MAX_OTHER_ARCHETYPES): T[] {
  const best = new Map<string, T>();
  for (const r of rows) {
    const a = archetypeOf(r);
    if (covered.has(a)) continue;
    const cur = best.get(a);
    if (cur === undefined || kph(r) > kph(cur)) best.set(a, r);
  }
  return [...best.values()].sort((a, b) => kph(b) - kph(a)).slice(0, max);
}
