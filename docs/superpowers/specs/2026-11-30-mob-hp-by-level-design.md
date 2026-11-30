# HP mobów zależne od levelu

Data: 2026-11-30. Dotyczy symulacji Forever (`src/forever/`), scenariuszy odporności, wrażliwości i raportów z buildem na 40-45.

## Po co

Log walki z 30.11 (level 36, ledger sekcja 14) pokazał, że w Forever **wszystkie moby tego samego levelu mają identyczne HP**, a na levelach 30-35
jest ich o 36% do 30% więcej niż w tabeli modelu (1366, 1439, 1511, 1587, 1663, 1745 wobec 1003, 1066, 1131, 1199, 1268, 1342). Mnożnik maleje o 0,012 na level
i pasuje do `1 + 0,012 × (60 − level)` z dokładnością do 0,2%. Model liczył z ×1, więc każdy wynik (kills/h, ranking buildów, rotacja) był liczony
na zbyt słabych mobach. Test pokazał, że to zmienia wniosek: na tych samych talentach rotacja z trzema DoT-ami wygrywa przy ×1,3 o 4,2%, a przy ×1 przegrywa o 1,6%.
Użytkownik zdecydował: wprowadzić mnożnik zależny od levelu jako założenie domyślne.

## Cele, nie-cele

Cele: HP mobów w symulacji = tabela Classic × `mob_hp_mult` × `1 + mob_hp_slope × (60 − level)`; domyślnie `mob_hp_slope` = 0,012; każdy wynik i raport przeliczony na nowych
założeniach; ścieżka „co jeśli się mylę" widoczna w scenariuszach odporności i w analizie wrażliwości.
Nie-cele: kalibracja Drain Life i Life Tap (brak talentów sesji i Spirit), zmiana obrażeń mobów (łącznie model mylił się o 4%), osobna tabela HP dla każdego levelu
(nie ma danych poza 30-35).

## Podejścia

1. **Stały `mob_hp_mult` ustawiony na 1,3.** Odrzucone: mnożnik maleje z levelem, na 59 byłby zawyżony o prawie 30%, a na 40-45 o kilka procent.
2. **Tabela HP Forever per level** (zamiast tabeli Classic). Odrzucone: dane są tylko dla 30-35; poniżej i powyżej trzeba by zgadywać i tak wzorem.
3. **Parametr `mob_hp_slope` ze wzorem z pomiaru** (wybrane, zaakceptowane przez użytkownika). Zgadza się z pomiarem, zostawia `mob_hp_mult` jako niezależną oś niepewności
   i da się wyzerować (`slope = 0`), żeby odtworzyć dawne założenie.

## Projekt

- **Silnik** (`src/forever/stats.ts`): `mobHpFactor(level, params)` = `mob_hp_mult × (1 + mob_hp_slope × max(0, 60 − level))` i `mobHp(level, params)` = `mobAt(level).hp × mobHpFactor`.
  Używane w dwóch miejscach `fight.ts` (HP nowo wystawionego moba, `res.rates.mobHp`). Nowy parametr `mob_hp_slope` w `types.ts` i `params.json` (wartość 0,012, `verify: true`, źródło: pomiar
  z logu, ekstrapolacja poza level 35 jest założeniem).
- **Wersja:** `SIM_VERSION` rośnie (zmieniają się wyniki symulacji; zapisane wyniki Odkrywania w przeglądarce stają się nieaktualne).
- **Scenariusze odporności** (`web/robust.ts`): po zmianie bazą jest zmierzony trend, więc dwa scenariusze HP zmieniają sens (moje decyzje): `hp125` „HP mobów ×1,25" (ponad trend) zostaje,
  `hp150` zastąpione przez `hpclassic` „HP mobów jak w Classic" (`mob_hp_slope: 0`, czyli dawne założenie); scenariusz pesymistyczny dostaje HP ×1,25 zamiast ×1,5. Liczba scenariuszy się nie zmienia (14).
- **Wrażliwość** (`sensitivity.ts`): oś `mob_hp_mult` ma wartości 0,8, 1, 1,25; dochodzi oś `mob_hp_slope` (0, 0,012, 0,02). Notatki odpowiednio.
- **Dane:** zmierzone HP (level → HP) zapisane w `classic_base.json` w `foreverObserved.mobHp` jako zapis źródłowy (kod ich nie czyta).
- **Raporty** (`discover/report.ts`): lista założeń z flagą `verify` dostaje `mob_hp_slope` obok `mob_hp_mult`.
- **Testy:** nowe (zgodność wzoru z sześcioma zmierzonymi levelami do 1%, `slope = 0` odtwarza dawne wartości, składanie z `mob_hp_mult`, brak wartości poniżej 1 dla leveli ≤ 60, HP w walce);
  istniejące przypięte wyniki przepięte tam, gdzie zmienia je tylko HP (z uzasadnieniem w komentarzu).
- **Dokumentacja i wyniki:** README, ledger (sekcja 8 punkt 1 i sekcja 14), `docs/forever-model-limits.md`; ponowne Odkrywanie na level 40, plan 41-59 z tunerem i odpornością, tabela fillera
  i `docs/forever-build-40-45.md` przepisane na nowe liczby; raporty w `reports/` z nową datą.

## Moje decyzje (do sprawdzenia)

Nazwa i domyślna wartość parametru (0,012 = dopasowanie do sześciu leveli); `mob_hp_mult` zostaje (nie scalam obu); scenariusz `hpclassic` zamiast `hp150`; HP ×1,25 w scenariuszu pesymistycznym;
oś `mob_hp_slope` w analizie wrażliwości; zapis zmierzonych HP w danych bez czytania ich w kodzie; podniesienie `SIM_VERSION`.

## Ryzyka

Ekstrapolacja do leveli 36-59 jest założeniem (pomiar do 35); Forever może zmienić trend, więc `mob_hp_slope` ma `verify: true`, a scenariusze `hpclassic` i `hp125` pokazują, co się stanie, jeśli mnożnik
jest słabszy lub silniejszy. Najlepszy sposób potwierdzenia: zmierzyć HP kilku mobów na levelu 40 i 45 (opis w `docs/forever-model-limits.md`).
