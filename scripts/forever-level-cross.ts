// `npm run forever:level-cross -- [--a DEMO_SAC_SB1] [--b DEMO_IMPSAC_DL] [--levels 40-59] [--mobs 1,2] [--sessions 120]`
// Level by level: kills per hour of build B minus build A (paired sessions, `*` = significant) and the share of the time still to play that a switch to B
// at level L would save (XP weights of the levels; the cost of the respec in gold is not included). The Life Tap policy follows the pull size.
import { loadVariant } from '../src/forever/builds';
import { pairedDiff } from '../src/forever/duel';
import { runCell } from '../src/forever/runner';
import { DEFAULT_SETTINGS, paramsOf } from '../src/forever/web/api';
import { levelWeight } from '../src/forever/xp';

const args = process.argv.slice(2);
const arg = (name: string, fallback: string): string => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1]!.startsWith('--') ? (args[i + 1] as string) : fallback;
};
const A = arg('a', 'DEMO_SAC_SB1'), B = arg('b', 'DEMO_IMPSAC_DL');
const sessions = Number(arg('sessions', '120'));
const [fromLevel, toLevel] = arg('levels', '40-59').split('-').map(Number) as [number, number];
for (const mobs of arg('mobs', '1,2').split(',').map(Number) as (1 | 2)[]) {
  const policy = mobs === 1 ? 'BEST_1MOB' : 'BEST_2MOB';
  const rows: { level: number; a: number; b: number; d: number; sig: boolean }[] = [];
  for (let level = fromLevel; level <= toLevel; level++) {
    const params = paramsOf({ ...DEFAULT_SETTINGS, level, mobs, policy });
    const ca = runCell({ variant: loadVariant(A), level, profile: 'average', params, mobs }, sessions, 777_000);
    const cb = runCell({ variant: loadVariant(B), level, profile: 'average', params, mobs }, sessions, 777_000);
    const d = pairedDiff(cb.raw, ca.raw).killsPerHour;
    rows.push({ level, a: ca.metrics.killsPerHour, b: cb.metrics.killsPerHour, d: d.mean, sig: d.ci95[0] > 0 || d.ci95[1] < 0 });
  }
  console.log(`\n== ${mobs} mob(s) per pull (${policy}): ${B} minus ${A}, kills/h (* = significant)`);
  console.log(rows.map((r) => `${r.level}:${r.d >= 0 ? '+' : ''}${r.d.toFixed(1)}${r.sig ? '*' : ''}`).join('  '));
  console.log('time saved by switching to ' + B + ' at level L, share of the time still to play (XP weights, respec cost not included):');
  const out: string[] = [];
  for (const L of [42, 45, 46, 48, 50, 52, 55]) {
    const part = rows.filter((r) => r.level >= L);
    const tA = part.reduce((s, r) => s + levelWeight(r.level, 'xp') / r.a, 0);
    const tB = part.reduce((s, r) => s + levelWeight(r.level, 'xp') / r.b, 0);
    out.push(`L${L}: ${(((tA - tB) / tA) * 100).toFixed(1)}%`);
  }
  console.log(out.join('  '));
}
