> **Uwaga (29 XI 2026): rozdziały 1-7 są nieaktualne.** Pochodzą z 26 XI. Od tego czasu zmienił się model: HP i mana peta przenoszone między pullami, Soul Harvest, audyt symulatora (27-28 XI), rampa Bane of Agony, Voidwalker zmierzony w logach walki i Consume Shadows. Aktualne tabele są w sekcji na końcu; rozdziałów 6 i 7 (`forever:wrack-thresholds`) nie przeliczałem. Najważniejsze dzisiejsze wyniki (gear average, chyba że napisano inaczej):
>
> - **1 mob:** Wrack przeplatany z Drain Life (DW_DL, próg 60%) wygrywa z DT_SS dopiero od poziomu 50, o 0,6-4,1 kph (26 XI: na każdym poziomie, o 4-6 kph). Na 40-44 DT_SS wygrywa o 8-12 kph, na 46-48 o 1-3.
> - **2 i 3 moby:** DW_DL wyraźnie wygrywa dopiero na 56 (o 7 kph). Niżej lepszy jest DT_SS albo jest remis, a przy 3 mobach na 40-46 DT_SS prowadzi o 13-26 kph.
> - **Od którego poziomu wygrywa DW_DL przy 1 mobie w innych warunkach:** gear quest i good od 55, zdrowie mobów x1,5 od 45 (na 50 remis), x2 od 55, obrażenia mobów x1,5 od 50, przerwa przy 50% HP od 55.
> - **AFF_WRACK** przegrywa z DT_SS na 40, 50 i 55 o 11-24 kph, a na 45 i 59 są wyrównane. Z progiem 60% przegrywa na każdym sprawdzonym poziomie o 4-16 kph.
> - **DT_SS na 59:** Wrack bez progu obniża wynik (109,0 kph; z progiem 55-85% jest 119,2-122,5).

# Wrack: weryfikacja implementacji i porównanie AFF_WRACK z DT_SS

Data: 26 XI 2026. Tabele odtwarza `npm run forever:wrack-study` (120 sesji na komórkę, duele po 200 sesji, 95% CI z par).
Skróty: kph = zabicia na godzinę, TTK = średni czas zabicia moba, przerwy/h = przerwy na jedzenie/picie na godzinę.

## 1. Dane: źródła i stan modelu

| Co | Wowhead Forever (spell 1316697) | warcraft.wiki.gg / Blizzard | Model | Stan |
|---|---|---|---|---|
| Koszt, channel, ticki | 200 many, channel 6 s, tick co 1 s | to samo | 200, 6000 ms, 1000 ms | zgodne |
| Obrażenia na tick | "25 every 1 second" | wiki: 60 na tick (poziom 60); Blizzard: bazowo 36 → 86/s na 60, potem -30% | (36 + 2.5 x (lvl - 40)) x 0.7 = 25.2 na 40, 60.2 na 60 | zgodne (Wowhead pokazuje wartość dla 40) |
| Współczynnik SP | "SP mod: 0.2002" | Blizzard: 0.286, potem -30% | 0.286 x 0.7 = 0.2002 | zgodne. Wcześniej było to założenie, teraz potwierdzone. |
| Przyspieszenie DoT-ów | Effect #2: Dummy 100, skrypt serwerowy | Blizzard, hotfix 10 XI: "Wrack speeds up how often your periodic effects deal damage, not how long they last. Bane of Agony still lasts its full 24 seconds"; "the time it skips is kept after Wrack's channel ends" | do 26 XI: stała liczba ticków (DoT kończył się wcześniej) | **BŁĄD, poprawiony** |
| Które DoT-y | - | Siphon Life, Corruption, Bane of Agony | te trzy | zgodne |
| Soul Siphon | - | +4% na rangę za każdy efekt (Corruption/Siphon/Agony), max 36%, działa na Wrack | tak, bez liczenia samego Wracka | zgodne |
| Improved Drains | - | "no longer increases Wrack damage" | nie działa na Wrack | zgodne |
| Kryty | "Periodic Can Crit" | Pandemic obejmuje Wrack | kryty z Pandemic | zgodne |
| Nightfall, Fel Concentration | - | wiki: obie działają na Wrack | obie działają | zgodne |

### Poprawka (commit `fix(forever): Wrack speeds up DoT ticks without shortening them`)

- DoT ma teraz czas wygaśnięcia w czasie zegarowym (`expiresAt`). Wrack skraca odstęp między tickami o połowę, więc w tym samym czasie trwania DoT dostaje dodatkowe ticki.
- Czas "przeskoczony" przez Wracka zostaje zachowany po końcu channela, jak w przykładzie Blizzarda: 1 s Wracka w trakcie 3-sekundowego ticka Corruption daje następny tick za 1 s, a nie za 2.
- Tick wypadający po wygaśnięciu przepada.
- Rampa Bane of Agony (0.5/1/1.5) liczy się według upływu czasu trwania, a nie numeru ticka.
- Testy: `tests/forever/wrack.test.ts`. Sprawdzają liczby z Wowhead, brak ticków po końcu DoT-a, dodatkowe ticki pod Wrackiem, odstęp 1.5 s między tickami Corruption w trakcie channela i zachowanie przeskoczonego czasu. Test na dodatkowe ticki nie przechodzi na starym kodzie.

### Ile ten błąd faktycznie kosztował

Mniej, niż się wydawało. Przy domyślnym HP mobów walka trwa ok. 18 s, a DoT-y trwają 18–30 s. Mob ginie, zanim DoT dobiegnie końca, więc także w starym modelu przyspieszone ticki trafiały przed śmiercią moba.

| AFF_WRACK, average, 1 mob | stary model | nowy model |
|---|---:|---:|
| HP moba x1, poziom 50 | 110.8 kph, TTK 18.3 s | 110.7 kph, TTK 18.6 s |
| HP moba x2, poziom 50 | 36.8 kph, TTK 44.5 s | **58.2 kph, TTK 33.8 s** |
| HP moba x2, poziom 55 | 39.7 kph | **62.9 kph** |
| HP moba x3, poziom 50 | 29.8 kph | 20.3 kph |

Przy HP x3 wynik spada z innego powodu. Więcej obrażeń z DoT-ów daje więcej zagrożenia, mob częściej przechodzi z voidwalkera na gracza (1.95 vs 1.34 przełączeń na zabicie) i gracz ginie 19 razy na godzinę zamiast 11. To skrajny scenariusz.

**Wniosek:** to nie błąd w Wracku sprawiał, że AFF_WRACK przegrywał z DT_SS. Przyczyny są inne (rozdział 2).

