// `npm run forever:discover -- --level 40 [--profile average] [--mobs 1] [--seed 1] [--perk 0] [--top 20]
//   [--policy ID] [--fillers a,b] [--pets a,b] [--require talent[:rank],...] [--out path] [--param key=value ...] [--quick] [--workers N] [--screen-sessions N] [--search-sessions N]
//   [--final-sessions N] [--keep N] [--mix-bases N] [--mix-keep N] [--state path] [--fresh]`
// Searches talents × generated rotations × pet setups for one level and writes
// reports/forever_discover_L<level>.md and .json (resumable: the state file is saved as it goes).
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { loadParams } from '../src/forever/data/load';
import { DEFAULT_BUDGET, discover, QUICK_BUDGET, runTask, stateHash, type DiscoverOptions, type DiscoverState, type Runner, type Task, type TaskResult } from '../src/forever/discover/engine';
import { renderDiscoverReport, toJson } from '../src/forever/discover/report';
import { enumerateCombos } from '../src/forever/discover/space';
import { FILLERS, type FillerGene } from '../src/forever/rotation-genes';
import type { SpaceFilter } from '../src/forever/discover/space';
import { TALENT_BY_ID, type Ranks } from '../src/forever/talents';
import type { Params, PetKind } from '../src/forever/types';
import { POLICIES, POLICY_IDS } from '../src/forever/web/api';

const args = process.argv.slice(2);
const all = (name: string): string[] => args.flatMap((x, i) => (x === `--${name}` && args[i + 1] && !args[i + 1]!.startsWith('--') ? [args[i + 1] as string] : []));
const arg = (name: string): string | undefined => all(name)[0];
const flag = (name: string): boolean => args.includes(`--${name}`);
const fail = (msg: string): never => {
  console.error(`forever:discover: ${msg}`);
  process.exit(1);
};
const int = (name: string, def: number, min: number, max: number): number => {
  const raw = arg(name);
  if (raw === undefined) return def;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min || n > max) fail(`--${name} must be an integer ${min}-${max}, got ${raw}`);
  return n;
};

if (arg('level') === undefined) fail('--level is required (10-60), e.g. --level 40');
const level = int('level', 40, 10, 60);
const defaults = loadParams();
// the Life Tap policy of the app (`--policy BEST_2MOB`), so the CLI computes what the app computes; explicit --param values come after it
const policy = arg('policy');
if (policy !== undefined && !(policy in POLICIES)) fail(`unknown --policy ${policy}; valid: ${POLICY_IDS.join(', ')}`);
const overrides: Record<string, unknown> = { ...(policy ? POLICIES[policy]?.params : {}) };
for (const kv of all('param')) {
  const [k, v] = kv.split('=');
  if (!k || v === undefined) fail(`--param needs key=value, got ${kv}`);
  if (!(k! in defaults)) fail(`unknown param ${k}; valid: ${Object.keys(defaults).sort().join(', ')}`);
  overrides[k!] = v === 'true' ? true : v === 'false' ? false : Number.isNaN(Number(v)) ? v : Number(v);
}
// a narrower space: only these fillers and/or these demons (`none` = no demon), e.g. `--fillers sb_r1 --pets imp,voidwalker`
const listOf = (name: string): string[] | undefined => arg(name)?.split(',').map((x) => x.trim()).filter(Boolean);
const fillers = listOf('fillers');
for (const f of fillers ?? []) if (!(FILLERS as readonly string[]).includes(f)) fail(`unknown filler ${f}; valid: ${FILLERS.join(', ')}`);
const pets = listOf('pets');
const PETS = ['imp', 'voidwalker', 'succubus', 'felhunter', 'none'];
for (const p of pets ?? []) if (!PETS.includes(p)) fail(`unknown pet ${p}; valid: ${PETS.join(', ')}`);
// talents every build keeps (`--require wrack` or `--require wrack:1,siphon_life:1`): e.g. only Wrack builds, where a Wrack filler could fall back to Drain Life
const requiredTalents: Ranks = {};
for (const item of listOf('require') ?? []) {
  const [id = '', rank = '1'] = item.split(':');
  const max = TALENT_BY_ID.get(id)?.maxRank;
  if (max === undefined) fail(`unknown talent ${id} in --require`);
  const n = Number(rank);
  if (!Number.isInteger(n) || n < 1 || n > (max ?? 0)) fail(`--require ${id}: rank must be 1-${max}, got ${rank}`);
  requiredTalents[id] = n;
}
const required = Object.keys(requiredTalents).length > 0;
const space: SpaceFilter | undefined =
  fillers || pets || required
    ? { ...(fillers ? { fillers: fillers as FillerGene[] } : {}), ...(pets ? { pets: pets.map((p) => (p === 'none' ? null : (p as PetKind))) } : {}), ...(required ? { require: requiredTalents } : {}) }
    : undefined;
