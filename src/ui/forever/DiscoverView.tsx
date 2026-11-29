import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import type { CustomBuildData } from '../../forever/builds';
import { archetypeLabel, archetypeOfRow } from '../../forever/discover/archetype';
import type { TopRow } from '../../forever/discover/engine';
import { sacrificeLive } from '../../forever/discover/space';
import { paramsOf, type Settings } from '../../forever/web/api';
import type { CompletedBuild } from '../../forever/discover/complete';
import { canonicalPicks } from '../../forever/discover/talent-search';
import { FILLER_NAME, rotationLabel } from '../../forever/rotation-genes';
import { TALENT_BY_ID, validatePicks, type Ranks } from '../../forever/talents';
import { robustKey, type RobustResult } from '../../forever/robust';
import { robustScenarios } from '../../forever/web/robust';
import { WEIGHTINGS, type Weighting } from '../../forever/xp';
import { completedBuild, discoveredBuild, type DiscoverBudget } from '../../forever/web/discover';
import { planOfCompleted } from '../../forever/plan-export';
import { PlanText } from './PlanText';
import { TalentTrees } from './TalentTrees';
import { routeHref } from '../shell/router';
import { PET_NAMES, tunedRotationText } from './buildFacts';
import { DiscoverDetails } from './DiscoverDetails';
import { isStaleDiscovery, type DiscoverRun } from './useDiscover';

const STAGES: Record<string, string> = {
  screen: '1/3: przegląd wszystkich kombinacji',
  search: '2/3: dokładne szukanie talentów',
  mix: '2b: mieszanie fillerów i progów (warianty najlepszych)',
  'mix-search': '2b: dokładne szukanie dla wariantów',
  final: '3/3: przeliczenie najlepszych',
  insensitivity: '3/3: talenty bez wpływu',
  'complete-greedy': 'uzupełniania 1/3: droga zachłanna',
  'complete-improve': 'uzupełniania 2/3: poprawianie całej drogi',
  'complete-final': 'uzupełniania 3/3: przeliczenie',
  'tune-scan': 'uzupełniania: rotacja po levelach (przegląd)',
  'tune-walk': 'uzupełniania: rotacja po levelach (decyzje)',
  'tune-verify': 'uzupełniania: rotacja po levelach (sprawdzenie)',
  robust: 'odporność: scenariusze',
};
const f1 = (x: number): string => x.toFixed(1);
const WEIGHTING_NAMES: Record<Weighting, string> = { xp: 'XP do następnego levelu', equal: 'Równa' };

const cardId = (rank: number): string => `fv-completed-${rank}`;
/** The card of a completed build is far below the table of results. */
const showCompleted = (rank: number): void => document.getElementById(cardId(rank))?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });

function petText(row: TopRow): string {
  const pet = row.combo.pets.pet ? (PET_NAMES[row.combo.pets.pet] ?? row.combo.pets.pet) : 'brak';
  const sac = sacrificeLive(row.combo, row.ranks) ? row.combo.pets.sacrificed : null;
  return sac ? `${pet} (pośw. ${PET_NAMES[sac] ?? sac})` : pet;
}

