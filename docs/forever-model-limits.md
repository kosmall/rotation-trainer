# Ślepe plamy modelu i co zmierzyć w grze

Stan na 2026-11-30. Dokument odpowiada na dwa pytania: czego symulator Forever nie ocenia (więc czego wynik nie może pokazać) i które liczby
warto zmierzyć w grze, żeby wynik był pewniejszy. Szczegóły danych są w `docs/forever-data-ledger.md`.

## 1. Czego model nie ocenia

**Talenty bez efektu w modelu (17 z 52).** Wyszukiwarka traktuje je jak puste punkty: ich wartość dla wyniku jest zero, więc może je wydawać „za darmo"
tam, gdzie nic lepszego nie ma, ale też nie może ich docenić.
- Affliction: Grim Reach, Amplify Curse, Curse of Exhaustion.
- Demonology: Master Summoner, Decimation, Fel Domination, Improved Felhunter.
- Destruction: Destructive Reach, Molten Skin, Shadowburn, Intensity, Conflagrate, Pyroclasm, Bane of Havoc, Fire and Brimstone, Shadow and Flame, Incinerate.

**Czary i mechaniki, których nie ma w symulacji:** różdżka (wand), Healthstone, Fear, Death Coil, Hellfire, Rain of Fire, Soul Fire, Shadowburn, Conflagrate,
Incinerate, Health Funnel w trakcie walki, krytyki peta jako takie (są wliczone w zmierzoną średnią). Zob. ledger, sekcje 4 i 5.

**Skutek dla wyboru.**
- Build Destruction jest oceniany najsłabiej: jego najważniejsze talenty są poza modelem, więc narzędzie nie może ani go znaleźć, ani wykluczyć. Wynik „Demonology
  albo Affliction wygrywa" znaczy „wygrywa wśród tego, co model umie policzyć".
- Każdy build ma w planie liczbę punktów bez efektu w modelu (`forever:plan`: kolumna „Punkty bez efektu"; eksport planu: linia „Punkty, których model nie ocenia").
  Im ich mniej, tym pewniejsza ocena. Gdzie je wydasz, wybierasz sam.
- Zmiana patcha dotycząca tych talentów nic nie zmieni w wynikach, dopóki ich nie opiszemy w danych.

## 2. Co zmierzyć w grze

Kolejność: najpierw założenia, które w scenariuszach odporności (`Sprawdź odporność`, `forever:plan`) przestawiały zwycięzcę lub kolejność buildów w nocnym przebiegu
(`docs/forever-build-40-45.md`): kara za niską rangę, HP mobów, obrażenia peta, siła Drain; reszta wg wagi dla wyniku. Wartości domyślne są z `src/forever/data/params.json`
(pole `verify: true` = szacunek, którego nie potwierdzono w grze; część ma źródło pośrednie). Nie testowałem tych kroków w grze; to protokół do sprawdzenia.

| Parametr | Domyślnie | Co to jest | Jak zmierzyć |
|---|---|---|---|
| `downrank_penalty_model` | `none` | czy czar niskiej rangi traci spell power (`none`, `partial` = połowa kary z Classic, `classic`: współczynnik ×(1 − (20 − poziom czaru) × 0,0375) dla czarów poniżej levelu 20) | **Zmierzone 30.11 na levelu 36: brak kary** (Shadow Bolt r1, 16 trafień przy Shadow 105: średnia 65,0, model bez kary 65,5). Nie sprawdzone na 40+ ani dla innych niskich rang; sprawdź opisem i rzutami jak w `docs/forever-build-40-45.md` |
| `mob_hp_slope` | 0,012 | HP mobów Forever względem tabeli Classic: `1 + slope × (60 − level)`. **Zmierzone 30.11 na levelach 30-35** (×1,36 … ×1,30, wszystkie moby jednego levelu mają to samo HP); wyżej to ekstrapolacja | na levelu 40 i 45 zapisz HP kilku zwykłych mobów (log z zaawansowanymi polami: pole „max HP" celu w zdarzeniach obrażeń, albo ramka celu) i porównaj z `mob.hp` w `classic_base.json` × `mobHpFactor`; wynik wpisz w `foreverObserved.mobHp` |
| `mob_hp_mult` | 1 | dodatkowy mnożnik HP mobów ponad ten trend (oś wrażliwości 0,8 / 1 / 1,25) | jak wyżej |
| `pet_dmg_mult` | 1 (melee demonów od hotfixu z 8.12: ×0,8, wliczone w model) | obrażenia peta względem tabel | obrażenia peta z dziennika walki w kilku walkach, na sekundę walki, dla tego samego peta i levelu |
| `drain_dmg_mult` | 1 (ticki Drain Life od hotfixu z 11.12: rangi 1-4 +20%, ranga 5 +9%, ranga 6 bez zmian) | siła Drain Life i Drain Soul | wartość ticka Drain Life z dziennika walki przy znanej mocy zaklęć (pokaże też, jak gra zaokrągla wartości po hotfixie) |
| `transition_sec` | 8 | czas między końcem walki a pierwszym czarem w następnym pullu | stoper na własnej trasie, średnia z około 20 pulli |
| `mob_swing_sec`, `mob_dmg_mult` | 2, 1,15 (od hotfixu z 1.12: obrażenia mobów w świecie +20%, wartość to nasz szacunek 0,96 x 1,20) | atak mobów (decyduje o odpoczynku i zgonach) | obrażenia i odstęp ataków z dziennika walki |
| `pet_hit_chance` | 0.92 | trafienie peta | trafienia i pudła z dziennika walki |
| `life_tap_spirit_coeff`, `life_tap_mana_per_health` | 1, 1 | siła Life Tapa | mana zyskana na Life Tap przy znanym Spirit |
| `pet_ooc_regen_pct_per_sec` | 0.0063 | regeneracja HP peta poza walką (zmierzona dla Voidwalkera) | tylko dla innych demonów |

## 3. Pętla: zmierz, podstaw, przelicz

1. Zmierz wartość (tabela wyżej).
2. Podstaw ją w CLI: `npm run forever:plan -- --discover <wynik.json> --level 40 --to 59 --param transition_sec=4 --param mob_hp_slope=0.015` (to samo `--param`
   jest w `forever:discover`; w `forever:plan` jest też w każdym scenariuszu odporności, a zmierzony `mob_hp_mult` skaluje scenariusze HP).
3. Porównaj raport z poprzednim: czy zwycięzca albo kolejność dróg się zmieniły. Jeśli nie, ta niepewność nie ma znaczenia dla wyboru i nie warto jej mierzyć dalej.
4. Jeśli zmieniła, podstaw wartość na stałe w `params.json` (z `verify: false` i źródłem) i przelicz wyszukiwanie (`forever:discover`).
