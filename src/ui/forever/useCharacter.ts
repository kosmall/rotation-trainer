import { useCallback, useEffect, useRef, useState } from 'react';
import type { CustomBuildData } from '../../forever/builds';
import { CHARACTER_FULL, CHARACTER_QUICK, characterPlan, type CharacterInput, type CharacterPlan, type CharacterRunner, type RespecBudget } from '../../forever/character';
import type { CompleteBudget } from '../../forever/discover/complete';
import { tuneEtaSec, type TuneBudget } from '../../forever/tune';
import { paramsOf, type Settings } from '../../forever/web/api';
import { discoverOptions } from '../../forever/web/discover';
import type { GearTotals } from '../../forever/web/gear';
import { defaultPool, type DiscoverStatus, type PoolFactory } from './useDiscover';

export interface CharacterRequest {
  build: CustomBuildData;
  settings: Settings;
  /** Totals of the player's items, needed when the profile is `mine`. */
  gear?: GearTotals;
  quick: boolean;
}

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
  run(r: CharacterRequest): void;
  cancel(): void;
  clear(): void;
}

/** What a plan depends on: the build, the level, the settings that shape the simulation and the items. A plan made for another key is not shown. */
export const characterKey = (r: Pick<CharacterRequest, 'build' | 'settings' | 'gear'>): string =>
  JSON.stringify({ build: r.build, level: r.settings.level, profile: r.settings.profile, mobs: r.settings.mobs, policy: r.settings.policy, spellstone: r.settings.spellstone, eureka: r.settings.eureka, seed: r.settings.seed, gear: r.gear ?? null });

/** One computation at a time on the discovery worker pool. Leaving the view (unmounting) stops a running one. */
export function useCharacter(makePool: PoolFactory = defaultPool, tuning: CharacterTuning = {}): CharacterRun {
  const [status, setStatus] = useState<DiscoverStatus>('idle');
  const [prog, setProg] = useState({ stage: '', done: 0, total: 0, etaSec: null as number | null });
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<CharacterPlan | null>(null);
  const [planFor, setPlanFor] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => () => abort.current?.abort(), []);
  const cancel = useCallback(() => abort.current?.abort(), []);
  const clear = useCallback(() => {
    setPlan(null);
    setPlanFor(null);
  }, []);

  const run = useCallback(
    (r: CharacterRequest) => {
      abort.current?.abort();
      const ctl = new AbortController();
      abort.current = ctl;
      const current = (): boolean => abort.current === ctl && !ctl.signal.aborted;
      const input: CharacterInput = {
        build: r.build,
        level: r.settings.level,
        ...(tuning.toLevel ? { toLevel: tuning.toLevel } : {}),
        profile: r.settings.profile,
        mobs: r.settings.mobs,
        params: paramsOf(r.settings, r.gear),
        seed: r.settings.seed,
        budget: tuning.budget ? { complete: tuning.budget.complete, ...(tuning.budget.tune ? { tune: tuning.budget.tune } : {}) } : r.quick ? CHARACTER_QUICK : CHARACTER_FULL,
        ...(r.gear ? { gear: r.gear } : {}),
      };
      // the tasks ignore the options a worker is initialised with
      const pool = makePool(discoverOptions(r.settings, 'quick'), ctl.signal);
      setStatus('running');
      setError(null);
      setPlan(null);
      setPlanFor(null);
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

  return { status, ...prog, error, plan, planFor, run, cancel, clear };
}
