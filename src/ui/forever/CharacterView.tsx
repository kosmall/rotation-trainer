import { useEffect, useMemo, useRef, useState } from 'react';
import { customVariant, type CustomBuildData } from '../../forever/builds';
import { prefixOf, respecLevels, respecVerdict, type RespecRow } from '../../forever/character';
import { atLevel } from '../../forever/level-rules';
import { rotationLabel } from '../../forever/rotation-genes';
import { pointsAtLevel, TALENT_BY_ID, validatePicks } from '../../forever/talents';
import { importAddonState } from '../../forever/web/addon-import';
import { MAX_LEVEL, MIN_LEVEL, MY_GEAR, type Settings } from '../../forever/web/api';
import { uniqueName, type CustomState } from '../../forever/web/custom';
import { fetchGear, type GearTotals, type MyGear } from '../../forever/web/gear';
import { WEIGHTINGS, type Weighting } from '../../forever/xp';
import { routeHref } from '../shell/router';
import { PET_NAMES, rotationTitle, tunedRotationText } from './buildFacts';
import { planOfCharacter } from '../../forever/plan-export';
import { PlanText } from './PlanText';
import { TalentTrees } from './TalentTrees';
import { characterKey, type CharacterRun } from './useCharacter';

const STAGES: Record<string, string> = {
  greedy: 'droga zachłanna',
  improve: 'poprawianie drogi',
  final: 'przeliczenie drogi',
  plan: 'Twój plan',
  'tune-scan': 'rotacja po levelach (przegląd)',
  'tune-walk': 'rotacja po levelach (decyzje)',
  'tune-verify': 'rotacja po levelach (sprawdzenie)',
  respec: 'doradca respecu',
};
const f1 = (x: number): string => x.toFixed(1);
const signed = (x: number): string => `${x >= 0 ? '+' : ''}${f1(x)}%`;
const DEFAULT_THRESHOLD = 5;
const WEIGHTING_NAMES: Record<Weighting, string> = { xp: 'XP do następnego levelu', equal: 'Równa' };
const talentName = (id: string): string => TALENT_BY_ID.get(id)?.name ?? id;
const customLink = routeHref({ mode: 'forever', view: 'custom' });

