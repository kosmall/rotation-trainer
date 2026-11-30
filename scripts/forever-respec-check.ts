// `npm run forever:respec-check -- [--build DEMO_SAC_SB1] [--mobs 1,2]`
// The respec advisor of "Moja postać" on a built-in build from level 40 (its first 31 points): does a respec of the talents at level 40, 45, 50 or 55
// pay off (rows: the average kills per hour of the rest of the way if you stay and if you respec, the gain and the talents that change)?
import { copyOfBuiltIn } from '../src/forever/web/custom';
import { CHARACTER_QUICK, RESPEC_QUICK, characterPlan, respecAdvice, respecVerdict, type CharacterInput, type CharacterResult, type CharacterRunner } from '../src/forever/character';
import { DEFAULT_SETTINGS, paramsOf } from '../src/forever/web/api';
import { discoverOptions } from '../src/forever/web/discover';
import { runAnyTask, type AnyTask } from '../src/forever/web/discover-tasks';
import { TALENT_BY_ID } from '../src/forever/talents';

const name = (id: string): string => TALENT_BY_ID.get(id)?.name ?? id;
const args = process.argv.slice(2);
const arg = (name: string, fallback: string): string => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1]!.startsWith('--') ? (args[i + 1] as string) : fallback;
};
const BUILD = arg('build', 'DEMO_SAC_SB1');
const main = async (): Promise<void> => {
  for (const mobs of arg('mobs', '1,2').split(',').map(Number) as (1 | 2)[]) {
    const settings = { ...DEFAULT_SETTINGS, level: 40, mobs, policy: mobs === 1 ? 'BEST_1MOB' : 'BEST_2MOB' };
    const options = discoverOptions(settings, 'quick');
    const run: CharacterRunner = async (tasks, onDone) => tasks.map((t) => { const r = runAnyTask(options, t as AnyTask) as CharacterResult; onDone(r); return r; });
    const copy = copyOfBuiltIn(BUILD, 'check');
    const build = { ...copy, picks: copy.picks.slice(0, 31) };   // the 31 points of level 40; the advisor plans the rest
    const inp: CharacterInput = { build, level: 40, toLevel: 59, profile: 'average', mobs, params: paramsOf(settings), seed: 7, budget: CHARACTER_QUICK, weighting: 'xp' };
    const plan = await characterPlan(inp, run);
    console.log(`\n== ${mobs} mob(s): ${BUILD} from level 40, best path, avg ${plan.avgKph.toFixed(1)} kills/h (levels 41-59, XP weights)`);
    const rows = await respecAdvice(plan, inp, RESPEC_QUICK, run);
    for (const r of rows) console.log(`respec at ${r.level}: stay ${r.stayAvgKph.toFixed(1)} -> respec ${r.respecAvgKph.toFixed(1)} (gain ${r.gainPct.toFixed(1)}%, significant ${r.significant}, advised ${respecVerdict(r, 5)})${r.changes.length ? ' changes: ' + r.changes.slice(0, 5).map((c) => `${name(c.talent)} ${c.from}->${c.to}`).join(', ') : ''}`);
  }
};
main().catch((e) => { console.error('ERR', e); process.exit(1); });
