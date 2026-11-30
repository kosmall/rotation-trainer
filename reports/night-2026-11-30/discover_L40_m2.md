# Build discovery: level 40

Talents × rotations composed from the simulator's spells × pet setups, ranked by kills per hour at level 40 (31 talent points).

- Gear profile: average; mobs per pull: 2; seed: 1; Talented perk: 0
- Changed parameters: lt_combat_mana_pct = 0.5, lt_combat_hp_pct = 0.5, lt_low_mana_pct = 0, lt_between_mana_pct = 0, break_hp_pct = 0.5, lt_between_hp_pct = 0.65
- Searched: 36288 rotation × pet combinations screened plus 1189 mixed variants (second filler, other effect floors) of the best ones, 305 searched in depth, 523408 simulations; run time 50 min
- Data and settings hash: `22929fb0-eaf315c3`

How to read: **✓** the difference to the best known build is significant (95% CI on paired sessions), **~** it is within the noise; **≈#1** the row is not significantly worse than row 1. "Nearest known" is the known build with the fewest talent points moved (in brackets).

## Known builds (baseline)

| Build | Kills/h | 95% CI |
|---|---:|---|
| DT_SS_NOCOE | 111.6 | 111.5–111.7 |
| DT_SS | 110.1 | 110.1–110.2 |
| DEMO_PACT_R1_PET | 108.5 | 108.3–108.6 |
| AFF_DRAINTANK_IMMO | 107.7 | 107.6–107.8 |
| DT_SS_IMMO | 107.4 | 107.3–107.4 |
| AFF_DRAINTANK_NOCOE | 106.4 | 106.3–106.5 |
| AFF_DRAINTANK | 105.9 | 105.8–106.0 |
| DT_SS_WRACK_50_NOCOE | 104.1 | 104.0–104.2 |
| DT_SS_WRACK_70_NOCOE | 103.7 | 103.6–103.8 |
| DT_SS_WRACK_70 | 99.9 | 99.8–100.0 |
| AFF_WRACK | 99.4 | 99.2–99.6 |
| AFF_WRACK_SH_PET | 99.4 | 99.2–99.6 |
| DT_SS_WRACK_50 | 98.3 | 98.1–98.4 |
| DT_SS_WRACK_50_PET | 98.3 | 98.1–98.4 |
| DEMO_PACT_MAXRANK | 97.1 | 97.0–97.3 |
| AFF_WRACK_IMMO | 95.8 | 95.6–96.1 |
| DEMO_FIRE | 78.9 | 78.2–79.6 |
| DEMO_PACT_R1_NOCOE | 77.1 | 76.1–78.0 |
| DEMO_PACT_VIDEO_NOCOE | 77.1 | 76.1–78.0 |
| DEMO_PACT_R2 | 68.8 | 68.0–69.5 |
| DEMO_PACT_R1 | 60.6 | 59.9–61.3 |
| DEMO_PACT_VIDEO | 60.6 | 59.9–61.3 |

## Top 20

