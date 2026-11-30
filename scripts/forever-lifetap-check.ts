// `npm run forever:lifetap-check -- --builds A,B [--levels 40,45,50,55,59] [--mobs 1] [--search-sessions 30] [--sessions 80] [--seed 105]`
// Is the Life Tap policy of the app (`BEST_1MOB` / `BEST_2MOB`) still the best one for these builds on the current model? A coordinate descent starts
// from the policy and looks for better thresholds (on `--search-sessions` sessions per cell); the policy of the app, the original rule (`USER`)
// and the found policy are then scored on fresh seeds (`--sessions`). The policy follows the pull size (1 mob: BEST_1MOB, 2: BEST_2MOB).
import { evaluatePolicy, searchPolicy, type EvalOptions, type PolicyOverrides } from '../src/forever/ltpolicy';
import { POLICIES, POLICY_IDS } from '../src/forever/web/api';
import { VARIANT_IDS } from '../src/forever/builds';

const args = process.argv.slice(2);
const arg = (name: string, fallback: string): string => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1]!.startsWith('--') ? (args[i + 1] as string) : fallback;
};
const fail = (msg: string): never => {
  console.error(`forever:lifetap-check: ${msg}`);
  process.exit(1);
};
const builds = arg('builds', '').split(',').filter(Boolean);
if (!builds.length) fail('--builds needs at least one build id');
for (const id of builds) if (!VARIANT_IDS.includes(id)) fail(`unknown build ${id}; valid: ${VARIANT_IDS.join(', ')}`);
const levels = arg('levels', '40,45,50,55,59').split(',').map(Number);
const mobs = Number(arg('mobs', '1'));
if (mobs !== 1 && mobs !== 2) fail(`--mobs takes 1 or 2, got ${mobs}`);
const appPolicy = mobs === 1 ? 'BEST_1MOB' : 'BEST_2MOB';
if (!POLICY_IDS.includes(appPolicy)) fail(`policy ${appPolicy} missing`);
const searchOpts: EvalOptions = { builds, levels, profile: 'average', sessions: Number(arg('search-sessions', '30')), seed: Number(arg('seed', '105')), mobs };
const checkOpts: EvalOptions = { ...searchOpts, sessions: Number(arg('sessions', '80')), seed: 9001 };
const start = POLICIES[appPolicy]!.params as PolicyOverrides;
const found = searchPolicy(start, searchOpts, 2, 0.4);
console.log(`== builds ${builds.join(', ')}; levels ${levels.join('/')}; ${mobs} mob(s); the model's own mob health`);
console.log(`search from ${appPolicy}: ${found.steps.length} change(s) ${found.steps.map((s) => `${s.key} ${s.from}->${s.to}`).join(', ') || '(none)'}`);
const rows: [string, PolicyOverrides][] = [['USER (the original rule)', POLICIES.USER!.params as PolicyOverrides], [`${appPolicy} (the policy of the app)`, start], ['found now, from the policy of the app', found.best]];
for (const [name, pol] of rows) console.log(`${name.padEnd(40)} mean kills/h on fresh seeds: ${evaluatePolicy(pol, checkOpts).meanKph.toFixed(1)}`);