## 2. Dlaczego AFF_WRACK przegrywa z DT_SS

Rozdzieliłem talenty od fillera za pomocą wariantów testowych:

- **W_DL**: talenty AFF_WRACK, ale punkt z Wracka idzie w Improved Health Funnel (niemodelowany, bez efektu); filler Drain Life.
- **DW_WRACK / DW_DL**: talenty DT_SS w innej kolejności. Amplify Curse i Malevolence idą przed Unholy Power i Demonic Energies, dzięki czemu Wrack jest od poziomu 40. Filler to odpowiednio Wrack zawsze albo Wrack na 1 moba i Drain Life na kilka.

1 mob, average, domyślne parametry:

| build | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 91.0 (25.0 s, 22/h) | 111.3 (19.2, 30) | 110.7 (18.6, 28) | 114.0 (17.6, 27) | 112.1 (17.6, 22) |
| W_DL | 106.8 (23.1, 12) | 113.1 (22.4, 9) | 117.4 (21.3, 7) | 121.6 (21.2, 2) | 119.1 (21.6, 2) |
| DT_SS | 116.7 (22.9, 0) | 116.5 (22.9, 0) | 123.4 (21.2, 0) | 126.2 (20.5, 0) | 115.4 (16.9, 23) |
| DW_WRACK | 105.4 (20.8, 21) | 119.7 (18.4, 24) | 119.6 (17.6, 24) | 121.1 (16.6, 24) | 115.4 (16.9, 23) |

Trzy przyczyny:

1. **Samowystarczalność.** Drain Life leczy, a Life Tap zamienia HP na manę. Przy Drain Life ta pętla domyka się prawie bez strat:
   - DT_SS na poziomie 50: netto ok. 100 many na zabicie i zero przerw.
   - Wrack nie leczy, więc HP zjedzone przez Life Tapa trzeba odzyskać jedzeniem: ok. 730 many netto na zabicie i 22–30 przerw na godzinę po ok. 5.5 s.
   - Obrażenia od moba prawie nie mają znaczenia, bo voidwalker tankuje. `mob_dmg_mult` 0.5 i 1.5 zmienia wynik o 1–6 kph.
2. **Szybkość.** Wrack jako filler skraca TTK o 2–4 s (9–19%). To nie wystarcza, żeby pokryć przerwy.
3. **Talenty.** Talenty AFF_WRACK są słabsze: W_DL przegrywa z DT_SS o 5–10 kph przy tym samym fillerze. DT_SS ma od 40 Suppression, Improved Life Tap, Unholy Power i Demonic Energies, a AFF_WRACK zamiast nich bierze Soul Harvest, Curse of Exhaustion i wcześniej Fel Concentration i Nightfall.

### Punkt w Wracka w DT_SS (pytanie z początku rozmowy)

DT_SS bierze Wracka jako 50. punkt, czyli dopiero na poziomie 59. Rotacja "drain_life" używa Wracka na pullach z jednym mobem, a bez progu HP to obniża wynik. Duel DT_SS z DT_SS bez Wracka (1 mob, average, 300 sesji):

| poziom | DT_SS | bez Wracka | różnica |
|---|---:|---:|---:|
| 58 | 113.9 | 126.0 | -11.5 (CI -12.4..-10.6) |
| 59 | 114.8 | 124.6 | -9.5 |
| 60 | 115.0 | 123.9 | -8.6 |

Na 2 moby różnicy nie ma. Z progiem `wrack_min_hp_pct` (rozdział 3) ten punkt zaczyna się opłacać: DT_SS na 58 ma wtedy 127.7 kph.

## 3. Kiedy Wrack jako filler wypada lepiej

### Nowa opcja rotacji: `wrack_min_hp_pct`

Wrack jest używany, tylko gdy HP gracza jest powyżej progu. Poniżej progu fillerem jest Drain Life, które leczy, więc Life Tap dalej opłaca rzucanie. Wartość 0, czyli domyślna, oznacza dotychczasowe zachowanie (Wrack zawsze). Opcja jest też w specyfikacji rotacji dla addonu, jako warunek `hp_pct_above`.

Wpływ progu, 1 mob, average:

| build / próg | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| DT_SS (bez Wracka do 58) | 116.7 | 116.5 | 123.4 | 126.2 | 115.4 → 127.3 z progiem 0.55–0.7 |
| DW_WRACK, próg 0 | 105.4 | 119.7 | 119.6 | 121.1 | 115.4 |
| DW_WRACK, próg 0.4 | 117.9 | 121.2 | 127.9 | 129.5 | 123.4 |
| DW_WRACK, próg 0.55 | 120.8 | 120.9 | **129.8** | **132.2** | 127.3 |
| DW_WRACK, próg 0.7 | **121.6** | **122.3** | 128.7 | 131.4 | 127.3 |
| DW_WRACK, próg 0.85 | 119.3 | 118.3 | 124.1 | 125.3 | 125.5 |
| AFF_WRACK, próg 0.7 | 106.4 | 114.3 | 118.5 | 124.3 | 121.6 |

Najlepszy zakres to **0.55–0.7**. Wrack daje wtedy krótsze TTK, a Drain Life utrzymuje HP, więc przerw jest prawie zero.

### Sparowane duele: DT_SS (a) vs DW_DL (b), próg 0.6 dla obu

Wynik ujemny oznacza, że lepszy jest Wrack z progiem (DW_DL). Na 58 oba buildy mają te same talenty, więc wynik jest identyczny.

| scenariusz | 40 | 45 | 50 | 55 | uwagi |
|---|---:|---:|---:|---:|---|
| average, 1 mob | -4.0 | -4.1 (44) | -5.9 | -5.9 (54) | wygrywa Wrack na każdym poziomie 40–56 |
| quest, 1 mob | -2.2 | -3.9 | -3.0 | -3.7 | mniejszy zysk przy słabym gearze |
| good, 1 mob | -5.0 | -7.2 | -7.5 | -7.9 | Wrack skaluje się z SP dwa razy lepiej niż Drain Life (0.2 vs 0.1 na tick) |
| HP moba x1.5 | -6.2 | -7.8 | -6.7 | -7.2 | dłuższa walka daje więcej ticków DoT-ów pod Wrackiem |
| HP moba x2 | -1.4 | -2.9 | ~0 | -3.4 | wraca problem many i przerw |
| obrażenia moba x1.5 | -4.0 | -4.3 | -5.0 | -5.2 | bez zmian |
| przerwa przy 50% HP | -2.3 | -4.5 | -4.6 | -3.9 | wciąż wygrywa |
| average, 2 moby | -1.4 | -0.8 (44) | +1.1 | -0.1 (54) | remis: na 2+ moby DW_DL i tak używa Drain Life |
| average, 3 moby | **+26.0** | **+21.7** (44) | +1.1 | -0.1 (54) | DW_DL przegrywa na 40–45, bo odkłada Unholy Power (pet tankuje 3 moby) |

