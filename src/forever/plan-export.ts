// A leveling plan as plain text: the talent points of a completed build or of "Moja postać" level by level (with the rank the
// talent has after the point), the pet, the rotation and where it changes. Pure; the same data always gives the same text.

import { customVariant, type CustomBuildData } from './builds';
import type { CharacterPlan } from './character';
import type { CompletedBuild } from './discover/complete';
import type { Combo } from './discover/space';
import { sacrificeLive } from './discover/space';
import { FILLER_NAME, rotationLabel } from './rotation-genes';
import { TALENT_BY_ID, TALENTS, validatePicks, type Ranks } from './talents';
import type { TunePlan } from './tune';
import type { PetKind } from './types';
import type { Weighting } from './xp';

export interface PlanStep {
  level: number;
  talent: string;
  /** The rank the talent has after this point. */
  rank: number;
  maxRank: number;
  kph: number;
  /** The rotation from this level on, only on a level where it changes; empty otherwise. */
  rotation: string;
  /** False: the model has no effect for this talent (its point is not valued by any result). */
  modelled: boolean;
}

export interface PlanExport {
  title: string;
  fromLevel: number;
  toLevel: number;
  weighting?: Weighting;
  avgKph: number;
  pet: string;
  rotation: string;
  notes: string[];
  /** The talents at `fromLevel`. */
  start: { talent: string; rank: number; maxRank: number; modelled: boolean }[];
  steps: PlanStep[];
}

const PET_NAME: Record<PetKind, string> = { imp: 'Imp', voidwalker: 'Voidwalker', succubus: 'Succubus', felhunter: 'Felhunter' };
/** The rotation templates of the built-in builds (as `rotationTitle` of the views names them). */
const TEMPLATE_NAME = { affliction: 'Affliction (DoT-y + filler)', demonology: 'Demonology (Shadow Bolt + pet)', fire: 'Demonology/Fire (Immolate + Searing Pain)' } as const;

const nameOf = (id: string): string => TALENT_BY_ID.get(id)?.name ?? id;
const modelledOf = (id: string): boolean => TALENT_BY_ID.get(id)?.status === 'modelled';
const maxOf = (id: string): number => TALENT_BY_ID.get(id)?.maxRank ?? 0;

function petText(pets: { pet: PetKind | null; sacrificed: PetKind | null }, ranks: Ranks): string {
  const pet = pets.pet ? PET_NAME[pets.pet] : 'bez peta';
  return pets.sacrificed && sacrificeLive({ pets } as Combo, ranks) ? `${pet} (pośw. ${PET_NAME[pets.sacrificed]})` : pet;
}

const startOf = (ranks: Ranks): PlanExport['start'] => TALENTS.filter((t) => (ranks[t.id] ?? 0) > 0).map((t) => ({ talent: t.name, rank: ranks[t.id] as number, maxRank: t.maxRank, modelled: t.status === 'modelled' }));

/** The path's points with the rank after each, from the ranks at the start. */
function stepsOf(start: Ranks, rows: readonly { level: number; pick: string; kph: number }[], tune: TunePlan | undefined): PlanStep[] {
  const ranks: Ranks = { ...start };
  const tuned = tune && tune.rules.length > 0 ? new Map(tune.levels.map((l) => [l.level, l])) : null;
  return rows.map((r) => {
    ranks[r.pick] = (ranks[r.pick] ?? 0) + 1;
    const l = tuned?.get(r.level);
    return { level: r.level, talent: nameOf(r.pick), rank: ranks[r.pick] as number, maxRank: maxOf(r.pick), kph: r.kph, rotation: l?.changed ? (l.genes ? rotationLabel(l.genes) : 'rotacja buildu') : '', modelled: modelledOf(r.pick) };
  });
}

const finalRanks = (start: Ranks, picks: readonly string[]): Ranks => {
  const r: Ranks = { ...start };
  for (const id of picks) r[id] = (r[id] ?? 0) + 1;
  return r;
};

