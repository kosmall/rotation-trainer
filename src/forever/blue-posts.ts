import data from './data/blue-posts.json';

/** A Blizzard hotfix that changed the model. */
export interface AppliedHotfix {
  /** The day Blizzard gives the hotfix entry (YYYY-MM-DD). */
  date: string;
  /** The title of the post. */
  title: string;
  /** The blue post on the WoW: Forever forums. */
  url: string;
  /** What changed, in the post's terms. */
  change: string;
  /** The section of docs/forever-data-ledger.md that quotes the post and says what the model does with it. */
  ledgerSection: number;
}

/** The last check of Blizzard's blue posts against the model (`data/blue-posts.json`). */
export interface BluePostsCheck {
  /** The day of the last check (YYYY-MM-DD). */
  checkedOn: string;
  /** When the newest blue post read was posted (ISO 8601, UTC): the next check starts after it. */
  checkedThrough: string;
  /** Every hotfix that changed the model since the data was read from Wowhead Forever (25 Nov 2026), oldest first. */
  applied: AppliedHotfix[];
}

const { _comment: _, ...check } = data as BluePostsCheck & { _comment: string };

export const BLUE_POSTS: BluePostsCheck = check;

/** The newest hotfix that changed the model: the date of the model's last update from blue posts. */
export const LAST_APPLIED_HOTFIX: AppliedHotfix = check.applied[check.applied.length - 1] as AppliedHotfix;

/** A date or timestamp as Polish text: "2026-12-11" -> "11.12.2026". */
export function plDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${Number(d)}.${m}.${y}`;
}
