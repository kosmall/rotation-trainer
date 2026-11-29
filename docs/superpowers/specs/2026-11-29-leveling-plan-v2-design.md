# Plan levelowania v2: czas z wagą XP i najlepsza cała droga

Data: 2026-11-29. Dotyczy zakładek Odkrywanie (Uzupełnij) i Moja postać.

## Po co

Cel narzędzia to najszybsze levelowanie postaci (35 -> 59, głównie questy z trasą RestedXP, czasem instancja). Dwie rzeczy w
wynikach są dziś nieprawdziwe:

1. **Każdy level waży tyle samo.** Droga talentów jest oceniana sumą 1/kills/h po levelach (średnia harmoniczna). Level 59 potrzebuje
   jednak 209 800 XP, a level 40 90 700, więc prędkość na późnych levelach decyduje o czasie levelowania wielokrotnie bardziej.
2. **Uzupełnij porównuje drogi tylko na oko.** Każdy zaznaczony wiersz ma własną kartę. Wiersze jednego Odkrywania to zwykle ten
   sam archetyp (np. 0/31/0 Demo, Imp i Voidwalker), więc „top N" nie pokazuje, czy inny archetyp ma krótszą całą drogę.

Wynik ma odpowiadać na pytanie: który build (archetyp) i jaka droga talentów dają najkrótszy łączny czas od mojego levelu do 59.

## Decyzje Twoje

- **Waga levelu = XP do następnego levelu** (wariant 1 z rozmowy). Zakładamy, że liczba zabitych mobów na level rośnie razem z XP
  potrzebnym na ten level, więc czas levelu ~ XP(L) / kills/h(L). Nie wymaga żadnych danych od Ciebie.
