# Rotation by level Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A build carries level rules (rotation and demon by level and pull size), every view plays and shows them, and a tuning helper proposes the rotation per level for a build's talents, also at the end of Uzupełnij.

**Architecture:** `BuildVariant.rules` is a list of `LevelRule`; `simulatePull` resolves the rotation with `genesAt(variant, level, mobs)` and `demonsAt` resolves the demon, so every job (ranking, sweep, duel, EP) sees the schedule. The tuner (`src/forever/tune.ts`) runs on the existing discovery worker pool as three stages: scan (parallel per level), walk (sequential decision), verify (parallel per level on fresh seeds).

**Tech Stack:** TypeScript, React 19, Vitest (node and jsdom), Web Workers via `discover-client.ts`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-28-rotation-by-level-design.md`

## Global Constraints

- A build without rules plays bit for bit as today (known builds, Odkrywanie, EP, sweep, existing tests). `builds.json` and the `pet_rules` field stay unchanged. `SIM_VERSION` is not bumped.
- Storage key `wow-forever-sim:custom:v1` is unchanged; stored builds without `rules` still load.
- Rules: levels are whole numbers 1-60 with `fromLevel <= toLevel`; pull counts are whole numbers 1-3 with `minMobs <= maxMobs`; a rule has `pet` or `genes`; at most 20 rules per build.
- Per field, the first matching rule in list order that sets the field wins; otherwise the build's own value (`genes` or the template for rotation; `pet`/`pet_rules` for the demon). `demonsAt` reads `rules` first, then `pet_rules`.
- Tuner: candidates are chosen on cheap sessions (Full 8, Quick 4) with shared seeds; the best are confirmed on other seeds (Full 40, Quick 20); a change needs the paired 95% interval above zero and a gain of at least `minGainPct` (default 1); the finished plan is verified on later, fresh seeds. "No change" is a valid result. The tuner never changes pets, talents, Life Tap policy or Eureka!. Nothing is applied without the user pressing "Zastosuj".
- UI texts are Polish; code and technical docs are English like the rest of Forever. Branch `claude/stoic-hypatia-tierji`. Commit messages end with the two trailer lines `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.

## Review Focus

1. A rule names a demon that is not learned at that level: the stand-in demon of `pet_rules` plays, nothing breaks (Task 2).
2. A rule's rotation uses a spell or talent that is not available at that level (Wrack without the talent): the fight plays on with the remaining steps (Task 2).
3. A pull size outside a rule's scope (a 3-mob pull against `minMobs: 2`, or 1 mob): the build's own rotation (Task 2).
4. The tuner on a reversed range, a build with no talents, or a template build without genes: a "no change" plan or a plan, never a crash (Tasks 6, 7).
5. Cancel or a worker error while tuning: the build is untouched, the pool is closed, no partial rules are applied (Task 8).

## File Structure

- Create `src/forever/level-rules.ts`: `LevelRule`, resolution (`genesAt`, `petRuleAt`, `atLevel`), validation (`parseRules`, `checkRules`), editing helpers (`overlappingRules`, `sortRules`, `applyTunedRules`).
- Create `src/forever/tune.ts`: tuner (grid, scan, walk, rules merge, verify, task protocol, `tuneBuild`).
- Create `src/ui/forever/{RulesEditor,GeneControls,TunePanel}.tsx`, `src/ui/forever/useTune.ts`.
- Modify `types.ts`, `builds.ts`, `stats.ts`, `fight.ts`, `rotation-spec.ts`, `web/custom.ts`, `web/discover-tasks.ts`, `web/discover.ts`, `discover/complete.ts`, and in `src/ui/forever/`: `buildFacts.tsx`, `RotationsView.tsx`, `BuildsView.tsx`, `CustomView.tsx`, `ForeverApp.tsx`, `DiscoverView.tsx`, `useDiscover.ts`, `forever.css`; `README.md`.
- Tests: `tests/forever/{level-rules,rules-fight,rules-custom,tune,tune-run}.test.ts`, `tests/ui/forever/{rules-view,rules-editor,tune-panel,discover-tune}.test.tsx`.

Test fixture used by the tuner tasks (measured: a clear significant gain at levels 50-52, and a control that plays identically):
`WEAK` genes = `{ coe: false, agony: false, corruption: false, siphon: false, immolate: false, minTtkSec: 0, drainSoulFinisher: false, filler: 'sb_r1' }` on `copyOfBuiltIn('DT_SS', 'Weak')` talents; `loadParams({ session_pulls: 5 })`. Drain Life with Agony and Corruption beats it by about 55 kills/h; toggling `drainSoulFinisher` changes nothing.

---

### Task 1: Level rules module

**Files:**
- Create: `src/forever/level-rules.ts`
- Modify: `src/forever/types.ts` (add `PET_KINDS`), `src/forever/builds.ts:69` (import `PET_KINDS` from `./types` and re-export it instead of defining it, so `level-rules.ts` needs no `builds.ts` import)
- Test: `tests/forever/level-rules.test.ts`

