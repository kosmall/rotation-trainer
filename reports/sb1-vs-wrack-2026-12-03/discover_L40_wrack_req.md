# Build discovery: level 40

Talents × rotations composed from the simulator's spells × pet setups, ranked by kills per hour at level 40 (31 talent points).

- Gear profile: average; mobs per pull: 1; seed: 1; Talented perk: 0
- Changed parameters: break_hp_pct = 0.4, lt_between_hp_pct = 0.65
- Space: fillers wrack, wrack_hp50, wrack_hp70, wrack_single_then_drain_life; every build has Wrack
- Searched: 16128 rotation × pet combinations screened plus 2473 mixed variants (second filler, other effect floors) of the best ones, 640 searched in depth, 317530 simulations; run time 21 min
- Data and settings hash: `49d1752d-4ae900f6`

How to read: **✓** the difference to the best known build is significant (95% CI on paired sessions), **~** it is within the noise; **≈#1** the row is not significantly worse than row 1. "Nearest known" is the known build with the fewest talent points moved (in brackets).

## Known builds (baseline)

| Build | Kills/h | 95% CI |
|---|---:|---|
| DEMO_SAC_SB1 | 112.4 | 112.2–112.5 |
| DEMO_VWSAC_SP | 109.4 | 109.3–109.6 |
| DEMO_VWSAC_SB | 108.2 | 108.0–108.3 |
| DEMO_IMPSAC_DL | 101.3 | 101.1–101.4 |
| DT_SS_IMMO | 94.9 | 94.7–95.0 |
| DT_SS | 93.4 | 93.3–93.4 |
| DT_SS_NOCOE | 92.6 | 92.5–92.7 |
| DT_SS_WRACK_50_NOCOE | 92.0 | 91.9–92.2 |
| DEMO_PACT_MAXRANK | 91.8 | 91.7–91.9 |
| DT_SS_WRACK_50 | 91.6 | 91.5–91.8 |
| DT_SS_WRACK_50_PET | 91.6 | 91.5–91.8 |
| AFF_WRACK | 91.4 | 91.1–91.7 |
| AFF_WRACK_SH_PET | 91.4 | 91.1–91.7 |
| DEMO_PACT_R1_NOCOE | 91.4 | 91.2–91.5 |
| DEMO_PACT_VIDEO_NOCOE | 91.4 | 91.2–91.5 |
| DEMO_PACT_R1 | 90.9 | 90.8–91.0 |
| DEMO_PACT_R1_PET | 90.9 | 90.8–91.0 |
| DEMO_PACT_VIDEO | 90.9 | 90.8–91.0 |
| AFF_DRAINTANK_IMMO | 90.1 | 89.9–90.2 |
| DT_SS_WRACK_70_NOCOE | 89.2 | 89.0–89.3 |
| DEMO_PACT_R2 | 88.9 | 88.8–89.0 |
| DT_SS_WRACK_70 | 88.3 | 88.1–88.4 |
| AFF_WRACK_IMMO | 87.6 | 87.1–88.1 |
| AFF_DRAINTANK | 87.1 | 87.0–87.2 |
| AFF_DRAINTANK_NOCOE | 83.8 | 83.7–83.9 |
| DEMO_FIRE | 72.9 | 72.1–73.8 |

## Top 40

