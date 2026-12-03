// When the new A_SB_R1 switches from Drain Life to Shadow Bolt r1: traced single-mob pulls at sample levels, the time of the
// first Shadow Bolt after Drain Life against the kill, and the share of the fight spent channelling Drain Life.
// Usage: tsx switch.mts <build.json> [pulls=300]
import { readFileSync } from 'node:fs';
import { R } from './lib.mts';
const { simulatePull } = await import(`${R}/fight.ts`);
const { variantFromJson } = await import(`${R}/builds.ts`);
const { paramsOf, DEFAULT_SETTINGS } = await import(`${R}/web/api.ts`);
const [buildPath, nArg = '300'] = process.argv.slice(2);
const json = buildPath === 'builtin' ? (await import('./lib.mts')).builtinJson(process.env.ID ?? 'A_SB_R1') : JSON.parse(readFileSync(buildPath as string, 'utf8'));
const variant = variantFromJson(json);
const params = paramsOf(DEFAULT_SETTINGS);
const q = (xs: number[], p: number): number => [...xs].sort((a, b) => a - b)[Math.floor(p * (xs.length - 1))] as number;
for (const L of [44, 46, 50, 54, 58]) {
  const fight: number[] = [], left: number[] = [], share: number[] = [], drainFirst: number[] = [];
  const per = new Map<string, number>();
  for (let i = 1; i <= Number(nArg); i++) {
    const r = simulatePull({ variant, level: L, profile: 'average', params, mobs: 1, trace: true } as never, 123_000 + i);
    const ev = (r.trace as string[]).map((s) => {
      const m = /^([\d.]+)s (.*)$/.exec(s);
      return { t: Number(m?.[1]), msg: m?.[2] ?? '' };
    });
    const dies = ev.find((e) => e.msg === 'mob dies');
    if (!dies) continue;
    const casts = ev.filter((e) => e.msg.startsWith('cast '));
    for (const c of casts) { const sp = c.msg.split(' ')[1] as string; per.set(sp, (per.get(sp) ?? 0) + 1); }
    const firstDrain = casts.find((e) => e.msg.startsWith('cast drain_life'));
    const lastDrain = [...casts].reverse().find((e) => e.msg.startsWith('cast drain_life'));
    const sbAfter = lastDrain ? casts.find((e) => e.t > lastDrain.t && e.msg.startsWith('cast shadow_bolt')) : undefined;
    const start = casts[0]?.t ?? 0;
    fight.push(dies.t - start);
    if (firstDrain) drainFirst.push(firstDrain.t - start);
    if (sbAfter) left.push(dies.t - sbAfter.t);
    const drainCasts = casts.filter((e) => e.msg.startsWith('cast drain_life')).length;
    share.push(drainCasts);
  }
  console.log(`L${L}: fight ${q(fight, 0.5).toFixed(1)} s (25-75%: ${q(fight, 0.25).toFixed(1)}-${q(fight, 0.75).toFixed(1)}); first Drain Life at ${drainFirst.length ? q(drainFirst, 0.5).toFixed(1) : '-'} s; Shadow Bolt r1 from ${left.length ? q(left, 0.5).toFixed(1) : '-'} s before the kill (25-75%: ${left.length ? `${q(left, 0.25).toFixed(1)}-${q(left, 0.75).toFixed(1)}` : '-'}), ${left.length}/${fight.length} pulls switch; casts per pull: ${[...per].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / fight.length).toFixed(2)}`).join(', ')}`);
}
