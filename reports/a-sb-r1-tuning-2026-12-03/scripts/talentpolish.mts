// A_SB_R1, talents: polishes the talents at 40 and the points of levels 41-59 of a build (JSON in builds.json format, order
// inline or by id), played with its own rotation and rules, the talents given as explicit ranks. Moves as pathpolish.mts:
// replace a point of the path, swap two, move one to another level, exchange a level-40 point with a point of the path,
// replace a level-40 point. Screened on common sessions in one parallel batch per iteration (paired with the incumbent,
// time = Σ XP weight / kills per hour), the best few confirmed on fresh sessions, the best significant one taken; then the
// level-60 point is chosen by simulation at 60. Usage:
// tsx talentpolish.mts <build.json> <out.json> [screen=150] [confirm=2000] [keep=6] [maxIter=10] [final=3000]
import { readFileSync, writeFileSync } from 'node:fs';
import { mean, paired, Pool, R, W, type Job, type Ranks, type Cmp } from './lib.mts';
const { canonicalPicks, isLegal, legalNext, modelledKey } = await import(`${R}/discover/talent-search.ts`);
const { TALENTS, TALENT_BY_ID, pointsAtLevel, validatePicks } = await import(`${R}/talents.ts`);
const { variantFromJson, picksAt } = await import(`${R}/builds.ts`);

const [buildPath, outPath, screenArg = '150', confirmArg = '2000', keepArg = '6', maxIterArg = '10', finalArg = '3000'] = process.argv.slice(2);
if (!buildPath || !outPath) throw new Error('usage: talentpolish.mts <build.json> <out.json> [screen] [confirm] [keep] [maxIter] [final]');
const nS = Number(screenArg), nC = Number(confirmArg), keep = Number(keepArg), maxIter = Number(maxIterArg), nF = Number(finalArg);
const json = JSON.parse(readFileSync(buildPath, 'utf8'));
const variant = variantFromJson(json);
const picks: string[] = picksAt(variant, 60);
const from = 40, to = 59;
const levels = Array.from({ length: to - from + 1 }, (_, i) => from + i);
const P0 = pointsAtLevel(from);
const required: Ranks = { ...(json.sacrificed ? { demonic_sacrifice: 1, ...(json.pet ? { demonic_pact: 1 } : {}) } : {}) };
interface State { base: Ranks; path: string[] }
const add = (r: Ranks, id: string, k = 1): Ranks => {
  const o = { ...r, [id]: (r[id] ?? 0) + k };
  if (o[id] === 0) delete o[id];
  return o;
};
const ranksOf = (ps: string[]): Ranks => ps.reduce((r, id) => add(r, id), {} as Ranks);
const orig: State = { base: ranksOf(picks.slice(0, P0)), path: picks.slice(P0, P0 + (to - from)) };
const statesOf = (s: State): Ranks[] => {
  const out = [s.base];
  let r = s.base;
  for (const id of s.path) out.push((r = add(r, id)));
  return out;
};
const legal = (s: State): boolean => isLegal(s.base, { points: P0, required }) && validatePicks([...canonicalPicks(s.base), ...s.path]).ok;
const sig = (s: State): string => statesOf(s).map(modelledKey).join('#');
const name = (id: string): string => TALENT_BY_ID.get(id)?.name ?? id;
const show = (r: Ranks): string => Object.entries(r).sort().map(([k, v]) => `${k} ${v}`).join(', ');
const t0 = Date.now();
const log = (m: string): void => console.log(`[${((Date.now() - t0) / 60000).toFixed(1)} min] ${m}`);
const pool = new Pool(4, { P: json });
await pool.ready();

