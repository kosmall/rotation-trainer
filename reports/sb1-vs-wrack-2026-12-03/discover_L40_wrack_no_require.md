# Build discovery: level 40

Talents × rotations composed from the simulator's spells × pet setups, ranked by kills per hour at level 40 (31 talent points).

- Gear profile: average; mobs per pull: 1; seed: 1; Talented perk: 0
- Changed parameters: break_hp_pct = 0.4, lt_between_hp_pct = 0.65
- Searched: 16128 rotation × pet combinations screened plus 4036 mixed variants (second filler, other effect floors) of the best ones, 640 searched in depth, 393220 simulations; run time 17 min
- Data and settings hash: `49d1752d-45c8ffde`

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
| 1 | 113.3 | 0.2 | +0.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; Shadow Bolt r1 when more than 1 mob in the pull; Searing Pain after the DoTs | 20.5 | 10.3 | 0.00 | DEMO_VWSAC_SB (3) |
| 2 | 112.5 | 0.1 | +0.1% ~ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.0 | 12.4 | 0.00 | DEMO_SAC_SB1 (3) |
| 3 | 112.5 | 0.2 | +0.1% ~ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s; Searing Pain when TTK ≤ 5 s; Searing Pain after the DoTs | 20.8 | 9.8 | 0.00 | DEMO_VWSAC_SB (3) |
| 4 | 112.4 | 0.2 | +0.0% ~ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 19.7 | 13.4 | 0.00 | DEMO_VWSAC_SB (4) |
| 5 | 112.3 | 0.2 | -0.0% ~ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 19.7 | 13.5 | 0.00 | DEMO_VWSAC_SB (3) |
| 6 | 112.3 | 0.2 | -0.0% ~ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 0 s, Corruption 12 s; Shadow Bolt r2 when more than 1 mob in the pull; Searing Pain after the DoTs | 20.7 | 10.4 | 0.00 | DEMO_VWSAC_SB (4) |
| 7 | 111.7 | 0.2 | -0.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s; Shadow Bolt r2 when TTK ≤ 5 s; Searing Pain after the DoTs | 21.3 | 9.2 | 0.00 | DEMO_VWSAC_SB (6) |
| 8 | 111.7 | 0.2 | -0.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Shadow Bolt r2 when pet dead; Searing Pain after the DoTs | 20.1 | 13.0 | 0.00 | DEMO_PACT_R1 (5) |
| 9 | 111.6 | 0.1 | -0.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.2 | 12.7 | 0.00 | DEMO_VWSAC_SB (3) |
| 10 | 111.5 | 0.1 | -0.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when TTK ≥ 15 s; Searing Pain after the DoTs | 19.1 | 16.1 | 0.00 | DEMO_SAC_SB1 (4) |
| 11 | 111.4 | 0.1 | -0.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 6 s, Corruption 0 s; Shadow Bolt r1 when TTK ≤ 5 s | 21.2 | 9.5 | 0.00 | DEMO_VWSAC_SB (4) |
| 12 | 111.4 | 0.2 | -0.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; Shadow Bolt r1 when TTK ≤ 5 s | 19.9 | 13.6 | 0.00 | DEMO_SAC_SB1 (2) |
| 13 | 111.2 | 0.2 | -1.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s; Shadow Bolt r1 when fight longer than 20 s; Searing Pain after the DoTs | 20.7 | 11.4 | 0.00 | DEMO_PACT_R1 (5) |
| 14 | 111.2 | 0.1 | -1.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.3 | 12.7 | 0.00 | DEMO_VWSAC_SB (4) |
| 15 | 111.1 | 0.1 | -1.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 12 s, Immolate 0 s; Searing Pain when TTK ≥ 15 s; Searing Pain after the DoTs | 19.1 | 16.3 | 0.00 | DEMO_PACT_R1 (4) |
| 16 | 111.0 | 0.2 | -1.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s | 20.1 | 13.4 | 0.00 | DEMO_VWSAC_SB (5) |
| 17 | 111.0 | 0.1 | -1.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when fight longer than 20 s; Searing Pain after the DoTs | 21.2 | 10.1 | 0.00 | DEMO_VWSAC_SB (6) |
| 18 | 110.9 | 0.1 | -1.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Searing Pain when TTK ≥ 15 s; Searing Pain after the DoTs | 19.2 | 16.3 | 0.00 | DEMO_SAC_SB1 (4) |
| 19 | 110.9 | 0.1 | -1.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 6 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 19.9 | 14.0 | 0.00 | DEMO_VWSAC_SB (4) |
| 20 | 110.9 | 0.2 | -1.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 12 s; Shadow Bolt when pet dead; Searing Pain after the DoTs | 20.1 | 13.4 | 0.00 | DEMO_SAC_SB1 (4) |
| 21 | 110.9 | 0.1 | -1.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 19.8 | 14.2 | 0.00 | DEMO_VWSAC_SB (1) |
| 22 | 110.8 | 0.2 | -1.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt when pet dead; Searing Pain after the DoTs | 20.2 | 13.3 | 0.00 | DEMO_VWSAC_SB (3) |
| 23 | 110.7 | 0.2 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when TTK ≤ 5 s; Searing Pain after the DoTs | 21.3 | 10.0 | 0.00 | DEMO_VWSAC_SB (5) |
| 24 | 110.7 | 0.1 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.1 | 13.5 | 0.00 | DEMO_PACT_R1 (6) |
| 25 | 110.7 | 0.2 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.7 | 11.7 | 0.00 | DEMO_PACT_R1 (5) |
| 26 | 110.6 | 0.2 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; Shadow Bolt r1 when fight longer than 20 s; Searing Pain after the DoTs | 21.0 | 11.0 | 0.00 | DEMO_PACT_R1 (5) |
| 27 | 110.6 | 0.1 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 12 s; Shadow Bolt when pet dead; Searing Pain after the DoTs | 20.2 | 13.3 | 0.00 | DEMO_FIRE (5) |
| 28 | 110.6 | 0.1 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s | 20.1 | 13.7 | 0.00 | DEMO_SAC_SB1 (3) |
| 29 | 110.6 | 0.2 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.4 | 12.9 | 0.00 | DEMO_PACT_R1 (7) |
| 30 | 110.6 | 0.2 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 12 s; Shadow Bolt r2 when pet dead; Searing Pain after the DoTs | 19.9 | 14.3 | 0.00 | DEMO_SAC_SB1 (4) |
| 31 | 110.5 | 0.2 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when mana < 30%; Searing Pain after the DoTs | 19.8 | 14.6 | 0.02 | DEMO_VWSAC_SB (3) |
| 32 | 110.5 | 0.2 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; Shadow Bolt r2 when more than 1 mob in the pull; Searing Pain after the DoTs | 21.1 | 10.7 | 0.00 | DEMO_VWSAC_SB (5) |
| 33 | 110.5 | 0.1 | -1.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 20.4 | 12.7 | 0.00 | DEMO_SAC_SB1 (6) |
| 34 | 110.5 | 0.2 | -1.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 19.8 | 14.7 | 0.00 | DEMO_VWSAC_SB (2) |
| 35 | 110.4 | 0.2 | -1.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s | 20.1 | 13.7 | 0.00 | DEMO_SAC_SB1 (4) |
| 36 | 110.3 | 0.2 | -1.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s; Shadow Bolt r2 when more than 1 mob in the pull; Searing Pain after the DoTs | 21.1 | 10.7 | 0.00 | DEMO_VWSAC_SB (6) |
| 37 | 110.3 | 0.2 | -1.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when TTK ≤ 5 s; Searing Pain after the DoTs | 21.2 | 10.5 | 0.00 | DEMO_VWSAC_SB (5) |
| 38 | 110.3 | 0.1 | -1.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 12 s; Searing Pain when pet dead; Searing Pain after the DoTs | 20.2 | 13.5 | 0.00 | DEMO_VWSAC_SB (7) |
| 39 | 110.2 | 0.2 | -1.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 0 s, Corruption 6 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs | 21.3 | 10.3 | 0.00 | DEMO_VWSAC_SB (4) |
| 40 | 110.2 | 0.2 | -1.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s; Shadow Bolt r1 when more than 1 mob in the pull | 20.9 | 11.4 | 0.00 | DEMO_VWSAC_SB (4) |

