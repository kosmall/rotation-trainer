# Build na levele 40-45 (i dalej): Demonology z Succubusem

Od 30 XI trzy plany z tego dokumentu są też wbudowanymi buildami aplikacji: `DEMO_VWSAC_SB` (`final_m1`), `DEMO_VWSAC_SP` (`final_A_sp`)
i `DEMO_IMPSAC_DL` (`final_m2`, pod 2 moby). Mają te same 50 punktów w tej samej kolejności i tę samą rotację, plus 51. punkt na level 60.

Stan na 2026-11-30. To wynik **symulatora, nie testu w grze**: absolutne kills/h nie są przewidywaniem, a porównania buildów między sobą są wiarygodniejsze niż same liczby
(zob. `docs/forever-model-limits.md`). Liczby poniżej pochodzą z raportów w `reports/night-2026-11-30/`, z poleceń na końcu tego dokumentu i (kara za niską rangę) z pomiaru w grze z 30.11.
Ustawienia: profil sprzętu „przeciętny", ziarno 1, Life Tap wg polityki z aplikacji (`BEST_1MOB` przy 1 mobie na pull, `BEST_2MOB` przy 2), waga leveli = XP do następnego levelu.

## Wniosek

1. **Archetyp się potwierdza.** Demonology 0/31/0, aktywny **Succubus** i **Voidwalker poświęcony w Demonic Sacrifice**. Na levelu 40 przy 1 mobie to 129,6 kills/h, czyli +13,3% (✓ istotnie)
   nad najlepszym znanym buildem z listy (DT_SS_NOCOE, 114,4). Ten sam archetyp zajmuje **wszystkie 20 miejsc** w powtórkach całego Odkrywania na ziarnie 2 (129,1), przy karze za niską
   rangę „połowa" (129,5) i „jak w Classic" (129,5) oraz przy 2 mobach na pull (123,8).
2. **Filler: Shadow Bolt r1, bo kary za niską rangę nie ma (zmierzone w grze).** 30.11 na levelu 36 opis Shadow Bolta rank 1 pokazał 12-17 obrażeń bez spell damage i 64-69 przy Shadow 105,
   a w logu walki 16 zwykłych trafień (bez krytów) miało zakres 60-75 i średnią 65,0. Model bez kary przewiduje 65,5, przy połowie kary 47,4, przy karze jak w Classic 29,2: współczynnik bonusu
   to 0,99 ± 0,05, czyli kara nie występuje (dane w `docs/forever-data-ledger.md`, sekcja 7, punkt 7). Zmierzone tylko na levelu 36; kara mogłaby zależeć od różnicy leveli, więc na 40 sprawdź to
   jeszcze raz (niżej). Przewaga jest jednak mała. Na tych samych talentach i petach (droga punktów 41-45 ułożona pod Shadow Bolt: Bane, Fel Vitality, Demonic Aegis, Improved Life Tap, Bane),
   300 sesji na komórkę, po poprawce zakresu rank 1 w danych:

   | Kara za niską rangę | level 40 | levele 41-44 | level 45 |
   |---|---|---|---|
   | **brak (zmierzone)** | remis (SB r1 +0,2, szum) | SB r1 +1,2…+1,9 kills/h | SB r1 +1,2 (0,9%) |
   | połowa kary z Classic (gdyby się pojawiła) | Searing Pain +1,2 (0,9%) | SP +0,3 (szum)…+0,9 | SP +1,3 (1,0%) |
   | cała kara z Classic (gdyby się pojawiła) | Searing Pain +3,4 (2,6%) | SP +2,1…+3,1 | SP +3,7 (2,8%) |

   Zysk to więc około 1% na levelach 41-45, a kiedy każdy filler dostaje **własną drogę talentów**, na 40-45 wychodzi praktyczny remis (wariant Searing Pain z wyszukiwania z karą jest o 0,2% szybszy,
   ✓, ale to w praktyce to samo). Przewaga Shadow Bolta r1 rośnie dopiero na całej drodze 41-59:

   | Cała droga 41-59 (kills/h, waga XP, 1 mob) | Shadow Bolt r1 (droga z Bane) | Searing Pain |
   |---|---|---|
   | brak kary (zmierzone) | 134,9 | 132,1-132,3 |
   | połowa kary (gdyby się pojawiła) | 132,4 | 132,1-132,3 |
   | kara jak w Classic (gdyby się pojawiła) | 129,9 | 132,1-132,3 |

   Searing Pain generuje dużo threatu (model: mnożnik `searing_pain_threat_mult`, domyślnie 2, oznaczony `verify`); przy mnożnikach 1, 2, 3 i 5 i połowie kary wygrywał nadal o 0,5-1,9 kills/h. Shadow Bolt r1 nie ma
   dodatkowego threatu Searing Pain, więc przy zmierzonym braku kary nie ma powodu go odrzucać.
   **Wybór:** graj Shadow Bolt r1 z drogą z Bane (`final_m1.build.json`); Searing Pain z `final_A_sp.build.json` zostaje zapasem na wypadek, gdyby kara pojawiła się na 40+.
