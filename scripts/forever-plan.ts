// `npm run forever:plan -- --discover reports/forever_discover_L40.json [--discover other.json ...] --level 40 [--to 59]
//   [--profile average] [--mobs 1] [--policy BEST_1MOB] [--weighting xp|equal] [--seed 1] [--workers N] [--max N per file] [--per-archetype N]
//   [--param key=value ...] [--quick] [--tune]
//   [--tune-fillers a,b] [--out path]`
// From one or more discovery results (`forever:discover --out`): the best build (or `--per-archetype` best) of every archetype of each file is
// completed to the last level, the paths are tested in the robustness scenarios, re-measured on fresh sessions and compared in time
// (paired, weighted); the report (Markdown and JSON, `--out` without extension) ends with the plan of the fastest path, which
// is also written as a custom build (`.build.json`, importable in the app).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { cpus } from 'node:os';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { pairedTimeGain } from '../src/forever/character';
import { planDefaults, planMismatches } from '../src/forever/plan-inputs';
import { archetypeLabel, archetypeOfRow } from '../src/forever/discover/archetype';
import { COMPLETE_FULL, COMPLETE_QUICK, completeBuilds, weightedKph, type CompletedBuild, type CompleteResult, type CompleteRunner, type CompleteTask } from '../src/forever/discover/complete';
import { comboVariant, QUICK_BUDGET, type DiscoverOptions, type DiscoverResult, type TopRow } from '../src/forever/discover/engine';
import { buildRotation } from '../src/forever/discover/space';
import { canonicalPicks, modelledKey } from '../src/forever/discover/talent-search';
import { planOfCompleted, planToMarkdown } from '../src/forever/plan-export';
import { evaluateRobustness, type RobustCandidate, type RobustResult } from '../src/forever/robust';
import { killsPerHour, runCell } from '../src/forever/runner';
import { pointsAtLevel, validatePicks, type Ranks } from '../src/forever/talents';
import { FILLERS, type FillerGene } from '../src/forever/rotation-genes';
import { TUNE_FULL, TUNE_QUICK, type TuneBudget, type TuneRunner } from '../src/forever/tune';
import { loadParams } from '../src/forever/data/load';
import type { Params } from '../src/forever/types';
import { DEFAULT_SETTINGS, paramsOf, POLICIES, POLICY_IDS, type Settings } from '../src/forever/web/api';
import { exportBuild } from '../src/forever/web/custom';
import { completedBuild, tuneCompleted } from '../src/forever/web/discover';
import { robustScenarios, ROBUST_FULL, ROBUST_QUICK } from '../src/forever/web/robust';
import { levelWeight, type Weighting } from '../src/forever/xp';

const args = process.argv.slice(2);
const all = (name: string): string[] => args.flatMap((x, i) => (x === `--${name}` && args[i + 1] && !args[i + 1]!.startsWith('--') ? [args[i + 1] as string] : []));
const arg = (name: string): string | undefined => all(name)[0];
const flag = (name: string): boolean => args.includes(`--${name}`);
const fail = (msg: string): never => {
  console.error(`forever:plan: ${msg}`);
  process.exit(1);
};
const int = (name: string, def: number, min: number, max: number): number => {
  const raw = arg(name);
  if (raw === undefined) return def;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min || n > max) fail(`--${name} must be an integer ${min}-${max}, got ${raw}`);
  return n;
};
const log = (msg: string): void => console.error(`[${new Date().toISOString().slice(11, 19)}] ${msg}`);

