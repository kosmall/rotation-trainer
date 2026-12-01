import type { ReactNode } from 'react';
import { ranksAt, type BuildVariant } from '../../forever/builds';
import { sacrificeDemon, summonDemon } from '../../forever/effects';
import type { LevelRule } from '../../forever/level-rules';
import { FILLER_NAME, rotationLabel, WRACK_FLOOR, type FillerGene } from '../../forever/rotation-genes';
import { getSpell } from '../../forever/spells';
import { demonsAt } from '../../forever/stats';
import type { Params, Tree } from '../../forever/types';
import { IconTile } from './IconTile';
import type { TunePlan } from '../../forever/tune';
import type { Weighting } from '../../forever/xp';

export const TITLES: Record<BuildVariant['rotation'], string> = { affliction: 'Affliction (DoT-y + filler)', demonology: 'Demonology (Shadow Bolt + pet)', fire: 'Demonology/Fire (Immolate + Searing Pain)' };
/** How the levels of a path are weighted, as the views name it. */
export const WEIGHTING_NAMES: Record<Weighting, string> = { xp: 'XP do następnego levelu', equal: 'Równa' };
export const PET_NAMES: Record<string, string> = { imp: 'Imp', voidwalker: 'Voidwalker', succubus: 'Succubus', felhunter: 'Felhunter' };
const FILLER_SPELLS: Record<string, string[]> = { wrack: ['wrack'], drain_life: ['drain_life'], shadow_bolt: ['shadow_bolt'], searing_pain: ['searing_pain'] };
export const FILLER_NAMES: Record<string, string> = { wrack: 'Wrack', drain_life: 'Drain Life (tank)', shadow_bolt: 'Shadow Bolt', searing_pain: 'Searing Pain' };

type Icon = { kind: 'spell' | 'talent'; id: string };

/** The icon that stands for each talent tree. */
export const TREE_ICONS: Record<Tree, Icon> = { aff: { kind: 'spell', id: 'corruption' }, demo: { kind: 'talent', id: 'demonic_embrace' }, destro: { kind: 'spell', id: 'immolate' } };
export const ROTATION_ICONS: Record<BuildVariant['rotation'], Icon> = { affliction: TREE_ICONS.aff, demonology: TREE_ICONS.demo, fire: TREE_ICONS.destro };

export function spellName(id: string): string {
  if (id === 'eureka') return 'Eureka!';
  if (id === 'life_tap') return 'Life Tap';
  try {
    return getSpell(id).name;
  } catch {
    return id;
  }
}

/** One row of an icon fact list (`dl.fv-facts.fv-facts-icons`): the label, then the icons with their text. */
export function FactRow({ label, icons, children }: { label: string; icons?: ReactNode; children: ReactNode }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>
        {icons}
        <span>{children}</span>
      </dd>
    </>
  );
}

/** The rotation of a build in words: the template title, or the composed rotation. */
export function rotationTitle(v: BuildVariant): string {
  return v.genes ? `Własna rotacja: ${rotationLabel(v.genes)}` : TITLES[v.rotation];
}

/** The icon of a build's rotation: its tree, or the filler of a composed rotation. */
export function rotationIcon(v: BuildVariant): { kind: 'spell' | 'talent' | 'pet'; id: string } {
  return v.genes ? { kind: 'spell', id: GENE_FILLER_SPELL[v.genes.filler] } : ROTATION_ICONS[v.rotation];
}

/** The health floor (fraction) above which a Wrack-filler build channels Wrack (Drain Life below it); 0 = always Wrack. */
export function wrackFloor(v: BuildVariant, params?: Params): number {
  if (v.genes) return WRACK_FLOOR[v.genes.filler] ?? 0;
  return v.filler === 'wrack' ? (v.wrack_min_hp_pct ?? params?.wrack_min_hp_pct ?? 0) : 0;
}