Wrack bez progu i bez Drain Life na kilka mobów (DW_WRACK) na 2–3 mobach przegrywa za każdym razem, o 30–75 kph.

### Odpowiedź w skrócie

Wrack jako filler wygrywa, gdy spełnione są trzy warunki:

1. Pull z **jednym mobem**.
2. Wrack jest **przeplatany z Drain Life** według HP (`wrack_min_hp_pct` ok. 0.6). Sam Wrack przegrywa przez przerwy na jedzenie.
3. Talenty mają **Suppression i Improved Life Tap od 40**, jak w DT_SS. Wrack trzeba wtedy wziąć zamiast wczesnych punktów w Demonology.

Zysk to +4–6 kph na average, +7–8 kph na good gear i +6–8 kph przy grubszych mobach. Na pule z 3 mobami na poziomach 40–45 lepszy jest DT_SS, bo wcześnie ma Unholy Power. Od 46 oba warianty wychodzą na to samo.

Build AFF_WRACK w obecnej postaci nie wygrywa z DT_SS w żadnym sprawdzonym scenariuszu, także z progiem HP. Ogranicza go zestaw talentów.

## 4. Ograniczenia

- Model przerw: przerwa jest tylko poniżej 30% HP (`break_hp_pct`), a wtedy gracz je i pije do pełna. Jeśli w praktyce pije się częściej, Wrack bez progu wypada jeszcze gorzej.
- Tick, który wypada po wygaśnięciu DoT-a, przepada. W Classic tak było, ale dla Forever nie jest to potwierdzone.
- Kolejność talentów w DW (Wrack na 40 zamiast Unholy Power) to propozycja testowa. Nie jest dodana do `builds.json`.
- Rampa Agony 0.5/1/1.5 nadal jest niepotwierdzona dla Forever.

## 5. Build DT_SS_WRACK_70 (dodany 26 XI jako DT_SS_WRACK)

Build ma talenty DT_SS w kolejności z Wrackiem na 40. Amplify Curse i Malevolence idą przed Unholy Power i Demonic Energies, a na 60 talenty są takie same jak w DT_SS.

Rotacja to Affliction. Filler to Wrack, dopóki HP gracza jest powyżej 70% (pole buildu `wrack_min_hp_pct: 0.7`, które nadpisuje parametr). Poniżej tego progu filler to Drain Life. Reguła działa przy każdej liczbie mobów.

Na pullach z kilkoma mobami wariant z Wrackiem od progu 70% wypadł lepiej niż wariant "Wrack tylko na 1 moba". Przy 2 mobach i progu 0.7: poziom 50 to 145.2 vs 139.5 kph, poziom 55 to 148.2 vs 141.6.

Sparowane duele z DT_SS (domyślne parametry, 200 sesji, seed 7). Wynik ujemny oznacza, że DT_SS_WRACK_70 jest lepszy.

| poziom | 1 mob | 2 moby | 3 moby |
|---:|---:|---:|---:|
| 40 | -4.9 | -1.1 | +22.1 |
| 42 | -5.5 | -5.2 | +16.3 |
| 44 | -5.6 | -3.7 | +16.9 |
| 46 | -4.7 | -4.6 | -4.1 |
| 48 | -3.7 | -2.1 | -1.7 |
| 50 | -5.3 | -4.5 | -4.5 |
| 52 | -7.5 | -7.9 | -7.8 |
| 54 | -5.1 | -6.2 | -6.3 |
| 56 | -3.9 | -4.7 | -6.1 |
| 58 | -13.9 | ~0 | +1.6 |
| 60 | -9.9 | +1.3 | +4.5 |

Na pullach z 3 mobami na poziomach 40–45 lepszy jest DT_SS, bo ma Unholy Power od 40 (voidwalker tankuje 3 moby).

Na poziomach 58–60 DT_SS na pojedynczym mobie używa Wracka bez progu HP, stąd duża różnica na 1 moba.

W addonie próg jest warunkiem `hp_pct_above` 70, czyli "HP powyżej 70%". Przy dokładnie 70% wybierany jest Drain Life.

## 6. Próg HP dla Wracka: 40–90% co 10 p.p.

Wszystkie warianty mają talenty DT_SS_WRACK_70 (order `DT_SS_WRACK`). Wrack jest fillerem, gdy HP gracza jest powyżej progu, a przy HP równym progowi lub niższym fillerem jest Drain Life, przy każdej liczbie mobów. Dla porównania w tabelach jest DT_SS.

Każda komórka to kills/h (TTK, przerwy na godzinę), 200 sesji na komórkę. Pogrubiony jest najlepszy wynik w kolumnie. Tabele odtwarza `npm run forever:wrack-thresholds`.

### 1 mob, gear average

| wariant | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| DT_SS | 116.6 (22.9 s, 0/h) | 116.4 (22.9 s, 0/h) | 123.3 (21.2 s, 0/h) | 126.2 (20.5 s, 0/h) | 115.0 (17.0 s, 23/h) |
| Wrack > 40% HP | 117.9 (20.7 s, 10/h) | 121.2 (20.9 s, 6/h) | 127.9 (18.9 s, 8/h) | 129.5 (18.6 s, 6/h) | 123.2 (18.3 s, 13/h) |
| Wrack > 50% HP | 120.3 (21.7 s, 1/h) | 121.1 (21.7 s, 0/h) | **129.8 (19.7 s, 0/h)** | **132.1 (19.2 s, 0/h)** | 126.5 (19.2 s, 5/h) |
| Wrack > 60% HP | 120.7 (21.8 s, 0/h) | 120.9 (21.8 s, 0/h) | 129.2 (19.9 s, 0/h) | 131.8 (19.3 s, 0/h) | **127.4 (19.6 s, 3/h)** |
| Wrack > 70% HP | **121.5 (21.6 s, 0/h)** | **122.2 (21.4 s, 0/h)** | 128.6 (20.0 s, 0/h) | 131.3 (19.4 s, 0/h) | 127.2 (19.9 s, 2/h) |
| Wrack > 80% HP | 119.3 (22.2 s, 0/h) | 118.3 (22.4 s, 0/h) | 124.0 (21.0 s, 0/h) | 125.3 (20.7 s, 0/h) | 125.6 (20.6 s, 0/h) |
| Wrack > 90% HP | 119.1 (22.2 s, 0/h) | 118.2 (22.5 s, 0/h) | 124.0 (21.0 s, 0/h) | 125.3 (20.7 s, 0/h) | 125.5 (20.6 s, 0/h) |

