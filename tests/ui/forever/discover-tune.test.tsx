import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { loadParams } from '../../../src/forever/data/load';
import { discover, inlineRunner, QUICK_BUDGET, type DiscoverOptions, type DiscoverResult } from '../../../src/forever/discover/engine';
import type { LevelRule } from '../../../src/forever/level-rules';
import { DEFAULT_SETTINGS } from '../../../src/forever/web/api';
import { CUSTOM_STORAGE_KEY } from '../../../src/forever/web/custom';
import { discoverPool } from '../../../src/forever/web/discover-client';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import { DISCOVER_STORAGE_KEY, type DiscoverTuning } from '../../../src/ui/forever/useDiscover';

const settings = { ...DEFAULT_SETTINGS, level: 40 };
let result: DiscoverResult;
const tuning: DiscoverTuning = {
  completeBudget: { restarts: 1, sessions: 1, maxSims: 4, finalSessions: 2 },
  toLevel: 43,
  tuneBudget: { scanSessions: 2, confirmSessions: 4, verifySessions: 4, keep: 1, minTtks: [6], fillers: ['drain_life', 'sb_r1'] },
};
const inline = (o: DiscoverOptions, s: AbortSignal) => discoverPool(o, 1, s, () => null);
const wait = { timeout: 90000 };

beforeAll(async () => {
  const o: DiscoverOptions = {
    level: 40, profile: 'average', mobs: 1, seed: 1, perk: 0, top: 4, params: loadParams({ session_pulls: 3 }),
    budget: { ...QUICK_BUDGET, keep: 3, perFamilyMin: 1, screen: { starts: 1, evals: 3, sessions: 1 }, search: { starts: 1, evals: 4, sessions: 1 }, final: 4, finalSessions: 4 },
    space: { fillers: ['drain_life', 'sb_r1'], minTtk: [6], pets: ['imp'], sacrifice: false, maxDots: 1 },
  };
  result = await discover(o, inlineRunner(o));
}, 60000);

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const store = () => window.localStorage.setItem(DISCOVER_STORAGE_KEY, JSON.stringify({ settings: { ...settings, sessions: 5 }, budget: 'quick', result, simVersion: undefined }));
const stored = () => JSON.parse(window.localStorage.getItem(DISCOVER_STORAGE_KEY) ?? '{}') as { completions?: { rank: number; tune?: { rules: LevelRule[]; gainPct: number } }[] };

describe('Odkrywanie: Uzupełnij finishes with the rotation per level', () => {
  it('shows the verdict of the tuner on the card, names its stages while it runs and saves the rules with the build', async () => {
    store();
    render(<ForeverApp view="discover" discoverPool={inline} discoverTuning={tuning} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Uzupełnij #1' }));
    fireEvent.click(screen.getByRole('button', { name: /^Uzupełnij do 43/ }));
    await screen.findByText(/rotacja po levelach \((przegląd|decyzje|sprawdzenie)/, undefined, wait);
    await screen.findByText(/Uzupełniono: #1/, undefined, wait);
    const card = screen.getByRole('article', { name: /^#1:/ });
    const plan = stored().completions?.find((c) => c.rank === 1)?.tune;
    expect(plan).toBeDefined();
    if ((plan?.rules.length ?? 0) > 0) {
      expect(within(card).getByText(/Z rotacją po levelach: /)).toBeTruthy();
      expect(within(card).getByRole('columnheader', { name: 'Rotacja' })).toBeTruthy();
    } else expect(within(card).getByText('Rotacja po levelach: bez zmian.')).toBeTruthy();
    fireEvent.click(within(card).getByRole('button', { name: 'Zapisz kompletny build #1' }));
    const builds = JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').builds as { rules?: LevelRule[] }[];
    const rules = plan?.rules ?? [];
    expect(builds.at(-1)?.rules).toEqual(rules.length > 0 ? rules : undefined);
  }, 180000);

  it('still shows a completion stored without a rotation plan', async () => {
    store();
    render(<ForeverApp view="discover" discoverPool={inline} discoverTuning={tuning} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Uzupełnij #1' }));
    fireEvent.click(screen.getByRole('button', { name: /^Uzupełnij do 43/ }));
    await screen.findByText(/Uzupełniono: #1/, undefined, wait);
    cleanup();
    const o = stored();
    for (const c of o.completions ?? []) delete c.tune;
    window.localStorage.setItem(DISCOVER_STORAGE_KEY, JSON.stringify({ ...JSON.parse(window.localStorage.getItem(DISCOVER_STORAGE_KEY) ?? '{}'), completions: o.completions }));
    render(<ForeverApp view="discover" discoverPool={inline} discoverTuning={tuning} />);
    const card = screen.getByRole('article', { name: /^#1:/ });
    expect(card.textContent).not.toMatch(/po levelach/);
  }, 180000);
});
