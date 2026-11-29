# Rotacja zmienna z levelem (design)

Status: czeka na akceptację użytkownika (28 listopada 2026). Podejście A wybrane w rozmowie.

## Intencja

Build ma dziś jedną rotację na cały zakres 10-59 (i jednego peta, poza `pet_rules` w znanych buildach).
Gracz może zmieniać rotację co level za darmo (talenty są lepkie, rotacja nie). Build dostaje więc
**harmonogram rotacji i peta po levelach**, a pomocnik sam dobiera rotację do talentów na każdym levelu.

Dlaczego (pomiary z 29 listopada 2026, silnik po poprawkach Agony i Voidwalkera, profil average, 1 mob, świeże
ziarna, wybór rotacji na kilku sesjach i potwierdzenie na 40 innych):

- **Znane buildy z szablonową rotacją** zyskują na przestrojeniu rotacji (zestaw DoT-ów, próg TTK, filler),
  bez respecu: DT_SS_WRACK_70 +5,6% (L45) i +4,3% (L55), AFF_DRAINTANK +7,2% i +3,4%, DEMO_PACT_R1 +4,8% i
  +6,3%, DEMO_FIRE +3,4% i +29,4%; wszystkie istotne.
- **Zwycięzca odkrywania L40** ("Agony, Corruption → Drain Life; DoTs if TTK ≥ 12 s; Shadow Bolt r2 when TTK ≤ 5 s",
  Succubus z poświęconym Voidwalkerem) nie zyskuje nic (0,0% na L41-59): jego rotacja jest już dobrana. Wcześniejsze
  pomiary (28 listopada: +3,5-7,4% na starym zwycięzcy) dotyczyły silnika sprzed poprawek i się nie powtarzają.
- Respec do wolnego optimum w obrębie tego samego archetypu: 0-2,7% (pomiar sprzed poprawek, nie powtarzany).

(Skrypty pomiarowe: scratchpad sesji, `exp-known.ts`, `exp-regret3.ts`.) To jeden zestaw ziaren i
placeholderowy sprzęt, więc to kierunek, nie dowód: pomocnik ma umieć powiedzieć „bez zmian". Wartość
funkcji leży więc głównie w buildach z poradników i własnych, nie w wynikach Odkrywania.

## Cele

- `BuildVariant.rules`: lista reguł po levelu `{ fromLevel?, toLevel?, minMobs?, maxMobs?, pet?, genes? }`;
  reguła niesie rotację z klocków (`genes`), peta (`pet`) albo oba.
- Symulacja i każdy widok (ranking, krzywa 10-59, porównanie, EP, Buildy, Rotacje) grają rotację i peta
  właściwe dla levelu i liczby mobów.
- Własne buildy: edytor reguł, zapis w localStorage, eksport i import JSON.
- Pomocnik **Dopasuj rotację do levelów**: dla talentów buildu proponuje reguły rotacji, z podglądem
  zysku, bez automatycznego zastosowania.
- **Uzupełnij** kończy tym pomocnikiem: zapisany kompletny build ma reguły, a tabela „Droga" pokazuje
  rotację i jej zmiany.

## Nie-cele

- Pomocnik nie dobiera peta, talentów, polityki Life Tapa ani Eureka! (reguła może nieść peta, ale tylko
  ręcznie; pomiar: zmiana peta 0% dla zwycięzcy).
- Wyszukiwarka Odkrywania zostaje bez zmian (jedna rotacja na wiersz).
- Znane buildy z `builds.json` nie dostają reguł (kopiują się do własnego buildu i tam się edytują).
- Brak XP, stylu levelowania, odporności na założenia (osobne projekty z listy).

## Anty-cele (porażka, nawet jeśli działa)

- Jakikolwiek wynik buildu bez reguł zmienia się (znane buildy, Odkrywanie, EP, sweep, testy).
- Plan zmienia rotację co level z zyskiem w granicach szumu (nie do zagrania w grze).
- Pomocnik „znajduje" zysk, który jest szumem wyboru najlepszego z wielu wariantów.

