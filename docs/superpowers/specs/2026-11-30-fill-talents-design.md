# „Uzupełnij talenty symulacjami” w zakładce Własny build

Data: 2026-11-30. Dotyczy `src/ui/forever/` i cienkiej warstwy w `src/forever/web/`.

## Po co

Użytkownik układa własny build (np. do levelu 45) i chce jednym kliknięciem dostać resztę talentów do levelu 59 włącznie, dobraną symulacjami, tak jak robi to
zakładka Odkrywanie („Uzupełnij do 59”). Dziś trzeba przepisać build do „Moja postać” albo szukać od zera w Odkrywaniu. Punkty ułożone przez gracza mają zostać
nietknięte, a znaleziona droga ma się dopisać do tego samego buildu.

## Cele, nie-cele

Cele: przycisk „Uzupełnij talenty symulacjami” w „Własny build”; liczy najlepszą drogę od punktów już wydanych do levelu 59 na tym samym silniku uzupełniania
(zachłanna droga, poprawianie całej drogi, przeliczenie na świeżych sesjach), z rotacją, petem i regułami buildu zagranymi tak, jak je ustawił gracz; wynik jest
podglądem (tabela punktów, kills/h), a build zmienia się dopiero po „Dodaj do buildu”; postęp, ETA, „Przerwij”, błąd, wyjście z zakładki zatrzymuje liczenie.
Nie-cele: zmiana punktów gracza, dobieranie rotacji po levelach (jest osobny panel „Dopasuj rotację do levelów” niżej), punkt 51 (level 60, poza zakresem
symulatora), nowy silnik.

## Podejścia

1. **Nowy hook i nowa funkcja silnika.** Odrzucone: `characterPlan` już robi dokładnie to (uzupełnia drogę od wydanych punktów, gra build gracza, daje `result` z
   punktami gracza na początku); druga kopia rozjeżdżałaby się z nim.
2. **Zakładka „Moja postać” z linkiem.** Odrzucone: użytkownik prosił o przycisk w „Własny build”.
3. **Ten sam silnik co „Moja postać” (`characterPlan` przez `useCharacter`), osobna instancja hooka, panel obok talentów** (wybrane). Jedna nowa opcja żądania
   (`talentsOnly`: bez etapu tunera rotacji) i panel w stylu `TunePanel`.

## Projekt (moje decyzje)

- **Silnik/hook:** `CharacterRequest.talentsOnly?: boolean` pomija budżet `tune` (zostają etapy zachłanny, poprawianie, przeliczenie; plan gracza nie występuje, bo
  wszystkie punkty buildu są wydane). `characterKey` zawiera `talentsOnly`. Osobna instancja `useCharacter` w `ForeverApp` (stan „Moja postać” i panelu się nie
  mieszają); te same test hooki (`characterTuning`) działają w obu.
- **Helpery** (`src/forever/web/fill.ts`, bez Reacta): `FILL_TO_LEVEL = 59`; `fillLevel(picks)` = `picks.length + 9` (poziom, na którym gracz ma dokładnie te punkty);
  `canFill(picks)` = `picks.length < pointsAtLevel(59)` (50); `filledPicks(build, plan)` = punkty buildu + znaleziona droga, tylko gdy `plan.spent` jest dokładnie
  punktami buildu, wynik przechodzi `validatePicks` i ma najwyżej 51 punktów (inaczej `null`).
- **Panel** (`FillPanel.tsx`, sekcja `fv-panel` „Uzupełnij talenty symulacjami”, pod listą „Kolejność punktów”): opis („Zostają Twoje N punktów (do levelu L); symulacje dobierają
  punkty na levelach L+1–59. Rotacja, pet i reguły grają tak, jak ustawiłeś; profil, pulle i sprzęt z ustawień u góry.”), selecty „Waga levelów” (domyślnie XP, jak w „Moja
  postać”) i „Zakres” (Pełne/Szybkie), przycisk **Uzupełnij talenty symulacjami** (w trakcie: **Przerwij**), postęp w `role="status"`, błąd w `role="alert"`, „Przerwano. Build
  bez zmian.” Wynik tylko gdy `planFor === characterKey(request)`: zdanie „Średnio X kills/h na levelach a–59 (droga zachłanna: Y kills/h)”, ostrzeżenie o wydanych punktach bez
  efektu w modelu, tabela „Uzupełnione punkty” (level, talent, kills/h), drzewka na levelu 59 nie (są w sekcji Talenty po zastosowaniu), przyciski **Dodaj do buildu**
  i **Odrzuć**. Dodanie ustawia `picks` aktywnego buildu na `filledPicks(...)`, czyści wynik i pokazuje notatkę „Dodano N punktów (levele a–59)”.
- **Przypadki brzegowe:** build ma już ≥ 50 punktów: przycisk wyłączony z notatką „Build ma już punkty do levelu 59”; pusty build jest dozwolony (od levelu 10); zmiana
  buildu, ustawień albo sprzętu po policzeniu chowa wynik (klucz); zmiana buildu albo ustawień w trakcie liczenia przerywa je („Przerwano. Build bez zmian.”), bo
  wynik i tak byłby ukryty; status i błąd pokazuje tylko panel, który uruchomił liczenie (inny build go nie dziedziczy); wyjście z zakładki oraz przełączenie albo
  zmiana nazwy buildu przerywają liczenie.
- **Profil „mój sprzęt”:** sumy sprzętu (`gearTotals`) idą do żądania, tak jak w „Moja postać”.
- **Testy:** helpery (jednostkowe), panel (UI z inline poolem i małymi budżetami: wynik i dodanie, punkty gracza bez zmian, przerwanie, błąd, ≥ 50 punktów, pusty build,
  schowanie wyniku po zmianie buildu, brak zmiany buildu bez „Dodaj do buildu”).
- **Dokumentacja:** README (sekcja o „Własny build”).

## Moje decyzje (do sprawdzenia)

Podgląd + „Dodaj do buildu” zamiast automatycznego dopisania (spójne z „Dopasuj rotację”); bez „Cofnij” (punkty usuwa się jak dotąd, a „Odrzuć” nic nie zmienia);
domyślna waga XP; bez tunera rotacji w tym przycisku; ten sam silnik co „Moja postać”; panel pod listą punktów.

## Ryzyka

Pełne liczenie od pustego buildu (50 punktów) trwa najdłużej; „Szybkie” skraca. Poziom startowy `picks.length + 9` poniżej 10 (pusty build) jest używany tylko jako
początek drogi, symulowane są levele 10+.