/** Build discovery: every rotation × pet combination with its own talent search at the chosen level; any result can be saved as a custom build. */
export function DiscoverView({ settings, discovery, existingNames, onSave }: { settings: Settings; discovery: DiscoverRun; existingNames: readonly string[]; onSave(b: CustomBuildData): void }) {
  const [budget, setBudget] = useState<DiscoverBudget>('full');
  // how the levels of a completed path are weighted
  const [weighting, setWeighting] = useState<Weighting>('xp');
  // the saved note belongs to the result it was saved from
  const [savedNote, setSavedNote] = useState<{ name: string; from: unknown } | null>(null);
  // results ticked for completion (by rank); a new result clears them
  const [pickedFor, setPickedFor] = useState<{ ranks: number[]; from: unknown }>({ ranks: [], from: null });
  // results opened in the table (by rank); a new result closes them
  const [openFor, setOpenFor] = useState<{ ranks: number[]; from: unknown }>({ ranks: [], from: null });
  const d = discovery;
  // leaving the view (another Forever tab) stops a running search
  const cancel = d.cancel;
  useEffect(() => () => cancel(), [cancel]);
  const running = d.status === 'running';
  const shown = d.saved;
  const res = shown?.result;
  const best = res?.baseline[0];
  const params = shown ? paramsOf(shown.settings) : null;
  const open = new Set(openFor.from === res ? openFor.ranks : []);
  const picked = new Set(pickedFor.from === res ? pickedFor.ranks : []);
  const togglePick = (rank: number): void => setPickedFor({ ranks: picked.has(rank) ? [...picked].filter((r) => r !== rank) : [...picked, rank], from: res });
  const others = res?.otherArchetypes ?? [];
  // the lowest rank (the best row) of every archetype over the top and the other archetypes
  const archetypeRanks = useMemo(() => {
    const first = new Map<string, number>();
    for (const t of [...(res?.top ?? []), ...(res?.otherArchetypes ?? [])]) {
      const a = archetypeOfRow(t);
      if (!first.has(a)) first.set(a, t.rank);
    }
    return [...first.values()].sort((a, b) => a - b);
  }, [res]);
  const tableRows: (TopRow | 'separator')[] = [...(res?.top ?? []), ...(others.length > 0 ? ['separator' as const, ...others] : [])];
  const canComplete = !!res && res.meta.level < d.toLevel;
  const completedRanks = new Set((shown?.completions ?? []).map((c) => c.rank));
  const justDone = d.completed;
  // scroll to a build completed while the view is open (not again when the tab is opened later)
  const scrolledFor = useRef(justDone);
  useEffect(() => {
    if (scrolledFor.current === justDone) return;
    scrolledFor.current = justDone;
    const first = justDone?.ranks[0];
    if (first !== undefined) showCompleted(first);
  }, [justDone]);
  const toggle = (rank: number): void => setOpenFor({ ranks: open.has(rank) ? [...open].filter((r) => r !== rank) : [...open, rank], from: res });

  return (
    <>
      <section className="fv-panel" aria-label="Odkrywanie buildów">
        <p className="fv-note">
          Szuka najlepszych buildów dla levelu {settings.level}: sprawdza wszystkie rotacje złożone z czarów (DoT-y, filler, Drain Soul) z każdym ustawieniem petów i dla każdej kombinacji szuka talentów, a potem miesza najlepsze rotacje: drugi filler włączany warunkiem (mana, HP, czas do zabicia, wielu mobów, długa walka, śmierć peta) i osobne progi TTK dla każdego DoT-a. Profil, liczba mobów, polityka Life Tapa i Eureka! są z ustawień powyżej. Liczy w tle na kilku wątkach; wynik można zapisać jako własny build.
        </p>
        <div className="fv-row">
          <label>
            Zakres{' '}
            <select value={budget} disabled={running} onChange={(e) => setBudget(e.target.value as DiscoverBudget)}>
              <option value="full">Pełne (~15 min)</option>
              <option value="quick">Szybkie (~3 min)</option>
            </select>
          </label>
          {running ? (
            <button type="button" className="btn" onClick={d.cancel}>
              Przerwij
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => d.run(settings, budget)}>
              Szukaj
            </button>
          )}
        </div>
        {running && (
          <p role="status" aria-live="polite" className="fv-progress">
            <progress value={d.done} max={Math.max(1, d.total)} /> Etap {STAGES[d.stage] ?? 'przygotowanie'}: {d.done}/{d.total}
            {d.etaSec !== null ? `, ~${Math.max(1, Math.round(d.etaSec / 60))} min` : ''}
          </p>
        )}
        {d.status === 'aborted' && <p className="fv-note">Przerwano. Ostatni zapisany wynik zostaje poniżej.</p>}
        {d.status === 'error' && (
          <p role="alert" className="fv-error">
            Błąd: {d.error}
          </p>
        )}
      </section>

      {res && shown && params && (
        <section className="fv-panel" aria-label="Wynik odkrywania">
          <h2>
            Level {res.meta.level} ({res.meta.points} pkt), {shown.settings.profile}, {res.meta.mobs} mob{res.meta.mobs === 1 ? '' : 'y'}, {shown.budget === 'full' ? 'pełne' : 'szybkie'}
          </h2>
          {isStaleDiscovery(shown) && (
            <p className="fv-note fv-warn" role="status">
              Wynik ze starszej wersji symulatora: liczby mogą różnić się od tych, które policzy obecna wersja. Uruchom Szukaj ponownie, żeby dostać aktualny wynik.
            </p>
          )}
          {best && (
            <p className="fv-note">
              Najlepszy znany: {best.id} {f1(best.metrics.killsPerHour)} kills/h. Sprawdzono {res.meta.combos} kombinacji{res.meta.mixed ? ` i ${res.meta.mixed} wariantów z mieszanymi fillerami i progami` : ''}, {res.meta.searched} dokładnie, {res.meta.evaluations} symulacji. ✓ = różnica istotna (95%), ~ = w granicach szumu, ≈#1 = nie gorszy istotnie od pierwszego.
            </p>
          )}
          {savedNote && savedNote.from === res && (
            <p className="fv-note" role="status">
              Zapisano: <b>{savedNote.name}</b>. <a href={routeHref({ mode: 'forever', view: 'custom' })}>Otwórz w zakładce Własny build</a>
            </p>
          )}
          {canComplete && (
            <div className="fv-row">
              <label>
                Waga levelów{' '}
                <select aria-label="Waga levelów" value={weighting} disabled={running} onChange={(e) => setWeighting(e.target.value as Weighting)}>
                  {WEIGHTINGS.map((w) => (
                    <option key={w} value={w}>
                      {WEIGHTING_NAMES[w]}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" className="btn" disabled={running || picked.size === 0} onClick={() => d.complete([...picked].sort((a, b) => a - b), budget, weighting)}>
                Uzupełnij do {d.toLevel} ({picked.size})
              </button>
              <button type="button" className="btn" disabled={running || archetypeRanks.length === 0} onClick={() => d.complete(archetypeRanks, budget, weighting)}>
                Uzupełnij po jednym na archetyp ({archetypeRanks.length})
              </button>
              <span className="fv-note">Zmiana wagi zastępuje wcześniejsze uzupełnienia policzone z inną wagą. </span>
              <span className="fv-note">Zaznaczone buildy dostają talenty na levele {res.meta.level + 1}–{d.toLevel}: droga, która daje najkrótszy łączny czas levelowania. Pety bez zmian. Rotacja może się zmienić, gdy to szybsze: Wrack zamiast Drain Life, gdy build po niego sięgnie, i bez Curse of the Elements. Zakres jak wyżej.</span>
            </div>
          )}
          {justDone && justDone.ranks.length > 0 && (
            <p className="fv-note" role="status">
              <b>{`Uzupełniono: ${justDone.ranks.map((r) => `#${r}`).join(', ')}.`}</b> Wynik jest pod tabelą, w sekcji „Kompletne buildy”.{' '}
              <button type="button" className="btn" onClick={() => showCompleted(justDone.ranks[0] as number)}>
                Pokaż
              </button>
            </p>
          )}
          <div className="fv-scroll">
            <table className="fv-table" aria-label="Najlepsze znalezione buildy">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Kills/h</th>
                  <th>± CI</th>
                  <th>vs znany</th>
                  <th>Drzewka</th>
                  <th className="fv-text">Pet</th>
                  <th className="fv-text">Rotacja</th>
                  <th>TTK s</th>
                  <th>Przestoje %</th>
                  <th className="fv-text">Najbliższy znany</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {tableRows.map((t) =>
                  t === 'separator' ? (
                    <tr key="other-archetypes" className="fv-sep">
                      <th colSpan={11} className="fv-text">
                        Najlepsze z innych archetypów
                      </th>
                    </tr>
                  ) : (
                  <Fragment key={t.rank}>
                  <tr className={t.rank === 1 ? 'fv-best' : undefined}>
                    <td>
                      {canComplete && <input type="checkbox" className="fv-pick" aria-label={`Uzupełnij #${t.rank}`} checked={picked.has(t.rank)} disabled={running} onChange={() => togglePick(t.rank)} />}
                      <button type="button" className="fv-toggle" aria-expanded={open.has(t.rank)} aria-label={`Szczegóły #${t.rank}`} onClick={() => toggle(t.rank)}>
                        {open.has(t.rank) ? '▾' : '▸'}
                      </button>{' '}
                      {t.rank}
                      {t.tiedWithFirst ? ' ≈#1' : ''}
                    </td>
                    <td>{f1(t.metrics.killsPerHour)}</td>
                    <td>{f1((t.kphCi[1] - t.kphCi[0]) / 2)}</td>
                    <td>
                      {t.gainVsBest.pct >= 0 ? '+' : ''}
                      {f1(t.gainVsBest.pct)}% {t.gainVsBest.significant ? '✓' : '~'}
                    </td>
                    <td>
                      {t.perTree.aff}/{t.perTree.demo}/{t.perTree.destro}
                    </td>
                    <td className="fv-text">{petText(t)}</td>
                    <td className="fv-text">{t.label}</td>
                    <td>{f1(t.metrics.ttkMean)}</td>
                    <td>{f1(t.metrics.downtimeShare * 100)}</td>
                    <td className="fv-text">
                      {t.nearestKnown.id} ({t.nearestKnown.distance})
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn"
                        aria-label={`Zapisz jako własny build: #${t.rank}`}
                        onClick={() => {
                          const b = discoveredBuild(t, res.meta.level, existingNames);
                          onSave(b);
                          setSavedNote({ name: b.name, from: res });
                        }}
                      >
                        Zapisz
                      </button>
                      {completedRanks.has(t.rank) && (
                        <button type="button" className="btn fv-done" aria-label={`Pokaż kompletny build #${t.rank}`} onClick={() => showCompleted(t.rank)}>
                          ✓ do {d.toLevel}
                        </button>
                      )}
                    </td>
                  </tr>
                  {open.has(t.rank) && (
                    <tr className="fv-detail-row">
                      <td colSpan={11}>
                        <DiscoverDetails row={t} level={res.meta.level} params={params} />
                      </td>
                    </tr>
                  )}
                  </Fragment>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {res && shown?.completions && shown.completions.length > 0 && (
        <section className="fv-panel" aria-label="Kompletne buildy">
          <h2>Kompletne buildy (do {d.toLevel})</h2>
          {shown.completions.length >= 2 && <PathComparison completions={shown.completions} />}
          {shown.completions.length >= 2 && (
            <div className="fv-row">
              <button type="button" className="btn" disabled={running} onClick={() => d.robust(budget)}>
                Sprawdź odporność
              </button>
              <span className="fv-note">
                {`Każda uzupełniona droga jest liczona w ${robustScenarios(shown.settings).length} scenariuszach (inne założenia modelu, inna liczba mobów, sprzęt i polityka Life Tapa) na tych samych sesjach. Żal to strata względem najlepszej drogi w scenariuszu; różnice poniżej około 1% to szum.`}
              </span>
            </div>
          )}
          {d.robustness && d.robustness.key === robustKey(shown.completions) && <RobustnessTable result={d.robustness.result} completions={shown.completions} />}
          {savedNote && savedNote.from === shown.completions && (
            <p className="fv-note" role="status">
              Zapisano: <b>{savedNote.name}</b>. <a href={routeHref({ mode: 'forever', view: 'custom' })}>Otwórz w zakładce Własny build</a>
            </p>
          )}
          {shown.completions.map((c) => (
            <CompletedCard
              key={c.rank}
              c={c}
              just={!!justDone?.ranks.includes(c.rank)}
              onSave={() => {
                const b = completedBuild(c, existingNames);
                onSave(b);
                setSavedNote({ name: b.name, from: shown.completions });
              }}
            />
          ))}
        </section>
      )}
    </>
  );
}

/** One completed build: the speed over the path, the points level by level and the trees at the last level. */
function CompletedCard({ c, just, onSave }: { c: CompletedBuild; just: boolean; onSave(): void }) {
  const finalRanks: Ranks = { ...c.baseRanks };
  for (const id of c.path) finalRanks[id] = (finalRanks[id] ?? 0) + 1;
  const perTree = validatePicks([...canonicalPicks(c.baseRanks), ...c.path]).pointsPerTree;
  const saved = c.greedyAvgKph > 0 && c.avgKph > 0 ? (1 - c.greedyAvgKph / c.avgKph) * 100 : 0;
  // the rotation per level the tuner found (rows where it changes are named in the path table)
  const tuned = c.tune && c.tune.rules.length > 0 ? new Map(c.tune.levels.map((l) => [l.level, l])) : null;
  const rotationAt = (level: number): string => {
    const l = tuned?.get(level);
    return l?.changed ? (l.genes ? rotationLabel(l.genes) : 'rotacja buildu') : '';
  };
  return (
    <article id={cardId(c.rank)} className={`fv-completed${just ? ' fv-just' : ''}`} aria-labelledby={`${cardId(c.rank)}-title`}>
      <h3 id={`${cardId(c.rank)}-title`}>
        #{c.rank}: {c.label}
      </h3>
      <p>
        Średnio <b>{f1(c.avgKph)} kills/h</b> na levelach {c.fromLevel + 1}–{c.toLevel}
        {c.weighting === 'xp' ? ', ważone XP' : ''} (droga zachłanna: {f1(c.greedyAvgKph)} kills/h; czas levelowania {saved >= 0 ? 'krótszy' : 'dłuższy'} o {f1(Math.abs(saved))}%).{' '}
        <button type="button" className="btn" aria-label={`Zapisz kompletny build #${c.rank}`} onClick={onSave}>
          Zapisz
        </button>
      </p>
      {c.switched || c.noCurse ? (
        <p className="fv-note">
          {c.switched && (
            <>
              <b>
                Od levelu {c.switched.level} rotacja się zmienia: filler {FILLER_NAME[c.switched.filler]}
              </b>{' '}
              (wcześniej sam Drain Life).{' '}
            </>
          )}
          {c.noCurse && (
            <>
              <b>Rotacja bez Curse of the Elements</b> (na całej drodze).{' '}
            </>
          )}
          {c.fixedAvgKph !== undefined ? `Bez zmian rotacji: ${f1(c.fixedAvgKph)} kills/h.` : ''}
        </p>
      ) : (
        c.fixedAvgKph !== undefined && <p className="fv-note">Sprawdzono też inne warianty rotacji: żaden nie jest tu szybszy, rotacja zostaje.</p>
      )}
      {c.tune && (tuned ? <p className="fv-note">{tunedRotationText(c.tune, c.weighting, 'jednej rotacji na całej drodze')}</p> : <p className="fv-note">Rotacja po levelach: bez zmian.</p>)}
      <div className="fv-discover-details">
        <div>
          <table className="fv-table fv-stats" aria-label={`Droga #${c.rank}`}>
            <thead>
              <tr>
                <th>Level</th>
                <th className="fv-text">Talent</th>
                <th>Kills/h</th>
                {tuned && <th className="fv-text">Rotacja</th>}
              </tr>
            </thead>
            <tbody>
              {c.perLevel.map((p) => (
                <tr key={p.level}>
                  <td>{p.level}</td>
                  <td className="fv-text">{TALENT_BY_ID.get(p.pick)?.name ?? p.pick}</td>
                  <td>{f1(p.kph)}</td>
                  {tuned && <td className="fv-text">{rotationAt(p.level)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h4>Talenty na levelu {c.toLevel}</h4>
          <TalentTrees ranks={finalRanks} perTree={perTree} />
        </div>
      </div>
      <PlanText plan={planOfCompleted(c)} />
    </article>
  );
}

/** The completed builds side by side: the whole-path speed of each, best first, with how much longer the others take. */
function PathComparison({ completions }: { completions: readonly CompletedBuild[] }) {
  const rows = [...completions].sort((a, b) => b.avgKph - a.avgKph);
  const best = rows[0] as CompletedBuild;
  return (
    <div className="fv-scroll">
      <table className="fv-table" aria-label="Porównanie dróg">
        <thead>
          <tr>
            <th>#</th>
            <th className="fv-text">Archetyp</th>
            <th>{best.weighting === 'xp' ? 'Kills/h (ważone XP)' : 'Kills/h'}</th>
            <th>Czas względem najlepszego</th>
            <th className="fv-text">Rotacja</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c, i) => (
            <tr key={c.rank} className={i === 0 ? 'fv-best' : undefined}>
              <td>{c.rank}</td>
              <td className="fv-text">{archetypeLabel(archetypeOfRow({ ranks: c.baseRanks, combo: c.combo }))}</td>
              <td>{f1(c.avgKph)}</td>
              <td>{i === 0 ? 'najlepszy' : c.avgKph > 0 ? `+${f1((best.avgKph / c.avgKph - 1) * 100)}%` : '-'}</td>
              <td className="fv-text">{c.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The completed paths ranked by their loss across the scenarios (mean loss first), and every path's speed in every scenario. */
function RobustnessTable({ result, completions }: { result: RobustResult; completions: readonly CompletedBuild[] }) {
  const n = result.scenarios.length;
  const archetype = (id: string): string => {
    const c = completions.find((x) => String(x.rank) === id);
    return c ? archetypeLabel(archetypeOfRow({ ranks: c.baseRanks, combo: c.combo })) : '';
  };
  return (
    <>
      <div className="fv-scroll">
        <table className="fv-table" aria-label="Odporność">
          <thead>
            <tr>
              <th>#</th>
              <th className="fv-text">Archetyp</th>
              <th>Średni żal</th>
              <th>Maks. żal</th>
              <th>Wygrane</th>
              <th className="fv-text">Najgorszy scenariusz</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((r, i) => (
              <tr key={r.id} className={i === 0 ? 'fv-best' : undefined}>
                <td>{r.id}</td>
                <td className="fv-text">{archetype(r.id)}</td>
                <td>{`${f1(r.meanRegretPct)}%`}</td>
                <td>{`${f1(r.maxRegretPct)}%`}</td>
                <td>{`${r.wins}/${n}`}</td>
                <td className="fv-text">{result.scenarios.find((s) => s.id === r.worstScenario)?.label ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details>
        <summary>Wyniki w scenariuszach</summary>
        <div className="fv-scroll">
          <table className="fv-table" aria-label="Wyniki w scenariuszach">
            <thead>
              <tr>
                <th className="fv-text">Scenariusz</th>
                {result.rows.map((r) => (
                  <th key={r.id}>{`#${r.id}`}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.scenarios.map((s, si) => (
                <tr key={s.id}>
                  <td className="fv-text">{s.label}</td>
                  {result.rows.map((r) => (
                    <td key={r.id} className={(r.kph[si] as number) >= (result.bestKph[si] as number) - 1e-12 ? 'fv-best' : undefined}>
                      {f1(r.kph[si] as number)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