- Wagi z Twojej trasy (kille na level, wariant 3) są na później, ale kształt kodu ma to dopuszczać (waga jest tylko tablicą po levelach).
- Pracuję bez zatwierdzania po drodze („działaj"), więc wszystko poniżej poza pierwszym punktem to moje decyzje.

## Cele, nie-cele

Cele:
- Czas drogi = Σ po levelach `waga(L) / kills/h(L)`; wyświetlany jako **kills/h ważone XP** (średnia harmoniczna ważona), w tych samych
  jednostkach co dziś. Przy równych wagach wynik jest identyczny co do bitu z dotychczasowym.
- Uzupełnij, plan „Co dalej" i doradca respecu liczą tym samym celem i pokazują, którym.
- Odkrywanie zawsze zwraca najlepszy wiersz **każdego archetypu** (obok top N), a Uzupełnij ma przycisk „po jednym na archetyp".
- Tabela „Porównanie dróg": uzupełnione buildy posortowane po łącznym czasie drogi, z różnicą względem najlepszego.

Nie-cele: czas w minutach (brak XP za moba, brak XP z questów w modelu); wagi z trasy; zmiana celu samego Odkrywania (jeden level,
kills/h) ani tunera (decyzja per level, wagi nic w niej nie zmieniają); zmiana szukania talentów w Odkrywaniu poza wyborem finalistów.

Anty-cele: po cichu zmienić stare wyniki (zapisane uzupełnienia bez pola wagi czytamy jako „równe"); pokazać przewagę, której
szum symulacji nie uzasadnia (różnic między drogami nie opisuję jako istotnych, bo uzupełnienie nie przechowuje przedziałów).

## Ograniczenia i dane

- Tabela XP na level: `player_xp_for_level` z cmangos/mangos-classic (`sql/base/mangos.sql`), levele 1-59, np. 35 -> 67 100, 59 -> 209 800.
  Trafia do `src/forever/data/xp.json` z opisem źródła i `verify: true` (serwer Forever może mieć inne mnożniki; waga jest względna,
  więc stały mnożnik nie ma znaczenia, liczy się kształt).
- Silnik zostaje bez frameworka, deterministyczny, bez zmian dla wag równych. Dane wagi idą do workerów jako dana (`weighting: 'equal' | 'xp'`), nie funkcja.
- Język interfejsu polski, nazwy w kodzie angielskie, README po polsku.

## Podejścia

**Waga levelu.** (A) XP do następnego levelu, **wybrane**: proste, bez danych od gracza, dobre dla questów. (B) XP do levelu przez XP za
moba (grind): wymaga formuły XP za moba, a nasze moby w modelu nie mają zróżnicowania poziomów; odrzucone. (C) kille na level z trasy
gracza: najdokładniejsze, wymaga pracy gracza; zostaje jako rozszerzenie.

**Różnorodność wierszy.** (a) Wybierać archetypy tylko z `top` (20 wierszy): w praktyce to jeden archetyp, więc „po jednym" nic nie
daje; odrzucone. (b) Uzupełniać też znane buildy jako kandydatów: inne pytanie (porównanie z poradnikiem robi już Moja postać);
odrzucone. (c) **wybrane**: silnik Odkrywania dokłada do finalistów najlepszego kandydata każdego archetypu (z puli ze szukania, bez
nowych symulacji szukania, tylko długie przeliczenie finałowe) i zwraca je w osobnym polu `otherArchetypes`; `top` zostaje taki jak dziś (testy silnika wymagają dokładnie N wierszy).

**Archetyp** = zbiór drzewek z co najmniej 10 punktami (np. `demo`, `aff+demo`) plus pet i poświęcony pet (np. `demo | Imp | Voidwalker`).
Czysta funkcja `archetypeOf(row)` z `perTree` i `combo.pets`; nie jest zapisywana w wyniku, więc stare wyniki Odkrywania działają.
Co najwyżej 6 dodatkowych wierszy.

## Co robi każda część

1. **Dane i wagi** (`src/forever/xp.ts`, `data/xp.json`): `type Weighting = 'equal' | 'xp'`, `levelWeight(level, weighting)` (równa: 1;
   xp: `xpForNext(level) / 100000`; powyżej tabeli ostatnia wartość), `weightedHarmonicKph(kph, levels, weighting)`.
2. **Silnik uzupełniania** (`discover/complete.ts`): `CompleteCtx.weighting?` (domyślnie `'equal'`), koszt ścieżki `Σ w/kph`, średnie
   (`avgKph`, `greedyAvgKph`) ważone; `CompletedBuild.weighting?`. Zachłanny krok (wybór punktu na jednym levelu) bez zmian: waga
   jednego levelu nie zmienia wyboru na tym levelu. Poprawianie drogi lokalnym szukaniem używa kosztu ważonego.
3. **Moja postać** (`character.ts`, `CharacterView`, `useCharacter`): `CharacterInput.weighting?`, plan, porównanie z Twoim planem i
   doradca respecu (suma czasu ważona, wynik w kills/h ważonych); wybór „Waga levelów" (domyślnie XP) w widoku; klucz wyniku zawiera wagę.
4. **Archetypy w Odkrywaniu** (`discover/engine.ts`): `archetypeOf`, finaliści obejmują najlepszego z każdego archetypu, wynik dostaje pole
   `otherArchetypes` z najlepszym wierszem każdego archetypu spoza top N (rank rośnie dalej; `top` bez zmian, pole opcjonalne).
5. **Interfejs Odkrywania** (`DiscoverView`, `useDiscover`, `web/discover.ts`): wybór „Waga levelów", przycisk „Uzupełnij po jednym na
   archetyp (N)" (wiersze z `top` i `otherArchetypes`), tabela „Porównanie dróg" nad kartami, karty z informacją o wadze; zapisy bez pola wagi działają jak równe.
6. **Dokumentacja** (README, `docs/data-sources.md`) i pełna weryfikacja.

## Zostawione budowniczemu

Dokładne nazwy tekstów w UI, układ tabeli porównania, nazwy testowych buildów, kolejność zadań w planie. Testy: wagi równe dają
wyniki identyczne co do bitu z dotychczasowymi (istniejące testy bez zmian), tabela XP ma 59 poziomów i rośnie monotonicznie,
wagi XP przesuwają drogę w stronę późnych levelów w kontrolowanym przykładzie, archetyp z dwóch rzędów o tych samych drzewkach i
petach jest ten sam.

## Ryzyka

- Waga XP może nie zmienić zwycięzcy: wtedy wynik to „ta sama droga, inna liczba". To też odpowiedź.
- Dodatkowi finaliści wydłużają Odkrywanie o kilka długich przeliczeń (do 6 z 60+): zaniedbywalne.
- Pole `weighting` w zapisanych wynikach jest opcjonalne; brak = równe. Bez zmiany `SIM_VERSION` (szukanie na jednym levelu i wyniki
  przy wagach równych bez zmian).
