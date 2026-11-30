// From which level a respec to Demonology pays off: one level without a significant difference inside a winning run is noise.
import { describe, expect, it } from 'vitest';
import type { Side } from '../../src/forever/duel';
import { respecFrom, respecFromText } from '../../src/forever/report';

const lv = (n: number, from = 30): number[] => Array.from({ length: n }, (_, i) => from + i);
const w = (s: string): Side[] => [...s].map((c) => (c === 'a' ? 'a' : c === 'b' ? 'b' : 'tie'));

describe('respecFrom', () => {
  it('starts the winning run that reaches the last level', () => {
    expect(respecFrom(lv(6), w('bbaaaa'))).toEqual({ from: 32, skipped: [] });
    expect(respecFrom(lv(4), w('aaaa'))).toEqual({ from: 30, skipped: [] });
  });
  it('a single level without a significant difference between two wins does not end the run and is reported', () => {
    // the first report on the measured mob health: wins 32-52 and 54-59, no significant difference at 53
    expect(respecFrom(lv(6, 50), w('aa-aaa'))).toEqual({ from: 50, skipped: [52] });
    expect(respecFrom(lv(8), w('baa-aa-a'))).toEqual({ from: 31, skipped: [33, 36] });
  });
  it('two levels in a row without a difference, a loss of the respec, or a tie at the end end the run', () => {
    expect(respecFrom(lv(6), w('aa--aa'))).toEqual({ from: 34, skipped: [] });
    expect(respecFrom(lv(6), w('aabaaa'))).toEqual({ from: 33, skipped: [] });
    expect(respecFrom(lv(4), w('aaa-'))).toEqual({ from: null, skipped: [] });
  });
  it('is null when the respec never wins', () => {
    expect(respecFrom(lv(3), w('bb-'))).toEqual({ from: null, skipped: [] });
    expect(respecFrom([], [])).toEqual({ from: null, skipped: [] });
  });
  it('a tie at the very start of the run is not skipped (nothing wins before it)', () => {
    expect(respecFrom(lv(4), w('-aaa'))).toEqual({ from: 31, skipped: [] });
  });
});

describe('respecFromText', () => {
  it('keeps the earlier sentence when nothing was skipped', () => {
    expect(respecFromText(33, 59, [])).toBe('The respec is worth it from level **33** on and stays worth it through 59 in this model (the model does not include the respec cost in gold).');
  });
  it('names the skipped levels as noise', () => {
    expect(respecFromText(32, 59, [53])).toContain('from level **32** on');
    expect(respecFromText(32, 59, [53])).toContain('The level 53 without a significant difference is noise inside the winning run');
    expect(respecFromText(32, 59, [41, 53])).toContain('The levels 41, 53 without a significant difference are noise');
  });
  it('says that the respec never pays off when there is no run', () => {
    expect(respecFromText(null, 59, [])).toBe('The respec never pays off at the tested levels in this model.');
  });
});
