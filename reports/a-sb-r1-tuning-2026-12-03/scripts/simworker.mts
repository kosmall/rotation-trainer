// Worker of the A_SB_R1 searches: runs cells (level, rotation genes or the variant's own, explicit ranks or the variant's)
// and returns the kills per hour of every session. The variant comes as build JSON (builds.json format, order inline or by id).
import { parentPort, workerData } from 'node:worker_threads';
const R = '/home/user/rotation-trainer/src/forever';
const { runCell, killsPerHour } = await import(`${R}/runner.ts`);
const { variantFromJson } = await import(`${R}/builds.ts`);
const { buildRotation } = await import(`${R}/rotation-genes.ts`);
const { paramsOf, DEFAULT_SETTINGS } = await import(`${R}/web/api.ts`);

const params = paramsOf({ ...DEFAULT_SETTINGS, ...(workerData.settings ?? {}) });
const profile: string = workerData.profile ?? 'average';
const variants = new Map<string, unknown>();
const variantOf = (key: string, json?: Record<string, unknown>): unknown => {
  if (json && !variants.has(key)) variants.set(key, variantFromJson(json));
  const v = variants.get(key);
  if (!v) throw new Error(`unknown variant ${key}`);
  return v;
};
for (const [k, j] of Object.entries(workerData.variants ?? {})) variantOf(k, j as Record<string, unknown>);

parentPort!.on('message', (m: { i: number; job: { v: string; vjson?: Record<string, unknown>; level: number; genes?: unknown; ranks?: Record<string, number>; n: number; seed: number; mobs?: 1 | 2 | 3; params?: Record<string, number>; profile?: string } }) => {
  const j = m.job;
  const variant = variantOf(j.v, j.vjson);
  const p = j.params ? { ...params, ...j.params } : params;
  const r = runCell({ variant, level: j.level, profile: j.profile ?? profile, params: p, mobs: j.mobs ?? 1, ...(j.ranks ? { ranks: j.ranks } : {}), ...(j.genes ? { rotation: buildRotation(j.genes, p) } : {}) } as never, j.n, j.seed);
  parentPort!.postMessage({ i: m.i, kph: r.raw.map((s: { kills: number; totalSec: number }) => killsPerHour(s.kills, s.totalSec)) });
});
parentPort!.postMessage({ ready: true });
