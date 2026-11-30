# „Uzupełnij talenty symulacjami” Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A button in „Własny build” completes the talents of the active build to level 59 with the existing completion engine; the player's own points stay, the found points are added after a preview.

**Architecture:** `characterPlan` (the engine behind „Moja postać”) is reused through a second `useCharacter` instance with a new request flag `talentsOnly` (no rotation-tuner stage); a framework-free helper module turns a plan into the build's new picks; one panel component in the style of `TunePanel`.

**Tech Stack:** TypeScript, React, Vitest + jsdom (no formatter configured: do not run Prettier).

**Spec:** `docs/superpowers/specs/2026-11-30-fill-talents-design.md`

## Global Constraints

- Identifiers and comments in English, texts shown to the user in Polish. Each commit message ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.
- The player's picks are never changed, reordered or removed by the button: the new picks are `[...build.picks, ...found path]`, at most 51, always valid (`validatePicks`).
- Button label exactly `Uzupełnij talenty symulacjami`; apply button `Dodaj do buildu`; discard `Odrzuć`; abort `Przerwij`.
- The path ends at level 59 (50 points); the 51st point (level 60) is never added.
- Nothing changes in the build until `Dodaj do buildu`.

## Review Focus

1. A result computed for another build or other settings is never shown or applied (key guard); adding a point after the result hides it (Task 2).
2. A build with 50 or 51 points: the button is disabled with a note, no run starts (Task 2).
3. An empty build can be completed from level 10 and the found picks are valid (Task 2).
4. `Przerwij`, an error and leaving the tab leave the build exactly as it was (Task 2).
5. The user's picks keep their order and positions; a build with unmodelled talents shows the warning but still completes (Task 2).

## File Structure

- Create `src/forever/web/fill.ts` (helpers), `src/ui/forever/FillPanel.tsx`, `tests/forever/fill.test.ts`, `tests/ui/forever/fill-panel.test.tsx`.
- Modify `src/ui/forever/useCharacter.ts` (`talentsOnly`, exported `CHARACTER_STAGES`), `src/ui/forever/CharacterView.tsx` (use `CHARACTER_STAGES`), `src/ui/forever/CustomView.tsx` (prop + panel), `src/ui/forever/ForeverApp.tsx` (second instance), `README.md`.

---

### Task 1: Helpers and the talents-only request

**Files:**
- Create: `src/forever/web/fill.ts`, `tests/forever/fill.test.ts`
- Modify: `src/ui/forever/useCharacter.ts`, `src/ui/forever/CharacterView.tsx`

**Interfaces:**
- Produces: in `fill.ts` `FILL_TO_LEVEL = 59`, `fillLevel(picks: readonly string[]): number` (`picks.length + 9`), `canFill(picks: readonly string[]): boolean` (`picks.length < pointsAtLevel(FILL_TO_LEVEL)`), `filledPicks(build: CustomBuildData, plan: CharacterPlan): string[] | null` (`[...build.picks, ...plan.path.map(r => r.pick)]` only when `plan.spent` equals `build.picks`, `plan.toLevel` is `FILL_TO_LEVEL` or less, `validatePicks(result).ok` and length ≤ `MAX_TALENT_POINTS`; else `null`). In `useCharacter.ts` `CharacterRequest.talentsOnly?: boolean` (budget without the `tune` part, test budgets too), `characterKey` includes it, and `export const CHARACTER_STAGES: Record<string, string>` (the map `CharacterView` has now, moved).

- [ ] **Step 1: Write the failing tests** in `tests/forever/fill.test.ts`: `fillLevel([])` is 9 and `fillLevel(x36)` is 45; `canFill` is true for 36 and 49 points, false for 50 and 51; `filledPicks` with a hand-made plan (`spent` = build picks of `copyOfBuiltIn('DT_SS', 'x')` cut to 36, `path` = the next 14 picks of the full build) returns the full 50 picks; returns `null` when `plan.spent` differs from the build picks (one swapped), when a path pick breaks a prerequisite (first pick `soul_siphon`-level talent from a row that needs 5 points while the build has fewer: use a path starting with a row-3 talent on a 2-point build), and when the result would exceed 51 points; and `characterKey` differs between requests with and without `talentsOnly`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/fill.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `fill.ts` and the `useCharacter.ts` changes (`inputOf` drops `tune` from the budget when `talentsOnly`, for the default budgets `{ complete: r.quick ? CHARACTER_QUICK.complete : CHARACTER_FULL.complete }` and for `tuning.budget`); `CharacterView` imports `CHARACTER_STAGES`.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/ui/forever/character-view.test.tsx`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): helpers for completing a custom build and a talents-only character request`.

---

### Task 2: The panel in „Własny build”

