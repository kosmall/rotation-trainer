// Pull-size rules for a build: the candidates are every rotation on the paths of a per-level search for that pull size
// (perlevel_m.mts with MOBS: the start and the rotation after each taken move) and the build's base genes; all are played
// at that pull size at every level 40-59 on common fresh sessions; a dynamic programme with the build's base genes as the
// default (no rule) and a penalty per rule (a run of levels on one rotation) picks one per level. The rules (for that pull
// size only) are added after the build's own rules, which must not match that pull size. Verification on later sessions.
// Usage: MOBS=2 tsx synth_m.mts <build.json> <perlevel.json> <out.json> [sessions=1000] [penaltyPct=0.05] [verify=2000] [vs=build.json,...]
import { readFileSync, writeFileSync } from 'node:fs';
import { builtinJson, fmt, mean, moveLabel, neighbours, paired, Pool, rotationId, rotationLabel, timesOf, W, type G, type Job } from './lib.mts';
const { genesAt } = await import('/home/user/rotation-trainer/src/forever/level-rules.ts');

const [buildPath, perlevelPath, outPath, nArg = '1000', penArg = '0.05', verArg = '2000', vsArg = ''] = process.argv.slice(2);
if (!buildPath || !perlevelPath || !outPath) throw new Error('usage: synth_m.mts <build.json> <perlevel.json> <out.json> [sessions] [penaltyPct] [verify] [vs]');
const MOBS = Number(process.env.MOBS ?? 2) as 1 | 2;
const SEED_EVAL = Number(process.env.SEED_EVAL ?? 110_000_000), SEED_VERIFY = Number(process.env.SEED_VERIFY ?? 120_000_000);
const n = Number(nArg), penPct = Number(penArg), nV = Number(verArg);
const json = JSON.parse(readFileSync(buildPath, 'utf8'));
const levels = Array.from({ length: 20 }, (_, i) => 40 + i);
for (const L of levels) if (JSON.stringify(genesAt(json, L, MOBS)) !== JSON.stringify(json.genes)) throw new Error(`the build has a rule for ${MOBS} mob(s) at ${L}`);
const B: G = json.genes;
const pl = JSON.parse(readFileSync(perlevelPath, 'utf8'));
const cands = new Map<string, G>([[rotationId(B), B]]);
const add = (g: G): void => {
  if (!cands.has(rotationId(g))) cands.set(rotationId(g), g);
};
const opts = { pet: json.pet !== null, brand: true, siphon: false };
for (const l of pl.levels) {
  let cur: G = l.start;
  add(cur);
  for (const m of l.moves) {
    const next = neighbours(cur, opts).find((g) => moveLabel(cur, g) === m.move);
    if (!next) throw new Error(`L${l.level}: move "${m.move}" not found among the neighbours`);
    cur = next;
    add(cur);
  }
  if (rotationId(cur) !== rotationId(l.genes)) throw new Error(`L${l.level}: replayed path does not end at the search's result`);
}
const C = [...cands.values()];
const t0 = Date.now();
const log = (m: string): void => console.log(`[${((Date.now() - t0) / 60000).toFixed(1)} min] ${m}`);
log(`${MOBS} mob(s) per pull; ${C.length} candidate rotations (#0 = the build's base genes):`);
C.forEach((g, i) => log(`  #${i} ${i === 0 ? rotationLabel(g) : moveLabel(B, g)}`));
const vs: Record<string, unknown> = Object.fromEntries((vsArg ? vsArg.split(',') : []).map((s) => {
  const [name, path] = s.includes('=') ? s.split('=') : [s, ''];
  return [name as string, path ? JSON.parse(readFileSync(path, 'utf8')) : builtinJson(name as string)];
}));
const pool = new Pool(4, { A: json, ...vs }, MOBS === 2 ? { settings: { mobs: 2, policy: 'BEST_2MOB' } } : {});
await pool.ready();
const jobs: Job[] = C.flatMap((g) => levels.map((L) => ({ v: 'A', level: L, genes: g, n, seed: SEED_EVAL + (L - 40) * 20_000, mobs: MOBS })));
const res = await pool.run(jobs);
const kphOf = (ci: number, li: number): number[] => res[ci * levels.length + li] as number[];
const T = C.map((_, ci) => levels.map((L, li) => mean(kphOf(ci, li).map((k) => W(L) / k))));
const total0 = T[0]!.reduce((a, x) => a + x, 0);
log('per level, kph of the base and Δ% of each candidate (* = significant):');
for (let li = 0; li < levels.length; li++) {
  const base = kphOf(0, li);
  const row = C.map((_, ci) => (ci === 0 ? mean(base).toFixed(1) : (() => { const c = paired(kphOf(ci, li), base); return `${c.pct >= 0 ? '+' : ''}${c.pct.toFixed(2)}${c.sig ? '*' : ''}`; })()));
  log(`  L${levels[li]}: ${row.join(' | ')}`);
}
const solve = (lambda: number): { pick: number[]; time: number; rules: number } => {
  const nc = C.length;
  let dp = C.map((_, c) => T[c]![0]! + (c === 0 ? 0 : lambda));
  const back: number[][] = [];
  for (let li = 1; li < levels.length; li++) {
    const nd: number[] = new Array(nc).fill(Infinity);
    const bk: number[] = new Array(nc).fill(-1);
    for (let c = 0; c < nc; c++)
      for (let p = 0; p < nc; p++) {
        const v = dp[p]! + T[c]![li]! + (c !== 0 && c !== p ? lambda : 0);
        if (v < nd[c]!) {
          nd[c] = v;
          bk[c] = p;
        }
      }
    back.push(bk);
    dp = nd;
  }
  let c = dp.indexOf(Math.min(...dp));
  const pick = [c];
  for (let li = levels.length - 1; li > 0; li--) {
    c = back[li - 1]![c]!;
    pick.unshift(c);
  }
  let rules = 0;
  for (let li = 0; li < pick.length; li++) if (pick[li] !== 0 && (li === 0 || pick[li - 1] !== pick[li])) rules++;
  const time = pick.reduce((a, c, li) => a + T[c]![li]!, 0);
  return { pick, time, rules };
};
const rulesOf = (pick: number[]): unknown[] => {
  const out: unknown[] = [];
  for (let li = 0; li < levels.length; li++) {
    const c = pick[li]!;
    if (c === 0 || (li > 0 && pick[li - 1] === c)) continue;
    let to = li;
    while (to + 1 < levels.length && pick[to + 1] === c) to++;
    out.push({ fromLevel: levels[li], ...(levels[to] === 59 ? {} : { toLevel: levels[to] }), minMobs: MOBS, maxMobs: MOBS, genes: C[c] });
  }
  return out;
};
const plans: Record<string, unknown> = {};
let chosen: { pick: number[]; time: number; rules: number } | null = null;
for (const lp of [0, 0.02, penPct, 0.1, 0.2]) {
  const p = solve((lp / 100) * total0);
  log(`penalty ${lp}%: ${p.rules} rule(s), expected time ${(100 * (p.time / total0 - 1)).toFixed(3)}% vs the base genes; picks ${p.pick.join(',')}`);
  plans[String(lp)] = { rules: rulesOf(p.pick), expectedPct: 100 * (p.time / total0 - 1), picks: p.pick };
  if (lp === penPct) chosen = p;
}
const newRules = rulesOf(chosen!.pick);
const planJson = { ...json, id: `${json.id}_M${MOBS}`, rules: [...(json.rules ?? []), ...newRules] };
if (planJson.rules.length > 20) throw new Error(`${planJson.rules.length} rules: more than 20`);
for (const r of newRules as { fromLevel: number; toLevel?: number; genes: G }[]) log(`  rule ${r.fromLevel}-${r.toLevel ?? 'end'} (${MOBS} mob(s)): ${rotationLabel(r.genes)}`);
// verification as builds, on later fresh sessions, at this pull size
const names = ['A', 'NEW', ...Object.keys(vs)];
const vjobs: Job[] = names.flatMap((v) => levels.map((L) => ({ v, ...(v === 'NEW' ? { vjson: planJson } : {}), level: L, genes: null, n: nV, seed: SEED_VERIFY + (L - 40) * 20_000, mobs: MOBS })));
const vres = await pool.run(vjobs);
const of = (v: string) => vres.slice(names.indexOf(v) * levels.length, (names.indexOf(v) + 1) * levels.length);
const span = (a: string, b: string, f: number, t: number) => {
  const idx = levels.map((L, i) => (L >= f && L <= t ? i : -1)).filter((i) => i >= 0);
  return paired(timesOf(idx.map((i) => of(a)[i]!), idx.map((i) => levels[i]!)), timesOf(idx.map((i) => of(b)[i]!), idx.map((i) => levels[i]!)));
};
const verify: Record<string, unknown> = {};
for (const b of names.filter((x) => x !== 'NEW')) {
  const v = { '40-50': span('NEW', b, 40, 50), '51-59': span('NEW', b, 51, 59), '40-59': span('NEW', b, 40, 59) };
  verify[b === 'A' ? 'build' : b] = v;
  for (const [k, c] of Object.entries(v)) log(`verify ${k}, ${MOBS} mob(s): with the rules vs ${b === 'A' ? 'the build without them' : b}: time ${fmt(c)}`);
}
for (let li = 0; li < levels.length; li++) log(`  L${levels[li]}: ${names.filter((x) => x !== 'NEW').map((b) => `${b} ${mean(of(b)[li]!).toFixed(1)}`).join(', ')} → ${mean(of('NEW')[li]!).toFixed(1)}`);
writeFileSync(outPath, JSON.stringify({ mobs: MOBS, candidates: C, plans, chosen: planJson, verify }, null, 1) + '\n');
await pool.close();
