// The tasks a discovery worker runs: discovery tasks (engine), completion tasks (complete.ts) and rotation tuner tasks (tune.ts).

import { completeBuilds, runCompleteTask, type CompleteResult, type CompleteTask } from '../discover/complete';
import { runTask, type DiscoverOptions, type Task, type TaskResult } from '../discover/engine';
import { runRespecTask, type RespecResult, type RespecTask } from '../character';
import { runTuneTask, type TuneResult, type TuneTask } from '../tune';

export type AnyTask = Task | CompleteTask | TuneTask | RespecTask;
export type AnyResult = TaskResult | CompleteResult | TuneResult | RespecResult;

export function runAnyTask(options: DiscoverOptions, t: AnyTask): AnyResult {
  if (t.kind.startsWith('respec-')) return runRespecTask(t as RespecTask);
  if (t.kind.startsWith('tune-')) return runTuneTask(t as TuneTask);
  return t.kind.startsWith('complete-') ? runCompleteTask(t as CompleteTask) : runTask(options, t as Task);
}

export { completeBuilds };
