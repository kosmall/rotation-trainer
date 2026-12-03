import { describe, expect, it } from 'vitest';
import { loadParams } from '../../src/forever/data/load';
import type { LevelRule } from '../../src/forever/level-rules';
import { rotationId, type RotationGenes } from '../../src/forever/rotation-genes';
import { rulesFromLevels, scanLevel, tuneBase, tuneGrid, TUNE_FULL, walkLevels, type LevelScan, type TuneBudget, type TuneCtx } from '../../src/forever/tune';
import { copyOfBuiltIn, type CustomBuildData } from '../../src/forever/web/custom';

const WEAK: RotationGenes = { coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' };
const build: CustomBuildData = { ...copyOfBuiltIn('DT_SS', 'Tune weak'), genes: WEAK };
const budget: TuneBudget = { scanSessions: 4, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] };
const ctx: TuneCtx = { build, fromLevel: 50, toLevel: 52, profile: 'average', params: loadParams({ session_pulls: 5 }), mobs: 1, seed: 31, minGainPct: 1, budget };
const G1: RotationGenes = { ...WEAK, agony: true, filler: 'drain_life' };
const G2: RotationGenes = { ...G1, immolate: true };

describe('tuneGrid', () => {
  it('has 240 candidates without the Wrack and Siphon Life talents and 864 with both', () => {
    expect(tuneGrid(undefined, {}, TUNE_FULL)).toHaveLength(240);
    expect(tuneGrid(undefined, { siphon_life: 1, wrack: 1 }, TUNE_FULL)).toHaveLength(864);
  });
  it('keeps the finisher, per-effect floors and a second filler of the base, dropping the second filler when it equals the candidate filler', () => {
    const base: RotationGenes = { ...WEAK, filler: 'drain_life', drainSoulFinisher: true, dotTtk: { agony: 12 }, alt: { when: 'hp_lt_50', filler: 'sb_max' } };
    const grid = tuneGrid(base, {}, TUNE_FULL);
    expect(grid.every((g) => g.drainSoulFinisher && g.dotTtk?.agony === 12)).toBe(true);
    expect(grid.filter((g) => g.filler === 'sb_max').every((g) => g.alt === undefined)).toBe(true);
    expect(grid.filter((g) => g.filler !== 'sb_max').every((g) => g.alt?.filler === 'sb_max')).toBe(true);
    expect(new Set(grid.map(rotationId)).size).toBe(grid.length);
  });
  it('keeps the order of Searing Pain and the effects of the base, and with Demonic Brand tries both orders', () => {
    const late: RotationGenes = { ...WEAK, brandAfterDots: true };
    expect(tuneGrid(late, {}, TUNE_FULL).every((g) => g.brandAfterDots === true)).toBe(true);
    expect(tuneGrid(WEAK, {}, TUNE_FULL).every((g) => g.brandAfterDots === undefined)).toBe(true);
    const both = tuneGrid(late, { demonic_brand: 3 }, TUNE_FULL);
    expect(both).toHaveLength(480);
    expect(both.filter((g) => g.brandAfterDots === true)).toHaveLength(240);
    expect(both.filter((g) => g.brandAfterDots === undefined)).toHaveLength(240);
    expect(new Set(both.map(rotationId)).size).toBe(both.length);
  });
});

describe('tuneBase', () => {
  it('removes the rotation from the rules, keeping rules that set a demon', () => {
    const v = tuneBase({ build: { ...build, name: 'Tune rules', rules: [{ fromLevel: 40, genes: G1, pet: 'succubus' }, { fromLevel: 30, genes: G1 }] } });
    expect(v.rules).toEqual([{ fromLevel: 40, pet: 'succubus' }]);
    expect(tuneBase({ build: { ...build, name: 'Tune norules' } }).rules).toBeUndefined();
  });
});

describe('scanLevel', () => {
  const scan = scanLevel(ctx, 50);
  it('finds candidates that clearly beat a weak rotation, best first, never the base itself', () => {
    expect(scan.level).toBe(50);
    expect(scan.cands.length).toBeGreaterThan(0);
    expect(scan.cands.length).toBeLessThanOrEqual(2);
    expect(scan.cands.map((c) => c.kph)).toEqual([...scan.cands.map((c) => c.kph)].sort((a, b) => b - a));
    expect(scan.cands.every((c) => rotationId(c.genes) !== rotationId(WEAK))).toBe(true);
    expect((scan.cands[0] as { kph: number }).kph).toBeGreaterThan(scan.base.kph * 1.3);
  });
  it('is deterministic', () => {
    expect(scanLevel(ctx, 50)).toEqual(scan);
  });
});

describe('walkLevels', () => {
  const scans = [50, 51, 52].map((l) => scanLevel(ctx, l));
  it('changes to a clearly better rotation at the first level and keeps one at every level', () => {
    const walked = walkLevels(ctx, scans);
    expect(walked.map((w) => w.level)).toEqual([50, 51, 52]);
    expect(walked[0]?.changed).toBe(true);
    expect(walked.every((w) => w.genes !== null && w.kph > w.baseKph)).toBe(true);
  });
  it('changes nothing when the gain is under the threshold', () => {
    const walked = walkLevels({ ...ctx, minGainPct: 1000 }, scans);
    expect(walked.every((w) => w.genes === null && !w.changed && w.kph === w.baseKph)).toBe(true);
  });
  it('changes nothing when the candidate plays identically (difference not significant)', () => {
    const s0 = scans[0] as LevelScan;
    const same: LevelScan = { ...s0, cands: [{ genes: { ...WEAK, drainSoulFinisher: true }, raw: s0.base.raw, kph: s0.base.kph }] };
    expect(walkLevels(ctx, [same])[0]).toMatchObject({ genes: null, changed: false });
  });
  it('a candidate that is the base rotation itself leaves the level on the base', () => {
    const s0 = scans[0] as LevelScan;
    const best = s0.cands[0] as LevelScan['cands'][number];
    const asBase: LevelScan = { ...s0, cands: [{ ...best, genes: { ...WEAK } }] };
    const never = (): never => {
      throw new Error('no evaluation needed');
    };
    expect(walkLevels(ctx, [asBase], never)[0]).toMatchObject({ genes: null, changed: false, kph: s0.base.kph });
  });
  it('an empty list of scans gives no levels', () => {
    expect(walkLevels(ctx, [])).toEqual([]);
  });
});

describe('rulesFromLevels', () => {
  const lv = (level: number, genes: RotationGenes | null) => ({ level, genes, changed: false, kph: 1, baseKph: 1 });
  it('merges consecutive levels with the same rotation, splits at the base and keeps the pull size', () => {
    const levels = [lv(50, G1), lv(51, G1), lv(52, null), lv(53, G2), lv(54, G2)];
    const rules: LevelRule[] = [
      { fromLevel: 50, toLevel: 51, minMobs: 1, maxMobs: 1, genes: G1 },
      { fromLevel: 53, toLevel: 54, minMobs: 1, maxMobs: 1, genes: G2 },
    ];
    expect(rulesFromLevels(levels, { mobs: 1, toLevel: 54 })).toEqual(rules);
  });
  it('leaves the last range open only when it reaches level 59', () => {
    expect(rulesFromLevels([lv(58, G1), lv(59, G1)], { mobs: 2, toLevel: 59 })).toEqual([{ fromLevel: 58, minMobs: 2, maxMobs: 2, genes: G1 }]);
  });
  it('gives no rules when every level stays on the base', () => {
    expect(rulesFromLevels([lv(50, null), lv(51, null)], { mobs: 1, toLevel: 51 })).toEqual([]);
  });
});