3. **2 moby na pull.** Zwycięzca wyszukiwania na 2 moby to też Succubus z poświęconym Voidwalkerem (rotacja z Corruption: Bane of Agony, Corruption, Immolate → Searing Pain; Shadow Bolt r1 przy walce
   dłuższej niż 20 s), a nasz build z Shadow Boltem r1 jest na levelach 40-45 najlepszy (zwycięzca tego wyszukiwania jest od niego wolniejszy o 0,4%, wariant Searing Pain o 0,5%, pozostałe
   o 2,5% i więcej). Na **całej** drodze 40-59 przy 2 mobach szybszy o 2,1% jest build Voidwalker z poświęconym Impem (Bane of Agony, Corruption → Drain Life): ma średni żal 1,6% w scenariuszach
   bez polityk (nasz 4,9%), ale bez Life Tapa traci 64,7%. Jeśli grasz po 2 moby i chcesz zostać w tym buildzie do 59, warto po levelu 45 sprawdzić doradcę respecu w aplikacji.
4. **Respec nie jest potrzebny na 40-45:** droga talentów 41-59 jest policzona razem z talentami z levelu 40 (średnio 135,1 kills/h dla Shadow Bolta r1 bez kary, 132,6 dla Searing Pain przy połowie kary).

## Build na level 40 (31 punktów)

Improved Health Funnel 2/2, Improved Imp 2/3, Demonic Embrace 3/5, Unholy Power 5/5, Fel Vitality 2/3, Demonic Energies 2/2, Improved Sayaad 2/3, **Demonic Sacrifice 1/1**,
Demonic Brand 2/3, **Soul Link 1/1**, Demonic Knowledge 3/3, Master Demonologist 5/5, **Demonic Pact 1/1**. Razem 31, wszystkie w talentach, które model ocenia.

- 20 punktów jest takich samych we wszystkich pięciu przeszukaniach (ziarno 1 i 2, obie kary, 2 moby): Improved Health Funnel 2, Demonic Energies 2, Demonic Knowledge 3, Master Demonologist 5,
  Unholy Power 5, Soul Link, Demonic Sacrifice, Demonic Pact. Pozostałe 11 (Demonic Embrace, Fel Vitality, Demonic Brand, Improved Imp, Improved Sayaad, a przy karze za rangę też Demonic Aegis
  i Decimation) przeszukania rozkładały różnie: to w większości punkty o małym wpływie (Improved Imp wzmacnia tylko Firebolt Impa, którego tu nie używasz), a różnica wyników między przeszukaniami
  to 0,5 kills/h.
