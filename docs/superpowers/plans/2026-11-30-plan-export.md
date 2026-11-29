# Eksport planu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A completed build and the plan of Moja postać can be copied as plain text (Markdown) or JSON: level -> talent point (with rank), rotation and pet.

**Architecture:** Pure functions in `src/forever/plan-export.ts` turn a `CompletedBuild` or a `CharacterPlan` into a `PlanExport` and then into text; a small UI block shows the text in a read-only field with a copy button.

**Tech Stack:** TypeScript, React, Vitest (jsdom), no formatter configured (do not run Prettier).

**Spec:** `docs/superpowers/specs/2026-11-30-plan-export-design.md`

## Global Constraints

- Same data gives the same text; no dates or random ids in the text.
- Talent names as in the game (English), headings and labels in Polish; identifiers and comments in English.
- Ranks are cumulative: the rank shown at a level is the rank the talent has after that point.
- `SIM_VERSION` is not bumped. Each commit message ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.

## Review Focus

1. Cumulative ranks: a talent in the start build with rank 2 taken again at levels 41 and 44 shows 3/5 and 4/5; a talent first taken on the path starts at 1 (Task 1).
2. A path of zero levels (completed to its own level) gives a plan with no steps and no crash (Task 1).
3. The rotation column names only the levels where the rotation changes (tuner levels with `changed`), and the header lines name a switched filler and the dropped curse (Task 1).
4. The copy button works without `navigator.clipboard` (the text stays selectable, no exception) (Task 2).

## File Structure

- Create `src/forever/plan-export.ts`, `src/ui/forever/PlanText.tsx`.
- Modify `src/ui/forever/DiscoverView.tsx` (card), `src/ui/forever/CharacterView.tsx` (plan), `README.md`.
- Tests: `tests/forever/plan-export.test.ts`, `tests/ui/forever/plan-text.test.tsx`.

---

### Task 1: The plan as text and JSON

**Files:**
- Create: `src/forever/plan-export.ts`
- Test: `tests/forever/plan-export.test.ts`

