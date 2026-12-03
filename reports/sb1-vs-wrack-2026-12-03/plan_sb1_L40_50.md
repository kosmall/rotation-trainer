# Build na levele 40-50

Ustawienia: profil average, 1 mob na pull, polityka Najlepsza, 1 mob, waga levelów: XP do następnego levelu, ziarno 1. Rotacja po levelach z tunera: policzona (tylko fillery: sb_r1).

## Najlepszy build każdego archetypu na levelu 40 (szukanie, plik discover_L40_sb1_big.json)

Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).

| Archetyp | Build | kills/h | Luka | Punkty bez efektu |
|---|---|---|---|---|
| Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 112.1 | 0.0% | 2 |
| Demonology · Imp (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 107.5 | -4.2% | 1 |
| Demonology · Succubus (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when mana < 50%; Searing Pain after the DoTs | 107.4 | -4.2% | 1 |
| Demonology · Succubus (pośw. Imp) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 105.9 | -5.6% | 1 |
| Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s; Drain Life when TTK ≥ 15 s | 105.1 | -6.2% | 3 |
| Demonology · Voidwalker (pośw. Imp) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when TTK ≥ 15 s | 104.7 | -6.6% | 4 |
| Demonology · Voidwalker (pośw. Succubus) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 12 s | 99.7 | -11.1% | 0 |

## Kandydaci i czas całej drogi (świeże sesje)

Czas = suma waga/kills/h po levelach 40-50 (poziom 40 to build po wyborze talentów na 40), 80 sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele 40-45, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.

| # | Plik | Archetyp | Build | kills/h L41-50 (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele 40-45) |
|---|---|---|---|---|---|---|---|---|
| 5 | discover_L40_sb1.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 123.9 | 123.8 | -0.1% | najlepsza | najlepsza |
| 6 | discover_L40_sb1.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when TTK ≥ 15 s; Searing Pain after the DoTs | 121.9 | 121.8 | -0.1% | +1.6% ✓ | +1.8% ✓ |
| 3 | discover_L40_sb1_big.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 121.8 | 121.8 | -0.0% | +1.7% ✓ | +1.2% ✓ |
| 1 | discover_L40_sb1_big.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 121.7 | 121.6 | -0.1% | +1.8% ✓ | +1.6% ✓ |
| 7 | discover_L40_sb1.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 120.8 | 120.9 | 0.0% | +2.4% ✓ | +1.5% ✓ |
| 2 | discover_L40_sb1_big.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 0 s, Corruption 0 s, Immolate 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 120.7 | 120.5 | -0.2% | +2.6% ✓ | +1.9% ✓ |
| 4 | discover_L40_sb1_big.json | Demonology · Imp (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs | 117.7 | 117.8 | 0.0% | +5.1% ✓ | +5.1% ✓ |
| 8 | discover_L40_sb1.json | Demonology · Succubus (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r1; DoTs if TTK ≥ 6 s; Shadow Bolt when more than 1 mob in the pull | 117.0 | 117.1 | 0.1% | +5.7% ✓ | +4.8% ✓ |

## Odporność na założenia modelu

Żal = strata % względem najlepszej drogi w scenariuszu, 14 scenariuszy, 16 sesji na komórkę. Różnice poniżej około 1% to szum.

Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.

| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |
|---|---|---|---|---|---|
| 5 | 0.3% | 0.4% | 3.4% | 11/14 | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) |
| 3 | 1.9% | 2.0% | 4.9% | 0/14 | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) |
| 1 | 2.3% | 2.4% | 9.1% | 0/14 | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) |
| 6 | 2.7% | 2.4% | 6.5% | 1/14 | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) |
| 7 | 2.7% | 2.9% | 8.9% | 0/14 | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) |
| 2 | 2.9% | 3.1% | 9.5% | 0/14 | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) |
| 8 | 5.7% | 5.3% | 11.7% | 2/14 | Polityka: Bez Life Tapa |
| 4 | 12.5% | 8.7% | 66.4% | 0/14 | Polityka: Bez Life Tapa |

<details><summary>Wyniki w scenariuszach (kills/h)</summary>

| Scenariusz | #5 | #3 | #1 | #6 | #7 | #2 | #8 | #4 |
|---|---|---|---|---|---|---|---|---|
| Założenia bazowe | 123.7 | 121.6 | 121.4 | 121.7 | 120.7 | 120.4 | 117.3 | 117.6 |
| HP mobów ×1,25 ponad zmierzony trend | 105.6 | 103.3 | 103.3 | 104.5 | 102.7 | 103.0 | 101.3 | 101.8 |
| HP mobów jak w Classic | 136.2 | 133.7 | 133.7 | 129.2 | 132.3 | 132.4 | 127.6 | 128.9 |
| Obrażenia peta ×0,7 | 118.2 | 115.9 | 116.6 | 117.7 | 115.1 | 115.6 | 112.4 | 110.3 |
| Obrażenia peta ×1,3 | 128.7 | 127.0 | 126.3 | 123.7 | 126.0 | 125.0 | 121.5 | 123.6 |
| Drain ×0,7 | 116.5 | 114.8 | 114.4 | 114.8 | 114.1 | 113.7 | 117.3 | 111.7 |
| Niska ranga czaru: połowa kary z Classic | 122.6 | 120.5 | 120.3 | 121.7 | 119.7 | 119.3 | 112.7 | 116.6 |
| Niska ranga czaru: kara jak w Classic | 121.2 | 119.1 | 118.8 | 121.8 | 118.2 | 117.8 | 108.2 | 115.5 |
| Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) | 94.5 | 93.0 | 88.9 | 91.3 | 89.0 | 88.5 | 97.7 | 86.5 |
| 2 moby na pull | 114.7 | 112.8 | 113.1 | 111.4 | 112.5 | 112.7 | 105.5 | 62.2 |
| Sprzęt: questowy | 109.0 | 107.5 | 108.1 | 108.1 | 107.4 | 107.2 | 103.8 | 104.9 |
| Sprzęt: dobry | 137.6 | 135.6 | 134.8 | 131.8 | 134.4 | 133.8 | 130.1 | 132.6 |
| Polityka: Bez Life Tapa | 113.2 | 112.3 | 111.9 | 106.0 | 112.1 | 111.5 | 100.0 | 38.1 |
| Polityka: Reguła użytkownika | 119.8 | 118.0 | 117.7 | 118.1 | 117.6 | 117.4 | 114.9 | 114.7 |

</details>

## Kontrole

- #5: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #6: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #3: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #1: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #7: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #2: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #4: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #8: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.

## Plan najszybszej drogi

# Agony, Corruption, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs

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
| 44 | Improved Corruption (1/5) | 120.2 | Agony, Corruption → Shadow Bolt r1; if TTK ≥ Agony 12 s, Corruption 12 s; Drain Life when HP ≤ 70%; Searing Pain after the DoTs |
| 45 | Suppression (2/5) | 122.8 |  |
| 46 | Improved Drains (1/3) | 126.2 |  |
| 47 | Improved Drains (2/3) | 127.0 |  |
| 48 | Improved Drains (3/3) | 130.3 |  |
| 49 | Bane (1/5) | 130.8 |  |
| 50 | Improved Corruption (2/5) | 131.6 |  |

