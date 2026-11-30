import { useEffect, useRef, useState } from 'react';
import type { CustomBuildData } from '../../forever/builds';
import { TALENT_BY_ID } from '../../forever/talents';
import type { Settings } from '../../forever/web/api';
import { FILL_TO_LEVEL, canFill, fillLevel, filledPicks } from '../../forever/web/fill';
import type { GearTotals } from '../../forever/web/gear';
import { WEIGHTINGS, type Weighting } from '../../forever/xp';
import { WEIGHTING_NAMES } from './buildFacts';
import { CHARACTER_STAGES, characterKey, type CharacterRequest, type CharacterRun } from './useCharacter';

const f1 = (x: number): string => x.toFixed(1);
const talentName = (id: string): string => TALENT_BY_ID.get(id)?.name ?? id;
const pointsText = (n: number): string => (n === 1 ? '1 punkt' : n >= 2 && n <= 4 ? `${n} punkty` : `${n} punktów`);

/**
 * "Uzupełnij talenty symulacjami": the points the build has stay, the simulations find the points for the levels after them up to level 59
 * (the engine of "Moja postać", rotation, pet and level rules played as the build has them). The result is a preview; the build changes at "Dodaj do buildu".
 */
export function FillPanel({ build, settings, gear, fill, onApply }: { build: CustomBuildData; settings: Settings; gear?: GearTotals; fill: CharacterRun; onApply(picks: string[]): void }) {
  const [quick, setQuick] = useState(false);
  const [weighting, setWeighting] = useState<Weighting>('xp');
  // the picks the last "Dodaj do buildu" produced: the note is shown while the build still has exactly them
  const [applied, setApplied] = useState<{ picks: string[]; count: number; from: number; to: number } | null>(null);
  // the hook belongs to the app, not to a build: a status or an error is shown only for a run this panel (this build) started
  const [started, setStarted] = useState(false);
  const running = started && fill.status === 'running';
  // leaving the tab (or switching or renaming the build) stops a running computation
  const cancel = fill.cancel;
  useEffect(() => () => cancel(), [cancel]);

  const level = fillLevel(build.picks);
  const open = canFill(build.picks);
  // the build is played from the level its points belong to: the settings level is only the level the other tabs simulate at
  const request: CharacterRequest = { build, settings: { ...settings, level }, quick, weighting, talentsOnly: true, ...(gear ? { gear } : {}) };
  const key = characterKey(request);
  const plan = fill.plan && fill.planFor === key ? fill.plan : null;
  const picks = plan ? filledPicks(build, plan) : null;
  const next = Math.max(10, level + 1);
  // a run is for the build and the settings it started with: when they change under it, it is stopped (its result would be hidden anyway)
  const runKey = useRef<string | null>(null);
  useEffect(() => {
    if (running && runKey.current !== key) cancel();
  }, [running, key, cancel]);

  return (
    <section className="fv-panel" aria-label="Uzupełnij talenty symulacjami">
      <h3>Uzupełnij talenty symulacjami</h3>
      <p className="fv-note">
        {`Twoje punkty zostają (${build.picks.length}${build.picks.length > 0 ? `, level ${level}` : ''}); symulacje dobierają punkty na levelach ${next}–${FILL_TO_LEVEL}. Rotacja, pet i reguły buildu grają tak, jak je ustawiłeś; profil, pulle i sprzęt biorą się z ustawień u góry. Nic nie zmienia się w buildzie, dopóki nie klikniesz „Dodaj do buildu”.`}
      </p>
      {!open && <p className="fv-note">{`Build ma już punkty do levelu ${FILL_TO_LEVEL}: nie ma czego uzupełniać.`}</p>}
      <div className="fv-row">
        <label>
          Waga levelów
          <select aria-label="Uzupełnij: waga levelów" value={weighting} disabled={running} onChange={(e) => setWeighting(e.target.value as Weighting)}>
            {WEIGHTINGS.map((w) => (
              <option key={w} value={w}>
                {WEIGHTING_NAMES[w]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Zakres
          <select aria-label="Uzupełnij: zakres" value={quick ? 'quick' : 'full'} disabled={running} onChange={(e) => setQuick(e.target.value === 'quick')}>
            <option value="full">Pełne</option>
            <option value="quick">Szybkie</option>
          </select>
        </label>
        {running ? (
          <button type="button" className="btn" onClick={fill.cancel}>
            Przerwij
          </button>
        ) : (
          <button
            type="button"
            className="btn primary"
            disabled={!open}
            onClick={() => {
              setApplied(null);
              setStarted(true);
              runKey.current = key;
              fill.run(request);
            }}
          >
            Uzupełnij talenty symulacjami
          </button>
        )}
      </div>
      {running && (
        <p role="status" aria-live="polite" className="fv-progress">
          <progress value={fill.done} max={Math.max(1, fill.total)} /> Etap: {CHARACTER_STAGES[fill.stage] ?? 'przygotowanie'}, {fill.done}/{fill.total}
          {fill.etaSec !== null ? `, ~${Math.max(1, Math.round(fill.etaSec))} s` : ''}
        </p>
      )}
      {started && fill.status === 'aborted' && <p className="fv-note">Przerwano. Build bez zmian.</p>}
      {started && fill.status === 'error' && (
        <p role="alert" className="fv-error">
          Błąd: {fill.error}
        </p>
      )}
      {applied && applied.picks === build.picks && (
        <p role="status" className="fv-note">
          {`Dodano ${pointsText(applied.count)} (levele ${applied.from}–${applied.to}). Punkty możesz dalej zmieniać jak zwykle.`}
        </p>
      )}
      {plan && (
        <>
          {picks === null ? (
            <p role="alert" className="fv-error">
              Znaleziony układ nie jest poprawnym układem talentów dla tego buildu, więc go nie dodaję. Policz jeszcze raz.
            </p>
          ) : (
            <>
              <p>{`Średnio ${f1(plan.avgKph)} kills/h na levelach ${plan.fromLevel + 1}–${plan.toLevel}${plan.weighting === 'xp' ? ' (ważone XP)' : ''} (droga zachłanna: ${f1(plan.greedyAvgKph)} kills/h).`}</p>
              {plan.spentUnmodelled.length > 0 && <p className="fv-warn">{`Wydane punkty bez efektu w modelu: ${plan.spentUnmodelled.map(talentName).join(', ')}.`}</p>}
              <div className="fv-scroll">
                <table className="fv-table" aria-label="Uzupełnione punkty">
                  <thead>
                    <tr>
                      <th>Level</th>
                      <th className="fv-text">Talent</th>
                      <th>Kills/h</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.path.map((r) => (
                      <tr key={r.level}>
                        <td>{r.level}</td>
                        <td className="fv-text">
                          {talentName(r.pick)}
                          {r.unmodelled ? ' (bez efektu w modelu)' : ''}
                        </td>
                        <td>{f1(r.kph)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <div className="fv-row">
            {picks !== null && (
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  setApplied({ picks, count: plan.path.length, from: plan.fromLevel + 1, to: plan.toLevel });
                  onApply(picks);
                  fill.clear();
                }}
              >
                Dodaj do buildu
              </button>
            )}
            <button type="button" className="btn" onClick={fill.clear}>
              Odrzuć
            </button>
          </div>
        </>
      )}
    </section>
  );
}
