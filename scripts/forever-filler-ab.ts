// `npm run forever:filler-ab -- --a a.json --b b.json [--level 40] [--path bane,fel_vitality,...] [--penalty none,partial,classic]
//   [--mobs 1] [--policy BEST_1MOB] [--sessions 300] [--param key=value ...]`
// The same talents and demons (the best row of file A) played with the rotation of the best row of file A and of file B, on the same
// sessions, level by level: how much of a difference between two builds is the rotation (the filler), not the talents. `--path` adds
// the talents taken after `--level` (one per level) to the ranks of A.
import { readFileSync } from 'node:fs';
import { comboVariant, type DiscoverResult } from '../src/forever/discover/engine';
import { buildRotation } from '../src/forever/discover/space';
import { pairedDiff } from '../src/forever/duel';
import { runCell } from '../src/forever/runner';
import type { Ranks } from '../src/forever/talents';
import type { Params } from '../src/forever/types';
import { DEFAULT_SETTINGS, paramsOf, POLICIES, POLICY_IDS } from '../src/forever/web/api';

const args = process.argv.slice(2);
const all = (name: string): string[] => args.flatMap((x, i) => (x === `--${name}` && args[i + 1] && !args[i + 1]!.startsWith('--') ? [args[i + 1] as string] : []));
const arg = (name: string): string | undefined => all(name)[0];
const fail = (msg: string): never => {
  console.error(`forever:filler-ab: ${msg}`);
  process.exit(1);
};
const aFile = arg('a');
const bFile = arg('b');
if (!aFile || !bFile) fail('--a and --b (discovery results from forever:discover --out) are required');
const read = (f: string): DiscoverResult => JSON.parse(readFileSync(f, 'utf8')) as DiscoverResult;
const A = read(aFile as string);
const B = read(bFile as string);
const rowA = A.top[0];
const rowB = B.top[0];
if (!rowA || !rowB) fail('both results need at least one row');
const level = Number(arg('level') ?? A.meta.level);
const mobs = Number(arg('mobs') ?? A.meta.mobs) as 1 | 2;
const policy = arg('policy') ?? (mobs === 2 ? 'BEST_2MOB' : 'BEST_1MOB');
if (!(policy in POLICIES)) fail(`unknown --policy ${policy}; valid: ${POLICY_IDS.join(', ')}`);
const sessions = Number(arg('sessions') ?? 300);
const path = (arg('path') ?? '').split(',').filter(Boolean);
const models = (arg('penalty') ?? 'none,partial,classic').split(',');
const overrides: Record<string, unknown> = {};
for (const kv of all('param')) {
  const [k, v] = kv.split('=');
  if (!k || v === undefined) fail(`--param needs key=value, got ${kv}`);
  overrides[k!] = v === 'true' ? true : v === 'false' ? false : Number.isNaN(Number(v)) ? v : Number(v);
}
const ranksAt = (l: number): Ranks => {
  const r: Ranks = { ...(rowA as NonNullable<typeof rowA>).ranks };
  for (const id of path.slice(0, Math.max(0, l - A.meta.level))) r[id] = (r[id] ?? 0) + 1;
  return r;
};
const comboA = (rowA as NonNullable<typeof rowA>).combo;
const comboB = { ...comboA, genes: (rowB as NonNullable<typeof rowB>).combo.genes };
console.log(`A: ${(rowA as NonNullable<typeof rowA>).label}\nB: ${(rowB as NonNullable<typeof rowB>).label}\n(the talents and demons of A; ${sessions} sessions per cell)`);
for (const model of models) {
  for (let l = level; l <= level + path.length; l++) {
    const params = { ...paramsOf({ ...DEFAULT_SETTINGS, level: l, mobs, policy }), ...(overrides as Partial<Params>), downrank_penalty_model: model } as Params;
    const run = (c: typeof comboA) => runCell({ variant: comboVariant(c), level: l, profile: A.meta.profile, params, mobs, ranks: ranksAt(l), rotation: buildRotation(c.genes, params) }, sessions, 777_000);
    const a = run(comboA);
    const b = run(comboB);
    const d = pairedDiff(a.raw, b.raw).killsPerHour;
    console.log(`penalty ${model.padEnd(7)} level ${l}: A ${a.metrics.killsPerHour.toFixed(1)} | B ${b.metrics.killsPerHour.toFixed(1)} | A minus B ${d.mean.toFixed(2)} (95% ${d.ci95[0].toFixed(2)}..${d.ci95[1].toFixed(2)}) ${d.significant ? 'significant' : 'noise'}`);
  }
}
