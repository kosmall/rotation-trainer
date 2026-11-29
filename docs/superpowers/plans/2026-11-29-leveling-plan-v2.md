# Plan levelowania v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The time of a leveling path is weighted by the XP each level needs (default), and Discovery/Uzupełnij can compare the whole path of the best build of every archetype.

**Architecture:** A small XP module (`xp.ts` plus a data file from cmangos) gives per-level weights. The completion engine takes a `weighting` ('equal' | 'xp') in its context and uses it for the path cost and every average; equal weights stay bit-identical to today. Moja postać and the respec advisor pass the weighting through. The discovery engine additionally evaluates and returns the best row of every archetype outside its top N (`otherArchetypes`); the Discover view completes one per archetype and compares the finished paths in one table.

**Tech Stack:** TypeScript, React, Vitest (jsdom for UI tests), no formatter configured (do not run Prettier).

**Spec:** `docs/superpowers/specs/2026-11-29-leveling-plan-v2-design.md`

## Global Constraints

- Waga levelu = XP do następnego levelu (cmangos `player_xp_for_level`, levels 1-59, np. 35 -> 67100, 59 -> 209800); `levelWeight(level,'xp') = xpForNext(level) / 100000`; `'equal'` = 1 at any level.
- Equal weighting reproduces today's numbers exactly (every existing completion, character and respec test passes unchanged).
- Weighting goes to workers as data (`weighting: 'equal' | 'xp'`), never as a function.
- The tuner (`tune.ts`) and the discovery objective at one level are not changed; `harmonicKph` without weights stays as is.
- `top` of a discovery result stays exactly as today; other archetypes go in the optional `DiscoverResult.otherArchetypes`.
- A stored completion without `weighting` means `'equal'`; completing with another weighting replaces the stored completions of the other one.
- Interface text in Polish, identifiers and code comments in English, README in Polish.
- `SIM_VERSION` is not bumped (discovery at one level and equal-weight results are unchanged).
- Each commit message ends with the two trailer lines: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.

## Review Focus

1. Equal weighting is exactly today's numbers (bit for bit): `harmonicKph` without weights, `pathCost`, `characterPlan` and the respec rows with no `weighting` or with `'equal'` (Tasks 2, 3).
2. Level indexing: the point taken at level L costs `XP(L) / kph(L)` (time spent at L), path levels start at `fromLevel + 1`, the player-plan comparison covers `planned.length` levels from `fromLevel + 1`, respec arms cover X..toLevel (Tasks 2, 3).
3. A stored completion without `weighting` reads as equal, and completing with another weighting never mixes the two in one comparison table (Task 5).
4. A discovery with one archetype, or whose top N already covers every archetype, has no `otherArchetypes`; extras never repeat a row of `top`, at most 6, ranks continue after `top` (Task 4).
5. XP lookups outside 1-59 (a path to level 60, level 0, 35.5) throw a `RangeError` naming the level for `'xp'`; `'equal'` never throws (Task 1).

## File Structure

- Create `src/forever/data/xp.json` (table), `src/forever/xp.ts` (weights), `src/forever/discover/archetype.ts` (archetype key and picking).
- Modify `src/forever/discover/complete.ts`, `src/forever/discover/engine.ts`, `src/forever/character.ts`, `src/ui/forever/useCharacter.ts`, `src/ui/forever/CharacterView.tsx`, `src/ui/forever/useDiscover.ts`, `src/ui/forever/DiscoverView.tsx`, `README.md`, `docs/data-sources.md`.
- Tests: `tests/forever/{xp,complete-weighting,archetype}.test.ts`, extend `tests/forever/{character,respec,discover-engine}.test.ts` and `tests/ui/forever/character-view.test.tsx`, create `tests/ui/forever/discover-archetypes.test.tsx`.

---

### Task 1: XP table and level weights

**Files:**
- Create: `src/forever/data/xp.json`, `src/forever/xp.ts`
- Test: `tests/forever/xp.test.ts`

**Interfaces:**
- Produces (`src/forever/xp.ts`):
  - `type Weighting = 'equal' | 'xp'`; `const WEIGHTINGS: readonly Weighting[] = ['xp', 'equal']`.
  - `xpForNext(level: number): number`: XP from the table for integer levels 1-59, otherwise `RangeError` with the level in the message.
  - `levelWeight(level: number, weighting: Weighting): number`: `'equal'` is 1 for any level (never throws); `'xp'` is `xpForNext(level) / 100000`.
  - `levelWeights(firstLevel: number, count: number, weighting: Weighting): number[]`: `levelWeight` for `firstLevel .. firstLevel + count - 1` (`[]` for count 0).

