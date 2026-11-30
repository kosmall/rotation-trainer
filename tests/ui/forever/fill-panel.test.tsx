// "Uzupełnij talenty symulacjami" in the custom build tab: the points of the player stay, the found points are added after a preview.
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { loadVariant, picksAt } from '../../../src/forever/builds';
import type { DiscoverOptions } from '../../../src/forever/discover/engine';
import { validatePicks } from '../../../src/forever/talents';
import { runJob } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { CUSTOM_STORAGE_KEY, copyOfBuiltIn, emptyBuild, type CustomBuildData } from '../../../src/forever/web/custom';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import type { CharacterTuning } from '../../../src/ui/forever/useCharacter';

const runner: JobRunner = async (req, o) => runJob({ ...req, settings: { ...req.settings, sessions: 5 } } as typeof req, o?.onProgress);
const tuning = (toLevel: number): CharacterTuning => ({
  toLevel,
  budget: {
    complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 },
    // a tuner stage here would be a bug: the button searches talents only
    tune: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] },
    respec: { evals: 40, searchSessions: 2, confirmSessions: 4 },
  },
});
const signals: AbortSignal[] = [];
const stages: string[] = [];
const inline = (o: DiscoverOptions, s: AbortSignal) => {
  signals.push(s);
  const pool = discoverPool(o, 1, s, () => null);
  return {
    ...pool,
    runner: ((tasks: { kind: string }[], onDone: (r: unknown) => void) => {
      for (const t of tasks) stages.push(t.kind);
      return (pool.runner as (t: unknown, d: unknown) => Promise<unknown[]>)(tasks, onDone);
    }) as typeof pool.runner,
  };
};
const wait = { timeout: 90000 };
const full = copyOfBuiltIn('DT_SS', 'Mój');
const cutAt = (n: number): CustomBuildData => ({ ...full, picks: full.picks.slice(0, n) });

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  signals.length = 0;
  stages.length = 0;
});

