# Odporność drogi na założenia Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Each completed path in Discover can be evaluated under a grid of scenarios (other assumptions of the model, other pull size, gear and Life Tap policy) and ranked by the loss ("regret") against the best path in each scenario.

**Architecture:** A pure module (`src/forever/robust.ts`) turns paths x scenarios into `complete-final` tasks (the existing completion task, so workers and `discover-tasks.ts` do not change) and summarizes the kills/h table into regrets, wins and a ranking. `src/forever/web/robust.ts` derives the scenarios from the player's settings. The Discover hook runs it on the worker pool and the view shows the ranking and the scenario matrix next to "Porównanie dróg".

**Tech Stack:** TypeScript, React, Vitest (jsdom for UI tests), no formatter configured (do not run Prettier).

**Spec:** `docs/superpowers/specs/2026-11-29-path-robustness-design.md`

## Global Constraints

- Reuse the task `complete-final` (a `CompleteCtx` with `profile`, `mobs`, `params`, `sessions`, `seed` replaced per scenario); no new task kinds, no change in `discover-tasks.ts` or the workers.
- Evaluation seed is `seed + 8888` for every path and every scenario (paired sessions); the weighting of a path's average is the path's own (`CompletedBuild.weighting`, default equal).
- Regret of a path in a scenario is `100 * (1 - kph / bestKph)` over the paths evaluated; ranking by mean regret, then max regret, then id.
- Scenarios are plain data (structured-clone safe); the list and the numbers are the ones in the spec: `base`, `hp125`, `hp150`, `pet70`, `pet130`, `drain70`, `pessimistic`, `mobs`, up to two `profile-*`, `policy-NO_LIFE_TAP`, `policy-USER`.
- Budgets: `ROBUST_QUICK = { sessions: 6 }`, `ROBUST_FULL = { sessions: 16 }` sessions per cell (my proposal, to adjust after a first run).
- Interface text in Polish, identifiers and code comments in English, README in Polish. `SIM_VERSION` is not bumped.
- Each commit message ends with the two trailer lines: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.

## Review Focus

1. Pairing: every path in a scenario is simulated on the same seed and sessions, and the result does not depend on the order of the paths (Task 1).
2. Aggregator edge cases: one path, identical paths, a best kills/h of 0 (no NaN), `worstScenario` empty when every regret is 0, ranking ties (Task 1).
3. Scenarios follow the base settings: base 2 mobs gives 1 as the alternative; base profile `quest` gives `average` and `good`; a base policy equal to a named alternative is not repeated; every scenario has its own `params` object and keeps the Spellstone and Eureka of the settings (Task 2).
4. The robustness shown belongs to the completions shown: it disappears when they change (replaced, another weighting) and is not offered with fewer than 2 completions; "Przerwij" during the run leaves the completions untouched (Task 3).
5. Leaving the tab or a worker error during the run: the pool is closed, the error is shown, the earlier completions and any earlier result stay (Task 3).

## File Structure

- Create `src/forever/robust.ts` (engine), `src/forever/web/robust.ts` (scenarios and budgets).
- Modify `src/ui/forever/useDiscover.ts`, `src/ui/forever/DiscoverView.tsx`, `README.md`.
- Tests: create `tests/forever/robust.test.ts`, `tests/forever/web-robust.test.ts`, `tests/ui/forever/discover-robustness.test.tsx`.

---

### Task 1: Robustness engine

**Files:**
- Create: `src/forever/robust.ts`
- Test: `tests/forever/robust.test.ts`

