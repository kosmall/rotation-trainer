# Moja postać Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A "Moja postać" tab that takes the character from the addon export, finds the best path of talent points to level 59 from the points already spent (keeping the player's rotation and demon), tunes the rotation per level on that path, saves the plan as a new build, and advises whether a respec pays off.

**Architecture:** `discover/complete.ts` learns to play any build variant (`play`), so the existing greedy and local-search path search works for a player's build; `src/forever/character.ts` orchestrates path, plan comparison, rotation tuning and the respec advisor on the discovery worker pool; `CharacterView` and `useCharacter` host it; the addon export import becomes a pure function reused by the tab.

**Tech Stack:** TypeScript, React 19, Vitest (node and jsdom), Web Workers via `discover-client.ts`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-29-my-character-design.md`

## Global Constraints

- Rows of Odkrywanie and Uzupełnij (no `play`) play exactly as today; `SIM_VERSION` is not bumped (no result of an existing input changes).
- The player's build is never changed while computing; "Zapisz jako build" adds a new build.
- The path search never replaces the player's rotation or demon; it plays the variant as is (genes or template, rules by level, `pet_rules`). The tuner then proposes rotation rules for the levels from the character's level to 59.
- A "play" variant reaches a Web Worker by structured clone, where its talent order is not registered: the engine must always pass explicit `ranks` when simulating it.
- Respec verdict "opłaca się" only when the paired 95% difference is significant and the gain is at least the threshold (default 5%).
- Budgets: Pełne/Szybkie like Odkrywanie (`COMPLETE_FULL`/`COMPLETE_QUICK`, `TUNE_FULL`/`TUNE_QUICK`); respec search 500 evaluations on 6 sessions and confirmation on 40 (Szybkie: 150, 3, 20).
- Work runs on the discovery worker pool with progress, ETA and Przerwij; leaving the tab aborts. The profile "Mój sprzęt" reaches complete, tune and respec tasks as totals; without totals a task throws `gear: ...`.
- Addon export: a re-import of a build with the same name refreshes only its `picks`; the level of the export sets the level of the settings bar; items are fetched like in "Własny build" and, once fetched, the profile becomes "Mój sprzęt".
- UI texts Polish, code and docs English; no new dependencies. Branch `claude/stoic-hypatia-tierji`. Commit messages end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.

## Review Focus

1. A build with fewer picks than the level's points (unspent points): the missing ones are "wydaj teraz" and the path starts below the character's level (Task 2).
2. A build with nothing left to plan (level 59, or every point spent): an empty path, no tasks sent, no crash (Task 2).
3. The addon export pasted again after leveling: only the points of the same-named build change, its rotation, demon and rules stay; a failed item fetch keeps the old gear (Tasks 5, 7).
4. The profile "Mój sprzęt": the totals reach complete, tune and respec tasks; missing totals are a clear error, never a silent average profile (Tasks 1, 4).
5. Cancel, leaving the tab or a worker error while computing: nothing saved, the build untouched, the pool closed (Task 6).

## File Structure

- Create `src/forever/character.ts` (plan, respec advisor, task types), `src/ui/forever/useCharacter.ts`, `src/ui/forever/CharacterView.tsx`.
- Modify `src/forever/discover/complete.ts`, `src/forever/web/discover-tasks.ts`, `src/forever/web/addon-import.ts`, `src/ui/shell/router.ts`, `src/ui/forever/ForeverApp.tsx`, `src/ui/forever/forever.css`, `README.md`.
- Tests: `tests/forever/{complete-play,character,respec,addon-import-state}.test.ts`, `tests/ui/forever/character-view.test.tsx`; existing tests that list the Forever tabs are updated.

---

### Task 1: The completion engine plays any build variant

**Files:**
- Modify: `src/forever/discover/complete.ts` (`CompleteCtx`, `kphAt`, `CompleteRowInput`, `completeBuilds`, `runCompleteTask`)
- Test: `tests/forever/complete-play.test.ts`

**Interfaces:**
- Produces: `CompleteCtx.play?: BuildVariant`; `CompleteCtx.gear?: GearTotals` (also through `CompleteBase`); `CompleteRowInput.play?: BuildVariant`.

- [ ] **Step 1: Write the failing tests** (`p = loadParams({ session_pulls: 5 })`, `v = customVariant(copyOfBuiltIn('DEMO_PACT_R1', 'CP play'))`, `combo: Combo = { id: 'player|imp>-', genes: DEFAULT_GENES, pets: { pet: 'imp', sacrificed: null } }` (never played), helper `ctx(play, extra = {})` = `{ combo, baseRanks: ranksAt(play, 49), fromLevel: 49, toLevel: 51, profile: 'average', mobs: 1, params: p, sessions: 3, seed: 5, play, ...extra }`):
  - `kphAt(ctx(v), 50, ranksAt(v, 50), new Map())` equals `runCell({ variant: v, level: 50, profile: 'average', params: p, mobs: 1, ranks: ranksAt(v, 50) }, 3, 5).metrics.killsPerHour` (template rotation, no genes).
  - A play variant `{ ...v, rules: [{ fromLevel: 50, genes: G }] }` (`G` any genes with `filler: 'drain_life'`): `kphAt` at 50 equals the run with `rotation: buildRotation(G, p)`, at 49 equals the run of `v`.
  - A play variant whose `order` is an unregistered id (`{ ...v, order: 'custom:missing' }`) gives the same `kphAt` (explicit ranks are always passed).
  - `completeBuilds([row], base, { restarts: 1, sessions: 2, maxSims: 4, finalSessions: 2 }, recording)` with `base = { fromLevel: 49, toLevel: 50, profile: 'average', mobs: 1, params: p, seed: 5 }` and a row whose `combo.genes` has `coe: true, filler: 'drain_life'`: with `play: v` every recorded task has `choice === 0` and the result has no `switched` and no `noCurse`; the same row without `play` records a task with `choice === 1` (the control). `recording` runs `runCompleteTask` on each task and keeps the tasks.
  - `runCompleteTask({ kind: 'complete-greedy', row: 0, choice: 0, ctx: ctx(v, { profile: MY_GEAR, toLevel: 50 }) })` throws an error matching `/gear/`; with `gear: { stamina: 100, intellect: 100, spirit: 50, armor: 0, spellPower: 50, shadowSpellPower: 0, critPct: 0, hitPct: 0 }` it returns `kind: 'complete-path'` (call `registerGearProfile(null)` in `afterAll`).
- [ ] **Step 2: Run** `npx vitest run tests/forever/complete-play.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement.** `kphAt`: `variant = ctx.play ?? comboVariant(ctx.combo)`, and `rotation: buildRotation(...)` only when `ctx.play` is unset. `completeBuilds`: a row with `play` has the single rotation `[r.combo]` instead of `rotationChoices(...)`, and `ctxOf` adds `play: p.input.play`. `runCompleteTask`: when `t.ctx.profile === MY_GEAR`, throw `gear: the profile "mine" needs the totals of your items` without `ctx.gear`, else `registerGearProfile(ctx.gear)`.
- [ ] **Step 4: Run** the new file, then `npx vitest run tests/forever tests/ui/forever`. Expected: PASS (the existing Uzupełnij suites prove rows without `play` are unchanged).
- [ ] **Step 5: Commit** `feat(forever): the completion engine can play any build variant`.

