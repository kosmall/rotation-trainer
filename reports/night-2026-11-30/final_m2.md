# Build na levele 40-59

Ustawienia: profil average, 2 moby na pull, polityka Najlepsza, 2 moby, waga levelów: XP do następnego levelu, ziarno 1. Rotacja po levelach z tunera: nie liczona.

## Najlepszy build każdego archetypu na levelu 40 (szukanie, plik discover_L40_m2.json)

Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).

| Archetyp | Build | kills/h | Luka | Punkty bez efektu |
|---|---|---|---|---|
| Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when fight longer than 20 s | 123.8 | 0.0% | 0 |
| Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r2; Drain Life when HP ≤ 70% | 119.9 | -3.2% | 1 |
| Demonology · Voidwalker (pośw. Imp) | Agony, Corruption → Drain Life | 118.1 | -4.6% | 3 |
| Demonology · Voidwalker (pośw. Succubus) | Agony, Immolate → Searing Pain; DoTs if TTK ≥ 12 s | 117.0 | -5.5% | 2 |
| Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s | 110.3 | -10.9% | 2 |
| Demonology · Succubus (pośw. Felhunter) | Agony, Corruption → Drain Life; DoTs if TTK ≥ 6 s | 109.5 | -11.6% | 4 |
| Demonology · Voidwalker | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s | 108.6 | -12.3% | 4 |

## Kandydaci i czas całej drogi (świeże sesje)

Czas = suma waga/kills/h po levelach 40-59 (poziom 40 to build po wyborze talentów na 40), 80 sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele 40-45, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.

| # | Plik | Archetyp | Build | kills/h L41-59 (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele 40-45) |
|---|---|---|---|---|---|---|---|---|
| 3 | discover_L40_m2.json | Demonology · Voidwalker (pośw. Imp) | Agony, Corruption → Drain Life | 135.2 | 135.1 | -0.1% | najlepsza | +4.1% ✓ |
| 4 | discover_L40_m1.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 132.2 | 132.1 | -0.0% | +2.1% ✓ | najlepsza |
| 2 | discover_L40_m2.json | Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r2; Drain Life when HP ≤ 70% | 132.1 | 132.2 | 0.0% | +2.1% ✓ | +2.5% ✓ |
| 7 | discover_L40_m1_dr_classic.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70% | 130.0 | 130.1 | 0.1% | +3.7% ✓ | +0.5% ✓ |
| 1 | discover_L40_m2.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when fight longer than 20 s | 129.9 | 129.9 | -0.0% | +3.7% ✓ | +0.4% ✓ |
| 6 | discover_L40_m1.json | Demonology · Succubus (pośw. Felhunter) | Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 126.2 | 126.2 | 0.0% | +7.0% ✓ | +8.5% ✓ |
| 9 | discover_L40_m1_dr_classic.json | Demonology · Succubus (pośw. Felhunter) | Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s | 125.7 | 125.7 | -0.0% | +7.4% ✓ | +10.2% ✓ |
| 8 | discover_L40_m1_dr_classic.json | Demonology · Imp (pośw. Felhunter) | Agony, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 88.4 | 88.3 | -0.1% | +52.0% ✓ | +39.6% ✓ |
| 5 | discover_L40_m1.json | Demonology · Imp (pośw. Felhunter) | Agony, Immolate → Drain Life | 86.3 | 86.2 | -0.1% | +55.4% ✓ | +38.9% ✓ |

## Odporność na założenia modelu

Żal = strata % względem najlepszej drogi w scenariuszu, 14 scenariuszy, 16 sesji na komórkę. Różnice poniżej około 1% to szum.

Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.

| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |
|---|---|---|---|---|---|
| 4 | 4.3% | 4.9% | 15.8% | 3/14 | Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) |
| 1 | 4.5% | 4.2% | 7.6% | 2/14 | Niska ranga czaru: kara jak w Classic |
| 7 | 4.8% | 4.5% | 11.0% | 0/14 | Polityka: Bez Life Tapa |
| 3 | 6.0% | 1.6% | 64.7% | 8/14 | Polityka: Bez Life Tapa |
| 2 | 7.9% | 3.4% | 67.6% | 0/14 | Polityka: Bez Life Tapa |
| 6 | 14.7% | 11.4% | 64.3% | 1/14 | Polityka: Bez Life Tapa |
| 9 | 15.6% | 12.3% | 64.9% | 0/14 | Polityka: Bez Life Tapa |
| 8 | 42.4% | 40.8% | 77.4% | 0/14 | Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) |
| 5 | 43.4% | 42.3% | 77.7% | 0/14 | Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) |

<details><summary>Wyniki w scenariuszach (kills/h)</summary>

