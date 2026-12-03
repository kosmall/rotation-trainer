// Shared pieces of the A_SB_R1 searches: a worker pool, paired statistics, rotation neighbours and labels.
import { readFileSync } from 'node:fs';
import { Worker } from 'node:worker_threads';
export const R = '/home/user/rotation-trainer/src/forever';
export const DIR = '/tmp/claude-0/-home-user-rotation-trainer/05276e97-9c03-5b59-93ad-fdb2660cdf40/scratchpad/g2';
const { variantFromJson, ranksAt } = await import(`${R}/builds.ts`);
const rg = await import(`${R}/rotation-genes.ts`);
const { effectiveKey } = await import(`${R}/discover/space.ts`);
const { levelWeight } = await import(`${R}/xp.ts`);
export const { rotationId, rotationLabel, ALT_WHENS, ALT_FILLERS, MIN_TTKS, DOT_KEYS, withBrandOrder } = rg;

export type Ranks = Record<string, number>;
export type G = Record<string, any>;
export interface Job { v: string; vjson?: Record<string, unknown>; level: number; genes?: G | null; ranks?: Ranks; n: number; seed: number; mobs?: 1 | 2 | 3; params?: Record<string, unknown>; profile?: string }

/** The built-in build as JSON (builds.json format, order inline). */
export function builtinJson(id: string): Record<string, any> {
  const d = JSON.parse(readFileSync('/home/user/rotation-trainer/src/forever/data/builds.json', 'utf8'));
  const v = d.variants.find((x: { id: string }) => x.id === id);
  return { ...v, order: d.orders[v.order] };
}
export const variantOf = (json: Record<string, unknown>): any => variantFromJson(json);
export { ranksAt };

export class Pool {
  private workers: Worker[] = [];
  private readyP: Promise<unknown>[];
  constructor(n: number, variants: Record<string, unknown>, extra: Record<string, unknown> = {}) {
    this.readyP = [];
    for (let k = 0; k < n; k++) {
      const w = new Worker(`${DIR}/simworker.mts`, { workerData: { variants, ...extra }, execArgv: ['--import', 'tsx'] });
      this.readyP.push(new Promise((res, rej) => {
        const on = (m: { ready?: boolean }) => { if (m.ready) { w.off('message', on); res(true); } };
        w.on('message', on);
        w.on('error', rej);
      }));
      this.workers.push(w);
    }
  }
  ready(): Promise<unknown> { return Promise.all(this.readyP); }
  /** Runs the jobs, the longest first (by sessions), and returns the session kills per hour of each, in order. */
  run(jobs: Job[]): Promise<number[][]> {
    const out: number[][] = new Array(jobs.length);
    const order = jobs.map((_, i) => i).sort((a, b) => (jobs[b] as Job).n - (jobs[a] as Job).n);
    let next = 0;
    let done = 0;
    return new Promise((resolve, reject) => {
      if (jobs.length === 0) { resolve(out); return; }
      const feed = (w: Worker): void => {
        if (next >= order.length) return;
        const i = order[next++] as number;
        w.postMessage({ i, job: jobs[i] });
      };
      for (const w of this.workers) {
        const on = (m: { i: number; kph: number[] }) => {
          if (m.kph === undefined) return;
          out[m.i] = m.kph;
          done += 1;
          if (done === jobs.length) {
            for (const x of this.workers) {
              x.removeAllListeners('message');
              x.removeAllListeners('error');
            }
            resolve(out);
          } else feed(w);
        };
        w.on('message', on);
        w.once('error', reject);
        feed(w);
      }
    });
  }
  close(): Promise<number[]> { return Promise.all(this.workers.map((w) => w.terminate())); }
}

export const W = (L: number): number => levelWeight(L, 'xp');
const avg = (xs: readonly number[]): number => xs.reduce((a, x) => a + x, 0) / xs.length;
/** Per-session time over levels: Σ level weight / kills per hour (as the duel). */
export function timesOf(kphByLevel: readonly number[][], levels: readonly number[]): number[] {
  const n = Math.min(...kphByLevel.map((k) => k.length));
  return Array.from({ length: n }, (_, i) => levels.reduce((t, L, j) => t + W(L) / Math.max((kphByLevel[j] as number[])[i] as number, 1e-9), 0));
}
export interface Cmp { pct: number; lo: number; hi: number; sig: boolean }
/** Paired relative difference of means of a against b, in percent, with a 95% interval. */
export function paired(a: readonly number[], b: readonly number[]): Cmp {
  const n = Math.min(a.length, b.length);
  const d = Array.from({ length: n }, (_, i) => (a[i] as number) - (b[i] as number));
  const md = avg(d);
  const sd = Math.sqrt(d.reduce((s, x) => s + (x - md) ** 2, 0) / Math.max(1, n - 1));
  const half = (1.96 * sd) / Math.sqrt(n);
  const mb = avg(b.slice(0, n));
  return { pct: (100 * md) / mb, lo: (100 * (md - half)) / mb, hi: (100 * (md + half)) / mb, sig: md - half > 0 || md + half < 0 };
}
export const mean = avg;
export const fmt = (c: Cmp): string => `${c.pct >= 0 ? '+' : ''}${c.pct.toFixed(3)}% [${c.lo.toFixed(3)}, ${c.hi.toFixed(3)}]${c.sig ? ' *' : ''}`;

/** Applies a patch of genes (a level rule) on top of a rotation. */
export const applyPatch = (g: G, p: G | undefined): G => (p ? { ...g, ...p } : g);

