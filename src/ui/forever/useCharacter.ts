import { useCallback, useEffect, useRef, useState } from 'react';
import type { CustomBuildData } from '../../forever/builds';
import { CHARACTER_FULL, CHARACTER_QUICK, RESPEC_FULL, RESPEC_QUICK, characterPlan, respecAdvice, type CharacterInput, type CharacterPlan, type CharacterRunner, type RespecBudget, type RespecRow } from '../../forever/character';
import type { CompleteBudget } from '../../forever/discover/complete';
import { tuneEtaSec, type TuneBudget } from '../../forever/tune';
import { paramsOf, type Settings } from '../../forever/web/api';
import { discoverOptions } from '../../forever/web/discover';
import type { GearTotals } from '../../forever/web/gear';
import type { Weighting } from '../../forever/xp';
import { defaultPool, type DiscoverStatus, type PoolFactory } from './useDiscover';

export interface CharacterRequest {
  build: CustomBuildData;
  settings: Settings;
  /** Totals of the player's items, needed when the profile is `mine`. */
  gear?: GearTotals;
  quick: boolean;
  /** How the levels of the path are weighted. */
  weighting: Weighting;
  /** Only the talents are searched (no rotation-per-level stage): "Uzupełnij talenty symulacjami" in the custom build tab. */
  talentsOnly?: boolean;
}

/** The names of the stages of a run, as the views show them. */
export const CHARACTER_STAGES: Record<string, string> = {
  greedy: 'droga zachłanna',
  improve: 'poprawianie drogi',
  final: 'przeliczenie drogi',
  plan: 'Twój plan',
  'tune-scan': 'rotacja po levelach (przegląd)',
  'tune-walk': 'rotacja po levelach (decyzje)',
  'tune-verify': 'rotacja po levelach (sprawdzenie)',
  respec: 'doradca respecu',
};

/** Test hooks: small budgets and an earlier last level. */
export interface CharacterTuning {
  budget?: { complete: CompleteBudget; tune?: TuneBudget; respec: RespecBudget };
  toLevel?: number;
}

export interface CharacterRun {
  status: DiscoverStatus;
  stage: string;
  done: number;
  total: number;
  etaSec: number | null;
  error: string | null;
  /** The result of the last run (null while running, after an abort or an error, and after `clear`). */
  plan: CharacterPlan | null;
  /** `characterKey` of the request the plan was made for. */
  planFor: string | null;
  /** What is running (or ran last): the plan, or the respec advice for the plan. */
  job: 'plan' | 'advice';
  /** The respec advice for the plan shown (null while running, after an abort or an error, and when there is none). */
  advice: RespecRow[] | null;
  /** `characterKey` of the plan the advice was made for. */
  adviceFor: string | null;
  run(r: CharacterRequest): void;
  /** The respec advice for the plan of this request; nothing happens when the plan shown is not the plan of this request. */
  advise(r: CharacterRequest): void;
  cancel(): void;
  clear(): void;
}

/** What a plan depends on: the build, the level, the settings that shape the simulation and the items. A plan made for another key is not shown. */
export const characterKey = (r: Pick<CharacterRequest, 'build' | 'settings' | 'gear' | 'weighting' | 'talentsOnly'>): string =>
  JSON.stringify({ build: r.build, level: r.settings.level, profile: r.settings.profile, mobs: r.settings.mobs, policy: r.settings.policy, spellstone: r.settings.spellstone, eureka: r.settings.eureka, seed: r.settings.seed, gear: r.gear ?? null, weighting: r.weighting, talentsOnly: r.talentsOnly ?? false });

function inputOf(r: CharacterRequest, tuning: CharacterTuning): CharacterInput {
  return {
    build: r.build,
    level: r.settings.level,
    ...(tuning.toLevel ? { toLevel: tuning.toLevel } : {}),
    profile: r.settings.profile,
    mobs: r.settings.mobs,
    params: paramsOf(r.settings, r.gear),
    seed: r.settings.seed,
    budget: tuning.budget
      ? { complete: tuning.budget.complete, ...(tuning.budget.tune && !r.talentsOnly ? { tune: tuning.budget.tune } : {}) }
      : r.talentsOnly
        ? { complete: (r.quick ? CHARACTER_QUICK : CHARACTER_FULL).complete }
        : r.quick
          ? CHARACTER_QUICK
          : CHARACTER_FULL,
    ...(r.gear ? { gear: r.gear } : {}),
    weighting: r.weighting,
  };
}

