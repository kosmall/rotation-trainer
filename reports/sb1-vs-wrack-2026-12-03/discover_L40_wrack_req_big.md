# Build discovery: level 40

Talents × rotations composed from the simulator's spells × pet setups, ranked by kills per hour at level 40 (31 talent points).

- Gear profile: average; mobs per pull: 1; seed: 2; Talented perk: 0
- Changed parameters: break_hp_pct = 0.4, lt_between_hp_pct = 0.65
- Space: fillers wrack, wrack_hp50, wrack_hp70, wrack_single_then_drain_life; every build has Wrack
- Searched: 16128 rotation × pet combinations screened plus 5025 mixed variants (second filler, other effect floors) of the best ones, 2400 searched in depth, 746088 simulations; run time 39 min
- Data and settings hash: `49d1752d-a75993d9`

How to read: **✓** the difference to the best known build is significant (95% CI on paired sessions), **~** it is within the noise; **≈#1** the row is not significantly worse than row 1. "Nearest known" is the known build with the fewest talent points moved (in brackets).

## Known builds (baseline)

| Build | Kills/h | 95% CI |
|---|---:|---|
| DEMO_SAC_SB1 | 112.2 | 112.1–112.3 |
| DEMO_VWSAC_SP | 109.3 | 109.1–109.4 |
| DEMO_VWSAC_SB | 108.1 | 108.0–108.2 |
| DEMO_IMPSAC_DL | 101.5 | 101.4–101.6 |
| DT_SS_IMMO | 94.7 | 94.6–94.8 |
| DT_SS | 93.4 | 93.4–93.5 |
| DT_SS_NOCOE | 92.6 | 92.5–92.7 |
| DT_SS_WRACK_50_NOCOE | 92.2 | 92.1–92.3 |
| DEMO_PACT_MAXRANK | 91.8 | 91.7–91.9 |
| DT_SS_WRACK_50 | 91.6 | 91.5–91.7 |
| DT_SS_WRACK_50_PET | 91.6 | 91.5–91.7 |
| AFF_WRACK | 91.5 | 91.3–91.8 |
| AFF_WRACK_SH_PET | 91.5 | 91.3–91.8 |
| DEMO_PACT_R1_NOCOE | 91.4 | 91.3–91.5 |
| DEMO_PACT_VIDEO_NOCOE | 91.4 | 91.3–91.5 |
| DEMO_PACT_R1 | 90.9 | 90.9–91.0 |
| DEMO_PACT_R1_PET | 90.9 | 90.9–91.0 |
| DEMO_PACT_VIDEO | 90.9 | 90.9–91.0 |
| AFF_DRAINTANK_IMMO | 89.9 | 89.8–90.1 |
| DT_SS_WRACK_70_NOCOE | 89.1 | 89.0–89.2 |
| DEMO_PACT_R2 | 89.0 | 88.9–89.1 |
| DT_SS_WRACK_70 | 88.4 | 88.3–88.5 |
| AFF_WRACK_IMMO | 87.7 | 87.3–88.1 |
| AFF_DRAINTANK | 87.2 | 87.1–87.3 |
| AFF_DRAINTANK_NOCOE | 83.9 | 83.8–84.0 |
| DEMO_FIRE | 72.8 | 72.1–73.5 |

## Top 60