## Ograniczenia (z projektu)

- `fight.ts:134`: rotacja to `cfg.rotation ?? (variant.genes ? buildRotation(...) : undefined)`; potem
  `est = dataRotationCfg?.estimate ?? estimateOf(variant)` (linia 500) i `rotationFor(variant.rotation)`
  gdy brak danych (553). Level i `nMobs` są znane w `simulatePull`, więc to miejsce wyboru reguły.
- `demonsAt(build, level, mobs)` w `stats.ts` wybiera peta z `pet_rules` (pierwsza pasująca); jego
  testy (`tests/forever/pet-rules.test.ts`) porównują wczytane warianty przez `toEqual`, więc
  `builds.json` i pole `pet_rules` **zostają bez zmian**.
- `rotationSpec(v, p)` (diagram, eksport do addonu) nie zna levelu; wołają go `RotationsView`,
  `addon-export.ts`, `addon-vectors.ts`. Bez levelu ma zwracać rotację bazową jak dziś.
- Własny build: `CustomBuildData` + `parseBuild` + `loadCustom`, klucz `wow-forever-sim:custom:v1`
  (starsze wpisy bez reguł muszą się wczytywać).
- Pula workerów Odkrywania (`discover-client.ts`, `discover-tasks.ts`) przyjmuje kolejne rodzaje zadań.
- Pomiar kosztu: pełna siatka 384 wariantów × 8 sesji = 7,7 s na level na jednym rdzeniu.
- Teksty UI po polsku, kod i dokumenty techniczne jak reszta Forever.

## Podejścia

- **A. Reguły po levelu w buildzie, jak `pet_rules` (wybrane).** Jawne, edytowalne, eksportowalne,
  widoczne dla każdego widoku, bo wybór siedzi w symulacji. Build bez reguł gra jak dziś.
