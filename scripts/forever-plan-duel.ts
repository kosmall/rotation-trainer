// `npx tsx scripts/forever-plan-duel.ts --plan a.json --plan b.json [--candidates 3] [--sessions 400] [--robust-sessions 40] [--seed 900000]
//   [--rotation tuned|own|both] [--out path]`
// Head to head of `forever:plan` results (`--out` .json of each plan). The paths of each plan are played the way the app plays the exported
// build (talent path, demons, the tuner's rotation rules; `--rotation own` without the rules, `both` each path both ways, as two
// candidates), all on the same sessions at every level of the plans. Per plan file the fastest of
// its first `--candidates` paths (by the plan's own verification) wins; the winners of the first two files are then compared per level and over
// the whole path (paired per session, time = Σ level weight / kills per hour, the plan's weighting), and again in the robustness scenarios of
// the plan (`robustScenarios`). Writes `<out>.md` and each winner as `<out>.<file number>.build.json` (importable in "Własny build").
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { customVariant, type BuildVariant, type CustomBuildData } from '../src/forever/builds';
import { pairedTimeGain } from '../src/forever/character';
import type { CompletedBuild } from '../src/forever/discover/complete';
import { pairedDiff } from '../src/forever/duel';
import { planOfCompleted, planToMarkdown } from '../src/forever/plan-export';
import { aggregate, killsPerHour, runCell, type CellMetrics, type SessionResult } from '../src/forever/runner';
import type { Params } from '../src/forever/types';
import { paramsOf, POLICIES, type Settings } from '../src/forever/web/api';
import { exportBuild } from '../src/forever/web/custom';
import { completedBuild } from '../src/forever/web/discover';
import { robustScenarios } from '../src/forever/web/robust';
import { levelWeight, type Weighting } from '../src/forever/xp';

