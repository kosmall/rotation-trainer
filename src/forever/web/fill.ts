// "Uzupełnij talenty symulacjami" in the custom build tab: the character plan (the engine of "Moja postać") turned into the picks of the build.
// The player's points never change; the found points are appended.

import type { CustomBuildData } from '../builds';
import type { CharacterPlan } from '../character';
import { MAX_TALENT_POINTS, pointsAtLevel, validatePicks } from '../talents';

/** The last level the simulator covers: the points up to it are found (50, the 51st comes at level 60). */
export const FILL_TO_LEVEL = 59;

/** The level of a character who has exactly these points (the first point comes at level 10). */
export const fillLevel = (picks: readonly string[]): number => picks.length + 9;

/** There is something to find: the build has fewer points than level 59 gives. */
export const canFill = (picks: readonly string[]): boolean => picks.length < pointsAtLevel(FILL_TO_LEVEL);

/**
 * The picks of the build with the found path after them, or `null` when the plan does not belong to this build (other points than
 * the plan was made for), reaches beyond level 59, or the result is not a legal order of at most 51 points.
 */
export function filledPicks(build: CustomBuildData, plan: CharacterPlan): string[] | null {
  if (plan.toLevel > FILL_TO_LEVEL) return null;
  if (plan.spent.length !== build.picks.length || plan.spent.some((id, i) => id !== build.picks[i])) return null;
  const picks = [...build.picks, ...plan.path.map((r) => r.pick)];
  if (picks.length > MAX_TALENT_POINTS || !validatePicks(picks).ok) return null;
  return picks;
}