## Details

### 1. Agony, Corruption → Drain Life; Shadow Bolt r1 when more than 1 mob in the pull; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

113.3 kills/h (95% CI 113.1–113.4), +0.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 4, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): none

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r1: not 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 2. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

112.5 kills/h (95% CI 112.4–112.6), +0.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 3, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Imp, Improved Sayaad, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 3. Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s; Searing Pain when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

112.5 kills/h (95% CI 112.3–112.7), +0.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 4, Unholy Power 4, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Improved Imp

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Searing Pain: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 4. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

112.4 kills/h (95% CI 112.3–112.6), +0.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 5. Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

112.3 kills/h (95% CI 112.2–112.5), -0.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 4, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 6. Agony, Corruption → Drain Life; if TTK ≥ Agony 0 s, Corruption 12 s; Shadow Bolt r2 when more than 1 mob in the pull; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

112.3 kills/h (95% CI 112.2–112.5), -0.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r2: not 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 7. Agony, Corruption → Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s; Shadow Bolt r2 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.7 kills/h (95% CI 111.6–111.9), -0.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 5, Unholy Power 1, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 8. Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Shadow Bolt r2 when pet dead; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.7 kills/h (95% CI 111.5–111.9), -0.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 3, Demonic Aegis 2, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r2: not pet alive (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 9. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.6 kills/h (95% CI 111.4–111.7), -0.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 4, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 10. Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.5 kills/h (95% CI 111.4–111.7), -0.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 4, Demonic Aegis 1, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Searing Pain: TTK ≥ 15 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 11. Agony, Corruption → Drain Life; if TTK ≥ Agony 6 s, Corruption 0 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

111.4 kills/h (95% CI 111.3–111.6), -0.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 5, Unholy Power 4, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 12. Agony, Corruption, Immolate → Drain Life; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

111.4 kills/h (95% CI 111.2–111.5), -0.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 4, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 13. Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s; Shadow Bolt r1 when fight longer than 20 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.2 kills/h (95% CI 111.0–111.4), -1.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 4, Demonic Aegis 2, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r1: fight lasted ≥ 20 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 14. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.2 kills/h (95% CI 111.0–111.3), -1.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 15. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 12 s, Immolate 0 s; Searing Pain when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.1 kills/h (95% CI 111.0–111.2), -1.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 2*, Fel Domination 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Searing Pain: TTK ≥ 15 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:master_summoner`, `talents.json:fel_domination`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 16. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

111.0 kills/h (95% CI 110.8–111.1), -1.2% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 4, Unholy Power 5, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 17. Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when fight longer than 20 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.0 kills/h (95% CI 110.8–111.1), -1.2% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 2, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Searing Pain: fight lasted ≥ 20 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 18. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Searing Pain when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.9 kills/h (95% CI 110.8–111.1), -1.3% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 4, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Searing Pain: TTK ≥ 15 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 19. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 6 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.9 kills/h (95% CI 110.8–111.0), -1.3% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 2, Improved Felhunter 2*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 20. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 12 s; Shadow Bolt when pet dead; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.9 kills/h (95% CI 110.8–111.1), -1.3% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Unholy Power 3, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 1*, Decimation 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt: not pet alive (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 21. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.9 kills/h (95% CI 110.8–111.0), -1.3% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 4, Unholy Power 5, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 22. Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt when pet dead; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.8 kills/h (95% CI 110.6–110.9), -1.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 4, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt: not pet alive (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 23. Agony, Corruption → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.7 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 5, Unholy Power 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Searing Pain: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 24. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.7 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 4, Demonic Aegis 1, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 2*, Fel Domination 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 4

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:fel_domination`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 25. Agony, Corruption → Drain Life; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.7 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 2, Improved Voidwalker 2, Fel Vitality 1, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 26. Agony, Corruption → Drain Life; Shadow Bolt r1 when fight longer than 20 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 3, Demonic Aegis 2, Improved Voidwalker 1, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r1: fight lasted ≥ 20 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 27. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 12 s; Shadow Bolt when pet dead; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 2, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt: not pet alive (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 28. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 2, Demonic Aegis 2, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 29. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.4–110.8), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 1, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Improved Felhunter 2*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 30. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 12 s; Shadow Bolt r2 when pet dead; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.4–110.7), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 5, Demonic Aegis 1, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r2: not pet alive (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 31. Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when mana < 30%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.4–110.7), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Searing Pain: mana < 30% (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 32. Agony, Corruption → Drain Life; Shadow Bolt r2 when more than 1 mob in the pull; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.4–110.7), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 3, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r2: not 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 33. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 12 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.3–110.6), -1.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 3, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 34. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.3–110.6), -1.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 3, Unholy Power 4, Improved Voidwalker 1, Fel Vitality 1, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 35. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