### 2 moby, gear average

| wariant | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| DT_SS | 133.2 (23.0 s, 0/h) | 130.8 (23.5 s, 0/h) | 140.7 (21.6 s, 0/h) | 142.2 (21.3 s, 0/h) | 139.5 (21.5 s, 1/h) |
| Wrack > 40% HP | 122.5 (22.1 s, 12/h) | 134.5 (21.9 s, 6/h) | 143.4 (20.1 s, 6/h) | 147.7 (19.7 s, 4/h) | 130.0 (19.9 s, 13/h) |
| Wrack > 50% HP | 128.9 (22.6 s, 5/h) | 134.4 (22.7 s, 0/h) | **146.0 (20.6 s, 0/h)** | **149.5 (20.1 s, 0/h)** | 135.2 (20.3 s, 9/h) |
| Wrack > 60% HP | 132.9 (22.7 s, 1/h) | 134.5 (22.8 s, 0/h) | 145.8 (20.7 s, 0/h) | 149.2 (20.1 s, 0/h) | 138.2 (20.6 s, 5/h) |
| Wrack > 70% HP | 134.4 (22.6 s, 1/h) | **135.4 (22.6 s, 0/h)** | 145.2 (20.8 s, 0/h) | 148.3 (20.3 s, 0/h) | **140.5 (20.8 s, 3/h)** |
| Wrack > 80% HP | **135.1 (22.6 s, 0/h)** | 132.5 (23.2 s, 0/h) | 140.8 (21.6 s, 0/h) | 142.1 (21.3 s, 0/h) | 140.4 (21.3 s, 1/h) |
| Wrack > 90% HP | 135.0 (22.7 s, 0/h) | 132.5 (23.2 s, 0/h) | 140.8 (21.6 s, 0/h) | 142.1 (21.3 s, 0/h) | 140.4 (21.3 s, 1/h) |

### 3 moby, gear average

| wariant | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| DT_SS | **135.2 (23.4 s, 1/h)** | **136.8 (23.7 s, 0/h)** | 147.4 (21.8 s, 0/h) | 148.4 (21.5 s, 0/h) | 144.1 (21.8 s, 1/h) |
| Wrack > 40% HP | 103.9 (22.7 s, 9/h) | 122.5 (21.3 s, 15/h) | 148.5 (20.7 s, 3/h) | 153.7 (20.1 s, 4/h) | 120.5 (21.7 s, 10/h) |
| Wrack > 50% HP | 107.8 (22.6 s, 10/h) | 121.3 (21.7 s, 14/h) | 152.2 (20.9 s, 0/h) | **156.1 (20.4 s, 0/h)** | 130.7 (21.4 s, 7/h) |
| Wrack > 60% HP | 111.3 (22.7 s, 9/h) | 119.8 (22.3 s, 11/h) | **152.3 (21.0 s, 0/h)** | 155.8 (20.4 s, 0/h) | 138.2 (21.3 s, 5/h) |
| Wrack > 70% HP | 113.1 (23.0 s, 6/h) | 120.1 (22.9 s, 8/h) | 151.8 (21.0 s, 0/h) | 154.9 (20.6 s, 0/h) | 142.4 (21.4 s, 3/h) |
| Wrack > 80% HP | 111.9 (23.5 s, 4/h) | 115.2 (24.0 s, 5/h) | 147.3 (21.8 s, 0/h) | 148.1 (21.6 s, 0/h) | 144.5 (21.7 s, 1/h) |
| Wrack > 90% HP | 112.1 (23.5 s, 4/h) | 114.1 (24.0 s, 5/h) | 147.3 (21.8 s, 0/h) | 148.1 (21.6 s, 0/h) | **144.5 (21.7 s, 1/h)** |

### 1 mob, gear quest

| wariant | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| DT_SS | 111.4 (24.3 s, 0/h) | 105.8 (26.0 s, 0/h) | 116.5 (22.9 s, 0/h) | 116.5 (22.9 s, 0/h) | 98.5 (20.8 s, 23/h) |
| Wrack > 40% HP | 104.0 (23.9 s, 13/h) | **110.9 (23.1 s, 11/h)** | 115.9 (21.7 s, 8/h) | 117.2 (21.2 s, 9/h) | 108.1 (21.1 s, 17/h) |
| Wrack > 50% HP | 111.2 (23.7 s, 4/h) | 109.6 (24.7 s, 1/h) | 118.0 (22.3 s, 1/h) | **120.7 (21.8 s, 0/h)** | 110.2 (22.0 s, 11/h) |
| Wrack > 60% HP | 113.6 (23.6 s, 1/h) | 109.7 (24.8 s, 0/h) | 119.5 (22.1 s, 0/h) | 120.3 (21.9 s, 0/h) | 112.4 (22.6 s, 6/h) |
| Wrack > 70% HP | **114.6 (23.4 s, 0/h)** | 110.0 (24.7 s, 0/h) | **119.9 (22.0 s, 0/h)** | 120.0 (22.0 s, 0/h) | 113.9 (22.8 s, 3/h) |
| Wrack > 80% HP | 113.3 (23.8 s, 0/h) | 108.0 (25.3 s, 0/h) | 117.2 (22.7 s, 0/h) | 117.4 (22.7 s, 0/h) | 114.4 (23.3 s, 1/h) |
| Wrack > 90% HP | 113.2 (23.8 s, 0/h) | 107.4 (25.5 s, 0/h) | 117.2 (22.7 s, 0/h) | 117.4 (22.7 s, 0/h) | **114.5 (23.2 s, 1/h)** |

### 1 mob, gear good