/** "Moja postać": the points the character has stay, the best way on to level 59 for the build as it is played. */
export function CharacterView({ settings, onSettings, builds, custom, onCustom, gearTotals, onGear, itemFetcher, character }: { settings: Settings; onSettings(patch: Partial<Settings>): void; builds: readonly CustomBuildData[]; custom: CustomState; onCustom(s: CustomState): void; gearTotals?: GearTotals; onGear(g: MyGear): void; itemFetcher: (id: number) => Promise<unknown>; character: CharacterRun }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [exportText, setExportText] = useState('');
  const [imported, setImported] = useState<{ ok: boolean; text: string } | null>(null);
  const [fetching, setFetching] = useState(false);
  const [threshold, setThreshold] = useState(String(DEFAULT_THRESHOLD));
  const fetchSeq = useRef(0);
  const [quick, setQuick] = useState(false);
  const [weighting, setWeighting] = useState<Weighting>('xp');
  const [saved, setSaved] = useState<{ name: string; from: unknown } | null>(null);
  // leaving the tab stops a running computation
  const cancel = character.cancel;
  useEffect(() => () => cancel(), [cancel]);
  // leaving the tab drops the answer of an item fetch that is still running
  useEffect(() => () => void fetchSeq.current++, []);
  const build = builds.find((b) => b.name === (picked ?? custom.active)) ?? builds[builds.length - 1];
  const variant = useMemo(() => {
    if (!build) return null;
    try {
      return customVariant(build);
    } catch {
      return null;
    }
  }, [build]);

  const importExport = () => {
    try {
      const raw: unknown = JSON.parse(exportText);
      const got = importAddonState(custom.builds, raw);
      onCustom({ ...custom, builds: got.builds, active: got.name });
      setPicked(got.name);
      if (got.gameLevel !== null) onSettings({ level: Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, Math.round(got.gameLevel))) });
      setImported({ ok: true, text: `${got.updated ? 'Zaktualizowano punkty' : 'Zaimportowano'} ${got.points} punktów${got.gameLevel === null ? '' : ` (level w grze ${got.gameLevel})`}.` });
      const mine = ++fetchSeq.current;
      if (!got.gearIds) {
        setFetching(false);
        return;
      }
      setFetching(true);
      fetchGear(got.gearIds, itemFetcher)
        .then((g) => {
          if (fetchSeq.current !== mine) return;
          if (g.items.every((i) => i.error)) {
            setImported({ ok: false, text: `Nie udało się pobrać żadnego itemu z Wowhead (${g.items[0]?.error ?? 'brak odpowiedzi'}). Poprzedni sprzęt i profil zostały bez zmian.` });
            return;
          }
          onGear(g);
          onSettings({ profile: MY_GEAR });
          const failed = g.items.filter((i) => i.error).length;
          setImported({ ok: true, text: `Sprzęt zaimportowany: ${g.items.length - failed} z ${g.items.length} itemów, profil „Mój sprzęt” ustawiony.` });
        })
        .finally(() => fetchSeq.current === mine && setFetching(false));
    } catch (e) {
      setImported({ ok: false, text: `Import nie powiódł się: ${e instanceof Error ? e.message : String(e)}` });
    }
  };
  const importBox = (
    <section className="fv-panel" aria-label="Import z addonu">
      <h2>Import z addonu</h2>
      <textarea className="fv-io" aria-label="Eksport z addonu" value={exportText} onChange={(e) => setExportText(e.target.value)} placeholder="Wklej eksport z addonu wowsims: talenty, level i sprzęt postaci" />
      <div className="fv-row">
        <button type="button" className="btn" onClick={importExport}>
          Importuj z addonu
        </button>
      </div>
      {fetching && (
        <p role="status" className="fv-note">
          Pobieram staty itemów z Wowhead…{' '}
          <button
            type="button"
            className="btn"
            onClick={() => {
              fetchSeq.current++;
              setFetching(false);
            }}
          >
            Zrezygnuj z pobierania
          </button>
        </p>
      )}
      {imported &&
        (imported.ok ? (
          <p className="fv-note" role="status">
            {imported.text}
          </p>
        ) : (
          <p role="alert" className="fv-error">
            {imported.text}
          </p>
        ))}
    </section>
  );

  if (!build) {
    return (
      <>
        <section className="fv-panel" aria-label="Moja postać">
          <p className="fv-note">
            Nie masz jeszcze własnego buildu. Zrób go w zakładce <a href={customLink}>Własny build</a> (talenty, rotacja i pet), potem wróć tutaj, albo zaimportuj postać z addonu poniżej.
          </p>
        </section>
        {importBox}
      </>
    );
  }

  const running = character.status === 'running';
  const request = { build, settings, quick, weighting, ...(gearTotals ? { gear: gearTotals } : {}) };
  const plan = character.plan && character.planFor === characterKey(request) ? character.plan : null;
  const spent = prefixOf(build, settings.level).length;
  const at = variant ? atLevel(variant, settings.level, settings.mobs) : null;
  const tuned = plan?.tune && plan.tune.rules.length > 0 ? new Map(plan.tune.levels.map((l) => [l.level, l])) : null;
  const rotationAt = (level: number): string => {
    const l = tuned?.get(level);
    return l?.changed ? (l.genes ? rotationLabel(l.genes) : 'rotacja buildu') : '';
  };
  const final = plan ? validatePicks(plan.result.picks) : null;
  const advice = plan && character.advice && character.adviceFor === characterKey(request) ? character.advice : null;
  const nothingToRespec = plan !== null && respecLevels(plan.level, plan.toLevel).length === 0;
  const minGain = threshold.trim() !== '' && Number.isFinite(Number(threshold)) ? Number(threshold) : DEFAULT_THRESHOLD;
  const verdict = (r: RespecRow): string => (respecVerdict(r, minGain) ? 'Opłaca się' : r.significant ? 'Nie opłaca się' : 'W granicach szumu');

  return (
    <>
      <section className="fv-panel" aria-label="Moja postać">
        <div className="fv-row">
          <label>
            Build
            <select aria-label="Build postaci" value={build.name} disabled={running} onChange={(e) => setPicked(e.target.value)}>
              {builds.map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Waga levelów
            <select aria-label="Waga levelów" value={weighting} disabled={running} onChange={(e) => setWeighting(e.target.value as Weighting)}>
              {WEIGHTINGS.map((w) => (
                <option key={w} value={w}>
                  {WEIGHTING_NAMES[w]}
                </option>
              ))}
            </select>
          </label>
          <label>
            Zakres
            <select aria-label="Zakres" value={quick ? 'quick' : 'full'} disabled={running} onChange={(e) => setQuick(e.target.value === 'quick')}>
              <option value="full">Pełne</option>
              <option value="quick">Szybkie</option>
            </select>
          </label>
          {running ? (
            <button type="button" className="btn" onClick={character.cancel}>
              Przerwij
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => character.run(request)}>
              Policz
            </button>
          )}
        </div>
        <p>{`Wydane punkty: ${spent}/${pointsAtLevel(settings.level)} (level ${settings.level}, ${settings.mobs === 1 ? '1 mob' : `${settings.mobs} moby`} na pull, profil ${settings.profile}).`}</p>
        {at && (
          <p className="fv-note">
            {rotationTitle(at)}; pet: {at.pet ? (PET_NAMES[at.pet] ?? at.pet) : 'brak'}. Rotację i peta zmieniasz w zakładce <a href={customLink}>Własny build</a>; tu grają tak, jak je ustawiłeś.
          </p>
        )}
        {running && (
          <p role="status" aria-live="polite" className="fv-progress">
            <progress value={character.done} max={Math.max(1, character.total)} /> Etap: {STAGES[character.stage] ?? 'przygotowanie'}, {character.done}/{character.total}
            {character.etaSec !== null ? `, ~${Math.max(1, Math.round(character.etaSec))} s` : ''}
          </p>
        )}
        {character.status === 'aborted' && <p className="fv-note">Przerwano. Nic się nie zmieniło.</p>}
        {character.status === 'error' && (
          <p role="alert" className="fv-error">
            Błąd: {character.error}
          </p>
        )}
      </section>
      {importBox}

      {plan && final && (
        <section className="fv-panel" aria-label="Wynik: co dalej">
          <h2>Co dalej</h2>
          {plan.path.length === 0 ? (
            <p className="fv-note">Wszystkie punkty do levelu {plan.toLevel} są już wydane.</p>
          ) : (
            <p>{`Średnio ${f1(plan.avgKph)} kills/h na levelach ${plan.fromLevel + 1}–${plan.toLevel}${plan.weighting === 'xp' ? ' (ważone XP)' : ''} (droga zachłanna: ${f1(plan.greedyAvgKph)} kills/h).`}</p>
          )}
          {plan.plan && (
            <p className="fv-note">{`Twój plan na ${plan.plan.levels} kolejnych levelach: ${f1(plan.plan.avgKph)} kills/h; znaleziona droga na tych levelach: ${f1(plan.plan.bestAvgKph)} kills/h.`}</p>
          )}
          {plan.spentUnmodelled.length > 0 && <p className="fv-warn">{`Wydane punkty bez efektu w modelu: ${plan.spentUnmodelled.map(talentName).join(', ')}.`}</p>}
          {plan.tune && (tuned ? <p className="fv-note">{tunedRotationText(plan.tune, plan.weighting, 'rotacji buildu')}</p> : <p className="fv-note">Rotacja po levelach: bez zmian.</p>)}
          {plan.rulesSkipped && <p className="fv-warn">Reguły rotacji po levelach nie zmieściły się obok reguł buildu (najwyżej 20), więc nie zostały dołączone do zapisu.</p>}
          {plan.path.length > 0 && (
            <div className="fv-scroll">
              <table className="fv-table" aria-label="Co dalej">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th className="fv-text">Talent</th>
                    <th>Kills/h</th>
                    {tuned && <th className="fv-text">Rotacja</th>}
                  </tr>
                </thead>
                <tbody>
                  {plan.path.map((r) => (
                    <tr key={r.level} className={r.spendNow ? 'fv-now' : undefined}>
                      <td>
                        {r.level}
                        {r.spendNow ? ' teraz' : ''}
                      </td>
                      <td className="fv-text">
                        {talentName(r.pick)}
                        {r.unmodelled ? ' (bez efektu w modelu)' : ''}
                      </td>
                      <td>{f1(r.kph)}</td>
                      {tuned && <td className="fv-text">{rotationAt(r.level)}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h3>Talenty na levelu {plan.toLevel}</h3>
          <TalentTrees ranks={final.ranks} perTree={final.pointsPerTree} />
          <PlanText plan={planOfCharacter(plan, build)} />
          <div className="fv-row">
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                const name = uniqueName(plan.result.name, custom.builds.map((b) => b.name));
                onCustom({ ...custom, builds: [...custom.builds, { ...plan.result, name }], active: name });
                // "active" makes the link below open the new build in "Własny build"; this tab stays on the build the plan is for
                setPicked(build.name);
                setSaved({ name, from: plan });
              }}
            >
              Zapisz jako build
            </button>
          </div>
          {saved && saved.from === plan && (
            <p className="fv-note" role="status">
              Zapisano: <b>{saved.name}</b>. <a href={customLink}>Otwórz w zakładce Własny build</a>
            </p>
          )}
        </section>
      )}
      <section className="fv-panel" aria-label="Doradca respecu">
        <h2>Doradca respecu</h2>
        <p className="fv-note">
          Czy opłaca się raz przestawić talenty? Dla wybranych leveli szukam lepszych talentów przy tej samej rotacji i tym samym petcie, a potem porównuję czas do końca zakresu z tym, co masz w planie. Werdykt „Opłaca się” tylko wtedy, gdy zysk jest istotny i nie mniejszy niż próg. Bez XP i bez kosztu respecu.
        </p>
        <div className="fv-row">
          <label>
            Próg opłacalności respecu (%)
            <input type="number" min={0} step={1} value={threshold} onChange={(e) => setThreshold(e.target.value)} aria-label="Próg opłacalności respecu (%)" />
          </label>
          <button type="button" className="btn" disabled={!plan || running || nothingToRespec} onClick={() => character.advise(request)}>
            Sprawdź respec
          </button>
        </div>
        {nothingToRespec && <p className="fv-note">Na tym levelu nie ma już czego zmieniać.</p>}
        {advice && (
          <div className="fv-scroll">
            <table className="fv-table" aria-label="Doradca respecu">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>{plan?.weighting === 'xp' ? 'Zostaję (kills/h, ważone XP)' : 'Zostaję (kills/h)'}</th>
                  <th>Po respecu</th>
                  <th>Zysk</th>
                  <th className="fv-text">Werdykt</th>
                  <th className="fv-text">Zmiany talentów</th>
                </tr>
              </thead>
              <tbody>
                {advice.map((r) => (
                  <tr key={r.level}>
                    <td>{r.level}</td>
                    <td>{f1(r.stayAvgKph)}</td>
                    <td>{f1(r.respecAvgKph)}</td>
                    <td>{signed(r.gainPct)}</td>
                    <td className="fv-text">{verdict(r)}</td>
                    <td className="fv-text">{r.changes.length > 0 ? r.changes.map((c) => `${c.talent} ${c.from}→${c.to}`).join(', ') : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
