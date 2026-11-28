import { useEffect, useState } from 'react';
import type { CustomBuildData } from '../../forever/builds';
import { applyTunedRules, MAX_RULES, type LevelRule } from '../../forever/level-rules';
import { rotationLabel } from '../../forever/rotation-genes';
import type { TunePlan } from '../../forever/tune';
import type { Settings } from '../../forever/web/api';
import type { GearTotals } from '../../forever/web/gear';
import { tuneKey, type TuneRequest, type TuneRun } from './useTune';

const STAGES: Record<string, string> = { scan: 'przegląd rotacji', walk: 'decyzje', verify: 'sprawdzenie planu na nowych ziarnach' };
const f1 = (x: number): string => x.toFixed(1);
const pullsText = (mobs: number): string => (mobs === 1 ? '1 mob' : `${mobs} moby`);

/** The plan for one pull size: the verdict and, when something changes, the rotation and kills per hour level by level. */
function PlanBlock({ plan }: { plan: TunePlan }) {
  const fresh = new Map(plan.verify.map((v) => [v.level, v]));
  return (
    <section aria-label={`Wynik dopasowania: ${pullsText(plan.mobs)}`}>
      <h4>Pulle: {pullsText(plan.mobs)}</h4>
      {plan.rules.length === 0 ? (
        <p className="fv-note">{`Bez zmian: żadna rotacja nie daje istotnego zysku co najmniej ${plan.minGainPct}%.`}</p>
      ) : (
        <>
          <p>{`Zysk planu: ${plan.gainPct >= 0 ? '+' : ''}${f1(plan.gainPct)}% kills/h (średnia harmoniczna na levelach ${plan.fromLevel}-${plan.toLevel}, nowe ziarna: ${f1(plan.baseAvgKph)} → ${f1(plan.planAvgKph)})`}</p>
          <div className="fv-scroll">
            <table className="fv-table" aria-label={`Plan rotacji: ${pullsText(plan.mobs)}`}>
              <thead>
                <tr>
                  <th>Level</th>
                  <th className="fv-text">Rotacja</th>
                  <th>Kills/h baza</th>
                  <th>Kills/h plan</th>
                </tr>
              </thead>
              <tbody>
                {plan.levels.map((l) => (
                  <tr key={l.level}>
                    <td>{l.level}</td>
                    <td className="fv-text">{l.changed ? (l.genes ? rotationLabel(l.genes) : 'rotacja buildu') : ''}</td>
                    <td>{f1(fresh.get(l.level)?.baseKph ?? l.baseKph)}</td>
                    <td>{f1(fresh.get(l.level)?.planKph ?? l.kph)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

/** "Dopasuj rotację do levelów": finds the rotation per level for the talents of a build; nothing changes until "Zastosuj". */
export function TunePanel({ build, settings, gear, tune, onApply }: { build: CustomBuildData; settings: Settings; gear?: GearTotals; tune: TuneRun; onApply(rules: LevelRule[]): void }) {
  // the range starts at the character's level until it is edited
  const [from, setFrom] = useState<number | null>(null);
  const [to, setTo] = useState(59);
  const [pulls, setPulls] = useState<TuneRequest['pulls']>('settings');
  const [quick, setQuick] = useState(false);
  const fromLevel = from ?? settings.level;
  const running = tune.status === 'running';
  const valid = Number.isInteger(fromLevel) && Number.isInteger(to) && fromLevel >= 10 && to <= 59 && fromLevel <= to;
  // leaving the tab stops a running tuning
  const cancel = tune.cancel;
  useEffect(() => () => cancel(), [cancel]);
  const shown = tune.plans && tune.planFor === tuneKey(build) ? tune.plans : null;
  const tuned = shown ? shown.flatMap((p) => p.rules) : [];
  // what the build's rules become when the plan is applied (the plan replaces only the levels and pull size it covered)
  const merged = shown && tuned.length > 0 ? applyTunedRules(build.rules ?? [], tuned, shown.map((p) => ({ fromLevel: p.fromLevel, toLevel: p.toLevel, mobs: p.mobs }))) : [];
  const tooMany = merged.length > MAX_RULES;

  return (
    <section className="fv-panel" aria-label="Dopasuj rotację do levelów">
      <h3>Dopasuj rotację do levelów</h3>
      <p className="fv-note">
        Dla talentów tego buildu szuka na każdym levelu najlepszej rotacji (efekty, próg TTK, filler) i proponuje reguły tylko tam, gdzie zmiana daje istotny zysk. Pet, talenty, Life Tap i Eureka! zostają bez zmian. Nic nie zmienia się, dopóki nie klikniesz „Zastosuj”.
      </p>
      <div className="fv-row">
        <label>
          Od levelu
          <input type="number" min={10} max={59} aria-label="Dopasuj od levelu" value={Number.isNaN(fromLevel) ? '' : fromLevel} disabled={running} onChange={(e) => setFrom(e.target.value === '' ? NaN : Number(e.target.value))} />
        </label>
        <label>
          Do levelu
          <input type="number" min={10} max={59} aria-label="Dopasuj do levelu" value={Number.isNaN(to) ? '' : to} disabled={running} onChange={(e) => setTo(e.target.value === '' ? NaN : Number(e.target.value))} />
        </label>
        <label>
          Pulle
          <select aria-label="Dopasuj: pulle" value={String(pulls)} disabled={running} onChange={(e) => setPulls(e.target.value === 'settings' || e.target.value === 'both' ? e.target.value : (Number(e.target.value) as 1 | 2))}>
            <option value="settings">{`Jak w ustawieniach (${pullsText(settings.mobs)})`}</option>
            <option value="1">1 mob</option>
            <option value="2">2 moby</option>
            <option value="both">Oba</option>
          </select>
        </label>
        <label>
          Zakres
          <select aria-label="Dopasuj: zakres" value={quick ? 'quick' : 'full'} disabled={running} onChange={(e) => setQuick(e.target.value === 'quick')}>
            <option value="full">Pełne</option>
            <option value="quick">Szybkie</option>
          </select>
        </label>
        {running ? (
          <button type="button" className="btn" onClick={tune.cancel}>
            Przerwij
          </button>
        ) : (
          <button type="button" className="btn primary" disabled={!valid} onClick={() => tune.run({ build, settings, ...(gear ? { gear } : {}), fromLevel, toLevel: to, pulls, quick })}>
            Dopasuj
          </button>
        )}
      </div>
      {running && (
        <p role="status" aria-live="polite" className="fv-progress">
          <progress value={tune.done} max={Math.max(1, tune.total)} /> Etap: {STAGES[tune.stage] ?? 'przygotowanie'}, {tune.done}/{tune.total}
          {tune.etaSec !== null ? `, ~${Math.max(1, Math.round(tune.etaSec))} s` : ''}
        </p>
      )}
      {tune.status === 'aborted' && <p className="fv-note">Przerwano. Build bez zmian.</p>}
      {tune.status === 'error' && (
        <p role="alert" className="fv-error">
          Błąd: {tune.error}
        </p>
      )}
      {shown && (
        <>
          {shown.map((p) => (
            <PlanBlock key={p.mobs} plan={p} />
          ))}
          {tooMany && (
            <p role="alert" className="fv-error">
              {`Wynik miałby ${merged.length} reguł (najwyżej ${MAX_RULES}): usuń część reguł albo zawęź zakres.`}
            </p>
          )}
          <div className="fv-row">
            {tuned.length > 0 && (
              <button type="button" className="btn primary" disabled={tooMany} onClick={() => onApply(merged)}>
                Zastosuj
              </button>
            )}
            <button type="button" className="btn" onClick={tune.clear}>
              Odrzuć
            </button>
          </div>
        </>
      )}
    </section>
  );
}
