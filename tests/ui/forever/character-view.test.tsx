import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { loadVariant, picksAt } from '../../../src/forever/builds';
import type { DiscoverOptions } from '../../../src/forever/discover/engine';
import { runJob } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { CUSTOM_STORAGE_KEY, copyOfBuiltIn, type CustomBuildData } from '../../../src/forever/web/custom';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import type { CharacterTuning } from '../../../src/ui/forever/useCharacter';

const runner: JobRunner = async (req, o) => runJob({ ...req, settings: { ...req.settings, sessions: 5 } } as typeof req, o?.onProgress);
const tuning: CharacterTuning = {
  toLevel: 52,
  budget: {
    complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 },
    tune: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] },
    respec: { evals: 40, searchSessions: 2, confirmSessions: 4 },
  },
};
const signals: AbortSignal[] = [];
const inline = (o: DiscoverOptions, s: AbortSignal) => {
  signals.push(s);
  return discoverPool(o, 1, s, () => null);
};
const wait = { timeout: 90000 };
const full = copyOfBuiltIn('DT_SS', 'Postać');
const cut: CustomBuildData = { ...full, picks: full.picks.slice(0, 39) };

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  signals.length = 0;
});

const store = (b: CustomBuildData = cut) => window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [b], active: b.name, included: [] }));
const level = (n: number) => window.localStorage.setItem('wow-forever-sim:settings:v1', JSON.stringify({ level: n }));
const open = (pool: Parameters<typeof ForeverApp>[0]['discoverPool'] = inline) => render(<ForeverApp view="character" runner={runner} discoverPool={pool} characterTuning={tuning} />);
const storedBuilds = () => JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').builds as (CustomBuildData & { rules?: unknown[] })[];
const count = () => screen.getByRole('button', { name: 'Policz' });

describe('Moja postać: what to take next', () => {
  it('is a tab of the simulator', () => {
    store();
    level(50);
    open();
    expect(screen.getByRole('link', { name: 'Moja postać' }).getAttribute('href')).toBe('#/forever/character');
  });
  it('without a custom build points to the place where one is made', () => {
    open();
    expect(screen.getByText(/Nie masz jeszcze własnego buildu/)).toBeTruthy();
    expect(within(screen.getByRole('region', { name: 'Moja postać' })).getByRole('link', { name: /Własny build/ })).toBeTruthy();
  });
  it('plans the levels after the spent points and marks the points to spend now', async () => {
    store();
    level(50);
    open();
    expect(screen.getByText(/Wydane punkty: 39\/41/)).toBeTruthy();
    fireEvent.click(count());
    const table = await screen.findByRole('table', { name: 'Co dalej' }, wait);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual(expect.arrayContaining([expect.stringMatching(/^49/), expect.stringMatching(/^52/)]));
    expect(rows.filter((r) => /teraz/.test(r.textContent ?? '')).map((r) => Number.parseInt(r.textContent ?? '', 10))).toEqual([49, 50]);
    expect(screen.getByText(/kills\/h na levelach 49–52/)).toBeTruthy();
  }, 120000);
  it('warns about spent points the model has no effect for', async () => {
    const p = picksAt(loadVariant('DT_SS'), 60);
    store({ ...full, name: 'Martwy', picks: [...p.slice(0, 5), 'grim_reach', ...p.slice(5, 38)] });
    level(50);
    open();
    fireEvent.click(count());
    expect((await screen.findByText(/Wydane punkty bez efektu w modelu: .*Grim Reach/, undefined, wait)).textContent).toMatch(/Grim Reach/);
  }, 120000);
  it('saves the plan as a new build and leaves the build of the player as it was', async () => {
    store();
    level(50);
    open();
    const before = JSON.stringify(storedBuilds()[0]);
    fireEvent.click(count());
    fireEvent.click(await screen.findByRole('button', { name: 'Zapisz jako build' }, wait));
    const builds = storedBuilds();
    expect(builds.map((b) => b.name)).toEqual(['Postać', 'Plan od L50: Postać']);
    expect(JSON.stringify(builds[0])).toBe(before);
    expect(builds[1]?.picks).toHaveLength(43);
    expect(builds[1]?.picks.slice(0, 39)).toEqual(cut.picks);
  }, 120000);
  it('"Przerwij" stops the run and leaves no result and no change', async () => {
    store();
    level(50);
    open();
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    fireEvent.click(count());
    fireEvent.click(await screen.findByRole('button', { name: 'Przerwij' }));
    await waitFor(() => expect(count()).toBeTruthy(), wait);
    expect(screen.queryByRole('table', { name: 'Co dalej' })).toBeNull();
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
    expect(signals.at(-1)?.aborted).toBe(true);
  }, 120000);
  it('shows the error of a failing run and changes nothing', async () => {
    store();
    level(50);
    const failing = (_o: DiscoverOptions, s: AbortSignal) => {
      signals.push(s);
      return { runner: () => Promise.reject(new Error('boom')), close: () => undefined };
    };
    open(failing as never);
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    fireEvent.click(count());
    expect((await screen.findByRole('alert', undefined, wait)).textContent).toMatch(/boom/);
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
  }, 60000);
  it('leaving the tab while it runs aborts the run', async () => {
    store();
    level(50);
    open();
    fireEvent.click(count());
    await screen.findByRole('button', { name: 'Przerwij' });
    cleanup();
    expect(signals.at(-1)?.aborted).toBe(true);
  }, 60000);
  it('hides a result that belongs to other settings', async () => {
    store();
    level(50);
    open();
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    fireEvent.change(screen.getByLabelText(/Level postaci:/), { target: { value: '51' } });
    expect(screen.queryByRole('table', { name: 'Co dalej' })).toBeNull();
  }, 120000);
});
