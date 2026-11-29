// Worker thread of `forever:plan`: runs discovery, completion, tuner and respec tasks for the main thread.
import { parentPort, workerData } from 'node:worker_threads';
import type { DiscoverOptions } from '../src/forever/discover/engine';
import { runAnyTask, type AnyTask } from '../src/forever/web/discover-tasks';

const options = workerData as DiscoverOptions;
parentPort?.on('message', (msg: { i: number; task: AnyTask }) => {
  parentPort?.postMessage({ i: msg.i, result: runAnyTask(options, msg.task) });
});
