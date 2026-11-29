# Moja postać: co dalej i doradca respecu (design)

Status: czeka na akceptację użytkownika (29 listopada 2026). Podejście A wybrane w rozmowie.

## Intencja

Postać (level 35, levelowanie questami z trasą RestedXP) nie resetuje talentów co level. Chodzi o trzy pytania:
które punkty brać dalej, jaką rotację grać na kolejnych levelach i czy raz na jakiś czas respec daje decydujący
wzrost. Nowa zakładka **Moja postać** (`#/forever/character`) odpowiada na nie dla buildu gracza.

Dlaczego osobna zakładka i silnik: Odkrywanie odpowiada „jaki build jest najlepszy na levelu L", a Uzupełnij dokłada
punkty tylko do wyniku Odkrywania (stała rotacja i pet z kombinacji `Combo`). Build gracza, np. szablonowy z
poradnika albo własny z regułami po levelach, nie przechodzi przez żadne z nich. Pomiar sprzed poprawek: respec w
obrębie jednego archetypu dawał 0-2,7%, więc doradca ma często odpowiadać „nie opłaca się".

## Cele

- Zakładka wybiera własny build (domyślnie aktywny w „Własny build"). Level, liczba mobów, profil sprzętu (także
  „Mój sprzęt"), polityka Life Tapa, Spellstone i Eureka! są z paska ustawień.
- **Import z addonu.** Wklejony eksport wowsims (ten sam, który przyjmuje „Własny build") ustawia stan postaci jednym
  krokiem: talenty, level z gry i sprzęt. Talenty trafiają do własnego buildu o nazwie z eksportu (jak dziś, np.
  `Imię (demonology)`); gdy taki build już istnieje, odświeżane są tylko jego punkty, a rotacja, pet, reguły i reszta
  zostają, więc po każdym levelu wystarczy wkleić nowy eksport. Level z eksportu ustawia level w pasku ustawień,
  a po pobraniu itemów profil sprzętu przełącza się na „Mój sprzęt" (z widoczną notką).
- **Co dalej.** Punkty zajęte na levelu postaci to pierwsze `pointsAtLevel(level)` punktów buildu i zostają. Od nich
  do levelu 59 szukana jest najlepsza droga (zachłanna plus lokalne poprawianie, ta sama co w Uzupełnij; cel: Σ 1/kph
  każdego levelu z równą wagą). Gdy build ma mniej punktów niż level, brakujące są pokazane jako „wydaj teraz".
  Rotacja i pet buildu grają tak, jak je zdefiniował (genes, szablon, reguły po levelach); silnik ich nie zamienia.
  Na levelach drogi działa potem pomocnik rotacji po levelach (jak w Uzupełnij).
- **Plan gracza.** Gdy build ma więcej punktów niż wydane, ich kolejność jest „planem": wynik pokazuje średnie
  kills/h planu i znalezionej drogi na tych samych levelach oraz różnicę w %.
- **Ostrzeżenia o martwych punktach:** punkty już wydane w talentach bez modelowanego efektu (`unmodelled`) i takie
  punkty na znalezionej drodze (z dopiskiem, że mogą otwierać rząd).
- **Zapisz** tworzy nowy własny build (wydane punkty + droga + reguły rotacji); build gracza zostaje bez zmian.
- **Doradca respecu.** Na levelach X (bieżący i co 5 do 55) porównuje „zostaję na drodze" z „respec na X do wolnego
  optimum (ta sama rotacja i pet), potem najlepsza droga do 59": średnie kills/h na levelach X-59 i różnicę w %. Werdykt
  „opłaca się" tylko gdy różnica jest istotna (sparowana, 95%) i co najmniej równa progowi (parametr, domyślnie 5%).
  Pokazuje też, które talenty by się zmieniły. Cena respecu w golde jest poza modelem: gracz ocenia ją sam przez próg.
- Praca na puli workerów Odkrywania, z postępem, ETA i Przerwij; wyjście z zakładki przerywa.

## Nie-cele

- Czas do levelu z XP (osobny projekt), porównanie kilku buildów naraz, instancje i grupa, wybór peta i rotacji w samej
  zakładce (ustawia się je raz w „Własny build"; eksport z addonu ich nie niesie), analiza „talenty bez wpływu" na
  drodze (v1 oznacza tylko talenty `unmodelled`).
- Zmiana wyników Odkrywania i Uzupełnij. Zapamiętywanie wyniku między sesjami (trwały jest tylko zapisany build).

## Anty-cele (porażka, nawet jeśli działa)

- Wynik jakiegokolwiek wiersza Odkrywania lub Uzupełnij się zmienia (bez `play` silnik gra jak dziś).
- Build gracza zostaje nadpisany albo zmieniony przy liczeniu.
- Doradca mówi „respec" z szumu albo proponuje nielegalne talenty.
- Droga po cichu zamienia rotację albo peta gracza na inne.

## Ograniczenia (z projektu)

- `discover/complete.ts`: `kphAt` gra `comboVariant(combo)` z `buildRotation(combo.genes)`; `completeBuilds` dla każdego
  wiersza liczy `rotationChoices(combo, ...)` (zmiana fillera na Wrack, wariant bez CoE) i `CompletedBuild` niesie
  `combo`. Zadania `complete-*` nie niosą sprzętu gracza; profil `mine` działa dziś tylko w zwykłych zadaniach i
  w `tune-*` (przez `registerGearProfile`).
- Zadania idą przez `web/discover-client.ts` (`discoverPool`) i `web/discover-tasks.ts` (`runAnyTask`, prefiksy
  `complete-`, `tune-`). Wiersz Odkrywania ma `rank` (używany jako sól ziarna).
- `tune.ts` przyjmuje `CustomBuildData` i `gear`; `customVariant(build)` daje wariant z regułami po levelach.
- Build ma najwyżej 51 punktów; `pointsAtLevel(level)` to punkty na levelu. Droga: `path[i]` jest punktem na levelu
  `fromLevel + 1 + i`.
- Router: `FOREVER_VIEWS`, `FOREVER_VIEW_TITLES` (`src/ui/shell/router.ts`); stan, sprzęt i pula w `ForeverApp.tsx`.
- Teksty UI po polsku, kod i dokumenty techniczne jak reszta Forever. Brak nowych zależności.

## Podejścia

- **A. Uogólnić silnik uzupełniania: opcjonalny „wariant do zagrania" (wybrane).** Pełna droga, ta sama sprawdzona
  wyszukiwarka, szablony i reguły działają. Koszt: zmiana `complete.ts`, pilnowana testami, że wiersze bez wariantu
  grają jak dziś.
- B. Mały doradca „następne punkty" (każdy legalny punkt z patrzeniem w przód o kilka levelów). Odrzucone: nie widzi
  dalekich bramek rzędów i nie daje całej drogi.
- C. Build gracza jako wiersz Odkrywania. Odrzucone: wymaga genes, a build z poradnika ma szablon rotacji.

## Projekt

### 1. Silnik: gracz zamiast kombinacji (`discover/complete.ts`, `web/discover-tasks.ts`)

- `CompleteCtx.play?: BuildVariant`. Gdy jest ustawione, `kphAt` gra ten wariant bez `rotation` (jego genes, szablon,
  reguły i pet decydują na każdym levelu), a `combo` jest tylko etykietą i nigdy nie jest symulowane.
  `CompleteRowInput.play?` przechodzi do kontekstu wiersza. Wiersz z `play` ma jedną „rotację": `completeBuilds` nie
  woła dla niego `rotationChoices`. Reszta (zachłanna, poprawianie, finał, zachowanie wyniku zachłannego, gdy wygrywa)
  bez zmian.
- `CompleteCtx.gear?: GearTotals` (przez `CompleteBase`); `runCompleteTask` rejestruje je, gdy `profile === MY_GEAR`, i
  rzuca błąd `gear: ...` bez nich, jak `runTuneTask`. Zadania `respec-at` niosą sprzęt tak samo.
- Klucz pamięci podręcznej `kphAt` (level i rangi) wystarcza, bo reguły zależą od levelu.

### 2. Co dalej (`src/forever/character.ts`)

`characterPlan(input, run, progress)`; `input`: `build: CustomBuildData`, `level`, `profile`, `mobs`, `params`, `seed`,
`budget: 'full' | 'quick'`, `gear?`.

1. `prefix = picks.slice(0, pointsAtLevel(level))`; `fromLevel = 9 + prefix.length`; wariant = `customVariant` buildu z
   `picks = prefix`.
2. Jeden wiersz `completeBuilds` z `play` (`rank: 1`, etykieta nazwa buildu, `combo` z samymi petami, jego genes nigdy
   nie grają) daje `path`, `perLevel`, drogę zachłanną.
3. Plan gracza (gdy `build.picks.length > prefix.length`): jego kolejne punkty do 51 oceniane zadaniem `complete-final` z
   `path = picks.slice(prefix.length)`, na tych samych ziarnach finału; porównanie na wspólnych levelach.
4. Wynikowy build = `{ ...build, picks: [...prefix, ...path] }`, potem `tuneBuild` na levelach od levelu postaci do 59 dla
   liczby mobów z ustawień (reguły z `minMobs = maxMobs = mobs`). Zapis scala je z regułami buildu przez
   `applyTunedRules` ze scope'em tego zakresu i pulli, jak "Zastosuj" w pomocniku.
5. Ostrzeżenia: talenty `unmodelled` w `prefix` i na `path`.

Wynik: `CharacterPlan { fromLevel; level; path: { level; pick; kph; spendNow: boolean; unmodelled: boolean }[]; avgKph;
greedyAvgKph; plan?: { levels: number; avgKph: number; bestAvgKph: number }; tune?: TunePlan; result: CustomBuildData }`.

### 3. Doradca respecu (`src/forever/character.ts`)

Wymaga wyniku „Co dalej" (jego droga to „zostaję"). Zadanie `respec-at` (prefiks `respec-` w `runAnyTask`) na level
X ∈ {bieżący, 40, 45, 50, 55} (tylko ≥ bieżący i ≤ 58):

1. Rangi „zostaję" na X = `prefix` + pierwsze punkty drogi do X.
2. Wolne optimum: lokalne poszukiwanie startujące od tych rang (`randomMove`, `modelledKey`), ocena kandydatów na tanich
   sesjach tym samym wariantem (bez `required`: jeśli wyszukiwanie porzuci talent, od którego zależy pet, symulacja to
   odda w wyniku).
3. Od wolnego optimum droga zachłanna do 59.
4. Obie ramiona (zostaję, respec) oceniane na kolejnych ziarnach na levelach X-59: średnia harmoniczna kills/h i sparowana
   różnica sumy 1/kph po levelach na tych samych ziarnach (95%).

Wynik per X: `{ level; stayAvgKph; respecAvgKph; gainPct; significant; changes: { talent: string; from: number; to: number }[] }`.
Werdykt w UI: „opłaca się" gdy `significant && gainPct >= próg`; najlepszy X oznaczony.

### 4. Interfejs

- `#/forever/character`, tytuł „Moja postać", w `FOREVER_VIEWS` po `custom`. Ten widok nie używa przycisku „Uruchom" z
  paska ustawień (etykieta jak w innych widokach).
- `CharacterView.tsx` i `useCharacter.ts` (wzór: `useDiscover`/`useTune`): wybór buildu, podsumowanie (level, punkty
  wydane z punktów levelu, pulle, profil), zakres Pełne/Szybkie, Policz/Przerwij, postęp i ETA.
- Wynik „Co dalej": tabela `Level | Talent | Kills/h | Rotacja` (wiersze „wydaj teraz" wyróżnione, punkty bez efektu w
  modelu oznaczone), podsumowanie z porównaniem do planu gracza, drzewka talentów na levelu 59, **Zapisz** (nazwa
  `Plan od L{level}: {nazwa}` skrócona do 40 znaków i unikalna).
- Sekcja „Doradca respecu": pole progu (%), przycisk „Sprawdź respec", tabela po X z werdyktem i zmianami talentów.
- Sprzęt „Mój sprzęt" jest przekazywany do zadań (w Odkrywaniu nie jest).
- Pole importu z addonu (nad wyborem buildu): wkleja się JSON, przycisk „Importuj z addonu"; komunikaty (ile punktów,
  jaki level, że itemy się pobierają, błąd) i „Zrezygnuj z pobierania" jak w „Własny build". Kolejność punktów z
  eksportu jest kanoniczna (z góry drzewa), ale stan postaci to wszystkie zaimportowane punkty, więc dla zgodnego levelu
  prefiks obejmuje je wszystkie. Pet i rotację nowego buildu daje szablon speca z importu (Demonology: Succubus i Shadow
  Bolt); zmienia się je w „Własny build", a zakładka pokazuje je i linkuje tam.