**Interfaces:**
- Consumes: `CompleteCtx`, `CompleteRunner`, `CompleteTask`, `CompletedBuild`, `weightedKph` from `src/forever/discover/complete.ts`; `Params` from `types`.
- Produces (`src/forever/robust.ts`):
  - `ROBUST_SEED_OFFSET = 8888`.
  - `interface RobustScenario { id: string; label: string; profile: string; mobs: 1 | 2 | 3; params: Params }`.
  - `interface RobustCandidate { id: string; label: string; ctx: CompleteCtx; path: readonly string[] }` (the path with the context it was completed in, weighting in `ctx.weighting`).
  - `interface RobustRow { id: string; label: string; kph: number[]; regretPct: number[]; wins: number; meanRegretPct: number; maxRegretPct: number; worstScenario: string }` (arrays indexed like the scenarios; `worstScenario` is the id of the scenario with the largest regret, first on a tie, `''` when `maxRegretPct` is 0).
  - `interface RobustResult { scenarios: { id: string; label: string }[]; bestKph: number[]; rows: RobustRow[] }` (rows sorted by mean regret ascending, then max regret, then id).
  - `summarizeRobustness(candidates: readonly { id: string; label: string; kph: readonly number[] }[], scenarios: readonly { id: string; label: string }[]): RobustResult`.
  - `evaluateRobustness(candidates: readonly RobustCandidate[], scenarios: readonly RobustScenario[], o: { sessions: number; seed: number }, run: CompleteRunner, progress?: (done: number, total: number) => void): Promise<RobustResult>`: one `complete-final` task per (candidate, scenario) with `row` = candidate index, `choice` = scenario index, `which: 'best'`, `ctx: { ...candidate.ctx, profile, mobs, params from the scenario, sessions: o.sessions, seed: o.seed + 8888 }`, `path`; the kills/h of a cell is `weightedKph(result.kph, ctx.fromLevel + 1, ctx.weighting)`.
  - `robustKey(completions: readonly CompletedBuild[]): string`: a string that changes when the set of completions, their order, `avgKph` or `weighting` changes.

- [ ] **Step 1: Write the failing tests** in `tests/forever/robust.test.ts`:
  - `summarizeRobustness([{id:'A',kph:[100,80]},{id:'B',kph:[90,95]}], 2 scenarios)`: `bestKph` `[100, 95]`; A regrets `[0, 100*(1-80/95)]`, B `[10, 0]`; wins A 1, B 1; B first (mean 5 against about 7.89); `worstScenario` A = second scenario, B = first.
  - identical candidates: both have wins = number of scenarios, all regrets 0, `worstScenario` `''`, order by id.
  - one candidate: regret 0, no NaN; a scenario whose best kills/h is 0 gives regret 0 for everyone (no NaN).
  - a candidate with the larger mean regret is last even with more wins; ties in mean regret are broken by max regret.
  - `evaluateRobustness` with a recording fake runner (returns `kph` arrays per task in task order): one task per pair (`candidates x scenarios`), each of kind `complete-final` with the scenario's `profile`, `mobs`, `params`, `sessions` and `seed` = `o.seed + 8888` (identical for all tasks), `row` and `choice` as the indices; the table is filled right (a path's kills/h in scenario s is the weighted average of the fake `kph`, with `ctx.weighting: 'xp'` using `weightedKph`); progress called once per task with the total; the scenarios' `params` objects are not mutated.
  - a real run (same fixture style as `tests/forever/complete-weighting.test.ts`, `runCompleteTask` as the runner): two paths of a 2-level completion of `DEMO_PACT_R1` (the greedy path and a path with another legal first point) in scenarios `base` and `mob_hp_mult: 1.5` (params from `loadParams`): every path has lower kills/h in the second scenario, and a second run with the paths in the other order gives the same kills/h per path (pairing).
  - `robustKey` differs when a completion is removed, when two are swapped, when `avgKph` changes and when `weighting` changes; it is the same for equal input.
