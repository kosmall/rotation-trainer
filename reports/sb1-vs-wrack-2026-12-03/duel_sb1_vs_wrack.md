# Pojedynek planów: levele 40-50

Ustawienia: profil average, 1 mob na pull, polityka Najlepsza, 1 mob, waga levelów: XP do następnego levelu. 1000 sesji na level i build, te same ziarna dla wszystkich (od 900001), spoza szukania i weryfikacji planów. Buildy grane tak jak eksportowany build w aplikacji: talenty z drogi planu, pety, rotacja z regułami tunera albo bez nich (droga z regułami gra w obu wersjach, jako dwóch kandydatów).

## Kandydaci

Z każdego planu do 3 najszybszych dróg (wg weryfikacji planu). Czas = suma waga/kills/h po levelach 40-50; „Dłużej" = względem najszybszej drogi swojego pliku, sparowane po sesjach (✓ = istotne, 95%).

| Plik | # | Build | kills/h L40 | L45 | L50 | Reguły tunera | Dłużej niż najlepsza z pliku |
|---|---|---|---|---|---|---|---|
| plan_sb1_L40_50 | 5 | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 113.3 | 122.5 | 131.6 | 1 | +0.1% ✓ |
| plan_sb1_L40_50 | 5 (bez reguł) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 113.3 | 122.5 | 131.6 | 0 | najlepsza |
| plan_sb1_L40_50 | 6 | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 112.1 | 119.7 | 128.8 | 2 | +1.5% ✓ |
| plan_sb1_L40_50 | 6 (bez reguł) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 112.1 | 119.8 | 128.8 | 0 | +1.6% ✓ |
| plan_sb1_L40_50 | 3 | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 112.0 | 121.1 | 129.9 | 1 | +1.3% ✓ |
| plan_sb1_L40_50 | 3 (bez reguł) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 112.0 | 121.0 | 129.7 | 0 | +1.7% ✓ |
| plan_wrack_L40_50 | 1 | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead | 102.4 | 117.9 | 125.3 | 0 | najlepsza |
| plan_wrack_L40_50 | 6 | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when more than 1 mob in the pull | 101.6 | 117.9 | 124.7 | 0 | +0.3% ✓ |
| plan_wrack_L40_50 | 2 | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 6 s; Shadow Bolt when pet dead | 102.3 | 117.6 | 124.7 | 0 | +0.4% ✓ |

## Zwycięzcy: plan_sb1_L40_50 #5 (bez reguł tunera) kontra plan_wrack_L40_50 #1

**Cała droga 40-50:** szybciej przechodzi ją **plan_sb1_L40_50 #5 (bez reguł tunera)**, o 6.4% krócej (sparowane po 1000 sesjach na level, ważone XP).

Kolumny „A" to plan_sb1_L40_50 #5 (bez reguł tunera) (Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs), „B" to plan_wrack_L40_50 #1 (Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead). Różnica kills/h = A − B z przedziałem 95% (sparowane po sesjach). HP/zab. jak w tabeli rankingu: strata HP postaci na zabicie jest ujemna.

| Level | kills/h A | kills/h B | A − B (95%) | TTK s A / B | Mana/zab. A / B | HP/zab. A / B | Przestój A / B | Zgony/h A / B | Zgony peta/h A / B |
|---|---|---|---|---|---|---|---|---|---|
| 40 | 113.3 | 102.4 | +10.9 (+10.8…+11.1) | 19.7 / 19.4 | 1088.5 / 1112.7 | 229.4 / -11.0 | 12.7% / 22.0% | 0.00 / 0.14 | 0.00 / 0.00 |
| 41 | 114.2 | 104.9 | +9.3 (+9.1…+9.4) | 19.8 / 19.0 | 1098.6 / 1110.3 | 235.3 / -14.0 | 11.8% / 21.3% | 0.00 / 0.05 | 0.00 / 0.00 |
| 42 | 115.2 | 106.5 | +8.8 (+8.6…+8.9) | 19.7 / 18.7 | 1153.6 / 1102.7 | 232.1 / -21.6 | 11.4% / 20.9% | 0.00 / 0.02 | 0.00 / 0.00 |
| 43 | 115.8 | 108.6 | +7.2 (+7.1…+7.3) | 19.7 / 18.5 | 1150.2 / 1100.4 | 239.6 / -37.7 | 11.0% / 20.2% | 0.00 / 0.01 | 0.00 / 0.00 |
| 44 | 120.1 | 110.3 | +9.8 (+9.7…+10.0) | 18.9 / 17.7 | 1197.4 / 1127.8 | 235.0 / -69.9 | 10.2% / 21.4% | 0.00 / 0.02 | 0.00 / 0.00 |
| 45 | 122.5 | 117.9 | +4.6 (+4.5…+4.8) | 18.9 / 17.5 | 1201.8 / 1128.8 | 241.7 / -78.7 | 8.3% / 16.6% | 0.00 / 0.01 | 0.00 / 0.00 |
| 46 | 126.1 | 117.1 | +9.0 (+8.8…+9.2) | 18.3 / 17.4 | 1302.8 / 1131.5 | 288.4 / -90.9 | 7.7% / 17.4% | 0.00 / 0.20 | 0.00 / 0.00 |
| 47 | 127.1 | 117.6 | +9.4 (+9.2…+9.6) | 18.3 / 17.3 | 1321.3 / 1131.8 | 294.0 / -105.7 | 7.2% / 17.3% | 0.00 / 0.15 | 0.00 / 0.00 |
| 48 | 130.1 | 124.2 | +5.9 (+5.8…+6.0) | 17.9 / 16.3 | 1354.5 / 1175.4 | 281.5 / -39.2 | 6.5% / 16.2% | 0.00 / 0.00 | 0.00 / 0.00 |
| 49 | 130.4 | 124.5 | +5.9 (+5.8…+6.0) | 17.9 / 16.3 | 1376.5 / 1180.9 | 279.8 / -56.5 | 6.1% / 16.0% | 0.00 / 0.00 | 0.00 / 0.00 |
| 50 | 131.6 | 125.3 | +6.3 (+6.2…+6.4) | 17.4 / 16.3 | 1494.4 / 1175.8 | 232.6 / -35.8 | 7.0% / 15.6% | 0.00 / 0.00 | 0.00 / 0.00 |