**Files:**
- Create: `src/ui/forever/FillPanel.tsx`, `tests/ui/forever/fill-panel.test.tsx`
- Modify: `src/ui/forever/CustomView.tsx`, `src/ui/forever/ForeverApp.tsx`

**Interfaces:**
- Consumes: Task 1 (`fillLevel`, `canFill`, `filledPicks`, `talentsOnly`, `CHARACTER_STAGES`), `CharacterRun` and `characterKey` from `useCharacter`, `TalentTrees` not used.
- Produces: `FillPanel({ build, settings, gear, fill, onApply }: { build: CustomBuildData; settings: Settings; gear?: GearTotals; fill: CharacterRun; onApply(picks: string[]): void })`; `CustomView` gets the prop `fill: CharacterRun` and renders `<FillPanel>` right below the „Kolejność punktów” list, `onApply` = `setPicks(picks, 'uzupełnić talenty')` semantics through `update({ picks })`; `ForeverApp` creates `const fill = useCharacter(discoverPool, characterTuning)` and passes it.

- [ ] **Step 1: Write the failing UI tests** (inline pool and small budgets exactly like `tests/ui/forever/character-view.test.tsx`: `tuning` with `toLevel: 52`, `complete: { restarts: 1, sessions: 2, maxSims: 6, finalSessions: 4 }`; a build of 36 points = `copyOfBuiltIn('DT_SS', 'Mój')` cut to 36 stored in `CUSTOM_STORAGE_KEY`; render `<ForeverApp view="custom" runner={runner} discoverPool={inline} characterTuning={tuning} />`). Tests: (a) the section `Uzupełnij talenty symulacjami` exists with the button and shows `36` points and level `45`; (b) click → progress, then a table `Uzupełnione punkty` with rows for levels 46–52 (the test hook ends at 52), kills/h cells, `Dodaj do buildu`; nothing is stored yet; (c) `Dodaj do buildu` stores `picks` of length 43 whose first 36 equal the old ones, valid (`validatePicks`), the result and the table disappear and a note `Dodano 7 punktów` shows; (d) `Odrzuć` hides the result and stores nothing; (e) adding a point after the result hides it (click an enabled talent button `Dodaj punkt: …`); (f) a build with 50 points: the button is disabled and the note `Build ma już punkty do levelu 59` shows; with the test hook `toLevel` 52 and 43 points the note `Build ma już punkty do levelu 52` is not required (note uses 59); (g) empty build: click runs and the stored picks after `Dodaj do buildu` have 43 valid points (levels 10–52), tolerance in the 120 s test timeout; (h) `Przerwij` stops (signal aborted), no result, storage unchanged; (i) a failing pool shows `role="alert"` with `boom`, storage unchanged; (j) leaving the tab (`cleanup`) while running aborts the signal; (k) `Szybkie` and `Waga levelów` selects exist, `Pełne`/XP are the defaults.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/fill-panel.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** `FillPanel.tsx` (copy the look and the lifecycle of `TunePanel`: `fv-panel` section, `fv-row`, `<progress>` with `CHARACTER_STAGES[fill.stage]`, ETA, cleanup `useEffect(() => () => cancel(), [cancel])`; request `{ build, settings: { ...settings, level: fillLevel(build.picks) }, quick, weighting, talentsOnly: true, ...(gear ? { gear } : {}) }`; the shown plan requires `fill.planFor === characterKey(request)`; the `Uzupełnione punkty` table from `plan.path`; the apply button calls `onApply(filledPicks(build, plan))` only when it is not `null`, then `fill.clear()` and sets the note). Wire `CustomView` and `ForeverApp`.
- [ ] **Step 4: Run** the new file, `tests/ui/forever/custom-view.test.tsx` and `forever-app.test.tsx`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): „Uzupełnij talenty symulacjami” in the custom build tab`.

---

### Task 3: README, verification, review, merge

**Files:** Modify `README.md` (the „Własny build” bullet and the section that describes it).

- [ ] **Step 1: Document** the button in README (what it does, that your points stay, preview and `Dodaj do buildu`, Pełne/Szybkie, weighting, rotation/pet/rules played as set, 50 points to level 59).
- [ ] **Step 2: Run** `npm run typecheck && npx vitest run && npm run build`. Expected: all pass.
- [ ] **Step 3: Fresh Opus reviewer** on the branch diff; fix Critical/Important in one pass; re-run the checks.
- [ ] **Step 4: Commit, merge fast-forward into `claude/peaceful-goldberg-kbrl0d`, push** (explicitly authorized), delete the plan workspace files not meant to stay.

---

## Self-Review

**Spec coverage:** helpers and engine flag (Task 1); panel, wiring, edge cases, tests (Task 2); docs and merge (Task 3). **Calls made:** preview + apply, no undo, XP default, no tuner stage, second `useCharacter` instance.