---

### Task 2: The path from the points already spent

**Files:**
- Create: `src/forever/character.ts`
- Test: `tests/forever/character.test.ts`

**Interfaces:**
- Consumes: Task 1; `completeBuilds`, `harmonicKph`, `COMPLETE_FULL`, `COMPLETE_QUICK`, `CompleteBudget`, `CompleteRunner`, `CompleteTask`, `CompleteResult` (`discover/complete.ts`); `TuneBudget`, `TuneRunner`, `TuneTask`, `TuneResult` (`tune.ts`).
- Produces (exact):
  - `interface CharacterInput { build: CustomBuildData; level: number; toLevel?: number; profile: string; mobs: 1 | 2 | 3; params: Params; seed: number; budget: { complete: CompleteBudget; tune?: TuneBudget }; gear?: GearTotals }` (`toLevel` defaults to 59; no `tune` budget means no rotation tuning)
  - `interface CharacterPathRow { level: number; pick: string; kph: number; spendNow: boolean; unmodelled: boolean }`
  - `interface CharacterPlan { level: number; fromLevel: number; toLevel: number; spent: string[]; path: CharacterPathRow[]; avgKph: number; greedyAvgKph: number; plan?: { levels: number; avgKph: number; bestAvgKph: number }; spentUnmodelled: string[]; tune?: TunePlan; result: CustomBuildData }`
  - `type CharacterTask = CompleteTask | TuneTask`, `type CharacterResult = CompleteResult | TuneResult`, `type CharacterRunner = (tasks: CharacterTask[], onDone: (r: CharacterResult) => void) => Promise<CharacterResult[]>` (Task 4 adds the respec kinds)
  - `prefixOf(build: CustomBuildData, level: number): string[]` (`build.picks.slice(0, pointsAtLevel(level))`); `unmodelledIn(picks: readonly string[]): string[]` (distinct ids of talents with `status: 'unmodelled'`, in order of first appearance)
  - `CHARACTER_FULL = { complete: COMPLETE_FULL, tune: TUNE_FULL }`, `CHARACTER_QUICK = { complete: COMPLETE_QUICK, tune: TUNE_QUICK }`
  - `characterPlan(input: CharacterInput, run: CharacterRunner, progress?: (stage: string, done: number, total: number) => void): Promise<CharacterPlan>`

