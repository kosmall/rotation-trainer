// The build facts say when Demonic Sacrifice really lasts: next to a summoned demon only with Demonic Pact (level 40).
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { customVariant, loadOrder, loadVariant } from '../../../src/forever/builds';
import { loadParams } from '../../../src/forever/data/load';
import { runJob, type JobRequest } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { emptyBuild } from '../../../src/forever/web/custom';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';
import { RotationFlow } from '../../../src/ui/forever/RotationsView';

const runner: JobRunner = { run: (request: JobRequest) => Promise.resolve(runJob(request)), dispose() {} } as unknown as JobRunner;

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

/** The text of a fact row (`dt` label, then the `dd` with its icons and text), or undefined without the row. */
const row = (label: string): string | undefined => screen.queryAllByText(label, { selector: 'dt' })[0]?.nextElementSibling?.lastElementChild?.textContent ?? undefined;

const open = (view: 'builds' | 'rotations', level: number, id: string) => {
  window.localStorage.setItem('wow-forever-sim:settings:v1', JSON.stringify({ level }));
  render(<ForeverApp view={view} runner={runner} />);
  fireEvent.change(screen.getByLabelText('Build'), { target: { value: id } });
};

describe('the Demonic Sacrifice row of a build', () => {
  for (const view of ['builds', 'rotations'] as const) {
    it(`${view}: before Demonic Pact it says the sacrifice does not work yet`, () => {
      open(view, 37, 'DEMO_SAC_SB1');
      expect(row('Poświęcony')).toBe('Voidwalker: działa od levelu 40 (Demonic Pact), na levelu 37 jeszcze nie');
      expect(row('Pet')).not.toContain('poświęcony');
    });
    it(`${view}: from level 40 it says it works`, () => {
      open(view, 40, 'DEMO_SAC_SB1');
      expect(row('Poświęcony')).toBe('Voidwalker: działa');
    });
  }

  it('rotations: the stand-in note stays with the pet', () => {
    open('rotations', 37, 'DEMO_SAC_SB1');
    expect(row('Pet')).toBe('Succubus (od levelu 20; wcześniej Voidwalker)');
  });

  it('a build without a sacrifice has no such row', () => {
    open('builds', 37, 'DT_SS');
    expect(row('Poświęcony')).toBeUndefined();
  });

  it('a build that never takes Demonic Pact says the sacrifice does not work in it', () => {
    // the talents of the first 30 points stop short of Demonic Pact
    const picks = loadOrder(loadVariant('DEMO_SAC_SB1').order).slice(0, 30);
    const v = customVariant({ ...emptyBuild('bez Pactu'), pet: 'succubus', sacrificed: 'voidwalker', picks });
    render(<RotationFlow v={v} params={loadParams()} level={50} mobs={1} />);
    expect(row('Poświęcony')).toBe('Voidwalker: nie działa w tym buildzie (potrzebne Demonic Sacrifice i Demonic Pact)');
  });

  it('without a chosen level it names the level the sacrifice starts to work', () => {
    render(<RotationFlow v={loadVariant('DEMO_IMPSAC_DL')} params={loadParams()} />);
    expect(row('Poświęcony')).toBe('Imp: działa od levelu 40 (Demonic Pact)');
  });
});
