// Completing a custom build with the simulations: the helpers that turn a character plan into the picks of the build.
import { describe, expect, it } from 'vitest';
import type { CharacterPlan } from '../../src/forever/character';
import { MAX_TALENT_POINTS, TALENTS, validatePicks } from '../../src/forever/talents';
import { FILL_TO_LEVEL, canFill, fillLevel, filledPicks } from '../../src/forever/web/fill';
import { copyOfBuiltIn, type CustomBuildData } from '../../src/forever/web/custom';
import { characterKey, type CharacterRequest } from '../../src/ui/forever/useCharacter';
import { DEFAULT_SETTINGS } from '../../src/forever/web/api';

const full = copyOfBuiltIn('DT_SS', 'Pełny');
const cutAt = (n: number): CustomBuildData => ({ ...full, name: `Do ${n}`, picks: full.picks.slice(0, n) });
/** A plan as `characterPlan` returns it, reduced to what the helpers read. */
const planOf = (build: CustomBuildData, path: readonly string[], toLevel = FILL_TO_LEVEL): CharacterPlan =>
  ({ level: fillLevel(build.picks), fromLevel: 9 + build.picks.length, toLevel, spent: [...build.picks], path: path.map((pick, i) => ({ level: 10 + build.picks.length + i, pick, kph: 1, spendNow: false, unmodelled: false })) }) as unknown as CharacterPlan;

describe('fillLevel / canFill', () => {
  it('the level of a character who has exactly the points of the build', () => {
    expect(fillLevel([])).toBe(9);
    expect(fillLevel(cutAt(36).picks)).toBe(45);
    expect(fillLevel(cutAt(50).picks)).toBe(59);
  });
  it('a build can be completed while it has fewer points than level 59 gives', () => {
    expect(FILL_TO_LEVEL).toBe(59);
    expect([0, 1, 36, 49].map((n) => canFill(cutAt(n).picks))).toEqual([true, true, true, true]);
    expect([50, 51].map((n) => canFill(cutAt(n).picks))).toEqual([false, false]);
  });
});

describe('filledPicks', () => {
  it('appends the found path and leaves the player\'s points exactly as they were', () => {
    const b = cutAt(36);
    const got = filledPicks(b, planOf(b, full.picks.slice(36, 50)));
    expect(got).toEqual(full.picks.slice(0, 50));
    expect(got?.slice(0, 36)).toEqual(b.picks);
  });
  it('an empty path (nothing left to add) gives the picks back unchanged', () => {
    const b = cutAt(50);
    expect(filledPicks(b, planOf(b, []))).toEqual(b.picks);
  });
  it('refuses a plan made for other points than the build has now', () => {
    const b = cutAt(36);
    const swapped = [...b.picks];
    [swapped[4], swapped[5]] = [swapped[5] as string, swapped[4] as string];
    expect(swapped).not.toEqual(b.picks);
    expect(filledPicks(b, { ...planOf(b, full.picks.slice(36, 50)), spent: swapped })).toBeNull();
    expect(filledPicks(cutAt(37), planOf(b, full.picks.slice(36, 50)))).toBeNull();
  });
  it('refuses a path that is not legal after the points of the build', () => {
    const b = cutAt(2);
    const row3 = TALENTS.find((t) => t.row >= 3)?.id as string;
    expect(validatePicks([...b.picks, row3]).ok).toBe(false);
    expect(filledPicks(b, planOf(b, [row3]))).toBeNull();
  });
  it('refuses a result with more than 51 points', () => {
    const b = cutAt(50);
    expect(filledPicks(b, planOf(b, [full.picks[50] as string]))).toEqual(full.picks);
    expect(filledPicks(b, planOf(b, [full.picks[50] as string, full.picks[0] as string]))).toBeNull();
    expect(MAX_TALENT_POINTS).toBe(51);
  });
  it('refuses a plan that reaches beyond level 59', () => {
    const b = cutAt(36);
    expect(filledPicks(b, planOf(b, full.picks.slice(36, 50), 60))).toBeNull();
  });
});

describe('characterKey', () => {
  it('a talents-only request is another request', () => {
    const r: CharacterRequest = { build: cutAt(36), settings: DEFAULT_SETTINGS, quick: false, weighting: 'xp' };
    expect(characterKey(r)).not.toBe(characterKey({ ...r, talentsOnly: true }));
    expect(characterKey({ ...r, talentsOnly: false })).toBe(characterKey(r));
  });
});
