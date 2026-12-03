// A_SB_R1, stage 3: from the global base and the per-level winners to a base rotation and level rules. Every candidate
// rotation (the base, each level's winner, the base with each level's first move) is played at every level 40-59 on common
// fresh sessions; a dynamic programme picks one per level minimising the XP-weighted time plus a penalty per rule (a run of
// levels on one rotation that is not the base), for every candidate as the base. The plan is then verified as a build
// (its genes and rules, played by the rules engine) against A_SB_R1 on later fresh sessions.
// Usage: tsx synth.mts <global.json> <perlevel.json> <out.json> [sessions=1500] [penaltyPct=0.05] [verify=2000]
import { readFileSync, writeFileSync } from 'node:fs';
import { builtinJson, fmt, mean, moveLabel, paired, Pool, rotationId, rotationLabel, timesOf, variantOf, W, type G, type Job } from './lib.mts';

const [globalPath, perlevelPath, outPath, nArg = '1500', penArg = '0.05', verArg = '2000', prevPath = ''] = process.argv.slice(2);
const SEED_EVAL = Number(process.env.SEED_EVAL ?? 60_000_000), SEED_VERIFY = Number(process.env.SEED_VERIFY ?? 70_000_000);
if (!globalPath || !perlevelPath || !outPath) throw new Error('usage: synth.mts <global.json> <perlevel.json> <out.json> [sessions] [penaltyPct] [verify]');
const n = Number(nArg), penPct = Number(penArg), nV = Number(verArg);
const builtin = builtinJson('A_SB_R1');
const json = process.env.BUILD ? JSON.parse(readFileSync(process.env.BUILD, 'utf8')) : builtin;
variantOf(json);
const B: G = JSON.parse(readFileSync(globalPath, 'utf8')).genes;
const pl = JSON.parse(readFileSync(perlevelPath, 'utf8'));
const levels = Array.from({ length: 20 }, (_, i) => 40 + i);
const cands = new Map<string, G>([[rotationId(B), B]]);
const add = (g: G): void => {
  if (!cands.has(rotationId(g))) cands.set(rotationId(g), g);
};
// the previous round's candidates, each level's start and winner, and the start with the first move of each level
if (prevPath) for (const g of JSON.parse(readFileSync(prevPath, 'utf8')).candidates) add(g);
const { neighbours } = await import('./lib.mts');
for (const l of pl.levels) {
  if (l.start) add(l.start);
  add(l.genes);
  if (!l.moves.length) continue;
  const start = l.start ?? B;
  const first = neighbours(start, { pet: true, brand: true, siphon: false }).find((g) => moveLabel(start, g) === l.moves[0].move);
  if (first) add(first);
}
// the build's current rules (Immolate off) as a candidate too
add({ ...B, immolate: false });
const C = [...cands.values()];
const t0 = Date.now();
const log = (m: string): void => console.log(`[${((Date.now() - t0) / 60000).toFixed(1)} min] ${m}`);
log(`${C.length} candidate rotations:`);
C.forEach((g, i) => log(`  #${i} ${i === 0 ? 'BASE ' : ''}${moveLabel(B, g)}`));
const pool = new Pool(4, { A: json, OLD: builtin });
await pool.ready();
const jobs: Job[] = C.flatMap((g) => levels.map((L) => ({ v: 'A', level: L, genes: g, n, seed: SEED_EVAL + (L - 40) * 20_000 })));
const res = await pool.run(jobs);
const kphOf = (ci: number, li: number): number[] => res[ci * levels.length + li] as number[];
// expected time per level per candidate (common sessions: differences are paired-precise)
const T = C.map((_, ci) => levels.map((L, li) => mean(kphOf(ci, li).map((k) => W(L) / k))));
const total0 = T[0]!.reduce((a, x) => a + x, 0);
log('per level, kph of each candidate (Δ% vs base, * = significant):');
for (let li = 0; li < levels.length; li++) {
  const base = kphOf(0, li);
  const row = C.map((_, ci) => (ci === 0 ? mean(base).toFixed(1) : (() => { const c = paired(kphOf(ci, li), base); return `${c.pct >= 0 ? '+' : ''}${c.pct.toFixed(2)}${c.sig ? '*' : ''}`; })()));
  log(`  L${levels[li]}: ${row.join(' | ')}`);
}
interface Plan { base: number; pick: number[]; time: number; rules: number }
const solve = (b: number, lambda: number): Plan => {
  // dp[li][c] = min cost up to level li with candidate c at li; rules counted when a non-base run starts
  const nc = C.length;
  let dp = C.map((_, c) => T[c]![0]! + (c === b ? 0 : lambda));
  const back: number[][] = [];
  for (let li = 1; li < levels.length; li++) {
    const nd: number[] = new Array(nc).fill(Infinity);
    const bk: number[] = new Array(nc).fill(-1);
    for (let c = 0; c < nc; c++)
      for (let p = 0; p < nc; p++) {
        const v = dp[p]! + T[c]![li]! + (c !== b && c !== p ? lambda : 0);
        if (v < nd[c]!) {
          nd[c] = v;
          bk[c] = p;
        }
      }
    back.push(bk);
    dp = nd;
  }
  let c = dp.indexOf(Math.min(...dp));
  const time = dp[c]!;
  const pick = [c];
  for (let li = levels.length - 1; li > 0; li--) {
    c = back[li - 1]![c]!;
    pick.unshift(c);
  }
  let rules = 0;
  for (let li = 0; li < pick.length; li++) if (pick[li] !== b && (li === 0 || pick[li - 1] !== pick[li])) rules++;
  return { base: b, pick, time: time - rules * lambda, rules };
};
const rulesOf = (p: Plan): unknown[] => {
  const out: unknown[] = [];
  for (let li = 0; li < levels.length; li++) {
    const c = p.pick[li]!;
    if (c === p.base || (li > 0 && p.pick[li - 1] === c)) continue;
    let to = li;
    while (to + 1 < levels.length && p.pick[to + 1] === c) to++;
    out.push({ fromLevel: levels[li], ...(levels[to] === 59 ? {} : { toLevel: levels[to] }), minMobs: 1, maxMobs: 1, genes: C[c] });
  }
  return out;
};
const plans: Record<string, unknown> = {};
let chosen: { lambdaPct: number; plan: Plan } | null = null;
for (const lp of [0, 0.02, penPct, 0.1, 0.2]) {
  const lambda = (lp / 100) * total0;
  const best = C.map((_, b) => solve(b, lambda)).sort((x, y) => x.time + x.rules * lambda - (y.time + y.rules * lambda))[0]!;
  const gain = 100 * (best.time / total0 - 1);
  log(`penalty ${lp}%: base #${best.base} (${moveLabel(B, C[best.base]!)}), ${best.rules} rule(s), expected time ${gain.toFixed(3)}% vs the global base; picks ${best.pick.join(',')}`);
  plans[String(lp)] = { base: C[best.base], rules: rulesOf(best), expectedPct: gain, picks: best.pick };
  if (lp === penPct) chosen = { lambdaPct: lp, plan: best };
}
const P = chosen!.plan;
const planJson = { ...json, id: 'A_SB_R1_NEW', genes: C[P.base], rules: rulesOf(P) };
log(`chosen plan (penalty ${penPct}%): ${rotationLabel(C[P.base]!)}`);
for (const r of planJson.rules as { fromLevel: number; toLevel?: number; genes: G }[]) log(`  rule ${r.fromLevel}-${r.toLevel ?? 'end'}: ${moveLabel(C[P.base]!, r.genes)}`);
// verification as builds, on later fresh sessions
const vjobs: Job[] = [
  ...levels.map((L) => ({ v: 'OLD', level: L, genes: null, n: nV, seed: SEED_VERIFY + (L - 40) * 20_000 })),
  ...levels.map((L) => ({ v: 'NEW', vjson: planJson, level: L, genes: null, n: nV, seed: SEED_VERIFY + (L - 40) * 20_000 })),
];
const vres = await pool.run(vjobs);
const old = vres.slice(0, levels.length);
const neu = vres.slice(levels.length);
const span = (f: number, t: number) => {
  const idx = levels.map((L, i) => (L >= f && L <= t ? i : -1)).filter((i) => i >= 0);
  return paired(timesOf(idx.map((i) => neu[i]!), idx.map((i) => levels[i]!)), timesOf(idx.map((i) => old[i]!), idx.map((i) => levels[i]!)));
};
const v = { '40-59': span(40, 59), '40-50': span(40, 50), '51-59': span(51, 59) };
for (const [k, c] of Object.entries(v)) log(`verify ${k}: new vs A_SB_R1 time ${fmt(c)}`);
for (let li = 0; li < levels.length; li++) log(`  L${levels[li]}: ${mean(old[li]!).toFixed(1)} → ${mean(neu[li]!).toFixed(1)} (${fmt(paired(neu[li]!, old[li]!))})`);
writeFileSync(outPath, JSON.stringify({ candidates: C, plans, chosen: planJson, verify: v }, null, 1) + '\n');
await pool.close();