- [ ] **Step 1: Write the failing tests** in `tests/forever/xp.test.ts`:
  - table: `xpForNext` is 400 at 1, 7600 at 10, 67100 at 35, 90700 at 40, 209800 at 59 and strictly increasing over 1-59.
  - `xpForNext(0)`, `xpForNext(60)`, `xpForNext(35.5)` throw `RangeError` (message contains the level).
  - `levelWeight(35, 'equal')` is 1, also `levelWeight(70, 'equal')` and `levelWeight(0, 'equal')` (no throw); `levelWeight(59, 'xp') / levelWeight(36, 'xp')` is `209800 / 71600`.
  - `levelWeights(36, 3, 'xp')` is `[71600, 76100, 80800].map((x) => x / 100000)`, `levelWeights(36, 3, 'equal')` is `[1, 1, 1]`, `levelWeights(36, 0, 'xp')` is `[]`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/xp.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Create `src/forever/data/xp.json`**: `{ "_comment": ..., "source": "cmangos/mangos-classic sql/base/mangos.sql, table player_xp_for_level", "verify": true, "xpForNextLevel": { "1": 400, ..., "59": 209800 } }`. Fetch the 59 rows `(level,xp)` with `curl -s https://raw.githubusercontent.com/cmangos/mangos-classic/master/sql/base/mangos.sql` (the `INSERT INTO player_xp_for_level VALUES` block) and write the JSON with a script, not by hand. `_comment` says the weights are relative, a Forever server may use other multipliers (`verify`), and the table is XP to go from level N to N+1.
- [ ] **Step 4: Implement `src/forever/xp.ts`** as specified (import the JSON the way `classic_base.json` is imported elsewhere, e.g. `src/forever/data/load.ts`).
- [ ] **Step 5: Run** `npx vitest run tests/forever/xp.test.ts` and `npm run typecheck`. Expected: PASS, no errors.
- [ ] **Step 6: Commit** `feat(forever): XP to the next level as level weights`.

---

### Task 2: Weights in the completion engine

**Files:**
- Modify: `src/forever/discover/complete.ts`
- Test: `tests/forever/complete-weighting.test.ts`

