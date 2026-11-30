# Build na levele 40-59

Ustawienia: profil average, 1 mob na pull, polityka Najlepsza, 1 mob, waga levelów: XP do następnego levelu, ziarno 1. Rotacja po levelach z tunera: policzona.

## Najlepszy build każdego archetypu na levelu 40 (szukanie, plik discover_L40_m1.json)

Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).

| Archetyp | Build | kills/h | Luka | Punkty bez efektu |
|---|---|---|---|---|
| Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70% | 112.5 | 0.0% | 0 |
| Demonology · Imp (pośw. Felhunter) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 107.3 | -4.6% | 0 |
| Demonology · Succubus (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s | 106.2 | -5.5% | 0 |
| Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 103.3 | -8.2% | 3 |
| Demonology · Voidwalker (pośw. Imp) | Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s | 103.1 | -8.4% | 2 |
| Demonology · Succubus (pośw. Imp) | Agony, Corruption → Drain Life | 103.0 | -8.4% | 2 |
| Demonology · Felhunter (pośw. Voidwalker) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 101.9 | -9.4% | 1 |

## Kandydaci i czas całej drogi (świeże sesje)

Czas = suma waga/kills/h po levelach 40-59 (poziom 40 to build po wyborze talentów na 40), 80 sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele 40-45, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.

| # | Plik | Archetyp | Build | kills/h L41-59 (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele 40-45) |
|---|---|---|---|---|---|---|---|---|
| 1 | discover_L40_m1.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70% | 129.2 | 129.2 | -0.0% | najlepsza | najlepsza |
| 6 | discover_L40_m1.json | Demonology · Succubus (pośw. Imp) | Agony, Corruption → Drain Life | 125.6 | 125.5 | -0.1% | +3.2% ✓ | +7.3% ✓ |
| 4 | discover_L40_m1.json | Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 125.4 | 125.5 | 0.0% | +3.2% ✓ | +6.6% ✓ |
| 5 | discover_L40_m1.json | Demonology · Voidwalker (pośw. Imp) | Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s | 124.4 | 124.3 | -0.1% | +4.1% ✓ | +7.9% ✓ |
| 2 | discover_L40_m1.json | Demonology · Imp (pośw. Felhunter) | Agony, Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 123.1 | 123.3 | 0.1% | +4.8% ✓ | +4.5% ✓ |
| 3 | discover_L40_m1.json | Demonology · Succubus (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s | 120.5 | 120.6 | 0.0% | +7.1% ✓ | +4.5% ✓ |

## Odporność na założenia modelu

Żal = strata % względem najlepszej drogi w scenariuszu, 14 scenariuszy, 16 sesji na komórkę. Różnice poniżej około 1% to szum.

Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.

| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |
|---|---|---|---|---|---|
| 1 | 0.3% | 0.3% | 3.9% | 13/14 | 2 moby na pull |
| 6 | 5.1% | 4.2% | 18.4% | 0/14 | Polityka: Bez Life Tapa |
| 4 | 5.5% | 3.8% | 28.9% | 0/14 | Polityka: Bez Life Tapa |
| 5 | 5.8% | 4.6% | 25.9% | 1/14 | Polityka: Bez Life Tapa |
| 3 | 7.1% | 6.8% | 13.3% | 0/14 | Polityka: Bez Life Tapa |
| 2 | 11.6% | 7.2% | 72.3% | 0/14 | Polityka: Bez Life Tapa |

<details><summary>Wyniki w scenariuszach (kills/h)</summary>

| Scenariusz | #1 | #6 | #4 | #5 | #3 | #2 |
|---|---|---|---|---|---|---|
| Założenia bazowe | 129.2 | 124.9 | 125.5 | 124.4 | 120.5 | 123.1 |
| HP mobów ×1,25 ponad zmierzony trend | 113.4 | 107.9 | 106.6 | 106.6 | 104.8 | 109.0 |
| HP mobów jak w Classic | 136.3 | 134.4 | 132.4 | 130.2 | 127.1 | 127.6 |
| Obrażenia peta ×0,7 | 124.6 | 119.8 | 123.3 | 122.1 | 115.5 | 117.6 |
| Obrażenia peta ×1,3 | 133.7 | 131.4 | 127.5 | 126.2 | 124.8 | 126.5 |
| Drain ×0,7 | 122.3 | 112.7 | 114.6 | 110.2 | 120.5 | 115.6 |
| Niska ranga czaru: połowa kary z Classic | 127.8 | 124.9 | 125.5 | 124.4 | 116.0 | 123.1 |
| Niska ranga czaru: kara jak w Classic | 126.3 | 124.9 | 125.5 | 124.4 | 111.0 | 123.1 |
| Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) | 102.2 | 91.2 | 90.2 | 89.3 | 100.4 | 94.8 |
| 2 moby na pull | 121.6 | 116.0 | 124.6 | 126.6 | 114.7 | 83.2 |
| Sprzęt: questowy | 112.3 | 110.7 | 109.5 | 111.8 | 105.2 | 110.8 |
| Sprzęt: dobry | 143.9 | 138.4 | 138.0 | 135.3 | 133.9 | 135.5 |
| Polityka: Bez Life Tapa | 112.8 | 92.1 | 80.2 | 83.6 | 97.8 | 31.2 |
| Polityka: Reguła użytkownika | 123.9 | 121.1 | 121.0 | 123.1 | 119.2 | 119.6 |

</details>

## Kontrole

- #1: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #6: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #4: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #5: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #2: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #3: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.

## Plan najszybszej drogi

# Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%

Levele 41-59: 129.2 kills/h, ważone XP

**Pet:** Succubus (pośw. Voidwalker). **Rotacja:** Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%.

## Talenty na levelu 40

- Improved Health Funnel 2/2
- Improved Imp 3/3
- Unholy Power 4/5
- Improved Voidwalker 1/3
- Fel Vitality 2/3
- Demonic Energies 2/2
- Improved Sayaad 3/3
- Demonic Sacrifice 1/1
- Demonic Brand 3/3
- Soul Link 1/1
- Demonic Knowledge 3/3
- Master Demonologist 5/5
- Demonic Pact 1/1

## Kolejne punkty

| Level | Talent | Kills/h | Rotacja od tego levelu |
|---|---|---|---|
| 41 | Fel Vitality (3/3) | 112.7 |  |
| 42 | Improved Life Tap (1/2) | 114.0 |  |
| 43 | Improved Corruption (1/5) | 114.7 |  |
| 44 | Improved Corruption (2/5) | 119.2 |  |
| 45 | Improved Corruption (3/5) | 122.7 |  |
| 46 | Improved Life Tap (2/2) | 125.4 |  |
| 47 | Unholy Power (5/5) | 126.3 |  |
| 48 | Improved Drains (1/3) | 128.3 |  |
| 49 | Improved Drains (2/3) | 129.3 | Agony, Corruption, Immolate → Drain Life |
| 50 | Improved Drains (3/3) | 130.5 |  |
| 51 | Improved Corruption (4/5) | 130.7 |  |
| 52 | Suppression (1/5) | 132.0 |  |
| 53 | Fel Concentration (1/3) | 132.7 |  |
| 54 | Improved Corruption (5/5) | 134.6 | CoE, Agony, Corruption → Drain Life |
| 55 | Fel Concentration (2/3) | 134.2 |  |
| 56 | Fel Concentration (3/3) | 135.7 |  |
| 57 | Pandemic (1/3) | 137.1 |  |
| 58 | Improved Bane of Agony (1/2) | 136.1 |  |
| 59 | Malevolence (1/5) | 135.3 |  |