| # | Kills/h | ± CI | vs DEMO_SAC_SB1 | Trees | Pet | Rotation | TTK s | Downtime % | Deaths/h | Nearest known |
|---|---:|---:|---:|---|---|---|---:|---:|---:|---|
| 1 | 102.4 | 0.2 | -8.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead | 19.4 | 21.9 | 0.14 | DT_SS_WRACK_70 (8) |
| 2 ≈#1 | 102.1 | 0.2 | -8.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 6 s; Shadow Bolt when pet dead | 19.5 | 21.9 | 0.14 | AFF_WRACK (8) |
| 3 ≈#1 | 102.1 | 0.2 | -9.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 12 s | 19.5 | 21.9 | 0.13 | DT_SS_WRACK_70 (8) |
| 4 | 102.0 | 0.2 | -9.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt r2 when more than 1 mob in the pull | 19.5 | 21.9 | 0.14 | AFF_WRACK (9) |
| 5 | 102.0 | 0.2 | -9.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when pet dead | 19.4 | 22.2 | 0.21 | DT_SS_WRACK_70 (6) |
| 6 | 102.0 | 0.2 | -9.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s | 19.5 | 21.9 | 0.15 | DT_SS_WRACK_70 (8) |
| 7 | 101.8 | 0.2 | -9.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when more than 1 mob in the pull | 19.6 | 22.0 | 0.11 | DT_SS_WRACK_70 (9) |
| 8 | 101.8 | 0.2 | -9.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 0 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r2 when fight longer than 20 s | 19.6 | 22.0 | 0.24 | AFF_WRACK (8) |
| 9 | 101.7 | 0.2 | -9.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull | 19.5 | 22.3 | 0.15 | DT_SS_WRACK_70 (8) |
| 10 | 101.7 | 0.2 | -9.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when pet dead | 19.6 | 22.1 | 0.18 | DT_SS_WRACK_70 (9) |
| 11 | 101.6 | 0.2 | -9.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s | 19.6 | 21.9 | 0.12 | DT_SS_WRACK_70 (8) |
| 12 | 101.6 | 0.2 | -9.4% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s; Shadow Bolt when pet dead | 19.6 | 21.9 | 0.12 | DT_SS_WRACK_70 (9) |
| 13 | 101.6 | 0.2 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s | 19.6 | 22.1 | 0.14 | DT_SS_WRACK_70 (9) |
| 14 | 101.5 | 0.2 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 12 s | 19.6 | 22.1 | 0.21 | DT_SS_WRACK_70 (9) |
| 15 | 101.5 | 0.2 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when pet dead | 19.6 | 22.1 | 0.21 | AFF_WRACK (9) |
| 16 | 101.5 | 0.2 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull | 19.5 | 22.3 | 0.18 | DT_SS_WRACK_70 (6) |
| 17 | 101.5 | 0.2 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when TTK ≤ 5 s | 19.7 | 21.9 | 0.15 | AFF_WRACK (9) |
| 18 | 101.5 | 0.2 | -9.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Shadow Bolt when more than 1 mob in the pull | 19.7 | 21.8 | 0.10 | AFF_WRACK (10) |
| 19 | 101.4 | 0.2 | -9.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 6 s; Shadow Bolt when fight longer than 20 s | 19.6 | 22.1 | 0.24 | DT_SS_WRACK_70 (6) |
| 20 | 101.3 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 6 s; Drain Life when fight longer than 20 s | 19.7 | 22.1 | 0.18 | DT_SS_WRACK_70 (10) |
| 21 | 101.3 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when TTK ≤ 5 s | 19.7 | 22.0 | 0.14 | DT_SS_WRACK_70 (9) |
| 22 | 101.3 | 0.3 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s | 19.5 | 22.7 | 0.39 | DT_SS_WRACK_70 (6) |
| 23 | 101.3 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull | 19.6 | 22.2 | 0.21 | DT_SS_WRACK_70 (7) |
| 24 | 101.2 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt when fight longer than 20 s | 19.7 | 22.1 | 0.18 | DT_SS_WRACK_70 (7) |
| 25 | 101.2 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Drain Life when more than 1 mob in the pull | 19.7 | 22.1 | 0.16 | DT_SS_WRACK_70 (9) |
| 26 | 101.2 | 0.2 | -9.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 6 s; Shadow Bolt r2 when TTK ≤ 5 s | 19.7 | 22.1 | 0.24 | AFF_WRACK (8) |
| 27 | 101.2 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when fight longer than 20 s | 19.7 | 22.1 | 0.20 | DT_SS_WRACK_70 (7) |
| 28 | 101.2 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 0 s, Corruption 6 s, Siphon Life 0 s | 19.5 | 22.6 | 0.26 | AFF_WRACK (7) |
| 29 | 101.2 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 6 s; Drain Life when more than 1 mob in the pull | 19.7 | 22.2 | 0.13 | AFF_WRACK (10) |
| 30 | 101.2 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; Shadow Bolt r2 when fight longer than 20 s | 19.7 | 22.2 | 0.29 | AFF_WRACK (8) |
| 31 | 101.1 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s; Searing Pain when TTK ≤ 5 s | 19.8 | 22.0 | 0.14 | DT_SS_WRACK_70 (6) |
| 32 | 101.1 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Drain Life when TTK ≤ 5 s | 19.8 | 22.0 | 0.13 | DT_SS_WRACK_70 (9) |
| 33 | 101.1 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when pet dead | 19.6 | 22.4 | 0.20 | DT_SS_WRACK_70 (7) |
| 34 | 101.1 | 0.2 | -9.8% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s; Drain Life when more than 1 mob in the pull | 19.7 | 22.2 | 0.18 | DT_SS_WRACK_70 (8) |
| 35 | 101.1 | 0.2 | -9.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r1 when fight longer than 20 s | 19.7 | 22.2 | 0.15 | AFF_WRACK (8) |
| 36 | 101.1 | 0.2 | -9.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 0 s | 19.7 | 22.2 | 0.13 | AFF_WRACK (9) |
| 37 | 101.1 | 0.2 | -9.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s; Shadow Bolt when more than 1 mob in the pull | 19.7 | 22.2 | 0.13 | DT_SS_WRACK_70 (8) |
| 38 | 101.1 | 0.2 | -9.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s | 19.7 | 22.1 | 0.11 | AFF_WRACK (9) |
| 39 | 101.0 | 0.2 | -9.9% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s | 19.7 | 22.3 | 0.22 | DT_SS_WRACK_70 (8) |
| 40 | 101.0 | 0.2 | -10.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; Shadow Bolt when more than 1 mob in the pull | 19.7 | 22.2 | 0.12 | DT_SS_WRACK_70 (9) |
| 41 | 101.0 | 0.2 | -10.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when TTK ≤ 5 s | 19.8 | 22.0 | 0.14 | DT_SS_WRACK_70 (6) |
| 42 | 100.9 | 0.2 | -10.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s | 19.8 | 22.2 | 0.15 | DT_SS_WRACK_70 (9) |
| 43 | 100.9 | 0.3 | -10.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s | 19.6 | 22.6 | 0.37 | DT_SS_WRACK_70 (8) |
| 44 | 100.9 | 0.2 | -10.0% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when more than 1 mob in the pull | 19.7 | 22.4 | 0.20 | DT_SS_WRACK_70 (4) |
| 45 | 100.9 | 0.2 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Searing Pain when pet dead | 19.8 | 22.2 | 0.17 | DT_SS_WRACK_70 (8) |
| 46 | 100.9 | 0.2 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s | 19.8 | 22.2 | 0.17 | AFF_WRACK (8) |
| 47 | 100.9 | 0.2 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull | 19.8 | 22.1 | 0.13 | DT_SS_WRACK_70 (7) |
| 48 | 100.8 | 0.2 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; Shadow Bolt r2 when fight longer than 20 s | 19.8 | 22.2 | 0.19 | DT_SS_WRACK_70 (8) |
| 49 | 100.8 | 0.2 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s; Shadow Bolt r1 when TTK ≤ 5 s | 19.8 | 22.1 | 0.16 | DT_SS_WRACK_70 (9) |
| 50 | 100.8 | 0.2 | -10.1% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when fight longer than 20 s | 19.7 | 22.3 | 0.24 | DT_SS_WRACK_70 (7) |
| 51 | 100.7 | 0.2 | -10.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when pet dead | 19.8 | 22.3 | 0.17 | DT_SS_WRACK_70 (7) |
| 52 | 100.7 | 0.2 | -10.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 6 s | 19.8 | 22.3 | 0.20 | AFF_WRACK (9) |
| 53 | 100.7 | 0.2 | -10.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Drain Life when TTK ≤ 5 s | 19.8 | 22.1 | 0.22 | AFF_WRACK (8) |
| 54 | 100.7 | 0.2 | -10.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Searing Pain when TTK ≤ 5 s | 19.8 | 22.2 | 0.21 | AFF_WRACK (9) |
| 55 | 100.6 | 0.2 | -10.2% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 0 s | 19.8 | 22.3 | 0.22 | DT_SS_WRACK_70 (7) |
| 56 | 100.6 | 0.2 | -10.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s; Searing Pain when TTK ≤ 5 s | 19.8 | 22.1 | 0.18 | DT_SS_WRACK_70 (8) |
| 57 | 100.6 | 0.2 | -10.3% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Shadow Bolt r1 when TTK ≤ 5 s | 19.7 | 22.4 | 0.30 | AFF_WRACK (8) |
| 58 | 100.4 | 0.2 | -10.5% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Searing Pain when more than 1 mob in the pull | 19.8 | 22.4 | 0.22 | AFF_WRACK (9) |
| 59 | 100.2 | 0.2 | -10.6% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s | 19.6 | 23.0 | 0.23 | AFF_WRACK (8) |
| 60 | 100.1 | 0.3 | -10.7% ✓ | 31/0/0 | Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when fight longer than 20 s | 19.7 | 22.9 | 0.42 | DT_SS_WRACK_70 (5) |

