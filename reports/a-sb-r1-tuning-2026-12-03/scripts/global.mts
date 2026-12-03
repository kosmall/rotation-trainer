// A_SB_R1, stage 1: hill-climb of the base rotation over levels 40-59 (talents as built in, 1 mob, default settings).
// The build's level rules are kept as patches on top of every candidate (Immolate off at 44, 51-52, 58+). Every rotation one
// change away is screened on common sessions (paired with the incumbent, time = Σ XP weight / kills per hour), the best few
// are confirmed on fresh sessions, the best significant one is taken; repeated until none is.
// Usage: tsx global.mts <out.json> [screen=150] [confirm=1000] [keep=5] [minGainPct=0.03] [fillers=]
import { writeFileSync } from 'node:fs';
import { applyPatch, builtinJson, fmt, moveLabel, neighbours, paired, playKey, Pool, rotationLabel, timesOf, variantOf, type G, type Job } from './lib.mts';

const [outPath, screenArg = '150', confirmArg = '1000', keepArg = '5', minGainArg = '0.03', fillersArg = ''] = process.argv.slice(2);
if (!outPath) throw new Error('usage: global.mts <out.json> [screen] [confirm] [keep] [minGainPct] [fillers]');
const nS = Number(screenArg), nC = Number(confirmArg), keep = Number(keepArg), minGain = Number(minGainArg);
const json = builtinJson('A_SB_R1');
const variant = variantOf(json);
const levels = Array.from({ length: 20 }, (_, i) => 40 + i);
// the build's rules as patches: the rule genes minus the base genes
const patchAt = new Map<number, G>();
for (const r of json.rules ?? []) {
  const p: G = {};
  for (const [k, v] of Object.entries(r.genes)) if (JSON.stringify(v) !== JSON.stringify(json.genes[k])) p[k] = v;
  for (const L of levels) if (L >= r.fromLevel && L <= (r.toLevel ?? 99)) patchAt.set(L, p);
}
const at = (g: G, L: number): G => applyPatch(g, patchAt.get(L));
const pets = { pet: json.pet, sacrificed: json.sacrificed };
const pool = new Pool(4, { A: json });
await pool.ready();
const t0 = Date.now();
const log = (m: string): void => console.log(`[${((Date.now() - t0) / 60000).toFixed(1)} min] ${m}`);
log(`patches: ${[...patchAt].map(([L, p]) => `${L}:${JSON.stringify(p)}`).join(' ')}`);

// sanity: the explicit rotation with the patches plays exactly as the build
{
  const chk = [44, 50, 58];
  const own = await pool.run(chk.map((L) => ({ v: 'A', level: L, genes: null, n: 40, seed: 77_000 })));
  const exp = await pool.run(chk.map((L) => ({ v: 'A', level: L, genes: at(json.genes, L), n: 40, seed: 77_000 })));
  for (let i = 0; i < chk.length; i++) if (JSON.stringify(own[i]) !== JSON.stringify(exp[i])) throw new Error(`explicit rotation differs from the build at ${chk[i]}`);
  log('sanity: explicit rotation = the build at 44, 50, 58');
}

const opts = { pet: json.pet !== null, brand: true, siphon: false, fillers: fillersArg ? fillersArg.split(',') : [] };
const keyLevels = [40, 44, 48, 51, 54, 58, 59];
const run = async (gs: G[], n: number, seed: number): Promise<number[][]> => {
  const jobs: Job[] = gs.flatMap((g) => levels.map((L) => ({ v: 'A', level: L, genes: at(g, L), n, seed: seed + (L - 40) * 10_000 })));
  const res = await pool.run(jobs);
  return gs.map((_, i) => timesOf(res.slice(i * levels.length, (i + 1) * levels.length), levels));
};
let cur: G = json.genes;
const history: unknown[] = [];
for (let it = 1; it <= 12; it++) {
  const seen = new Set([playKey(cur, pets, variant, keyLevels)]);
  const nb = neighbours(cur, opts).filter((g) => {
    const k = playKey(g, pets, variant, keyLevels);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  const sSeed = 40_000_000 + it * 1_000_000;
  const ts = await run([cur, ...nb], nS, sSeed);
  const base = ts[0] as number[];
  const scored = nb.map((g, i) => ({ g, c: paired(ts[i + 1] as number[], base) })).sort((a, b) => a.c.pct - b.c.pct);
  log(`iteration ${it}: ${nb.length} neighbours screened (${nS} sessions/level); best:`);
  for (const s of scored.slice(0, 8)) log(`  ${moveLabel(cur, s.g)}: ${fmt(s.c)}`);
  const top = scored.filter((s) => s.c.pct < 0).slice(0, keep);
  if (top.length === 0) break;
  const cSeed = 40_500_000 + it * 1_000_000;
  const tc = await run([cur, ...top.map((s) => s.g)], nC, cSeed);
  const confirmed = top.map((s, i) => ({ ...s, cc: paired(tc[i + 1] as number[], tc[0] as number[]) })).sort((a, b) => a.cc.pct - b.cc.pct);
  for (const s of confirmed) log(`  confirm ${moveLabel(cur, s.g)}: ${fmt(s.cc)}`);
  const best = confirmed[0];
  if (!best || !(best.cc.sig && best.cc.pct <= -minGain)) {
    log('no significant improvement: stop');
    history.push({ it, stop: true, confirmed: confirmed.map((s) => ({ move: moveLabel(cur, s.g), ...s.cc })) });
    break;
  }
  history.push({ it, move: moveLabel(cur, best.g), screen: best.c, confirm: best.cc, genes: best.g });
  log(`TAKE ${moveLabel(cur, best.g)} → ${rotationLabel(best.g)}`);
  cur = best.g;
  writeFileSync(outPath, JSON.stringify({ start: json.genes, genes: cur, patches: Object.fromEntries(patchAt), history }, null, 1) + '\n');
}
writeFileSync(outPath, JSON.stringify({ start: json.genes, genes: cur, patches: Object.fromEntries(patchAt), history }, null, 1) + '\n');
log(`final: ${rotationLabel(cur)}`);
await pool.close();