| wariant | 40 | 45 | 50 | 55 | 59 |
|---|---:|---:|---:|---:|---:|
| DT_SS | 123.2 (21.2 s, 0/h) | 124.1 (21.0 s, 0/h) | 133.0 (19.1 s, 0/h) | 134.7 (18.7 s, 0/h) | 126.6 (14.8 s, 21/h) |
| Wrack > 40% HP | 126.5 (19.3 s, 6/h) | 130.8 (18.9 s, 4/h) | 139.0 (17.1 s, 5/h) | 140.9 (17.0 s, 3/h) | 136.1 (16.7 s, 7/h) |
| Wrack > 50% HP | 128.3 (20.0 s, 0/h) | 131.2 (19.4 s, 0/h) | 140.3 (17.6 s, 0/h) | 142.5 (17.2 s, 0/h) | 139.0 (17.5 s, 2/h) |
| Wrack > 60% HP | 128.2 (20.1 s, 0/h) | **131.3 (19.4 s, 0/h)** | **140.5 (17.6 s, 0/h)** | 142.5 (17.3 s, 0/h) | 139.6 (17.6 s, 1/h) |
| Wrack > 70% HP | **129.3 (19.8 s, 0/h)** | 131.0 (19.5 s, 0/h) | 139.9 (17.7 s, 0/h) | **142.8 (17.2 s, 0/h)** | **140.1 (17.6 s, 0/h)** |
| Wrack > 80% HP | 125.6 (20.7 s, 0/h) | 129.0 (19.9 s, 0/h) | 134.0 (18.9 s, 0/h) | 139.2 (17.9 s, 0/h) | 135.9 (18.5 s, 0/h) |
| Wrack > 90% HP | 125.5 (20.7 s, 0/h) | 126.8 (20.4 s, 0/h) | 133.6 (18.9 s, 0/h) | 138.1 (18.1 s, 0/h) | 135.8 (18.5 s, 0/h) |


### Wnioski z progów

- **Najlepszy zakres to 50–70%.** Wyniki w tym przedziale różnią się zwykle o 1–2 kph, czyli mniej więcej tyle, ile wynosi rozrzut symulacji.
  - Poziomy 40–45 (najlepszy próg): 1 mob z gearem average 70%; quest 70% na 40 i 40% na 45; good 70% na 40 i 60% na 45; 2 moby 80% na 40 i 70% na 45.
  - Poziomy 50–55: najczęściej wygrywa 50–60%.
  - Poziom 59: wygrywa 60–90%, ale różnice są małe.
  - Próg 70% (DT_SS_WRACK_70) to dobry wybór "na wszystko". Nigdzie nie traci więcej niż ok. 2 kph do najlepszego progu.
- **40% to za nisko.** Wraca problem przerw na jedzenie (6–17 na godzinę), bo po Life Tapie HP nie zdąży się odbudować. Na 2–3 moby na poziomach 40 i 59 traci 10–24 kph do najlepszego progu.
- **80% i 90% dają prawie to samo.** Po pierwszych Life Tapach HP rzadko wraca powyżej 80%, więc Wrack wchodzi głównie na początku walki. Wynik zbliża się do czystego Drain Life (DT_SS), z niewielkim zyskiem z szybszego startu.
- **3 moby na 40–45:** każdy próg przegrywa z DT_SS o 14–31 kph. Przyczyną są talenty (Unholy Power dopiero po Wracku), a nie próg.
- **Gear:** z gearem good zysk z Wracka jest największy (+5 do +13 kph przy 50–70%). Z gearem quest jest mały, a na poziomie 40 przy progu 40% Wrack przegrywa z DT_SS (104.0 vs 111.4).

## 7. DT_SS_WRACK_50 vs DT_SS_WRACK_70

Oba buildy mają tę samą kolejność talentów (order `DT_SS_WRACK`) i różnią się tylko progiem HP dla Wracka: 50% albo 70%. Poniżej Drain Life.

Sparowane duele (200 sesji, seed 7). Wynik dodatni oznacza, że lepszy jest próg 70%, a ujemny, że 50%.

| poziom | 1 mob | 2 moby | 3 moby |
|---:|---:|---:|---:|
| 40 | +1.2 | +5.2 | +5.1 |
| 42 | +0.9 | +1.1 | +1.3 |
| 44 | +1.5 | +1.1 | +2.6 |
| 46 | +0.3 | +1.3 | +2.6 |
| 48 | -0.6 | +0.7 | +2.2 |
| 50 | -1.3 | -0.8 | -0.3 |
| 52 | -1.4 | -1.5 | -1.3 |
| 54 | -1.1 | -1.1 | -1.1 |
| 56 | ~0 | +3.9 | +8.3 |
| 58 | +1.1 | +7.5 | +10.7 |
| 60 | +1.7 | +4.5 | +10.4 |

Gear quest, 1 mob (40/45/50/55/59): +3.3 / +0.4 / +1.7 / -0.8 / +3.4.
Gear good, 1 mob: +1.1 / -0.2 / -0.4 / +0.2 / +1.1.

- **Próg 50% wygrywa tylko na poziomach ok. 48–54,** i to o ok. 1 kph.
- **Próg 70% wygrywa na pozostałych poziomach.** Na 56–60 przewaga przy 2–3 mobach to 4–11 kph. Przy progu 50% na tych poziomach przerw na jedzenie jest 2–3 razy więcej (3–12 na godzinę wobec 1–7), bo Life Tap zjada więcej HP, niż Drain Life zdąży odbudować.
- **Rekomendacja:** DT_SS_WRACK_70 jako domyślny. DT_SS_WRACK_50 daje mały zysk tylko w środku zakresu poziomów.


## Aktualizacja 29 XI 2026: tabele po audycie, Bane of Agony i poprawkach Voidwalkera

Wyjście `npm run forever:wrack-study` (120 sesji na komórkę, seed 11).

### 1 mob, average, domyślne parametry

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 85.6 (22.7, 22) | 109.4 (18.5, 32) | 108.1 (17.9, 30) | 111.9 (17.2, 27) | 110.7 (17.1, 24) |
| W_DL | 93.7 (23.3, 12) | 100.8 (22.6, 11) | 104.1 (21.5, 13) | 111.5 (21.0, 6) | 111.7 (21.3, 4) |
| DT_SS | 110.0 (23.0, 0) | 109.9 (23.4, 0) | 123.6 (21.1, 0) | 123.2 (20.9, 2) | 109.0 (17.4, 25) |
| DW_WRACK | 83.3 (23.4, 19) | 107.2 (19.1, 27) | 90.8 (22.3, 19) | 115.3 (16.9, 26) | 109.0 (17.4, 25) |

### 1 mob, quest

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 65.5 (30.0, 18) | 82.6 (24.5, 26) | 77.6 (24.6, 21) | 88.0 (21.2, 23) | 91.6 (20.7, 23) |
| W_DL | 78.1 (27.7, 12) | 86.2 (26.6, 13) | 87.9 (25.2, 13) | 95.8 (24.2, 9) | 96.3 (24.6, 6) |
| DT_SS | 101.1 (25.2, 0) | 94.5 (27.4, 0) | 114.1 (23.2, 0) | 110.5 (23.7, 3) | 76.6 (25.0, 17) |
| DW_WRACK | 72.1 (27.4, 18) | 87.8 (23.6, 26) | 71.7 (28.1, 17) | 91.4 (21.5, 23) | 76.6 (25.0, 17) |

