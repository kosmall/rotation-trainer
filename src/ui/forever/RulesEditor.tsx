import { MAX_RULES, overlappingRules, sortRules, type LevelRule } from '../../forever/level-rules';
import { DEFAULT_GENES, PETS } from '../../forever/web/custom';
import type { PetKind } from '../../forever/types';
import { PET_NAMES } from './buildFacts';
import { GeneControls } from './GeneControls';

type Pulls = '' | '1' | '2' | '2+' | 'other';

/** The pull-size choice a rule's bounds stand for. */
function pullsOf(r: LevelRule): Pulls {
  if (r.minMobs === undefined && r.maxMobs === undefined) return '';
  if (r.maxMobs === 1 && (r.minMobs === undefined || r.minMobs === 1)) return '1';
  if (r.minMobs === 2 && r.maxMobs === 2) return '2';
  if (r.minMobs === 2 && r.maxMobs === undefined) return '2+';
  return 'other';
}

const PULL_BOUNDS: Record<Exclude<Pulls, 'other'>, Pick<LevelRule, 'minMobs' | 'maxMobs'>> = { '': {}, '1': { maxMobs: 1 }, '2': { minMobs: 2, maxMobs: 2 }, '2+': { minMobs: 2 } };

const clean = (r: LevelRule): LevelRule => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== undefined)) as LevelRule;
const level = (text: string): number | undefined => (text.trim() === '' || !Number.isFinite(Number(text)) ? undefined : Math.round(Number(text)));

/** Rules of a build: from a level (and for some pull sizes) another rotation and/or demon; the first rule that sets a field wins. */
export function RulesEditor({ rules, onChange }: { rules: LevelRule[]; onChange(rules: LevelRule[]): void }) {
  const replace = (i: number, next: LevelRule): void => onChange(rules.flatMap((r, k) => (k !== i ? [r] : next.genes || next.pet ? [clean(next)] : [])));
  const set = (i: number, patch: Partial<LevelRule>): void => replace(i, { ...(rules[i] as LevelRule), ...patch });
  const overlaps = overlappingRules(rules);
  return (
    <section className="fv-panel" aria-label="Rotacja i pet po levelach">
      <h3>Rotacja i pet po levelach</h3>
      <p className="fv-note">Reguła zmienia rotację i/lub peta od wybranego levelu, opcjonalnie tylko dla niektórych pulli. Przy nakładaniu wygrywa reguła wyżej na liście.</p>
      <ol className="fv-rules">
        {rules.map((r, i) => {
          const n = i + 1;
          return (
            <li key={i} className="fv-rule" aria-label={`Reguła ${n}`}>
              <label>
                Od levelu
                <input type="number" min={1} max={60} aria-label={`Od levelu (reguła ${n})`} value={r.fromLevel ?? ''} onChange={(e) => set(i, { fromLevel: level(e.target.value) })} onBlur={() => onChange(sortRules(rules))} />
              </label>
              <label>
                Do levelu
                <input type="number" min={1} max={60} aria-label={`Do levelu (reguła ${n})`} value={r.toLevel ?? ''} onChange={(e) => set(i, { toLevel: level(e.target.value) })} />
              </label>
              <label>
                Pulle
                <select aria-label={`Pulle (reguła ${n})`} value={pullsOf(r)} onChange={(e) => e.target.value !== 'other' && replace(i, clean({ ...r, minMobs: undefined, maxMobs: undefined, ...PULL_BOUNDS[e.target.value as Exclude<Pulls, 'other'>] }))}>
                  <option value="">Każde</option>
                  <option value="1">1 mob</option>
                  <option value="2">2 moby</option>
                  <option value="2+">2+ moby</option>
                  {pullsOf(r) === 'other' && <option value="other">Inne</option>}
                </select>
              </label>
              <label>
                Rotacja
                <select aria-label={`Rotacja (reguła ${n})`} value={r.genes ? 'genes' : 'none'} onChange={(e) => set(i, { genes: e.target.value === 'genes' ? { ...DEFAULT_GENES } : undefined })}>
                  <option value="none">Bez zmiany</option>
                  <option value="genes">Z klocków</option>
                </select>
              </label>
              <label>
                Pet
                <select aria-label={`Pet (reguła ${n})`} value={r.pet ?? ''} onChange={(e) => set(i, { pet: e.target.value === '' ? undefined : (e.target.value as PetKind) })}>
                  <option value="">Bez zmiany</option>
                  {PETS.map((p) => (
                    <option key={p} value={p}>
                      {PET_NAMES[p]}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" className="btn" onClick={() => onChange(rules.filter((_, k) => k !== i))}>
                Usuń regułę {n}
              </button>
              {r.genes && (
                <fieldset className="fv-rule-genes" aria-label={`Rotacja reguły ${n}`}>
                  <GeneControls genes={r.genes} onChange={(genes) => set(i, { genes })} />
                </fieldset>
              )}
            </li>
          );
        })}
      </ol>
      {overlaps.length > 0 && (
        <p role="status" aria-label="Nakładanie reguł" className="fv-warn">
          {overlaps.map(([a, b]) => `Reguły ${a + 1} i ${b + 1} nakładają się: wygrywa ${a + 1}.`).join(' ')}
        </p>
      )}
      <button type="button" className="btn" disabled={rules.length >= MAX_RULES} onClick={() => onChange([...rules, { fromLevel: 40, genes: { ...DEFAULT_GENES } }])}>
        Dodaj regułę
      </button>
    </section>
  );
}
