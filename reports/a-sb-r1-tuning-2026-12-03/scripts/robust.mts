// Builds against the built-in A_SB_R1 in the robustness scenarios of forever:plan (robustScenarios of the default settings):
// XP-weighted time over 40-50, 51-59 and 40-59, paired on common sessions per scenario.
// Usage: tsx robust.mts <out.json> <sessions> <name=build.json | built-in id> ...
import { readFileSync, writeFileSync } from 'node:fs';
import { builtinJson, fmt, paired, Pool, R, timesOf, type Job, type Cmp } from './lib.mts';
const { robustScenarios } = await import(`${R}/web/robust.ts`);
const { DEFAULT_SETTINGS } = await import(`${R}/web/api.ts`);
const [outPath, nArg, ...specs] = process.argv.slice(2);
if (!outPath || !nArg || !specs.length) throw new Error('usage: robust.mts <out.json> <sessions> <name=build.json | id> ...');
const n = Number(nArg);
const builds: Record<string, unknown> = { A_SB_R1: builtinJson('A_SB_R1') };
for (const s of specs) {
  const [name, path] = s.includes('=') ? s.split('=') : [s, ''];
  builds[name as string] = path ? JSON.parse(readFileSync(path, 'utf8')) : builtinJson(name as string);
}
const ids = Object.keys(builds);
const levels = Array.from({ length: 20 }, (_, i) => 40 + i);
const scen = robustScenarios(DEFAULT_SETTINGS);
const pool = new Pool(4, builds);
await pool.ready();
const out: unknown[] = [];
const spans: [string, number, number][] = [['40-50', 40, 50], ['51-59', 51, 59], ['40-59', 40, 59]];
console.log(`time against the built-in A_SB_R1 (negative = faster), ${n} sessions per level; ${spans.map((s) => s[0]).join(' / ')}`);
for (const [si, s] of scen.entries()) {
  const jobs: Job[] = ids.flatMap((id) => levels.map((L) => ({ v: id, level: L, genes: null, n, seed: 400_000_000 + si * 1_000_000 + (L - 40) * 20_000, mobs: s.mobs, params: s.params, profile: s.profile })));
  const res = await pool.run(jobs);
  const kph = (id: string) => res.slice(ids.indexOf(id) * levels.length, (ids.indexOf(id) + 1) * levels.length);
  const row: Record<string, Record<string, Cmp>> = {};
  const lines: string[] = [];
  for (const id of ids.slice(1)) {
    row[id] = {};
    const parts: string[] = [];
    for (const [name, f, t] of spans) {
      const idx = levels.map((L, i) => (L >= f && L <= t ? i : -1)).filter((i) => i >= 0);
      const T = (b: string) => timesOf(idx.map((i) => kph(b)[i]!), idx.map((i) => levels[i]!));
      const c = paired(T(id), T('A_SB_R1'));
      row[id]![name] = c;
      parts.push(`${c.pct >= 0 ? '+' : ''}${c.pct.toFixed(2)}%${c.sig ? '' : ' (ns)'}`);
    }
    lines.push(`${id}: ${parts.join(' / ')}`);
  }
  console.log(`${s.label}\n  ${lines.join('\n  ')}`);
  out.push({ id: s.id, label: s.label, vsA_SB_R1: row });
}
writeFileSync(outPath, JSON.stringify(out, null, 1) + '\n');
await pool.close();
void fmt;
