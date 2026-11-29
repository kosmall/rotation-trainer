import { describe, expect, it } from 'vitest';
import type { LevelRule } from '../../src/forever/level-rules';
import type { RotationGenes } from '../../src/forever/rotation-genes';
import { importAddonState, parseAddonExport } from '../../src/forever/web/addon-import';
import type { CustomBuildData } from '../../src/forever/web/custom';

const SAMPLE = { class: 'warlock', flavor: 'forever', level: 33, name: 'Feliczita', spec: 'affliction', talents: '245202200300013' };
const NEWER = { ...SAMPLE, level: 34, talents: '245212200300013' };
const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 6, drainSoulFinisher: false, filler: 'drain_life' };
const rule: LevelRule = { fromLevel: 45, genes: G };
const other: CustomBuildData = { name: 'Inny', picks: ['suppression'], rotation: 'affliction', filler: 'wrack', rank: 'max', pet: 'imp', sacrificed: null };

describe('importAddonState', () => {
  it('adds the character as a new build when the name is new', () => {
    const r = importAddonState([other], SAMPLE);
    expect(r.builds.map((b) => b.name)).toEqual(['Inny', 'Feliczita (affliction)']);
    expect(r).toMatchObject({ name: 'Feliczita (affliction)', updated: false, points: 24, gameLevel: 33, gearIds: null });
    expect(r.builds[1]).toEqual(parseAddonExport(SAMPLE).build);
  });
  it('reads the item ids of the export', () => {
    expect(importAddonState([], { ...SAMPLE, gear: { items: [{ id: 7057 }, null] } }).gearIds).toEqual([7057, null]);
  });
  it('a re-import refreshes only the points of the build with the same name', () => {
    const first = parseAddonExport(SAMPLE).build;
    const edited: CustomBuildData = { ...first, picks: first.picks.slice(0, 10), rotation: 'demonology', filler: 'shadow_bolt', rank: 1, pet: 'felhunter', genes: G, rules: [rule] };
    const list = [other, edited];
    const snapshot = JSON.stringify(list);
    const r = importAddonState(list, NEWER);
    expect(r.updated).toBe(true);
    expect(r.points).toBe(25);
    expect(r.builds).toHaveLength(2);
    expect(r.builds[0]).toBe(other);
    expect(r.builds[1]).toEqual({ ...edited, picks: parseAddonExport(NEWER).build.picks });
    expect(JSON.stringify(list)).toBe(snapshot);
  });
  it('a different name keeps every build and adds one', () => {
    const r = importAddonState([parseAddonExport(SAMPLE).build], { ...SAMPLE, name: 'Druga' });
    expect(r.builds.map((b) => b.name)).toEqual(['Feliczita (affliction)', 'Druga (affliction)']);
  });
  it('refuses another class and a broken talent string with a readable error', () => {
    expect(() => importAddonState([], { ...SAMPLE, class: 'mage' })).toThrow(/only warlock/);
    expect(() => importAddonState([], { ...SAMPLE, talents: '24x' })).toThrow(/not a digit/);
  });
});
