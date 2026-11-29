import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import i253981 from '../../forever/fixtures/items/253981.json';
import i7057 from '../../forever/fixtures/items/7057.json';
import { loadVariant, picksAt } from '../../../src/forever/builds';
import type { DiscoverOptions } from '../../../src/forever/discover/engine';
import { runJob } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { CUSTOM_STORAGE_KEY, copyOfBuiltIn, type CustomBuildData } from '../../../src/forever/web/custom';
import { GEAR_STORAGE_KEY } from '../../../src/forever/web/gear';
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
  it('after saving, the tab stays on the build of the player with its result, the confirmation and the advisor', async () => {
    store();
    level(50);
    open();
    fireEvent.click(count());
    fireEvent.click(await screen.findByRole('button', { name: 'Zapisz jako build' }, wait));
    expect(screen.getByText(/Zapisano:/).textContent).toMatch(/Plan od L50: Postać/);
    expect((screen.getByLabelText('Build postaci') as HTMLSelectElement).value).toBe('Postać');
    expect(screen.getByRole('table', { name: 'Co dalej' })).toBeTruthy();
    expect((screen.getByRole('button', { name: 'Sprawdź respec' }) as HTMLButtonElement).disabled).toBe(false);
    // the link of the confirmation opens the new build in "Własny build"
    expect(JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').active).toBe('Plan od L50: Postać');
    // a second save is a numbered copy, and all three builds are there after a reload
    fireEvent.click(screen.getByRole('button', { name: 'Zapisz jako build' }));
    expect(storedBuilds().map((b) => b.name)).toEqual(['Postać', 'Plan od L50: Postać', 'Plan od L50: Postać 2']);
    cleanup();
    open();
    expect(within(screen.getByLabelText('Build postaci')).getAllByRole('option')).toHaveLength(3);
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

describe('Moja postać: the character from the addon export', () => {
  const EXPORT = { class: 'warlock', flavor: 'forever', level: 33, name: 'Feliczita', spec: 'affliction', talents: '245202200300013' };
  const NEWER = { ...EXPORT, level: 34, talents: '245212200300013' };
  const WITH_ITEMS = { ...EXPORT, gear: { items: [{ id: 253981 }, null, { id: 7057 }] } };
  const FIX: Record<number, unknown> = { 253981: i253981, 7057: i7057 };
  const fetcher = async (id: number): Promise<unknown> => FIX[id] ?? { error: 'Entity not found' };
  const storedGear = () => window.localStorage.getItem(GEAR_STORAGE_KEY) || null;
  const settingsStored = () => JSON.parse(window.localStorage.getItem('wow-forever-sim:settings:v1') ?? '{}') as { level?: number; profile?: string };
  const app = (itemFetcher: (id: number) => Promise<unknown> = fetcher) => render(<ForeverApp view="character" runner={runner} discoverPool={inline} characterTuning={tuning} itemFetcher={itemFetcher} />);
  const paste = (payload: unknown) => {
    fireEvent.change(screen.getByLabelText('Eksport z addonu'), { target: { value: typeof payload === 'string' ? payload : JSON.stringify(payload) } });
    fireEvent.click(screen.getByRole('button', { name: 'Importuj z addonu' }));
  };

  it('creates the build, selects it and sets the level of the game', () => {
    app();
    paste(EXPORT);
    expect(screen.getByText(/Zaimportowano 24 punktów \(level w grze 33\)/)).toBeTruthy();
    expect((screen.getByLabelText('Build postaci') as HTMLSelectElement).value).toBe('Feliczita (affliction)');
    expect((screen.getByLabelText(/Level postaci:/) as HTMLInputElement).value).toBe('33');
    expect(screen.getByText(/Wydane punkty: 24\/24/)).toBeTruthy();
    expect(storedBuilds().map((b) => b.name)).toEqual(['Feliczita (affliction)']);
  });
  it('fetches the items, keeps them and switches the profile to "Mój sprzęt"', async () => {
    app();
    paste(WITH_ITEMS);
    await waitFor(() => expect(settingsStored().profile).toBe('mine'), wait);
    expect(storedGear()).toContain('Filigreed Shadow Circlet');
    expect(screen.getByText(/Sprzęt zaimportowany/)).toBeTruthy();
  });
  it('a fetch that fails for every item leaves the earlier gear and profile as they were', async () => {
    app((id) => (id === 999 ? Promise.reject(new Error('offline')) : fetcher(id)));
    paste(WITH_ITEMS);
    await waitFor(() => expect(settingsStored().profile).toBe('mine'), wait);
    const gear = storedGear();
    paste({ ...EXPORT, gear: { items: [{ id: 999 }] } });
    expect(await screen.findByText(/Nie udało się pobrać żadnego itemu/, undefined, wait)).toBeTruthy();
    expect(storedGear()).toBe(gear);
    expect(settingsStored().profile).toBe('mine');
  });
  it('drops an answer to a fetch that a newer import or "Zrezygnuj z pobierania" has replaced', async () => {
    const pending: (() => void)[] = [];
    app((id) => new Promise((resolve) => pending.push(() => resolve(FIX[id]))));
    paste(WITH_ITEMS);
    expect(await screen.findByRole('button', { name: 'Zrezygnuj z pobierania' })).toBeTruthy();
    paste(EXPORT);
    pending.forEach((f) => f());
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Zrezygnuj z pobierania' })).toBeNull());
    expect(storedGear()).toBeNull();
    expect(settingsStored().profile).not.toBe('mine');
    pending.length = 0;
    paste(WITH_ITEMS);
    fireEvent.click(await screen.findByRole('button', { name: 'Zrezygnuj z pobierania' }));
    pending.forEach((f) => f());
    await new Promise((r) => setTimeout(r, 50));
    expect(storedGear()).toBeNull();
  });
  it('a re-import changes only the points of the build with that name', () => {
    app();
    paste(EXPORT);
    const first = storedBuilds()[0] as CustomBuildData;
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [{ ...first, rotation: 'demonology', filler: 'shadow_bolt', rank: 1, pet: 'felhunter' }], active: first.name, included: [] }));
    cleanup();
    app();
    paste(NEWER);
    expect(screen.getByText(/Zaktualizowano punkty/)).toBeTruthy();
    const b = storedBuilds()[0] as CustomBuildData;
    expect(b.picks).toHaveLength(25);
    expect([b.rotation, b.pet]).toEqual(['demonology', 'felhunter']);
    expect(storedBuilds()).toHaveLength(1);
  });
  it('refuses broken JSON and another class without changing anything', () => {
    store();
    level(50);
    app();
    const before = [window.localStorage.getItem(CUSTOM_STORAGE_KEY), JSON.stringify(settingsStored())];
    paste('{ not json');
    expect(screen.getByRole('alert').textContent).toMatch(/Import nie powiódł się/);
    paste({ ...EXPORT, class: 'mage' });
    expect(screen.getByRole('alert').textContent).toMatch(/only warlock/);
    expect([window.localStorage.getItem(CUSTOM_STORAGE_KEY), JSON.stringify(settingsStored())]).toEqual(before);
  });
  it('clamps a level outside 10-59', () => {
    app();
    paste({ ...EXPORT, level: 70 });
    expect((screen.getByLabelText(/Level postaci:/) as HTMLInputElement).value).toBe('59');
  });
});

