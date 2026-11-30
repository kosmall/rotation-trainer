// `npm run forever:builtin-compare -- --builds A,B,C [--levels 40,45,50] [--mobs 1,2] [--sessions 150] [--profile average] [--param key=value ...]`
// Built-in builds side by side at the given levels: kills per hour, and for every build after the first the paired difference to
// the first one (`*` = significant, 95% interval of the paired sessions). The Life Tap policy follows the pull size (1 mob: BEST_1MOB, 2: BEST_2MOB).
import { loadVariant, VARIANT_IDS } from '../src/forever/builds';
import { pairedDiff } from '../src/forever/duel';
import { runCell } from '../src/forever/runner';
import type { Params } from '../src/forever/types';
import { DEFAULT_SETTINGS, paramsOf } from '../src/forever/web/api';

const args = process.argv.slice(2);
const all = (name: string): string[] => args.flatMap((x, i) => (x === `--${name}` && args[i + 1] && !args[i + 1]!.startsWith('--') ? [args[i + 1] as string] : []));
const arg = (name: string, fallback: string): string => all(name)[0] ?? fallback;
const fail = (msg: string): never => {
  console.error(`forever:builtin-compare: ${msg}`);
  process.exit(1);
};
const ids = arg('builds', '').split(',').filter(Boolean);
if (ids.length < 2) fail('--builds needs at least two build ids');
for (const id of ids) if (!VARIANT_IDS.includes(id)) fail(`unknown build ${id}; valid: ${VARIANT_IDS.join(', ')}`);
const levels = arg('levels', '40,45,50,55,59').split(',').map(Number);
const mobsList = arg('mobs', '1').split(',').map(Number);
for (const m of mobsList) if (m !== 1 && m !== 2) fail(`--mobs takes 1 or 2, got ${m}`);
const sessions = Number(arg('sessions', '150'));
const profile = arg('profile', 'average');
const overrides: Record<string, unknown> = {};
for (const kv of all('param')) {
  const [k, v] = kv.split('=');
  if (!k || v === undefined) fail(`--param needs key=value, got ${kv}`);
  overrides[k!] = v === 'true' ? true : v === 'false' ? false : Number.isNaN(Number(v)) ? v : Number(v);
}

for (const mobs of mobsList as (1 | 2)[]) {
  const policy = mobs === 1 ? 'BEST_1MOB' : 'BEST_2MOB';
  console.log(`\n== ${mobs} mob(s) per pull, policy ${policy}, profile ${profile}, ${sessions} sessions${Object.keys(overrides).length ? `, ${kvText(overrides)}` : ''}`);
  console.log(`level | ${ids.map((i) => i.padEnd(24)).join('| ')}`);
  for (const level of levels) {
    const params = { ...paramsOf({ ...DEFAULT_SETTINGS, level, mobs, policy }), ...(overrides as Partial<Params>) } as Params;
    const cells = ids.map((id) => runCell({ variant: loadVariant(id), level, profile, params, mobs }, sessions, 777_000));
    const ref = cells[0]!;
    const out = cells.map((c, i) => {
      const k = c.metrics.killsPerHour.toFixed(1);
      if (i === 0) return `${k} (reference)`.padEnd(24);
      const d = pairedDiff(c.raw, ref.raw).killsPerHour;
      const sig = d.ci95[0] > 0 || d.ci95[1] < 0 ? '*' : '';
      return `${k} (${d.mean >= 0 ? '+' : ''}${d.mean.toFixed(1)}${sig})`.padEnd(24);
    });
    console.log(`${String(level).padStart(5)} | ${out.join('| ')}`);
  }
}
console.log('\n(* = difference to the first build significant, 95% paired interval)');

function kvText(o: Record<string, unknown>): string {
  return Object.entries(o).map(([k, v]) => `${k}=${String(v)}`).join(' ');
}