const files = all('discover');
if (files.length === 0) fail('--discover <result.json> is required (from forever:discover --out)');
// level, gear profile and pull size default to the ones of the first discovery, so a plan is made for what was searched
const results = files.map((f) => JSON.parse(readFileSync(f, 'utf8')) as DiscoverResult);
const searched = ((): ReturnType<typeof planDefaults> => {
  try {
    return planDefaults((results[0] as DiscoverResult).meta);
  } catch (e) {
    return fail(e instanceof Error ? e.message : String(e));
  }
})();
const level = int('level', searched.level, 10, 58);
const to = int('to', 59, level + 1, 59);
const mobs = int('mobs', searched.mobs, 1, 2) as 1 | 2;
const policy = arg('policy') ?? (mobs === 2 ? 'BEST_2MOB' : 'BEST_1MOB');
if (!(policy in POLICIES)) fail(`unknown --policy ${policy}; valid: ${POLICY_IDS.join(', ')}`);
const weighting = (arg('weighting') ?? 'xp') as Weighting;
if (weighting !== 'xp' && weighting !== 'equal') fail(`--weighting must be xp or equal, got ${weighting}`);
const seed = int('seed', 1, 0, 2 ** 31 - 1);
const quick = flag('quick');
// the fillers the rotation tuner may pick at each level (`--tune-fillers sb_r1`): without it every filler, so a build can leave its filler
const tuneFillers = arg('tune-fillers')?.split(',').map((x) => x.trim()).filter(Boolean);
for (const f of tuneFillers ?? []) if (!(FILLERS as readonly string[]).includes(f)) fail(`unknown filler ${f} in --tune-fillers; valid: ${FILLERS.join(', ')}`);
if (tuneFillers && !flag('tune')) fail('--tune-fillers needs --tune');
const tuneBudget: TuneBudget = { ...(quick ? TUNE_QUICK : TUNE_FULL), ...(tuneFillers ? { fillers: tuneFillers as FillerGene[] } : {}) };
const workers = int('workers', cpus().length, 1, 256);
const settings: Settings = { ...DEFAULT_SETTINGS, level, profile: arg('profile') ?? searched.profile, mobs, policy, seed };
// measured values of the model's assumptions (`--param mob_hp_mult=1.3`), applied to the base and to every robustness scenario
const defaults = loadParams();
const overrides: Record<string, unknown> = {};
for (const kv of all('param')) {
  const [k, v] = kv.split('=');
  if (!k || v === undefined) fail(`--param needs key=value, got ${kv}`);
  if (!(k! in defaults)) fail(`unknown param ${k}; valid: ${Object.keys(defaults).sort().join(', ')}`);
  overrides[k!] = v === 'true' ? true : v === 'false' ? false : Number.isNaN(Number(v)) ? v : Number(v);
}
const params: Params = { ...paramsOf(settings), ...(overrides as Partial<Params>) };
const profile = settings.profile;
// where the plan is not what the discovery ran on (e.g. another Life Tap policy): said in the report, so a plan is never silently inconsistent
const notes = files.flatMap((f, i) => planMismatches((results[i] as DiscoverResult).meta, { level, profile, mobs, params }).map((m) => `${basename(f)}: ${m}`));
for (const n of notes) console.error(`forever:plan: uwaga: ${n}`);

