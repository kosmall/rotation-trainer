import { describe, expect, it } from 'vitest';
import ledgerText from '../../docs/forever-data-ledger.md?raw';
import { BLUE_POSTS, LAST_APPLIED_HOTFIX, plDate } from '../../src/forever/blue-posts';
import { SIM_VERSION } from '../../src/forever/version';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ledger: string[] = ledgerText.split('\n');

describe('blue posts checked against the model (data/blue-posts.json)', () => {
  it('has valid dates in order: the hotfixes applied, then the newest post read, then the day of the check', () => {
    expect(BLUE_POSTS.checkedOn).toMatch(DAY);
    expect(BLUE_POSTS.checkedThrough).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    expect(Number.isNaN(Date.parse(BLUE_POSTS.checkedThrough))).toBe(false);
    const dates = BLUE_POSTS.applied.map((h) => h.date);
    expect(dates.length).toBeGreaterThan(0);
    for (const d of dates) expect(Number.isNaN(Date.parse(d)), d).toBe(false);
    for (const d of dates) expect(d).toMatch(DAY);
    expect([...dates].sort()).toEqual(dates);
    expect(new Set(dates).size).toBe(dates.length);
    expect(LAST_APPLIED_HOTFIX).toBe(BLUE_POSTS.applied[dates.length - 1]);
    expect(LAST_APPLIED_HOTFIX.date <= BLUE_POSTS.checkedThrough.slice(0, 10)).toBe(true);
    expect(BLUE_POSTS.checkedThrough.slice(0, 10) <= BLUE_POSTS.checkedOn).toBe(true);
  });

  it('points every hotfix applied to its blue post and to the ledger section that describes it', () => {
    for (const h of BLUE_POSTS.applied) {
      expect(h.url).toMatch(/^https:\/\/us\.forums\.blizzard\.com\/en\/wow\/t\/\d+\/\d+$/);
      expect(h.change.length).toBeGreaterThan(0);
      const heading = ledger.find((l) => l.startsWith(`## ${h.ledgerSection}. `));
      expect(heading, `ledger section ${h.ledgerSection}`).toBeDefined();
      const [y, m, d] = h.date.split('-').map(Number);
      expect(heading).toMatch(new RegExp(`\\b${d} ${MONTHS[m! - 1]} ${y}\\b`));
    }
  });

  it('keeps SIM_VERSION no older than the last hotfix applied: a hotfix that changes the model bumps it', () => {
    const v = SIM_VERSION.slice(0, 10);
    expect(v).toMatch(DAY);
    expect(v >= LAST_APPLIED_HOTFIX.date).toBe(true);
  });

  it('writes dates the Polish way', () => {
    expect(plDate('2026-12-11')).toBe('11.12.2026');
    expect(plDate('2026-12-01')).toBe('1.12.2026');
    expect(plDate('2026-12-12T05:56:24Z')).toBe('12.12.2026');
  });
});