**Interfaces:**
- Consumes: Task 1 (`Weighting`, `levelWeight`, `levelWeights`).
- Produces (`complete.ts`):
  - `CompleteCtx.weighting?: Weighting` (absent = equal); `CompletedBuild.weighting?: Weighting`, present only when `base.weighting` was given.
  - `harmonicKph(kph: readonly number[], weights?: readonly number[]): number`: without `weights` exactly today's code path; with weights `Σw / Σ(w / kph)` (same length).
  - `weightedKph(kph: readonly number[], firstLevel: number, weighting?: Weighting): number`: `harmonicKph` with `levelWeights(firstLevel, kph.length, 'xp')` when `weighting === 'xp'`, else plain `harmonicKph(kph)`.
  - `pathCost(...).cost` is `Σ levelWeight(level, ctx.weighting ?? 'equal') / kph`; `completeBuilds` uses `weightedKph(·, base.fromLevel + 1, base.weighting)` for every average and every comparison (greedy vs best, rotation choice, `avgKph`, `greedyAvgKph`, `fixedAvgKph`). Greedy path and tuner are unchanged (a level's weight cannot change the best point at that level).

- [ ] **Step 1: Write the failing tests** in `tests/forever/complete-weighting.test.ts`:
  - `harmonicKph([100, 50, 80])` is `3 / (1/100 + 1/50 + 1/80)` and `harmonicKph([100, 50, 80], [1, 1, 1])` is `toBe` the same number.
  - `weightedKph(kph, 36, 'equal')` `toBe` `harmonicKph(kph)`; `weightedKph([200, 100], 58, 'xp')` is close (9 digits) to `Σw / Σ(w/k)` with `w = [58, 59].map((l) => xpForNext(l))`.
  - over 24 levels (36-59) with kph falling linearly from 140 to 110, the xp-weighted value is smaller than the equal one (late slow levels weigh more).
  - `pathCost`: with a `KphCache` pre-filled for each (level, ranks) of a 3-point path (key `` `${level}|${modelledKey(ranks)}` ``) the cost with `weighting: 'xp'` is `Σ xpForNext(level)/100000 / kph` and with no weighting `Σ 1/kph` (no simulation runs).
  - `greedyPath` gives the same path for `weighting: 'xp'` and for none (small ctx, 2 levels, sessions 1).
  - `completeBuilds` on one row with a small budget (same pattern as `tests/forever/complete-play.test.ts`): with `weighting: 'xp'` the result has `weighting === 'xp'` and `avgKph` is close to `weightedKph(perLevel kph, fromLevel + 1, 'xp')`; without it there is no `weighting` key and `avgKph` is `harmonicKph(perLevel kph)`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/complete-weighting.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the signatures above in `complete.ts` (`weighting` is part of `CompleteBase` automatically, since it is `Omit<CompleteCtx, ...>`; set `...(base.weighting ? { weighting: base.weighting } : {})` on each `CompletedBuild`).
- [ ] **Step 4: Run** the new file and `npx vitest run tests/forever/discover-complete*.test.ts tests/forever/complete-play.test.ts tests/forever/character.test.ts tests/forever/respec.test.ts`. Expected: PASS with no change to the existing tests.
- [ ] **Step 5: Commit** `feat(forever): the completion engine weights levels by the XP they need`.

---

### Task 3: Moja postać and the respec advisor use the weighting

**Files:**
- Modify: `src/forever/character.ts`, `src/ui/forever/useCharacter.ts`, `src/ui/forever/CharacterView.tsx`
- Test: `tests/forever/character.test.ts`, `tests/forever/respec.test.ts`, `tests/ui/forever/character-view.test.tsx` (extend)

**Interfaces:**
- Consumes: Task 2 (`weightedKph`, `CompleteCtx.weighting`), Task 1.
- Produces:
  - `CharacterInput.weighting?: Weighting`; `CharacterPlan.weighting?: Weighting` (echo, present when given). `characterPlan` puts it in the completion `base` and the plan-comparison `ctx`; `plan.avgKph` and `plan.bestAvgKph` are `weightedKph(..., fromLevel + 1, weighting)`.
  - `RespecCtx.weighting?`; `respecAdvice` copies `input.weighting` to every task; `runRespecTask`'s `timeOf` sums `levelWeight(level, weighting) / kph` per session, and `stayAvgKph = Σw / mean(stayTime)` (and the same for `respecAvgKph`) with `Σw` over the arm's levels (equal weighting gives `levels.length`, as today). `pairedTimeGain` is unchanged.
  - `CharacterRequest.weighting: Weighting` in `useCharacter.ts`; `characterKey` includes it; the input passed to `characterPlan` and `respecAdvice` carries it.
  - `CharacterView`: select `aria-label="Waga levelów"` with options `xp` ("XP do następnego levelu") and `equal` ("Równa"), local state default `'xp'`, part of the request; result lines add `(ważone XP)` after "kills/h na levelach X–Y" and in the respec table headers when the plan's weighting is `'xp'`.

- [ ] **Step 1: Write the failing tests:**
  - `character.test.ts`: with `weighting: 'xp'` (build `full`, level 50, to 52) `plan.weighting` is `'xp'` and `plan.avgKph` is close to `weightedKph(plan.path.map((r) => r.kph), 51, 'xp')`; with `'equal'`, `plan.avgKph` is close to `harmonicKph(...)`; a run with `'equal'` and a run with no weighting have the same `path`, `avgKph`, `greedyAvgKph` and `result.picks`, and the run without it has no `weighting` key.
  - `respec.test.ts`: advice rows with `weighting: 'equal'` are `toEqual` the rows without it (same input, budget, seed); with `'xp'` the rows have the same levels and `changes` count shape but `stayAvgKph` differs from the equal run by more than 1e-6.
  - `character-view.test.tsx`: the select defaults to "XP do następnego levelu"; after "Policz" the text `ważone XP` is shown; choosing "Równa" hides the table "Co dalej" (the plan was made with another weighting) and a new "Policz" shows a result without `ważone XP`.
- [ ] **Step 2: Run** the three files. Expected: FAIL.
- [ ] **Step 3: Implement** the interfaces above (no change to `tune.ts`; the tune stage is not weighted).
- [ ] **Step 4: Run** the three files, then `npx vitest run tests/forever tests/ui/forever` and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): Moja postać and the respec advisor weight levels by XP`.

---

### Task 4: Archetypes in discovery

**Files:**
- Create: `src/forever/discover/archetype.ts`
- Modify: `src/forever/discover/engine.ts`
- Test: `tests/forever/archetype.test.ts`, `tests/forever/discover-engine.test.ts` (extend)

**Interfaces:**
- Produces (`archetype.ts`):
  - `ARCHETYPE_MIN_POINTS = 10`, `MAX_OTHER_ARCHETYPES = 6`.
  - `archetypeKey(perTree: Record<Tree, number>, pets: { pet: PetKind | null; sacrificed: PetKind | null }, sacrificeLive: boolean): string`: `"<trees>|<pet>|<sacrificed>"`; `<trees>` are the trees with at least 10 points in the order `aff`, `demo`, `destro` joined by `+` (when none has 10, the tree with most points; ties in that order); `<pet>` is the pet or `-`; `<sacrificed>` is the sacrificed pet when `sacrificeLive` else `-`. Example `demo|imp|voidwalker`.
  - `archetypeOfRow(row: { ranks: Ranks; combo: Combo }): string`: `perTree` from `validatePicks(canonicalPicks(ranks)).pointsPerTree` and `sacrificeLive(combo, ranks)` from `./space`.
  - `archetypeLabel(key: string): string`: for example `Demonology · Imp (pośw. Voidwalker)`, `Affliction + Demonology · Voidwalker`; pet `-` is "bez peta".
  - `pickOtherArchetypes<T>(rows: readonly T[], archetypeOf: (r: T) => string, covered: ReadonlySet<string>, kph: (r: T) => number, max = MAX_OTHER_ARCHETYPES): T[]`: the best row (highest kph; the first in `rows` on a tie) of every archetype not in `covered`, sorted by kph descending, at most `max`.
- Produces (`engine.ts`): `DiscoverResult.otherArchetypes?: TopRow[]`, present only when non-empty. The finalists are today's `pickTop(pool, final)`; extra final tasks (appended after all existing tasks, so earlier tasks and their results are untouched) run the best pool candidate of every archetype that no finalist has (at most 6). `top` is `pickTop` over today's finalists only (unchanged). `otherArchetypes` are `pickOtherArchetypes` over all final rows not in `top`, with `covered` the archetypes of `top`; their `rank` continues after `top` (`top.length + 1, ...`) and they have the same fields as `TopRow` except `insensitive`.

- [ ] **Step 1: Write the failing tests:**
  - `archetype.test.ts`: `archetypeKey({aff:0,demo:31,destro:0}, {pet:'imp',sacrificed:'voidwalker'}, true)` is `'demo|imp|voidwalker'`; with `sacrificeLive` false the third part is `'-'`; `{aff:11,demo:20,destro:0}` gives `'aff+demo|...'`; `{aff:4,demo:5,destro:2}` gives `'demo|...'`; a null pet gives `'-'`. `archetypeLabel` of the three examples. `pickOtherArchetypes` with fake rows: skips covered archetypes, takes the best row per archetype (tie: the first), sorts by kph, caps at `max`, returns `[]` when all are covered.
  - `discover-engine.test.ts` (opts with `top: 1`, space pets `voidwalker`, `succubus`): the result has `otherArchetypes` (non-empty), their ranks are `top.length + 1, ...`, every row is legal, their archetypes are pairwise different and not the archetype of any `top` row, there are at most 6, none repeats a `top` row (`ranks` differ), and a second run with the same options gives `toEqual` `top` and `otherArchetypes` (determinism). A run with a single pet and `sacrifice: false` has no `otherArchetypes` key when `top` already covers it.
- [ ] **Step 2: Run** both files. Expected: FAIL.
- [ ] **Step 3: Implement** `archetype.ts` and the engine change (factor the row-to-`TopRow` mapping inside `discover` so `top` and the other rows share it).
- [ ] **Step 4: Run** the two files and `npx vitest run tests/forever/discover-*.test.ts tests/ui/forever`. Expected: PASS, existing discovery tests unchanged.
- [ ] **Step 5: Commit** `feat(forever): discovery returns the best build of every archetype`.

---

### Task 5: Discover view: weighting, one per archetype, comparison of paths

**Files:**
- Modify: `src/ui/forever/useDiscover.ts`, `src/ui/forever/DiscoverView.tsx`
- Test: `tests/ui/forever/discover-archetypes.test.tsx` (create)

**Interfaces:**
- Consumes: Task 2 (`CompletedBuild.weighting`, `weightedKph`), Task 4 (`archetypeOfRow`, `archetypeLabel`, `otherArchetypes`).
- Produces:
  - `DiscoverRun.complete(ranks: readonly number[], budget: DiscoverBudget, weighting?: Weighting): void`, default `'xp'`: rows are looked up in `[...top, ...(otherArchetypes ?? [])]`, `base.weighting` is set, and the stored completions keep only those whose `(weighting ?? 'equal')` equals the new weighting (the new ones replace same-rank ones as today).
  - `DiscoverView` (when the result can be completed): select `aria-label="Waga levelów"` (options as in Task 3, default `'xp'`, local state) with a note that changing it replaces earlier completions made with the other weighting; button `Uzupełnij po jednym na archetyp (N)` (N = distinct archetypes over `top` and `otherArchetypes`; it completes the lowest-rank row of each archetype); the rows of `otherArchetypes` appear under the top rows after a separator row `Najlepsze z innych archetypów` with the same checkbox, details and save controls (extract the row rendering so both lists share it); table `Porównanie dróg` above the cards when there are at least 2 completions, columns `#`, `Archetyp`, `Kills/h` (header `Kills/h (ważone XP)` when the weighting is xp), `Czas względem najlepszego` (`+x,x%` = best avgKph / this avgKph - 1, `najlepszy` for the first), `Rotacja`, sorted by `avgKph` descending; the card text names `(ważone XP)` when `c.weighting === 'xp'`.

