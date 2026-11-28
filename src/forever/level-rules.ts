// Level rules of a build: from a level, for some pull sizes, the build plays another rotation (genes) and/or
// another demon. Per field the first matching rule that sets it wins; otherwise the build's own value. Framework-free.

import { parseGenes, type RotationGenes } from './rotation-genes';
import { PET_KINDS, type PetKind } from './types';

export interface LevelRule {
  fromLevel?: number;
  toLevel?: number;
  minMobs?: number;
  maxMobs?: number;
  pet?: PetKind;
  genes?: RotationGenes;
}

export const MAX_RULES = 20;

/** A level (and pull size) a build is looked at. */
export interface RuleAt {
  level: number;
  mobs?: number;
}

const bounds = (r: LevelRule): { levels: [number, number]; mobs: [number, number] } => ({ levels: [r.fromLevel ?? 1, r.toLevel ?? 60], mobs: [r.minMobs ?? 1, r.maxMobs ?? 99] });
const meet = (a: [number, number], b: [number, number]): boolean => a[0] <= b[1] && b[0] <= a[1];

export function ruleMatches(r: LevelRule, level: number, mobs: number): boolean {
  const b = bounds(r);
  return level >= b.levels[0] && level <= b.levels[1] && mobs >= b.mobs[0] && mobs <= b.mobs[1];
}

/** The rotation played at a level and pull size: the first matching rule that sets genes, else the build's genes. */
export function genesAt(v: { genes?: RotationGenes; rules?: readonly LevelRule[] }, level: number, mobs: number): RotationGenes | undefined {
  for (const r of v.rules ?? []) if (r.genes && ruleMatches(r, level, mobs)) return r.genes;
  return v.genes;
}

/** The demon a rule picks at a level and pull size (the first matching rule that sets one). */
export function petRuleAt(rules: readonly LevelRule[] | undefined, level: number, mobs: number): PetKind | undefined {
  for (const r of rules ?? []) if (r.pet && ruleMatches(r, level, mobs)) return r.pet;
  return undefined;
}

/** The variant as it plays at a level and pull size: `genes` and `pet` resolved through its rules. */
export function atLevel<T extends { genes?: RotationGenes; pet: PetKind | null; rules?: readonly LevelRule[] }>(v: T, level: number, mobs: number): T {
  const out = { ...v } as T & { genes?: RotationGenes };
  delete out.genes;
  const g = genesAt(v, level, mobs);
  if (g) out.genes = g;
  out.pet = petRuleAt(v.rules, level, mobs) ?? v.pet;
  return out;
}

const whole = (x: unknown, lo: number, hi: number): boolean => typeof x === 'number' && Number.isInteger(x) && x >= lo && x <= hi;

/** Why a rule is invalid, or null. */
export function ruleProblem(raw: unknown): string | null {
  if (raw === null || typeof raw !== 'object') return 'expected an object';
  const o = raw as Record<string, unknown>;
  if (o.fromLevel !== undefined && !whole(o.fromLevel, 1, 60)) return '"fromLevel" must be a whole level 1-60';
  if (o.toLevel !== undefined && !whole(o.toLevel, 1, 60)) return '"toLevel" must be a whole level 1-60';
  if (typeof o.fromLevel === 'number' && typeof o.toLevel === 'number' && o.toLevel < o.fromLevel) return '"toLevel" is before "fromLevel"';
  if (o.minMobs !== undefined && !whole(o.minMobs, 1, 3)) return '"minMobs" must be a whole number 1-3';
  if (o.maxMobs !== undefined && !whole(o.maxMobs, 1, 3)) return '"maxMobs" must be a whole number 1-3';
  if (typeof o.minMobs === 'number' && typeof o.maxMobs === 'number' && o.maxMobs < o.minMobs) return '"maxMobs" is below "minMobs"';
  if (o.pet !== undefined && !PET_KINDS.includes(o.pet as PetKind)) return `"pet" is not one of ${PET_KINDS.join(', ')}`;
  if (o.genes !== undefined && !parseGenes(o.genes)) return '"genes" are invalid';
  if (o.pet === undefined && o.genes === undefined) return 'a rule needs "pet" or "genes"';
  return null;
}

/** A valid rule reduced to its known fields (genes copied). */
function normalize(raw: unknown): LevelRule {
  const o = raw as Record<string, unknown>;
  const out: LevelRule = {};
  for (const k of ['fromLevel', 'toLevel', 'minMobs', 'maxMobs'] as const) if (o[k] !== undefined) out[k] = o[k] as number;
  if (o.pet !== undefined) out.pet = o.pet as PetKind;
  if (o.genes !== undefined) out.genes = parseGenes(o.genes) as RotationGenes;
  return out;
}