describe('Moja postać: respec advisor', () => {
  const wasteful: CustomBuildData = { ...copyOfBuiltIn('DT_SS', 'RS waste'), picks: picksAt(loadVariant('DEMO_PACT_MAXRANK'), 60) };
  const rich: CharacterTuning = { ...tuning, toLevel: 52, budget: { ...(tuning.budget as NonNullable<CharacterTuning['budget']>), respec: { evals: 500, searchSessions: 3, confirmSessions: 8 } } };
  const openWith = (t: CharacterTuning, pool: Parameters<typeof ForeverApp>[0]['discoverPool'] = inline) => render(<ForeverApp view="character" runner={runner} discoverPool={pool} characterTuning={t} />);
  const advise = () => screen.getByRole('button', { name: 'Sprawdź respec' });
  const threshold = () => screen.getByLabelText('Próg opłacalności respecu (%)') as HTMLInputElement;

  it('is disabled without a plan and enabled after "Policz"', async () => {
    store();
    level(50);
    open();
    expect((advise() as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    expect((advise() as HTMLButtonElement).disabled).toBe(false);
  }, 120000);
  it('says "Opłaca się" for a build of wasted points, names the talents, and the verdict follows the threshold without a rerun', async () => {
    store(wasteful);
    level(50);
    const pools: number[] = [];
    openWith(rich, (o, sg) => {
      pools.push(1);
      return inline(o, sg);
    });
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    fireEvent.click(advise());
    const table = await screen.findByRole('table', { name: 'Doradca respecu' }, wait);
    const row = within(table).getAllByRole('row')[1] as HTMLElement;
    const cells = within(row).getAllByRole('cell').map((c) => c.textContent ?? '');
    expect(cells[0]).toBe('50');
    expect(cells[4]).toBe('Opłaca się');
    expect(cells[5]).toMatch(/\d→\d/);
    const runs = pools.length;
    fireEvent.change(threshold(), { target: { value: '90' } });
    expect(within(screen.getByRole('table', { name: 'Doradca respecu' })).getAllByRole('row')[1]?.textContent).toMatch(/Nie opłaca się/);
    expect(pools.length).toBe(runs);
  }, 240000);
  it('gives a row per respec level and never advises a respec for a build that already has the right talents', async () => {
    store({ ...full, picks: full.picks.slice(0, 41) });
    level(50);
    open();
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    fireEvent.click(advise());
    const table = await screen.findByRole('table', { name: 'Doradca respecu' }, wait);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual(['50']);
    expect(rows.every((r) => /Nie opłaca się|W granicach szumu/.test(r.textContent ?? ''))).toBe(true);
  }, 240000);
  it('hides the advice with its plan, and "Przerwij" during the advice keeps the plan and shows no advice', async () => {
    store();
    level(50);
    // the respec tasks wait until the run is aborted, so the click on "Przerwij" meets a running advice
    let hang = true;
    const pool = (o: DiscoverOptions, sg: AbortSignal) => {
      const real = inline(o, sg);
      return {
        runner: (tasks: { kind: string }[], onDone: never) => (hang && tasks.some((t) => t.kind === 'respec-at') ? new Promise((_, reject) => sg.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))) : real.runner(tasks as never, onDone)),
        close: () => real.close(),
      };
    };
    open(pool as never);
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    fireEvent.click(advise());
    fireEvent.click(await screen.findByRole('button', { name: 'Przerwij' }));
    expect(await screen.findByText(/Przerwano/, undefined, wait)).toBeTruthy();
    expect(screen.getByRole('table', { name: 'Co dalej' })).toBeTruthy();
    expect(screen.queryByRole('table', { name: 'Doradca respecu' })).toBeNull();
    expect(signals.at(-1)?.aborted).toBe(true);
    hang = false;
    fireEvent.click(advise());
    await screen.findByRole('table', { name: 'Doradca respecu' }, wait);
    fireEvent.change(screen.getByLabelText(/Level postaci:/), { target: { value: '51' } });
    expect(screen.queryByRole('table', { name: 'Doradca respecu' })).toBeNull();
    expect(screen.queryByRole('table', { name: 'Co dalej' })).toBeNull();
  }, 240000);
  it('a new "Policz" drops the advice of the earlier plan', async () => {
    store();
    level(50);
    open();
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    fireEvent.click(advise());
    await screen.findByRole('table', { name: 'Doradca respecu' }, wait);
    fireEvent.click(count());
    await screen.findByRole('button', { name: 'Przerwij' });
    expect(screen.queryByRole('table', { name: 'Doradca respecu' })).toBeNull();
  }, 240000);
  it('at the last level says there is nothing left to change', async () => {
    store({ ...full, picks: full.picks.slice(0, 51) });
    level(59);
    render(<ForeverApp view="character" runner={runner} discoverPool={inline} characterTuning={{ budget: tuning.budget as NonNullable<CharacterTuning['budget']> }} />);
    fireEvent.click(count());
    // the plan as text repeats the sentence, so the paragraph is meant
    await screen.findByText(/Wszystkie punkty do levelu 59 są już wydane/, { selector: 'p' }, wait);
    expect(screen.getByText(/Na tym levelu nie ma już czego zmieniać/)).toBeTruthy();
    expect((advise() as HTMLButtonElement).disabled).toBe(true);
  }, 120000);
});

describe('Moja postać: the weighting of levels', () => {
  const select = () => screen.getByLabelText('Waga levelów') as HTMLSelectElement;
  it('defaults to XP, names it in the result, and a result of another weighting is hidden', async () => {
    store();
    level(50);
    open();
    expect(select().value).toBe('xp');
    expect(within(select()).getByRole('option', { name: 'XP do następnego levelu' })).toBeTruthy();
    expect(within(select()).getByRole('option', { name: 'Równa' })).toBeTruthy();
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    expect(screen.getAllByText(/ważone XP/).length).toBeGreaterThan(0);
    fireEvent.change(select(), { target: { value: 'equal' } });
    expect(screen.queryByRole('table', { name: 'Co dalej' })).toBeNull();
    fireEvent.click(count());
    await screen.findByRole('table', { name: 'Co dalej' }, wait);
    expect(screen.queryByText(/ważone XP/)).toBeNull();
  }, 240000);
});