- Demonic Pact (rząd 6, wymaga Soul Link i 30 punktów w drzewku) to talent, który odblokowuje 31. punkt z levelu 40. Z danych: Pact sprawia, że Sacrifice przetrwa przywołanie innego demona,
  a przywołanie poświęconego jeszcze raz je anuluje. Sacrifice Voidwalkera to 2% many co 4 s przez 2 godziny (dane talentu w `talents.json`), a obrażenia robi Succubus.

## Punkty od 41 do 59

Kolumny nie są porównywalne w kills/h (inne założenia o karze za rangę: Searing Pain policzony przy „połowie kary", Shadow Bolt r1 bez kary, czyli tak, jak zmierzono). Zalecany jest Shadow Bolt r1.

| Level | Searing Pain: talent | kills/h | Shadow Bolt r1: talent | kills/h |
|---|---|---|---|---|
| 41 | Fel Vitality 3/3 | 129,1 | Bane 1/5 | 129,2 |
| 42 | Improved Life Tap 1/2 | 129,8 | Fel Vitality 3/3 | 129,4 |
| 43 | Suppression 1/5 | 130,3 | Demonic Aegis 1/2 | 129,0 |
| 44 | Improved Life Tap 2/2 | 133,0 | Improved Life Tap 1/2 | 132,9 |
| 45 | Improved Sayaad 3/3 | 134,1 | Bane 2/5 | 133,1 |
| 46 | Suppression 2/5 | 137,5 | Suppression 1/5 | 136,7 |
| 47 | Demonic Embrace 4/5 | 136,0 | Bane 3/5 | 135,5 |
| 48 | Demonic Aegis 1/2 | 137,0 | Improved Sayaad 3/3 | 137,0 |
| 49 | Demonic Embrace 5/5 | 134,9 | Improved Life Tap 2/2 | 135,9 |
| 50 | Demonic Aegis 2/2 | 134,8 | Suppression 2/5 | 135,3 |
| 51 | Improved Shadow Bolt 1/5 | 134,1 | Bane 4/5 | 135,3 |
| 52 | Demonic Brand 3/3 | 134,0 | Bane 5/5 | 137,7 |
| 53 | Improved Shadow Bolt 2/5 | 132,3 | Improved Voidwalker 1/3 | 136,2 |
| 54 | Improved Shadow Bolt 3/5 | 134,6 | Cataclysm 1/3 | 138,1 |
| 55 | Bane 1/5 | 133,1 | Aftermath 1/5 | 136,6 |
| 56 | Bane 2/5 | 130,7 | Cataclysm 2/3 | 136,2 |
| 57 | Cataclysm 1/3 | 129,4 | Aftermath 2/5 | 135,7 |
| 58 | Improved Shadow Bolt 4/5 | 129,5 | Demonic Aegis 2/2 | 135,9 |
| 59 | Cataclysm 2/3 | 128,8 | Cataclysm 3/3 | 134,0 |

Pierwsze pięć punktów to w wariancie Searing Pain: **Fel Vitality 3/3, Improved Life Tap (dwa punkty), Suppression, Improved Sayaad 3/3**; w wariancie Shadow Bolt r1: **Bane 1/5, Fel Vitality 3/3,
Demonic Aegis 1/2, Improved Life Tap 1/2, Bane 2/5** (Bane skraca cast Shadow Bolta i Immolate). Plany do importu w „Własny build": `final_A_sp.build.json` (Searing Pain) i `final_m1.build.json`
(Shadow Bolt r1). Pełne raporty: `final_A_sp.md` i `final_m1.md`.

## Rotacja, pet i Life Tap

- **Shadow Bolt r1 (zalecany):** Immolate zawsze, Bane of Agony gdy czas zabicia ≥ 12 s, filler Shadow Bolt **rank 1** (nie wyższy), Drain Life gdy HP ≤ 70%.
- **Searing Pain (zapas):** Bane of Agony zawsze, Immolate gdy oczekiwany czas zabicia ≥ 6 s, filler Searing Pain, Drain Life gdy Twoje HP ≤ 70%.
- Bez Curse of the Elements (rotacja go nie zawiera). Średni czas zabicia moba w tym buildzie na levelu 40 to 16,9 s, więc progi 6 i 12 s spełnia prawie każda walka.
- **Pet:** przywołaj Voidwalkera, użyj Demonic Sacrifice, potem przywołaj Succubusa. Nie przywołuj Voidwalkera ponownie (anuluje poświęcenie), a po 2 godzinach powtórz Sacrifice.
- **Life Tap** (polityka `BEST_1MOB`): w walce gdy mana < 60% i HP > 80%, albo mana < 20% i HP > 30%; między mobami gdy HP ≥ 65% i mana < 90%; przerwa na jedzenie i picie poniżej 40% HP.
  Przy 2 mobach (`BEST_2MOB`): w walce gdy mana < 50% i HP > 50%; między mobami przy HP ≥ 65%; przerwa poniżej 50% HP.
  **Wariant z Searing Pain bardziej zależy od Life Tapa:** bez niego daje 108,5 kills/h wobec 124,8 u Shadow Bolta r1 (całe 41-59, 1 mob).

## Test w grze: wynik i powtórka na 40 (2 minuty)

**Wynik z 30.11 (level 36, Shadow spell damage 105):** opis Shadow Bolt rank 1 to 12-17 bez spell damage (spell damage 0 na golasa) i 64-69 w eq, czyli bonus 0,49 na punkt (model: 0,486). W logu walki
16 zwykłych trafień: 64, 75, 67, 62, 72, 61, 66, 60, 61, 62, 71, 64, 61, 62, 62, 70 (średnia 65,0; jedno trafienie krytyczne 106 = 1,5 × 70 pominięte). Rozrzut 60-75 jest szerszy niż 64-69 z opisu,
ale średnia zgadza się z modelem bez kary (65,5; odchylenie standardowe średniej 1,2).

**Powtórka na levelu 40 (opcjonalna):** zapisz Shadow spell damage, otwórz opis rank 1, rzuć 5-10 razy w moba i weź trafienia bez krytów i resistów. Oczekiwana średnia to 14,5 + 0,486 × spell damage.
Jeśli wyjdzie wyraźnie mniej (przy 105: ok. 47 albo ok. 29), kara pojawia się od jakiejś różnicy leveli i wtedy przejdź na Searing Pain (`final_A_sp.build.json`). Talenty z levelu 40 są takie same w obu przypadkach;
zmienia się filler i kolejność punktów 41-45.

## Dlaczego uważam, że się trzyma kupy

- **Szukanie vs świeże sesje:** dla wszystkich dziewięciu kandydatów różnica między wynikiem szukania a wynikiem na 80 świeżych sesjach na level (ziarna spoza szukania) wynosi najwyżej 0,2%; nasz build ma 135,1 w obu.
- **Replikacja:** ziarno 2, kara „połowa", kara „Classic" i 2 moby dają ten sam archetyp na 20 z 20 miejsc listy. Różnią się tylko punkty elastyczne (wyżej).
- **Legalność:** talenty legalne, 50 punktów na levelu 59 (tyle ile trzeba), droga 19 punktów (raport `final_m1.md`, sekcja „Kontrole").
- **Odporność (14 scenariuszy, 9 kandydatów, 1 mob):** wariant Shadow Bolt r1 ma najmniejszy średni żal (1,4%) i najmniejszy maksymalny (4,7%, scenariusz „pesymistyczny"); następny co do średniej
  (Searing Pain z drogą z wyszukiwania z karą) ma 3,1% i 13,2%. Kolejny co do szybkości na całej drodze (Succubus z poświęconym Felhunterem, Drain Life) jest o 0,9% wolniejszy na 40-59
  i o 3,2% na 40-45, a bez Life Tapa traci 27,6%.
- **Scenariusze (kills/h na całej drodze 41-59):**

  | Scenariusz | Shadow Bolt r1 | Searing Pain |
  |---|---|---|
  | Założenia bazowe | 134,9 | 132,3 |
  | HP mobów ×1,25 | 112,7 | 112,9 |
  | HP mobów ×1,5 | 97,1 | 97,8 |
  | Obrażenia peta ×0,7 / ×1,3 | 127,9 / 141,2 | 125,8 / 137,6 |
  | Drain ×0,7 | 125,4 | 122,3 |
  | Pesymistyczny (HP ×1,5, pet ×0,7, Drain ×0,7) | 85,2 | 83,9 |
  | 2 moby na pull | 129,1 | 127,0 |
  | Sprzęt questowy / dobry | 116,2 / 152,4 | 115,4 / 150,2 |
  | Bez Life Tapa / reguła użytkownika | 124,8 / 131,5 | 108,5 / 132,3 |

## Czego model nie widzi (ryzyka)

- **Kara za niską rangę:** zmierzona na levelu 36 (brak kary); sprawdź jeszcze raz na 40 (wyżej), bo mogłaby zależeć od różnicy leveli i nie jest sprawdzona dla innych niskich rang (np. Shadow Bolt r2 ma w danych 22-27).
- **HP mobów na Forever** jest szacunkiem (`mob_hp_mult` = 1, Blizzard tylko pisze, że podniósł HP wyższych leveli). Przy ×1,25 kills/h spada o około 16% (112,7), przy ×1,5 o około 28% (97,1). Przy ×1,25 prowadzą
  buildy z Voidwalkerem (Voidwalker z poświęconym Impem 115,7, Succubus z poświęconym Felhunterem 115,0) przed naszym o 2,0-2,7%; przy ×1,5 górne buildy mieszczą się w przedziale 95,6-97,9 (nasz 97,1; wariant Searing Pain
  z wyszukiwania z karą 97,9). Zmierz HP kilku mobów (`docs/forever-model-limits.md`) i podstaw `--param mob_hp_mult=...`.
- **Threat** Searing Pain i pet jako jedyny tank (Soul Link) są w modelu uproszczone.
- **Destruction** nie może wygrać, bo jego kluczowe talenty są poza modelem (17 talentów bez efektu). Wynik znaczy „najlepszy z tego, co model umie policzyć".
- **Nie ma modelu XP z questów**; waga levelu to tylko XP do następnego levelu, a absolutne kills/h zależą od sprzętu (profil „przeciętny"; „dobry" daje około +13%, „questowy" około −14%).

## Jak to odtworzyć

```bash
# Odkrywanie na levelu 40 (1 mob), ok. 25-50 min na przebieg przy 4 wątkach
npm run forever:discover -- --level 40 --profile average --seed 1 --mobs 1 --policy BEST_1MOB --workers 4 --out /tmp/l40_m1 --state /tmp/l40_m1.state.json
# to samo przy karze „Classic" (--param downrank_penalty_model=classic), na ziarnie 2 (--seed 2) albo przy 2 mobach (--mobs 2 --policy BEST_2MOB)

# Plan 41-59 z odpornością i porównaniem czasu (kilka plików naraz)
npm run forever:plan -- --discover /tmp/l40_m1.json --discover /tmp/l40_m1_dr_classic.json --level 40 --to 59 --out /tmp/final_m1

# Ten sam build, dwa fillery, trzy modele kary (tabela w punkcie 2)
npm run forever:filler-ab -- --a /tmp/l40_m1.json --b /tmp/l40_m1_dr_classic.json --level 40 --path bane,fel_vitality,demonic_aegis,improved_life_tap,bane --penalty none,partial,classic
```

Wariant Searing Pain (`final_A_sp`) to talenty zwycięzcy Shadow Bolta r1 z rotacją Searing Pain, policzone z `--param downrank_penalty_model=partial`; ten plik wejściowy był ułożony ręcznie, więc w
repozytorium są jego wyniki (`final_A_sp.md`, `.build.json`), nie plik wejściowy.