- [ ] **Step 1: Write the failing tests** (build `copyOfBuiltIn('DT_SS', 'CH plan')` = DT_SS rotation, pet and its 51 picks; `params = loadParams({ session_pulls: 5 })`; `budget = { complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 } }`; inline runner = `async (tasks, onDone) => tasks.map((t) => { const r = runAnyTask(options, t as AnyTask); onDone(r); return r; })` with `options = discoverOptions(DEFAULT_SETTINGS, 'quick')`):
  - Level 50, `toLevel: 52`: `spent` equals `picks.slice(0, 41)`, `fromLevel` 50, `path` has 2 rows at levels 51 and 52, none `spendNow`, `validatePicks([...spent, ...path.map((r) => r.pick)]).ok`, `avgKph > 0`, `result.picks` equals `[...spent, ...path picks]`.
  - Plan of the player: the build has picks beyond the 41, so `plan` is defined with `levels: 2` and `avgKph > 0`; a build cut to 41 picks has no `plan`.
  - **Unspent points (Review Focus 1):** the build cut to 39 picks at level 50 with `toLevel: 52` gives `fromLevel` 48, path levels 49, 50, 51, 52, and `spendNow` true exactly for 49 and 50.
  - **Nothing to plan (Review Focus 2):** the 51-pick build at level 59 gives an empty `path`, `avgKph` 0, `result.picks` equal to the build's first 50 picks, and the runner is never called.
  - The same input twice gives equal plans (`toEqual`); `build` is not mutated (`JSON.stringify` before and after).
  - `unmodelledIn(['grim_reach', 'suppression', 'grim_reach'])` is `['grim_reach']`; `plan.spentUnmodelled` equals `unmodelledIn(plan.spent)`; a path row whose pick is an unmodelled talent has `unmodelled: true`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/character.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement** `characterPlan`: `spent = prefixOf(build, level)`, `fromLevel = 9 + spent.length`, variant `play = customVariant({ ...build, name: <result name>(start), picks: spent })` (distinct name from the result), one `completeBuilds` row `{ rank: 1, label: build.name, combo: { id: 'player', genes: <any genes>, pets: { pet: play.pet, sacrificed: play.sacrificed } }, ranks: validatePicks(spent).ranks, play }` with base `{ fromLevel, toLevel, profile, mobs, params, seed, gear }`; skip everything (no tasks) when `fromLevel >= toLevel`. Player plan: when `build.picks.length > spent.length`, one `complete-final` task for `build.picks.slice(spent.length, spent.length + path length)` with the same ctx and seed (`seed + 7777`, `finalSessions`) as the finals of `completeBuilds`; compare on the levels it covers. `spendNow = level <= character level`. `result` name `Plan od L{level}: {build.name}` cut to 40 characters.