- [ ] **Step 1: Write the failing tests** in `discover-archetypes.test.tsx` (fixture result from `discover(...)` in `beforeAll` like `discover-complete-view.test.tsx`, with `top: 1`, pets `['imp', 'voidwalker']`, `sacrifice: false`; a precondition `expect(result.otherArchetypes?.length).toBeGreaterThan(0)`; small `completeBudget` and `toLevel: 43` in the tuning):
  - the table shows the row `Najlepsze z innych archetypów`; the button label's N equals the number of distinct `archetypeOfRow` over `top` and `otherArchetypes`.
  - clicking `Uzupełnij po jednym na archetyp` completes them; afterwards the table `Porównanie dróg` has one row per archetype, the `Kills/h` column is non-increasing, the first row says `najlepszy`, and a card shows `(ważone XP)`.
  - choosing "Równa" and completing one row replaces the earlier xp completions (stored `completions` all have `weighting` `'equal'`) and its card has no `(ważone XP)`.
  - a stored completion without `weighting` (older version) is shown as equal (card without `(ważone XP)`), and completing with the default xp removes it from the stored list.
  - a result stored without `otherArchetypes` shows no separator row and the button counts only `top` archetypes.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/discover-archetypes.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** the interfaces above.
- [ ] **Step 4: Run** the file, `npx vitest run tests/ui/forever tests/forever` and `npm run typecheck`. Expected: PASS; if an existing Discover test asserted text this task changed, update only that assertion and ledger it as a ruling.
- [ ] **Step 5: Commit** `feat(forever): Discover completes one build per archetype and compares the paths`.

