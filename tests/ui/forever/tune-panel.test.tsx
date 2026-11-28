import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { DiscoverOptions } from '../../../src/forever/discover/engine';
import type { LevelRule } from '../../../src/forever/level-rules';
import type { RotationGenes } from '../../../src/forever/rotation-genes';
import type { TuneBudget } from '../../../src/forever/tune';
import { runJob } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { CUSTOM_STORAGE_KEY, copyOfBuiltIn } from '../../../src/forever/web/custom';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';

const runner: JobRunner = async (req, o) => runJob({ ...req, settings: { ...req.settings, sessions: 5 } } as typeof req, o?.onProgress);
const WEAK: RotationGenes = { coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' };
const budget: TuneBudget = { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] };
const signals: AbortSignal[] = [];
const inline = (o: DiscoverOptions, s: AbortSignal) => {
  signals.push(s);
  return discoverPool(o, 1, s, () => null);
};

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  signals.length = 0;
});

const store = () => window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [{ ...copyOfBuiltIn('DT_SS', 'Słaby'), genes: WEAK }], active: 'Słaby', included: [] }));
const saved = () => JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').builds[0] as { picks: string[]; rules?: LevelRule[] };
const open = async (tuneTuning: { budget?: TuneBudget; minGainPct?: number } = { budget }, pool = inline) => {
  render(<ForeverApp view="custom" runner={runner} discoverPool={pool} tuneTuning={tuneTuning} />);
  await screen.findByText(/Punkty:/);
};
const put = (name: string, value: string) => fireEvent.change(screen.getByLabelText(name), { target: { value } });
const range = (from: string, to: string) => {
  put('Dopasuj od levelu', from);
  put('Dopasuj do levelu', to);
};
const tune = () => fireEvent.click(screen.getByRole('button', { name: 'Dopasuj' }));
const wait = { timeout: 60000 };

describe('tuning the rotation per level from the custom build tab', () => {
  it('shows a preview and does not touch the build until "Zastosuj"', async () => {
    store();
    await open();
    range('50', '52');
    tune();
    expect(await screen.findByText(/Zysk planu: \+/, undefined, wait)).toBeTruthy();
    const table = screen.getByRole('table', { name: /Plan rotacji/ });
    expect(within(table).getAllByRole('row').length).toBe(4);
    expect(screen.getByRole('button', { name: 'Zastosuj' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Odrzuć' })).toBeTruthy();
    expect(saved().rules).toBeUndefined();
  }, 90000);

  it('"Zastosuj" stores the rules of the plan and the rules editor lists them; "Odrzuć" changes nothing', async () => {
    store();
    await open();
    range('50', '52');
    tune();
    fireEvent.click(await screen.findByRole('button', { name: 'Odrzuć' }, wait));
    expect(saved().rules).toBeUndefined();
    expect(screen.queryByRole('button', { name: 'Zastosuj' })).toBeNull();
    tune();
    fireEvent.click(await screen.findByRole('button', { name: 'Zastosuj' }, wait));
    const rules = saved().rules ?? [];
    expect(rules.length).toBeGreaterThan(0);
    expect(rules.every((r) => r.minMobs === 1 && r.maxMobs === 1 && r.genes?.filler === 'drain_life')).toBe(true);
    expect(screen.getByLabelText('Od levelu (reguła 1)')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Zastosuj' })).toBeNull();
  }, 120000);

  it('"Przerwij" stops the run and leaves the build exactly as it was', async () => {
    store();
    await open();
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    range('50', '52');
    tune();
    fireEvent.click(await screen.findByRole('button', { name: 'Przerwij' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Dopasuj' })).toBeTruthy(), wait);
    expect(screen.queryByText(/Zysk planu/)).toBeNull();
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
    expect(signals.at(-1)?.aborted).toBe(true);
  }, 60000);

  it('a failing run shows the error and leaves the build as it was', async () => {
    store();
    const failing = (_o: DiscoverOptions, s: AbortSignal) => {
      signals.push(s);
      return { runner: () => Promise.reject(new Error('boom')), close: () => undefined };
    };
    await open({ budget }, failing as never);
    const before = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    range('50', '52');
    tune();
    expect((await screen.findByRole('alert', undefined, wait)).textContent).toMatch(/boom/);
    expect(window.localStorage.getItem(CUSTOM_STORAGE_KEY)).toBe(before);
  }, 60000);

  it('says "Bez zmian" and offers nothing to apply when no change reaches the threshold', async () => {
    store();
    await open({ budget, minGainPct: 1000 });
    range('50', '51');
    tune();
    expect(await screen.findByText(/Bez zmian: żadna rotacja nie daje istotnego zysku/, undefined, wait)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Zastosuj' })).toBeNull();
  }, 90000);

  it('a reversed range cannot be started', async () => {
    store();
    await open();
    range('52', '50');
    expect((screen.getByRole('button', { name: 'Dopasuj' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('hides a result that belongs to an earlier version of the build', async () => {
    store();
    await open();
    range('50', '51');
    tune();
    await screen.findByText(/Zysk planu: \+/, undefined, wait);
    fireEvent.click(screen.getByRole('button', { name: 'Usuń punkt 51' }));
    expect(screen.queryByText(/Zysk planu/)).toBeNull();
  }, 90000);

  it('"Oba" tunes for 1 mob and for 2 moby, one result each', async () => {
    store();
    await open();
    range('50', '50');
    put('Dopasuj: pulle', 'both');
    tune();
    await screen.findByText('Pulle: 2 moby', undefined, wait);
    expect(screen.getByText('Pulle: 1 mob')).toBeTruthy();
  }, 120000);

  it('leaving the tab while it runs aborts the run', async () => {
    store();
    await open();
    range('50', '52');
    tune();
    await screen.findByRole('button', { name: 'Przerwij' });
    cleanup();
    expect(signals.at(-1)?.aborted).toBe(true);
  }, 60000);

  it('does not offer a result that would make more than 20 rules, and keeps the rules as they are', async () => {
    const existing: LevelRule[] = Array.from({ length: 20 }, (_, i) => ({ fromLevel: i + 1, toLevel: i + 1, pet: 'imp' as const }));
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [{ ...copyOfBuiltIn('DT_SS', 'Słaby'), genes: WEAK, rules: existing }], active: 'Słaby', included: [] }));
    await open();
    range('50', '52');
    tune();
    await screen.findByText(/Zysk planu: \+/, undefined, wait);
    expect(screen.getByRole('alert').textContent).toMatch(/najwyżej 20/);
    expect((screen.getByRole('button', { name: 'Zastosuj' }) as HTMLButtonElement).disabled).toBe(true);
    expect(saved().rules).toHaveLength(20);
  }, 90000);
});