## Details

### 1. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead, Voidwalker

102.4 kills/h (95% CI 102.2–102.5), -8.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Grim Reach 1*, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 2, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Improved Corruption

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 2. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 6 s; Shadow Bolt when pet dead, Voidwalker

102.1 kills/h (95% CI 102.0–102.3), -8.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Fel Concentration, Soul Harvest

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 3. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 12 s, Voidwalker

102.1 kills/h (95% CI 101.9–102.3), -9.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Soul Harvest, Suppression

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 4. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt r2 when more than 1 mob in the pull, Voidwalker

102.0 kills/h (95% CI 101.8–102.2), -9.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 1*, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2
- Insensitive (a point moved to a dead talent costs nothing significant): Soul Harvest

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r2: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 5. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when pet dead, Voidwalker

102.0 kills/h (95% CI 101.8–102.2), -9.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Improved Corruption 5, Improved Drains 3, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Improved Corruption, Improved Drains

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 6. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s, Voidwalker

102.0 kills/h (95% CI 101.8–102.2), -9.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 1*, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 7. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when more than 1 mob in the pull, Voidwalker

101.8 kills/h (95% CI 101.6–102.0), -9.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 3, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r1: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 8. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 0 s, Corruption 6 s, Siphon Life 0 s; Shadow Bolt r2 when fight longer than 20 s, Voidwalker

