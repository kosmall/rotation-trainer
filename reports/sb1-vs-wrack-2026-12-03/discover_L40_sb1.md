# Build discovery: level 40

Talents × rotations composed from the simulator's spells × pet setups, ranked by kills per hour at level 40 (31 talent points).

- Gear profile: average; mobs per pull: 1; seed: 1; Talented perk: 0
- Changed parameters: break_hp_pct = 0.4, lt_between_hp_pct = 0.65
- Searched: 4032 rotation × pet combinations screened plus 5066 mixed variants (second filler, other effect floors) of the best ones, 640 searched in depth, 331571 simulations; run time 7 min
- Data and settings hash: `49d1752d-b0c4b590`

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
| 1 | 113.3 | 0.2 | +0.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 19.7 | 12.7 | 0.00 | DEMO_PACT_R1 (3) |
| 2 | 112.1 | 0.2 | -0.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 20.1 | 12.4 | 0.00 | DEMO_SAC_SB1 (6) |
| 3 | 111.5 | 0.1 | -0.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.1 | 12.8 | 0.00 | DEMO_SAC_SB1 (4) |
| 4 | 111.3 | 0.2 | -0.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 12 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 20.9 | 10.6 | 0.00 | DEMO_VWSAC_SB (4) |
| 5 | 111.2 | 0.1 | -1.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 0 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 19.8 | 14.1 | 0.00 | DEMO_SAC_SB1 (3) |
| 6 | 111.2 | 0.1 | -1.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Shadow Bolt r2 when mana < 50% | 19.4 | 15.3 | 0.00 | DEMO_PACT_R1 (3) |
| 7 | 111.2 | 0.1 | -1.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r2 when fight longer than 20 s | 19.5 | 15.1 | 0.00 | DEMO_PACT_R1 (4) |
| 8 | 111.1 | 0.1 | -1.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.2 | 12.8 | 0.00 | DEMO_SAC_SB1 (5) |
| 9 | 111.0 | 0.2 | -1.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 21.2 | 10.0 | 0.00 | DEMO_FIRE (6) |
| 10 | 110.8 | 0.2 | -1.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 21.1 | 10.6 | 0.00 | DEMO_VWSAC_SB (4) |
| 11 | 110.8 | 0.1 | -1.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 20.3 | 13.0 | 0.00 | DEMO_PACT_R1 (6) |
| 12 | 110.8 | 0.1 | -1.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70% | 20.0 | 13.9 | 0.00 | DEMO_SAC_SB1 (4) |
| 13 | 110.7 | 0.2 | -1.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.9 | 11.1 | 0.00 | DEMO_PACT_R1 (4) |
| 14 | 110.7 | 0.1 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 21.4 | 9.5 | 0.00 | DEMO_SAC_SB1 (6) |
| 15 | 110.6 | 0.1 | -1.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 0 s, Immolate 0 s; Drain Life when HP ≤ 70% | 20.0 | 14.0 | 0.00 | DEMO_FIRE (4) |
| 16 | 110.6 | 0.1 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.2 | 13.3 | 0.00 | DEMO_SAC_SB1 (5) |
| 17 | 110.5 | 0.2 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 21.2 | 10.5 | 0.00 | DEMO_VWSAC_SB (6) |
| 18 | 110.5 | 0.1 | -1.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 12 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.1 | 13.7 | 0.00 | DEMO_SAC_SB1 (4) |
| 19 | 110.5 | 0.1 | -1.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.3 | 13.2 | 0.00 | DEMO_VWSAC_SB (3) |
| 20 | 110.1 | 0.1 | -2.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.2 | 13.7 | 0.00 | DEMO_VWSAC_SB (4) |
| 21 | 110.1 | 0.1 | -2.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Searing Pain when more than 1 mob in the pull | 19.7 | 15.3 | 0.00 | DEMO_SAC_SB1 (4) |
| 22 | 110.0 | 0.1 | -2.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.8 | 11.9 | 0.00 | DEMO_VWSAC_SB (4) |
| 23 | 110.0 | 0.1 | -2.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.3 | 13.5 | 0.00 | DEMO_IMPSAC_DL (5) |
| 24 | 110.0 | 0.1 | -2.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.3 | 13.5 | 0.00 | DEMO_FIRE (5) |
| 25 | 109.8 | 0.2 | -2.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption → Shadow Bolt r1; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 21.3 | 10.6 | 0.00 | DEMO_PACT_R1 (7) |
| 26 | 109.8 | 0.1 | -2.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when HP ≤ 70% | 20.2 | 14.0 | 0.00 | DEMO_SAC_SB1 (4) |
| 27 | 109.7 | 0.1 | -2.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when HP ≤ 50% | 19.8 | 15.4 | 0.00 | DEMO_SAC_SB1 (5) |
| 28 | 109.7 | 0.1 | -2.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 20.5 | 13.1 | 0.00 | DEMO_VWSAC_SB (5) |
| 29 | 109.6 | 0.1 | -2.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s | 19.8 | 15.4 | 0.00 | DEMO_PACT_R1 (6) |
| 30 | 109.5 | 0.1 | -2.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 6 s; Drain Life when HP ≤ 70% | 20.2 | 14.2 | 0.00 | DEMO_VWSAC_SB (3) |
| 31 | 109.3 | 0.1 | -2.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.1 | 14.6 | 0.00 | DEMO_VWSAC_SB (5) |
| 32 | 109.2 | 0.1 | -2.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when more than 1 mob in the pull | 19.6 | 16.2 | 0.00 | DEMO_SAC_SB1 (3) |
| 33 | 109.2 | 0.1 | -2.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r2 when HP ≤ 50% | 19.9 | 15.5 | 0.00 | DEMO_PACT_R1 (5) |
| 34 | 109.1 | 0.2 | -2.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 20.3 | 14.2 | 0.01 | DEMO_VWSAC_SB (6) |
| 35 | 109.1 | 0.1 | -2.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 20.3 | 14.1 | 0.00 | DEMO_VWSAC_SB (6) |
| 36 | 109.1 | 0.1 | -2.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 20.6 | 13.4 | 0.01 | DEMO_PACT_R1 (6) |
| 37 | 109.1 | 0.1 | -2.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70% | 20.3 | 14.2 | 0.00 | DEMO_VWSAC_SB (4) |
| 38 | 109.1 | 0.1 | -2.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when mana < 50% | 19.8 | 15.7 | 0.00 | DEMO_SAC_SB1 (3) |
| 39 | 109.0 | 0.2 | -3.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 20.1 | 14.9 | 0.00 | DEMO_SAC_SB1 (6) |
| 40 | 109.0 | 0.2 | -3.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r2 when HP ≤ 70% | 19.4 | 16.9 | 0.01 | DEMO_PACT_R1 (3) |

