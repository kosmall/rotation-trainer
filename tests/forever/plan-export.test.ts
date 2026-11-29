import { describe, expect, it } from 'vitest';
import { loadParams } from '../../src/forever/data/load';
import { loadVariant, ranksAt } from '../../src/forever/builds';
import { characterPlan, type CharacterInput, type CharacterResult, type CharacterRunner } from '../../src/forever/character';
import type { CompletedBuild } from '../../src/forever/discover/complete';
import type { Combo } from '../../src/forever/discover/space';
import { legalNext } from '../../src/forever/discover/talent-search';
import { planOfCharacter, planOfCompleted, planToJson, planToMarkdown } from '../../src/forever/plan-export';
import { FILLER_NAME, rotationLabel, type RotationGenes } from '../../src/forever/rotation-genes';
import { TALENT_BY_ID, type Ranks } from '../../src/forever/talents';
import type { TunePlan } from '../../src/forever/tune';
import { discoverOptions } from '../../src/forever/web/discover';
import { DEFAULT_SETTINGS } from '../../src/forever/web/api';
import { copyOfBuiltIn } from '../../src/forever/web/custom';
import { runAnyTask, type AnyTask } from '../../src/forever/web/discover-tasks';

const G: RotationGenes = { coe: true, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'drain_life' };
const G2: RotationGenes = { ...G, filler: 'wrack_hp70' };
// the start build at level 36 still has room to take a talent it already ranks twice more (unholy_power 3/5)
const base: Ranks = ranksAt(loadVariant('DT_SS'), 36);
const add = (r: Ranks, id: string): Ranks => ({ ...r, [id]: (r[id] ?? 0) + 1 });
// a talent the start build already has at 1 or 2 ranks and that is legal to take twice more
const repeated = legalNext(base).find((id) => (base[id] ?? 0) > 0 && (base[id] ?? 0) + 2 <= (TALENT_BY_ID.get(id)?.maxRank ?? 0)) as string;
const other = legalNext(add(add(base, repeated), repeated)).find((id) => id !== repeated) as string;
const path = [repeated, repeated, other];
const name = (id: string): string => TALENT_BY_ID.get(id)?.name ?? id;
const max = (id: string): number => TALENT_BY_ID.get(id)?.maxRank ?? 0;

const completed = (extra: Partial<CompletedBuild> = {}, ranks: Ranks = base): CompletedBuild => ({
  rank: 1,
  label: 'Demo test',
  combo: { id: 'x|y', genes: G, pets: { pet: 'imp', sacrificed: 'voidwalker' } } as Combo,
  baseRanks: ranks,
  fromLevel: 36,
  toLevel: 39,
  path,
  perLevel: path.map((pick, i) => ({ level: 37 + i, pick, kph: 120 + i })),
  avgKph: 121.04,
  greedyPath: path,
  greedyAvgKph: 120,
  searchCost: 1,
  greedySearchCost: 1,
  ...extra,
});

describe('the premise of the fixtures', () => {
  it('has a talent to take twice more and another one after it', () => {
    expect(repeated).toBeTruthy();
    expect(other).toBeTruthy();
  });
});