// ---- the candidates: the best row of every archetype of each file (numbers of different files come from different assumptions, so
// they are never compared with each other), the same build once --------------------------------------------------------------
for (const [i, r] of results.entries()) if (r.meta.level !== level) fail(`${files[i]} is a discovery for level ${r.meta.level}, not ${level}`);
interface Cand { rank: number; label: string; source: string; row: TopRow }
const perFile = int('max', 6, 1, 50);
// rows of one archetype a file may give (`--per-archetype 3`): where one archetype leads by far, its next rows (other talents,
// other effect floors) are the real rivals of its best one over the whole path
const perArchetype = int('per-archetype', 1, 1, 20);
const seen = new Set<string>();
const best = new Map<string, TopRow>();
const cands: Cand[] = [];
let rows = 0;
const byKphDesc = (a: TopRow, b: TopRow): number => b.metrics.killsPerHour - a.metrics.killsPerHour;
for (const [fi, r] of results.entries()) {
  const own = new Map<string, TopRow[]>();
  for (const row of [...r.top, ...(r.otherArchetypes ?? [])]) {
    rows++;
    const a = archetypeOfRow(row);
    own.set(a, [...(own.get(a) ?? []), row]);
  }
  // stable sorts: on a tie the row listed first wins, as before
  for (const list of own.values()) list.sort(byKphDesc);
  if (fi === 0) for (const [a, list] of own) best.set(a, list[0] as TopRow);
  let taken = 0;
  for (const row of [...own.values()].flatMap((list) => list.slice(0, perArchetype)).sort(byKphDesc)) {
    const key = `${row.combo.id}#${modelledKey(row.ranks)}`;
    if (taken >= perFile || seen.has(key)) continue;
    seen.add(key);
    taken++;
    cands.push({ rank: cands.length + 1, label: row.label, source: basename(files[fi] as string), row });
  }
}
log(`${rows} rows in ${files.length} file(s); ${cands.length} candidates: ${cands.map((c) => `#${c.rank} ${archetypeLabel(archetypeOfRow(c.row))}`).join('; ')}`);

// ---- worker pool ---------------------------------------------------------------------------------------------------
const here = dirname(fileURLToPath(import.meta.url));
const options: DiscoverOptions = { level, profile, mobs, seed, perk: 0, params, top: 20, budget: QUICK_BUDGET };
const pool_ = Array.from({ length: workers }, () => new Worker(resolve(here, 'forever-plan-worker.ts'), { workerData: options, execArgv: ['--import', 'tsx'] }));
const runner = <T, R>(tasks: T[], onDone: (r: R) => void): Promise<R[]> =>
  new Promise((done, reject) => {
    const out: R[] = new Array(tasks.length);
    let next = 0;
    let finished = 0;
    if (tasks.length === 0) return done(out);
    const feed = (w: Worker): void => {
      if (next < tasks.length) {
        w.postMessage({ i: next, task: tasks[next] });
        next++;
      }
    };
    for (const w of pool_) {
      w.removeAllListeners('message').removeAllListeners('error');
      w.on('error', reject);
      w.on('message', (m: { i: number; result: R }) => {
        out[m.i] = m.result;
        finished++;
        onDone(m.result);
        if (finished === tasks.length) done(out);
        else feed(w);
      });
      feed(w);
    }
  });
const completeRun = runner as unknown as CompleteRunner;
let lastPaint = 0;
const progress = (what: string) => (stage: string, done: number, total: number): void => {
  const now = Date.now();
  if (now - lastPaint < 15000 && done < total) return;
  lastPaint = now;
  log(`${what} ${stage}: ${done}/${total}`);
};

// ---- completion, rotation per level, robustness ----------------------------------------------------------------------
log(`completing to level ${to} (${weighting} weights, ${quick ? 'quick' : 'full'} budget)`);
let completed: CompletedBuild[] = await completeBuilds(
  cands.map((c) => ({ rank: c.rank, label: c.label, combo: c.row.combo, ranks: c.row.ranks })),
  { fromLevel: level, toLevel: to, profile, mobs, params, seed, weighting },
  quick ? COMPLETE_QUICK : COMPLETE_FULL,
  completeRun,
  progress('complete'),
);
if (flag('tune')) {
  log('rotation per level');
  completed = await tuneCompleted(completed, { profile, mobs, params, seed }, tuneBudget, runner as unknown as TuneRunner, (stage, done, total) => progress('tune')(stage, done, total));
}
log('robustness');
const robustCandidates: RobustCandidate[] = completed.map((c) => ({ id: String(c.rank), label: c.label, ctx: { combo: c.combo, baseRanks: c.baseRanks, fromLevel: c.fromLevel, toLevel: c.toLevel, profile, mobs, params, sessions: 1, seed, weighting }, path: c.path }));
const robust: RobustResult = await evaluateRobustness(robustCandidates, robustScenarios(settings, overrides as Partial<Params>), { sessions: quick ? ROBUST_QUICK.sessions : ROBUST_FULL.sessions, seed }, completeRun, (d, t) => progress('robust')('cells', d, t));
for (const w of pool_) void w.terminate();

// ---- verification on fresh sessions, in this process -------------------------------------------------------------------
const VERIFY_SEED = seed + 424_242;
const sessions = quick ? 20 : 80;
const early = Math.min(to, level + 5);
log(`verifying on fresh sessions (${sessions} per level, levels ${level}-${to})`);
interface Verified { c: CompletedBuild; kph: Record<number, number>; timeAll: number[]; timeEarly: number[] }
const add = (r: Ranks, id: string): Ranks => ({ ...r, [id]: (r[id] ?? 0) + 1 });
const verified: Verified[] = completed.map((c) => {
  let ranks: Ranks = { ...c.baseRanks };
  const timeAll = Array.from({ length: sessions }, () => 0);
  const timeEarly = Array.from({ length: sessions }, () => 0);
  const kph: Record<number, number> = {};
  for (let L = level; L <= to; L++) {
    if (L > level) ranks = add(ranks, c.path[L - level - 1] as string);
    const cell = runCell({ variant: comboVariant(c.combo), level: L, profile, params, mobs, ranks, rotation: buildRotation(c.combo.genes, params) }, sessions, VERIFY_SEED);
    kph[L] = cell.metrics.killsPerHour;
    cell.raw.forEach((s, i) => {
      const t = levelWeight(L, weighting) / Math.max(killsPerHour(s.kills, s.totalSec), 1e-9);
      timeAll[i] = (timeAll[i] as number) + t;
      if (L <= early) timeEarly[i] = (timeEarly[i] as number) + t;
    });
  }
  return { c, kph, timeAll, timeEarly };
});
const mean = (xs: readonly number[]): number => xs.reduce((a, x) => a + x, 0) / Math.max(1, xs.length);
verified.sort((a, b) => mean(a.timeAll) - mean(b.timeAll));
const bestV = verified[0] as Verified;
// the fastest path of the first levels is not always the fastest of the whole way, so each window has its own best
const bestE = [...verified].sort((a, b) => mean(a.timeEarly) - mean(b.timeEarly))[0] as Verified;
const levelsKph = (v: Verified, from: number, upTo: number): number[] => Array.from({ length: upTo - from + 1 }, (_, i) => v.kph[from + i] as number);

// ---- report --------------------------------------------------------------------------------------------------------
const f1 = (x: number): string => x.toFixed(1);
const out: string[] = [];
out.push(`# Build na levele ${level}-${to}`, '');
out.push(`Ustawienia: profil ${profile}, ${mobs} ${mobs === 1 ? 'mob' : 'moby'} na pull, polityka ${POLICIES[policy]?.label}, waga levelów: ${weighting === 'xp' ? 'XP do następnego levelu' : 'równa'}, ziarno ${seed}. Rotacja po levelach z tunera: ${flag('tune') ? `policzona${tuneFillers ? ` (tylko fillery: ${tuneFillers.join(', ')})` : ''}` : 'nie liczona'}.${Object.keys(overrides).length > 0 ? ` Podstawione wartości założeń: ${Object.entries(overrides).map(([k, v]) => `${k}=${String(v)}`).join(', ')}.` : ''}`, '');
if (notes.length > 0) out.push('## Uwagi o danych', '', 'Plan liczy na ustawieniach z góry tego raportu. W tych miejscach wyniki szukania były policzone na innych (to zamierzone, gdy łączysz pliki liczone przy różnych założeniach):', '', ...notes.map((n) => `- ${n}`), '');
out.push(`## Najlepszy build każdego archetypu na levelu ${level} (szukanie, plik ${basename(files[0] as string)})`, '');
out.push('Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).', '');
out.push('| Archetyp | Build | kills/h | Luka | Punkty bez efektu |', '|---|---|---|---|---|');
const byKph = [...best.entries()].sort((a, b) => b[1].metrics.killsPerHour - a[1].metrics.killsPerHour);
const topKph = (byKph[0]?.[1].metrics.killsPerHour ?? 1) || 1;
for (const [a, row] of byKph) out.push(`| ${archetypeLabel(a)} | ${row.label} | ${f1(row.metrics.killsPerHour)} | ${f1((100 * (row.metrics.killsPerHour - topKph)) / topKph)}% | ${row.freePoints} |`);
out.push('', '## Kandydaci i czas całej drogi (świeże sesje)', '');
out.push(`Czas = suma waga/kills/h po levelach ${level}-${to} (poziom ${level} to build po wyborze talentów na ${level}), ${sessions} sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele ${level}-${early}, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.`, '');
out.push(`| # | Plik | Archetyp | Build | kills/h L${level + 1}-${to} (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele ${level}-${early}) |`, '|---|---|---|---|---|---|---|---|---|');
for (const v of verified) {
  const fresh = weightedKph(levelsKph(v, level + 1, to), level + 1, weighting);
  const gapPct = (100 * (fresh / v.c.avgKph - 1)).toFixed(1);
  const longer = (a: readonly number[], b: readonly number[]): string => {
    const g = pairedTimeGain(a, b);
    return `+${f1(Math.max(0, g.gainPct))}% ${g.significant ? '✓' : '~'}`;
  };
  const all = v === bestV ? 'najlepsza' : longer(v.timeAll, bestV.timeAll);
  const earlyG = v === bestE ? 'najlepsza' : longer(v.timeEarly, bestE.timeEarly);
  out.push(`| ${v.c.rank} | ${cands[v.c.rank - 1]?.source ?? ''} | ${archetypeLabel(archetypeOfRow({ ranks: v.c.baseRanks, combo: v.c.combo }))} | ${v.c.label} | ${f1(v.c.avgKph)} | ${f1(fresh)} | ${gapPct}% | ${all} | ${earlyG} |`);
}
out.push('', '## Odporność na założenia modelu', '');
out.push(`Żal = strata % względem najlepszej drogi w scenariuszu, ${robust.scenarios.length} scenariuszy, ${quick ? ROBUST_QUICK.sessions : ROBUST_FULL.sessions} sesji na komórkę. Różnice poniżej około 1% to szum.`, '');
out.push('Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.', '');
out.push('| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |', '|---|---|---|---|---|---|');
const noPolicy = (r: (typeof robust.rows)[number]): number => {
  const xs = r.regretPct.filter((_, i) => !(robust.scenarios[i] as { id: string }).id.startsWith('policy-'));
  return xs.length > 0 ? xs.reduce((a, x) => a + x, 0) / xs.length : 0;
};
for (const r of robust.rows) out.push(`| ${r.id} | ${f1(r.meanRegretPct)}% | ${f1(noPolicy(r))}% | ${f1(r.maxRegretPct)}% | ${r.wins}/${robust.scenarios.length} | ${robust.scenarios.find((s) => s.id === r.worstScenario)?.label ?? '-'} |`);
out.push('', '<details><summary>Wyniki w scenariuszach (kills/h)</summary>', '', `| Scenariusz | ${robust.rows.map((r) => `#${r.id}`).join(' | ')} |`, `|---|${robust.rows.map(() => '---').join('|')}|`);
robust.scenarios.forEach((s, si) => out.push(`| ${s.label} | ${robust.rows.map((r) => f1(r.kph[si] as number)).join(' | ')} |`));
out.push('', '</details>', '');
out.push('## Kontrole', '');
for (const v of verified) {
  const check = validatePicks([...canonicalPicks(v.c.baseRanks), ...v.c.path]);
  const points = check.ok ? Object.values(check.ranks).reduce((a, n) => a + n, 0) : 0;
  out.push(`- #${v.c.rank}: talenty ${check.ok ? 'legalne' : `NIELEGALNE (${check.errors[0]})`}, ${points} punktów na levelu ${to} (oczekiwane ${pointsAtLevel(to)}), droga ${v.c.path.length} punktów.`);
}
out.push('', '## Plan najszybszej drogi', '', planToMarkdown(planOfCompleted(bestV.c)));
const text = out.join('\n') + '\n';
const base = arg('out');
if (base) {
  mkdirSync(dirname(resolve(base)), { recursive: true });
  writeFileSync(`${resolve(base)}.md`, text);
  writeFileSync(`${resolve(base)}.json`, JSON.stringify({ settings, weighting, completed, robust, verified: verified.map((v) => ({ rank: v.c.rank, kph: v.kph, meanTime: mean(v.timeAll) })) }, null, 2) + '\n');
  // the fastest path as a custom build: paste it into "Własny build" (Importuj jako nowy)
  writeFileSync(`${resolve(base)}.build.json`, exportBuild(completedBuild(bestV.c, [])) + '\n');
  log(`written ${resolve(base)}.md, .json and .build.json`);
}
console.log(text);