## Testy

- Silnik: wiersz bez `play` daje identyczny wynik jak przed zmianą (istniejące zestawy Uzupełnij i nowy test porównujący
  ścieżkę z `play` wskazującym ten sam `comboVariant` i genes); `kphAt` z `play` równa się `runCell` tego wariantu
  (szablon, genes, reguła po levelu); `complete-*` z `profile: 'mine'` bez sprzętu rzuca, z nim działa; wiersz z `play`
  nie ma `switched` ani `noCurse`.
- `characterPlan`: build ze wszystkimi punktami do 51 daje drogę pustą bez błędu (poziom 59); prefix krótszy niż punkty
  levelu daje „wydaj teraz" dla brakujących; ten sam wynik dla tego samego ziarna; ścieżka legalna (`validatePicks`);
  porównanie z planem gracza tylko gdy plan istnieje; punkty `unmodelled` oznaczone.
- Respec: build, dla którego droga jest optymalna, daje „nie opłaca się"; budowany sztucznie zły build (np. punkty w
  martwych talentach) daje dodatni istotny zysk; X poniżej bieżącego levelu i powyżej 58 pominięte; deterministyczny.
- Import: eksport addonu tworzy build, ustawia level i (z wstrzykniętym pobieraniem) sprzęt i profil; ponowny import
  buildu o tej samej nazwie zmienia tylko punkty (rotacja, pet i reguły zostają); zły JSON i eksport innej klasy dają
  czytelny komunikat bez zmiany stanu; nieudane pobranie itemów zostawia poprzedni sprzęt.