/** The level and pull-size scope of a rule in words, each part with its leading space: " na levelach 20-29", " przy 1 mobie". */
function scopeParts(r: Pick<LevelRule, 'fromLevel' | 'toLevel' | 'minMobs' | 'maxMobs'>): { levels: string; mobs: string } {
  const levels = r.fromLevel !== undefined && r.toLevel !== undefined ? ` na levelach ${r.fromLevel}-${r.toLevel}` : r.toLevel !== undefined ? ` do levelu ${r.toLevel}` : r.fromLevel !== undefined ? ` od levelu ${r.fromLevel}` : '';
  const mobs =
    r.maxMobs === 1
      ? ' przy 1 mobie'
      : r.minMobs !== undefined && r.maxMobs === r.minMobs
        ? ` przy ${r.minMobs} mobach`
        : r.minMobs !== undefined
          ? ` przy ${r.minMobs}+ mobach`
          : r.maxMobs !== undefined
            ? ` przy najwyżej ${r.maxMobs} mobach`
            : '';
  return { levels, mobs };
}

/** The pet rules of a build in words: "Succubus na levelach 20-29 przy 1 mobie". */
export function petRulesText(v: BuildVariant): string {
  return (v.pet_rules ?? [])
    .map((r) => {
      const { levels, mobs } = scopeParts(r);
      return `${PET_NAMES[r.pet] ?? r.pet}${levels}${mobs}`;
    })
    .join(', ');
}

/** A level rule in words: "Od levelu 45: rotacja Agony → Drain Life; pet Imp". */
export function ruleText(r: LevelRule): string {
  const { levels, mobs } = scopeParts(r);
  const scope = `${levels}${mobs}`.trim() || 'zawsze';
  const what = [...(r.genes ? [`rotacja ${rotationLabel(r.genes)}`] : []), ...(r.pet ? [`pet ${PET_NAMES[r.pet] ?? r.pet}`] : [])];
  return `${scope.charAt(0).toUpperCase()}${scope.slice(1)}: ${what.join('; ')}`;
}

/** The level rules of a build in words, one line per rule. */
export const rulesText = (v: BuildVariant): string[] => (v.rules ?? []).map(ruleText);

const GENE_FILLER_SPELL: Record<FillerGene, string> = {
  sb_r1: 'shadow_bolt',
  sb_r2: 'shadow_bolt',
  sb_max: 'shadow_bolt',
  searing_pain: 'searing_pain',
  drain_life: 'drain_life',
  wrack: 'wrack',
  wrack_hp50: 'wrack',
  wrack_hp70: 'wrack',
  wrack_single_then_drain_life: 'wrack',
};

const pctText = (f: number): string => `${String(Math.round(f * 1000) / 10).replace('.', ',')}%`;

/**
 * Whether the Demonic Sacrifice effect lasts at a level and pull size, as in the fight: the talent is taken, the demon
 * to sacrifice is learned, and no demon is summoned after it (with Demonic Pact only the same demon ends it).
 */
function sacrificeLiveAt(v: BuildVariant, level: number, mobs: number): boolean {
  const demons = demonsAt(v, level, mobs);
  const ranks = ranksAt(v, level);
  if (!demons.sacrificed || !ranks.demonic_sacrifice) return false;
  const after = sacrificeDemon({ out: demons.sacrificed, sacrificed: null });
  return (demons.pet ? summonDemon(after, demons.pet, Boolean(ranks.demonic_pact)) : after).sacrificed !== null;
}

/** When the sacrifice of a build works, in words: at the chosen level, or from which level on. */
function sacrificeText(v: BuildVariant, level: number | undefined, mobs: number): string {
  const name = PET_NAMES[v.sacrificed as string] ?? (v.sacrificed as string);
  let first: number | undefined;
  let now = false;
  try {
    now = level !== undefined && sacrificeLiveAt(v, level, mobs);
    for (let l = 10; l <= 60 && first === undefined; l++) if (sacrificeLiveAt(v, l, mobs)) first = l;
  } catch {
    return name; // a build found by Discover has no talent order; it only names a sacrifice that works
  }
  if (now) return `${name}: działa`;
  if (first === undefined) return `${name}: nie działa w tym buildzie (potrzebne Demonic Sacrifice i Demonic Pact)`;
  if (level !== undefined && level >= first) return `${name}: na levelu ${level} nie działa`;
  const pact = v.pet ? ' (Demonic Pact)' : '';
  return `${name}: działa od levelu ${first}${pact}${level === undefined ? '' : `, na levelu ${level} jeszcze nie`}`;
}

