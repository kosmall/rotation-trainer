import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { loadParams } from '../../../src/forever/data/load';
import { archetypeOfRow } from '../../../src/forever/discover/archetype';
import { completeBuilds, runCompleteTask, type CompletedBuild, type CompleteRunner } from '../../../src/forever/discover/complete';
import { discover, inlineRunner, QUICK_BUDGET, type DiscoverOptions, type DiscoverResult } from '../../../src/forever/discover/engine';
import { DEFAULT_SETTINGS } from '../../../src/forever/web/api';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import { DISCOVER_STORAGE_KEY, type DiscoverTuning } from '../../../src/ui/forever/useDiscover';

const settings = { ...DEFAULT_SETTINGS, level: 40 };
const params = loadParams({ session_pulls: 3 });
const complete = { restarts: 1, sessions: 1, maxSims: 4, finalSessions: 2 };
const tuning: DiscoverTuning = { completeBudget: complete, tuneBudget: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] }, toLevel: 43 };
const inline = (o: DiscoverOptions, s: AbortSignal) => discoverPool(o, 1, s, () => null);
const wait = { timeout: 120000 };

let result: DiscoverResult;
let first: CompletedBuild;

beforeAll(async () => {
  const o: DiscoverOptions = {
    level: 40, profile: 'average', mobs: 1, seed: 1, perk: 0, top: 1, params,
    budget: { ...QUICK_BUDGET, keep: 8, perFamilyMin: 1, screen: { starts: 1, evals: 3, sessions: 1 }, search: { starts: 1, evals: 4, sessions: 1 }, final: 4, finalSessions: 4 },
    space: { fillers: ['drain_life', 'sb_r1'], minTtk: [6], pets: ['imp', 'voidwalker'], sacrifice: false, maxDots: 1 },
  };
  result = await discover(o, inlineRunner(o));
  // the premise of these tests: a discovery whose top has one archetype and which found another
  expect(result.otherArchetypes?.length).toBeGreaterThan(0);
  const run: CompleteRunner = async (list, onDone) => list.map((t) => (onDone(runCompleteTask(t)), runCompleteTask(t)));
  const row = result.top[0]!;
  const [done] = await completeBuilds([{ rank: row.rank, label: row.label, combo: row.combo, ranks: row.ranks }], { fromLevel: 40, toLevel: 43, profile: 'average', mobs: 1, params, seed: 1, weighting: 'xp' }, complete, run);
  first = done as CompletedBuild;
}, 120000);

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const store = (extra: Record<string, unknown> = {}, res: DiscoverResult = result) => window.localStorage.setItem(DISCOVER_STORAGE_KEY, JSON.stringify({ settings: { ...settings, sessions: 5 }, budget: 'quick', result: res, ...extra }));
const stored = () => JSON.parse(window.localStorage.getItem(DISCOVER_STORAGE_KEY) ?? '{}') as { completions?: { rank: number; weighting?: string }[] };
const app = () => render(<ForeverApp view="discover" discoverPool={inline} discoverTuning={tuning} />);
const all = () => [...result.top, ...(result.otherArchetypes ?? [])];
const archetypes = (rows = all()) => new Set(rows.map(archetypeOfRow));

describe('Odkrywanie: one build per archetype', () => {
  it('shows the best builds of the other archetypes under the top and counts the archetypes on the button', () => {
    store();
    app();
    expect(screen.getByText('Najlepsze z innych archetypów')).toBeTruthy();
    expect(screen.getByRole('button', { name: `Uzupełnij po jednym na archetyp (${archetypes().size})` })).toBeTruthy();
    expect(screen.getByRole('checkbox', { name: `Uzupełnij #${result.otherArchetypes![0]!.rank}` })).toBeTruthy();
  });
  it('completes one build per archetype and compares the paths, best first, with the weighting named', async () => {
    store();
    app();
    fireEvent.click(screen.getByRole('button', { name: /^Uzupełnij po jednym na archetyp/ }));
    const table = await screen.findByRole('table', { name: 'Porównanie dróg' }, wait);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows).toHaveLength(archetypes().size);
    const cell = (r: HTMLElement, i: number): string => within(r).getAllByRole('cell')[i]?.textContent ?? '';
    const kph = rows.map((r) => Number.parseFloat(cell(r, 2)));
    expect([...kph].sort((a, b) => b - a)).toEqual(kph);
    expect(cell(rows[0] as HTMLElement, 3)).toBe('najlepszy');
    expect(cell(rows[1] as HTMLElement, 3)).toMatch(/^\+\d+\.\d%$/);
    expect(within(table).getByText('Kills/h (ważone XP)')).toBeTruthy();
    expect(screen.getAllByRole('article')[0]?.textContent).toMatch(/ważone XP/);
    expect(new Set(rows.map((r) => cell(r, 1))).size).toBe(rows.length);
  }, 240000);
  it('completing with another weighting replaces the completions made with the first one', async () => {
    store({ completions: [first] });
    app();
    expect(screen.getAllByRole('article')[0]?.textContent).toMatch(/ważone XP/);
    fireEvent.change(screen.getByLabelText('Waga levelów'), { target: { value: 'equal' } });
    fireEvent.click(screen.getByRole('checkbox', { name: `Uzupełnij #${result.otherArchetypes![0]!.rank}` }));
    fireEvent.click(screen.getByRole('button', { name: /^Uzupełnij do 43/ }));
    await waitFor(() => expect(stored().completions?.map((c) => c.rank)).toEqual([result.otherArchetypes![0]!.rank]), wait);
    expect(stored().completions?.every((c) => c.weighting === 'equal')).toBe(true);
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(1));
    expect(screen.getByRole('article').textContent).not.toMatch(/ważone XP/);
  }, 240000);
  it('a completion stored without a weighting reads as equal and is replaced when completing with XP', async () => {
    const { weighting: _w, ...old } = first;
    store({ completions: [old] });
    app();
    expect(screen.getByRole('article').textContent).not.toMatch(/ważone XP/);
    fireEvent.click(screen.getByRole('checkbox', { name: `Uzupełnij #${result.otherArchetypes![0]!.rank}` }));
    fireEvent.click(screen.getByRole('button', { name: /^Uzupełnij do 43/ }));
    await waitFor(() => expect(stored().completions?.map((c) => c.rank)).toEqual([result.otherArchetypes![0]!.rank]), wait);
    expect(stored().completions?.every((c) => c.weighting === 'xp')).toBe(true);
  }, 240000);
  it('a result stored without other archetypes shows only the top and counts only its archetypes', () => {
    const { otherArchetypes: _o, ...plain } = result;
    store({}, plain as DiscoverResult);
    app();
    expect(screen.queryByText('Najlepsze z innych archetypów')).toBeNull();
    expect(screen.getByRole('button', { name: `Uzupełnij po jednym na archetyp (${archetypes(plain.top).size})` })).toBeTruthy();
  });
  it('ignores stored other archetypes it cannot show instead of breaking the view', () => {
    store({}, { ...result, otherArchetypes: [{ rank: 'x' }] } as unknown as DiscoverResult);
    app();
    expect(screen.getByRole('table', { name: 'Najlepsze znalezione buildy' })).toBeTruthy();
    expect(screen.queryByText('Najlepsze z innych archetypów')).toBeNull();
  });
});