// ---- cells: kills per hour per session, cached by level, sessions, seed and modelled ranks; filled in parallel batches
const cache = new Map<string, number[]>();
let sims = 0;
const key = (L: number, r: Ranks, n: number, seed: number): string => `${L}|${n}|${seed}|${modelledKey(r)}`;
async function fill(cells: { L: number; r: Ranks }[], n: number, seed: number): Promise<void> {
  const need = new Map<string, Job>();
  for (const c of cells) {
    const k = key(c.L, c.r, n, seed);
    if (!cache.has(k) && !need.has(k)) need.set(k, { v: 'P', level: c.L, genes: null, ranks: c.r, n, seed: seed + (c.L - 40) * 20_000 });
  }
  const ks = [...need.keys()];
  const res = await pool.run([...need.values()]);
  ks.forEach((k, i) => cache.set(k, res[i] as number[]));
  sims += ks.length * n;
}
const cellsOf = (s: State): { L: number; r: Ranks }[] => statesOf(s).map((r, j) => ({ L: levels[j] as number, r }));
/** Time of cand relative to inc in % (negative: faster), paired per session. */
function compare(cand: State, inc: State, n: number, seed: number): Cmp {
  const sc = statesOf(cand), si = statesOf(inc);
  const d = new Array(n).fill(0), tInc = new Array(n).fill(0);
  levels.forEach((L, j) => {
    const ki = cache.get(key(L, si[j] as Ranks, n, seed)) as number[];
    const w = W(L);
    for (let i = 0; i < n; i++) tInc[i] += w / (ki[i] as number);
    if (modelledKey(sc[j] as Ranks) === modelledKey(si[j] as Ranks)) return;
    const kc = cache.get(key(L, sc[j] as Ranks, n, seed)) as number[];
    for (let i = 0; i < n; i++) d[i] += w / (kc[i] as number) - w / (ki[i] as number);
  });
  const T = mean(tInc), m = mean(d);
  const sd = Math.sqrt(d.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, n - 1));
  const half = (1.96 * sd) / Math.sqrt(n);
  return { pct: (100 * m) / T, lo: (100 * (m - half)) / T, hi: (100 * (m + half)) / T, sig: m - half > 0 || m + half < 0 };
}
function neighbors(s: State): { desc: string; st: State }[] {
  const out: { desc: string; st: State }[] = [];
  const seen = new Set([sig(s)]);
  const push = (desc: string, st: State): void => {
    if (!legal(st)) return;
    const g = sig(st);
    if (seen.has(g)) return;
    seen.add(g);
    out.push({ desc, st });
  };
  const n = s.path.length, states = statesOf(s), lv = (i: number): number => from + 1 + i;
  for (let i = 0; i < n; i++) for (const t of legalNext(states[i] as Ranks)) if (t !== s.path[i]) { const p = [...s.path]; p[i] = t; push(`L${lv(i)}: ${name(s.path[i] as string)} → ${name(t)}`, { base: s.base, path: p }); }
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s.path[i] !== s.path[j]) { const p = [...s.path]; [p[i], p[j]] = [p[j] as string, p[i] as string]; push(`swap L${lv(i)} ${name(s.path[i] as string)} ↔ L${lv(j)} ${name(s.path[j] as string)}`, { base: s.base, path: p }); }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.abs(i - j) > 1) { const p = [...s.path]; const [x] = p.splice(i, 1); p.splice(j, 0, x as string); push(`move ${name(s.path[i] as string)} L${lv(i)} → L${lv(j)}`, { base: s.base, path: p }); }
  for (const a of Object.keys(s.base)) {
    if ((s.base[a] ?? 0) <= (required[a] ?? 0)) continue;
    for (let i = 0; i < n; i++) { const t = s.path[i] as string; if (t === a) continue; const p = [...s.path]; p[i] = a; push(`L${from}: ${name(a)} → ${name(t)} (L${lv(i)} takes ${name(a)})`, { base: add(add(s.base, a, -1), t), path: p }); }
    for (const t of TALENTS) if (t.id !== a) push(`L${from}: ${name(a)} → ${name(t.id)}`, { base: add(add(s.base, a, -1), t.id), path: s.path });
  }
  return out;
}

