import { useCallback, useEffect, useRef, useState } from 'react';
import type { CustomBuildData } from '../../forever/builds';
import { TUNE_FULL, TUNE_QUICK, tuneBuild, type TuneBudget, type TuneCtx, type TunePlan, type TuneRunner } from '../../forever/tune';
import { paramsOf, type Settings } from '../../forever/web/api';
import { discoverOptions } from '../../forever/web/discover';
import type { GearTotals } from '../../forever/web/gear';
import { defaultPool, type DiscoverStatus, type PoolFactory } from './useDiscover';

export interface TuneRequest {
  build: CustomBuildData;
  settings: Settings;
  /** Totals of the player's items, needed when the profile is `mine`. */
  gear?: GearTotals;
  fromLevel: number;
  toLevel: number;
  pulls: 'settings' | 1 | 2 | 'both';
  quick: boolean;
}

/** Test hooks: a smaller budget and another threshold. */
export interface TuneTuning {
  budget?: TuneBudget;
  minGainPct?: number;
}

export interface TuneRun {
  status: DiscoverStatus;
  stage: string;
  done: number;
  total: number;
  etaSec: number | null;
  error: string | null;
  /** The result of the last run (null while running, after an abort or an error, and after `clear`). */
  plans: TunePlan[] | null;
  /** `tuneKey` of the build the plans were made for. */
  planFor: string | null;
  run(r: TuneRequest): void;
  cancel(): void;
  clear(): void;
}

/** Identifies a build apart from its rules: a plan made for another version of the build is not shown. */
export const tuneKey = (b: CustomBuildData): string => JSON.stringify({ ...b, rules: undefined });

/** Seconds left: the current stage at its own speed; the scan is nearly all of the work, so about a tenth is added to it for the later stages. */
export function tuneEtaSec(i: { stage: string; done: number; total: number; stageElapsedSec: number }): number | null {
  if (i.done <= 0 || i.stageElapsedSec <= 0) return null;
  const left = (i.stageElapsedSec / i.done) * (i.total - i.done);
  return i.stage === 'scan' ? left * 1.1 : left;
}

/** One rotation tuning at a time on the discovery worker pool. Leaving the view (unmounting) stops a running one. */
export function useTune(makePool: PoolFactory = defaultPool, tuning: TuneTuning = {}): TuneRun {
  const [status, setStatus] = useState<DiscoverStatus>('idle');
  const [prog, setProg] = useState({ stage: '', done: 0, total: 0, etaSec: null as number | null });
  const [error, setError] = useState<string | null>(null);
  const [plans, setPlans] = useState<TunePlan[] | null>(null);
  const [planFor, setPlanFor] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => () => abort.current?.abort(), []);
  const cancel = useCallback(() => abort.current?.abort(), []);
  const clear = useCallback(() => {
    setPlans(null);
    setPlanFor(null);
  }, []);

  const run = useCallback(
    (r: TuneRequest) => {
      abort.current?.abort();
      const ctl = new AbortController();
      abort.current = ctl;
      const current = (): boolean => abort.current === ctl && !ctl.signal.aborted;
      const pulls: (1 | 2)[] = r.pulls === 'settings' ? [r.settings.mobs] : r.pulls === 'both' ? [1, 2] : [r.pulls];
      const params = paramsOf(r.settings, r.gear);
      const budget = tuning.budget ?? (r.quick ? TUNE_QUICK : TUNE_FULL);
      const ctxs: TuneCtx[] = pulls.map((mobs) => ({ build: r.build, fromLevel: r.fromLevel, toLevel: r.toLevel, profile: r.settings.profile, params, mobs, seed: r.settings.seed, minGainPct: tuning.minGainPct ?? 1, budget, ...(r.gear ? { gear: r.gear } : {}) }));
      // the tune tasks ignore the options a worker is initialised with
      const pool = makePool(discoverOptions(r.settings, 'quick'), ctl.signal);
      setStatus('running');
      setError(null);
      setPlans(null);
      setPlanFor(null);
      setProg({ stage: '', done: 0, total: 0, etaSec: null });
      let stageStart = { stage: '', at: Date.now() };
      const progress = (stage: 'scan' | 'walk' | 'verify', done: number, total: number): void => {
        if (!current()) return;
        const now = Date.now();
        if (stage !== stageStart.stage) stageStart = { stage, at: now };
        setProg({ stage, done, total, etaSec: tuneEtaSec({ stage, done, total, stageElapsedSec: (now - stageStart.at) / 1000 }) });
      };
      tuneBuild(ctxs, pool.runner.bind(pool) as unknown as TuneRunner, progress)
        .then((done) => {
          if (!current()) return;
          setPlans(done);
          setPlanFor(tuneKey(r.build));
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
    [makePool, tuning.budget, tuning.minGainPct],
  );

  return { status, ...prog, error, plans, planFor, run, cancel, clear };
}
