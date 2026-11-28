import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { customId, customVariant, loadVariant, picksAt } from '../../../src/forever/builds';
import { loadParams } from '../../../src/forever/data/load';
import type { RotationGenes } from '../../../src/forever/rotation-genes';
import { emptyBuild } from '../../../src/forever/web/custom';
import { BuildsView } from '../../../src/ui/forever/BuildsView';
import { ruleText, rulesText, TITLES } from '../../../src/ui/forever/buildFacts';
import { RotationFlow } from '../../../src/ui/forever/RotationsView';

afterEach(cleanup);

const G: RotationGenes = { coe: false, agony: true, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'drain_life' };
const base = loadVariant('DEMO_PACT_R1');
const withRules = { ...base, rules: [{ fromLevel: 45, genes: G }] };
const params = loadParams();

describe('ruleText', () => {
  it('writes the scope and what changes, in Polish', () => {
    expect(ruleText({ fromLevel: 45, genes: G })).toBe('Od levelu 45: rotacja Agony → Drain Life');
    expect(ruleText({ fromLevel: 20, toLevel: 29, maxMobs: 1, pet: 'succubus' })).toBe('Na levelach 20-29 przy 1 mobie: pet Succubus');
    expect(ruleText({ toLevel: 39, pet: 'imp' })).toBe('Do levelu 39: pet Imp');
    expect(ruleText({ pet: 'imp' }).startsWith('Zawsze: ')).toBe(true);
    expect(ruleText({ fromLevel: 40, minMobs: 2, pet: 'imp' })).toContain('przy 2+ mobach');
    expect(ruleText({ fromLevel: 45, pet: 'imp', genes: G })).toBe('Od levelu 45: rotacja Agony → Drain Life; pet Imp');
  });
  it('rulesText lists every rule of a build, none without rules', () => {
    expect(rulesText(withRules)).toEqual(['Od levelu 45: rotacja Agony → Drain Life']);
    expect(rulesText(base)).toEqual([]);
  });
});

describe('RotationFlow at a level', () => {
  const title = (c: HTMLElement) => c.querySelector('h2')?.textContent;
  it('shows the rotation the rules give at the chosen level', () => {
    expect(title(render(<RotationFlow v={withRules} params={params} level={50} mobs={1} />).container)).toBe('Własna rotacja: Agony → Drain Life');
    cleanup();
    expect(title(render(<RotationFlow v={withRules} params={params} level={40} mobs={1} />).container)).toBe(TITLES.demonology);
    cleanup();
    expect(title(render(<RotationFlow v={withRules} params={params} />).container)).toBe(TITLES.demonology);
  });
  it('lists the level changes only for a build that has rules', () => {
    render(<RotationFlow v={withRules} params={params} level={40} mobs={1} />);
    expect(screen.getByText('Zmiany po levelach')).toBeTruthy();
    expect(screen.getByText('Od levelu 45: rotacja Agony → Drain Life')).toBeTruthy();
    cleanup();
    render(<RotationFlow v={base} params={params} level={40} mobs={1} />);
    expect(screen.queryByText('Zmiany po levelach')).toBeNull();
  });
});

describe('BuildsView at a level', () => {
  it('names the rotation of the chosen level', () => {
    customVariant({ ...emptyBuild('Widok'), picks: picksAt(base, 60), rotation: 'demonology', filler: 'shadow_bolt', rank: 1, rules: [{ fromLevel: 45, genes: G }] });
    const id = customId('Widok');
    render(<BuildsView level={50} mobs={1} ids={[id]} id={id} onIdChange={() => undefined} />);
    expect(screen.getAllByText('Własna rotacja: Agony → Drain Life').length).toBeGreaterThan(0);
    cleanup();
    render(<BuildsView level={40} mobs={1} ids={[id]} id={id} onIdChange={() => undefined} />);
    expect(screen.queryByText('Własna rotacja: Agony → Drain Life')).toBeNull();
  });
});
