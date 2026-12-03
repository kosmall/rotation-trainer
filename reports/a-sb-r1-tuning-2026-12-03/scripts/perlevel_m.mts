// A_SB_R1, stage 2: per level 40-59, hill-climb of the rotation from a base (talents as built in, 1 mob, default
// settings): every rotation one change away screened on common sessions paired with the level's incumbent, the best few
// confirmed on fresh sessions, the best one taken when its gain is significant and at least minGainPct of kills per hour.
// All levels advance round by round (one batch for the pool). Usage:
// tsx perlevel_m.mts <base genes json file (field "genes") | "build"> <out.json> [screen=400] [confirm=3000] [keep=4] [minGainPct=0.25] [rounds=4] [fillers=]
// MOBS=2 searches two-mob pulls (policy "Najlepsza, 2 moby"); with "build" as the base every level starts from the rotation
// the build (BUILD) plays there for that pull size.
import { readFileSync, writeFileSync } from 'node:fs';
import { builtinJson, fmt, moveLabel, neighbours, neighboursWithPairs, paired, playKey, Pool, rotationLabel, variantOf, type G, type Job, type Cmp } from './lib.mts';

const [basePath, outPath, screenArg = '400', confirmArg = '3000', keepArg = '4', minGainArg = '0.25', roundsArg = '4', fillersArg = ''] = process.argv.slice(2);
if (!basePath || !outPath) throw new Error('usage: perlevel.mts <base.json> <out.json> [screen] [confirm] [keep] [minGainPct] [rounds] [fillers]');
const nS = Number(screenArg), nC = Number(confirmArg), keep = Number(keepArg), minGain = Number(minGainArg), rounds = Number(roundsArg);
const json = process.env.BUILD ? JSON.parse(readFileSync(process.env.BUILD, 'utf8')) : builtinJson('A_SB_R1');
const variant = variantOf(json);
const MOBS = Number(process.env.MOBS ?? 1) as 1 | 2;
const { genesAt } = await import('/home/user/rotation-trainer/src/forever/level-rules.ts');
const baseFile = basePath === 'build' ? { genes: json.genes } : JSON.parse(readFileSync(basePath, 'utf8'));
// a synth result (field "chosen": a build with genes and rules) starts every level from the rotation the plan plays there
const plan = baseFile.chosen as { genes: G; rules?: { fromLevel: number; toLevel?: number; genes: G }[] } | undefined;
const B: G = plan ? plan.genes : baseFile.genes;
const startAt = (L: number): G => (basePath === 'build' ? (genesAt(json, L, MOBS) as G) : plan?.rules?.find((r) => L >= r.fromLevel && L <= (r.toLevel ?? 99))?.genes ?? B);
const levels = Array.from({ length: 20 }, (_, i) => 40 + i);
const pets = { pet: json.pet, sacrificed: json.sacrificed };
const opts = { pet: json.pet !== null, brand: true, siphon: false, fillers: fillersArg ? fillersArg.split(',') : [] };
const pool = new Pool(4, { A: json }, MOBS === 2 ? { settings: { mobs: 2, policy: 'BEST_2MOB' } } : {});
await pool.ready();
const t0 = Date.now();
const log = (m: string): void => console.log(`[${((Date.now() - t0) / 60000).toFixed(1)} min] ${m}`);
log(`base: ${rotationLabel(B)}; ${MOBS} mob(s) per pull`);

interface St { L: number; cur: G; active: boolean; moves: { move: string; screen: Cmp; confirm: Cmp; kph: number; baseKph: number }[] }
const st: St[] = levels.map((L) => ({ L, cur: startAt(L), active: true, moves: [] }));
const kphMean = (xs: number[]): number => xs.reduce((a, x) => a + x, 0) / xs.length;
for (let r = 1; r <= rounds; r++) {
  const act = st.filter((s) => s.active);
  if (act.length === 0) break;
  // screen
  const plans = act.map((s) => {
    const seen = new Set([playKey(s.cur, pets, variant, [s.L])]);
    const nb = (process.env.PAIRS ? neighboursWithPairs(s.cur, opts) : neighbours(s.cur, opts)).filter((g) => {
      const k = playKey(g, pets, variant, [s.L]);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    return { s, nb, seed: Number(process.env.SEED0 ?? 50_000_000) + r * 1_000_000 + (s.L - 40) * 20_000 };
  });
  const jobs: Job[] = plans.flatMap((p) => [p.s.cur, ...p.nb].map((g) => ({ v: 'A', level: p.s.L, genes: g, n: nS, seed: p.seed, mobs: MOBS })));
  log(`round ${r}: screening ${jobs.length} cells on ${act.length} levels`);
  const res = await pool.run(jobs);
  let k = 0;
  const tops = plans.map((p) => {
    const base = res[k++] as number[];
    const scored = p.nb.map((g) => ({ g, c: paired(res[k++] as number[], base) })).sort((a, b) => b.c.pct - a.c.pct);
    return { p, scored, top: scored.filter((x) => x.c.pct > 0).slice(0, keep) };
  });
  // confirm
  const cjobs: Job[] = tops.flatMap((t) => (t.top.length ? [t.p.s.cur, ...t.top.map((x) => x.g)].map((g) => ({ v: 'A', level: t.p.s.L, genes: g, n: nC, seed: t.p.seed + 10_000, mobs: MOBS })) : []));
  const cres = await pool.run(cjobs);
  let q = 0;
  for (const t of tops) {
    const s = t.p.s;
    if (!t.top.length) {
      s.active = false;
      log(`  L${s.L}: no candidate above the incumbent (best ${t.scored[0] ? `${moveLabel(s.cur, t.scored[0].g)} ${fmt(t.scored[0].c)}` : '-'})`);
      continue;
    }
    const base = cres[q++] as number[];
    const conf = t.top.map((x) => ({ ...x, cc: paired(cres[q++] as number[], base) })).sort((a, b) => b.cc.pct - a.cc.pct);
    const best = conf[0]!;
    const line = conf.map((x) => `${moveLabel(s.cur, x.g)} ${fmt(x.cc)}`).join(' | ');
    if (best.cc.sig && best.cc.pct >= minGain) {
      s.moves.push({ move: moveLabel(s.cur, best.g), screen: best.c, confirm: best.cc, kph: kphMean(cres[q - conf.length + t.top.indexOf(t.top.find((y) => y.g === best.g)!)] as number[]), baseKph: kphMean(base) });
      log(`  L${s.L}: TAKE ${moveLabel(s.cur, best.g)} ${fmt(best.cc)} (kph ${kphMean(base).toFixed(1)}); confirmed: ${line}`);
      s.cur = best.g;
    } else {
      s.active = false;
      log(`  L${s.L}: stop; confirmed: ${line}`);
    }
  }
  writeFileSync(outPath, JSON.stringify({ base: B, levels: st.map((s) => ({ level: s.L, genes: s.cur, label: rotationLabel(s.cur), moves: s.moves })) }, null, 1) + '\n');
}
for (const s of st) log(`L${s.L}: ${s.moves.length ? s.moves.map((m) => `${m.move} (${m.confirm.pct.toFixed(2)}%)`).join(' → ') : 'base'}`);
writeFileSync(outPath, JSON.stringify({ base: B, ...(plan ? { plan } : {}), levels: st.map((s) => ({ level: s.L, start: startAt(s.L), genes: s.cur, label: rotationLabel(s.cur), moves: s.moves })) }, null, 1) + '\n');
await pool.close();