- B. Automatyczne dobieranie rotacji w trakcie symulacji (flaga „auto"). Odrzucone: wolne, ukryte,
  niemożliwe do zagrania w grze (nie ma listy zmian) ani do wyeksportowania.
- C. Osobny „plan" obok buildu. Odrzucone: widoki biorą build po id i planu by nie widziały; żeby
  działał, musiałby stać się buildem, czyli A z dodatkowym krokiem.

## Projekt

### 1. Model i wybór reguły

```ts
interface LevelRule { fromLevel?: number; toLevel?: number; minMobs?: number; maxMobs?: number; pet?: PetKind; genes?: RotationGenes }
BuildVariant.rules?: LevelRule[]   // nowe; pet_rules zostaje jak jest
```

- Reguła pasuje, gdy level i liczba mobów mieszczą się w jej granicach (brak granicy = bez limitu).
- Każde pole rozstrzyga się osobno: **pierwsza pasująca reguła, która to pole ustawia, wygrywa**; bez takiej
  reguły zostaje to, co ma build (`variant.genes` albo szablon dla rotacji; `pet`/`pet_rules` dla peta).
- `genesAt(v, level, mobs)` (nowa, czysta, np. w `rotation-genes.ts` albo `builds.ts`) zwraca genes z reguły
  albo `v.genes`. `demonsAt` czyta najpierw `rules` z polem `pet`, potem `pet_rules`; dla buildów bez
  `rules` wynik jest identyczny jak dziś.
- Reguły nie muszą być rozłączne. Edytor trzyma je posortowane po `fromLevel` i ostrzega o nakładaniu.

### 2. Symulacja

- `simulatePull`: `genes = genesAt(variant, level, nMobs)`; `dataRotationCfg = cfg.rotation ?? (genes ? buildRotation(genes, params) : undefined)`
  (kolejność: `nMobs` przed rotacją). Estymaty i reszta idą istniejącą drogą rotacji z danych.
- `rotationSpec(v, p, at?: { level: number; mobs?: number })`, `stepsOf`, `dataRotationOf` przyjmują opcjonalny
  `at`; bez niego zwracają rotację bazową (addon bez zmian).
- Jawne `cfg.rotation` (Odkrywanie, Uzupełnij) nadal wygrywa z regułami.

### 3. Własne buildy

- `CustomBuildData.rules?: LevelRule[]`, kopiowane przez `customVariant`; `variantFromJson` przyjmuje `rules`.
- `parseBuild`: reguła ważna, gdy levele to liczby całkowite 1-60 z `from ≤ to`, liczby mobów 1-3 z `min ≤ max`,
  `pet` znany, `genes` przechodzi `parseGenes`, a reguła ma `pet` lub `genes`. Nieważne reguły są pomijane
  (build się wczytuje), najwyżej 20 reguł. Klucz zapisu bez zmian.

### 4. Interfejs

- **Własny build**, sekcja „Rotacja i pet po levelach" pod „Rotacja": wiersze z polami Od levelu, Do levelu
  (puste = bez limitu), Pulle (każde / 1 mob / 2+ moby), Rotacja (bez zmiany / z klocków, te same kontrolki
  co `GeneControls`), Pet (bez zmiany / wybór); Dodaj i Usuń regułę; ostrzeżenie o nakładaniu.
- **Buildy / Rotacje**: `RotationFlow` i `LoadoutRows` dostają level i liczbę mobów z ustawień i pokazują
  rotację z tego levelu oraz listę „Zmiany po levelach" (jak `petRulesText`, z rotacją).
- Opisy reguł słowami (po polsku), np. „od levelu 45: Agony, Immolate → Drain Life".

### 5. Pomocnik „Dopasuj rotację do levelów" (`src/forever/tune.ts`)

Wejście: build z talentami (`picks`), zakres levelów (domyślnie level z ustawień do 59), pulle (ustawienia
/ 1 / 2 / oba), profil, parametry, sesje, ziarno.

- Levele po kolei, każdy zaczyna od rotacji wybranej na poprzednim (pierwszy od rotacji bazowej buildu).
- **Kandydaci** na level: sąsiedzi bieżącej rotacji (przełączenie jednego DoT-a, inny próg TTK, przełączenie
  Drain Soul, inny filler), 15-20 sztuk. Pierwszy level szablonowego buildu bez genes: pełna siatka
  (zestaw DoT-ów × próg TTK × filler) zamiast sąsiadów.
- **Dwa etapy na level.** Wybór: kandydaci na tanich sesjach (8, wspólne ziarna), bierzemy najlepszego.
  Potwierdzenie: ten kandydat i rotacja bieżąca na 40 **innych** ziarnach. Zmiana tylko, gdy sparowana
  różnica (`pairedDiff`) ma przedział 95% nad zerem **i** zysk ≥ `minGainPct` (domyślnie 1%). Po zmianie
  kolejna runda od nowej rotacji (maks. 3 rundy na level). Potwierdzenie na osobnych ziarnach usuwa
  obciążenie wyboru najlepszego z kilkunastu. (Zmierzone: sparowany przedział 95% to ±0,9 kills/h na 8
  sesjach i ±0,4 na 40, więc próg 1% jest osiągalny; przełączenie bez efektu, np. Drain Soul bez Soul
  Harvest, daje różnicę dokładnie 0.)
- **Kryterium akceptacji algorytmu:** na zwycięzcy L40 #1 wynik sąsiedztwa na L45/50/55/59 traci mniej niż
  1% do pełnej siatki 384 wariantów (zmierzonej na tych samych ziarnach). Jeśli traci więcej, wykonawca
  stosuje pełną siatkę na każdym levelu (7,7 s/level/rdzeń).
- **Wynik:** kolejne levele z tą samą rotacją sklejone w zakresy → reguły `{fromLevel, toLevel, genes, minMobs, maxMobs}`
  z liczbą mobów, dla której dopasowano. Ostatni zakres bez `toLevel`. Levele przed pierwszą zmianą zostają
  na rotacji bazowej.
- **Weryfikacja planu:** plan (reguły) i rotacja bazowa liczone na **świeżych ziarnach**; pokazane: kills/h
  na level, średnia harmoniczna, zysk %. Gdy żadna zmiana nie jest istotna: komunikat „bez zmian".
- **Podgląd:** tabela Level → rotacja (zmiany zaznaczone), zysk; przyciski Zastosuj (zastępuje reguły z
  rotacją w zakresie i dla tych samych pulli; reguła z petem i rotacją traci rotację, a pet zostaje) i Anuluj. Nic nie zmienia się bez Zastosuj.
- Wykonanie na puli workerów (nowe zadanie `tune-level`), z postępem, ETA i Przerwij; wyjście z widoku przerywa.

### 6. Uzupełnij

Po ścieżce (greedy + poprawianie) dochodzi etap „rotacja po levelach" na najlepszej ścieżce (Pełne: 8 sesji
na kandydata; Szybkie: 4). `CompletedBuild` dostaje `rules` i `tunedAvgKph`; tabela „Droga" ma kolumnę
Rotacja ze zmianami; `completedBuild()` zapisuje reguły w buildzie. Sama ścieżka talentów nadal liczona na
stałej rotacji znalezionego wiersza (zmiana to osobny projekt).