**Interfaces:**
- Produces:
  - `interface LevelRule { fromLevel?: number; toLevel?: number; minMobs?: number; maxMobs?: number; pet?: PetKind; genes?: RotationGenes }`; `const MAX_RULES = 20`; `interface RuleAt { level: number; mobs?: number }`
  - `ruleMatches(r: LevelRule, level: number, mobs: number): boolean`
  - `genesAt(v: { genes?: RotationGenes; rules?: readonly LevelRule[] }, level: number, mobs: number): RotationGenes | undefined`
  - `petRuleAt(rules: readonly LevelRule[] | undefined, level: number, mobs: number): PetKind | undefined`
  - `atLevel<T extends { genes?: RotationGenes; pet: PetKind | null; rules?: readonly LevelRule[] }>(v: T, level: number, mobs: number): T` (the variant as it plays there: `genes` and `pet` resolved)
  - `parseRules(raw: unknown): LevelRule[]` (tolerant: drops invalid rules, keeps at most `MAX_RULES`); `checkRules(raw: unknown): LevelRule[]` (strict: `undefined` gives `[]`, otherwise throws `invalid "rules"[i]: <reason>`)
  - `overlappingRules(rules: readonly LevelRule[]): [number, number][]` (index pairs that overlap in levels and pulls and set the same field); `sortRules(rules): LevelRule[]` (stable by `fromLevel ?? 0`); `applyTunedRules(existing: readonly LevelRule[], tuned: readonly LevelRule[]): LevelRule[]`

- [ ] **Step 1: Write the failing tests** in `tests/forever/level-rules.test.ts` (genes `G1 = { coe:false, agony:true, corruption:false, siphon:false, immolate:false, minTtkSec:6, drainSoulFinisher:false, filler:'drain_life' }`, `G2 = { ...G1, immolate: true }`):
  - `ruleMatches`: rule `{ fromLevel: 45, toLevel: 50, minMobs: 2, genes: G1 }` gives `[false, true, true, false, false]` for `(44,2) (45,2) (50,3) (51,2) (47,1)`; a rule with no bounds matches every level and pull size.
  - `genesAt`: rules `[{ fromLevel: 45, pet: 'imp' }, { fromLevel: 45, genes: G1 }, { fromLevel: 45, genes: G2 }]` give `G1` at level 46 (the first rule that sets genes, a pet-only rule skipped), the build's `genes` at 44, `undefined` for a build without genes and no match.
  - `petRuleAt`: rules `[{ fromLevel: 45, genes: G1 }, { fromLevel: 40, toLevel: 50, pet: 'succubus' }]` give `'succubus'` at 46 and `undefined` at 52; `petRuleAt(undefined, 46, 1)` is `undefined`.
  - `atLevel`: a variant with `pet: 'imp'`, `genes: G1` and rules `[{ fromLevel: 45, genes: G2, pet: 'voidwalker' }]` gives `genes: G2, pet: 'voidwalker'` at 45 and the original `genes`/`pet` at 44; the input object is not mutated.
  - `parseRules` returns `[]` for a non-array and for each of these invalid rules (one test, table-driven): `{ fromLevel: 50, toLevel: 40, pet: 'imp' }`, `{ fromLevel: 0, pet: 'imp' }`, `{ fromLevel: 45.5, pet: 'imp' }`, `{ minMobs: 2, maxMobs: 1, pet: 'imp' }`, `{ maxMobs: 4, pet: 'imp' }`, `{ pet: 'dog' }`, `{}`, `{ genes: { ...G1, filler: 'nope' } }`; a valid rule keeps only its known fields; 25 valid rules give 20.
  - `checkRules`: `[{ pet: 'imp' }, { fromLevel: 50, toLevel: 40, pet: 'imp' }]` throws a message matching `/"rules"\[1\].*"toLevel".*"fromLevel"/`; a rule without `pet` and `genes` throws `/"rules"\[0\].*"pet" or "genes"/`; 21 rules throw `/at most 20/`; `undefined` gives `[]`.
  - `overlappingRules`: `[{fromLevel:40,toLevel:50,genes:G1},{fromLevel:45,genes:G2},{fromLevel:60,pet:'imp'},{fromLevel:45,pet:'imp'}]` gives `[[0,1]]` (rules 2 and 3 set `pet` but their levels do not overlap); two genes rules with disjoint pull scopes (`maxMobs:1` and `minMobs:2`) do not overlap.
  - `sortRules` orders by `fromLevel` (missing = 0) and keeps the order of equal ones.
  - `applyTunedRules(existing, tuned)`: an existing genes rule overlapping a tuned rule loses its `genes` (its `pet` stays); an existing rule left empty is dropped; non-overlapping existing rules stay; tuned rules are added; the result is sorted.