/** What a build fights with: pet, the sacrificed demon (with when it works), Shadow Bolt rank, filler and talent order. */
export function LoadoutRows({ v, petNote = '', params, level, mobs = 1 }: { v: BuildVariant; petNote?: string; params?: Params; level?: number; mobs?: number }) {
  const floor = wrackFloor(v, params);
  const fillerSpells = floor > 0 ? ['wrack', 'drain_life'] : FILLER_SPELLS[v.filler];
  return (
    <>
      <FactRow label="Pet" icons={v.pet ? <IconTile kind="pet" id={v.pet} name={PET_NAMES[v.pet] ?? v.pet} size={28} /> : null}>
        {v.pet ? (PET_NAMES[v.pet] ?? v.pet) : 'brak'}
        {v.pet_rules ? `; zamiast niego: ${petRulesText(v)}` : ''}
        {petNote}
      </FactRow>
      {v.sacrificed && (
        <FactRow label="Poświęcony" icons={<IconTile kind="pet" id={v.sacrificed} name={PET_NAMES[v.sacrificed] ?? v.sacrificed} size={28} />}>
          {sacrificeText(v, level, mobs)}
        </FactRow>
      )}
      {v.genes ? (
        <FactRow label="Filler" icons={<IconTile kind="spell" id={GENE_FILLER_SPELL[v.genes.filler]} name={spellName(GENE_FILLER_SPELL[v.genes.filler])} size={28} />}>
          {FILLER_NAME[v.genes.filler]}
        </FactRow>
      ) : (
        <>
          <FactRow label="Shadow Bolt" icons={<IconTile kind="spell" id="shadow_bolt" name="Shadow Bolt" size={28} />}>
            {v.rotation === 'fire' ? 'ranga 1' : v.rank === 'max' ? 'najwyższa ranga' : `ranga ${v.rank}`}
          </FactRow>
          <FactRow label="Filler" icons={fillerSpells?.map((sp) => <IconTile key={sp} kind="spell" id={sp} name={spellName(sp)} size={28} />)}>
            {floor > 0 ? `Wrack, gdy HP powyżej ${pctText(floor)}; przy niższym HP Drain Life` : (FILLER_NAMES[v.filler] ?? v.filler)}
          </FactRow>
        </>
      )}
      <FactRow label="Talenty">
        {v.order.startsWith('custom:') ? 'własna kolejność' : v.order}
        {v.pre_respec_build ? ` (do respeca na levelu ${v.respec_level}: ${v.pre_respec_build})` : ''}
      </FactRow>
      {v.rules && v.rules.length > 0 && (
        <FactRow label="Zmiany po levelach">
          <ul className="fv-rule-list">
            {rulesText(v).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </FactRow>
      )}
    </>
  );
}

/**
 * The sentence about the rotation per level the tuner found. The tuner averages the levels without weights, so when the path
 * is weighted by XP the sentence says so: its number is not comparable with the weighted average next to it.
 */
export function tunedRotationText(tune: Pick<TunePlan, 'planAvgKph' | 'gainPct'>, weighting: Weighting | undefined, versus: string): string {
  const note = weighting === 'xp' ? ', średnia bez wagi levelów' : '';
  return `Z rotacją po levelach: ${tune.planAvgKph.toFixed(1)} kills/h${note} (${tune.gainPct >= 0 ? '+' : ''}${tune.gainPct.toFixed(1)}% względem ${versus}, nowe ziarna).`;
}
