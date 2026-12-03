// A_SB_R1: other demon setups (active pet × sacrificed demon) with the build's talents and rotation, at sample levels,
// paired with the build on common sessions (kills per hour). Usage: tsx petcheck.mts <build.json|builtin> <out.json> [sessions=1500]
import { readFileSync, writeFileSync } from 'node:fs';
import { builtinJson, fmt, mean, paired, Pool, type Job } from './lib.mts';

const [buildArg, outPath, nArg = '1500'] = process.argv.slice(2);
if (!buildArg || !outPath) throw new Error('usage: petcheck.mts <build.json|builtin> <out.json> [sessions]');
const n = Number(nArg);
const json = buildArg === 'builtin' ? builtinJson('A_SB_R1') : JSON.parse(readFileSync(buildArg, 'utf8'));
const levels = [40, 44, 48, 52, 56, 59];
const PETS = ['succubus', 'voidwalker', 'felhunter', 'imp'];
const setups: { pet: string; sacrificed: string | null }[] = [];
for (const pet of PETS) for (const sacrificed of ['voidwalker', 'succubus', 'felhunter', 'imp', null]) if (sacrificed !== pet) setups.push({ pet, sacrificed });
const own = setups.findIndex((s) => s.pet === json.pet && s.sacrificed === json.sacrificed);
const pool = new Pool(4, {});
await pool.ready();
const jobs: Job[] = setups.flatMap((s, si) => levels.map((L) => ({ v: `S${si}`, vjson: { ...json, id: `S${si}`, ...s }, level: L, genes: null, n, seed: 97_000_000 + (L - 40) * 20_000 })));
const res = await pool.run(jobs);
const at = (si: number, li: number): number[] => res[si * levels.length + li] as number[];
const rows = setups.map((s, si) => ({
  ...s,
  levels: levels.map((L, li) => ({ level: L, kph: mean(at(si, li)), vsBuild: si === own ? null : paired(at(si, li), at(own, li)) })),
}));
rows.sort((a, b) => mean(b.levels.map((x) => x.kph)) - mean(a.levels.map((x) => x.kph)));
for (const r of rows) console.log(`${r.pet} (${r.sacrificed ?? 'no sacrifice'}): ${r.levels.map((x) => `L${x.level} ${x.kph.toFixed(1)}${x.vsBuild ? ` ${x.vsBuild.pct >= 0 ? '+' : ''}${x.vsBuild.pct.toFixed(1)}%${x.vsBuild.sig ? '*' : ''}` : ''}`).join(' | ')}`);
writeFileSync(outPath, JSON.stringify(rows, null, 1) + '\n');
await pool.close();