| # | Kills/h | ± CI | vs DEMO_SAC_SB1 | Trees | Pet | Rotation | TTK s | Downtime % | Deaths/h | Nearest known |
|---|---:|---:|---:|---|---|---|---:|---:|---:|---|
| 1 | 101.9 | 0.2 | -9.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull | 19.6 | 21.9 | 0.05 | DT_SS_WRACK_70 (8) |
| 2 ≈#1 | 101.8 | 0.2 | -9.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when more than 1 mob in the pull | 19.6 | 22.1 | 0.12 | AFF_WRACK (9) |
| 3 ≈#1 | 101.7 | 0.3 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Drain Life when more than 1 mob in the pull | 19.5 | 22.2 | 0.22 | DT_SS_WRACK_70 (8) |
| 4 | 101.6 | 0.2 | -9.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r1 when more than 1 mob in the pull | 19.7 | 21.9 | 0.12 | AFF_WRACK (8) |
| 5 | 101.5 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; Drain Life when more than 1 mob in the pull | 19.7 | 22.0 | 0.16 | DT_SS_WRACK_70 (8) |
| 6 | 101.3 | 0.3 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Searing Pain when pet dead | 19.6 | 22.2 | 0.21 | DT_SS_WRACK_70 (7) |
| 7 | 101.2 | 0.3 | -9.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r1 when TTK ≤ 5 s | 19.7 | 22.0 | 0.24 | DT_SS_WRACK_70 (7) |
| 8 | 101.1 | 0.3 | -10.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r1 when pet dead | 19.7 | 22.3 | 0.17 | DT_SS_WRACK_70 (7) |
| 9 | 101.0 | 0.3 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Drain Life when fight longer than 20 s | 19.7 | 22.1 | 0.15 | AFF_WRACK (9) |
| 10 | 100.8 | 0.3 | -10.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s | 19.8 | 22.2 | 0.18 | DT_SS_WRACK_70 (7) |
| 11 | 100.8 | 0.3 | -10.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s; Searing Pain when more than 1 mob in the pull | 19.8 | 22.2 | 0.17 | DT_SS_WRACK_70 (5) |
| 12 | 100.8 | 0.3 | -10.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s | 19.7 | 22.3 | 0.18 | AFF_WRACK (7) |
| 13 | 100.8 | 0.2 | -10.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when TTK ≤ 5 s | 19.8 | 22.1 | 0.15 | AFF_WRACK (8) |
| 14 | 100.7 | 0.2 | -10.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull | 19.7 | 22.5 | 0.09 | DT_SS_WRACK_70 (8) |
| 15 | 100.7 | 0.3 | -10.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Searing Pain when more than 1 mob in the pull | 19.8 | 22.3 | 0.25 | AFF_WRACK (8) |
| 16 | 100.7 | 0.2 | -10.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt r1 when pet dead | 19.8 | 22.3 | 0.17 | AFF_WRACK (9) |
| 17 | 100.7 | 0.3 | -10.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Drain Life when fight longer than 20 s | 19.7 | 22.6 | 0.26 | AFF_WRACK (8) |
| 18 | 100.7 | 0.2 | -10.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Searing Pain when fight longer than 20 s | 19.5 | 23.2 | 0.12 | AFF_WRACK (8) |
| 19 | 100.6 | 0.3 | -10.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 0 s | 19.7 | 22.4 | 0.28 | DT_SS_WRACK_70 (9) |
| 20 | 100.6 | 0.3 | -10.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s | 19.9 | 22.1 | 0.17 | DT_SS_WRACK_70 (8) |
| 21 | 100.5 | 0.3 | -10.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull | 19.9 | 22.2 | 0.24 | DT_SS_WRACK_70 (9) |
| 22 | 100.5 | 0.3 | -10.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when pet dead | 19.8 | 22.4 | 0.21 | DT_SS_WRACK_70 (8) |
| 23 | 100.5 | 0.3 | -10.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r1 when TTK ≤ 5 s | 19.8 | 22.3 | 0.28 | AFF_WRACK (8) |
| 24 | 100.4 | 0.3 | -10.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Searing Pain when pet dead | 19.9 | 22.2 | 0.18 | DT_SS_WRACK_70 (8) |
| 25 | 100.4 | 0.3 | -10.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Drain Life when pet dead | 19.8 | 22.3 | 0.17 | AFF_WRACK (9) |
| 26 | 100.4 | 0.2 | -10.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s | 19.9 | 22.3 | 0.15 | AFF_WRACK (11) |
| 27 | 100.4 | 0.2 | -10.7% ✓ | 31/0/0 | Succubus | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when TTK ≤ 5 s | 18.3 | 26.5 | 0.07 | DT_SS_WRACK_70 (7) |
| 28 | 100.2 | 0.2 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when more than 1 mob in the pull | 19.9 | 22.3 | 0.17 | AFF_WRACK (8) |
| 29 | 100.2 | 0.2 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt r2 when more than 1 mob in the pull | 19.9 | 22.3 | 0.17 | AFF_WRACK (10) |
| 30 | 100.2 | 0.3 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when more than 1 mob in the pull | 19.8 | 22.5 | 0.21 | DT_SS_WRACK_70 (7) |
| 31 | 100.2 | 0.2 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt when pet dead | 19.9 | 22.4 | 0.18 | AFF_WRACK (10) |
| 32 | 100.2 | 0.3 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 0 s, Siphon Life 0 s | 19.5 | 23.3 | 0.19 | AFF_WRACK (8) |
| 33 | 100.2 | 0.3 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; Shadow Bolt r2 when fight longer than 20 s | 19.9 | 22.3 | 0.21 | DT_SS_WRACK_70 (9) |
| 34 | 100.1 | 0.3 | -10.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s | 20.0 | 22.0 | 0.31 | DT_SS_WRACK_70 (9) |
| 35 | 100.1 | 0.2 | -10.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s | 19.9 | 22.4 | 0.11 | AFF_WRACK (6) |
| 36 | 100.1 | 0.2 | -10.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 6 s; Shadow Bolt r1 when more than 1 mob in the pull | 19.9 | 22.3 | 0.18 | AFF_WRACK (8) |
| 37 | 100.1 | 0.2 | -10.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Shadow Bolt when more than 1 mob in the pull | 19.9 | 22.4 | 0.14 | AFF_WRACK (8) |
| 38 | 100.1 | 0.2 | -10.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 0 s | 19.9 | 22.4 | 0.14 | DT_SS_WRACK_70 (8) |
| 39 | 100.0 | 0.2 | -11.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Drain Life when more than 1 mob in the pull | 20.0 | 22.3 | 0.13 | DT_SS_WRACK_70 (7) |
| 40 | 100.0 | 0.3 | -11.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Shadow Bolt r2 when pet dead | 20.0 | 22.3 | 0.24 | AFF_WRACK (9) |

