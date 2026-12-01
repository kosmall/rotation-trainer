# Build na levele 40-59: Demonology z Succubusem i poświęconym Voidwalkerem

Stan na 2026-11-30, po dwóch pomiarach w grze (Shadow Bolt rank 1 i HP mobów z logu walki). To wynik **symulatora, nie testu w grze**: absolutne kills/h nie są przewidywaniem,
a porównania buildów między sobą są wiarygodniejsze niż same liczby (zob. `docs/forever-model-limits.md`). Liczby pochodzą z raportów w `reports/mob-hp-2026-11-30/`
(i, gdzie napisano, z `reports/night-2026-11-30/`) oraz z poleceń na końcu. Ustawienia: profil sprzętu „przeciętny", ziarno 1, 1 mob na pull, Life Tap wg `BEST_1MOB`,
waga leveli = XP do następnego levelu.

**Wbudowany build w aplikacji: `DEMO_SAC_SB1`** (lista buildów, rankingi, kopia do „Własny build" z rotacją i regułami). Plik do importu: `reports/mob-hp-2026-11-30/final_m1.build.json`.

## Wniosek

1. **Archetyp się potwierdza.** Demonology 0/31/0, aktywny **Succubus** i **Voidwalker poświęcony w Demonic Sacrifice** (Demonic Pact utrzymuje poświęcenie po przywołaniu innego
   demona). Na levelu 40 daje 112,5 kills/h, czyli **+18,1%** (✓ istotnie) nad najlepszym znanym buildem z listy (DT_SS_IMMO, 95,2); 20 z 20 miejsc listy to ten sam archetyp. Ten sam archetyp na pierwszym miejscu dało dziewięć przeszukań: to, inne ziarno, obie kary za niską rangę, 2 moby, trzy założenia o HP mobów
   (×1, ×1,3, zmierzony trend), wariant tylko z Searing Pain i starsze przeszukanie z 29.11 (`reports/forever_discover_L40.md`, HP ×1, dawna reguła Life Tapa).
2. **HP mobów zmieniło rotację na trzy DoT-y.** Log walki z 30.11 pokazał, że HP mobów w Forever to tabela Classic × `1 + 0,012 × (60 − level)` (×1,36 na 30, ×1,30 na 35, wzór
   ekstrapolowany: ×1,24 na 40, ×1,18 na 45). Przy takich HP **Bane of Agony + Corruption + Immolate** (wszystkie trzy, gdy walka ≥ 6 s) wygrywają z dwoma DoT-ami o **2,9-7,1 kills/h
   (2,7-6,1%) na każdym levelu 40-45** (na tych samych talentach; `reports/mob-hp-2026-11-30/filler_ab_3dots_vs_2dots.txt`). Przy HP ×1 wygrywały dwa DoT-y: stary wynik z `reports/night-2026-11-30/` jest nieaktualny. Jaki filler jest najlepszy, zależy też od reguły Life Tapa: zob. „Zgodność z wcześniejszymi badaniami".
3. **Filler: Shadow Bolt rank 1, bo kary za niską rangę nie ma (zmierzone), ale różnica jest mała (ok. 1%).** Test w grze na levelu 36: 16 trafień Shadow Bolta r1 przy Shadow 105 miało
   średnią 65,0, a model bez kary przewiduje 65,5 (połowa kary: 47,4, kara jak w Classic: 29,2), więc współczynnik bonusu to 0,99 ± 0,05. Na nowych HP, na tych samych talentach i
   petach (droga 41-45 z planu), 300 sesji na komórkę (`filler_ab_sb1_vs_searing_pain.txt`):

   | Kara za niską rangę | levele 40-45 |
   |---|---|
   | **brak (zmierzone)** | Shadow Bolt r1 lepszy o 0,6-1,6 kills/h (0,5-1,4%) na każdym levelu |
   | połowa kary (gdyby się pojawiła) | remis (od −0,3 do +0,4) |
   | kara jak w Classic (gdyby się pojawiła) | Searing Pain lepszy o 0,7-1,7 kills/h |

   Powtórz test na levelu 40 (niżej), bo kara mogłaby zależeć od różnicy leveli. Gdyby się pojawiła, Searing Pain jest zapasem (`reports/mob-hp-2026-11-30/discover_L40_sp.json`, ten sam archetyp, 111,0 kills/h).
4. **Rotacja zmienia się po levelach (tuner).** Do 48: trzy DoT-y + Shadow Bolt r1. **Od 49:** filler Drain Life (po Improved Drains), zysk 0,6-1,9% na level. **Od 54:** Curse of the Elements +
   Agony + Corruption + Drain Life, **bez Immolate** (zysk 1,1-5,1% na level). Razem +1,4% na całej drodze 41-59. Reguły są wbudowane w `DEMO_SAC_SB1` i w plik do importu. Addon LifeTapAdvisor od wersji 1.8.0 też je czyta: `npm run addon:export` zapisuje rotację każdej reguły.
5. **Droga 41-59 to hybryda 33/17/0:** 31 punktów Demonology z levelu 40 plus 2 punkty Demonology i 17 punktów Affliction (Improved Corruption, Improved Drains, Improved Life Tap, Fel Concentration,
   Suppression, Pandemic, Improved Bane of Agony, Malevolence), policzona razem z talentami z levelu 40; średnio 129,2 kills/h ważone XP na levelach 41-59 (też 129,2 na świeżych sesjach).
6. **Do którego levelu trzymać build, zależy od liczby mobów na pull** (sekcja „Kiedy respec"): przy 1 mobie do 59 bez respecu; przy 2 mobach do 45, a od 46 szybszy jest starszy `DEMO_IMPSAC_DL`. Wyszukiwanie na 2 moby nie jest
   powtórzone na zmierzonych HP.

## Wbudowane buildy w aplikacji

W aplikacji są cztery buildy Demonology z poświęconym demonem: `DEMO_SAC_SB1` (ten dokument) oraz trzy z poprzedniej wersji dokumentu, liczone jeszcze przy HP mobów ×1 i wbudowane 30.11:
`DEMO_VWSAC_SB` (Succubus z poświęconym Voidwalkerem, dwa DoT-y, Shadow Bolt r1), `DEMO_VWSAC_SP` (to samo z Searing Pain) i `DEMO_IMPSAC_DL` (Voidwalker z poświęconym Impem, Agony + Corruption,
Drain Life, pod 2 moby). Punkty trzech starszych przed levelem 40 idą w kolejności z wyszukiwania (nie są ułożone pod levelowanie), a ich rotacje nie mają reguł po levelach. Porównanie na tym samym kodzie
i nowych HP (150 sesji, kills/h i różnica do `DEMO_SAC_SB1`, `*` = istotna, 95% sparowany; `reports/mob-hp-2026-11-30/builtin_compare.txt`):

| Level | 1 mob: `DEMO_SAC_SB1` | `DEMO_VWSAC_SB` | `DEMO_VWSAC_SP` | `DEMO_IMPSAC_DL` | 2 moby: `DEMO_SAC_SB1` | `DEMO_VWSAC_SB` | `DEMO_VWSAC_SP` | `DEMO_IMPSAC_DL` |
|---|---|---|---|---|---|---|---|---|
| 40 | 112,3 | 109,4 (−3,0*) | 110,1 (−2,2*) | 102,1 (−10,3*) | 107,8 | 99,7 (−8,0*) | 103,9 (−3,9*) | 101,8 (−6,0*) |
| 45 | 122,8 | 118,0 (−4,8*) | 119,4 (−3,4*) | 111,8 (−11,1*) | 121,2 | 117,4 (−3,8*) | 117,8 (−3,4*) | 113,6 (−7,6*) |
| 50 | 132,0 | 125,8 (−6,2*) | 125,1 (−6,9*) | 125,5 (−6,4*) | 123,1 | 121,4 (−1,7*) | 119,2 (−3,9*) | 126,4 (+3,3*) |
| 55 | 140,9 | 131,2 (−9,7*) | 127,7 (−13,2*) | 131,6 (−9,3*) | 126,2 | 123,9 (−2,3*) | 124,8 (−1,4*) | 134,6 (+8,4*) |
| 59 | 140,9 | 133,3 (−7,6*) | 127,6 (−13,3*) | 133,3 (−7,7*) | 122,2 | 124,0 (+1,8*) | 121,2 (−1,0*) | 136,5 (+14,3*) |

Przy 1 mobie `DEMO_SAC_SB1` wygrywa na każdym levelu: dwa starsze buildy Succubusa tracą 2,2-4,8 kills/h na 40-45, `DEMO_IMPSAC_DL` ok. 10-11, a na 50-59 wszystkie trzy 6-13. Tabela mierzy build z jego regułami po levelach (`DEMO_SAC_SB1` od 49 i 54), więc część różnicy
od 49 to reguły, a nie talenty. Druga sesja sprawdziła to samo przy 1 mobie na levelach 40, 42, 45, 50, 55 i 59 (200 sesji); level 42 potwierdziłem osobno: −2,7 / −1,7 / −8,0 kills/h względem trzech starszych, wszystkie istotne.

## Zgodność z wcześniejszymi badaniami

W repozytorium są badania liczone przy różnych założeniach. Nie wykluczają się, ale odpowiadają na różne pytania, więc przed porównaniem liczb sprawdź ich kolumny „HP" i „reguła Life Tapa":

| Badanie | HP mobów | Reguła Life Tapa | Status |
|---|---|---|---|
| `reports/mob-hp-2026-11-30/` (ten dokument) | zmierzony trend | `BEST_1MOB` | **aktualne** |
| `reports/night-2026-11-30/` | Classic (×1) | `BEST_1MOB` | nieaktualne (dwa DoT-y); ten sam archetyp |
| `reports/forever_discover_L40.*` (29.11) | Classic (×1) | dawna (`USER`) | migawka: ten sam archetyp, inny filler (niżej); 129,5 kills/h to inna skala niż 112,5 |
| `forever_leveling_40plus.md`, `forever_ep.md`, `forever_wrack_vs_dt_ss.md` (26-29.11) | Classic (×1) | domyślna | migawki 22 buildów: kolejność buildów i wagi EP nie są przeliczone na zmierzone HP |
| `forever_lifetap_strategies*.md` (29.11) | Classic (×1) | (to badanie progów) | progi nadal najlepsze (niżej) |
| `forever_log_validation.md` | pomiar z logów (Voidwalker) | | bez zmian |

**Dlaczego badanie z 29.11 ma filler Drain Life, a ten dokument Shadow Bolt rank 1.** Na tych samych talentach, levele 40-45, różnica kills/h między rotacją z tego dokumentu (A: trzy DoT-y, Shadow Bolt r1) a rotacją
z 29.11 (B: Agony + Corruption, filler Drain Life; `reports/mob-hp-2026-11-30/rotation_matrix.txt`), średnia z sześciu leveli:

| HP mobów | reguła Life Tapa | A − B |
|---|---|---|
| zmierzony trend | `BEST_1MOB` | **+3,8** (A lepszy na każdym levelu: +1,8…+5,8) |
| zmierzony trend | dawna (`USER`) | −0,1 (remis: od −2,6 do +0,9) |
| Classic (×1) | `BEST_1MOB` | +2,2 (A lepszy: +0,9…+4,0) |
| Classic (×1) | dawna (`USER`) | **−2,7** (B lepszy na każdym levelu: −1,1…−5,6) |

Oba wyniki są poprawne dla swoich założeń: o wyborze fillera decyduje **reguła Life Tapa**, a nie HP. Z zalecaną polityką `BEST_1MOB` wygrywa Shadow Bolt r1 przy obu założeniach o HP; przy dawnej regule `USER` Drain Life jest
nie gorszy (remis na zmierzonym HP, lepszy przy HP ×1). Archetyp i talenty są te same.

**Czy progi Life Tapa z 29.11 przetrwały zmierzone HP.** Tak. `npm run forever:lifetap-check` (`reports/mob-hp-2026-11-30/lifetap_policy_check.txt`) szuka lepszych progów, zaczynając od `BEST_1MOB`, na zmierzonym HP (levele 40/45/50/55/59, świeże ziarna):
dla `DEMO_SAC_SB1` znajduje jedną zmianę (przerwa przy HP < 30% zamiast 40%), +0,5 kills/h (0,4%, w granicach szumu); dla `DEMO_VWSAC_SB`, `DEMO_IMPSAC_DL`, `DT_SS` i `AFF_WRACK` żadnej. Dawna reguła `USER` jest ok. 3% słabsza
(126,0 wobec 129,7 oraz 111,4 wobec 115,5).

## Build na level 40 (31 punktów)

Improved Health Funnel 2/2, Improved Imp 3/3, Unholy Power 4/5, Improved Voidwalker 1/3, Fel Vitality 2/3, Demonic Energies 2/2, Improved Sayaad 3/3, **Demonic Sacrifice 1/1**, Demonic Brand 3/3,
**Soul Link 1/1**, Demonic Knowledge 3/3, Master Demonologist 5/5, **Demonic Pact 1/1**. Razem 31, wszystkie w talentach, które model ocenia.

- **22 punkty są wspólne** dla wszystkich dziewięciu przeszukań (różne ziarna, kary, HP, 2 moby, reguły Life Tapa): Master Demonologist 5, Unholy Power 3, Demonic Knowledge 3, Demonic Brand 2,
  Demonic Energies 2, Improved Health Funnel 2, Fel Vitality 1, Improved Sayaad 1, Soul Link, Demonic Sacrifice, Demonic Pact. Pozostałe 9 (Unholy Power 4-5, Brand, Fel Vitality, Sayaad, Improved Imp i Voidwalker,
  Demonic Embrace, Demonic Aegis) przeszukania rozkładały różnie; to punkty o małym wpływie (Improved Imp wzmacnia tylko Firebolt Impa, którego tu nie używasz).
- Demonic Pact (rząd 6, wymaga Soul Link i 30 punktów w drzewku) odblokowuje 31. punkt z levelu 40. Pact sprawia, że Sacrifice przetrwa przywołanie innego demona, a przywołanie poświęconego jeszcze
  raz je anuluje. Sacrifice Voidwalkera daje 2% many co 4 s przez 2 godziny (dane talentu), a obrażenia robi Succubus. **Przed levelem 40 ten setup nie działa** (brak Pact).

## Punkty od 41 do 59

| Level | Talent | kills/h | Rotacja od tego levelu |
|---|---|---|---|
| 41 | Fel Vitality 3/3 | 112,7 | |
| 42 | Improved Life Tap 1/2 | 114,0 | |
| 43 | Improved Corruption 1/5 | 114,7 | |
| 44 | Improved Corruption 2/5 | 119,2 | |
| 45 | Improved Corruption 3/5 | 122,7 | |
| 46 | Improved Life Tap 2/2 | 125,4 | |
| 47 | Unholy Power 5/5 | 126,3 | |
| 48 | Improved Drains 1/3 | 128,3 | |
| 49 | Improved Drains 2/3 | 129,3 | **Drain Life jako filler** (Agony, Corruption, Immolate) |
| 50 | Improved Drains 3/3 | 130,5 | |
| 51 | Improved Corruption 4/5 | 130,7 | |
| 52 | Suppression 1/5 | 132,0 | |
| 53 | Fel Concentration 1/3 | 132,7 | |
| 54 | Improved Corruption 5/5 | 134,6 | **CoE, Agony, Corruption, filler Drain Life** (bez Immolate) |
| 55 | Fel Concentration 2/3 | 134,2 | |
| 56 | Fel Concentration 3/3 | 135,7 | |
| 57 | Pandemic 1/3 | 137,1 | |
| 58 | Improved Bane of Agony 1/2 | 136,1 | |
| 59 | Malevolence 1/5 | 135,3 | |

Szczegóły i tabele odporności: `reports/mob-hp-2026-11-30/final_m1.md`.

## Rotacja, pet i Life Tap

- **Do levelu 48:** Bane of Agony, Corruption i Immolate, gdy oczekiwany czas zabicia ≥ 6 s (przy średnim czasie zabicia 19,8 s prawie zawsze), potem filler Shadow Bolt **rank 1** (nie wyższy),
  Drain Life gdy Twoje HP ≤ 70%. Bez Curse of the Elements. Od 49 i od 54 zmiana wg tabeli wyżej.
- **Searing Pain (Demonic Brand) po DoT-ach** (od 1 XII, kolejność właściciela buildu: Eureka! obejmuje wtedy dłużej Shadow Bolty): najpierw DoT-y, potem Searing Pain, odświeżany po wygaśnięciu Brandu.
  W symulatorze z Eureką wobec Searing Pain na początku (400 sesji): +2,7 kills/h na 37, +1,1 na 40, −1,0 na 45, −0,1 na 50, +1,6 na 55, +2,6 na 59 (1 mob; przy 2 mobach +0,5 na 37 i −1,2 na 45).
  Pozostałe liczby w tym dokumencie i plik do importu pochodzą sprzed tej zmiany (Searing Pain na początku).
- **Pet:** przywołaj Voidwalkera, użyj Demonic Sacrifice, potem przywołaj Succubusa. Nie przywołuj Voidwalkera ponownie (anuluje poświęcenie), a po 2 godzinach powtórz Sacrifice.
- **Life Tap** (polityka `BEST_1MOB`): w walce gdy mana < 60% i HP > 80%, albo mana < 20% i HP > 30%; między mobami gdy HP ≥ 65% i mana < 90%; przerwa na jedzenie i picie poniżej 40% HP.
  Przy 2 mobach (`BEST_2MOB`): w walce gdy mana < 50% i HP > 50%; między mobami przy HP ≥ 65%; przerwa poniżej 50% HP. **Life Tap jest tu ważny:** bez niego build traci 13% (112,8 zamiast 129,2), a dawna reguła `USER` o ok. 4% (123,9). Filler zależy od tej reguły (zob. „Zgodność z wcześniejszymi badaniami"): ten dokument zakłada `BEST_1MOB`.

## Kiedy respec: do którego levelu trzymać `DEMO_SAC_SB1`

Pytanie ma dwie części: czy po levelu 40 jakiś inny build wyprzedza `DEMO_SAC_SB1` (wtedy respec do niego) i czy opłaca się przestawić talenty w obrębie tego buildu. Level po levelu, różnica kills/h `DEMO_IMPSAC_DL` (najgroźniejszy
konkurent, Voidwalker z poświęconym Impem) minus `DEMO_SAC_SB1`, 120 sesji, `*` = istotna (`npm run forever:level-cross`, `reports/mob-hp-2026-11-30/respec_decision_level_cross.txt`):

| Pull | 40 | 42 | 44 | 46 | 48 | 50 | 52 | 54 | 56 | 58 | 59 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 mob | −10,2* | −8,0* | −10,0* | −5,3* | −2,9* | −6,3* | −7,3* | −9,4* | −5,8* | −7,7* | −7,6* |
| 2 moby | −6,0* | −5,5* | −4,6* | **+1,4*** | +3,8* | +3,3* | +1,2* | +8,9* | +10,9* | +15,0* | +14,3* |

- **1 mob: bierz `DEMO_SAC_SB1` na 40 i trzymaj do końca zakresu modelu (59).** Żaden konkurent nie wygrywa na żadnym levelu, a doradca respecu z „Moja postać" (`npm run forever:respec-check`, `respec_decision_advisor.txt`) dla przestawienia talentów
  w obrębie buildu daje 0,6% na 40, 1,2% na 45, 1,6% na 50 i 0,2% na 55 (próg rekomendacji to 5%): nie warto.
- **2 moby: trzymaj do 45, od 46 przechodzi na przewagę `DEMO_IMPSAC_DL`.** Przejście na ten build, liczone jako udział czasu, który jeszcze zostało do zagrania (wagi XP, bez kosztu respecu w złocie), oszczędza 3,6% przy respecu na 42
  (bo na 42-45 jest wolniejszy), 4,7% na 45, **5,3% na 46**, 5,8% na 48, 6,3% na 50, 7,0% na 52 i 8,9% na 55. Procent rośnie z levelem tylko dlatego, że maleje czas do końca; w absolutnym czasie najwięcej da respec dokładnie na
  przecięciu, czyli przy wejściu na level 46, bo od niego każdy kolejny level jest z nowym buildem szybszy (wcześniejszy respec dokłada levele 42-45, na których jest wolniejszy). Przestawienie talentów w obrębie `DEMO_SAC_SB1` daje przy 2 mobach najwyżej 0,5%.
- **Zastrzeżenia:** `DEMO_IMPSAC_DL` to plan z poprzedniego dokumentu (liczony przy HP ×1, nie przeszukany na zmierzonym HP przy 2 mobach), więc to dolna ocena możliwego buildu na 2 moby; model nie wlicza ceny respecu w złocie ani czasu na wrócenie do buildu;
  przy 1 mobie i dawnej regule Life Tapa (`USER`) wyniki mogą się przesunąć o kilka procent (zob. „Zgodność z wcześniejszymi badaniami").
- **Przed levelem 40:** zostań przy obecnych talentach i zrób jeden respec na 40, gdy wchodzi Demonic Pact (31. punkt); wcześniej sacrifice z Succubusem nie działa razem.

## Wyniki testów w grze i test na levelu 40

- **Shadow Bolt rank 1 (level 36, Shadow spell damage 105):** opis 12-17 obrażeń bez spell damage (spell damage 0 na golasa) i 64-69 w eq (bonus 0,49 na punkt, model 0,486); w walce 16 zwykłych
  trafień: 64, 75, 67, 62, 72, 61, 66, 60, 61, 62, 71, 64, 61, 62, 62, 70 (średnia 65,0, jeden kryt 106 pominięty). Rozrzut 60-75 jest szerszy niż 64-69 z opisu, średnia zgadza się z modelem bez kary.
- **HP mobów (log walki z 30.11):** wszystkie moby jednego levelu mają to samo HP: 1366, 1439, 1511, 1587, 1663, 1745 na levelach 30-35 (66 mobów w logu); tiki DoT-ów i Drain Life zgadzają się z formułami modelu
  co do punktu przy talentach z eksportu postaci (dane w `docs/forever-data-ledger.md`, sekcje 7 i 14).
- **Powtórz test na levelu 40 (2 minuty):** zapisz Shadow spell damage, rzuć 5-10 razy Shadow Bolt rank 1 w moba i weź trafienia bez krytów i resistów. Oczekiwana średnia to 14,5 + 0,486 × spell damage
  (przy 105: ok. 65,5). Wyraźnie mniej (ok. 47 albo ok. 29) znaczy, że kara pojawia się od jakiejś różnicy leveli: wtedy filler Searing Pain.
- **Zmierz HP mobów na 40 i 45** (pole „max HP" celu w logu z zaawansowanymi polami albo ramka celu): potwierdzi ekstrapolację wzoru powyżej 35, a to dziś największa niewiadoma.

## Dlaczego uważam, że się trzyma kupy

- **Szukanie vs świeże sesje:** 129,2 kills/h w obu (levele 41-59, 80 sesji na level, ziarna spoza szukania); różnice dla wszystkich sześciu kandydatów do 0,2%.
- **Legalność:** talenty legalne, 50 punktów na levelu 59 (tyle ile trzeba), droga 19 punktów (raport, sekcja „Kontrole").
- **Odporność (14 scenariuszy, 6 kandydatów, 1 mob):** nasz build wygrywa **13 z 14 scenariuszy**, średni żal 0,3%, maksymalny 3,9% (2 moby na pull). Następny co do żalu (Succubus z poświęconym Impem, Agony +
  Corruption → Drain Life) ma średni 5,1% i maksymalny 18,4% (bez Life Tapa); każdy z pozostałych pięciu jest wolniejszy o 3,2-7,1% na całej drodze i o 4,5-7,9% na 40-45. Kills/h na całej drodze 41-59:

  | Scenariusz | nasz build | Succubus + poświęcony Imp |
  |---|---|---|
  | Założenia bazowe | 129,2 | 124,9 |
  | HP mobów ×1,25 ponad zmierzony trend | 113,4 | 107,9 |
  | HP mobów jak w Classic | 136,3 | 134,4 |
  | Obrażenia peta ×0,7 / ×1,3 | 124,6 / 133,7 | 119,8 / 131,4 |
  | Drain ×0,7 | 122,3 | 112,7 |
  | Kara za niską rangę: połowa / jak w Classic | 127,8 / 126,3 | 124,9 / 124,9 |
  | Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) | 102,2 | 91,2 |
  | 2 moby na pull | 121,6 | 116,0 |
  | Sprzęt: questowy / dobry | 112,3 / 143,9 | 110,7 / 138,4 |
  | Bez Life Tapa / reguła użytkownika | 112,8 / 123,9 | 92,1 / 121,1 |

## Czego model nie widzi (ryzyka)

- **HP mobów powyżej levelu 35** to ekstrapolacja. Jeśli Forever zmienił trend, wyniki przesuwają się jak w dwóch scenariuszach wyżej (HP jak w Classic: 136,3; ×1,25 ponad trend: 113,4), ale kolejność buildów się nie
  zmienia w żadnym z nich (nasz wygrywa oba).
- **Kara za niską rangę** zmierzona tylko na levelu 36 i tylko dla rank 1 (rank 2 ma w danych 22-27, nie sprawdzony).
- **Threat** w modelu to dwie liczby na moba; pet jest jedynym „tankiem" (Soul Link przekierowuje 30% obrażeń na peta).
- **Destruction** nie może wygrać, bo jego kluczowe talenty są poza modelem (17 talentów bez efektu). Wynik znaczy „najlepszy z tego, co model umie policzyć".
- **Level 36-39** nie jest liczony: ten build działa od 40.
- Absolutne liczby kills/h zależą od sprzętu (profil „przeciętny": Shadow spell damage 45 na 40 i 178 na 59; „dobry" 75 i 284; na levelu 36 masz 105, więcej niż oba profile).

## Jak to odtworzyć

```bash
# Odkrywanie na levelu 40 (1 mob), ok. 30 min przy 4 wątkach
npm run forever:discover -- --level 40 --profile average --seed 1 --mobs 1 --policy BEST_1MOB --workers 4 --out /tmp/l40_m1 --state /tmp/l40_m1.state.json
# Plan 41-59 z tunerem rotacji po levelach i odpornością (kilkanaście minut)
npm run forever:plan -- --discover /tmp/l40_m1.json --level 40 --to 59 --tune --workers 4 --out /tmp/final_m1
# Wbudowane buildy obok siebie (tabela w sekcji „Wbudowane buildy w aplikacji")
npm run forever:builtin-compare -- --builds DEMO_SAC_SB1,DEMO_VWSAC_SB,DEMO_VWSAC_SP,DEMO_IMPSAC_DL --levels 40,45,50,55,59 --mobs 1,2 --sessions 150
# Kiedy respec: level po levelu różnica dwóch buildów oraz doradca respecu w obrębie buildu
npm run forever:level-cross -- --a DEMO_SAC_SB1 --b DEMO_IMPSAC_DL
npm run forever:respec-check -- --build DEMO_SAC_SB1
# Czy progi Life Tapa (BEST_1MOB) nadal są najlepsze dla tych buildów na zmierzonym HP
npm run forever:lifetap-check -- --builds DEMO_SAC_SB1
# Ten sam build, dwa fillery albo dwie rotacje, trzy modele kary (--a, --b to wyniki Odkrywania);
# macierz „rotacja x reguła Life Tapa x HP" to cztery takie przebiegi z `--policy BEST_1MOB|USER` i `--param mob_hp_slope=0`
npm run forever:filler-ab -- --a /tmp/l40_m1.json --b reports/mob-hp-2026-11-30/discover_L40_sp.json --level 40 --path fel_vitality,improved_life_tap,improved_corruption,improved_corruption,improved_corruption --penalty none,partial,classic
```