### 1 mob, good

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 106.3 (18.1, 25) | 122.4 (16.3, 27) | 123.7 (15.5, 25) | 125.0 (15.3, 23) | 124.5 (15.1, 21) |
| W_DL | 105.6 (20.8, 9) | 113.1 (20.2, 7) | 118.5 (18.9, 10) | 127.1 (18.6, 1) | 126.8 (18.9, 0) |
| DT_SS | 116.0 (21.7, 0) | 120.9 (21.4, 0) | 132.1 (19.2, 0) | 136.9 (18.3, 0) | 122.2 (14.7, 23) |
| DW_WRACK | 107.3 (17.9, 23) | 123.7 (16.0, 27) | 123.9 (15.8, 25) | 127.2 (14.6, 25) | 122.2 (14.7, 23) |

### 2 moby, average

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 67.4 (27.7, 12) | 77.0 (25.5, 14) | 79.0 (23.3, 14) | 99.4 (19.3, 20) | 99.9 (19.2, 19) |
| W_DL | 84.2 (25.3, 10) | 94.9 (24.4, 11) | 94.6 (22.9, 12) | 106.3 (21.8, 10) | 107.2 (22.0, 9) |
| DT_SS | 111.2 (23.5, 0) | 110.0 (23.9, 0) | 128.6 (21.6, 0) | 128.3 (21.6, 2) | 125.6 (21.8, 5) |
| DW_WRACK | 73.4 (25.8, 12) | 89.1 (22.3, 17) | 78.9 (26.3, 12) | 96.8 (22.1, 18) | 96.5 (21.3, 18) |
| DW_DL | 95.2 (24.3, 6) | 104.8 (24.2, 4) | 127.3 (21.7, 0) | 130.6 (21.5, 0) | 125.6 (21.8, 5) |

### 3 moby, average

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 67.7 (23.7, 13) | 92.1 (19.9, 24) | 80.2 (20.2, 11) | 79.2 (20.4, 8) | 75.0 (21.5, 1) |
| W_DL | 71.1 (26.5, 13) | 70.5 (25.9, 6) | 75.2 (24.1, 3) | 91.3 (22.9, 6) | 99.3 (22.9, 6) |
| DT_SS | 87.8 (26.2, 8) | 97.6 (25.8, 8) | 121.0 (22.2, 2) | 125.0 (21.8, 2) | 120.7 (22.2, 3) |
| DW_WRACK | 73.8 (23.2, 16) | 95.3 (19.6, 24) | 63.9 (26.2, 1) | 67.8 (24.8, 0) | 71.3 (23.4, 1) |
| DW_DL | 75.5 (26.0, 13) | 73.9 (26.9, 10) | 117.7 (22.5, 3) | 129.3 (21.8, 0) | 120.7 (22.2, 3) |

### 1 mob, average, wrack_min_hp_pct=0.4

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 92.4 (21.8, 21) | 106.9 (20.0, 22) | 109.0 (18.7, 23) | 113.9 (18.7, 15) | 114.0 (18.5, 15) |
| DT_SS | 110.0 (23.0, 0) | 109.9 (23.4, 0) | 123.6 (21.1, 0) | 123.2 (20.9, 2) | 116.9 (18.6, 16) |
| DW_WRACK | 94.6 (21.8, 16) | 106.9 (20.6, 15) | 121.5 (19.7, 11) | 124.3 (18.9, 11) | 116.9 (18.6, 16) |

### 1 mob, average, wrack_min_hp_pct=0.55

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 93.1 (22.0, 18) | 106.3 (20.4, 19) | 106.8 (19.6, 19) | 112.9 (19.5, 10) | 114.5 (19.5, 9) |
| DT_SS | 110.0 (23.0, 0) | 109.9 (23.4, 0) | 123.6 (21.1, 0) | 123.2 (20.9, 2) | 119.2 (19.5, 9) |
| DW_WRACK | 97.5 (21.9, 13) | 104.9 (21.6, 9) | 124.1 (20.8, 1) | 126.8 (20.2, 1) | 119.2 (19.5, 9) |

### 1 mob, average, wrack_min_hp_pct=0.7

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 92.9 (22.7, 15) | 104.2 (21.2, 15) | 108.0 (19.9, 16) | 113.9 (19.8, 8) | 114.4 (20.2, 5) |
| DT_SS | 110.0 (23.0, 0) | 109.9 (23.4, 0) | 123.6 (21.1, 0) | 123.2 (20.9, 2) | 121.9 (20.0, 6) |
| DW_WRACK | 100.0 (22.0, 10) | 104.6 (22.3, 5) | 124.1 (21.0, 0) | 126.7 (20.4, 0) | 121.9 (20.0, 6) |

### 1 mob, average, wrack_min_hp_pct=0.85

| build | 40: kph (TTK s, przerwy/h) | 45: kph (TTK s, przerwy/h) | 50: kph (TTK s, przerwy/h) | 55: kph (TTK s, przerwy/h) | 59: kph (TTK s, przerwy/h) |
|---|---:|---:|---:|---:|---:|
| AFF_WRACK | 93.4 (23.2, 12) | 101.6 (22.2, 11) | 104.7 (20.9, 13) | 111.8 (20.7, 7) | 112.8 (20.9, 4) |
| DT_SS | 110.0 (23.0, 0) | 109.9 (23.4, 0) | 123.6 (21.1, 0) | 123.2 (20.9, 2) | 122.5 (20.5, 3) |
| DW_WRACK | 100.9 (22.5, 6) | 103.5 (23.0, 1) | 123.1 (21.2, 0) | 125.0 (20.8, 0) | 122.5 (20.5, 3) |