| # | Kills/h | ± CI | vs DT_SS_NOCOE | Trees | Pet | Rotation | TTK s | Downtime % | Deaths/h | Nearest known |
|---|---:|---:|---:|---|---|---|---:|---:|---:|---|
| 1 | 123.8 | 0.1 | +11.0% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when fight longer than 20 s | 16.2 | 30.5 | 0.00 | DEMO_PACT_R1 (3) |
| 2 | 123.3 | 0.1 | +10.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 16.7 | 29.0 | 0.00 | DEMO_PACT_R1 (4) |
| 3 | 123.2 | 0.1 | +10.5% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 0 s; Drain Life when TTK ≤ 5 s | 16.1 | 31.2 | 0.00 | DEMO_FIRE (5) |
| 4 | 123.1 | 0.1 | +10.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 0 s; Drain Life when mana < 30% | 15.9 | 32.0 | 0.00 | DEMO_PACT_R1 (5) |
| 5 | 123.0 | 0.2 | +10.2% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; Drain Life when TTK ≤ 5 s | 16.1 | 31.2 | 0.00 | DEMO_FIRE (6) |
| 6 | 122.7 | 0.1 | +9.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when TTK ≤ 5 s | 16.2 | 31.2 | 0.00 | DEMO_PACT_R1 (7) |
| 7 | 122.6 | 0.1 | +9.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s; Drain Life when mana < 30% | 16.1 | 31.6 | 0.00 | DEMO_PACT_R1 (7) |
| 8 | 122.6 | 0.1 | +9.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Shadow Bolt r2 when mana < 30% | 15.9 | 32.1 | 0.00 | DEMO_PACT_R1 (4) |
| 9 | 122.6 | 0.1 | +9.9% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Searing Pain; Shadow Bolt r1 when fight longer than 20 s | 16.4 | 30.4 | 0.00 | DEMO_PACT_R1 (4) |
| 10 | 122.5 | 0.1 | +9.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s | 16.4 | 30.4 | 0.00 | DEMO_FIRE (5) |
| 11 | 122.5 | 0.1 | +9.8% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s | 16.0 | 32.0 | 0.00 | DEMO_PACT_R1 (6) |
| 12 | 122.5 | 0.1 | +9.7% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70% | 16.9 | 28.9 | 0.00 | DEMO_PACT_R1 (6) |
| 13 | 122.3 | 0.1 | +9.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70% | 16.9 | 29.0 | 0.00 | DEMO_FIRE (6) |
| 14 | 122.3 | 0.1 | +9.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70% | 16.9 | 29.0 | 0.00 | DEMO_FIRE (6) |
| 15 | 122.3 | 0.2 | +9.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Drain Life when TTK ≤ 5 s | 16.3 | 31.1 | 0.00 | DEMO_PACT_R1 (6) |
| 16 | 122.3 | 0.1 | +9.6% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 16.9 | 29.0 | 0.00 | DEMO_FIRE (7) |
| 17 | 122.1 | 0.1 | +9.4% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70% | 17.2 | 28.2 | 0.00 | DEMO_FIRE (4) |
| 18 | 122.0 | 0.1 | +9.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when TTK ≤ 5 s | 16.4 | 30.9 | 0.00 | DEMO_PACT_R1 (5) |
| 19 | 122.0 | 0.1 | +9.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s | 16.4 | 30.9 | 0.00 | DEMO_PACT_R1 (7) |
| 20 | 121.9 | 0.1 | +9.3% ✓ | 0/31/0 | Succubus (sacrificed Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70% | 17.1 | 28.4 | 0.00 | DEMO_FIRE (3) |

## Details

### 1. Agony, Corruption, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when fight longer than 20 s, Succubus (sacrificed Voidwalker)

123.8 kills/h (95% CI 123.7–123.9), +11.0% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Aegis, Improved Imp

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate
6. Shadow Bolt r1: fight lasted ≥ 20 s (filler)
7. Searing Pain: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 2. Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

123.3 kills/h (95% CI 123.2–123.4), +10.5% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 4, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Imp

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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 3. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 0 s; Drain Life when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

123.2 kills/h (95% CI 123.1–123.4), +10.5% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Imp

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Drain Life: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 4. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 0 s; Drain Life when mana < 30%, Succubus (sacrificed Voidwalker)

123.1 kills/h (95% CI 122.9–123.2), +10.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 2
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate
5. Drain Life: mana < 30% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 5. Agony, Immolate → Searing Pain; Drain Life when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

123.0 kills/h (95% CI 122.8–123.1), +10.2% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 3, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0
- Insensitive (a point moved to a dead talent costs nothing significant): Demonic Embrace, Improved Imp, Improved Voidwalker

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate
5. Drain Life: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 6. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

122.7 kills/h (95% CI 122.5–122.8), +9.9% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 4, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 7. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s; Drain Life when mana < 30%, Succubus (sacrificed Voidwalker)

122.6 kills/h (95% CI 122.5–122.8), +9.9% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 2, Unholy Power 5, Improved Voidwalker 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 8. Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Shadow Bolt r2 when mana < 30%, Succubus (sacrificed Voidwalker)

122.6 kills/h (95% CI 122.5–122.7), +9.9% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 5, Demonic Aegis 2, Improved Voidwalker 1, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Immolate: target lacks Immolate
5. Shadow Bolt r2: mana < 30% (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 9. Agony, Corruption, Immolate → Searing Pain; Shadow Bolt r1 when fight longer than 20 s, Succubus (sacrificed Voidwalker)

122.6 kills/h (95% CI 122.5–122.7), +9.9% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Demonic Embrace 1, Unholy Power 4, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Corruption: target lacks Corruption
5. Immolate: target lacks Immolate
6. Shadow Bolt r1: fight lasted ≥ 20 s (filler)
7. Searing Pain: always (filler)
8. Shadow Bolt: always
9. Shadow Bolt r2: always
10. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 10. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

122.5 kills/h (95% CI 122.4–122.7), +9.8% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 2, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Master Summoner 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 11. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 6 s, Succubus (sacrificed Voidwalker)

122.5 kills/h (95% CI 122.4–122.6), +9.8% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 2, Unholy Power 4, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 6 s
5. Searing Pain: always (filler)
6. Shadow Bolt: always
7. Shadow Bolt r2: always
8. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 12. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

122.5 kills/h (95% CI 122.4–122.6), +9.7% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Unholy Power 4, Demonic Aegis 1, Improved Voidwalker 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 13. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

122.3 kills/h (95% CI 122.2–122.4), +9.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 2, Unholy Power 5, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 14. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

122.3 kills/h (95% CI 122.2–122.4), +9.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 2, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 0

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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 15. Agony, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Immolate 12 s; Drain Life when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

122.3 kills/h (95% CI 122.1–122.4), +9.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Unholy Power 4, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 3, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 6 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Drain Life: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:decimation`, `talents.json:demonic_brand`, `talents.json:improved_felhunter`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 16. Agony, Immolate → Searing Pain; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

122.3 kills/h (95% CI 122.2–122.4), +9.6% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 3, Demonic Embrace 2, Unholy Power 4, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 2, Demonic Sacrifice 1, Demonic Brand 3, Improved Felhunter 1*, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 1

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

### 17. Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 6 s, Corruption 6 s, Immolate 0 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

122.1 kills/h (95% CI 122.0–122.2), +9.4% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Unholy Power 5, Demonic Aegis 2, Fel Vitality 3, Demonic Energies 2, Improved Sayaad 1, Demonic Sacrifice 1, Decimation 1*, Demonic Brand 2, Soul Link 1, Demonic Knowledge 3, Master Demonologist 5, Demonic Pact 1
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

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:decimation`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

### 18. Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

122.0 kills/h (95% CI 121.9–122.1), +9.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 1, Unholy Power 5, Demonic Aegis 1, Improved Voidwalker 2, Fel Vitality 2, Demonic Energies 2, Improved Sayaad 3, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 2, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 19. Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 12 s; Shadow Bolt r1 when TTK ≤ 5 s, Succubus (sacrificed Voidwalker)

122.0 kills/h (95% CI 121.8–122.1), +9.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Demonic Embrace 3, Unholy Power 5, Improved Voidwalker 1, Fel Vitality 2, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 2*, Fel Domination 1*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 3

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony
4. Immolate: target lacks Immolate and TTK ≥ 12 s
5. Shadow Bolt r1: TTK ≤ 5 s (filler)
6. Searing Pain: always (filler)
7. Shadow Bolt: always
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:improved_voidwalker`, `talents.json:master_summoner`, `talents.json:fel_domination`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`

### 20. Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70%, Succubus (sacrificed Voidwalker)

121.9 kills/h (95% CI 121.8–122.1), +9.3% vs DT_SS_NOCOE.

- **Demonology (31):** Improved Health Funnel 2, Improved Imp 2, Demonic Embrace 1, Unholy Power 5, Demonic Aegis 1, Fel Vitality 3, Demonic Energies 2, Demonic Sacrifice 1, Master Summoner 2*, Demonic Brand 3, Soul Link 1, Demonic Knowledge 3, Master Demonologist 4, Demonic Pact 1
- Free points (no modelled effect, marked *): 2

Rotation (first castable step wins; Life Tap and Eureka! follow the parameters):

1. Shadow Bolt r1: Shadow Trance
2. Searing Pain: with Demonic Brand and pet alive and Demonic Brand needs a refresh
3. Bane of Agony: target lacks Bane of Agony and TTK ≥ 12 s
4. Corruption: target lacks Corruption and TTK ≥ 12 s
5. Immolate: target lacks Immolate and TTK ≥ 12 s
6. Drain Life: not health > 70% (filler)
7. Shadow Bolt r1: always (filler)
8. Shadow Bolt r2: always
9. Shadow Bolt r1: always

Leans on estimates: `spells.json:bane_of_agony`, `spells.json:drain_life`, `spells.json:immolate`, `spells.json:life_tap`, `spells.json:searing_pain`, `spells.json:shadow_bolt`, `talents.json:demonic_embrace`, `talents.json:master_summoner`, `talents.json:demonic_brand`, `levels.json:levels.pets`, `params.json:mob_hp_mult`, `params.json:mob_dmg_mult`, `params.json:drain_dmg_mult`, `params.json:pet_dmg_mult`, `params.json:pet_hit_chance`, `params.json:brand_mult`, `params.json:brand_scale`, `params.json:sb_r1_coeff_mult`