- [ ] **Step 2: Run** `npx vitest run tests/forever/robust.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `src/forever/robust.ts` as specified.
- [ ] **Step 4: Run** `npx vitest run tests/forever/robust.test.ts` and `npm run typecheck`. Expected: PASS, no errors.
- [ ] **Step 5: Commit** `feat(forever): the robustness of completed paths across scenarios`.

---

### Task 2: Scenarios from the settings

**Files:**
- Create: `src/forever/web/robust.ts`
- Test: `tests/forever/web-robust.test.ts`

**Interfaces:**
- Consumes: Task 1 (`RobustScenario`); `Settings`, `paramsOf`, `POLICIES` from `web/api`; `PROFILE_IDS` from `stats`.
- Produces: `ROBUST_QUICK = { sessions: 6 }`, `ROBUST_FULL = { sessions: 16 }`; `robustScenarios(settings: Settings): RobustScenario[]` in this order and with these ids and labels:
  - `base` "Założenia bazowe": the settings as they are.
  - `hp125` "HP mobów ×1,25", `hp150` "HP mobów ×1,5": `mob_hp_mult` 1.25 and 1.5.
  - `pet70` "Obrażenia peta ×0,7", `pet130` "Obrażenia peta ×1,3": `pet_dmg_mult`.
  - `drain70` "Drain ×0,7": `drain_dmg_mult` 0.7.
  - `pessimistic` "Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7)": the three together.
  - `mobs`: the other number of mobs (`settings.mobs === 1 ? 2 : 1`), label `2 moby na pull` or `1 mob na pull`; its `params` come from the settings with that `mobs`.
  - `profile-<id>` "Sprzęt: questowy" / "przeciętny" / "dobry": the first two ids of `PROFILE_IDS` that differ from `settings.profile`.
  - `policy-NO_LIFE_TAP`, `policy-USER`: label `Polityka: <POLICIES label>`, each only when it is not `settings.policy`; params from `paramsOf({ ...settings, policy })`.
  - Every scenario carries full `params` (`paramsOf` of the settings it stands for, then its parameter overrides) as an independent object, `profile` and `mobs` of its settings.

- [ ] **Step 1: Write the failing tests** in `tests/forever/web-robust.test.ts` (settings from `DEFAULT_SETTINGS`; note its policy first and keep the expectations in line with it):
  - default settings (profile `average`, 1 mob): the ids are `['base','hp125','hp150','pet70','pet130','drain70','pessimistic','mobs','profile-quest','profile-good', ...policy ids that differ from the default policy]` and `base` is `paramsOf(settings)` with the settings' profile and mobs.
  - parameter scenarios: `hp150.params.mob_hp_mult` is 1.5 and every other parameter equals the base's; `pessimistic` has the three; `mobs` has `mobs: 2` and label `2 moby na pull` for 1 mob, and `1 mob na pull` with `mobs: 1` for settings with 2 mobs.
  - profiles: base `quest` gives `profile-average` and `profile-good`; base `good` gives `profile-quest` and `profile-average`; the profile scenarios have `profile` set and the base `mobs`.
  - policies: a base policy `NO_LIFE_TAP` gives no `policy-NO_LIFE_TAP` but gives `policy-USER`; the `NO_LIFE_TAP` scenario has `sb_filler_lifetap_when_oom === false`.
  - Spellstone and Eureka of the settings are in every scenario (`haste_pct` 2 with `spellstone: true`, `eureka_policy` as set).
  - scenario `params` are separate objects: changing one does not change another or the base.
- [ ] **Step 2: Run** `npx vitest run tests/forever/web-robust.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `robustScenarios` and the two budgets in `src/forever/web/robust.ts`.
- [ ] **Step 4: Run** the file and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): robustness scenarios derived from the settings`.

---

### Task 3: Discover: Sprawdź odporność

**Files:**
- Modify: `src/ui/forever/useDiscover.ts`, `src/ui/forever/DiscoverView.tsx`
- Test: `tests/ui/forever/discover-robustness.test.tsx`

**Interfaces:**
- Consumes: Tasks 1 and 2; `CompletedBuild`, `archetypeLabel`, `archetypeOfRow`.
- Produces:
  - `DiscoverRun.job` also `'robust'`; `DiscoverRun.robustness: { key: string; result: RobustResult } | null`; `DiscoverRun.robust(budget: DiscoverBudget): void`: needs at least 2 completions of the shown result; builds one `RobustCandidate` per completion (`id` = rank as text, `label` = `c.label`, `ctx` = `{ combo: c.combo, baseRanks: c.baseRanks, fromLevel: c.fromLevel, toLevel: c.toLevel, profile, mobs, params, sessions, seed from discoverOptions(shown.settings, budget), ...(c.weighting ? { weighting: c.weighting } : {}) }`, `path: c.path`), the scenarios from `robustScenarios(shown.settings)`, sessions from `ROBUST_FULL`/`ROBUST_QUICK` by the budget (`DiscoverTuning.robustSessions?` overrides, for tests), the same pool, abort and error pattern as `complete`; the stage name is `robust`, progress `done/total` per task; result stored with `key: robustKey(completions)`; a new search or completion clears it.
  - `DiscoverView` (section "Kompletne buildy", at least 2 completions): button `Sprawdź odporność` (disabled while running) with a note saying that each completed path is computed in N scenarios on the same sessions and that differences below about 1% are noise; stage label `odporność: scenariusze` in `STAGES`; when `robustness.key === robustKey(shown.completions)`: table `Odporność` with columns `#`, `Archetyp` (`archetypeLabel(archetypeOfRow(...))` of the completion), `Średni żal`, `Maks. żal` (as `x.x%`), `Wygrane` (`wins/N`), `Najgorszy scenariusz` (scenario label, `-` when empty), rows in the result's order, first row marked `fv-best`; and a `<details>` `Wyniki w scenariuszach` with a table of the same name (rows = scenarios, one column per path `#rank`, kills/h, the best of each row marked `fv-best`).

