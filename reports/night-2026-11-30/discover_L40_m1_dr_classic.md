# Build discovery: level 40

Talents × rotations composed from the simulator's spells × pet setups, ranked by kills per hour at level 40 (31 talent points).

- Gear profile: average; mobs per pull: 1; seed: 1; Talented perk: 0
- Changed parameters: downrank_penalty_model = "classic", break_hp_pct = 0.4, lt_between_hp_pct = 0.65
- Searched: 36288 rotation × pet combinations screened plus 1148 mixed variants (second filler, other effect floors) of the best ones, 329 searched in depth, 528602 simulations; run time 32 min
- Data and settings hash: `22929fb0-12e6b6a4`

How to read: **✓** the difference to the best known build is significant (95% CI on paired sessions), **~** it is within the noise; **≈#1** the row is not significantly worse than row 1. "Nearest known" is the known build with the fewest talent points moved (in brackets).

## Known builds (baseline)

| Build | Kills/h | 95% CI |
|---|---:|---|
| DT_SS_NOCOE | 114.4 | 114.2–114.5 |
| DT_SS | 114.2 | 114.1–114.3 |
| AFF_DRAINTANK_IMMO | 109.3 | 109.1–109.5 |
| DT_SS_IMMO | 108.4 | 108.2–108.6 |
| AFF_DRAINTANK_NOCOE | 108.1 | 107.9–108.2 |
| DT_SS_WRACK_50_NOCOE | 107.8 | 107.7–108.0 |
| AFF_DRAINTANK | 107.1 | 107.0–107.2 |
| DT_SS_WRACK_70_NOCOE | 106.3 | 106.1–106.5 |
| DEMO_PACT_MAXRANK | 103.6 | 103.4–103.8 |
| DT_SS_WRACK_50 | 102.8 | 102.7–103.0 |
| DT_SS_WRACK_50_PET | 102.8 | 102.7–103.0 |
| AFF_WRACK | 102.6 | 102.2–102.9 |
| AFF_WRACK_SH_PET | 102.6 | 102.2–102.9 |
| DT_SS_WRACK_70 | 102.4 | 102.3–102.6 |
| DEMO_FIRE | 98.6 | 97.7–99.6 |
| AFF_WRACK_IMMO | 96.9 | 96.6–97.2 |
| DEMO_PACT_R2 | 92.2 | 91.9–92.5 |
| DEMO_PACT_R1 | 89.0 | 88.9–89.2 |
| DEMO_PACT_R1_PET | 89.0 | 88.9–89.2 |
| DEMO_PACT_VIDEO | 89.0 | 88.9–89.2 |
| DEMO_PACT_R1_NOCOE | 88.2 | 88.1–88.4 |
| DEMO_PACT_VIDEO_NOCOE | 88.2 | 88.1–88.4 |

## Top 20

| # | Kills/h | ± CI | vs DT_SS_NOCOE | Trees | Pet | Rotation | TTK s | Downtime % | Deaths/h | Nearest known |
|---|---:|---:|---:|---|---|---|---:|---:|---:|---|
| 1 | 129.5 | 0.3 | +13.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70% | 16.6 | 11.3 | 0.00 | DEMO_FIRE (4) |
| 2 | 128.7 | 0.2 | +12.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 0 s; Drain Life when HP ≤ 70% | 16.8 | 11.4 | 0.00 | DEMO_PACT_R1 (3) |
| 3 | 127.9 | 0.3 | +11.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 6 s; Drain Life when HP ≤ 70% | 16.9 | 11.4 | 0.00 | DEMO_PACT_R1 (8) |
| 4 | 127.7 | 0.3 | +11.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; Drain Life when HP ≤ 70% | 17.0 | 11.3 | 0.00 | DEMO_FIRE (6) |
| 5 | 127.7 | 0.2 | +11.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 6 s; Drain Life when HP ≤ 70% | 17.0 | 11.4 | 0.00 | DEMO_PACT_R1 (6) |
| 6 | 127.6 | 0.3 | +11.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Drain Life when HP ≤ 70% | 16.7 | 12.4 | 0.00 | DEMO_PACT_R1 (7) |
| 7 | 127.6 | 0.2 | +11.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70% | 17.0 | 11.4 | 0.00 | DEMO_PACT_R1 (6) |
| 8 | 127.6 | 0.2 | +11.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 17.0 | 11.4 | 0.00 | DEMO_PACT_R1 (8) |
| 9 | 127.3 | 0.2 | +11.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70% | 17.0 | 11.4 | 0.00 | DEMO_PACT_R1 (7) |
| 10 | 127.3 | 0.2 | +11.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70% | 16.9 | 12.0 | 0.00 | DEMO_PACT_R1 (5) |
| 11 | 127.0 | 0.3 | +11.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s; Drain Life when mana < 50% | 16.4 | 13.8 | 0.00 | DEMO_PACT_R1 (6) |
| 12 | 126.1 | 0.4 | +10.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Corruption, Immolate → Drain Life; if TTK ≥ Corruption 12 s, Immolate 6 s; Shadow Bolt r1 when TTK ≤ 5 s | 16.5 | 14.0 | 0.00 | DEMO_PACT_R1 (6) |
| 13 | 125.8 | 0.4 | +10.1% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when pet dead | 16.9 | 12.9 | 0.00 | DEMO_PACT_R1 (8) |
| 14 | 125.2 | 0.4 | +9.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Corruption, Immolate → Drain Life; if TTK ≥ Corruption 12 s, Immolate 6 s; Shadow Bolt r2 when TTK ≤ 5 s | 16.8 | 13.8 | 0.00 | DEMO_PACT_R1 (7) |
| 15 | 125.2 | 0.4 | +9.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Corruption, Immolate → Drain Life; if TTK ≥ Corruption 6 s, Immolate 6 s | 16.7 | 14.0 | 0.00 | DEMO_PACT_R1 (5) |
| 16 | 125.2 | 0.4 | +9.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Corruption, Immolate → Drain Life; if TTK ≥ Corruption 12 s, Immolate 6 s; Shadow Bolt when mana < 30% | 16.7 | 14.3 | 0.00 | DEMO_PACT_R1 (5) |
| 17 | 125.1 | 0.4 | +9.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when fight longer than 20 s | 17.0 | 13.2 | 0.00 | DEMO_PACT_R1 (8) |
| 18 | 125.0 | 0.2 | +9.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Drain Life when mana < 50% | 16.7 | 14.3 | 0.00 | DEMO_PACT_R1 (7) |
| 19 | 124.9 | 0.2 | +9.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 16.7 | 14.2 | 0.00 | DEMO_FIRE (4) |
| 20 | 124.9 | 0.2 | +9.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s; Drain Life when mana < 30% | 16.4 | 15.4 | 0.00 | DEMO_PACT_R1 (6) |