const args = process.argv.slice(2);
const all = (name: string): string[] => args.flatMap((x, i) => (x === `--${name}` && args[i + 1] && !args[i + 1]!.startsWith('--') ? [args[i + 1] as string] : []));
const arg = (name: string): string | undefined => all(name)[0];
const fail = (msg: string): never => {
  console.error(`forever:plan-duel: ${msg}`);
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

interface PlanFile {
  settings: Settings;
  weighting: Weighting;
  completed: CompletedBuild[];
  verified: { rank: number; kph: Record<string, number>; meanTime: number }[];
}
const files = all('plan');
if (files.length < 2) fail('give at least two --plan <plan.json> (from forever:plan --out)');
const plans = files.map((f) => JSON.parse(readFileSync(f, 'utf8')) as PlanFile);
const first = plans[0] as PlanFile;
const settings = first.settings;
const weighting = first.weighting;
const fromLevel = (first.completed[0] as CompletedBuild).fromLevel;
const toLevel = (first.completed[0] as CompletedBuild).toLevel;
const same = (p: PlanFile): string[] => {
  const s = p.settings;
  const c = p.completed[0] as CompletedBuild;
  const out: string[] = [];
  for (const k of ['profile', 'mobs', 'policy', 'spellstone', 'eureka'] as const) if (s[k] !== settings[k]) out.push(`${k} ${String(s[k])} (first plan: ${String(settings[k])})`);
  if (p.weighting !== weighting) out.push(`weighting ${p.weighting} (first plan: ${weighting})`);
  if (c.fromLevel !== fromLevel || c.toLevel !== toLevel) out.push(`levels ${c.fromLevel}-${c.toLevel} (first plan: ${fromLevel}-${toLevel})`);
  return out;
};
for (const [i, p] of plans.entries()) {
  const d = same(p);
  if (d.length > 0) fail(`${files[i]} was planned on other settings: ${d.join(', ')}`);
}
const K = int('candidates', 3, 1, 20);
const sessions = int('sessions', 400, 2, 10000);
const robustSessions = int('robust-sessions', 40, 2, 10000);
const seed = int('seed', 900_000, 0, 2 ** 31 - 1);
const params: Params = paramsOf(settings);
// the rotation a path is played with: the tuner's rules (as exported), the build's own genes at every level, or each path both ways
const rotationMode = arg('rotation') ?? 'tuned';
if (rotationMode !== 'tuned' && rotationMode !== 'own' && rotationMode !== 'both') fail(`--rotation must be tuned, own or both, got ${rotationMode}`);
const levels = Array.from({ length: toLevel - fromLevel + 1 }, (_, i) => fromLevel + i);

// ---- the candidates as the app plays them --------------------------------------------------------------------------
/** `c` is the path as played: without its tuner plan when `own` (the rules dropped). */
interface Cand { file: number; c: CompletedBuild; own: boolean; data: CustomBuildData; variant: BuildVariant; raw: Map<number, SessionResult[]>; time: number[] }
const names: string[] = [];
const cands: Cand[] = [];
for (const [fi, p] of plans.entries()) {
  const order = [...p.verified].sort((a, b) => a.meanTime - b.meanTime).slice(0, K);
  for (const v of order) {
    const found = p.completed.find((x) => x.rank === v.rank);
    if (!found) fail(`${files[fi]}: no completed build #${v.rank}`);
    const c = found as CompletedBuild;
    // a path without rules plays the same both ways: once
    const hasRules = (c.tune?.rules.length ?? 0) > 0;
    const versions = rotationMode === 'both' ? (hasRules ? [false, true] : [false]) : [rotationMode === 'own' && hasRules];
    for (const own of versions) {
      const played: CompletedBuild = own ? { ...c, tune: undefined } : c;
      const data = completedBuild(played, names);
      names.push(data.name);
      cands.push({ file: fi, c: played, own, data, variant: customVariant(data), raw: new Map(), time: [] });
    }
  }
}
const nameOf = (x: Cand): string => `${basename(files[x.file] as string, '.json')} #${x.c.rank}${x.own ? ' (bez reguł tunera)' : ''}`;
const sessionTimes = (raw: Map<number, SessionResult[]>, n: number): number[] =>
  Array.from({ length: n }, (_, i) => levels.reduce((t, L) => t + levelWeight(L, weighting) / Math.max(killsPerHour((raw.get(L) as SessionResult[])[i]!.kills, (raw.get(L) as SessionResult[])[i]!.totalSec), 1e-9), 0));
const mean = (xs: readonly number[]): number => xs.reduce((a, x) => a + x, 0) / Math.max(1, xs.length);
log(`${cands.length} paths from ${files.length} plans, levels ${fromLevel}-${toLevel}, ${sessions} sessions per level`);
for (const [ci, x] of cands.entries()) {
  for (const L of levels) x.raw.set(L, runCell({ variant: x.variant, level: L, profile: settings.profile, params, mobs: settings.mobs }, sessions, seed).raw);
  x.time = sessionTimes(x.raw, sessions);
  log(`path ${ci + 1}/${cands.length} (${nameOf(x)}): mean time ${mean(x.time).toFixed(4)}`);
}
const winners = plans.map((_, fi) => cands.filter((x) => x.file === fi).sort((a, b) => mean(a.time) - mean(b.time))[0] as Cand);
const metricsOf = (x: Cand, L: number): CellMetrics => aggregate({ variant: x.variant, level: L, profile: settings.profile, params, mobs: settings.mobs }, x.raw.get(L) as SessionResult[]);

// ---- robustness: the two winners in every scenario -----------------------------------------------------------------
const [A, B] = winners as [Cand, Cand];
const scenarios = robustScenarios(settings);
log(`robustness: ${scenarios.length} scenarios, ${robustSessions} sessions per level`);
const robust = scenarios.map((s) => {
  const timeOf = (x: Cand): number[] => {
    const raw = new Map<number, SessionResult[]>();
    for (const L of levels) raw.set(L, runCell({ variant: x.variant, level: L, profile: s.profile, params: s.params, mobs: s.mobs }, robustSessions, seed + 1_000_000).raw);
    return sessionTimes(raw, robustSessions);
  };
  const ta = timeOf(A);
  const tb = timeOf(B);
  return { s, g: pairedTimeGain(ta, tb) };
});

// ---- report --------------------------------------------------------------------------------------------------------
const f1 = (x: number): string => x.toFixed(1);
const f2 = (x: number): string => x.toFixed(2);
const sign = (x: number, d = 1): string => `${x >= 0 ? '+' : ''}${x.toFixed(d)}`;
const out: string[] = [];
out.push(`# Pojedynek planów: levele ${fromLevel}-${toLevel}`, '');
out.push(`Ustawienia: profil ${settings.profile}, ${settings.mobs} ${settings.mobs === 1 ? 'mob' : 'moby'} na pull, polityka ${POLICIES[settings.policy]?.label ?? settings.policy}, waga levelów: ${weighting === 'xp' ? 'XP do następnego levelu' : 'równa'}. ${sessions} sesji na level i build, te same ziarna dla wszystkich (od ${seed + 1}), spoza szukania i weryfikacji planów. Buildy grane tak jak eksportowany build w aplikacji: talenty z drogi planu, pety, ${rotationMode === 'tuned' ? 'rotacja z regułami tunera' : rotationMode === 'own' ? 'własna rotacja buildu na każdym levelu (bez reguł tunera)' : 'rotacja z regułami tunera albo bez nich (droga z regułami gra w obu wersjach, jako dwóch kandydatów)'}.`, '');
const mid = Math.round((fromLevel + toLevel) / 2);
out.push('## Kandydaci', '', `Z każdego planu do ${K} najszybszych dróg (wg weryfikacji planu). Czas = suma waga/kills/h po levelach ${fromLevel}-${toLevel}; „Dłużej" = względem najszybszej drogi swojego pliku, sparowane po sesjach (✓ = istotne, 95%).`, '');
out.push(`| Plik | # | Build | kills/h L${fromLevel} | L${mid} | L${toLevel} | Reguły tunera | Dłużej niż najlepsza z pliku |`, '|---|---|---|---|---|---|---|---|');
for (const x of cands) {
  const w = winners[x.file] as Cand;
  const g = x === w ? 'najlepsza' : (() => {
    const r = pairedTimeGain(x.time, w.time);
    return `+${f1(Math.max(0, r.gainPct))}% ${r.significant ? '✓' : '~'}`;
  })();
  out.push(`| ${basename(files[x.file] as string, '.json')} | ${x.c.rank}${x.own ? ' (bez reguł)' : ''} | ${x.c.label} | ${f1(metricsOf(x, fromLevel).killsPerHour)} | ${f1(metricsOf(x, mid).killsPerHour)} | ${f1(metricsOf(x, toLevel).killsPerHour)} | ${x.data.rules?.length ?? 0} | ${g} |`);
}
const whole = pairedTimeGain(A.time, B.time);
const faster = whole.gainPct < 0 ? A : B;
const pct = Math.abs(whole.gainPct);
out.push('', `## Zwycięzcy: ${nameOf(A)} kontra ${nameOf(B)}`, '');
out.push(`**Cała droga ${fromLevel}-${toLevel}:** ${whole.significant ? `szybciej przechodzi ją **${nameOf(faster)}**, o ${f1(pct)}% krócej` : `różnica ${f1(pct)}% mieści się w szumie (nieistotna)`} (sparowane po ${sessions} sesjach na level, ważone XP).`, '');
out.push(`Kolumny „A" to ${nameOf(A)} (${A.c.label}), „B" to ${nameOf(B)} (${B.c.label}). Różnica kills/h = A − B z przedziałem 95% (sparowane po sesjach). HP/zab. jak w tabeli rankingu: strata HP postaci na zabicie jest ujemna.`, '');
out.push('| Level | kills/h A | kills/h B | A − B (95%) | TTK s A / B | Mana/zab. A / B | HP/zab. A / B | Przestój A / B | Zgony/h A / B | Zgony peta/h A / B |', '|---|---|---|---|---|---|---|---|---|---|');
for (const L of levels) {
  const ma = metricsOf(A, L);
  const mb = metricsOf(B, L);
  const d = pairedDiff(A.raw.get(L) as SessionResult[], B.raw.get(L) as SessionResult[]).killsPerHour;
  out.push(`| ${L} | ${f1(ma.killsPerHour)} | ${f1(mb.killsPerHour)} | ${sign(d.mean)} (${sign(d.ci95[0])}…${sign(d.ci95[1])})${d.significant ? '' : ' ≈'} | ${f1(ma.ttkMean)} / ${f1(mb.ttkMean)} | ${f1(ma.manaPerKill)} / ${f1(mb.manaPerKill)} | ${f1(-ma.hpPerKill)} / ${f1(-mb.hpPerKill)} | ${f1(100 * ma.downtimeShare)}% / ${f1(100 * mb.downtimeShare)}% | ${f2(ma.deathsPerHour)} / ${f2(mb.deathsPerHour)} | ${f2(ma.petDeathsPerHour)} / ${f2(mb.petDeathsPerHour)} |`);
}
out.push('', '„≈" = różnica nieistotna na tym levelu.', '');
out.push('## Odporność werdyktu', '', `Te same dwie drogi w scenariuszach odporności planu (sesje na level: ${robustSessions}). Dodatnia wartość: A potrzebuje więcej czasu niż B (B szybsza); ujemna: A szybsza. ✓ = istotne (95%).`, '');
out.push('| Scenariusz | Czas A względem B | Szybsza |', '|---|---|---|');
for (const r of robust) out.push(`| ${r.s.label} | ${sign(r.g.gainPct)}% ${r.g.significant ? '✓' : '~'} | ${r.g.significant ? (r.g.gainPct < 0 ? 'A' : 'B') : 'remis'} |`);
for (const [fi, w] of winners.entries()) out.push('', `## Build ${fi + 1}: ${nameOf(w)}`, '', planToMarkdown(planOfCompleted(w.c, `${nameOf(w)}: ${w.c.label}`)).replace(/^# .*\n/, ''), `Import w aplikacji („Własny build" → Importuj): \`${basename(arg('out') ?? 'plan-duel')}.${fi + 1}.build.json\`.${w.data.rules?.length ? ` Rotacja ma ${w.data.rules.length} reguł(y) po levelach z tunera (są w pliku importu).` : ''}`);
const text = out.join('\n') + '\n';
const base = arg('out');
if (base) {
  mkdirSync(dirname(resolve(base)), { recursive: true });
  writeFileSync(`${resolve(base)}.md`, text);
  for (const [fi, w] of winners.entries()) writeFileSync(`${resolve(base)}.${fi + 1}.build.json`, exportBuild(w.data) + '\n');
  log(`written ${resolve(base)}.md and ${winners.length} .build.json`);
}
console.log(text);