const store = (b: CustomBuildData) => window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [b], active: b.name, included: [] }));
const open = (toLevel = 52, pool: Parameters<typeof ForeverApp>[0]['discoverPool'] = inline) => render(<ForeverApp view="custom" runner={runner} discoverPool={pool} characterTuning={tuning(toLevel)} />);
const stored = () => (JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').builds as CustomBuildData[])[0] as CustomBuildData;
const button = () => screen.getByRole('button', { name: 'Uzupełnij talenty symulacjami' }) as HTMLButtonElement;
const panel = () => screen.getByRole('region', { name: 'Uzupełnij talenty symulacjami' });

describe('Uzupełnij talenty symulacjami', () => {
  it('sits in the custom build tab, starts at the level of the points the build has and plays the defaults', async () => {
    store(cutAt(36));
    open();
    expect(await screen.findByText('36/51')).toBeTruthy();
    expect(button().disabled).toBe(false);
    expect(panel().textContent).toMatch(/Twoje punkty zostają \(36, level 45\)/);
    expect(panel().textContent).toMatch(/levelach 46–59/);
    expect((screen.getByLabelText('Uzupełnij: zakres') as HTMLSelectElement).value).toBe('full');
    expect((screen.getByLabelText('Uzupełnij: waga levelów') as HTMLSelectElement).value).toBe('xp');
    expect(screen.queryByRole('table', { name: 'Uzupełnione punkty' })).toBeNull();
  });

  it('shows the found points as a preview, changes nothing, and adds them after the points of the player on "Dodaj do buildu"', async () => {
    const mine = cutAt(36);
    store(mine);
    open();
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    fireEvent.click(button());
    const table = await screen.findByRole('table', { name: 'Uzupełnione punkty' }, wait);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual(['46', '47', '48', '49', '50', '51', '52']);
    expect(Number(within(rows[0] as HTMLElement).getAllByRole('cell')[2]?.textContent)).toBeGreaterThan(0);
    expect(panel().textContent).toMatch(/kills\/h na levelach 46–52/);
    // talents only: the rotation tuner does not run
    expect(stages.length).toBeGreaterThan(0);
    expect(stages.some((k) => k.startsWith('tune'))).toBe(false);
    // a preview: the build is as it was
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);

    fireEvent.click(screen.getByRole('button', { name: 'Dodaj do buildu' }));
    const after = stored();
    expect(after.picks).toHaveLength(43);
    expect(after.picks.slice(0, 36)).toEqual(mine.picks);
    expect(validatePicks(after.picks).ok).toBe(true);
    expect({ ...after, picks: [] }).toEqual({ ...mine, picks: [] });
    expect(screen.getByText('43/51')).toBeTruthy();
    expect(screen.queryByRole('table', { name: 'Uzupełnione punkty' })).toBeNull();
    expect(screen.getByText(/Dodano 7 punktów \(levele 46–52\)/)).toBeTruthy();
    // the added points are in the order list
    expect(within(screen.getByRole('list', { name: 'Kolejność punktów' })).getAllByRole('listitem')).toHaveLength(43);
  }, 120000);

  it('"Odrzuć" drops the preview and leaves the build as it was', async () => {
    store(cutAt(36));
    open();
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    fireEvent.click(button());
    await screen.findByRole('table', { name: 'Uzupełnione punkty' }, wait);
    fireEvent.click(screen.getByRole('button', { name: 'Odrzuć' }));
    expect(screen.queryByRole('table', { name: 'Uzupełnione punkty' })).toBeNull();
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
  }, 120000);

  it('a result is hidden as soon as the build changes (it was made for other points)', async () => {
    store(cutAt(36));
    open();
    fireEvent.click(button());
    await screen.findByRole('table', { name: 'Uzupełnione punkty' }, wait);
    const add = screen.getAllByRole('button', { name: /^Dodaj punkt:/ }).find((b) => !(b as HTMLButtonElement).disabled) as HTMLElement;
    fireEvent.click(add);
    expect(screen.getByText('37/51')).toBeTruthy();
    expect(screen.queryByRole('table', { name: 'Uzupełnione punkty' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Dodaj do buildu' })).toBeNull();
  }, 120000);

  it('a build that already has the points of level 59 cannot be completed', async () => {
    store(cutAt(50));
    open();
    expect(await screen.findByText('50/51')).toBeTruthy();
    expect(button().disabled).toBe(true);
    expect(panel().textContent).toMatch(/Build ma już punkty do levelu 59/);
    fireEvent.click(button());
    expect(signals).toHaveLength(0);
    store(full);
    cleanup();
    open();
    expect(await screen.findByText('51/51')).toBeTruthy();
    expect(button().disabled).toBe(true);
  });

  it('one point short of level 59 adds exactly one point (49 points, the hook ends at level 59)', async () => {
    store(cutAt(49));
    open(59);
    expect(await screen.findByText('49/51')).toBeTruthy();
    fireEvent.click(button());
    await screen.findByRole('table', { name: 'Uzupełnione punkty' }, wait);
    fireEvent.click(screen.getByRole('button', { name: 'Dodaj do buildu' }));
    expect(stored().picks).toHaveLength(50);
    expect(stored().picks.slice(0, 49)).toEqual(full.picks.slice(0, 49));
    expect(validatePicks(stored().picks).ok).toBe(true);
  }, 120000);

  it('completes an empty build from level 10', async () => {
    store(emptyBuild('Pusty'));
    open(14);
    expect(await screen.findByText('0/51')).toBeTruthy();
    expect(panel().textContent).toMatch(/levelach 10–59/);
    fireEvent.click(button());
    const table = await screen.findByRole('table', { name: 'Uzupełnione punkty' }, wait);
    expect(within(table).getAllByRole('row').slice(1).map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual(['10', '11', '12', '13', '14']);
    fireEvent.click(screen.getByRole('button', { name: 'Dodaj do buildu' }));
    expect(stored().picks).toHaveLength(5);
    expect(validatePicks(stored().picks).ok).toBe(true);
  }, 120000);

  it('warns about spent points the model has no effect for and still completes', async () => {
    const p = picksAt(loadVariant('DT_SS'), 60);
    store({ ...full, name: 'Martwy', picks: [...p.slice(0, 5), 'grim_reach', ...p.slice(5, 38)] });
    open();
    fireEvent.click(button());
    expect((await screen.findByText(/Wydane punkty bez efektu w modelu: .*Grim Reach/, undefined, wait)).textContent).toMatch(/Grim Reach/);
    expect(screen.getByRole('table', { name: 'Uzupełnione punkty' })).toBeTruthy();
  }, 120000);

  it('"Przerwij" stops the run and leaves no result and no change', async () => {
    store(cutAt(36));
    open();
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    fireEvent.click(button());
    fireEvent.click(await screen.findByRole('button', { name: 'Przerwij' }));
    await waitFor(() => expect(button()).toBeTruthy(), wait);
    expect(screen.queryByRole('table', { name: 'Uzupełnione punkty' })).toBeNull();
    expect(panel().textContent).toMatch(/Przerwano\. Build bez zmian\./);
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
    expect(signals.at(-1)?.aborted).toBe(true);
  }, 120000);

  it('shows the error of a failing run and changes nothing', async () => {
    store(cutAt(36));
    const failing = (_o: DiscoverOptions, s: AbortSignal) => {
      signals.push(s);
      return { runner: () => Promise.reject(new Error('boom')), close: () => undefined };
    };
    open(52, failing as never);
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    fireEvent.click(button());
    expect((await within(panel()).findByRole('alert', undefined, wait)).textContent).toMatch(/boom/);
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
  }, 60000);

  it('leaving the tab while it runs aborts the run', async () => {
    store(cutAt(36));
    open();
    fireEvent.click(button());
    await screen.findByRole('button', { name: 'Przerwij' });
    cleanup();
    expect(signals.at(-1)?.aborted).toBe(true);
  }, 60000);

  it('the quick range and the XP/equal weighting are choices, locked while it runs', async () => {
    store(cutAt(36));
    open();
    const range = screen.getByLabelText('Uzupełnij: zakres') as HTMLSelectElement;
    fireEvent.change(range, { target: { value: 'quick' } });
    expect(range.value).toBe('quick');
    const w = screen.getByLabelText('Uzupełnij: waga levelów') as HTMLSelectElement;
    fireEvent.change(w, { target: { value: 'equal' } });
    fireEvent.click(button());
    await screen.findByRole('button', { name: 'Przerwij' });
    expect(range.disabled).toBe(true);
    expect(w.disabled).toBe(true);
    await screen.findByRole('table', { name: 'Uzupełnione punkty' }, wait);
    expect(panel().textContent).not.toMatch(/ważone XP/);
  }, 120000);
});