- [ ] **Step 2: Run** `npx vitest run tests/forever/level-rules.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement** `level-rules.ts` with the interfaces above. One internal `ruleProblem(r: unknown): string | null` feeds both parsers; reasons name the field: `"fromLevel" must be a whole level 1-60`, `"toLevel" is before "fromLevel"`, `"minMobs" must be a whole number 1-3`, `"maxMobs" is below "minMobs"`, `"pet" is not one of imp, voidwalker, succubus, felhunter`, `"genes" are invalid` (via `parseGenes`), `a rule needs "pet" or "genes"`. Pet kinds come from `PET_KINDS` in `types.ts`.
- [ ] **Step 4: Run** the test file and `npm run typecheck`. Expected: PASS, no type errors.
- [ ] **Step 5: Commit** `feat(forever): level rules (resolution, validation, editing helpers)`.

---

### Task 2: Rules in the simulation

**Files:**
- Modify: `src/forever/builds.ts` (`BuildVariant.rules?: LevelRule[]`), `src/forever/stats.ts:244` (`demonsAt`), `src/forever/fight.ts:163-166`, `src/forever/rotation-spec.ts` (`rotationSpec`, `stepsOf`, `dataRotationOf`)
- Test: `tests/forever/rules-fight.test.ts`

**Interfaces:**
- Consumes: `genesAt`, `petRuleAt`, `RuleAt` (Task 1).
- Produces: `rotationSpec(v: BuildVariant, p: Params, at?: RuleAt): RotationSpec` and `dataRotationOf(v, p, at?)`; without `at` they return the build's base rotation as today. `demonsAt`'s build parameter accepts `rules?: readonly LevelRule[]`.

- [ ] **Step 1: Write the failing tests** (`p = loadParams({ session_pulls: 5 })`, `base = loadVariant('DEMO_PACT_R1')`, genes `G = { coe:false, agony:true, corruption:false, siphon:false, immolate:false, minTtkSec:6, drainSoulFinisher:false, filler:'drain_life' }`, helper `raw(v, level, mobs = 1, rotation?)` = `runCell({ variant: v, level, profile: 'average', params: p, mobs, ...(rotation ? { rotation } : {}) }, 3, 7).raw`):
  - **No rules, no change:** for every id in `VARIANT_IDS`, levels 1-59 and mobs 1-3, `demonsAt(v, level, mobs)` equals a copy of the pre-change expression written in the test (the `pet_rules.find(...)` followed by the unlearned-demon stand-in); and `raw({ ...base, rules: [] }, 45)` equals `raw(base, 45)`.
  - **Rotation from a level:** with `v = { ...base, rules: [{ fromLevel: 45, genes: G }] }`, `raw(v, 45)` equals `raw(base, 45, 1, buildRotation(G, p))` and `raw(v, 44)` equals `raw(base, 44)`.
  - **Pull scope (Review Focus 3):** with `rules: [{ fromLevel: 40, minMobs: 2, genes: G }]`, `raw(v, 45, 1)` equals `raw(base, 45, 1)`, and `raw(v, 45, 2)` and `raw(v, 45, 3)` equal the explicit-rotation runs.
  - **Demon (Review Focus 1):** with `rules: [{ pet: 'felhunter' }]` on a build with pet `'imp'`, `demonsAt(v, 25, 1).pet` is `'voidwalker'` (Felhunter unlocks at 30) and `demonsAt(v, 30, 1).pet` is `'felhunter'`; with `pet_rules` also present, a `rules` pet wins and `pet_rules` still applies where no rule sets a pet.
  - **Unavailable spell (Review Focus 2):** `{ ...base, rules: [{ fromLevel: 41, genes: { ...G, filler: 'wrack' } }] }` at level 41 (no Wrack talent) finishes with `kills > 0` in every session and equals the run with the explicit rotation.
  - **Spec at a level:** `rotationSpec(v, p, { level: 45, mobs: 1 }).steps` equals `buildRotation(G, p).steps`; at level 44 and without `at` it equals `rotationSpec(base, p).steps`; `dataRotationOf` likewise.
- [ ] **Step 2: Run** `npx vitest run tests/forever/rules-fight.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement.**
  - `fight.ts`: move `const nMobs = cfg.mobs ?? params.mobs_per_pull;` above the rotation line, then `const genes = genesAt(variant, level, nMobs); const dataRotationCfg = cfg.rotation ?? (genes ? buildRotation(genes, params) : undefined);`.
  - `demonsAt`: `const ruled = petRuleAt(build.rules, level, mobs); const rule = ruled ? undefined : build.pet_rules?.find(...)` (the existing predicate); `let pet = ruled ?? (rule ? rule.pet : build.pet)`; the stand-in logic after it is unchanged.
  - `rotation-spec.ts`: `stepsOf(v, p, at?)` starts with `const g = at ? genesAt(v, at.level, at.mobs ?? 1) : v.genes; if (g) return buildRotation(g, p).steps;`; `rotationSpec` and `dataRotationOf` pass `at` through; `kind` stays `v.rotation`.
- [ ] **Step 4: Run** the new file, then `npx vitest run tests/forever`. Expected: all PASS (existing suites prove builds without rules are unchanged).
- [ ] **Step 5: Commit** `feat(forever): the fight and the demon follow level rules`.

---

### Task 3: Rules in custom builds (storage, import, export)

**Files:**
- Modify: `src/forever/builds.ts` (`CustomBuildData.rules?`, `customVariant`, `variantFromJson`), `src/forever/web/custom.ts` (`parseBuild`)
- Test: `tests/forever/rules-custom.test.ts`

**Interfaces:**
- Consumes: `checkRules`, `parseRules` (Task 1).
- Produces: `CustomBuildData.rules?: LevelRule[]`; `parseBuild` keeps valid rules (tolerant); `variantFromJson` and `customVariant` throw on invalid rules (strict).

- [ ] **Step 1: Write the failing tests:**
  - `customVariant({ ...emptyBuild('R'), picks: ['suppression'], rules })` registers `rules`; `loadVariant(customId('R')).rules` equals them; a build without rules has no `rules` key.
  - `parseBuild({ ...base, rules: [validRule, { fromLevel: 50, toLevel: 40, pet: 'imp' }] }).rules` equals `[validRule]` and the build still loads; a build with only invalid rules has no `rules` key; `parseBuild(JSON.parse(exportBuild(b)))` equals `b` for a build with a `pet` rule and a genes rule that carries `alt` and `dotTtk` genes.
  - `loadCustom` with a stored list `[base, { ...base, name: 'H', rules }]` loads both; the first has no `rules`.
  - `variantFromJson({ ...fileBuild, rules: [validRule] }).rules` equals `[validRule]`; an invalid rule throws a message matching `/invalid "rules"\[0\]/`.
  - 21 rules in `parseBuild` keep the first 20.
- [ ] **Step 2: Run** `npx vitest run tests/forever/rules-custom.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement:** `customVariant` runs `const rules = checkRules(d.rules)` and adds `...(rules.length ? { rules } : {})`; `variantFromJson` does the same for `obj.rules`; `parseBuild` uses `parseRules(o.rules)` and spreads `rules` only when non-empty. Rules are copied, not shared by reference.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): custom builds store level rules`.