- [ ] **Step 4: Run** the new file and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): best path from the points a character already spent`.

---

### Task 3: Rotation per level on the path, and the result build

**Files:**
- Modify: `src/forever/character.ts`
- Test: `tests/forever/character.test.ts` (extend)

**Interfaces:**
- Consumes: Task 2; `tuneBuild`, `TuneCtx`, `TunePlan` (`tune.ts`); `applyTunedRules` (`level-rules.ts`).
- Produces: with `input.budget.tune` set, `CharacterPlan.tune` is the `TunePlan` of levels `max(level, 10)`-`toLevel` for `mobs`, and `result.rules` are the build's rules merged with the tuned ones by `applyTunedRules(build.rules ?? [], tune.rules, [{ fromLevel, toLevel, mobs }])`.

- [ ] **Step 1: Write the failing tests** (build `copyOfBuiltIn('DT_SS', 'CH weak')` with `genes: WEAK` = `{ coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' }`, level 50, `toLevel: 52`, `tune: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] }`):
  - `plan.tune` is defined with `rules.length > 0`, `result.rules` has those rules (`minMobs === maxMobs === 1`), and `customVariant(plan.result)` does not throw.
  - A build with an existing rotation rule outside the tuned levels (`rules: [{ fromLevel: 20, toLevel: 30, genes: G1 }]`) keeps it in `result.rules`.
  - Without `budget.tune`, `plan.tune` is undefined and `result.rules` equals `build.rules`.
  - With every point spent (level 59) the tuner still runs for level 59 only (one scan task).
- [ ] **Step 2: Run** `npx vitest run tests/forever/character.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the tuning stage at the end of `characterPlan` (progress stages from `tuneBuild` are reported as `tune-scan`, `tune-walk`, `tune-verify`).
- [ ] **Step 4: Run** the file and `npx vitest run tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): the character plan tunes the rotation per level`.

---

### Task 4: Respec advisor engine

**Files:**
- Modify: `src/forever/character.ts`, `src/forever/web/discover-tasks.ts` (`AnyTask`/`AnyResult` include the respec types; `runAnyTask` sends kinds starting with `respec-` to `runRespecTask`)
- Test: `tests/forever/respec.test.ts`

**Interfaces:**
- Consumes: Tasks 1-3; `greedyPath`, `harmonicKph` (`complete.ts`); `randomMove`, `modelledKey` (`talent-search.ts`); `killsPerHour`, `runCell` (`runner.ts`); `createRng` (`engine/rng`).
- Produces (exact):
  - `interface RespecBudget { evals: number; searchSessions: number; confirmSessions: number }`; `RESPEC_FULL = { evals: 500, searchSessions: 6, confirmSessions: 40 }`; `RESPEC_QUICK = { evals: 150, searchSessions: 3, confirmSessions: 20 }`
  - `respecLevels(level: number, toLevel: number): number[]` (the level itself and 40, 45, 50, 55 that are `>= level`, all `<= toLevel - 1`, ascending, distinct)
  - `pairedTimeGain(stay: readonly number[], respec: readonly number[]): { gainPct: number; significant: boolean }` (per-session total times Σ 1/kph; `gainPct = 100 * (mean(stay) / mean(respec) - 1)`; significant when the 95% interval of the paired differences `stay - respec` excludes zero)
  - `interface RespecCtx { play: BuildVariant; spent: string[]; path: string[]; fromLevel: number; toLevel: number; level: number; profile: string; mobs: 1 | 2 | 3; params: Params; seed: number; budget: RespecBudget; gear?: GearTotals }`; `type RespecTask = { kind: 'respec-at'; ctx: RespecCtx }`
  - `interface RespecRow { level: number; stayAvgKph: number; respecAvgKph: number; gainPct: number; significant: boolean; changes: { talent: string; from: number; to: number }[] }`; `type RespecResult = { kind: 'respec-at'; row: RespecRow }`
  - `runRespecTask(t: RespecTask): RespecResult`; `respecAdvice(plan: CharacterPlan, input: CharacterInput, budget: RespecBudget, run: CharacterRunner, progress?): Promise<RespecRow[]>` (`CharacterTask`/`CharacterResult` now include the respec kinds); `respecVerdict(row: RespecRow, minGainPct: number): boolean` (`significant && gainPct >= minGainPct`)

- [ ] **Step 1: Write the failing tests:**
  - `respecLevels(35, 59)` is `[35, 40, 45, 50, 55]`; `(47, 59)` is `[47, 50, 55]`; `(58, 59)` is `[58]`; `(59, 59)` is `[]`; `(35, 52)` is `[35, 40, 45, 50]`.
  - `pairedTimeGain([10, 10, 10, 10], [10, 10, 10, 10])` is `{ gainPct: 0, significant: false }`; stay times `[10, 10.2, 9.8, 10.1]` against respec `[8, 8.2, 7.8, 8.1]` is significant with `gainPct` about 25; the reverse is significant and negative; a single session is never significant. `respecVerdict` needs both `significant` and the threshold (a significant 3% gain at threshold 5 is false).
  - **Wasteful build:** build = `copyOfBuiltIn('DT_SS', 'RS waste')` with `picks: picksAt(loadVariant('DEMO_PACT_MAXRANK'), 60)` (Demonology talents under the affliction rotation and Voidwalker of DT_SS; measured 107 against 125 kills/h at level 50), `characterPlan` at level 50 with `toLevel: 54` and tiny budgets, then `respecAdvice(plan, input, { evals: 120, searchSessions: 3, confirmSessions: 8 }, run)` returns a row for level 50 with `significant === true`, `gainPct > 5`, and a non-empty `changes` whose `from` and `to` differ (if that budget does not reach 5%, raise the test's `evals`; do not lower the assertion).
  - **Good build:** the 41 picks of DT_SS give `respecVerdict(row, 5) === false` at level 50.
  - `respecAdvice` returns one row per `respecLevels(plan.level, plan.toLevel)` in ascending order and sends no task when that list is empty (level 59); deterministic for the same inputs.
  - `runRespecTask` with `profile: MY_GEAR` and no `gear` throws `/gear/` (Review Focus 4).
- [ ] **Step 2: Run** `npx vitest run tests/forever/respec.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement.** `runRespecTask` at level `X = ctx.level`: stay ranks = ranks of `spent` plus the path picks of levels `<= X` (`path[i]` is the point of level `fromLevel + 1 + i`); local first-improvement search from them with `randomMove` on `{ points: pointsAtLevel(X), required: {} }`, `evals` evaluations on `searchSessions`, a tabu set of `modelledKey`; from the best ranks a `greedyPath` (`complete.ts`, ctx with `play`) to `toLevel`; both arms (stay: committed path points after X; respec: found ranks plus the new path) are simulated with `play` and explicit ranks on levels `X..toLevel` for `confirmSessions` sessions on seeds no earlier stage used; per-session time is Σ 1/`killsPerHour(kills, totalSec)` over the levels; `*AvgKph` is `levels / mean(time)`; `changes` lists talent ids whose ranks differ (sorted by talent name). `respecAdvice` builds one task per level with `play = customVariant(input.build)`, `spent`, the plan's path picks, and `gear`.
- [ ] **Step 4: Run** the new file, then `npx vitest run tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): respec advisor engine`.