---

### Task 6: Documentation and full verification

**Files:**
- Modify: `README.md` (Polish), `docs/data-sources.md`

- [ ] **Step 1:** README: a subsection "Waga levelu i drogi archetypów" after "Moja postać": the weight (XP do następnego levelu, why, equal available), where it applies (Uzupełnij, Moja postać, doradca respecu; not the tuner or one-level Discovery), "kills/h ważone XP" = weighted harmonic mean, archetypes (trees with >= 10 points, pet, live sacrifice), `otherArchetypes`, "po jednym na archetyp", "Porównanie dróg" (a relative time, no minutes, no interval), the replacement of completions of another weighting. `docs/data-sources.md`: a row for `xp.json` (source, verify, relative weights).
- [ ] **Step 2: Run** `npm run typecheck`. Expected: no errors.
- [ ] **Step 3: Run** `npx vitest run`. Expected: all suites pass.
- [ ] **Step 4: Run** `npm run build`. Expected: build succeeds.
- [ ] **Step 5: Commit** `docs: README describes the XP weighting and the archetype comparison`.

---

## Self-Review

**Spec coverage:** weights and data (Task 1); engine and every average (2); Moja postać, plan comparison and respec (3); archetypes and `otherArchetypes` (4); view, one per archetype, comparison, replacement of other weightings, old stored data (5); docs and checks (6).

**Calls made in this plan (where the spec left room):** the weight scale is `xp / 100000`; archetype = trees with at least 10 points plus pet plus live sacrifice (largest tree when none reaches 10); extras at most 6 and kept out of `top` (existing tests require exactly N rows); the extra final tasks run after all existing ones so earlier results stay identical; a new weighting replaces stored completions of the other one instead of mixing them in a table; the tuner is not weighted.