const quick = flag('quick');
const base = quick ? QUICK_BUDGET : DEFAULT_BUDGET;
const budget = {
  ...base,
  screen: { ...base.screen, sessions: int('screen-sessions', base.screen.sessions, 1, 1000) },
  search: { ...base.search, sessions: int('search-sessions', base.search.sessions, 1, 1000) },
  keep: int('keep', base.keep, 1, 100000),
  mixBases: int('mix-bases', base.mixBases, 0, 1000),
  mixKeep: int('mix-keep', base.mixKeep, 1, 100000),
  finalSessions: int('final-sessions', base.finalSessions, 2, 10000),
};
const options: DiscoverOptions = {
  level,
  profile: arg('profile') ?? 'average',
  mobs: int('mobs', 1, 1, 3) as 1 | 2 | 3,
  seed: int('seed', 1, 0, 2 ** 31 - 1),
  perk: int('perk', 0, 0, 10),
  params: loadParams(overrides as Partial<Params>),
  top: int('top', 20, 1, 200),
  budget,
  ...(space ? { space } : {}),
};
const workers = int('workers', cpus().length, 1, 256);
const suffix = quick ? '_quick' : '';
const outBase = resolve(arg('out') ?? `reports/forever_discover_L${level}${suffix}`);
const statePath = resolve(arg('state') ?? `reports/.forever_discover_L${level}${suffix}.state.json`);

// ---- worker pool --------------------------------------------------------------------------------
const here = dirname(fileURLToPath(import.meta.url));
const pool: Worker[] = Array.from({ length: workers }, () => new Worker(resolve(here, 'forever-discover-worker.ts'), { workerData: options, execArgv: ['--import', 'tsx'] }));
const runner: Runner = (tasks, onDone) =>
  new Promise((done, reject) => {
    const out: TaskResult[] = new Array(tasks.length);
    let next = 0;
    let finished = 0;
    if (tasks.length === 0) return done(out);
    const feed = (w: Worker): void => {
      if (next < tasks.length) {
        w.postMessage({ i: next, task: tasks[next] as Task });
        next++;
      }
    };
    for (const w of pool) {
      w.removeAllListeners('message').removeAllListeners('error');
      w.on('error', reject);
      w.on('message', (m: { i: number; result: TaskResult }) => {
        out[m.i] = m.result;
        finished++;
        onDone(m.result);
        if (finished === tasks.length) done(out);
        else feed(w);
      });
      feed(w);
    }
  });

// ---- state, progress ----------------------------------------------------------------------------
let state: DiscoverState | undefined;
if (!flag('fresh') && existsSync(statePath)) {
  try {
    const s = JSON.parse(readFileSync(statePath, 'utf8')) as DiscoverState;
    if (s.hash === stateHash(options)) {
      state = s;
      console.error(`resumed: ${Object.keys(s.screen).length} screen results, ${Object.keys(s.search).length} search results from ${statePath}`);
    } else console.error('the saved state is from other data or settings: starting over');
  } catch {
    console.error(`could not read ${statePath}: starting over`);
  }
}
const save = (s: DiscoverState): void => {
  mkdirSync(dirname(statePath), { recursive: true });
  writeFileSync(`${statePath}.tmp`, JSON.stringify(s));
  renameSync(`${statePath}.tmp`, statePath);
};

const combos = enumerateCombos(level, options.space);
{
  // rough estimate from screen tasks timed here (after one warm-up task)
  const sample = (k: number): Task => ({ kind: 'search', stage: 'screen', combo: combos[Math.floor((combos.length * k) / 7)]! });
  runTask(options, sample(0));
  const t0 = performance.now();
  for (let k = 1; k <= 6; k++) runTask(options, sample(k));
  const one = (performance.now() - t0) / 1000 / 6;
  const perEval = one / budget.screen.evals / budget.screen.sessions;
  const screenSec = (one * combos.length) / workers;
  const searchSec = (perEval * budget.search.evals * budget.search.sessions * (budget.keep + 9 * budget.perFamilyMin)) / workers;
  // mixing: ~45 neighbours per base screened, the best `mixKeep` searched, in two rounds
  const mixBases = budget.mixBases + Math.ceil(budget.mixBases / 3);
  const mixSec = budget.mixBases > 0 ? (one * 45 * mixBases + perEval * budget.search.evals * budget.search.sessions * 2 * budget.mixKeep) / workers : 0;
  console.error(`level ${level}: ${combos.length} combinations, ${workers} workers; estimate ~${Math.round((screenSec + searchSec + mixSec) / 60)} min (screen ~${Math.round(screenSec / 60)}, search ~${Math.round(searchSec / 60)}, mixing ~${Math.round(mixSec / 60)})`);
}
const started = Date.now();
let last = { stage: '', at: 0 };
const progress = (stage: string, done: number, total: number): void => {
  const now = Date.now();
  if (stage === last.stage && now - last.at < 10000 && done < total) return;
  if (stage !== last.stage) stageStart = { at: now, done };
  last = { stage, at: now };
  const rate = (done - stageStart.done) / Math.max(1, (now - stageStart.at) / 1000);
  const eta = rate > 0 ? Math.round((total - done) / rate / 60) : NaN;
  console.error(`[${new Date(now).toISOString().slice(11, 19)}] ${stage}: ${done}/${total}${Number.isFinite(eta) && done < total ? `, ~${eta} min left` : ''}`);
};
let stageStart = { at: started, done: 0 };

const result = await discover(options, runner, { state, save, progress });
const runSec = (Date.now() - started) / 1000;
mkdirSync(dirname(outBase), { recursive: true });
writeFileSync(`${outBase}.md`, renderDiscoverReport(result, runSec) + '\n');
writeFileSync(`${outBase}.json`, toJson(result) + '\n');
console.error(`wrote ${outBase}.md and ${outBase}.json (${Math.round(runSec / 60)} min)`);
await Promise.all(pool.map((w) => w.terminate()));