/** One computation at a time on the discovery worker pool. Leaving the view (unmounting) stops a running one. */
export function useCharacter(makePool: PoolFactory = defaultPool, tuning: CharacterTuning = {}): CharacterRun {
  const [status, setStatus] = useState<DiscoverStatus>('idle');
  const [prog, setProg] = useState({ stage: '', done: 0, total: 0, etaSec: null as number | null });
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<CharacterPlan | null>(null);
  const [planFor, setPlanFor] = useState<string | null>(null);
  const [job, setJob] = useState<'plan' | 'advice'>('plan');
  const [advice, setAdvice] = useState<RespecRow[] | null>(null);
  const [adviceFor, setAdviceFor] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => () => abort.current?.abort(), []);
  const cancel = useCallback(() => abort.current?.abort(), []);
  const clear = useCallback(() => {
    setPlan(null);
    setPlanFor(null);
    setAdvice(null);
    setAdviceFor(null);
  }, []);

  const run = useCallback(
    (r: CharacterRequest) => {
      abort.current?.abort();
      const ctl = new AbortController();
      abort.current = ctl;
      const current = (): boolean => abort.current === ctl && !ctl.signal.aborted;
      const input = inputOf(r, tuning);
      // the tasks ignore the options a worker is initialised with
      const pool = makePool(discoverOptions(r.settings, 'quick'), ctl.signal);
      setJob('plan');
      setStatus('running');
      setError(null);
      setPlan(null);
      setPlanFor(null);
      setAdvice(null);
      setAdviceFor(null);
      setProg({ stage: '', done: 0, total: 0, etaSec: null });
      let stageStart = { stage: '', at: Date.now() };
      const progress = (stage: string, done: number, total: number): void => {
        if (!current()) return;
        const now = Date.now();
        if (stage !== stageStart.stage) stageStart = { stage, at: now };
        setProg({ stage, done, total, etaSec: tuneEtaSec({ stage, done, total, stageElapsedSec: (now - stageStart.at) / 1000 }) });
      };
      characterPlan(input, pool.runner.bind(pool) as unknown as CharacterRunner, progress)
        .then((done) => {
          if (!current()) return;
          setPlan(done);
          setPlanFor(characterKey(r));
          setStatus('done');
        })
        .catch((e: unknown) => {
          // a run replaced by a newer one says nothing
          if (abort.current !== ctl) return;
          if (ctl.signal.aborted || (e instanceof DOMException && e.name === 'AbortError')) setStatus('aborted');
          else {
            setError(e instanceof Error ? e.message : String(e));
            setStatus('error');
          }
        })
        .finally(() => pool.close());
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [makePool, tuning.budget, tuning.toLevel],
  );

  const advise = useCallback(
    (r: CharacterRequest) => {
      if (!plan || planFor !== characterKey(r)) return;
      abort.current?.abort();
      const ctl = new AbortController();
      abort.current = ctl;
      const current = (): boolean => abort.current === ctl && !ctl.signal.aborted;
      const budget = tuning.budget?.respec ?? (r.quick ? RESPEC_QUICK : RESPEC_FULL);
      const pool = makePool(discoverOptions(r.settings, 'quick'), ctl.signal);
      setJob('advice');
      setStatus('running');
      setError(null);
      setAdvice(null);
      setAdviceFor(null);
      setProg({ stage: 'respec', done: 0, total: 0, etaSec: null });
      let startedAt = Date.now();
      const progress = (stage: string, done: number, total: number): void => {
        if (!current()) return;
        if (done === 0) startedAt = Date.now();
        setProg({ stage, done, total, etaSec: tuneEtaSec({ stage, done, total, stageElapsedSec: (Date.now() - startedAt) / 1000 }) });
      };
      respecAdvice(plan, inputOf(r, tuning), budget, pool.runner.bind(pool) as unknown as CharacterRunner, progress)
        .then((rows) => {
          if (!current()) return;
          setAdvice(rows);
          setAdviceFor(planFor);
          setStatus('done');
        })
        .catch((e: unknown) => {
          if (abort.current !== ctl) return;
          if (ctl.signal.aborted || (e instanceof DOMException && e.name === 'AbortError')) setStatus('aborted');
          else {
            setError(e instanceof Error ? e.message : String(e));
            setStatus('error');
          }
        })
        .finally(() => pool.close());
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan, planFor, makePool, tuning.budget, tuning.toLevel],
  );

  return { status, ...prog, error, plan, planFor, job, advice, adviceFor, run, advise, cancel, clear };
}
