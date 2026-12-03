# Build na levele 40-50

Ustawienia: profil average, 1 mob na pull, polityka Najlepsza, 1 mob, waga levelów: XP do następnego levelu, ziarno 1. Rotacja po levelach z tunera: policzona (tylko fillery: wrack, wrack_hp50, wrack_hp70, wrack_single_then_drain_life).

## Najlepszy build każdego archetypu na levelu 40 (szukanie, plik discover_L40_wrack_req_big.json)

Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).

| Archetyp | Build | kills/h | Luka | Punkty bez efektu |
|---|---|---|---|---|
| Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead | 102.4 | 0.0% | 1 |
| Affliction · Succubus | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s | 100.2 | -2.1% | 2 |
| Affliction · Felhunter | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 12 s; Searing Pain when TTK ≤ 5 s | 99.7 | -2.6% | 0 |
| Affliction · bez peta | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s | 89.5 | -12.6% | 2 |
| Affliction · Imp | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; DoTs if TTK ≥ 6 s | 86.6 | -15.4% | 2 |

## Kandydaci i czas całej drogi (świeże sesje)

Czas = suma waga/kills/h po levelach 40-50 (poziom 40 to build po wyborze talentów na 40), 80 sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele 40-45, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.

| # | Plik | Archetyp | Build | kills/h L41-50 (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele 40-45) |
|---|---|---|---|---|---|---|---|---|
| 1 | discover_L40_wrack_req_big.json | Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead | 116.1 | 116.1 | 0.0% | najlepsza | najlepsza |
| 6 | discover_L40_wrack_req.json | Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack on single mobs, else Drain Life; if TTK ≥ Agony 12 s, Corruption 6 s, Siphon Life 6 s; Shadow Bolt when more than 1 mob in the pull | 115.6 | 115.7 | 0.1% | +0.4% ✓ | +0.4% ✓ |
| 2 | discover_L40_wrack_req_big.json | Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 6 s; Shadow Bolt when pet dead | 115.5 | 115.6 | 0.0% | +0.5% ✓ | +0.4% ✓ |
| 3 | discover_L40_wrack_req_big.json | Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 12 s, Siphon Life 12 s | 115.4 | 115.4 | -0.0% | +0.6% ✓ | +0.2% ✓ |
| 5 | discover_L40_wrack_req.json | Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 12 s, Corruption 12 s, Siphon Life 0 s; Shadow Bolt when more than 1 mob in the pull | 115.3 | 115.3 | -0.0% | +0.7% ✓ | +0.5% ✓ |
| 7 | discover_L40_wrack_req.json | Affliction · Voidwalker | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 0 s; Drain Life when more than 1 mob in the pull | 115.2 | 115.2 | -0.0% | +0.8% ✓ | +0.6% ✓ |
| 4 | discover_L40_wrack_req_big.json | Affliction · Succubus | Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 0 s, Corruption 0 s, Siphon Life 12 s | 114.7 | 114.9 | 0.2% | +1.2% ✓ | +2.8% ✓ |
| 8 | discover_L40_wrack_req.json | Affliction · Succubus | Agony, Corruption, Siphon Life → Wrack; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when TTK ≤ 5 s | 113.3 | 113.5 | 0.2% | +2.2% ✓ | +3.0% ✓ |

## Odporność na założenia modelu

Żal = strata % względem najlepszej drogi w scenariuszu, 14 scenariuszy, 16 sesji na komórkę. Różnice poniżej około 1% to szum.

Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.

| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |
|---|---|---|---|---|---|
| 1 | 1.5% | 0.1% | 19.6% | 10/14 | Polityka: Bez Life Tapa |
| 2 | 2.3% | 0.7% | 23.3% | 0/14 | Polityka: Bez Life Tapa |
| 3 | 2.4% | 0.8% | 24.3% | 0/14 | Polityka: Bez Life Tapa |
| 4 | 2.6% | 2.6% | 10.9% | 0/14 | Sprzęt: questowy |
| 8 | 3.3% | 3.6% | 12.7% | 1/14 | Sprzęt: questowy |
| 7 | 4.4% | 2.9% | 25.1% | 0/14 | Polityka: Bez Life Tapa |
| 6 | 4.5% | 3.3% | 35.8% | 2/14 | 2 moby na pull |
| 5 | 4.9% | 3.6% | 37.2% | 1/14 | 2 moby na pull |

<details><summary>Wyniki w scenariuszach (kills/h)</summary>

| Scenariusz | #1 | #2 | #3 | #4 | #8 | #7 | #6 | #5 |
|---|---|---|---|---|---|---|---|---|
| Założenia bazowe | 115.8 | 115.5 | 115.5 | 114.8 | 113.3 | 115.3 | 115.6 | 115.3 |
| HP mobów ×1,25 ponad zmierzony trend | 101.2 | 100.1 | 100.8 | 99.3 | 99.2 | 99.2 | 101.2 | 101.1 |
| HP mobów jak w Classic | 126.9 | 126.4 | 125.5 | 125.3 | 124.0 | 125.1 | 126.4 | 125.6 |
| Obrażenia peta ×0,7 | 114.3 | 113.8 | 114.0 | 112.2 | 110.8 | 113.9 | 114.1 | 113.9 |
| Obrażenia peta ×1,3 | 118.0 | 117.2 | 117.1 | 117.7 | 116.3 | 116.8 | 117.4 | 117.0 |
| Drain ×0,7 | 115.8 | 115.5 | 115.5 | 114.8 | 113.3 | 115.3 | 115.5 | 115.4 |
| Niska ranga czaru: połowa kary z Classic | 115.8 | 115.4 | 115.4 | 114.8 | 113.3 | 115.3 | 115.6 | 115.3 |
| Niska ranga czaru: kara jak w Classic | 115.8 | 115.4 | 115.4 | 114.8 | 113.2 | 115.3 | 115.5 | 115.3 |
| Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) | 98.3 | 97.0 | 98.1 | 95.4 | 94.7 | 94.7 | 97.9 | 99.0 |
| 2 moby na pull | 116.7 | 115.2 | 113.3 | 109.4 | 108.8 | 91.7 | 74.9 | 73.3 |
| Sprzęt: questowy | 101.3 | 101.0 | 101.5 | 91.2 | 89.4 | 100.3 | 102.5 | 101.2 |
| Sprzęt: dobry | 128.7 | 128.4 | 128.0 | 127.1 | 126.1 | 127.5 | 128.5 | 128.1 |
| Polityka: Bez Life Tapa | 80.6 | 77.0 | 75.9 | 96.8 | 100.3 | 75.1 | 77.0 | 75.1 |
| Polityka: Reguła użytkownika | 114.0 | 113.4 | 113.1 | 112.0 | 110.5 | 113.0 | 113.5 | 113.2 |

</details>

## Kontrole

- #1: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #6: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #2: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #3: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #5: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #7: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #4: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.
- #8: talenty legalne, 41 punktów na levelu 50 (oczekiwane 41), droga 10 punktów.

## Plan najszybszej drogi

# Agony, Corruption, Siphon Life → Wrack; if TTK ≥ Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt when pet dead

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