| Scenariusz | #4 | #1 | #7 | #3 | #2 | #6 | #9 | #8 | #5 |
|---|---|---|---|---|---|---|---|---|---|
| Założenia bazowe | 132.1 | 129.9 | 129.9 | 134.9 | 132.1 | 126.1 | 125.5 | 88.3 | 86.3 |
| HP mobów ×1,25 | 110.6 | 113.5 | 110.8 | 118.8 | 114.1 | 103.7 | 102.5 | 60.6 | 57.7 |
| HP mobów ×1,5 | 87.7 | 91.5 | 91.1 | 95.5 | 89.9 | 78.4 | 76.5 | 31.8 | 28.0 |
| Obrażenia peta ×0,7 | 125.6 | 125.2 | 123.0 | 131.8 | 130.4 | 119.1 | 119.5 | 85.6 | 83.2 |
| Obrażenia peta ×1,3 | 138.1 | 134.1 | 135.7 | 137.5 | 133.7 | 130.3 | 129.0 | 96.0 | 93.8 |
| Drain ×0,7 | 127.4 | 129.9 | 122.3 | 120.1 | 125.6 | 114.7 | 114.1 | 72.4 | 72.0 |
| Niska ranga czaru: połowa kary z Classic | 127.9 | 127.5 | 129.9 | 134.9 | 131.3 | 126.1 | 125.5 | 88.1 | 86.2 |
| Niska ranga czaru: kara jak w Classic | 122.0 | 124.6 | 129.9 | 134.9 | 130.0 | 126.1 | 125.5 | 88.0 | 86.2 |
| Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) | 72.1 | 85.7 | 77.2 | 78.5 | 82.0 | 46.2 | 43.5 | 19.4 | 19.1 |
| 1 mob na pull | 133.8 | 126.3 | 132.8 | 130.5 | 130.8 | 134.3 | 133.1 | 130.5 | 129.8 |
| Sprzęt: questowy | 115.3 | 112.8 | 114.7 | 119.4 | 113.5 | 111.0 | 109.9 | 45.7 | 44.3 |
| Sprzęt: dobry | 149.4 | 141.2 | 145.9 | 148.8 | 143.8 | 139.5 | 138.3 | 122.1 | 120.1 |
| Polityka: Bez Life Tapa | 126.2 | 118.3 | 112.3 | 44.6 | 40.9 | 45.1 | 44.3 | 50.7 | 53.0 |
| Polityka: Reguła użytkownika | 134.6 | 127.1 | 133.8 | 136.3 | 133.5 | 129.6 | 128.6 | 76.8 | 78.3 |

</details>

## Kontrole

- #3: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #4: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #2: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #7: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #1: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #6: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #9: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #8: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #5: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.

## Plan najszybszej drogi

# Agony, Corruption → Drain Life

Levele 41-59: 135.2 kills/h, ważone XP

**Pet:** Voidwalker (pośw. Imp). **Rotacja:** Agony, Corruption → Drain Life.

Punkty, których model nie ocenia: 3 (Decimation 2, Improved Felhunter 1). Ich rozdanie wybierz sam.

## Talenty na levelu 40

- Improved Health Funnel 1/2
- Demonic Embrace 4/5
- Unholy Power 5/5
- Improved Voidwalker 3/3
- Fel Vitality 2/3
- Demonic Energies 2/2
- Demonic Sacrifice 1/1
- Decimation 2/2 (bez efektu w modelu)
- Demonic Brand 3/3
- Improved Felhunter 1/3 (bez efektu w modelu)
- Soul Link 1/1
- Demonic Knowledge 3/3
- Master Demonologist 2/5
- Demonic Pact 1/1

## Kolejne punkty

| Level | Talent | Kills/h | Rotacja od tego levelu |
|---|---|---|---|
| 41 | Improved Life Tap (1/2) | 119.2 |  |
| 42 | Improved Life Tap (2/2) | 121.0 |  |
| 43 | Suppression (1/5) | 121.1 |  |
| 44 | Improved Corruption (1/5) | 121.5 |  |
| 45 | Improved Corruption (2/5) | 128.8 |  |
| 46 | Improved Drains (1/3) | 133.3 |  |
| 47 | Improved Drains (2/3) | 135.3 |  |
| 48 | Improved Drains (3/3) | 139.4 |  |
| 49 | Improved Corruption (3/5) | 139.3 |  |
| 50 | Improved Corruption (4/5) | 137.9 |  |
| 51 | Master Demonologist (3/5) | 137.0 |  |
| 52 | Improved Bane of Agony (1/2) | 135.3 |  |
| 53 | Improved Bane of Agony (2/2) | 134.5 |  |
| 54 | Suppression (2/5) | 141.1 |  |
| 55 | Improved Corruption (5/5) | 141.1 |  |
| 56 | Pandemic (1/3) | 140.8 |  |
| 57 | Pandemic (2/3) | 140.3 |  |
| 58 | Master Demonologist (4/5) | 141.4 |  |
| 59 | Demonic Embrace (5/5) | 139.9 |  |

