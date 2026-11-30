# Build na levele 40-59

Ustawienia: profil average, 1 mob na pull, polityka Najlepsza, 1 mob, waga levelów: XP do następnego levelu, ziarno 1. Rotacja po levelach z tunera: nie liczona.

## Najlepszy build każdego archetypu na levelu 40 (szukanie, plik discover_L40_m1.json)

Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).

| Archetyp | Build | kills/h | Luka | Punkty bez efektu |
|---|---|---|---|---|
| Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 129.6 | 0.0% | 0 |
| Demonology · Imp (pośw. Felhunter) | Agony, Immolate → Drain Life | 123.3 | -4.9% | 0 |
| Demonology · Succubus (pośw. Felhunter) | Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 123.1 | -5.0% | 2 |
| Demonology · Succubus (pośw. Imp) | Agony, Immolate → Drain Life; DoTs if TTK ≥ 12 s | 118.9 | -8.2% | 1 |
| Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Drain Life | 117.1 | -9.6% | 1 |
| Demonology · Felhunter (pośw. Voidwalker) | Agony, Corruption, Immolate → Drain Life | 114.8 | -11.4% | 2 |
| Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 6 s | 114.7 | -11.5% | 2 |

## Kandydaci i czas całej drogi (świeże sesje)

Czas = suma waga/kills/h po levelach 40-59 (poziom 40 to build po wyborze talentów na 40), 80 sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele 40-45, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.

| # | Plik | Archetyp | Build | kills/h L41-59 (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele 40-45) |
|---|---|---|---|---|---|---|---|---|
| 1 | discover_L40_m1.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70% | 135.1 | 135.1 | 0.0% | najlepsza | +0.2% ✓ |
| 3 | discover_L40_m1.json | Demonology · Succubus (pośw. Felhunter) | Corruption, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 133.9 | 134.1 | 0.1% | +0.9% ✓ | +3.2% ✓ |
| 6 | discover_L40_m1_dr_classic.json | Demonology · Succubus (pośw. Felhunter) | Corruption, Immolate → Drain Life; DoTs if TTK ≥ 12 s | 132.7 | 132.8 | 0.0% | +1.9% ✓ | +4.4% ✓ |
| 4 | discover_L40_m1_dr_classic.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70% | 132.4 | 132.4 | 0.0% | +1.9% ✓ | najlepsza |
| 2 | discover_L40_m1.json | Demonology · Imp (pośw. Felhunter) | Agony, Immolate → Drain Life | 131.6 | 131.5 | -0.1% | +2.8% ✓ | +3.3% ✓ |
| 5 | discover_L40_m1_dr_classic.json | Demonology · Imp (pośw. Felhunter) | Agony, Immolate → Drain Life; DoTs if TTK ≥ 6 s | 131.6 | 131.5 | -0.1% | +2.8% ✓ | +4.3% ✓ |
| 8 | discover_L40_m2.json | Demonology · Voidwalker (pośw. Felhunter) | Agony, Corruption, Immolate → Shadow Bolt r2; Drain Life when HP ≤ 70% | 130.7 | 130.7 | -0.0% | +3.6% ✓ | +8.7% ✓ |
| 9 | discover_L40_m2.json | Demonology · Voidwalker (pośw. Imp) | Agony, Corruption → Drain Life | 130.3 | 130.2 | -0.1% | +4.1% ✓ | +11.8% ✓ |
| 7 | discover_L40_m2.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Corruption, Immolate → Searing Pain; if TTK ≥ Agony 6 s, Corruption 0 s, Immolate 0 s; Shadow Bolt r1 when fight longer than 20 s | 126.3 | 126.5 | 0.1% | +6.7% ✓ | +4.0% ✓ |

## Odporność na założenia modelu

Żal = strata % względem najlepszej drogi w scenariuszu, 14 scenariuszy, 16 sesji na komórkę. Różnice poniżej około 1% to szum.

Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.

| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |
|---|---|---|---|---|---|
| 1 | 1.4% | 1.6% | 4.7% | 4/14 | Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) |
| 4 | 3.1% | 2.6% | 13.2% | 2/14 | Polityka: Bez Life Tapa |
| 3 | 5.0% | 3.3% | 27.6% | 2/14 | Polityka: Bez Life Tapa |
| 6 | 5.3% | 3.6% | 26.6% | 0/14 | Polityka: Bez Life Tapa |
| 7 | 5.3% | 4.7% | 13.6% | 2/14 | Polityka: Bez Life Tapa |
| 8 | 5.4% | 4.0% | 23.9% | 1/14 | Polityka: Bez Life Tapa |
| 9 | 5.4% | 3.8% | 28.8% | 3/14 | Polityka: Bez Life Tapa |
| 5 | 11.1% | 6.2% | 77.4% | 0/14 | Polityka: Bez Life Tapa |
| 2 | 11.3% | 6.5% | 77.5% | 0/14 | Polityka: Bez Life Tapa |