- UI (jsdom): zakładka liczy z wstrzykniętą pulą, pokazuje tabelę i „wydaj teraz", Zapisz dodaje build z drogą i regułami
  bez zmiany buildu źródłowego, Przerwij zostawia stan nietknięty, wyjście z zakładki przerywa, brak własnych buildów
  daje komunikat.

## Moje wybory (do poprawy)

- Stan postaci z importu addonu (użytkownik: "mamy to działające"); build można też wybrać z własnych. Ponowny import
  odświeża tylko punkty istniejącego buildu o tej samej nazwie.
- Po pobraniu itemów z importu profil przełącza się na „Mój sprzęt" (zmienialny w pasku ustawień).
- Cel drogi bez XP (Σ 1/kph jak w Uzupełnij); XP to osobny projekt.
- Rotacja i pet gracza są nienaruszalne w drodze; pomocnik rotacji dopasowuje reguły po drodze, dla pulli z ustawień.
- Próg respecu w % (domyślnie 5), levele doradcy co 5 do 55, ta sama rotacja i pet po respecu.
- Wynik tylko w pamięci; trwały jest zapisany build.
- Martwe punkty w v1 tylko jako talenty `unmodelled`.
- Budżety Pełne/Szybkie jak w Odkrywaniu (uzupełnianie, pomocnik); doradca: wyszukiwanie 500 ocen na 6 sesjach i ocena
  końcowa na 40 sesjach (Szybkie: 150, 3, 20).