**Interfaces:**
- Produces:
  - `interface PlanStep { level: number; talent: string; rank: number; maxRank: number; kph: number; rotation: string }` (`rotation` empty unless the rotation changes at this level).
  - `interface PlanExport { title: string; fromLevel: number; toLevel: number; weighting?: Weighting; avgKph: number; pet: string; rotation: string; notes: string[]; start: { talent: string; rank: number; maxRank: number }[]; steps: PlanStep[] }`.
  - `planOfCompleted(c: CompletedBuild, title?: string): PlanExport`: `title` default `c.label`; `start` from `c.baseRanks` (talent-order of the talent table, ranks > 0); `steps` from `c.perLevel` with cumulative ranks starting from `baseRanks`; `rotation` = `rotationLabel(c.combo.genes)`; `pet` = pet name, with ` (pośw. <name>)` when `c.combo.pets.sacrificed` is set and `sacrificeLive(c.combo, finalRanks)`, `bez peta` for no pet; `notes`: `Od levelu N filler: <FILLER_NAME>` when `c.switched`, `Bez Curse of the Elements` when `c.noCurse`; `PlanStep.rotation` from `c.tune.levels` entries with `changed` (`rotationLabel(l.genes)`, or `rotacja buildu` without genes), only when `c.tune.rules.length > 0`.
  - `planOfCharacter(plan: CharacterPlan, build: CustomBuildData): PlanExport`: title `plan.result.name`; `start` from `validatePicks(plan.spent).ranks`; steps from `plan.path` (kph per row, tuner rotation as above from `plan.tune`); `rotation`/`pet` from `customVariant(build)` (the build's rotation title and pet), `weighting` echoed, `avgKph` = `plan.avgKph`.
  - `planToMarkdown(p: PlanExport): string` and `planToJson(p: PlanExport): string` (`JSON.stringify(p, null, 2)`).
- Markdown layout (exact headings): `# <title>`, a line `Levele <from+1>-<to>: <avg> kills/h<, ważone XP>`, `**Pet:** <pet>. **Rotacja:** <rotation>.<notes joined>`, `## Talenty na levelu <from>` with `- <talent> <rank>/<max>` lines, `## Kolejne punkty` with the table `| Level | Talent | Kills/h | Rotacja od tego levelu |` and a row `| 41 | Master Demonologist (3/5) | 128.1 | |`; no steps: the section says `Brak kolejnych punktów.`

- [ ] **Step 1: Write the failing tests** in `tests/forever/plan-export.test.ts` (a hand-built `CompletedBuild` from `ranksAt(loadVariant('DT_SS'), 40)`, a legal path of 3 points taken with `legalNext`, one of them repeating a talent already ranked 2 in the start build; and one from `CharacterPlan` of `characterPlan` for a small build as in `tests/forever/character.test.ts`):
  - cumulative ranks (Review Focus 1) in `steps` and in the Markdown rows (`(3/5)` style).
  - zero steps: `Brak kolejnych punktów.` and no table; `toLevel === fromLevel`.
  - header lines: weighting `xp` adds `, ważone XP`; `switched` and `noCurse` notes; pet with a live sacrifice; rotation column filled only for changed tuner levels (a `TunePlan` stub with two levels, one `changed`).
  - determinism: two calls give the identical string; `planToJson` parses back to the same object.
  - `planOfCharacter`: `steps` match `plan.path` (levels, talents), `start` equals the spent points' ranks, `title` is the result name.
- [ ] **Step 2: Run** `npx vitest run tests/forever/plan-export.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `src/forever/plan-export.ts` as specified.
- [ ] **Step 4: Run** the file and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): the plan of a build as text and JSON`.

---

### Task 2: The plan in the views

**Files:**
- Create: `src/ui/forever/PlanText.tsx`
- Modify: `src/ui/forever/DiscoverView.tsx`, `src/ui/forever/CharacterView.tsx`
- Test: `tests/ui/forever/plan-text.test.tsx`

**Interfaces:**
- Consumes: Task 1.
- Produces: `PlanText({ plan }: { plan: PlanExport })`: a `<details>` with `<summary>Plan jako tekst</summary>`, a read-only `<textarea aria-label="Plan jako tekst">` with `planToMarkdown(plan)` (rows = lines, readonly, selects all on focus), the buttons `Kopiuj` (`navigator.clipboard.writeText` when available, else selects the field; status text `Skopiowano` or `Zaznaczono, skopiuj skrótem klawiszowym`; no exception) and `Kopiuj JSON` (same with `planToJson`). Used in `CompletedCard` (`planOfCompleted(c)`) and in the Moja postać plan section (`planOfCharacter(plan, build)`).

- [ ] **Step 1: Write the failing tests** (`plan-text.test.tsx`, component alone plus the two views with the fixtures of `discover-archetypes.test.tsx` / `character-view.test.tsx` style where cheap):
  - the field holds the Markdown of the plan; `Kopiuj` calls `navigator.clipboard.writeText` with exactly that text and shows `Skopiowano`; `Kopiuj JSON` copies the JSON.
  - without `navigator.clipboard` (deleted): no exception, status `Zaznaczono, skopiuj skrótem klawiszowym`, the field stays.
  - the Discover card of a completion has the block, and its text names the card's build (`#<rank>` title text appears in the Markdown heading via the label).
  - after "Policz" in Moja postać the plan section has the block and its text contains the first path level row.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/plan-text.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** `PlanText` and use it in the two views.
- [ ] **Step 4: Run** the file, `npx vitest run tests/forever tests/ui/forever` and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): copy the plan of a completed build or of Moja postać`.

---

### Task 3: Documentation and full verification

**Files:**
- Modify: `README.md` (Polish)

- [ ] **Step 1:** README: a subsection "Plan do skopiowania" (where the block is, what the text contains, cumulative ranks, JSON, no file download, history/diff of runs not done: why).
- [ ] **Step 2: Run** `npm run typecheck`. Expected: no errors.
- [ ] **Step 3: Run** `npx vitest run`. Expected: all suites pass.
- [ ] **Step 4: Run** `npm run build`. Expected: build succeeds.
- [ ] **Step 5: Commit** `docs: README describes the plan export`.

---

## Self-Review

**Spec coverage:** pure export and the two formats (Task 1), the two views and the clipboard behavior (2), docs and checks (3). **Calls made:** no file download (clipboard and a selectable field are enough and testable); history/diff of runs cut (needs build matching between runs; ruling in the final message); the pet/rotation of Moja postać come from the player's build, not from a found combo.