---

### Task 5: The addon export as a state change (pure)

**Files:**
- Modify: `src/forever/web/addon-import.ts`
- Test: `tests/forever/addon-import-state.test.ts`

**Interfaces:**
- Consumes: `parseAddonExport`, `gearIdsOf` (`web/gear.ts`), `CustomBuildData`.
- Produces: `interface AddonImport { builds: CustomBuildData[]; name: string; updated: boolean; points: number; gameLevel: number | null; gearIds: (number | null)[] | null }` and `importAddonState(existing: readonly CustomBuildData[], raw: unknown): AddonImport`.

- [ ] **Step 1: Write the failing tests** (`SAMPLE = { class: 'warlock', flavor: 'forever', level: 33, name: 'Feliczita', spec: 'affliction', talents: '245202200300013' }`):
  - `importAddonState([], SAMPLE)`: one build named `Feliczita (affliction)`, `updated: false`, `points: 24`, `gameLevel: 33`, `gearIds: null`; with `gear: { items: [{ id: 7057 }, null] }` the ids are `[7057, null]`.
  - **Re-import (Review Focus 3):** an existing build with that name and edited `rotation: 'demonology'`, `pet: 'felhunter'`, `genes`, `rules` and 10 picks, re-imported with `talents: '245212200300013'` (25 points): its `picks` equal the parse of the new export and every other field is unchanged; `updated: true`; other builds and their order untouched; the input array is not mutated.
  - A different name appends a new build and keeps the others.
  - `{ ...SAMPLE, class: 'mage' }` throws `/only warlock/`; a non-digit `talents` throws a readable error; neither returns a state (the function is pure).