## Zostawione wykonawcy

- Układ i CSS zakładki (w stylu `fv-*`), wzór ETA, szczegóły ruchów lokalnego poszukiwania w doradcy respecu.
- Dokładny kształt `characterPlan` poza podanym wynikiem i nazwy pomocniczych typów.
- Jak policzyć sparowaną różnicę sumy 1/kph (wspólny helper z `duel.ts` albo lokalny).

## Ryzyka

- Czas: pełna droga dla jednego buildu to około minuty-dwóch na 4 rdzeniach (zachłanna 19 levelów × ~20 kandydatów ×
  10 sesji plus poprawianie); doradca dokłada kilkadziesiąt sekund na jeden X, równolegle.
- Wynik zależy od niepewnych założeń (HP mobów, gear): to jest ten sam ostrzeżony rachunek co w reszcie Forever; osobny
  projekt „odporność na założenia" ma to ograniczyć.
- Gdy build ma własne reguły rotacji, droga jest szukana z nimi, a pomocnik porównuje z rotacją buildu bez nich w
  dostrajanym zakresie (jak w zakładce Własny build); zysk planu może więc nieco różnić się od zysku całej drogi.
- Doradca przy bardzo krótkiej drodze (X blisko 59) ma mało levelów do uśrednienia i mały zysk bezwzględny.