## Details

### 1. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.9 kills/h (95% CI 101.7–102.1), -9.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Improved Drains, Suppression

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 2. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.8 kills/h (95% CI 101.5–102.0), -9.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 5, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Improved Corruption, Soul Harvest, Suppression

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 3. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Drain Life when more than 1 mob in the pull, Voidwalker

101.7 kills/h (95% CI 101.4–102.0), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 2, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Soul Harvest, Suppression

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Drain Life: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 4. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r1 when more than 1 mob in the pull, Voidwalker

101.6 kills/h (95% CI 101.3–101.8), -9.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 1, Fel Concentration 2, Pandemic 2, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Improved Drains, Soul Harvest

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r1: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 5. Agony, Corruption, Siphon Life → Wrack; Drain Life when more than 1 mob in the pull, Voidwalker

101.5 kills/h (95% CI 101.2–101.7), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Fel Concentration, Soul Harvest, Suppression

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life
5. Drain Life: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 6. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Searing Pain when pet dead, Voidwalker

101.3 kills/h (95% CI 101.0–101.6), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Searing Pain: not pet alive (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 7. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r1 when TTK ≤ 5 s, Voidwalker

101.2 kills/h (95% CI 100.9–101.5), -9.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 4, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 2, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 8. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r1 when pet dead, Voidwalker

101.1 kills/h (95% CI 100.8–101.3), -10.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 2, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 1, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r1: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 9. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Drain Life when fight longer than 20 s, Voidwalker

101.0 kills/h (95% CI 100.8–101.3), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 5, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Drain Life: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 10. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s, Voidwalker

100.8 kills/h (95% CI 100.6–101.1), -10.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 1, Improved Corruption 4, Improved Drains 3, Improved Bane of Agony 1, Fel Concentration 3, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 11. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s; Searing Pain when more than 1 mob in the pull, Voidwalker

100.8 kills/h (95% CI 100.5–101.1), -10.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 5, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 3, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 12. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s, Voidwalker

100.8 kills/h (95% CI 100.5–101.1), -10.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 1, Improved Corruption 5, Soul Harvest 1, Improved Drains 3, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 13. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when TTK ≤ 5 s, Voidwalker

100.8 kills/h (95% CI 100.5–101.0), -10.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Soul Harvest 1, Improved Bane of Agony 1, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 14. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull, Voidwalker

100.7 kills/h (95% CI 100.5–100.9), -10.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Grim Reach 2*, Soul Harvest 1, Amplify Curse 1*, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 15. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Searing Pain when more than 1 mob in the pull, Voidwalker

100.7 kills/h (95% CI 100.4–101.0), -10.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 1*, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 2, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 16. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt r1 when pet dead, Voidwalker

100.7 kills/h (95% CI 100.5–101.0), -10.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 1*, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt r1: not pet alive (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 17. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Drain Life when fight longer than 20 s, Voidwalker

100.7 kills/h (95% CI 100.4–101.0), -10.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Soul Harvest 2, Improved Bane of Agony 2, Amplify Curse 1*, Pandemic 2, Malevolence 4, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Drain Life: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 18. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Searing Pain when fight longer than 20 s, Voidwalker

100.7 kills/h (95% CI 100.4–100.9), -10.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Suppression 1, Improved Corruption 5, Grim Reach 2*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 19. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

100.6 kills/h (95% CI 100.3–100.9), -10.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Improved Corruption 4, Grim Reach 2*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 20. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s, Voidwalker

100.6 kills/h (95% CI 100.3–100.8), -10.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Soul Harvest 1, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 21. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull, Voidwalker

100.5 kills/h (95% CI 100.2–100.8), -10.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 2*, Improved Bane of Agony 1, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 22. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when pet dead, Voidwalker

100.5 kills/h (95% CI 100.2–100.8), -10.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 4, Grim Reach 2*, Improved Bane of Agony 1, Fel Concentration 1, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r2: not pet alive (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 23. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r1 when TTK ≤ 5 s, Voidwalker

100.5 kills/h (95% CI 100.2–100.8), -10.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Improved Corruption 4, Grim Reach 1*, Soul Harvest 2, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 2, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 24. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Searing Pain when pet dead, Voidwalker

100.4 kills/h (95% CI 100.2–100.7), -10.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Grim Reach 2*, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 2, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 25. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Drain Life when pet dead, Voidwalker

100.4 kills/h (95% CI 100.1–100.6), -10.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 3, Grim Reach 1*, Soul Harvest 1, Improved Drains 3, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Drain Life: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 26. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s, Voidwalker

100.4 kills/h (95% CI 100.1–100.6), -10.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 3, Grim Reach 2*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 27. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when TTK ≤ 5 s, Succubus

100.4 kills/h (95% CI 100.2–100.5), -10.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 28. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

100.2 kills/h (95% CI 100.0–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 3, Soul Harvest 1, Improved Drains 3, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 2, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 29. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt r2 when more than 1 mob in the pull, Voidwalker

100.2 kills/h (95% CI 100.0–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 3, Grim Reach 2*, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 2, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt r2: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 30. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when more than 1 mob in the pull, Voidwalker

100.2 kills/h (95% CI 100.0–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Grim Reach 1*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 2, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r1: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 31. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt when pet dead, Voidwalker

100.2 kills/h (95% CI 100.0–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 3, Grim Reach 1*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 2, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 32. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 0 s, Siphon Life 0 s, Voidwalker

100.2 kills/h (95% CI 100.0–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Suppression 4, Improved Corruption 5, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 33. Agony, Corruption, Siphon Life → Wrack; Shadow Bolt r2 when fight longer than 20 s, Voidwalker

100.2 kills/h (95% CI 99.9–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 2, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 1, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 34. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

100.1 kills/h (95% CI 99.8–100.5), -10.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 5, Grim Reach 1*, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Drain Soul: with Soul Harvest and Drain Soul kills in 1-5 s
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 35. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s, Voidwalker

100.1 kills/h (95% CI 99.9–100.3), -10.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Soul Harvest 2, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 1, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 36. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 6 s; Shadow Bolt r1 when more than 1 mob in the pull, Voidwalker

100.1 kills/h (95% CI 99.9–100.4), -10.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Soul Harvest 2, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 1, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt r1: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 37. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

100.1 kills/h (95% CI 99.9–100.3), -10.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 2, Soul Harvest 2, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 1, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 38. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 0 s, Voidwalker

100.1 kills/h (95% CI 99.8–100.3), -10.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Improved Drains 3, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 2, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 39. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Drain Life when more than 1 mob in the pull, Voidwalker

100.0 kills/h (95% CI 99.8–100.2), -11.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 5, Improved Drains 2, Fel Concentration 2, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Drain Life: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 40. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Shadow Bolt r2 when pet dead, Voidwalker

100.0 kills/h (95% CI 99.7–100.2), -11.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 5, Grim Reach 1*, Soul Harvest 2, Improved Bane of Agony 1, Fel Concentration 2, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r2: not pet alive (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

