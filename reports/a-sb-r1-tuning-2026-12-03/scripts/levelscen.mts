// Per-level kills per hour of builds against the built-in A_SB_R1 in chosen robustness scenarios (paired common sessions).
// Usage: SCEN=base,drain70,... tsx levelscen.mts <out.json> <sessions> <name=build.json | built-in id> ...
import { readFileSync, writeFileSync } from 'node:fs';
import { builtinJson, mean, paired, Pool, R, type Job } from './lib.mts';
const { robustScenarios } = await import(`${R}/web/robust.ts`);
const { DEFAULT_SETTINGS } = await import(`${R}/web/api.ts`);
const [outPath, nArg, ...specs] = process.argv.slice(2);
if (!outPath || !nArg || !specs.length) throw new Error('usage: levelscen.mts <out.json> <sessions> <name=build.json | id> ...');
const n = Number(nArg);
const builds: Record<string, unknown> = { A_SB_R1: builtinJson('A_SB_R1') };
for (const s of specs) {
  const [name, path] = s.includes('=') ? s.split('=') : [s, ''];
  builds[name as string] = path ? JSON.parse(readFileSync(path, 'utf8')) : builtinJson(name as string);
}
const ids = Object.keys(builds);
const levels = Array.from({ length: 20 }, (_, i) => 40 + i);
const want = (process.env.SCEN ?? 'base').split(',');
const scen = robustScenarios(DEFAULT_SETTINGS).filter((s: { id: string }) => want.includes(s.id));
const pool = new Pool(4, builds);
await pool.ready();
const out: Record<string, unknown> = {};
for (const s of scen) {
  const si = want.indexOf(s.id);
  const jobs: Job[] = ids.flatMap((id) => levels.map((L) => ({ v: id, level: L, genes: null, n, seed: 500_000_000 + si * 1_000_000 + (L - 40) * 20_000, mobs: s.mobs, params: s.params, profile: s.profile })));
  const res = await pool.run(jobs);
  const kph = (id: string) => res.slice(ids.indexOf(id) * levels.length, (ids.indexOf(id) + 1) * levels.length);
  console.log(`${s.label} (${s.id}): kills/h of A_SB_R1, then Δ% of each build (* = significant)`);
  console.log(`  ${'L'.padEnd(4)}${'A_SB_R1'.padStart(9)}${ids.slice(1).map((id) => id.padStart(14)).join('')}`);
  const rows: unknown[] = [];
  levels.forEach((L, li) => {
    const base = kph('A_SB_R1')[li]!;
    const cells = ids.slice(1).map((id) => {
      const c = paired(kph(id)[li]!, base);
      return { id, pct: c.pct, sig: c.sig, kph: mean(kph(id)[li]!) };
    });
    rows.push({ level: L, base: mean(base), cells });
    console.log(`  ${String(L).padEnd(4)}${mean(base).toFixed(1).padStart(9)}${cells.map((c) => `${c.pct >= 0 ? '+' : ''}${c.pct.toFixed(2)}%${c.sig ? '*' : ' '}`.padStart(14)).join('')}`);
  });
  out[s.id] = rows;
}
writeFileSync(outPath, JSON.stringify(out, null, 1) + '\n');
await pool.close();