// ---- sanity: explicit ranks play like the build's own picks
{
  const own = await pool.run([40, 59].map((L) => ({ v: 'P', level: L, genes: null, n: 30, seed: 91_000 })));
  const ex = await pool.run([40, 59].map((L, j) => ({ v: 'P', level: L, genes: null, ranks: statesOf(orig)[j === 0 ? 0 : levels.length - 1], n: 30, seed: 91_000 })));
  if (JSON.stringify(own) !== JSON.stringify(ex)) throw new Error('explicit ranks differ from the build');
  if (!legal(orig)) throw new Error('the build is not legal under the required ranks');
}
log(`build ${json.id}: L40 ${show(orig.base)}\npath 41-59: ${orig.path.map(name).join(', ')}\nscreen ${nS}, confirm ${nC}, sanity ok`);
let cur = orig;
const accepted: { desc: string; confirm: Cmp }[] = [];
const save = (extra: Record<string, unknown> = {}): void => writeFileSync(outPath, JSON.stringify({ build: json.id, required, original: orig, polished: cur, accepted, ...extra }, null, 1) + '\n');
for (let it = 0; it < maxIter; it++) {
  const nb = neighbors(cur);
  const sSeed = 80_000_000 + it * 1_000_000;
  const before = sims;
  await fill([cur, ...nb.map((x) => x.st)].flatMap(cellsOf), nS, sSeed);
  const scored = nb.map((x) => ({ ...x, r: compare(x.st, cur, nS, sSeed) })).sort((a, b) => a.r.pct - b.r.pct);
  log(`iteration ${it + 1}: ${nb.length} moves screened (${sims - before} new sessions); best: ${scored.slice(0, 8).map((x) => `${x.desc} ${x.r.pct.toFixed(3)}%`).join('; ')}`);
  const top = scored.filter((y) => y.r.pct < 0).slice(0, keep);
  const cSeed = 80_500_000 + it * 1_000_000;
  await fill([cur, ...top.map((x) => x.st)].flatMap(cellsOf), nC, cSeed);
  let best: { desc: string; st: State; r: Cmp } | null = null;
  for (const x of top) {
    const r = compare(x.st, cur, nC, cSeed);
    log(`  confirm ${x.desc}: ${r.pct.toFixed(3)}% [${r.lo.toFixed(3)}, ${r.hi.toFixed(3)}]`);
    if (r.hi < 0 && (!best || r.pct < best.r.pct)) best = { ...x, r };
  }
  if (!best) { log('no significant improvement: done'); break; }
  cur = best.st;
  accepted.push({ desc: best.desc, confirm: best.r });
  log(`accepted ${best.desc} (${best.r.pct.toFixed(3)}%)\nL40: ${show(cur.base)}\npath: ${cur.path.map(name).join(', ')}`);
  save();
}
// ---- final: polished against the original on fresh sessions, then the level-60 point
const fSeed = 89_000_000;
await fill([orig, cur].flatMap(cellsOf), nF, fSeed);
const fin = compare(cur, orig, nF, fSeed);
const span = (f: number, t: number): Cmp => {
  const sub = levels.map((L, j) => [L, j] as const).filter(([L]) => L >= f && L <= t);
  const so = statesOf(orig), sc = statesOf(cur);
  const T = (st: Ranks[]) => Array.from({ length: nF }, (_, i) => sub.reduce((a, [L, j]) => a + W(L) / ((cache.get(key(L, st[j] as Ranks, nF, fSeed)) as number[])[i] as number), 0));
  return paired(T(sc), T(so));
};
log(`FINAL polished vs original over 40-59 (${nF} sessions/level): ${fin.pct.toFixed(3)}% [${fin.lo.toFixed(3)}, ${fin.hi.toFixed(3)}]; 40-50 ${span(40, 50).pct.toFixed(3)}%, 51-59 ${span(51, 59).pct.toFixed(3)}%`);
const so = statesOf(orig), sc = statesOf(cur);
levels.forEach((L, j) => log(`  L${L}${j ? ` +${name(cur.path[j - 1] as string)}` : ''}: ${mean(cache.get(key(L, sc[j] as Ranks, nF, fSeed)) as number[]).toFixed(2)} (original ${mean(cache.get(key(L, so[j] as Ranks, nF, fSeed)) as number[]).toFixed(2)})`));
const r59 = statesOf(cur)[levels.length - 1] as Ranks;
const opts = [...new Map(legalNext(r59).map((t: string) => [modelledKey(add(r59, t)), t])).values()] as string[];
const l60 = await pool.run(opts.map((t) => ({ v: 'P', level: 60, genes: null, ranks: add(r59, t), n: 1000, seed: 95_000_000 })));
const sc60 = opts.map((t, i) => ({ t, kph: mean(l60[i] as number[]), raw: l60[i] as number[] })).sort((a, b) => b.kph - a.kph);
log(`level 60 point (${opts.length} options, 1000 sessions): ${sc60.slice(0, 5).map((x) => `${name(x.t)} ${x.kph.toFixed(2)}${x === sc60[0] ? '' : ` (${paired(x.raw, sc60[0]!.raw).pct.toFixed(2)}%)`}`).join('; ')}`);
const finalPicks = [...canonicalPicks(cur.base), ...cur.path, sc60[0]!.t];
if (!validatePicks(finalPicks).ok) throw new Error('final picks invalid');
const runs = finalPicks.reduce((a: [string, number][], p) => { const l = a[a.length - 1]; if (l && l[0] === p) l[1] += 1; else a.push([p, 1]); return a; }, []);
save({ final: { sessions: nF, ...fin, '40-50': span(40, 50), '51-59': span(51, 59) }, level60: sc60.map((x) => ({ t: x.t, kph: x.kph })), order: runs, sims });
log(`done, ${sims} sessions simulated`);
await pool.close();
