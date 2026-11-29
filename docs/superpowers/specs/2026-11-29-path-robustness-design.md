# Odporność drogi na założenia modelu

Data: 2026-11-29. Dotyczy Odkrywania (Uzupełnij, Porównanie dróg).

## Po co

Model ma 73 parametry, z czego 33 to szacunki oznaczone `verify` (HP mobów, obrażenia peta, siła Drain Life, regeneracja peta, Life Tap...).
Odkrywanie i Uzupełnij liczą na jednym zestawie wartości, a optymalizator z natury wybiera build, któremu te szacunki najbardziej sprzyjają.
Chodzi o to, żeby zobaczyć, czy najszybsza droga jest najszybsza tylko dlatego, że akurat te szacunki są dla niej hojne, i wskazać drogę, która
broni się przy różnych założeniach. Istniejące `sensitivity.ts` zmienia po jednym założeniu naraz i ocenia tylko wbudowane buildy; nie obejmuje
dróg z Uzupełnij, nie łączy założeń i nie daje rankingu odporności.

## Decyzje Twoje

- „Odporność" liczona jako **najmniejszy żal** (wariant 3): w każdym scenariuszu strata % względem najlepszej drogi w tym scenariuszu; ranking po
  średnim żalu. Kolumny „wygrane" (w ilu scenariuszach droga jest najlepsza) i „najgorszy scenariusz" są obok.
- Pracuję bez zatwierdzania po drodze („Działaj"), więc reszta to moje decyzje.

## Cele, nie-cele

Cele:
- Przycisk **Sprawdź odporność** przy Porównaniu dróg (co najmniej 2 uzupełnione buildy): każda uzupełniona droga jest liczona w każdym scenariuszu
  na tych samych ziarnach (sparowane), a wynik to tabela „Odporność" posortowana po średnim żalu i macierz „Wyniki w scenariuszach".
- Scenariusze wynikają z Twoich ustawień (inna liczba mobów niż wybrana, inne profile sprzętu, inna polityka Life Tapa) i z niepewnych parametrów
  (HP mobów, obrażenia peta, siła Drain), także w jednym scenariuszu pesymistycznym.
- Wynik używa wagi levelów tej drogi (domyślnie XP), jak reszta Uzupełnij.

Nie-cele: odporność wierszy Odkrywania na jednym levelu; odporność planu w Mojej postaci; edytor scenariuszy; zapis wyniku między przeładowaniami
strony; ranking pojedynczych parametrów (to robi `sensitivity.ts`); rotacja po levelach z tunera (droga jest liczona z rotacją znalezioną w Uzupełnij).

Anty-cele: wskazać „zwycięzcę" na podstawie różnic w granicach szumu bez ostrzeżenia (przy kilku sesjach różnice poniżej około 1% nic nie znaczą); mieszać
wyniki policzone dla innych uzupełnień niż pokazane.

## Ograniczenia i dane

- Nowe zadania nie są potrzebne: ocena jednej drogi w jednym scenariuszu to istniejące zadanie `complete-final` (`CompleteCtx` z podmienionymi `profile`,
  `mobs`, `params`, `sessions`, `seed`), więc workery i `discover-tasks.ts` zostają bez zmian. Dane scenariusza to zwykły obiekt (przechodzi przez structured clone).
- Ziarno oceny to `seed + 8888` (świeże sesje: ani wyszukiwanie, ani finał uzupełnienia, który ma `seed + 7777`).
- Silnik bez frameworka, deterministyczny. Interfejs po polsku, kod po angielsku, README po polsku.

## Podejścia

**Miara odporności.** (1) liczba scenariuszy, w których droga jest najlepsza: nie widzi, o ile przegrywa; (2) najlepszy w najgorszym scenariuszu: jedno
mało prawdopodobne założenie karze całą drogę; (3) **wybrane**: średni i maksymalny żal, z (1) i (2) jako kolumnami.

**Co oceniać.** (a) wiersze Odkrywania na jednym levelu: tanie, ale nie to, o co pytasz (czas całej drogi); (b) **wybrane**: uzupełnione drogi, bo to one decydują o
czasie levelowania, a wiersz da się uzupełnić jednym kliknięciem (Uzupełnij po jednym na archetyp).

**Scenariusze.** Stała lista wyprowadzana z ustawień bazowych (profil, mobs, polityka). `base`; `mob_hp_mult` 1,25 i 1,5; `pet_dmg_mult` 0,7 i 1,3;
`drain_dmg_mult` 0,7; inna liczba mobów (1 -> 2, 2 -> 1); dwa inne profile sprzętu; polityki „Bez Life Tapa" i „Reguła użytkownika" (każda o ile nie jest
bazową); „pesymistyczny" (HP 1,5, pet 0,7, Drain 0,7). Na bazie `average`, 1 mob, `BEST_1MOB`: 12 scenariuszy (2026-11-30: doszły dwa scenariusze kary za niską rangę czaru, `downrank_penalty_model` `partial` i `classic`, bo od nich zależy każdy build z Shadow Boltem r1 jako fillerem; razem 14).

## Co robi każda część

1. **Silnik** (`src/forever/robust.ts`): `summarizeRobustness` (żal, wygrane, najgorszy scenariusz, sortowanie) i `evaluateRobustness` (zadania
   `complete-final` dla każdej pary droga x scenariusz, wynik ważony wagą drogi).
2. **Scenariusze** (`src/forever/web/robust.ts`): `robustScenarios(settings, gear?)` rozwiązuje listę do `profile`, `mobs` i pełnych `params`
   (przez `paramsOf`), `ROBUST_QUICK` / `ROBUST_FULL` (sesje na komórkę).
3. **Interfejs** (`useDiscover.ts`, `DiscoverView.tsx`): `robust(budget)`, wynik związany z pokazanymi uzupełnieniami (znika, gdy się zmienią),
   przycisk, tabela „Odporność", rozwijana macierz, notka o szumie.
4. **Dokumentacja** i pełna weryfikacja.

## Zostawione budowniczemu

Układ tabel, dokładne teksty, nazwy testowych fixture'ów, podział na zadania. Budżety sesji (`ROBUST_QUICK` 6, `ROBUST_FULL` 16 sesji na komórkę) to moja
propozycja do skorygowania po pierwszym uruchomieniu.

## Ryzyka

- Koszt: droga x scenariusz x level x sesje (np. 6 dróg x 12 x 19 x 6 sesji = ok. 8 tys. sesji w trybie szybkim); w trybie pełnym około 2,7 razy więcej.
- Różnice poniżej około 1% to szum; interfejs mówi to wprost.
- Dwa zbliżone scenariusze mogą liczyć się podwójnie w średnim żalu (HP 1,25 i 1,5 nie są niezależne); to znana wada prostych siatek.