- [ ] **Step 2: Run** `npx vitest run tests/forever/addon-import-state.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `importAddonState` on top of `parseAddonExport`; the build is found by `name`.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/forever tests/ui/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): addon export refreshes the points of the build with the same name`.

---

### Task 6: The tab "Moja postać" with "Co dalej"

**Files:**
- Create: `src/ui/forever/useCharacter.ts`, `src/ui/forever/CharacterView.tsx`
- Modify: `src/ui/shell/router.ts` (`FOREVER_VIEWS` gets `'character'` after `'custom'`; `FOREVER_VIEW_TITLES.character = 'Moja postać'`), `src/ui/forever/ForeverApp.tsx` (hook, view, `runLabel` `Uruchom (użyj Policz)` and a no-op `onRun` for this view, new optional prop `characterTuning?: CharacterTuning`), `src/ui/forever/forever.css`
- Test: `tests/ui/forever/character-view.test.tsx` (and the existing tests that list the Forever tabs)

**Interfaces:**
- Consumes: Tasks 2-3; `PoolFactory`, `defaultPool`, `DiscoverStatus` (`useDiscover.ts`); `discoverOptions`, `paramsOf`.
- Produces: `interface CharacterRequest { build: CustomBuildData; settings: Settings; gear?: GearTotals; quick: boolean }`; `interface CharacterTuning { budget?: { complete: CompleteBudget; tune?: TuneBudget; respec: RespecBudget }; toLevel?: number }`; `characterKey(r: Pick<CharacterRequest, 'build' | 'settings' | 'gear'>): string` (JSON of the build and of level, profile, mobs, policy, Spellstone, Eureka!, seed and the gear totals); `interface CharacterRun { status: DiscoverStatus; job: 'plan' | 'advice' | null; stage: string; done: number; total: number; etaSec: number | null; error: string | null; plan: CharacterPlan | null; planFor: string | null; advice: RespecRow[] | null; adviceFor: string | null; run(r: CharacterRequest): void; advise(r: CharacterRequest): void; cancel(): void; clear(): void }` (`advise` is implemented in Task 8); `useCharacter(makePool?: PoolFactory, tuning?: CharacterTuning): CharacterRun`; `CharacterView({ settings, onSettings, custom, onCustom, gear, gearTotals, onGear, itemFetcher, character })`.