### Duel: DT_SS (a) vs DW_DL (b), average, 1 mob(y), wrack_min_hp_pct=0.6

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  109.9 |   98.0 |   11.6 (10.7..12.5)          |      a | 23.1/21.9 | 1213/1207 | 1.7/6.1 | 0.0/12.0
   42 |  108.4 |  100.5 |    7.8 (7.3..8.2)            |      a | 23.5/21.7 | 1222/1220 | 1.7/5.9 | 0.0/10.3
   44 |  110.7 |  103.0 |    7.6 (7.2..8.0)            |      a | 23.2/21.6 | 1281/1266 | 1.3/5.3 | 0.0/8.8
   46 |  118.5 |  115.9 |    2.6 (2.3..2.8)            |      a | 21.9/21.1 | 1447/1395 | 0.5/2.0 | 0.0/0.1
   48 |  123.7 |  123.1 |    0.6 (0.3..0.9)            |      a | 21.1/21.0 | 1566/1520 | 0.0/0.2 | 0.1/1.1
   50 |  123.5 |  124.1 |   -0.6 (-0.8..-0.4)          |      b | 21.1/20.9 | 1619/1562 | 0.0/0.1 | 0.0/0.5
   52 |  121.0 |  125.1 |   -4.1 (-4.3..-3.9)          |      b | 21.8/20.8 | 1622/1540 | 0.0/0.0 | 0.0/0.1
   54 |  125.1 |  126.5 |   -1.4 (-1.6..-1.2)          |      b | 20.8/20.1 | 1825/1725 | 0.0/0.4 | 0.1/2.0
   56 |  122.4 |  125.3 |   -2.8 (-3.6..-1.9)          |      b | 20.7/19.7 | 1914/1728 | 0.6/0.9 | 2.8/4.6
   58 |  119.5 |  119.5 |    0.0 (0.0..0.0)            |      ~ | 19.6/19.6 | 1865/1865 | 2.1/2.1 | 8.9/8.9
Crossover: from level 50 the winner is DW_DL.
```

### Duel: DT_SS (a) vs DW_DL (b), average, 2 mob(y), wrack_min_hp_pct=0.6

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  111.2 |   94.6 |   16.4 (15.5..17.2)          |      a | 23.6/24.4 | 1213/1279 | 4.8/4.9 | 0.0/5.4
   42 |  109.5 |   97.6 |   11.8 (11.1..12.4)          |      a | 24.0/24.6 | 1221/1286 | 4.8/4.8 | 0.0/4.4
   44 |  110.9 |  101.4 |    9.4 (8.9..10.0)           |      a | 23.6/23.8 | 1280/1330 | 4.8/6.1 | 0.0/7.0
   46 |  119.4 |  116.4 |    3.0 (2.8..3.1)            |      a | 22.1/22.1 | 1445/1445 | 4.0/4.8 | 0.0/0.0
   48 |  127.8 |  126.3 |    1.5 (1.4..1.7)            |      a | 21.4/21.6 | 1564/1566 | 2.7/2.9 | 0.0/0.0
   50 |  128.5 |  127.4 |    1.1 (1.0..1.2)            |      a | 21.6/21.7 | 1619/1619 | 2.4/2.5 | 0.0/0.0
   52 |  126.2 |  126.2 |    0.0 (-0.1..0.1)           |      ~ | 22.0/22.0 | 1620/1625 | 2.5/2.5 | 0.0/0.0
   54 |  131.6 |  131.2 |    0.4 (0.1..0.6)            |      a | 21.3/21.3 | 1818/1835 | 2.1/2.1 | 0.2/0.3
   56 |  124.4 |  131.8 |   -7.1 (-8.3..-5.9)          |      b | 21.7/21.3 | 1922/1892 | 2.3/1.9 | 3.9/1.1
   58 |  124.4 |  124.4 |    0.0 (0.0..0.0)            |      ~ | 21.7/21.7 | 2039/2039 | 2.2/2.2 | 4.9/4.9
Crossover: from level 56 the winner is DW_DL.
```

### Duel: DT_SS (a) vs DW_DL (b), average, 3 mob(y), wrack_min_hp_pct=0.6

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |   88.2 |   75.6 |   12.7 (11.8..13.5)          |      a | 26.1/26.0 | 1365/1494 | 2.1/4.2 | 8.0/13.6
   42 |   89.7 |   71.1 |   18.6 (18.0..19.3)          |      a | 26.6/26.7 | 1388/1504 | 1.9/2.0 | 6.4/5.8
   44 |   97.3 |   71.1 |   26.2 (25.5..26.9)          |      a | 25.5/26.5 | 1404/1582 | 2.5/2.2 | 7.0/6.0
   46 |  117.4 |   95.6 |   21.7 (20.7..22.8)          |      a | 22.8/24.3 | 1491/1603 | 2.6/1.1 | 3.1/5.3
   48 |  114.4 |  112.6 |    1.8 (0.7..2.9)            |      a | 22.3/22.6 | 1598/1604 | 3.2/3.2 | 4.5/4.4
   50 |  120.8 |  117.8 |    3.0 (2.2..3.9)            |      a | 22.2/22.5 | 1653/1666 | 2.7/2.6 | 2.4/2.8
   52 |  123.3 |  121.8 |    1.5 (0.9..2.1)            |      a | 22.5/22.5 | 1656/1673 | 2.3/2.4 | 1.1/1.7
   54 |  131.1 |  130.2 |    0.9 (0.5..1.3)            |      a | 21.4/21.5 | 1818/1835 | 3.1/3.1 | 0.3/0.5
   56 |  123.0 |  130.2 |   -7.1 (-8.0..-6.1)          |      b | 21.7/21.4 | 1930/1896 | 3.5/3.3 | 2.8/0.8
   58 |  119.5 |  119.5 |    0.0 (0.0..0.0)            |      ~ | 22.0/22.0 | 2047/2047 | 3.6/3.6 | 3.0/3.0
Crossover: from level 56 the winner is DW_DL.
```

### Duel: DT_SS vs DW_DL, quest, 1 mob, wrack_min_hp_pct=0.6

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  101.0 |   83.5 |   16.7 (15.5..18.0)          |      a | 25.2/25.4 | 1242/1254 | 2.4/7.2 | 0.0/13.9
   45 |   94.5 |   90.6 |    3.5 (2.6..4.4)            |      a | 27.4/24.8 | 1440/1373 | 2.7/6.0 | 0.0/14.6
   50 |  114.0 |  112.0 |    1.9 (1.4..2.5)            |      a | 23.2/23.1 | 1646/1598 | 0.4/0.9 | 0.0/1.6
   55 |  109.8 |  114.9 |   -4.9 (-6.0..-3.8)          |      b | 23.8/23.0 | 1945/1768 | 0.6/0.2 | 3.1/0.8
   58 |   96.2 |   96.2 |    0.0 (0.0..0.0)            |      ~ | 24.2/24.2 | 1974/1974 | 2.6/2.6 | 10.2/10.2
Crossover: from level 55 the winner is DW_DL.
```