101.8 kills/h (95% CI 101.5–102.0), -9.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: fight lasted ≥ 20 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 9. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull, Voidwalker

101.7 kills/h (95% CI 101.6–101.9), -9.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 1, Suppression 3, Improved Corruption 4, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 10. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when pet dead, Voidwalker

101.7 kills/h (95% CI 101.5–101.9), -9.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 3, Grim Reach 2*, Improved Drains 1, Improved Bane of Agony 1, Fel Concentration 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 11. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s, Voidwalker

101.6 kills/h (95% CI 101.5–101.8), -9.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Grim Reach 1*, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 12. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s; Shadow Bolt when pet dead, Voidwalker

101.6 kills/h (95% CI 101.4–101.8), -9.4% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 2*, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 13. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s, Voidwalker

101.6 kills/h (95% CI 101.4–101.7), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 2, Grim Reach 1*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 1, Fel Concentration 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 14. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 12 s, Voidwalker

101.5 kills/h (95% CI 101.3–101.7), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 2*, Improved Bane of Agony 2, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 3, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 4

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 15. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when pet dead, Voidwalker

101.5 kills/h (95% CI 101.3–101.7), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 1*, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: not pet alive (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 16. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.5 kills/h (95% CI 101.3–101.7), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 1, Improved Corruption 5, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 2, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 17. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when TTK ≤ 5 s, Voidwalker

101.5 kills/h (95% CI 101.3–101.7), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 18. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.5 kills/h (95% CI 101.4–101.7), -9.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 2*, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 19. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 6 s; Shadow Bolt when fight longer than 20 s, Voidwalker

101.4 kills/h (95% CI 101.1–101.6), -9.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 4, Improved Bane of Agony 2, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: fight lasted ≥ 20 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 20. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 6 s; Drain Life when fight longer than 20 s, Voidwalker

101.3 kills/h (95% CI 101.1–101.5), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Grim Reach 2*, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Drain Life: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 21. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when TTK ≤ 5 s, Voidwalker

101.3 kills/h (95% CI 101.1–101.5), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Grim Reach 1*, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 22. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

101.3 kills/h (95% CI 101.0–101.6), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 1, Suppression 3, Improved Corruption 5, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 23. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.3 kills/h (95% CI 101.1–101.5), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 3, Grim Reach 1*, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 24. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt when fight longer than 20 s, Voidwalker

101.2 kills/h (95% CI 101.0–101.4), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 5, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 2, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 25. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Drain Life when more than 1 mob in the pull, Voidwalker

101.2 kills/h (95% CI 101.0–101.4), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 2*, Soul Harvest 1, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Drain Life: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 26. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 6 s; Shadow Bolt r2 when TTK ≤ 5 s, Voidwalker

101.2 kills/h (95% CI 101.0–101.4), -9.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 1, Improved Corruption 5, Grim Reach 1*, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 27. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when fight longer than 20 s, Voidwalker

101.2 kills/h (95% CI 101.0–101.4), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: fight lasted ≥ 20 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 28. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 0 s, Corruption 6 s, Siphon Life 0 s, Voidwalker

101.2 kills/h (95% CI 101.0–101.4), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 1, Suppression 2, Improved Corruption 5, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 29. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 6 s; Drain Life when more than 1 mob in the pull, Voidwalker

101.2 kills/h (95% CI 101.0–101.3), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 3, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Drain Life: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 30. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; Shadow Bolt r2 when fight longer than 20 s, Voidwalker

101.2 kills/h (95% CI 100.9–101.4), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Soul Harvest 1, Improved Bane of Agony 1, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: fight lasted ≥ 20 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 31. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s; Searing Pain when TTK ≤ 5 s, Voidwalker

101.1 kills/h (95% CI 101.0–101.3), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 32. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Drain Life when TTK ≤ 5 s, Voidwalker

101.1 kills/h (95% CI 101.0–101.3), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 3, Grim Reach 1*, Improved Bane of Agony 1, Fel Concentration 3, Pandemic 2, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Drain Life: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 33. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when pet dead, Voidwalker

101.1 kills/h (95% CI 100.9–101.3), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 5, Soul Harvest 2, Improved Bane of Agony 2, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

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

### 34. Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s; Drain Life when more than 1 mob in the pull, Voidwalker

101.1 kills/h (95% CI 100.9–101.3), -9.8% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 2*, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 2, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Drain Life: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 35. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r1 when fight longer than 20 s, Voidwalker

101.1 kills/h (95% CI 100.9–101.3), -9.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 3, Soul Harvest 2, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r1: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 36. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 0 s, Voidwalker

101.1 kills/h (95% CI 100.9–101.2), -9.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Grim Reach 1*, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 37. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.1 kills/h (95% CI 100.9–101.2), -9.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 5, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 38. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

101.1 kills/h (95% CI 100.9–101.2), -9.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Grim Reach 1*, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 1, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 39. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

101.0 kills/h (95% CI 100.8–101.2), -9.9% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 5, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 1, Amplify Curse 1*, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 40. Agony, Corruption, Siphon Life → Wrack; Shadow Bolt when more than 1 mob in the pull, Voidwalker

101.0 kills/h (95% CI 100.8–101.2), -10.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 5, Soul Harvest 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 41. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when TTK ≤ 5 s, Voidwalker

101.0 kills/h (95% CI 100.8–101.2), -10.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 1, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 42. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s, Voidwalker

100.9 kills/h (95% CI 100.7–101.1), -10.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 1, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 43. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 12 s, Voidwalker

100.9 kills/h (95% CI 100.6–101.2), -10.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 1, Suppression 2, Improved Corruption 4, Grim Reach 1*, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 44. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when more than 1 mob in the pull, Voidwalker

100.9 kills/h (95% CI 100.7–101.1), -10.0% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Improved Drains 2, Improved Bane of Agony 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 45. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Searing Pain when pet dead, Voidwalker

100.9 kills/h (95% CI 100.7–101.1), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 46. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s, Voidwalker

100.9 kills/h (95% CI 100.7–101.0), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Soul Harvest 1, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Amplify Curse 1*, Pandemic 3, Malevolence 1, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 47. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Searing Pain when more than 1 mob in the pull, Voidwalker

100.9 kills/h (95% CI 100.7–101.0), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 4, Soul Harvest 2, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 5, Siphon Life 1, Soul Siphon 3, Shadow Mastery 3, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 48. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; Shadow Bolt r2 when fight longer than 20 s, Voidwalker

100.8 kills/h (95% CI 100.6–101.0), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 2, Grim Reach 1*, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: fight lasted ≥ 20 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 49. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s; Shadow Bolt r1 when TTK ≤ 5 s, Voidwalker

100.8 kills/h (95% CI 100.6–101.0), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 5, Grim Reach 1*, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 50. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt r2 when fight longer than 20 s, Voidwalker

100.8 kills/h (95% CI 100.6–101.0), -10.1% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 3, Grim Reach 1*, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 1, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt r2: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 51. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Searing Pain when pet dead, Voidwalker

100.7 kills/h (95% CI 100.5–100.9), -10.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 5, Improved Corruption 5, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life
5. Searing Pain: not pet alive (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 52. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 6 s, Voidwalker

100.7 kills/h (95% CI 100.5–100.9), -10.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 3, Grim Reach 1*, Soul Harvest 2, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 2, Curse of Exhaustion 1*, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 6 s
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 53. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Drain Life when TTK ≤ 5 s, Voidwalker

100.7 kills/h (95% CI 100.5–100.9), -10.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 4, Soul Harvest 2, Improved Drains 1, Improved Bane of Agony 1, Fel Concentration 2, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Drain Life: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 54. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Searing Pain when TTK ≤ 5 s, Voidwalker

100.7 kills/h (95% CI 100.5–100.9), -10.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 1, Improved Corruption 4, Grim Reach 2*, Improved Drains 3, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Searing Pain: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 55. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

100.6 kills/h (95% CI 100.4–100.9), -10.2% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 3, Improved Corruption 3, Soul Harvest 1, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 2, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 56. Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 12 s; Searing Pain when TTK ≤ 5 s, Voidwalker

100.6 kills/h (95% CI 100.5–100.8), -10.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 4, Improved Corruption 4, Grim Reach 1*, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 4, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: TTK ≤ 5 s (filler)
6. Wrack: 1 mob in the pull (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 57. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Shadow Bolt r1 when TTK ≤ 5 s, Voidwalker

100.6 kills/h (95% CI 100.3–100.8), -10.3% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 1, Suppression 2, Improved Corruption 5, Grim Reach 1*, Improved Drains 1, Improved Bane of Agony 2, Fel Concentration 3, Pandemic 3, Malevolence 3, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 58. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s; Searing Pain when more than 1 mob in the pull, Voidwalker

100.4 kills/h (95% CI 100.2–100.6), -10.5% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 1, Improved Corruption 4, Grim Reach 2*, Improved Drains 2, Improved Bane of Agony 2, Fel Concentration 2, Amplify Curse 1*, Pandemic 3, Malevolence 2, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Siphon Life: target lacks Siphon Life and TTK ≥ 12 s
5. Searing Pain: not 1 mob in the pull (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 59. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 0 s, Voidwalker

100.2 kills/h (95% CI 100.0–100.4), -10.6% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 2, Suppression 2, Improved Corruption 5, Soul Harvest 2, Improved Bane of Agony 2, Amplify Curse 1*, Pandemic 3, Malevolence 3, Nightfall 1, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Wrack: always (filler)
6. Drain Life: always
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

### 60. Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when fight longer than 20 s, Voidwalker

100.1 kills/h (95% CI 99.8–100.4), -10.7% vs DEMO_SAC_SB1.

- **Affliction (31):** Improved Life Tap 1, Suppression 4, Improved Corruption 4, Improved Drains 2, Improved Bane of Agony 2, Amplify Curse 1*, Pandemic 3, Malevolence 4, Siphon Life 1, Soul Siphon 3, Shadow Mastery 5, Wrack 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Siphon Life: target lacks Siphon Life
5. Shadow Bolt: fight lasted ≥ 20 s (filler)
6. Wrack: always (filler)
7. Drain Life: always
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:shadow_bolt`, `spells.json:siphon_life`, `spells.json:wrack`, `talents.json:suppression`, `talents.json:amplify_curse`, `talents.json:siphon_life`, `talents.json:wrack`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:wrack_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`

