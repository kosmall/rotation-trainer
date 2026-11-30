# Mob health that depends on the level: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The simulation gives every mob the health the combat log measured (Classic table × `1 + 0.012 × (60 − level)`), and every result and report is recomputed on it.

**Architecture:** One helper in `stats.ts` turns the Classic mob row into Forever health; `fight.ts` uses it in its two places; robustness scenarios and the sensitivity axes are re-based on the new default; the level 40 search and the plan are re-run and the build document is rewritten.

**Tech Stack:** TypeScript, Vitest, tsx scripts (no formatter configured: do not run Prettier).

**Spec:** `docs/superpowers/specs/2026-11-30-mob-hp-by-level-design.md`

## Global Constraints

- Default `mob_hp_slope` = 0.012 (`verify: true`); `mob_hp_mult` stays and multiplies on top; `mob_hp_slope: 0` and `mob_hp_mult: 1` reproduce the old numbers exactly.
- Factor formula: `mob_hp_mult × (1 + mob_hp_slope × max(0, 60 − level))`; never below `mob_hp_mult`.
- `SIM_VERSION` becomes `'2026-11-30-mob-hp-by-level'`.
- Identifiers and comments in English, texts shown to the user in Polish. Each commit message ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01CqwEqCtkeyuhkCYkigQEJH`.
- A pinned test result is re-pinned only after a throwaway run with `mob_hp_slope: 0` shows the old value comes back (proof that the HP default is the only cause); the reason goes in a comment.

## Review Focus

1. `mob_hp_slope: 0` reproduces the pre-change simulation exactly for a pull at levels 33, 40 and 55 (Task 1).
2. The formula matches the six measured levels 30-35 within 1% (Task 1).
3. A measured override passed to `forever:plan --param mob_hp_slope=...` does not cancel the scenario that is about the same parameter (Task 2).
4. The factor is never below 1 for levels up to 60 and exactly `mob_hp_mult` from level 60 (Task 1).
5. Saved browser results of the old version are shown as stale (Task 1, `SIM_VERSION`).

## File Structure

- Modify `src/forever/stats.ts`, `src/forever/fight.ts`, `src/forever/types.ts`, `src/forever/version.ts`, `src/forever/data/params.json`, `src/forever/data/classic_base.json`, `src/forever/web/robust.ts`, `src/forever/sensitivity.ts`, `src/forever/discover/report.ts`, `README.md`, `docs/forever-data-ledger.md`, `docs/forever-model-limits.md`, `docs/forever-build-40-45.md`.
- Create `tests/forever/mob-hp.test.ts`; modify the tests listed by the full run.
- Create `reports/mob-hp-2026-11-30/` (results of the re-run).

---

### Task 1: Health factor in the simulation

**Files:**
- Modify: `src/forever/stats.ts`, `src/forever/fight.ts` (lines 220 and 606), `src/forever/types.ts`, `src/forever/version.ts`, `src/forever/data/params.json`, `src/forever/data/classic_base.json`
- Test: `tests/forever/mob-hp.test.ts`

**Interfaces:**
- Produces: `mobHpFactor(level: number, params: Pick<Params, 'mob_hp_mult' | 'mob_hp_slope'>): number` and `mobHp(level: number, params: Pick<Params, 'mob_hp_mult' | 'mob_hp_slope'>): number` in `stats.ts`; `Params.mob_hp_slope: number`; `classic_base.json` → `foreverObserved.mobHp` = `{ "30": 1366, "31": 1439, "32": 1511, "33": 1587, "34": 1663, "35": 1745 }` with a source note (read by the test only).

- [ ] **Step 1: Write the failing tests** in `tests/forever/mob-hp.test.ts`:
  - `'matches the six measured levels within 1%'`: for each level of `foreverObserved.mobHp`, `Math.abs(mobHp(level, loadParams()) / observed - 1) < 0.01`.
  - `'slope 0 gives the Classic table'`: for levels 30, 40, 55, `mobHp(level, loadParams({ mob_hp_slope: 0 })) === mobAt(level).hp`.
  - `'composes with mob_hp_mult'`: `mobHpFactor(40, loadParams({ mob_hp_mult: 1.25 }))` is `1.25 × (1 + 0.012 × 20)` (toBeCloseTo, 6 digits).
  - `'is never below the multiplier and equals it from level 60'`: `mobHpFactor(59, p) > 1`, `mobHpFactor(60, p) === 1`, `mobHpFactor(80, p) === 1` for defaults; `mobHpFactor(60, loadParams({ mob_hp_mult: 2 })) === 2`.
  - `'the fight uses it'`: `simulatePull({ variant: loadVariant('AFF_WRACK'), level: 33, profile: 'average', params: loadParams() }, 1).rates.mobHp` equals `mobHp(33, loadParams())`; with `mob_hp_slope: 0` it equals `mobAt(33).hp`.
  - `'the slope is a registered verify assumption'`: `collectVerify().some((a) => a.name === 'mob_hp_slope')`.
- [ ] **Step 2: Run** `npx vitest run tests/forever/mob-hp.test.ts`. Expected: FAIL (helpers and parameter missing).
- [ ] **Step 3: Implement.** Add the parameter (`value` 0.012, `verify` true, source: "Combat log 30 Nov 2026, levels 30-35: Forever mob health is the Classic table times 1 + 0.012 x (60 - level) (x1.36 at 30, x1.30 at 35); levels above 35 are an extrapolation"), the type field, the two helpers (`mobHp` = `mobAt(level).hp × mobHpFactor`), replace `mobBase.hp * params.mob_hp_mult` in both places of `fight.ts` with `mobHp(level, params)`, add `foreverObserved.mobHp`, and set `SIM_VERSION` to `'2026-11-30-mob-hp-by-level'`.
- [ ] **Step 4: Run** the new file. Expected: PASS.
- [ ] **Step 5: Run** `npm run typecheck && npx vitest run` and list the failures. For each failing test that pins numbers, run it once with `mob_hp_slope: 0` as a throwaway check (old values must return), then re-pin it with a one-line comment (`Re-pinned 30 Nov 2026: mob health now depends on the level`). A failing test that is about behaviour, not a pinned number, is investigated, not re-pinned. Expected: all pass.
- [ ] **Step 6: Commit** `feat(forever): mob health depends on the level (measured: x1.30 at 35, falling by 0.012 per level)`.

---

### Task 2: Scenarios, sensitivity and the assumptions list

**Files:**
- Modify: `src/forever/web/robust.ts`, `src/forever/sensitivity.ts`, `src/forever/discover/report.ts`
- Test: `tests/forever/web-robust.test.ts`, `tests/forever/robust.test.ts`, `tests/forever/sensitivity.test.ts`, `tests/forever/discover-report.test.ts`

**Interfaces:**
- Consumes: `Params.mob_hp_slope`.
- Produces: scenario ids `hp125` (label `HP mobów ×1,25 ponad zmierzony trend`, `{ mob_hp_mult: 1.25 }`) and `hpclassic` (label `HP mobów jak w Classic`, `{ mob_hp_slope: 0 }`) in place of `hp125`/`hp150`; `pessimistic` becomes `{ mob_hp_mult: 1.25, pet_dmg_mult: 0.7, drain_dmg_mult: 0.7 }` with label `Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7)`; the scenario count stays 14 and `hpclassic` takes the place of `hp150` in the order; sensitivity axes `mob_hp_mult` values `[0.8, 1, 1.25]` and a new axis `mob_hp_slope` values `[0, 0.012, 0.02]`; the report's assumption list includes `mob_hp_slope`.

- [ ] **Step 1: Write the failing tests:** `ids(DEFAULT_SETTINGS)` equals the old list with `hp150` replaced by `hpclassic`; `by(…, 'hpclassic').params` equals `{ ...base, mob_hp_slope: 0 }`; `by(…, 'hp125').params` equals `{ ...base, mob_hp_mult: 1.25 }`; the pessimistic params and label as above; with measured overrides `{ mob_hp_slope: 0.02 }` the `hpclassic` scenario still has slope 0 and the base has 0.02, `{ mob_hp_mult: 1.3 }` leaves `hp125` at 1.25 (Review Focus 3); `DEFAULT_AXES` contains `mob_hp_slope` and `collectVerify()` lists `mob_hp_slope`; a discover report row lists `mob_hp_slope` among its flagged assumptions.
- [ ] **Step 2: Run** the four files. Expected: FAIL.
- [ ] **Step 3: Implement** the changes above; adjust the existing assertions that name `hp150` or `×1,5`.
- [ ] **Step 4: Run** `npm run typecheck && npx vitest run tests/forever tests/ui/forever`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(forever): robustness scenarios and sensitivity around the measured mob health`.