export interface NbOpts { pet: boolean; brand: boolean; siphon: boolean; fillers?: string[]; dots?: string[] }
/** Every rotation one change away: an effect on or off, a time-to-kill floor (per effect or the shared one), the second filler (none, or any condition × filler), the Searing Pain order, and optionally the main filler. */
export function neighbours(g: G, o: NbOpts): G[] {
  const out: G[] = [];
  const dots = o.dots ?? ['coe', 'agony', 'corruption', 'immolate', ...(o.siphon ? ['siphon'] : [])];
  for (const k of dots) out.push({ ...g, [k]: !g[k] });
  for (const k of DOT_KEYS) if (g[k]) for (const v of MIN_TTKS) if (v !== (g.dotTtk?.[k] ?? g.minTtkSec)) out.push({ ...g, dotTtk: { ...(g.dotTtk ?? {}), [k]: v } });
  for (const v of MIN_TTKS) if (v !== g.minTtkSec) out.push({ ...g, minTtkSec: v });
  if (g.alt) {
    const { alt: _a, ...rest } = g;
    out.push(rest);
  }
  for (const when of ALT_WHENS) {
    if (when === 'pet_dead' && !o.pet) continue;
    for (const f of ALT_FILLERS) {
      if (f === g.filler || f === 'wrack') continue;
      if (g.alt?.when === when && g.alt.filler === f) continue;
      out.push({ ...g, alt: { when, filler: f } });
    }
  }
  if (o.brand) out.push(withBrandOrder(g, !g.brandAfterDots));
  for (const f of o.fillers ?? []) {
    if (f === g.filler) continue;
    const { alt, ...rest } = g;
    out.push(alt && alt.filler === f ? { ...rest, filler: f } : { ...g, filler: f });
  }
  return out;
}

/** How a rotation really plays at these levels (dead steps left out): equal keys play the same. */
export function playKey(g: G, pets: { pet: string | null; sacrificed: string | null }, variant: unknown, levels: readonly number[]): string {
  return levels.map((L) => effectiveKey({ id: 'x', genes: g, pets } as never, L, ranksAt(variant, L))).join('|');
}

/** A short label of what changed from a to b. */
export function moveLabel(a: G, b: G): string {
  const parts: string[] = [];
  for (const k of ['coe', 'agony', 'corruption', 'siphon', 'immolate', 'drainSoulFinisher']) if (!!a[k] !== !!b[k]) parts.push(`${k} ${b[k] ? 'on' : 'off'}`);
  if (a.minTtkSec !== b.minTtkSec) parts.push(`minTtk ${a.minTtkSec}→${b.minTtkSec}`);
  for (const k of DOT_KEYS) {
    const x = a.dotTtk?.[k];
    const y = b.dotTtk?.[k];
    if (x !== y) parts.push(`ttk ${k} ${x ?? '-'}→${y ?? '-'}`);
  }
  const alt = (g: G): string => (g.alt ? `${g.alt.when}:${g.alt.filler}` : 'none');
  if (alt(a) !== alt(b)) parts.push(`alt ${alt(a)}→${alt(b)}`);
  if (!!a.brandAfterDots !== !!b.brandAfterDots) parts.push(`Searing Pain ${b.brandAfterDots ? 'after' : 'before'} the DoTs`);
  if (a.filler !== b.filler) parts.push(`filler ${a.filler}→${b.filler}`);
  return parts.join(', ') || 'same';
}

/** The single changes with the part of the rotation they change, and every pair of changes to two different parts. */
export function neighboursWithPairs(g: G, o: NbOpts): G[] {
  const singles: { dim: string; g: G }[] = [];
  const dots = o.dots ?? ['coe', 'agony', 'corruption', 'immolate', ...(o.siphon ? ['siphon'] : [])];
  for (const k of dots) singles.push({ dim: k, g: { ...g, [k]: !g[k] } });
  for (const k of DOT_KEYS) if (g[k]) for (const v of MIN_TTKS) if (v !== (g.dotTtk?.[k] ?? g.minTtkSec)) singles.push({ dim: `ttk:${k}`, g: { ...g, dotTtk: { ...(g.dotTtk ?? {}), [k]: v } } });
  for (const v of MIN_TTKS) if (v !== g.minTtkSec) singles.push({ dim: 'minTtk', g: { ...g, minTtkSec: v } });
  if (g.alt) {
    const { alt: _a, ...rest } = g;
    singles.push({ dim: 'alt', g: rest });
  }
  for (const when of ALT_WHENS) {
    if (when === 'pet_dead' && !o.pet) continue;
    for (const f of ALT_FILLERS) {
      if (f === g.filler || f === 'wrack') continue;
      if (g.alt?.when === when && g.alt.filler === f) continue;
      singles.push({ dim: 'alt', g: { ...g, alt: { when, filler: f } } });
    }
  }
  if (o.brand) singles.push({ dim: 'brand', g: withBrandOrder(g, !g.brandAfterDots) });
  // a pair: the second change applied on top of the first (each changes its own part)
  const merge = (a: G, b: G): G => {
    const out: G = { ...a };
    for (const k of Object.keys({ ...g, ...b })) {
      if (k === 'dotTtk') continue;
      if (JSON.stringify(b[k]) !== JSON.stringify(g[k])) out[k] = b[k];
    }
    if (!('alt' in b) && 'alt' in g) delete out.alt;
    const dt = { ...(g.dotTtk ?? {}), ...(a.dotTtk ?? {}) };
    for (const [k, v] of Object.entries(b.dotTtk ?? {})) if (v !== g.dotTtk?.[k]) dt[k] = v;
    if (Object.keys(dt).length) out.dotTtk = dt;
    return out;
  };
  const out = singles.map((s) => s.g);
  for (let i = 0; i < singles.length; i++)
    for (let j = i + 1; j < singles.length; j++) {
      const a = singles[i]!, b = singles[j]!;
      if (a.dim === b.dim) continue;
      out.push(merge(a.g, b.g));
    }
  return out;
}
