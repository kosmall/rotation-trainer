# Build na levele 40-59

Ustawienia: profil average, 1 mob na pull, polityka Najlepsza, 1 mob, waga levelów: XP do następnego levelu, ziarno 1. Rotacja po levelach z tunera: nie liczona. Podstawione wartości założeń: downrank_penalty_model=partial.

## Uwagi o danych

Plan liczy na ustawieniach z góry tego raportu. W tych miejscach wyniki szukania były policzone na innych (to zamierzone, gdy łączysz pliki liczone przy różnych założeniach):

- discover_L40_A_sp.json: parametr downrank_penalty_model: szukanie none, plan partial

## Najlepszy build każdego archetypu na levelu 40 (szukanie, plik discover_L40_A_sp.json)

Luka to różnica kills/h względem najlepszego buildu. „Punkty bez efektu" to punkty w talentach, których model nie ocenia (ich wpływ na wynik jest nieznany, więc im mniej ich ma build, tym pewniejsza ocena; build Destruction jest oceniany najsłabiej).

| Archetyp | Build | kills/h | Luka | Punkty bez efektu |
|---|---|---|---|---|
| Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70% (talenty zwycięzcy SB r1) | 129.6 | 0.0% | 0 |

## Kandydaci i czas całej drogi (świeże sesje)

Czas = suma waga/kills/h po levelach 40-59 (poziom 40 to build po wyborze talentów na 40), 80 sesji na level, ziarna spoza szukania. „Dłużej" = o ile dłużej niż najlepsza droga w tym oknie (cała droga albo levele 40-45, każde okno ma własną najlepszą), sparowane po sesjach; ✓ gdy przedział 95% leży poza zerem.

| # | Plik | Archetyp | Build | kills/h L41-59 (szukanie) | (świeże sesje) | Różnica | Dłużej niż najlepsza (cała droga) | Dłużej (levele 40-45) |
|---|---|---|---|---|---|---|---|---|
| 1 | discover_L40_A_sp.json | Demonology · Succubus (pośw. Voidwalker) | Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70% (talenty zwycięzcy SB r1) | 132.6 | 132.5 | -0.1% | najlepsza | najlepsza |

## Odporność na założenia modelu

Żal = strata % względem najlepszej drogi w scenariuszu, 14 scenariuszy, 16 sesji na komórkę. Różnice poniżej około 1% to szum.

Scenariusze „Polityka: ..." to zachowanie gracza (Life Tap, przerwy), nie niepewne założenie modelu, więc obok średniego żalu jest średni żal bez nich.

| # | Średni żal | Średni żal bez polityk | Maks. żal | Wygrane | Najgorszy scenariusz |
|---|---|---|---|---|---|
| 1 | 0.0% | 0.0% | 0.0% | 14/14 | - |

<details><summary>Wyniki w scenariuszach (kills/h)</summary>

| Scenariusz | #1 |
|---|---|
| Założenia bazowe | 132.3 |
| HP mobów ×1,25 | 112.9 |
| HP mobów ×1,5 | 97.8 |
| Obrażenia peta ×0,7 | 125.8 |
| Obrażenia peta ×1,3 | 137.6 |
| Drain ×0,7 | 122.3 |
| Niska ranga czaru: połowa kary z Classic | 132.3 |
| Niska ranga czaru: kara jak w Classic | 132.3 |
| Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) | 83.9 |
| 2 moby na pull | 127.0 |
| Sprzęt: questowy | 115.4 |
| Sprzęt: dobry | 150.2 |
| Polityka: Bez Life Tapa | 108.5 |
| Polityka: Reguła użytkownika | 132.3 |

</details>

## Kontrole

- #1: talenty legalne, 50 punktów na levelu 59 (oczekiwane 50), droga 19 punktów.

## Plan najszybszej drogi

# Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70% (talenty zwycięzcy SB r1)

Levele 41-59: 132.6 kills/h, ważone XP

**Pet:** Succubus (pośw. Voidwalker). **Rotacja:** Agony, Immolate → Searing Pain; if TTK ≥ Agony 0 s, Immolate 6 s; Drain Life when HP ≤ 70%.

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
| 41 | Fel Vitality (3/3) | 129.1 |  |
| 42 | Improved Life Tap (1/2) | 129.8 |  |
| 43 | Suppression (1/5) | 130.3 |  |
| 44 | Improved Life Tap (2/2) | 133.0 |  |
| 45 | Improved Sayaad (3/3) | 134.1 |  |
| 46 | Suppression (2/5) | 137.5 |  |
| 47 | Demonic Embrace (4/5) | 136.0 |  |
| 48 | Demonic Aegis (1/2) | 137.0 |  |
| 49 | Demonic Embrace (5/5) | 134.9 |  |
| 50 | Demonic Aegis (2/2) | 134.8 |  |
| 51 | Improved Shadow Bolt (1/5) | 134.1 |  |
| 52 | Demonic Brand (3/3) | 134.0 |  |
| 53 | Improved Shadow Bolt (2/5) | 132.3 |  |
| 54 | Improved Shadow Bolt (3/5) | 134.6 |  |
| 55 | Bane (1/5) | 133.1 |  |
| 56 | Bane (2/5) | 130.7 |  |
| 57 | Cataclysm (1/3) | 129.4 |  |
| 58 | Improved Shadow Bolt (4/5) | 129.5 |  |
| 59 | Cataclysm (2/3) | 128.8 |  |