---

### Task 3: Recompute, documents, verification

**Files:**
- Modify: `README.md`, `docs/forever-data-ledger.md` (section 8 item 1, section 14), `docs/forever-model-limits.md` (row `mob_hp_mult`, new row `mob_hp_slope`), `docs/forever-build-40-45.md`
- Create: `reports/mob-hp-2026-11-30/` (discovery, plan and filler A/B outputs)

- [ ] **Step 1: Discovery** at level 40 on the new defaults: `npm run forever:discover -- --level 40 --profile average --seed 1 --mobs 1 --policy BEST_1MOB --workers 4 --out reports/mob-hp-2026-11-30/discover_L40_m1 --state /tmp/mobhp_m1.state.json` (about 30 minutes). Record the archetype, the top rotation and the gap to the best known build.
- [ ] **Step 2: Plan** 41-59 with the tuner and the robustness scenarios: `npm run forever:plan -- --discover reports/mob-hp-2026-11-30/discover_L40_m1.json --level 40 --to 59 --tune --workers 4 --out reports/mob-hp-2026-11-30/final_m1`. Record the 41-59 path, the rotation changes and the robustness table.
- [ ] **Step 3: Filler and DoT checks** on the same talents: `forever:filler-ab` for Shadow Bolt r1 against Searing Pain and for the two-DoT against the three-DoT rotation (`--a` and `--b` from the discovery files), levels 40-45.
- [ ] **Step 4: Documents.** Rewrite `docs/forever-build-40-45.md` with the new numbers, rotation, path and a short account of why the numbers moved (mob health); update the other documents named above; README mentions `mob_hp_slope` where it mentions `mob_hp_mult`.
- [ ] **Step 5: Run** `npm run typecheck && npx vitest run && npm run build`. Expected: all pass.
- [ ] **Step 6: Commit** `docs: build for 40-45 recomputed on the measured mob health`.

---

## Self-Review

**Spec coverage:** engine, version, data record (Task 1); scenarios, sensitivity, assumptions list (2); documents and recomputation (3). **Calls made:** scenario `hpclassic` replaces `hp150`; HP ×1,25 in the pessimistic scenario; a new sensitivity axis; `mob_hp_mult` stays separate; `SIM_VERSION` bump.