„≈" = różnica nieistotna na tym levelu.

## Odporność werdyktu

Te same dwie drogi w scenariuszach odporności planu (sesje na level: 100). Dodatnia wartość: A potrzebuje więcej czasu niż B (B szybsza); ujemna: A szybsza. ✓ = istotne (95%).

| Scenariusz | Czas A względem B | Szybsza |
|---|---|---|
| Założenia bazowe | -6.4% ✓ | A |
| HP mobów ×1,25 ponad zmierzony trend | -4.8% ✓ | A |
| HP mobów jak w Classic | -7.1% ✓ | A |
| Obrażenia peta ×0,7 | -3.5% ✓ | A |
| Obrażenia peta ×1,3 | -8.6% ✓ | A |
| Drain ×0,7 | -0.6% ✓ | A |
| Niska ranga czaru: połowa kary z Classic | -5.6% ✓ | A |
| Niska ranga czaru: kara jak w Classic | -4.5% ✓ | A |
| Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) | +3.0% ✓ | B |
| 2 moby na pull | +1.3% ✓ | B |
| Sprzęt: questowy | -7.0% ✓ | A |
| Sprzęt: dobry | -6.5% ✓ | A |
| Polityka: Bez Life Tapa | -28.6% ✓ | A |
| Polityka: Reguła użytkownika | -5.4% ✓ | A |

## Build 1: plan_sb1_L40_50 #5 (bez reguł tunera)


Levele 41-50: 123.9 kills/h, ważone XP

**Pet:** Succubus (pośw. Voidwalker). **Rotacja:** Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs.

Punkty, których model nie ocenia: 1 (Decimation 1). Ich rozdanie wybierz sam.

## Talenty na levelu 40

- Improved Health Funnel 2/2
- Unholy Power 5/5
- Demonic Aegis 1/2
- Fel Vitality 3/3
- Demonic Energies 2/2
- Improved Sayaad 3/3
- Demonic Sacrifice 1/1
- Decimation 1/2 (bez efektu w modelu)
- Demonic Brand 3/3
- Soul Link 1/1
- Demonic Knowledge 3/3
- Master Demonologist 5/5
- Demonic Pact 1/1

## Kolejne punkty

| Level | Talent | Kills/h | Rotacja od tego levelu |
|---|---|---|---|
| 41 | Improved Life Tap (1/2) | 114.3 |  |
| 42 | Improved Life Tap (2/2) | 115.1 |  |
| 43 | Suppression (1/5) | 116.0 |  |
| 44 | Improved Corruption (1/5) | 120.2 |  |
| 45 | Suppression (2/5) | 122.8 |  |
| 46 | Improved Drains (1/3) | 126.2 |  |
| 47 | Improved Drains (2/3) | 127.0 |  |
| 48 | Improved Drains (3/3) | 130.3 |  |
| 49 | Bane (1/5) | 130.8 |  |
| 50 | Improved Corruption (2/5) | 131.6 |  |

Import w aplikacji („Własny build" → Importuj): `duel_sb1_vs_wrack.1.build.json`.

## Build 2: plan_wrack_L40_50 #1


Levele 41-50: 116.1 kills/h, ważone XP

**Pet:** Voidwalker. **Rotacja:** Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead.

Punkty, których model nie ocenia: 1 (Grim Reach 1). Ich rozdanie wybierz sam.

## Talenty na levelu 40

- Improved Life Tap 2/2
- Suppression 2/5
- Improved Corruption 5/5
- Grim Reach 1/2 (bez efektu w modelu)
- Improved Bane of Agony 2/2
- Fel Concentration 2/3
- Pandemic 2/3
- Malevolence 5/5
- Siphon Life 1/1
- Soul Siphon 3/3
- Shadow Mastery 5/5
- Wrack 1/1

## Kolejne punkty

| Level | Talent | Kills/h | Rotacja od tego levelu |
|---|---|---|---|
| 41 | Pandemic (3/3) | 104.7 |  |
| 42 | Fel Concentration (3/3) | 106.3 |  |
| 43 | Unholy Power (1/5) | 108.1 |  |
| 44 | Unholy Power (2/5) | 110.4 |  |
| 45 | Improved Health Funnel (1/2) | 118.0 |  |
| 46 | Improved Health Funnel (2/2) | 116.9 |  |
| 47 | Unholy Power (3/5) | 117.7 |  |
| 48 | Fel Vitality (1/3) | 124.1 |  |
| 49 | Demonic Energies (1/2) | 124.4 |  |
| 50 | Improved Voidwalker (1/3) | 125.3 |  |

Import w aplikacji („Własny build" → Importuj): `duel_sb1_vs_wrack.2.build.json`.