## Details

### 1. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

129.5 kills/h (95% CI 129.3–129.8), +13.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Unholy Power 5, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis, Improved Imp

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 2. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

128.7 kills/h (95% CI 128.4–128.9), +12.5% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 3. Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 6 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.9 kills/h (95% CI 127.6–128.1), +11.8% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 1, Unholy Power 4, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Imp, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 4. Agony, Immolate → Searing Pain; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.7 kills/h (95% CI 127.5–128.0), +11.7% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 2, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis, Demonic Embrace, Improved Imp, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 5. Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 6 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.7 kills/h (95% CI 127.4–127.9), +11.7% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 1, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 2*, Decimation 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 4
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis, Improved Imp, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 6. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.6 kills/h (95% CI 127.4–127.9), +11.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 1, Demonic Embrace 3, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 7. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.6 kills/h (95% CI 127.4–127.8), +11.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 2*, Fel Domination 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 2, Demonic Pact 1
- Free points (no modelled effect, marked *): 4

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:fel_domination`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 8. Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.6 kills/h (95% CI 127.4–127.8), +11.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 1, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 2, Improved Felhunter 3*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 2, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 9. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.3 kills/h (95% CI 127.0–127.5), +11.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 4, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 2*, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 10. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

127.3 kills/h (95% CI 127.0–127.5), +11.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 4, Demonic Aegis 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 2*, Fel Domination 1*, Demonic Brand 2, Improved Felhunter 2*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 5

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: not health > 70% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:master_summoner`, `talents.json:fel_domination`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 11. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s; Drain Life when mana < 50%, Succubus (sacrificed Voidwalker)

127.0 kills/h (95% CI 126.8–127.3), +11.1% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Drain Life: mana < 50% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 12. Corruption, Immolate → Drain Life; if TTK ≥ Corruption 12 s, Immolate 6 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

126.1 kills/h (95% CI 125.7–126.4), +10.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 13. Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when pet dead, Succubus (sacrificed Voidwalker)

125.8 kills/h (95% CI 125.4–126.2), +10.1% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: not pet alive (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 14. Corruption, Immolate → Drain Life; if TTK ≥ Corruption 12 s, Immolate 6 s; Shadow Bolt r2 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

125.2 kills/h (95% CI 124.8–125.6), +9.5% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 4, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Shadow Bolt r2: TTK ≤ 5 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 15. Corruption, Immolate → Drain Life; if TTK ≥ Corruption 6 s, Immolate 6 s, Succubus (sacrificed Voidwalker)

125.2 kills/h (95% CI 124.8–125.6), +9.5% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Corruption: target lacks Corruption and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Drain Life: always (filler)
6. Shadow Bolt: always
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 16. Corruption, Immolate → Drain Life; if TTK ≥ Corruption 12 s, Immolate 6 s; Shadow Bolt when mana < 30%, Succubus (sacrificed Voidwalker)

125.2 kills/h (95% CI 124.8–125.5), +9.5% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Corruption: target lacks Corruption and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Shadow Bolt: mana < 30% (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 17. Agony, Immolate → Drain Life; DoTs if TTK ≥ 6 s; Searing Pain when fight longer than 20 s, Succubus (sacrificed Voidwalker)

125.1 kills/h (95% CI 124.7–125.5), +9.4% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 3, Unholy Power 3, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Master Summoner 1*, Decimation 2*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: fight lasted ≥ 20 s (filler)
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 18. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Drain Life when mana < 50%, Succubus (sacrificed Voidwalker)

125.0 kills/h (95% CI 124.8–125.3), +9.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 5, Demonic Aegis 1, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 2, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: mana < 50% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 19. Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s, Succubus (sacrificed Voidwalker)

124.9 kills/h (95% CI 124.7–125.1), +9.2% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 2*, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption and TTK ≥ 6 s
5. Immolate: target lacks Immolate and TTK ≥ 6 s
6. Drain Life: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 20. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s; Drain Life when mana < 30%, Succubus (sacrificed Voidwalker)

124.9 kills/h (95% CI 124.7–125.1), +9.2% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 3*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Drain Life: mana < 30% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