---

### Task 4: Views show the rotation of a level and the list of changes

**Files:**
- Modify: `src/ui/forever/buildFacts.tsx` (add `ruleText`, `rulesText`; `LoadoutRows` gets a "Zmiany po levelach" row), `src/ui/forever/RotationsView.tsx` (`RotationFlow` and `RotationsView` get optional `level` and `mobs`), `src/ui/forever/BuildsView.tsx`, `src/ui/forever/CustomView.tsx` (pass `level`/`mobs` to `RotationFlow`), `src/ui/forever/ForeverApp.tsx` (pass `s.level`, `s.mobs` to `RotationsView`)
- Test: `tests/ui/forever/rules-view.test.tsx`

**Interfaces:**
- Consumes: `atLevel`, `RuleAt` (Task 1), `rotationSpec(v, p, at)` (Task 2).
- Produces: `ruleText(r: LevelRule): string`, `rulesText(v: BuildVariant): string[]`; `RotationFlow({ v, params, level?, mobs? })`.

- [ ] **Step 1: Write the failing tests:**
  - `ruleText({ fromLevel: 45, genes: G })` is `'Od levelu 45: rotacja Agony → Drain Life'`; `ruleText({ fromLevel: 20, toLevel: 29, maxMobs: 1, pet: 'succubus' })` is `'Na levelach 20-29 przy 1 mobie: pet Succubus'`; a rule without bounds starts `'Zawsze: '`; a rule with `minMobs: 2` and no max says `'przy 2+ mobach'`; both `pet` and `genes` are joined with `'; '`.
  - Render `<RotationFlow v={{ ...base, rules: [{ fromLevel: 45, genes: G }] }} params={loadParams()} level={50} mobs={1} />`: the `h2` contains `'Własna rotacja: Agony'`; with `level={40}` it shows the template title (`TITLES.demonology`); without `level` the base. The facts list has a row labelled `Zmiany po levelach` listing `ruleText` lines only when the build has rules.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/rules-view.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.** `RotationFlow` computes `const w = level === undefined ? v : atLevel(v, level, mobs ?? 1)` and uses `w` for the title, facts, Wrack floor and `rotationSpec(w, params)`. Share the scope wording with `petRulesText` through a small `ruleScope(r)` helper (leave `petRulesText` output unchanged). `BuildsView` passes `atLevel(v, level, mobs)` to its facts.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/ui/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): views show the rotation and demon of the chosen level`.

---

### Task 5: Rules editor in the custom build tab

**Files:**
- Create: `src/ui/forever/RulesEditor.tsx`, `src/ui/forever/GeneControls.tsx` (move `GENE_FLAGS`, `DOT_LABEL` and `GeneControls` from `CustomView.tsx:360-` unchanged and export `GeneControls`)
- Modify: `src/ui/forever/CustomView.tsx` (render `<RulesEditor>` under the rotation grid, above `RotationFlow`; "Duplikuj" deep-copies `rules`), `src/ui/forever/forever.css` (minimal `fv-rule` row styles)
- Test: `tests/ui/forever/rules-editor.test.tsx`

**Interfaces:**
- Consumes: `LevelRule`, `overlappingRules`, `sortRules` (Task 1), `CustomBuildData.rules` (Task 3), `DEFAULT_GENES` (`web/custom.ts`).
- Produces: `RulesEditor({ rules: LevelRule[]; onChange(rules: LevelRule[]): void })`, a `section` labelled `Rotacja i pet po levelach`.

- [ ] **Step 1: Write the failing tests** (through `ForeverApp view="custom"` with a stored build, reading `localStorage[CUSTOM_STORAGE_KEY]`):
  - "Dodaj regułę" saves a rule `{ fromLevel: 40, genes: DEFAULT_GENES }` into the active build; setting the field `Od levelu` to 45 and `Do levelu` to 50 saves `fromLevel: 45, toLevel: 50`; emptying `Do levelu` removes `toLevel`.
  - The select `Pulle` offers `Każde`, `1 mob`, `2+ moby`; choosing `2+ moby` saves `minMobs: 2` without `maxMobs`; `1 mob` saves `maxMobs: 1`.
  - Rotation select `Bez zmiany` / `Z klocków`: `Z klocków` shows the gene controls and saves `genes`; `Bez zmiany` on a rule that also has a pet keeps the rule with `pet` only; on a rule with nothing left, the rule is removed.
  - The select `Pet` `Bez zmiany` / the four demons saves `pet`.
  - Two rules that overlap show a status text containing `nakładają się` and naming both rule numbers; the text is absent after removing one (`Usuń regułę 1`).
  - Leaving the `Od levelu` field sorts the rules by `fromLevel`.
  - "Duplikuj" gives the copy its own `rules` (changing the copy's rules leaves the original's untouched).
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/rules-editor.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement** `RulesEditor` as a controlled list (one `li` per rule; every control has an accessible label naming the rule number, e.g. `Od levelu (reguła 2)`, so labels stay unique). Level fields are `type="number"` with `min=1 max=60`; empty means no bound. Add button: `Dodaj regułę`; remove: `Usuń regułę N`. CustomView stores `rules` as `undefined` when the list is empty. Explain order in a one-line note: "Przy nakładaniu wygrywa reguła wyżej na liście."
- [ ] **Step 4: Run** the new file and `npx vitest run tests/ui/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): edit level rules of a custom build`.

---

### Task 6: Tuner core (grid, scan, walk, merge into rules)

**Files:**
- Create: `src/forever/tune.ts` (this task: everything below except `verifyLevel`, the task protocol and `tuneBuild`, which Task 7 adds)
- Test: `tests/forever/tune.test.ts`

**Interfaces:**
- Consumes: `customVariant`, `ranksAt`, `BuildVariant` (`builds.ts`); `buildRotation`, `rotationId`, `FILLERS`, `MIN_TTKS`, `WRACK_FLOOR`, `RotationGenes` (`rotation-genes.ts`); `runCell`, `SessionResult` (`runner.ts`); `pairedDiff` (`duel.ts`); `LevelRule`, `genesAt` (Task 1).
- Produces (exact):
  - `interface TuneBudget { scanSessions: number; confirmSessions: number; verifySessions: number; keep: number; minTtks: readonly MinTtk[]; fillers: readonly FillerGene[] | 'all' }`; `TUNE_FULL = { scanSessions: 8, confirmSessions: 40, verifySessions: 40, keep: 3, minTtks: MIN_TTKS, fillers: 'all' }`; `TUNE_QUICK = { scanSessions: 4, confirmSessions: 20, verifySessions: 20, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_max', 'searing_pain', 'sb_r1'] }`
  - `interface TuneCtx { build: CustomBuildData; fromLevel: number; toLevel: number; profile: string; params: Params; mobs: 1 | 2 | 3; seed: number; minGainPct: number; budget: TuneBudget; gear?: GearTotals }`
  - `tuneSeed(ctx: Pick<TuneCtx, 'seed'>, stage: 'scan' | 'confirm' | 'verify'): number` = `ctx.seed * 1_000_000 + { scan: 5, confirm: 6, verify: 7 }[stage] * 100_000` (disjoint from the discovery stages)
  - `tuneBase(ctx: TuneCtx): BuildVariant`: `customVariant(ctx.build)` with the `genes` removed from every rule (rules left with no `pet` dropped), so the base plays only the build's own rotation
  - `tuneGrid(base: RotationGenes | undefined, ranks: Ranks, b: TuneBudget): RotationGenes[]`
  - `interface LevelScan { level: number; base: { raw: SessionResult[]; kph: number }; cands: { genes: RotationGenes; raw: SessionResult[]; kph: number }[] }`; `scanLevel(ctx: TuneCtx, level: number): LevelScan`
  - `interface TunedLevel { level: number; genes: RotationGenes | null; changed: boolean; kph: number; baseKph: number }` (`null` = the build's own rotation)
  - `type Evaluate = (level: number, genes: RotationGenes | null) => { raw: SessionResult[]; kph: number }`; `walkLevels(ctx: TuneCtx, scans: readonly LevelScan[], evaluate?: Evaluate): TunedLevel[]`
  - `rulesFromLevels(levels: readonly TunedLevel[], ctx: Pick<TuneCtx, 'mobs' | 'toLevel'>): LevelRule[]`

- [ ] **Step 1: Write the failing tests** (`ctx` for the `WEAK` fixture, level range 50-52, `params = loadParams({ session_pulls: 5 })`, tiny budget `{ scanSessions: 4, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] }`):
  - **Grid size:** `tuneGrid(undefined, {}, TUNE_FULL).length` is 240 (16 DoT sets × 3 TTK floors × 5 fillers; the four Wrack-family fillers need the Wrack talent); with ranks `{ siphon_life: 1, wrack: 1 }` it is 864. Every candidate keeps the base's `drainSoulFinisher` and `dotTtk`; a base `alt` is kept unless its filler equals the candidate's filler (then `alt` is dropped); no two candidates share a `rotationId`.
  - **Scan:** `scanLevel(ctx, 50)` returns at most `keep` candidates sorted by `kph` descending, none with the base's own `rotationId`; `cands[0].kph > base.kph * 1.3`; two calls with the same ctx are `toEqual`.
  - **Walk, change:** over scans for 50-52 every `TunedLevel.genes` is non-null, `changed` is true only at 50, `kph > baseKph`.
  - **Walk, threshold:** the same scans with `minGainPct: 1000` give all `genes: null`, `changed: false`.
  - **Walk, not significant:** a scan whose only candidate is `{ ...WEAK, drainSoulFinisher: true }` with `raw` and `kph` copied from the base scan gives `genes: null`.
  - **Walk, back to the base:** with an injected `evaluate` and a scan whose best candidate has the base's `rotationId`, the level is `genes: null`.
  - **Merge:** levels `[{50,G1},{51,G1},{52,null},{53,G2},{54,G2}]` with `{ mobs: 1, toLevel: 54 }` give `[{ fromLevel: 50, toLevel: 51, minMobs: 1, maxMobs: 1, genes: G1 }, { fromLevel: 53, toLevel: 54, minMobs: 1, maxMobs: 1, genes: G2 }]`; with `toLevel: 59` and a last range reaching 59 the last rule has no `toLevel`; all `null` gives `[]`.
  - **Empty input (Review Focus 4):** `walkLevels(ctx, [])` is `[]`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/tune.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement.**
  - `tuneGrid`: DoT flags `coe`, `agony`, `corruption`, `immolate` free (16); `siphon` free only when `ranks.siphon_life > 0`, else false; `minTtkSec` from `b.minTtks`; `filler` from `b.fillers` (`'all'` = `FILLERS`), the Wrack family (`WRACK_FLOOR[f] !== undefined` or `wrack_single_then_drain_life`) only when `ranks.wrack > 0`. Non-gridded fields come from `base`; with no base, `drainSoulFinisher = (ranks.soul_harvest ?? 0) > 0`.
  - `scanLevel`: ranks from `ranksAt(tuneBase(ctx), level)`; evaluate the grid on `scanSessions` with `tuneSeed(ctx,'scan')` through `runCell({ variant, level, profile, params, mobs, ranks, rotation: buildRotation(g, params) }, ...)`; take the best `keep` whose `rotationId` differs from the base's; re-run those and the base on `confirmSessions` with `tuneSeed(ctx,'confirm')`; the base runs without `rotation` so it plays its genes or template.
  - `walkLevels`: levels ascending, `current = null`. At each level the current rotation's sessions come from the scan (the base, or a candidate with the same `rotationId`) or from `evaluate`; the best candidate is the one with the highest paired mean difference against it (`pairedDiff(cand.raw, cur.raw).killsPerHour`); accept when `significant && mean > 0 && 100 * mean / cur.kph >= ctx.minGainPct`; an accepted candidate with the base's `rotationId` becomes `null`. `changed` compares with the previous level (the first level compares with the base).
  - `rulesFromLevels`: merge consecutive non-null levels with equal `rotationId`; each range becomes `{ fromLevel, toLevel, minMobs: mobs, maxMobs: mobs, genes }`; omit `toLevel` only when the range ends at level 59 (`MAX_LEVEL`).
- [ ] **Step 4: Run** the test file and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): rotation tuner core (grid, scan, walk, merge)`.

---

### Task 7: Tuner orchestration, task protocol and pool

**Files:**
- Modify: `src/forever/tune.ts` (add the items below), `src/forever/web/discover-tasks.ts` (`AnyTask`/`AnyResult` include the tune types; `runAnyTask` sends kinds starting with `tune-` to `runTuneTask`)
- Test: `tests/forever/tune-run.test.ts`

**Interfaces:**
- Consumes: Task 6 exports; `registerGearProfile`, `MY_GEAR` (`stats.ts`); `harmonicKph` (`discover/complete.ts`); `discoverPool` (`web/discover-client.ts`).
- Produces (exact):
  - `interface VerifyRow { level: number; baseKph: number; planKph: number }`; `verifyLevel(ctx: TuneCtx, rules: readonly LevelRule[], level: number): VerifyRow` (base variant without rules versus the same with `rules`, `verifySessions` on `tuneSeed(ctx,'verify')`)
  - `type TuneTask = { kind: 'tune-scan'; ctx: TuneCtx; level: number } | { kind: 'tune-walk'; ctx: TuneCtx; scans: LevelScan[] } | { kind: 'tune-verify'; ctx: TuneCtx; rules: LevelRule[]; level: number }`; `type TuneResult = { kind: 'tune-scan'; scan: LevelScan } | { kind: 'tune-walk'; levels: TunedLevel[]; rules: LevelRule[] } | { kind: 'tune-verify'; row: VerifyRow }`; `runTuneTask(t: TuneTask): TuneResult` (registers `ctx.gear` first when `ctx.profile === MY_GEAR`, throws `gear: ...` when the profile needs gear and `ctx.gear` is missing, like `planJob`)
  - `interface TunePlan { mobs: number; minGainPct: number; fromLevel: number; toLevel: number; levels: TunedLevel[]; rules: LevelRule[]; verify: VerifyRow[]; baseAvgKph: number; planAvgKph: number; gainPct: number }`
  - `type TuneRunner = (tasks: TuneTask[], onDone: (r: TuneResult) => void) => Promise<TuneResult[]>`; `tuneBuild(ctxs: readonly TuneCtx[], run: TuneRunner, progress?: (stage: 'scan' | 'walk' | 'verify', done: number, total: number) => void): Promise<TunePlan[]>` (plans in `ctxs` order)

- [ ] **Step 1: Write the failing tests** (inline runner `async (tasks, onDone) => tasks.map((t) => { const r = runTuneTask(t); onDone(r); return r; })`, `WEAK` fixture):
  - **End to end:** `tuneBuild([ctx], run, progress)` for levels 50-52 returns one plan with at least one rule, `verify.length === 3`, `gainPct > 10`, `planAvgKph > baseAvgKph`, `plan.rules` equal to `rulesFromLevels(plan.levels, ...)`; `progress` is called for stages `scan` (total 3), `walk` (total 1), `verify` (total 3) in that order.
  - **Two pull sizes:** two contexts with `mobs: 1` and `mobs: 2` give two plans whose rules carry `minMobs === maxMobs === plan.mobs`.
  - **No change:** with `minGainPct: 1000` the plan has `rules: []`, `verify: []`, `gainPct: 0`, and the runner receives no `tune-verify` tasks.
  - **Edge inputs (Review Focus 4):** a reversed range (`fromLevel: 52, toLevel: 50`) returns a plan with no rules and sends no tasks; a build with `picks: []` and a template build (`copyOfBuiltIn('DEMO_PACT_R1', 'T')`, no genes) both complete and return a plan.
  - **Determinism:** two runs with the same contexts are `toEqual`.
  - **Pool:** `discoverPool(options, 1, signal, () => null)` (inline) runs a `tune-scan` task and returns what `runTuneTask` returns; a `tune-scan` task with `profile: MY_GEAR` and no `gear` rejects with an error matching `/gear/`; with `gear: { stamina: 100, intellect: 100, spirit: 50, armor: 0, spellPower: 50, shadowSpellPower: 0, critPct: 0, hitPct: 0 }` it succeeds (call `registerGearProfile(null)` in `afterAll`); two tasks return their results in task order; aborting the signal rejects with an `AbortError`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/tune-run.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the items above. `tuneBuild`: scan tasks for every level of every context in one runner call, then one walk task per context (its scans), then verify tasks for contexts that have rules; averages are `harmonicKph` of the verify rows' `baseKph`/`planKph` (when there are no rules, `baseAvgKph` is the harmonic mean of the walk's `baseKph`, `planAvgKph` equals it and `gainPct` is 0); `gainPct = 100 * (planAvgKph / baseAvgKph - 1)`.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): tuner runs on the worker pool (scan, walk, verify)`.

---

### Task 8: "Dopasuj rotację do levelów" in the custom build tab

**Files:**
- Create: `src/ui/forever/useTune.ts`, `src/ui/forever/TunePanel.tsx`
- Modify: `src/ui/forever/useDiscover.ts` (export `defaultPool`), `src/ui/forever/CustomView.tsx` (render `<TunePanel>` below the rules editor; apply with `applyTunedRules`), `src/ui/forever/ForeverApp.tsx` (create `useTune(discoverPool, tuneTuning)`, pass it with `gearTotals` to `CustomView`; new optional prop `tuneTuning?: TuneTuning`), `src/ui/forever/forever.css`
- Test: `tests/ui/forever/tune-panel.test.tsx`

**Interfaces:**
- Consumes: `tuneBuild`, `TuneCtx`, `TunePlan`, `TUNE_FULL`, `TUNE_QUICK` (Tasks 6, 7), `PoolFactory`, `discoverOptions`, `applyTunedRules`, `paramsOf`.
- Produces: `interface TuneRequest { build: CustomBuildData; settings: Settings; gear?: GearTotals; fromLevel: number; toLevel: number; pulls: 'settings' | 1 | 2 | 'both'; quick: boolean }`; `interface TuneTuning { budget?: TuneBudget; minGainPct?: number }`; `interface TuneRun { status: DiscoverStatus; stage: string; done: number; total: number; etaSec: number | null; error: string | null; plans: TunePlan[] | null; planFor: string | null; run(r: TuneRequest): void; cancel(): void; clear(): void }`; `useTune(makePool?: PoolFactory, tuning?: TuneTuning): TuneRun`; `tuneKey(b: CustomBuildData): string` = `JSON.stringify({ ...b, rules: undefined })`; `TunePanel({ build, settings, tune, gear, onApply(rules: LevelRule[]): void })`.

- [ ] **Step 1: Write the failing tests** (`ForeverApp view="custom"`, `discoverPool` inline like `tests/ui/forever/discover-complete-view.test.tsx`, `tuneTuning = { budget: { scanSessions: 2, confirmSessions: 6, verifySessions: 6, keep: 2, minTtks: [6], fillers: ['drain_life', 'sb_r1'] } }`, stored build "Słaby" = `DT_SS` picks with the `WEAK` genes, settings `level: 50`):
  - Pressing `Dopasuj` with `Dopasuj od levelu` 50 and `Dopasuj do levelu` 52 shows progress, then a table with rows for levels 50-52, a line `Zysk planu: +` and the buttons `Zastosuj` and `Odrzuć`; the stored build's `rules` are still absent at that point.
  - `Zastosuj` stores rules with `minMobs: 1`, `maxMobs: 1` and the Drain Life genes in `localStorage`, and the rules editor lists them; `Odrzuć` clears the preview and changes nothing.
  - **Cancel (Review Focus 5):** `Przerwij` during a run returns to idle, shows no preview and leaves the stored build byte for byte unchanged; a runner that rejects with an error shows `role="alert"` with the message and leaves the build unchanged.
  - With `tuneTuning.minGainPct = 1000` the result says `Bez zmian` and `Zastosuj` is disabled.
  - Reversed range (`od` 52, `do` 50) disables `Dopasuj`.
  - **Leaving the tab:** the injected pool factory records the `AbortSignal` it gets; unmounting the app (or `TunePanel`) while a run is in progress aborts that signal, like `DiscoverView` does.
  - Editing the build's talents after a run hides the preview (`planFor !== tuneKey(build)`).
  - `Pulle` `Oba` produces two result blocks, one for 1 mob and one for 2 moby.
- [ ] **Step 2: Run** `npx vitest run tests/ui/forever/tune-panel.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.**
  - `useTune`: contexts from `pulls` (`'settings'` = `settings.mobs`, `'both'` = 1 and 2), `params = paramsOf(settings, gear)`, `profile = settings.profile`, `gear` passed through, `seed = settings.seed`, `minGainPct = tuning.minGainPct ?? 1`, budget `tuning.budget ?? (quick ? TUNE_QUICK : TUNE_FULL)`; the pool is made with `discoverOptions(settings, 'quick')` (the tune tasks ignore the init options); same `AbortController` and `failWith` pattern as `useDiscover`; the pool runner is cast to `TuneRunner` the way `useDiscover.complete` casts it for `CompleteRunner`; unmount aborts; the pool is closed in `finally`; progress and ETA from the stage speed (simulated sessions per second, same method as `completeEtaSec`; the builder picks unit costs).
  - `TunePanel` fields: `Dopasuj od levelu` (default `settings.level`), `Dopasuj do levelu` (default 59), `Pulle` (`Jak w ustawieniach`, `1 mob`, `2 moby`, `Oba`), `Zakres` (`Pełne`, `Szybkie`); result per plan: summary `Zysk planu: +X% kills/h (średnia harmoniczna na levelach A-B, nowe ziarna)` or `Bez zmian: żadna rotacja nie daje istotnego zysku co najmniej N%`, table `Level | Rotacja | Kills/h baza | Kills/h plan` with `rotationLabel` on the rows where `changed` (and `Rotacja buildu` for `null`).
  - `TunePanel` cancels a running tune when it unmounts (`useEffect(() => () => tune.cancel(), [tune.cancel])`), so leaving the tab stops it.
  - `CustomView` apply: `update({ rules: applyTunedRules(build.rules ?? [], plans.flatMap((p) => p.rules)) })`, then `tune.clear()`.
- [ ] **Step 4: Run** the new file and `npx vitest run tests/ui/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): tune the rotation per level from the custom build tab`.

---

### Task 9: Uzupełnij finishes with the tuner

**Files:**
- Modify: `src/forever/discover/complete.ts` (`CompletedBuild.tune?: TunePlan`, a type-only import from `../tune`), `src/forever/web/discover.ts` (`completedBuild` copies `tune.rules` into the saved build; new `tuneCompleted`), `src/ui/forever/useDiscover.ts` (`DiscoverTuning.tuneBudget?: TuneBudget`; after `completeBuilds`, run the tuner on the same pool), `src/ui/forever/DiscoverView.tsx` (stage labels, "Rotacja" column, summary line)
- Test: `tests/forever/web-discover.test.ts` (extend), `tests/ui/forever/discover-tune.test.tsx`

**Interfaces:**
- Consumes: `tuneBuild`, `TUNE_FULL`, `TUNE_QUICK`, `TuneRunner` (Task 7), `completedBuild`.
- Produces: `tuneCompleted(done: CompletedBuild[], base: { profile: string; mobs: 1 | 2 | 3; params: Params; seed: number }, budget: TuneBudget, run: TuneRunner, progress?): Promise<CompletedBuild[]>` (each build's range is `fromLevel + 1` to `toLevel`, its build data from `completedBuild(c, [])`; returns the builds with `tune` set).

- [ ] **Step 1: Write the failing tests:**
  - `completedBuild({ ...c, tune: { ...plan, rules: [rule] } }, [])` has `rules: [rule]`, and `parseBuild` of it keeps them; with no `tune` or empty rules the build has no `rules` key.
  - `tuneCompleted` on a completed build whose combo plays a weak rotation returns it with `tune.rules.length > 0`; a build with nothing to gain returns `tune.rules` empty.
  - UI (pattern of `discover-complete-view.test.tsx`, `tuning.tuneBudget` tiny): after completing a row the card shows the column `Rotacja` and either `Z rotacją po levelach: ` with a kills/h figure or `Rotacja po levelach: bez zmian`; `Zapisz` saves a build whose `rules` equal the card's plan rules (none when the plan has none); the progress label shows the tuner stages while it runs; a stored discovery from before this change (completions without `tune`) still renders.
- [ ] **Step 2: Run** both files. Expected: FAIL.
- [ ] **Step 3: Implement.** `tuneCompleted` builds one `TuneCtx` per completed build (`minGainPct: 1`, `fromLevel: c.fromLevel + 1`, `toLevel: c.toLevel`) and calls `tuneBuild` once so all builds share the stages. In `useDiscover.complete`, the tuner runs after `completeBuilds` and before persisting; progress maps to the stage keys `tune-scan`, `tune-walk`, `tune-verify`; budget `tuning.tuneBudget ?? (budget === 'full' ? TUNE_FULL : TUNE_QUICK)`. Add the labels to `STAGES` in `DiscoverView.tsx`: `tune-scan: 'uzupełniania 4/6: rotacja po levelach (przegląd)'`, `tune-walk: 'uzupełniania 5/6: rotacja po levelach (decyzje)'`, `tune-verify: 'uzupełniania 6/6: rotacja po levelach (sprawdzenie)'`. The card's path table gets a `Rotacja` column that names the rotation on rows where it changes. Existing completed builds with no `tune` render as before.
- [ ] **Step 4: Run** both files and `npx vitest run tests/ui/forever tests/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): Uzupełnij ends with the rotation per level`.

---

### Task 10: Documentation and full verification

**Files:**
- Modify: `README.md` (section "WoW Forever: aplikacja web", Polish)

- [ ] **Step 1:** Add a README subsection "Rotacja i pet po levelach": what a rule is (levels, pull size, rotation from blocks and/or demon, first matching rule per field), the editor in "Własny build", the helper "Dopasuj rotację do levelów" (preview, "Zastosuj", threshold of significance and 1%, "bez zmian" is an answer, pets and talents are not tuned), Uzupełnij ending with the helper, and that builds without rules play as before.
- [ ] **Step 2: Run** `npm run typecheck`. Expected: no errors.
- [ ] **Step 3: Run** `npx vitest run`. Expected: all suites PASS (no skipped tests added).
- [ ] **Step 4: Run** `npm run build`. Expected: build succeeds.
- [ ] **Step 5: Commit** `docs: README describes rotation rules by level and the tuning helper`.

---

## Self-Review

**Spec coverage:** model and resolution (Tasks 1-2), storage and import/export (3), views at a level and the list of changes (4), editor with overlap warning and sorting (5), helper with scan, confirmation, 1% and significance, merge into ranges, fresh-seed verification, "no change", preview, apply (6-8), Uzupełnij (9), README and verification (10). The spec's tests are spread over the same tasks: no-rules identity (2), `genesAt`/demon scope (1, 2), `parseBuild` round trip (3), tuner "no change", merge, threshold, determinism (6, 7), pool and abort (7, 8), editor and preview (5, 8).

**Calls made in this plan (where the spec left room):**
- The tuner scans the whole grid per level in parallel instead of walking neighbours level by level, because the full grid is measured (about 8 s per level per core) and parallelises across levels. The decision "change only if confirmed better than the current rotation" still happens in order, in the walk stage.
- The last range of a plan is open-ended only when the tuned range reaches level 59.
- Rule order is kept as entered; the editor sorts on leaving "Od levelu" and on add/remove.
- Applying a plan removes the rotation from existing rules that overlap it in levels and pull sizes and keeps their pets.
- `alt` and `dotTtk` genes (added by the audit) are kept from the base rotation and not searched.