- [ ] **Step 1: Write the failing tests** in `tests/ui/forever/discover-robustness.test.tsx` (fixture as in `discover-archetypes.test.tsx`: a discovery with `top: 1` and two pets, two real tiny completions made in `beforeAll` for `result.top[0]` and `result.otherArchetypes[0]`, both with `weighting: 'xp'`; tuning `robustSessions: 1`, `toLevel: 43`):
  - with 2 stored completions the button `Sprawdź odporność` is there; with 1 it is not.
  - clicking it fills the table `Odporność`: 2 data rows, `Średni żal` non-decreasing down the table, the first row marked `fv-best`, each `Wygrane` cell like `k/N` with N the number of scenarios of `robustScenarios` for the stored settings; the details table has one row per scenario and a column per path.
  - a new completion that replaces one of the stored ones (complete a rank again) makes the table disappear (the key changed); coverage of `robustKey` itself is in Task 1.
  - `Przerwij` during the run: no table, both completions still stored (read `DISCOVER_STORAGE_KEY`), the signal of the pool is aborted; a worker error (a pool whose runner rejects) shows the `role="alert"` message and keeps the completions.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/discover-robustness.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** the hook and the view as specified.
- [ ] **Step 4: Run** the file, then `npx vitest run tests/forever tests/ui/forever` and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): Discover ranks the completed paths by robustness to assumptions`.

---

### Task 4: Documentation and full verification

**Files:**
- Modify: `README.md` (Polish)

- [ ] **Step 1:** README: a subsection "Odporność drogi na założenia" after "Waga levelu i drogi archetypów": what it answers (the winner may depend on the generous estimates), the scenarios (the list from the spec and how they follow the settings), the measure (regret, wins, worst scenario, ranking by mean regret), what is computed (each completed path in each scenario on the same sessions, the rotation found by Uzupełnij, without the tuner's per-level rules), the noise note (differences below about 1%), the limits (not saved across reloads, not for one-level Discovery rows or Moja postać, scenarios fixed, two near scenarios count twice), and that `forever:sensitivity` remains for one assumption at a time on the built-in builds.
- [ ] **Step 2: Run** `npm run typecheck`. Expected: no errors.
- [ ] **Step 3: Run** `npx vitest run`. Expected: all suites pass.
- [ ] **Step 4: Run** `npm run build`. Expected: build succeeds.
- [ ] **Step 5: Commit** `docs: README describes the robustness of completed paths`.

---

## Self-Review

**Spec coverage:** regret measure with wins and worst scenario, paired seeds, weighting of the path (Task 1); scenarios from the settings and budgets (2); button, progress, ranking table, matrix, noise note, key-bound visibility, abort and error (3); docs and checks (4).

**Calls made in this plan (where the spec left room):** the aggregator and the scenario list live in two files (engine and web layer) so the engine stays free of `Settings`; `robustKey` lives with the engine; the evaluation uses the existing `complete-final` task, so a path is evaluated with its found rotation only (no per-level tuner rules); `worstScenario` is empty when every regret is 0; ties in the ranking go to the smaller max regret, then the id; a single path is not offered (the button needs 2 completions).
