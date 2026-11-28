import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { LevelRule } from '../../../src/forever/level-rules';
import { runJob } from '../../../src/forever/web/api';
import type { JobRunner } from '../../../src/forever/web/client';
import { CUSTOM_STORAGE_KEY, DEFAULT_GENES } from '../../../src/forever/web/custom';
import { ForeverApp } from '../../../src/ui/forever/ForeverApp';

const runner: JobRunner = async (req, o) => runJob({ ...req, settings: { ...req.settings, sessions: 5 } } as typeof req, o?.onProgress);

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const stored = (rules?: LevelRule[]) =>
  window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify({ builds: [{ name: 'Mój', picks: ['suppression'], rotation: 'affliction', filler: 'wrack', rank: 'max', pet: 'imp', sacrificed: null, ...(rules ? { rules } : {}) }], active: 'Mój', included: [] }));
const saved = (): LevelRule[] | undefined => JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').builds.find((b: { name: string }) => b.name === 'Mój')?.rules;
const open = async () => {
  render(<ForeverApp view="custom" runner={runner} />);
  await screen.findByText(/Punkty:/);
};
const add = () => fireEvent.click(screen.getByRole('button', { name: 'Dodaj regułę' }));
const field = (name: string) => screen.getByLabelText(name) as HTMLInputElement | HTMLSelectElement;
const set = (name: string, value: string) => fireEvent.change(field(name), { target: { value } });

describe('rules editor in the custom build tab', () => {
  it('adds a rule that rotates from level 40 and saves it with the build', async () => {
    stored();
    await open();
    add();
    expect(saved()).toEqual([{ fromLevel: 40, genes: DEFAULT_GENES }]);
  });
  it('edits the level bounds; an empty "Do levelu" means no bound', async () => {
    stored();
    await open();
    add();
    set('Od levelu (reguła 1)', '45');
    set('Do levelu (reguła 1)', '50');
    expect(saved()?.[0]).toMatchObject({ fromLevel: 45, toLevel: 50 });
    set('Do levelu (reguła 1)', '');
    expect(saved()?.[0]?.toLevel).toBeUndefined();
  });
  it('picks the pull sizes a rule applies to', async () => {
    stored();
    await open();
    add();
    set('Pulle (reguła 1)', '2+');
    expect(saved()?.[0]).toMatchObject({ minMobs: 2 });
    expect(saved()?.[0]?.maxMobs).toBeUndefined();
    set('Pulle (reguła 1)', '1');
    expect(saved()?.[0]).toMatchObject({ maxMobs: 1 });
    expect(saved()?.[0]?.minMobs).toBeUndefined();
    set('Pulle (reguła 1)', '2');
    expect(saved()?.[0]).toMatchObject({ minMobs: 2, maxMobs: 2 });
    set('Pulle (reguła 1)', '');
    expect(saved()?.[0]?.minMobs).toBeUndefined();
    expect(saved()?.[0]?.maxMobs).toBeUndefined();
  });
  it('shows the gene controls of a rule rotation and keeps a rule with only a pet', async () => {
    stored([{ fromLevel: 45, pet: 'succubus' }]);
    await open();
    expect(screen.queryByRole('group', { name: 'Rotacja reguły 1' })).toBeNull();
    set('Rotacja (reguła 1)', 'genes');
    const group = screen.getByRole('group', { name: 'Rotacja reguły 1' });
    fireEvent.click(within(group).getByLabelText('Bane of Agony'));
    expect(saved()?.[0]).toMatchObject({ pet: 'succubus', genes: { ...DEFAULT_GENES, agony: false } });
    set('Rotacja (reguła 1)', 'none');
    expect(saved()).toEqual([{ fromLevel: 45, pet: 'succubus' }]);
  });
  it('a rule with nothing left to change is removed', async () => {
    stored([{ fromLevel: 45, pet: 'succubus' }]);
    await open();
    set('Pet (reguła 1)', '');
    expect(saved()).toBeUndefined();
  });
  it('sets the demon of a rule', async () => {
    stored();
    await open();
    add();
    set('Pet (reguła 1)', 'felhunter');
    expect(saved()?.[0]).toMatchObject({ genes: DEFAULT_GENES, pet: 'felhunter' });
  });
  it('warns when two rules overlap and stops warning after one is removed', async () => {
    stored();
    await open();
    add();
    add();
    const warn = screen.getByRole('status', { name: 'Nakładanie reguł' });
    expect(warn.textContent).toMatch(/Reguły 1 i 2 nakładają się/);
    fireEvent.click(screen.getByRole('button', { name: 'Usuń regułę 1' }));
    expect(screen.queryByRole('status', { name: 'Nakładanie reguł' })).toBeNull();
    expect(saved()).toHaveLength(1);
  });
  it('sorts the rules by level when "Od levelu" loses focus', async () => {
    stored();
    await open();
    add();
    add();
    set('Od levelu (reguła 2)', '30');
    fireEvent.blur(field('Od levelu (reguła 2)'));
    expect(saved()?.map((r) => r.fromLevel)).toEqual([30, 40]);
  });
  it('a duplicated build has its own copy of the rules', async () => {
    stored([{ fromLevel: 45, pet: 'succubus' }]);
    await open();
    fireEvent.click(screen.getByRole('button', { name: 'Duplikuj' }));
    set('Od levelu (reguła 1)', '50');
    const builds = JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY) ?? '{}').builds as { name: string; rules?: LevelRule[] }[];
    expect(builds.find((b) => b.name === 'Mój')?.rules?.[0]?.fromLevel).toBe(45);
    expect(builds.find((b) => b.name === 'Mój (kopia)')?.rules?.[0]?.fromLevel).toBe(50);
  });

  it('does not save an invalid rule, says why, and saves the rule once it is valid', async () => {
    stored();
    await open();
    add();
    set('Do levelu (reguła 1)', '4');
    expect(screen.getByRole('alert').textContent).toMatch(/Reguła 1.*Do levelu/);
    expect(saved()).toEqual([{ fromLevel: 40, genes: DEFAULT_GENES }]);
    expect((field('Do levelu (reguła 1)') as HTMLInputElement).value).toBe('4');
    set('Do levelu (reguła 1)', '45');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(saved()?.[0]).toMatchObject({ fromLevel: 40, toLevel: 45 });
  });
  it('a level outside 1-60 is not saved either', async () => {
    stored();
    await open();
    add();
    set('Od levelu (reguła 1)', '0');
    expect(screen.getByRole('alert').textContent).toMatch(/Reguła 1.*Od levelu/);
    set('Od levelu (reguła 1)', '61');
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(saved()?.[0]?.fromLevel).toBe(40);
    set('Od levelu (reguła 1)', '60');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(saved()?.[0]?.fromLevel).toBe(60);
  });
});
