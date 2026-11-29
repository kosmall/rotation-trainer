import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { loadParams } from '../../../src/forever/data/load';
import { completeBuilds, runCompleteTask, type CompletedBuild, type CompleteRunner } from '../../../src/forever/discover/complete';
import { discover, inlineRunner, QUICK_BUDGET, type DiscoverOptions, type DiscoverResult } from '../../../src/forever/discover/engine';
import { DEFAULT_SETTINGS } from '../../../src/forever/web/api';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { robustScenarios } from '../../../src/forever/web/robust';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import { DISCOVER_STORAGE_KEY, type DiscoverTuning, type PoolFactory } from '../../../src/ui/forever/useDiscover';

const settings = { ...DEFAULT_SETTINGS, level: 40 };
const params = loadParams({ session_pulls: 3 });
const complete = { restarts: 1, sessions: 1, maxSims: 4, finalSessions: 2 };
const tuning: DiscoverTuning = { completeBudget: complete, tuneBudget: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] }, toLevel: 43, robustSessions: 1 };
const wait = { timeout: 180000 };

let result: DiscoverResult;
let two: CompletedBuild[];
const signals: AbortSignal[] = [];

beforeAll(async () => {
  const o: DiscoverOptions = {
    level: 40, profile: 'average', mobs: 1, seed: 1, perk: 0, top: 1, params,
    budget: { ...QUICK_BUDGET, keep: 8, perFamilyMin: 1, screen: { starts: 1, evals: 3, sessions: 1 }, search: { starts: 1, evals: 4, sessions: 1 }, final: 4, finalSessions: 4 },
    space: { fillers: ['drain_life', 'sb_r1'], minTtk: [6], pets: ['imp', 'voidwalker'], sacrifice: false, maxDots: 1 },
  };
  result = await discover(o, inlineRunner(o));
  expect(result.otherArchetypes?.length).toBeGreaterThan(0);
  const run: CompleteRunner = async (list, onDone) => list.map((t) => (onDone(runCompleteTask(t)), runCompleteTask(t)));
  const rows = [result.top[0]!, result.otherArchetypes![0]!].map((t) => ({ rank: t.rank, label: t.label, combo: t.combo, ranks: t.ranks }));
  two = await completeBuilds(rows, { fromLevel: 40, toLevel: 43, profile: 'average', mobs: 1, params, seed: 1, weighting: 'xp' }, complete, run);
}, 120000);

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  signals.length = 0;
});

const store = (completions: CompletedBuild[]) => window.localStorage.setItem(DISCOVER_STORAGE_KEY, JSON.stringify({ settings: { ...settings, sessions: 5 }, budget: 'quick', result, completions }));
const stored = () => JSON.parse(window.localStorage.getItem(DISCOVER_STORAGE_KEY) ?? '{}') as { completions?: { rank: number }[] };
const inline: PoolFactory = (o, s) => {
  signals.push(s);
  return discoverPool(o, 1, s, () => null);
};
const app = (pool: PoolFactory = inline) => render(<ForeverApp view="discover" discoverPool={pool} discoverTuning={tuning} />);
const check = () => screen.getByRole('button', { name: 'Sprawdź odporność' });
const cells = (r: HTMLElement): string[] => within(r).getAllByRole('cell').map((c) => c.textContent ?? '');

describe('Odkrywanie: odporność dróg na założenia', () => {
  it('is offered with at least two completions', () => {
    store(two);
    app();
    expect(check()).toBeTruthy();
    cleanup();
    store([two[0] as CompletedBuild]);
    app();
    expect(screen.queryByRole('button', { name: 'Sprawdź odporność' })).toBeNull();
  });
  it('ranks the completed paths by their loss across the scenarios and shows every scenario', async () => {
    store(two);
    app();
    fireEvent.click(check());
    const table = await screen.findByRole('table', { name: 'Odporność' }, wait);
    const rows = within(table).getAllByRole('row').slice(1);
    const n = robustScenarios({ ...settings, sessions: 5 }).length;
    expect(rows).toHaveLength(2);
    expect(rows[0]?.className).toContain('fv-best');
    const mean = rows.map((r) => Number.parseFloat(cells(r)[2] as string));
    expect(mean[0]).toBeLessThanOrEqual(mean[1] as number);
    for (const r of rows) {
      expect(cells(r)[2]).toMatch(/^\d+\.\d%$/);
      expect(cells(r)[3]).toMatch(/^\d+\.\d%$/);
      expect(cells(r)[4]).toMatch(new RegExp(`^\\d+/${n}$`));
    }
    const matrix = screen.getByRole('table', { name: 'Wyniki w scenariuszach', hidden: true });
    expect(within(matrix).getAllByRole('row', { hidden: true }).slice(1)).toHaveLength(n);
    expect(within(matrix).getAllByRole('columnheader', { hidden: true })).toHaveLength(3);
    expect(screen.getByText(/poniżej około 1%/)).toBeTruthy();
  }, 240000);
  it('the result goes away when the completions change', async () => {
    store(two);
    app();
    fireEvent.click(check());
    await screen.findByRole('table', { name: 'Odporność' }, wait);
    fireEvent.click(screen.getByRole('checkbox', { name: `Uzupełnij #${two[1]?.rank}` }));
    fireEvent.click(screen.getByRole('button', { name: /^Uzupełnij do 43/ }));
    await waitFor(() => expect(screen.queryByRole('table', { name: 'Odporność' })).toBeNull(), wait);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Sprawdź odporność' })).toBeTruthy(), wait);
  }, 360000);
  it('"Przerwij" stops the check and leaves the completions', async () => {
    store(two);
    let hang = true;
    const pool: PoolFactory = (o, s) => {
      const real = inline(o, s);
      return {
        runner: (tasks, onDone) => (hang ? new Promise((_, reject) => s.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))) : real.runner(tasks, onDone)),
        close: () => real.close(),
      };
    };
    app(pool);
    fireEvent.click(check());
    fireEvent.click(await screen.findByRole('button', { name: 'Przerwij' }));
    expect(await screen.findByText(/Przerwano/, undefined, wait)).toBeTruthy();
    expect(screen.queryByRole('table', { name: 'Odporność' })).toBeNull();
    expect(stored().completions?.map((c) => c.rank)).toEqual(two.map((c) => c.rank));
    expect(signals.at(-1)?.aborted).toBe(true);
    hang = false;
  }, 120000);
  it('shows the error of a failing check and keeps the completions', async () => {
    store(two);
    const failing: PoolFactory = (_o, s) => {
      signals.push(s);
      return { runner: () => Promise.reject(new Error('boom')), close: () => undefined };
    };
    app(failing);
    fireEvent.click(check());
    expect((await screen.findByRole('alert', undefined, wait)).textContent).toMatch(/boom/);
    expect(stored().completions).toHaveLength(2);
    expect(screen.queryByRole('table', { name: 'Odporność' })).toBeNull();
  }, 120000);
});