## Testy

- Build bez `rules` gra bit w bit jak dziś (wszystkie warianty, kilka leveli, 1 i 2 moby); `demonsAt` bez
  `rules` równe dotychczasowemu dla wszystkich znanych buildów.
- `genesAt`/pet: granice levelu i mobów, pierwsza pasująca per pole, pola niezależne, brak reguły = baza.
- Fight: build z regułą na level N gra `buildRotation(genes)` od N i rotację bazową przed N (ten sam wynik co
  `runCell` z jawnym `rotation`); `rotationSpec(v, p, at)` zwraca kroki z reguły; bez `at` bazowe.
- `parseBuild`/storage: round-trip z regułami; nieważne reguły pominięte; stare wpisy bez reguł.
- Pomocnik: zwraca „bez zmian", gdy rotacja bazowa jest optymalna (mały build testowy); sklejanie w zakresy;
  próg 1% i istotność; deterministyczny dla ziarna; kryterium akceptacji sąsiedztwo vs siatka (test
  pomiarowy, wolny, osobno oznaczony).
- Pula: zadanie `tune-level` zwraca wyniki w kolejności, abort przerywa.
- UI (jsdom): edytor dodaje/usuwa reguły i ostrzega o nakładaniu; podgląd pomocnika nie zmienia buildu
  przed Zastosuj; Uzupełnij zapisuje build z regułami; diagram pokazuje rotację z levelu ustawień.

## Moje wybory (do poprawy)

- `pet_rules` i `builds.json` bez zmian; nowa lista `rules` obok (testy `toEqual` na wczytanych wariantach).
- Pole po polu, pierwsza pasująca reguła (zgodne z dzisiejszym `pet_rules`).
- Próg pomocnika: istotność 95% **i** ≥1%; wynik z liczbą mobów, dla której liczono (reguły z `minMobs`/`maxMobs`).
- Podgląd i Zastosuj zamiast automatycznego zapisu; zastępowane są tylko reguły rotacji w zakresie.
- Wybór kandydatów na 8 sesjach, potwierdzenie na 40 innych; ocena całego planu na kolejnych, świeżych ziarnach.

## Zostawione wykonawcy

- Układ i CSS edytora reguł (w stylu `fv-*`), nazwy w UI, wzór ETA.
- Gdzie mieszka `genesAt` (bez cyklu importów).
- Sąsiedztwo czy pełna siatka na level, według kryterium akceptacji powyżej.
- Liczba sesji i rund w budżetach Pełne/Szybkie (domyślnie 8 + 40; Szybkie 4 + 20), byle czasy zbliżone do Odkrywania.

## Ryzyka

- Zysk zmierzony na jednym archetypie i placeholderowym sprzęcie; na innych buildach może być mniejszy.
- Dużo przełączeń rotacji jest trudne do zagrania; próg 1% i istotność mają ich liczbę trzymać niską.
- Szum wyboru najlepszego z wielu kandydatów: dlatego istotność na parach i ocena na świeżych ziarnach.