<details><summary>Wyniki w scenariuszach (kills/h)</summary>

| Scenariusz | #1 | #4 | #3 | #6 | #7 | #8 | #9 | #5 | #2 |
|---|---|---|---|---|---|---|---|---|---|
| Założenia bazowe | 134.9 | 132.1 | 133.9 | 132.8 | 126.6 | 130.7 | 130.3 | 131.2 | 131.3 |
| HP mobów ×1,25 | 112.7 | 112.6 | 115.0 | 113.6 | 107.8 | 114.5 | 115.7 | 112.0 | 111.8 |
| HP mobów ×1,5 | 97.1 | 97.9 | 93.9 | 94.5 | 94.7 | 91.4 | 94.1 | 96.7 | 95.6 |
| Obrażenia peta ×0,7 | 127.9 | 126.0 | 126.8 | 125.7 | 121.2 | 129.1 | 128.1 | 122.5 | 122.5 |
| Obrażenia peta ×1,3 | 141.2 | 137.6 | 138.0 | 138.4 | 131.8 | 132.2 | 132.1 | 137.1 | 137.1 |
| Drain ×0,7 | 125.4 | 122.3 | 121.2 | 121.1 | 126.6 | 122.7 | 116.7 | 120.5 | 120.4 |
| Niska ranga czaru: połowa kary z Classic | 132.4 | 132.1 | 133.9 | 132.8 | 126.6 | 130.0 | 130.3 | 131.2 | 131.3 |
| Niska ranga czaru: kara jak w Classic | 129.9 | 132.1 | 133.9 | 132.8 | 126.6 | 129.1 | 130.3 | 131.2 | 131.3 |
| Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) | 85.2 | 84.0 | 75.0 | 76.9 | 89.4 | 80.2 | 78.6 | 79.6 | 78.5 |
| 2 moby na pull | 129.1 | 127.2 | 125.4 | 124.4 | 127.0 | 131.6 | 134.5 | 88.0 | 87.2 |
| Sprzęt: questowy | 116.2 | 115.3 | 117.3 | 115.5 | 114.0 | 114.3 | 117.7 | 115.5 | 115.1 |
| Sprzęt: dobry | 152.4 | 150.1 | 148.0 | 148.2 | 140.7 | 144.2 | 142.7 | 147.2 | 147.2 |
| Polityka: Bez Life Tapa | 124.8 | 108.4 | 90.3 | 91.6 | 107.8 | 95.0 | 88.9 | 28.2 | 28.0 |
| Polityka: Reguła użytkownika | 131.5 | 132.3 | 129.8 | 127.8 | 126.8 | 126.8 | 130.9 | 128.7 | 128.8 |

</details>

## Kontrole

- #1: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #3: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #6: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #4: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #2: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #5: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #8: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #9: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.
- #7: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.

## Plan najszybszej drogi

# Agony, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70%

Levele 41-59: 135.1 kills/h, ważone XP

**Pet:** Succubus (pośw. Voidwalker). **Rotacja:** Agony, Immolate → Shadow Bolt r1; if TTK ≥ Agony 12 s, Immolate 0 s; Drain Life when HP ≤ 70%.

## Talenty na levelu 40

- Improved Health Funnel 2/2
- Improved Imp 2/3
- Demonic Embrace 3/5
- Unholy Power 5/5
- Fel Vitality 2/3
- Demonic Energies 2/2
- Improved Sayaad 2/3
- Demonic Sacrifice 1/1
- Demonic Brand 2/3
- Soul Link 1/1
- Demonic Knowledge 3/3
- Master Demonologist 5/5
- Demonic Pact 1/1

## Kolejne punkty

| Level | Talent | Kills/h | Rotacja od tego levelu |
|---|---|---|---|
| 41 | Bane (1/5) | 129.2 |  |
| 42 | Fel Vitality (3/3) | 129.4 |  |
| 43 | Demonic Aegis (1/2) | 129.0 |  |
| 44 | Improved Life Tap (1/2) | 132.9 |  |
| 45 | Bane (2/5) | 133.1 |  |
| 46 | Suppression (1/5) | 136.7 |  |
| 47 | Bane (3/5) | 135.5 |  |
| 48 | Improved Sayaad (3/3) | 137.0 |  |
| 49 | Improved Life Tap (2/2) | 135.9 |  |
| 50 | Suppression (2/5) | 135.3 |  |
| 51 | Bane (4/5) | 135.3 |  |
| 52 | Bane (5/5) | 137.7 |  |
| 53 | Improved Voidwalker (1/3) | 136.2 |  |
| 54 | Cataclysm (1/3) | 138.1 |  |
| 55 | Aftermath (1/5) | 136.6 |  |
| 56 | Cataclysm (2/3) | 136.2 |  |
| 57 | Aftermath (2/5) | 135.7 |  |
| 58 | Demonic Aegis (2/2) | 135.9 |  |
| 59 | Cataclysm (3/3) | 134.0 |  |

