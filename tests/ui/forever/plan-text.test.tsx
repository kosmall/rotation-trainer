import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { loadParams } from '../../../src/forever/data/load';
import { completeBuilds, runCompleteTask, type CompletedBuild, type CompleteRunner } from '../../../src/forever/discover/complete';
import { discover, inlineRunner, QUICK_BUDGET, type DiscoverOptions, type DiscoverResult } from '../../../src/forever/discover/engine';
import { planToJson, planToMarkdown, type PlanExport } from '../../../src/forever/plan-export';
import { runJob, DEFAULT_SETTINGS } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { CUSTOM_STORAGE_KEY, copyOfBuiltIn, type CustomBuildData } from '../../../src/forever/web/custom';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import { PlanText } from '../../../src/ui/forever/PlanText';
import { DISCOVER_STORAGE_KEY, type DiscoverTuning } from '../../../src/ui/forever/useDiscover';
import type { CharacterTuning } from '../../../src/ui/forever/useCharacter';

const plan: PlanExport = {
  title: 'Plan testowy',
  fromLevel: 40,
  toLevel: 42,
  weighting: 'xp',
  avgKph: 123.45,
  pet: 'Imp',
  rotation: 'Drain Life',
  notes: [],
  start: [{ talent: 'Improved Corruption', rank: 5, maxRank: 5, modelled: true }],
  steps: [
    { level: 41, talent: 'Master Demonologist', rank: 1, maxRank: 5, kph: 120, rotation: '', modelled: true },
    { level: 42, talent: 'Master Demonologist', rank: 2, maxRank: 5, kph: 121, rotation: '', modelled: true },
  ],
};

const setClipboard = (writeText: ((t: string) => Promise<void>) | undefined) => Object.defineProperty(navigator, 'clipboard', { value: writeText ? { writeText } : undefined, configurable: true });
afterEach(() => {
  cleanup();
  window.localStorage.clear();
  setClipboard(undefined);
});

describe('PlanText', () => {
  it('shows the plan as text and copies it, or the JSON', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);
    render(<PlanText plan={plan} />);
    const field = screen.getByLabelText('Plan jako tekst', { selector: 'textarea' }) as HTMLTextAreaElement;
    expect(field.readOnly).toBe(true);
    expect(field.value).toBe(planToMarkdown(plan));
    fireEvent.click(screen.getByRole('button', { name: 'Kopiuj' }));
    expect(await screen.findByText('Skopiowano')).toBeTruthy();
    expect(writeText).toHaveBeenLastCalledWith(planToMarkdown(plan));
    fireEvent.click(screen.getByRole('button', { name: 'Kopiuj JSON' }));
    await waitFor(() => expect(writeText).toHaveBeenLastCalledWith(planToJson(plan)));
  });
  it('without a clipboard nothing throws and the text stays selectable (the JSON replaces it when asked for)', async () => {
    setClipboard(undefined);
    render(<PlanText plan={plan} />);
    fireEvent.click(screen.getByRole('button', { name: 'Kopiuj' }));
    expect(await screen.findByText('Zaznaczono, skopiuj skrótem klawiszowym')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Kopiuj JSON' }));
    await waitFor(() => expect((screen.getByLabelText('Plan jako tekst', { selector: 'textarea' }) as HTMLTextAreaElement).value).toBe(planToJson(plan)));
  });
  it('a clipboard that refuses is handled like a missing one', async () => {
    setClipboard(() => Promise.reject(new Error('denied')));
    render(<PlanText plan={plan} />);
    fireEvent.click(screen.getByRole('button', { name: 'Kopiuj' }));
    expect(await screen.findByText('Zaznaczono, skopiuj skrótem klawiszowym')).toBeTruthy();
  });
});

describe('the plan in the Discover card', () => {
  const params = loadParams({ session_pulls: 3 });
  const complete = { restarts: 1, sessions: 1, maxSims: 4, finalSessions: 2 };
  const tuning: DiscoverTuning = { completeBudget: complete, toLevel: 43 };
  let result: DiscoverResult;
  let done: CompletedBuild;
  beforeAll(async () => {
    const o: DiscoverOptions = {
      level: 40, profile: 'average', mobs: 1, seed: 1, perk: 0, top: 2, params,
      budget: { ...QUICK_BUDGET, keep: 3, perFamilyMin: 1, screen: { starts: 1, evals: 3, sessions: 1 }, search: { starts: 1, evals: 4, sessions: 1 }, final: 4, finalSessions: 4 },
      space: { fillers: ['drain_life', 'sb_r1'], minTtk: [6], pets: ['imp'], sacrifice: false, maxDots: 1 },
    };
    result = await discover(o, inlineRunner(o));
    const run: CompleteRunner = async (list, onDone) => list.map((t) => (onDone(runCompleteTask(t)), runCompleteTask(t)));
    const t = result.top[0]!;
    [done] = (await completeBuilds([{ rank: t.rank, label: t.label, combo: t.combo, ranks: t.ranks }], { fromLevel: 40, toLevel: 43, profile: 'average', mobs: 1, params, seed: 1, weighting: 'xp' }, complete, run)) as [CompletedBuild];
  }, 120000);
  it('every completed build has the block, with its levels and points', () => {
    window.localStorage.setItem(DISCOVER_STORAGE_KEY, JSON.stringify({ settings: { ...DEFAULT_SETTINGS, level: 40, sessions: 5 }, budget: 'quick', result, completions: [done] }));
    render(<ForeverApp view="discover" discoverPool={(o, s) => discoverPool(o, 1, s, () => null)} discoverTuning={tuning} />);
    const card = screen.getByRole('article');
    const field = within(card).getByLabelText('Plan jako tekst', { selector: 'textarea' }) as HTMLTextAreaElement;
    expect(field.value.split('\n')[0]).toBe(`# ${done.label}`);
    expect(field.value).toContain('Levele 41-43');
    expect(field.value).toContain('ważone XP');
    for (const p of done.perLevel) expect(field.value).toContain(`| ${p.level} |`);
  });
});

describe('the plan in Moja postać', () => {
  const runner: JobRunner = async (req, o) => runJob({ ...req, settings: { ...req.settings, sessions: 5 } } as typeof req, o?.onProgress);
  const tuning: CharacterTuning = { toLevel: 52, budget: { complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 }, tune: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] }, respec: { evals: 40, searchSessions: 2, confirmSessions: 4 } } };
  const full = copyOfBuiltIn('DT_SS', 'Postać');
  const cut: CustomBuildData = { ...full, picks: full.picks.slice(0, 39) };
  it('has the block after "Policz", with the first level of the path', async () => {
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [cut], active: cut.name, included: [] }));
    window.localStorage.setItem('wow-forever-sim:settings:v1', JSON.stringify({ level: 50 }));
    render(<ForeverApp view="character" runner={runner} discoverPool={(o, s) => discoverPool(o, 1, s, () => null)} characterTuning={tuning} />);
    fireEvent.click(screen.getByRole('button', { name: 'Policz' }));
    const field = (await screen.findByLabelText('Plan jako tekst', { selector: 'textarea' }, { timeout: 90000 })) as HTMLTextAreaElement;
    expect(field.value).toContain('# Plan od L50: Postać');
    expect(field.value).toContain('## Talenty na levelu 48');
    expect(field.value).toContain('| 49 |');
  }, 120000);
});