/** The plan of a completed build: its found talents, then the path point by point. */
export function planOfCompleted(c: CompletedBuild, title: string = c.label): PlanExport {
  const notes: string[] = [];
  if (c.switched) notes.push(`Od levelu ${c.switched.level} filler: ${FILLER_NAME[c.switched.filler]}`);
  if (c.noCurse) notes.push('Bez Curse of the Elements');
  return {
    title,
    fromLevel: c.fromLevel,
    toLevel: c.toLevel,
    ...(c.weighting ? { weighting: c.weighting } : {}),
    avgKph: c.avgKph,
    pet: petText(c.combo.pets, finalRanks(c.baseRanks, c.path)),
    rotation: rotationLabel(c.combo.genes),
    notes,
    start: startOf(c.baseRanks),
    steps: stepsOf(c.baseRanks, c.perLevel, c.tune),
  };
}

/** The plan of "Moja postać": the points already spent, then the found path, with the player's own rotation and demon. */
export function planOfCharacter(plan: CharacterPlan, build: CustomBuildData): PlanExport {
  const v = customVariant(build);
  const start = validatePicks(plan.spent).ranks;
  return {
    title: plan.result.name,
    fromLevel: plan.fromLevel,
    toLevel: plan.toLevel,
    ...(plan.weighting ? { weighting: plan.weighting } : {}),
    avgKph: plan.avgKph,
    pet: petText({ pet: v.pet, sacrificed: v.sacrificed }, finalRanks(start, plan.path.map((r) => r.pick))),
    rotation: v.genes ? rotationLabel(v.genes) : TEMPLATE_NAME[v.rotation],
    notes: [],
    start: startOf(start),
    steps: stepsOf(start, plan.path, plan.tune),
  };
}

const f1 = (x: number): string => x.toFixed(1);
const NOT_MODELLED = ' (bez efektu w modelu)';

/** The points the model does not value, by talent: the start build's ranks and the points taken on the path. */
function unmodelledPoints(p: PlanExport): [string, number][] {
  const by = new Map<string, number>();
  for (const s of p.start) if (!s.modelled) by.set(s.talent, (by.get(s.talent) ?? 0) + s.rank);
  for (const s of p.steps) if (!s.modelled) by.set(s.talent, (by.get(s.talent) ?? 0) + 1);
  return [...by];
}

export function planToMarkdown(p: PlanExport): string {
  const out: string[] = [`# ${p.title}`, ''];
  out.push(p.steps.length > 0 ? `Levele ${p.fromLevel + 1}-${p.toLevel}: ${f1(p.avgKph)} kills/h${p.weighting === 'xp' ? ', ważone XP' : ''}` : `Wszystkie punkty do levelu ${p.toLevel} są już wydane.`);
  out.push('', `**Pet:** ${p.pet}. **Rotacja:** ${p.rotation}.${p.notes.map((n) => ` ${n}.`).join('')}`, '');
  const dead = unmodelledPoints(p);
  if (dead.length > 0) out.push(`Punkty, których model nie ocenia: ${dead.reduce((a, [, n]) => a + n, 0)} (${dead.map(([t, n]) => `${t} ${n}`).join(', ')}). Ich rozdanie wybierz sam.`, '');
  out.push(`## Talenty na levelu ${p.fromLevel}`, '', ...p.start.map((s) => `- ${s.talent} ${s.rank}/${s.maxRank}${s.modelled ? '' : NOT_MODELLED}`), '');
  out.push('## Kolejne punkty', '');
  if (p.steps.length === 0) out.push('Brak kolejnych punktów.');
  else {
    out.push('| Level | Talent | Kills/h | Rotacja od tego levelu |', '|---|---|---|---|');
    for (const s of p.steps) out.push(`| ${s.level} | ${s.talent} (${s.rank}/${s.maxRank})${s.modelled ? '' : NOT_MODELLED} | ${f1(s.kph)} | ${s.rotation} |`);
  }
  return out.join('\n') + '\n';
}

export const planToJson = (p: PlanExport): string => JSON.stringify(p, null, 2);