describe('planOfCompleted', () => {
  it('counts the ranks cumulatively from the start build', () => {
    const p = planOfCompleted(completed());
    const r0 = base[repeated] ?? 0;
    expect(p.steps.map((s) => [s.level, s.talent, s.rank, s.maxRank])).toEqual([
      [37, name(repeated), r0 + 1, max(repeated)],
      [38, name(repeated), r0 + 2, max(repeated)],
      [39, name(other), (base[other] ?? 0) + 1, max(other)],
    ]);
    expect(p.start.find((s) => s.talent === name(repeated))?.rank).toBe(r0);
    expect(p.start.every((s) => s.rank > 0)).toBe(true);
    const md = planToMarkdown(p);
    expect(md).toContain(`| 37 | ${name(repeated)} (${r0 + 1}/${max(repeated)}) | 120.0 |  |`);
    expect(md).toContain(`| 38 | ${name(repeated)} (${r0 + 2}/${max(repeated)}) | 121.0 |  |`);
    expect(md).toContain(`- ${name(repeated)} ${r0}/${max(repeated)}`);
  });
  it('names the levels, the weighting, the pet with a live sacrifice and the rotation notes', () => {
    const live = { ...base, demonic_sacrifice: 1, demonic_pact: 1 };
    const p = planOfCompleted(completed({ weighting: 'xp', switched: { filler: 'wrack_hp70', level: 38 }, noCurse: true }, live), 'Mój plan');
    const md = planToMarkdown(p);
    expect(md.split('\n')[0]).toBe('# Mój plan');
    expect(md).toContain('Levele 37-39: 121.0 kills/h, ważone XP');
    expect(md).toContain(`**Pet:** Imp (pośw. Voidwalker). **Rotacja:** ${rotationLabel(G)}. Od levelu 38 filler: ${FILLER_NAME.wrack_hp70}. Bez Curse of the Elements.`);
    expect(md).toContain('## Talenty na levelu 36');
    expect(md).toContain('## Kolejne punkty');
    expect(md).toContain('| Level | Talent | Kills/h | Rotacja od tego levelu |');
  });
  it('marks the talents the model has no effect for, in the start build and on the path, and counts their points', () => {
    const dead = { ...base, grim_reach: 2, amplify_curse: 1 };
    const c = completed({}, dead);
    c.perLevel = [{ level: 37, pick: 'grim_reach', kph: 120 }, ...c.perLevel.slice(1)];
    const p = planOfCompleted(c);
    expect(p.start.find((s) => s.talent === name('grim_reach'))?.modelled).toBe(false);
    expect(p.start.find((s) => s.talent === name(repeated))?.modelled).toBe(true);
    expect(p.steps[0]?.modelled).toBe(false);
    expect(p.steps[1]?.modelled).toBe(true);
    const md = planToMarkdown(p);
    expect(md).toContain(`- ${name('grim_reach')} 2/${max('grim_reach')} (bez efektu w modelu)`);
    expect(md).toContain(`| 37 | ${name('grim_reach')} (3/${max('grim_reach')}) (bez efektu w modelu) |`);
    // 2 + 1 points in the start build and 1 on the path
    expect(md).toContain('Punkty, których model nie ocenia: 4 (');
    expect(md).toContain(`${name('grim_reach')} 3`);
    expect(md).toContain(`${name('amplify_curse')} 1`);
    // a plan with only modelled talents has no such line
    expect(planToMarkdown(planOfCompleted(completed())).includes('model nie ocenia')).toBe(false);
  });
  it('a dead sacrifice and no pet are said plainly', () => {
    const md = planToMarkdown(planOfCompleted(completed({ combo: { id: 'x|y', genes: G, pets: { pet: null, sacrificed: null } } as Combo })));
    expect(md).toContain('**Pet:** bez peta.');
    expect(planToMarkdown(planOfCompleted(completed())).includes('pośw.')).toBe(false);
  });
  it('fills the rotation column only on the levels where the tuner changes the rotation', () => {
    const tune = {
      mobs: 1,
      minGainPct: 1,
      fromLevel: 37,
      toLevel: 39,
      levels: [
        { level: 37, genes: null, changed: false, kph: 1, baseKph: 1 },
        { level: 38, genes: G2, changed: true, kph: 1, baseKph: 1 },
        { level: 39, genes: null, changed: true, kph: 1, baseKph: 1 },
      ],
      rules: [{}],
      verify: [],
      baseAvgKph: 1,
      planAvgKph: 1,
      gainPct: 0,
    } as unknown as TunePlan;
    const p = planOfCompleted(completed({ tune }));
    expect(p.steps.map((s) => s.rotation)).toEqual(['', rotationLabel(G2), 'rotacja buildu']);
    expect(planToMarkdown(p)).toContain(`| ${rotationLabel(G2)} |`);
    // tuner levels without rules change nothing
    expect(planOfCompleted(completed({ tune: { ...tune, rules: [] } })).steps.every((s) => s.rotation === '')).toBe(true);
  });
  it('a completion without levels is a plan with no steps and no table', () => {
    const md = planToMarkdown(planOfCompleted(completed({ path: [], perLevel: [], toLevel: 36 })));
    expect(md).toContain('Wszystkie punkty do levelu 36 są już wydane.');
    expect(md).toContain('Brak kolejnych punktów.');
    expect(md.includes('| Level |')).toBe(false);
  });
  it('is deterministic and the JSON is the same plan', () => {
    const a = planOfCompleted(completed({ weighting: 'xp' }));
    expect(planToMarkdown(planOfCompleted(completed({ weighting: 'xp' })))).toBe(planToMarkdown(a));
    expect(JSON.parse(planToJson(a))).toEqual(JSON.parse(JSON.stringify(a)));
  });
});

describe('planOfCharacter', () => {
  const params = loadParams({ session_pulls: 5 });
  const options = discoverOptions(DEFAULT_SETTINGS, 'quick');
  const run: CharacterRunner = async (tasks, onDone) =>
    tasks.map((t) => {
      const r = runAnyTask(options, t as AnyTask) as CharacterResult;
      onDone(r);
      return r;
    });
  const build = copyOfBuiltIn('DT_SS', 'EX plan');
  const input: CharacterInput = { build, level: 50, toLevel: 52, profile: 'average', mobs: 1, params, seed: 7, budget: { complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 } }, weighting: 'xp' };
  it('lists the points of the path after the spent ones, with the plan name and the build rotation', async () => {
    const plan = await characterPlan(input, run);
    const p = planOfCharacter(plan, build);
    expect(p.title).toBe(plan.result.name);
    expect([p.fromLevel, p.toLevel, p.weighting]).toEqual([50, 52, 'xp']);
    expect(p.steps.map((s) => [s.level, s.talent])).toEqual(plan.path.map((r) => [r.level, name(r.pick)]));
    expect(p.start.reduce((a, s) => a + s.rank, 0)).toBe(plan.spent.length);
    expect(p.avgKph).toBe(plan.avgKph);
    expect(planToMarkdown(p)).toContain('## Talenty na levelu 50');
  }, 120000);
});