## Details

### 1. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

113.3 kills/h (95% CI 113.1–113.4), +0.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 2. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

112.1 kills/h (95% CI 112.0–112.3), -0.2% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 3, Demonic Aegis 1, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis, Improved Imp, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: TTK ≥ 15 s (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 3. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.5 kills/h (95% CI 111.4–111.6), -0.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Imp

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 4. Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 12 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.3 kills/h (95% CI 111.2–111.5), -0.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 4, Unholy Power 4, Fel Vitality 1, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): none

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: TTK ≥ 15 s (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 5. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 0 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.2 kills/h (95% CI 111.1–111.3), -1.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 5, Demonic Aegis 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis, Improved Imp

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 6. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Shadow Bolt r2 when mana < 50%, Succubus (sacrificed Voidwalker)

111.2 kills/h (95% CI 111.1–111.3), -1.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption and TTK ≥ 6 s
5. Immolate: target lacks Immolate
6. Shadow Bolt r2: mana < 50% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 7. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r2 when fight longer than 20 s, Succubus (sacrificed Voidwalker)

111.2 kills/h (95% CI 111.0–111.3), -1.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Shadow Bolt r2: fight lasted ≥ 20 s (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 8. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.1 kills/h (95% CI 111.0–111.3), -1.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 2, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 9. Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

111.0 kills/h (95% CI 110.8–111.1), -1.2% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 3, Demonic Aegis 2, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: TTK ≥ 15 s (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 10. Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.8 kills/h (95% CI 110.6–111.0), -1.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 2, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: not health > 70% (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 11. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.8 kills/h (95% CI 110.6–110.9), -1.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 4, Demonic Aegis 1, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 1*, Decimation 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: TTK ≥ 15 s (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 12. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

110.8 kills/h (95% CI 110.6–110.9), -1.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 2, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption and TTK ≥ 6 s
5. Immolate: target lacks Immolate
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 13. Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.7 kills/h (95% CI 110.6–110.9), -1.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: not health > 70% (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 14. Agony, Corruption → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.7 kills/h (95% CI 110.6–110.9), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 3, Demonic Aegis 2, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: TTK ≥ 15 s (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 15. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 0 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.5–110.8), -1.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 1, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 16. Agony, Corruption, Immolate → Shadow Bolt r1; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.6 kills/h (95% CI 110.5–110.7), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 4, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 17. Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.4–110.7), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 4, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 2*, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: not health > 70% (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 18. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 12 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.4–110.6), -1.6% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 1, Improved Imp 2, Unholy Power 4, Demonic Aegis 1, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 19. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.5 kills/h (95% CI 110.3–110.6), -1.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 3, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 20. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.1 kills/h (95% CI 110.0–110.2), -2.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 4, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 21. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Searing Pain when more than 1 mob in the pull, Succubus (sacrificed Voidwalker)

110.1 kills/h (95% CI 109.9–110.2), -2.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Searing Pain: not 1 mob in the pull (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 22. Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.0 kills/h (95% CI 109.9–110.1), -2.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 4, Demonic Aegis 1, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: not health > 70% (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 23. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.0 kills/h (95% CI 109.9–110.1), -2.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 2, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 24. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

110.0 kills/h (95% CI 109.8–110.1), -2.1% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 4, Demonic Aegis 1, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 25. Agony, Corruption → Shadow Bolt r1; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

109.8 kills/h (95% CI 109.7–110.0), -2.2% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 3, Demonic Aegis 1, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption
4. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
5. Drain Life: not health > 70% (filler)
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 26. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

109.8 kills/h (95% CI 109.7–109.9), -2.3% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 2, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 27. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when HP ≤ 50%, Succubus (sacrificed Voidwalker)

109.7 kills/h (95% CI 109.6–109.9), -2.3% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 4, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Decimation 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Shadow Bolt r2: not health > 50% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 28. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

109.7 kills/h (95% CI 109.6–109.8), -2.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 2, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: TTK ≥ 15 s (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 29. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s, Succubus (sacrificed Voidwalker)

109.6 kills/h (95% CI 109.5–109.8), -2.4% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 4, Demonic Aegis 2, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Shadow Bolt r1: always (filler)
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 30. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 6 s, Immolate 6 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

109.5 kills/h (95% CI 109.4–109.7), -2.5% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 3, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 6 s
5. Immolate: target lacks Immolate and TTK ≥ 6 s
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 31. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

109.3 kills/h (95% CI 109.2–109.5), -2.7% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 32. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when more than 1 mob in the pull, Succubus (sacrificed Voidwalker)

109.2 kills/h (95% CI 109.1–109.3), -2.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 4, Demonic Aegis 2, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate and TTK ≥ 6 s
6. Drain Life: not 1 mob in the pull (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 33. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Shadow Bolt r2 when HP ≤ 50%, Succubus (sacrificed Voidwalker)

109.2 kills/h (95% CI 109.0–109.3), -2.8% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 4, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate
6. Shadow Bolt r2: not health > 50% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 34. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

109.1 kills/h (95% CI 108.9–109.3), -2.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 1, Improved Imp 2, Demonic Embrace 5, Unholy Power 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: TTK ≥ 15 s (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 35. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

109.1 kills/h (95% CI 109.0–109.2), -2.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 4, Improved Voidwalker 3, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 36. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs, Succubus (sacrificed Voidwalker)

109.1 kills/h (95% CI 108.9–109.2), -2.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 4, Unholy Power 2, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
6. Drain Life: TTK ≥ 15 s (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 37. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

109.1 kills/h (95% CI 108.9–109.2), -2.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 4, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption and TTK ≥ 6 s
5. Immolate: target lacks Immolate and TTK ≥ 6 s
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 38. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when mana < 50%, Succubus (sacrificed Voidwalker)

109.1 kills/h (95% CI 108.9–109.2), -2.9% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Shadow Bolt r2: mana < 50% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 39. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

109.0 kills/h (95% CI 108.8–109.1), -3.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 4, Improved Voidwalker 3, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 40. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Shadow Bolt r2 when HP ≤ 70%, Succubus (sacrificed Voidwalker)

109.0 kills/h (95% CI 108.8–109.1), -3.0% vs DEMO_SAC_SB1.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Shadow Bolt r2: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_hp_slope`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