### Duel: DT_SS vs DW_DL, good, 1 mob, wrack_min_hp_pct=0.6

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  116.0 |  109.6 |    6.4 (6.0..6.7)            |      a | 21.7/19.6 | 1212/1156 | 1.3/5.2 | 0.0/10.5
   45 |  120.9 |  115.7 |    5.2 (5.0..5.4)            |      a | 21.4/19.7 | 1278/1223 | 0.3/3.4 | 0.0/4.8
   50 |  132.1 |  132.2 |   -0.1 (-0.4..0.1)           |      ~ | 19.2/18.6 | 1604/1518 | 0.1/0.6 | 0.3/3.3
   55 |  136.8 |  140.2 |   -3.3 (-3.5..-3.1)          |      b | 18.3/17.7 | 1701/1521 | 0.0/0.0 | 0.1/0.0
   58 |  136.7 |  136.7 |    0.0 (0.0..0.0)            |      ~ | 17.2/17.2 | 1762/1762 | 1.1/1.1 | 4.8/4.8
Crossover: from level 55 the winner is DW_DL.
```

### Duel: DT_SS vs DW_DL, average, 1 mob, wrack_min_hp_pct=0.6, {"mob_hp_mult":1.5}

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |   78.1 |   71.1 |    6.7 (5.9..7.4)            |      a | 35.0/30.9 | 1777/1676 | 3.1/9.8 | 0.0/22.3
   45 |   77.2 |   78.5 |   -1.5 (-2.1..-1.0)          |      b | 36.0/29.4 | 1966/1787 | 2.6/7.8 | 0.0/23.8
   50 |   83.5 |   83.8 |   -0.6 (-2.1..1.0)           |      ~ | 32.1/29.1 | 2342/2017 | 1.9/3.6 | 7.3/14.3
   55 |   90.4 |   94.9 |   -4.6 (-5.2..-3.9)          |      b | 30.2/27.8 | 2541/2158 | 1.4/1.9 | 4.9/7.2
   58 |   89.7 |   89.7 |    0.0 (0.0..0.0)            |      ~ | 27.0/27.0 | 2348/2348 | 3.4/3.4 | 11.1/11.1
Crossover: from level 45 the winner is DW_DL.
```

### Duel: DT_SS vs DW_DL, average, 1 mob, wrack_min_hp_pct=0.6, {"mob_hp_mult":2}

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |   62.1 |   55.1 |    6.8 (6.2..7.4)            |      a | 45.3/41.5 | 2246/2228 | 4.7/12.6 | 0.0/23.3
   45 |   62.8 |   60.7 |    2.0 (1.5..2.5)            |      a | 46.0/39.7 | 2457/2373 | 3.3/9.9 | 0.5/25.8
   50 |   65.2 |   64.1 |    0.8 (-0.5..2.2)           |      ~ | 41.9/38.0 | 2988/2575 | 3.1/6.3 | 9.6/18.8
   55 |   71.7 |   76.1 |   -4.4 (-4.9..-3.9)          |      b | 39.3/35.8 | 3212/2721 | 2.3/3.3 | 6.6/10.2
   58 |   69.6 |   69.6 |    0.0 (0.0..0.0)            |      ~ | 35.0/35.0 | 2915/2915 | 5.7/5.7 | 14.2/14.2
Crossover: from level 55 the winner is DW_DL.
```

### Duel: DT_SS vs DW_DL, average, 1 mob, wrack_min_hp_pct=0.6, {"mob_dmg_mult":1.5}

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  101.2 |   90.0 |   10.8 (9.8..11.7)           |      a | 22.9/21.6 | 1213/1209 | 4.7/8.8 | 0.0/13.8
   45 |  100.5 |   98.9 |    1.5 (1.0..2.0)            |      a | 23.3/21.4 | 1289/1278 | 4.6/6.8 | 0.0/11.2
   50 |  115.9 |  116.4 |   -0.5 (-0.9..-0.1)          |      b | 21.3/20.7 | 1619/1553 | 1.7/2.2 | 0.2/2.2
   55 |  117.9 |  120.4 |   -2.6 (-3.4..-1.9)          |      b | 20.8/20.0 | 1867/1688 | 1.6/1.7 | 6.9/7.5
   58 |  112.1 |  112.1 |    0.0 (0.0..0.0)            |      ~ | 19.4/19.4 | 1841/1841 | 3.4/3.4 | 13.6/13.6
Crossover: from level 50 the winner is DW_DL.
```

### Duel: DT_SS vs DW_DL, average, 1 mob, wrack_min_hp_pct=0.6, {"break_hp_pct":0.5}

```
DT_SS (a) vs DW_DL (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  109.9 |  102.0 |    7.9 (7.8..8.1)            |      a | 23.1/20.3 | 1213/1195 | 1.7/7.0 | 0.0/23.6
   45 |  109.7 |  107.5 |    2.3 (2.0..2.5)            |      a | 23.4/20.5 | 1288/1254 | 1.4/5.0 | 0.0/19.7
   50 |  123.5 |  123.3 |    0.1 (-0.0..0.3)           |      ~ | 21.1/19.8 | 1619/1517 | 0.0/1.3 | 0.1/11.1
   55 |  122.9 |  125.3 |   -2.4 (-2.7..-2.1)          |      b | 20.7/19.1 | 1863/1595 | 0.6/1.6 | 3.7/11.4
   58 |  122.0 |  122.0 |    0.0 (0.0..0.0)            |      ~ | 18.2/18.2 | 1785/1785 | 3.3/3.3 | 18.9/18.9
Crossover: from level 55 the winner is DW_DL.
```

### Duel: DT_SS vs AFF_WRACK, average, 1 mob, wrack_min_hp_pct=0.6

```
DT_SS (a) vs AFF_WRACK (b) - kills per hour; kph a/b are pooled (sum of kills / sum of time over all sessions); diff is the mean of per-session differences (a - b of each session's kills/h) with paired 95% CI, so it can differ from kph a - kph b
level |  kph a |  kph b |  diff (CI)            | winner | ttk a/b s | mana/kill a/b | rest s/kill a/b | breaks/h a/b
   40 |  109.9 |   93.5 |   16.0 (15.0..16.9)          |      a | 23.1/22.0 | 1213/1236 | 1.7/7.2 | 0.0/17.9
   45 |  109.7 |  105.7 |    4.0 (3.6..4.4)            |      a | 23.4/20.6 | 1288/1311 | 1.4/5.3 | 0.0/17.4
   50 |  123.5 |  107.5 |   15.8 (14.9..16.6)          |      a | 21.1/19.7 | 1619/1502 | 0.0/5.3 | 0.0/17.3
   55 |  123.2 |  113.7 |    9.5 (9.0..10.0)           |      a | 20.9/19.6 | 1862/1705 | 0.3/3.9 | 1.6/9.3
   58 |  119.5 |  114.3 |    5.5 (4.3..6.6)            |      a | 19.6/19.6 | 1865/1870 | 2.1/3.6 | 8.9/8.1
No crossover: the winner does not change over these levels.
```
