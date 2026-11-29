# Eksport planu: level -> punkt, rotacja i pet

Data: 2026-11-30. Dotyczy Odkrywania (karty kompletnych buildów) i Mojej postaci (plan „Co dalej").

## Po co

Wynik narzędzia ma trafić do gry: po każdym levelu trzeba wiedzieć, który talent wziąć, jaką rotacją grać i jakim demonem. Dziś ta informacja jest w tabeli
na ekranie i w zapisanym buildzie, ale nie da się jej wziąć w jednym kawałku (do notatnika, do rozmowy, do porównania po zmianie danych). Chodzi o plan jako
zwykły tekst (Markdown) i jako JSON, do skopiowania jednym kliknięciem.

## Decyzje (moje, bo pracuję bez zatwierdzania po drodze)

- Plan to czysta funkcja z kompletnego builda (`CompletedBuild`) albo planu Mojej postaci (`CharacterPlan`) do struktury `PlanExport`, a z niej do Markdownu i JSON-a.
- Interfejs: pod kartą kompletnego builda i pod planem „Co dalej" rozwijany blok „Plan jako tekst" z polem tylko do odczytu i przyciskiem **Kopiuj**
  (schowek, a gdy go nie ma, tekst zostaje zaznaczalny w polu). Bez pobierania pliku (wymagałoby API, którego testy nie mają, a kopiowanie wystarcza).
- Treść: tytuł, zakres leveli i średnia (z nazwą wagi), pet, rotacja i jej zmiany (zmiana fillera, bez Curse of the Elements, rotacja po levelach z tunera),
  talenty na levelu wyjściowym z rangami, potem tabela „Level, Talent (ranga), Kills/h, Rotacja od tego levelu". Nazwy talentów po angielsku jak w grze, nagłówki po polsku.

## Cele, nie-cele

Cele: czytelny, deterministyczny tekst (te same dane = ten sam tekst); JSON z tymi samymi danymi do dalszej obróbki.
Nie-cele: plik dla addonu (`addon:export` obejmuje tylko wbudowane buildy, a ścieżka addonu jest na sztywno); historia przebiegów i porównanie po zmianie danych
(osobna, duża rzecz: wymaga dopasowywania buildów między przebiegami, odłożona z uzasadnieniem w raporcie); pobieranie pliku.

## Co robi każda część

1. `src/forever/plan-export.ts`: `planOfCompleted(c)`, `planOfCharacter(plan, build)`, `planToMarkdown(p)`, `planToJson(p)`.
2. Interfejs: `PlanText` (mały komponent) w `src/ui/forever/`, użyty w `DiscoverView` (karta) i `CharacterView` (plan).
3. README.

## Ryzyka

Rangi liczone narastająco (talent z 5 rangami wzięty w trzech punktach drogi ma rangi 1/5, 2/5, 3/5 plus ranga wyjściowa): błąd w liczeniu rang to jedyne miejsce,
gdzie tekst może wprowadzić w błąd, więc jest pod testem.