/** Rules from unknown data (storage): invalid rules are dropped, at most `MAX_RULES` kept. */
export function parseRules(raw: unknown): LevelRule[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((r) => ruleProblem(r) === null).map(normalize).slice(0, MAX_RULES);
}

/** Rules from unknown data (a file, an import): `undefined` is no rules, anything invalid throws a readable error. */
export function checkRules(raw: unknown): LevelRule[] {
  if (raw === undefined) return [];
  if (!Array.isArray(raw)) throw new Error('invalid "rules": expected a list of rules');
  if (raw.length > MAX_RULES) throw new Error(`invalid "rules": at most ${MAX_RULES} rules, got ${raw.length}`);
  return raw.map((r, i) => {
    const why = ruleProblem(r);
    if (why !== null) throw new Error(`invalid "rules"[${i}]: ${why}`);
    return normalize(r);
  });
}

/** Index pairs of rules that overlap in levels and pull sizes and both set the same field (the first one wins there). */
export function overlappingRules(rules: readonly LevelRule[]): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < rules.length; i++)
    for (let j = i + 1; j < rules.length; j++) {
      const a = rules[i] as LevelRule;
      const b = rules[j] as LevelRule;
      const same = (a.genes && b.genes) || (a.pet && b.pet);
      if (same && meet(bounds(a).levels, bounds(b).levels) && meet(bounds(a).mobs, bounds(b).mobs)) out.push([i, j]);
    }
  return out;
}

/** Rules by `fromLevel` (missing = 0); equal ones keep their order. */
export function sortRules(rules: readonly LevelRule[]): LevelRule[] {
  return rules
    .map((r, i) => ({ r, i }))
    .sort((a, b) => (a.r.fromLevel ?? 0) - (b.r.fromLevel ?? 0) || a.i - b.i)
    .map((x) => x.r);
}

/** What a tuning run covered: its levels and one pull size. */
export interface TuneScope {
  fromLevel: number;
  toLevel: number;
  mobs: number;
}

/** A rule's rotation without the part a scope covers: up to four rules (levels before, pull sizes below, pull sizes above, levels after). */
function clip(r: LevelRule, s: TuneScope): LevelRule[] {
  const [l0, l1] = bounds(r).levels;
  const [m0, m1] = bounds(r).mobs;
  if (!meet([l0, l1], [s.fromLevel, s.toLevel]) || !meet([m0, m1], [s.mobs, s.mobs])) return [r];
  // a bound that is the default and was not written in the rule stays unwritten
  const piece = (a: number, b: number, c: number, d: number): LevelRule => ({
    ...(a !== 1 || r.fromLevel !== undefined ? { fromLevel: a } : {}),
    ...(b !== 60 || r.toLevel !== undefined ? { toLevel: b } : {}),
    ...(c !== 1 || r.minMobs !== undefined ? { minMobs: c } : {}),
    ...(d !== 99 || r.maxMobs !== undefined ? { maxMobs: d } : {}),
    genes: r.genes as RotationGenes,
  });
  const out: LevelRule[] = [];
  const a = Math.max(l0, s.fromLevel);
  const b = Math.min(l1, s.toLevel);
  if (l0 < s.fromLevel) out.push(piece(l0, s.fromLevel - 1, m0, m1));
  if (m0 < s.mobs) out.push(piece(a, b, m0, s.mobs - 1));
  if (m1 > s.mobs) out.push(piece(a, b, s.mobs + 1, m1));
  if (l1 > s.toLevel) out.push(piece(s.toLevel + 1, l1, m0, m1));
  return out;
}

/**
 * Tuned rules join the existing ones. Where a tuning run covered levels and a pull size, an existing rotation rule gives
 * way there (the plan's rotation, or the build's own where the plan keeps it, plays); the rest of the rule stays, split
 * into the parts outside the scope. A demon of a rule stays on the rule's original bounds. The result is sorted.
 */
export function applyTunedRules(existing: readonly LevelRule[], tuned: readonly LevelRule[], scopes: readonly TuneScope[]): LevelRule[] {
  const kept: LevelRule[] = [];
  for (const r of existing) {
    if (!r.genes) {
      kept.push(r);
      continue;
    }
    let pieces: LevelRule[] = [r];
    for (const s of scopes) pieces = pieces.flatMap((p) => clip(p, s));
    if (pieces.length === 1 && pieces[0] === r) {
      kept.push(r);
      continue;
    }
    kept.push(...pieces);
    const { genes: _rotation, ...demon } = r;
    if (demon.pet !== undefined) kept.push(demon);
  }
  return sortRules([...kept, ...tuned]);
}