- [ ] **Step 1: Write the failing tests** (`ForeverApp view="character"`, injected `discoverPool` as in `tests/ui/forever/tune-panel.test.tsx`, `characterTuning = { toLevel: 52, budget: { complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 }, tune: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] }, respec: { evals: 40, searchSessions: 2, confirmSessions: 4 } } }`, stored settings `level: 50`, stored custom build "Postać" = `copyOfBuiltIn('DT_SS', 'Postać')` cut to 39 picks):
  - The tab is in the navigation (`link` named `Moja postać`, href `#/forever/character`) and the existing tests that count or list the tabs pass.
  - With no custom builds the tab says `Nie masz jeszcze własnego buildu` with a link to "Własny build".
  - "Policz" shows progress, then a table named `Co dalej` with rows for levels 49-52; levels 49 and 50 are marked `teraz`; the build's rotation title and pet are shown with a link to "Własny build"; a build whose spent points include `grim_reach` (fixture: five legal Affliction points, then `grim_reach`) shows a warning naming it.
  - "Zapisz jako build" adds a custom build named `Plan od L50: Postać` (picks 39 + 4, with the rotation rules of the plan when it has any) and the stored "Postać" is byte for byte unchanged.
  - **Cancel (Review Focus 5):** "Przerwij" returns to idle with no table and the stored builds unchanged; a runner that rejects shows `role="alert"` with the message; unmounting while running aborts the pool signal.
  - Changing the build (an extra point) hides the result (`planFor !== characterKey`).
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/character-view.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.** `useCharacter` follows `useTune` (one `AbortController`, `failWith` pattern, pool closed in `finally`, unmount aborts): `run` calls `characterPlan` with `input = { build, level: settings.level, toLevel: tuning.toLevel, profile: settings.profile, mobs: settings.mobs, params: paramsOf(settings, gear), seed: settings.seed, budget: tuning.budget ?? (quick ? CHARACTER_QUICK : CHARACTER_FULL), gear }` and the pool runner cast to `CharacterRunner`; progress maps stages (`complete-*` and `tune-*`) with an ETA by the stage's own speed. `CharacterView`: build select `Build postaci` (default `custom.active`), summary (level, spent of level points, pull size, profile), range select `Zakres` (Pełne/Szybkie), `Policz`/`Przerwij`, the result table (`Level | Talent | Kills/h | Rotacja`, rotation shown where the tuner changes it), the comparison with the player's plan, `TalentTrees` at the last level, save.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/ui/forever tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): Moja postać tab with what to take next`.

---

### Task 7: Import from the addon in the tab

**Files:**
- Modify: `src/ui/forever/CharacterView.tsx`, `src/ui/forever/ForeverApp.tsx` (pass `onSettings`, `onCustom`, `onGear`, `itemFetcher`)
- Test: `tests/ui/forever/character-view.test.tsx` (extend)

**Interfaces:**
- Consumes: Task 5 (`importAddonState`); `gearIdsOf`, `fetchGear`, `MY_GEAR`; the item fetcher stub of `tests/ui/forever/gear-view.test.tsx`.
- Produces: in the tab, a textarea `Eksport z addonu`, a button `Importuj z addonu`, and `Zrezygnuj z pobierania`.

- [ ] **Step 1: Write the failing tests** (sample export of Task 5):
  - Importing creates the build, selects it, sets the level of the settings to the export's level (33), and shows `Zaimportowano 24 punktów (level w grze 33)`.
  - With `gear.items` and an injected fetcher that answers every item, the gear is stored, the profile becomes `mine` and a note says so.
  - **Failed fetch (Review Focus 3):** a fetcher that fails for every item keeps the previous gear and profile and shows the message `Nie udało się pobrać żadnego itemu z Wowhead`; an answer to an older fetch (a second import started) is dropped; `Zrezygnuj z pobierania` drops a pending one.
  - Re-importing a newer export for the same name changes only the build's points (the stored rotation and pet stay) and the message says `Zaktualizowano punkty`.
  - Invalid JSON and a non-warlock export show `role="alert"` and leave builds, level and gear untouched; a level outside 10-59 is clamped.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/character-view.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** the import box with the same sequencing guard as `CustomView` (a `useRef` counter): parse, `importAddonState`, `onCustom({ ...custom, builds, active: name })`, `onSettings({ level })`, then the item fetch.
- [ ] **Step 4: Run** the file and `npx vitest run tests/ui/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): Moja postać imports the character from the addon export`.

---

### Task 8: Respec advisor in the tab

**Files:**
- Modify: `src/ui/forever/useCharacter.ts` (`advise`), `src/ui/forever/CharacterView.tsx`
- Test: `tests/ui/forever/character-view.test.tsx` (extend)

**Interfaces:**
- Consumes: Task 4 (`respecAdvice`, `respecVerdict`, `RespecRow`, `RESPEC_FULL`, `RESPEC_QUICK`), Task 6 (`CharacterRun`).
- Produces: `advise(r)` runs `respecAdvice` for the shown plan (the threshold is not an input of the computation); the section `Doradca respecu` with the input `Próg opłacalności respecu (%)` (default 5), the button `Sprawdź respec` (disabled without a current plan), the table `Doradca respecu` (`Level | Zostaję (kills/h) | Po respecu | Zysk | Werdykt | Zmiany talentów`) with the verdicts `Opłaca się`, `Nie opłaca się`, `W granicach szumu` (not significant).

- [ ] **Step 1: Write the failing tests** (as in Task 6 plus the wasteful fixture `RS waste` of Task 4 stored as the build):
  - Without a plan the button is disabled; after "Policz" it is enabled.
  - `Sprawdź respec` fills the table with a row per `respecLevels` level; for the wasteful build the first row says `Opłaca się` and names changed talents; raising the threshold above its gain turns it into `Nie opłaca się`; the verdict follows the threshold input without recomputing.
  - A good build gives `Nie opłaca się` or `W granicach szumu` in every row; the advice is hidden when the plan is (build or settings changed) and `Przerwij` during the advice leaves the plan shown and no advice.
  - At level 59 the section says `Na tym levelu nie ma już czego zmieniać`.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/character-view.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** `advise` (same pool and abort pattern; `job: 'advice'`; result kept with `adviceFor` = the plan's key) and the section; the verdict is computed in the view from the stored rows with `respecVerdict`.
- [ ] **Step 4: Run** the file and `npx vitest run tests/ui/forever tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): respec advisor in Moja postać`.

---

### Task 9: Documentation and full verification

**Files:**
- Modify: `README.md` (Polish)

- [ ] **Step 1:** Add a README subsection "Moja postać": the import from the addon export (re-import refreshes only the points), what "Co dalej" does (points already spent stay, path to 59, "wydaj teraz", the rotation and demon of the build are kept, the rotation per level from the tuner, plan of the player, save as a new build), the respec advisor (levels, threshold, verdict only when significant), and the limits (no XP, pulls and gear from the settings bar).
- [ ] **Step 2: Run** `npm run typecheck`. Expected: no errors.
- [ ] **Step 3: Run** `npx vitest run`. Expected: all suites pass.
- [ ] **Step 4: Run** `npm run build`. Expected: build succeeds.
- [ ] **Step 5: Commit** `docs: README describes the Moja postać tab`.

---

## Self-Review

**Spec coverage:** engine `play` and gear (Task 1); path from the spent points, unspent points, plan of the player, dead points, no-op levels (2); rotation per level and save-ready result with merged rules (3); respec advisor with levels, significance, threshold, talent changes (4); addon import with level, gear, profile and same-name refresh (5, 7); tab, route, save, cancel, abort (6); advisor UI (8); README and checks (9).

**Calls made in this plan (where the spec left room):** the tuner stage of the character plan covers the levels from the character's level to the last (not the path's first level); the result build keeps only points up to the last level (a 51st point, if the build had one, is dropped); `CharacterTuning.toLevel` exists for tests only; the respec verdict is computed in the view from stored rows, so the threshold can change without a rerun.