110.4 kills/h (95% CI 110.3–110.6), -1.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 4, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption and TTK ≥ 6 s
5. Immolate: target lacks Immolate
6. Shadow Bolt r1: TTK ≤ 5 s (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 36. Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s; Shadow Bolt r2 when more than 1 mob in the pull; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.3 kills/h (95% CI 110.2–110.5), -1.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 2*, Decimation 1*, Fel Domination 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 4

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r2: not 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:fel_domination`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 37. Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.3 kills/h (95% CI 110.1–110.4), -1.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 3, Unholy Power 2, Fel Vitality 2, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 1*, Decimation 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 38. Agony, Corruption, Immolate → Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 12 s; Searing Pain when pet dead; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.3 kills/h (95% CI 110.1–110.4), -1.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Decimation 2*, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Searing Pain: not pet alive (filler)
7. Drain Life: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 39. Agony, Corruption → Drain Life; if TTK ≥ Agony 0 s, Corruption 6 s; Shadow Bolt r1 when TTK ≤ 5 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.2 kills/h (95% CI 110.1–110.4), -1.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 4, Unholy Power 4, Improved Voidwalker 1, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 40. Agony, Corruption → Drain Life; if TTK ≥ Agony 12 s, Corruption 0 s; Shadow Bolt r1 when more than 1 mob in the pull, Succubus (sacrificed Voidwalker)

110.2 kills/h (95% CI 110.0–110.4), -1.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 1, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption
5. Shadow Bolt r1: not 1 mob in the pull (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

