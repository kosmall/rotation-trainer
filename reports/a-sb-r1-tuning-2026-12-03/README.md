# Dostrajanie `A_SB_R1` (2026-12-03)

Szukane: czy wbudowany build `A_SB_R1` da się jeszcze przyspieszyć. Sprawdzone były rotacja, talenty, pety i główny filler, na levelach 40-59.

Ustawienia:
- profil average, polityka „Najlepsza, 1 mob”, 1 mob na pull; 2 moby osobno, z polityką „Najlepsza, 2 moby”;
- czas to suma wag XP leveli podzielonych przez kills/h, czyli czas przejścia leveli (jak w `forever:plan-duel`);
- wszystkie porównania są sparowane: oba buildy grają te same sesje. Ujemny wynik oznacza, że build jest szybszy od obecnego `A_SB_R1`.

## Wynik

**Z Shadow Bolt r1 jako głównym fillerem `A_SB_R1` jest już na optimum.** Przeszukane zostały pojedyncze zmiany rotacji i pary zmian na każdym levelu, a potem dopracowane talenty. Razem dało to tylko −0,06% czasu na 40-59.

**Dużo daje dopiero Drain Life jako główny filler od levelu 46.** Najlepszy build z wyszukiwania to hybryda:
- do 45 gra Shadow Boltem r1 jak `A_SB_R1` (na 45 też bez Immolate), z tymi samymi talentami do 43;
- od 46 gra Agony, Corruption i Drain Life, a Shadow Bolta r1 tylko na dobicie (TTK ≤ 5 s) na 46-48 i 58-59;
- przy 2 mobach ma własne reguły.

Hybryda jest w aplikacji jako wbudowany build **`A_SB_R1_DL`**, obok niezmienionego `A_SB_R1`.

Hybryda wobec obecnego `A_SB_R1`, czas, 600 sparowanych sesji na level:

| | 40-50 | 51-59 | 40-59 |
|---|---|---|---|
| 1 mob na pull | −1,43% | −3,35% | −2,44% |
| 2 moby na pull | −2,97% | −7,17% | −5,21% |

Hybryda wygrywa z obecnym `A_SB_R1` w 13 z 14 scenariuszy odporności. Przegrywa tylko bez Life Tapa, bo Drain Life zużywa dużo many.

Wygrywa też wtedy, gdy model przeszacowuje siłę Drain Life: przy Drain ×0,7 o 0,22%, w scenariuszu pesymistycznym o 0,88% (szczegóły w „Odporność”).

Drain Life już od 40 jest w bazie szybszy o kolejne 0,2%, ale przy słabszym Drain Life przegrywa.

## Warianty

| Wariant | Co zmienia | Czas 40-59, bazowo | Wygrywa w scenariuszach odporności |
|---|---|---|---|
| 1. Zostaje SB r1 (`builds/opt1.json`) | tylko talenty na 58-60 (Bane, Improved Bane of Agony, Pandemic) | −0,06% | 10 z 14 (1 remis, 3 przegrane o ≤ 0,05%) |
| 2. Drain Life, SB r1 na dobicie (`builds/opt2.json`) | od 44 Drain Life, gdy TTK ≥ 15 s, potem Shadow Bolt r1; inna droga talentów | −1,87% | 12 z 14 |
| 3. Drain Life od 40 (`builds/opt3f.json`) | Drain Life jako główny filler od 40; talenty pod Drain Life | −2,66% | 11 z 14 |
| **Hybryda** (`builds/hybf.json`) | **SB r1 do 45, Drain Life od 46; talenty pod oba** | **−2,44%** | **13 z 14** |
| dla porównania: `DEMO_SAC_SB1` | | +0,62% | |

## Hybryda w szczegółach

### Talenty

Talenty na 40 i pet są takie jak w `A_SB_R1`: Succubus, Voidwalker poświęcony. Inaczej rozdane są punkty 41-60.

| Level | `A_SB_R1` | Hybryda |
|---|---|---|
| 41-42 | Improved Life Tap 2/2 | Improved Life Tap 2/2 |
| 43 | Improved Corruption 1/5 | Improved Corruption 1/5 |
| 44-45 | Suppression 2/5 | Improved Corruption 3/5 |
| 46-48 | Improved Drains 3/3 | Improved Drains 3/3 |
| 49 | Bane 1/5 | Suppression 1/5 |
| 50 | Improved Corruption 2/5 | Suppression 2/5 |
| 51 | Improved Corruption 3/5 | Fel Concentration 1/3 |
| 52 | Fel Concentration 1/3 | Improved Corruption 4/5 |
| 53 | Fel Concentration 2/3 | Fel Concentration 2/3 |
| 54 | Fel Concentration 3/3 | Improved Corruption 5/5 |
| 55 | Improved Corruption 4/5 | Fel Concentration 3/3 |
| 56 | Improved Corruption 5/5 | Nightfall 1/2 |
| 57 | Improved Bane of Agony 1/2 | Improved Bane of Agony 1/2 |
| 58 | Pandemic 1/3 | Improved Bane of Agony 2/2 |
| 59 | Pandemic 2/3 | Pandemic 1/3 |
| 60 | Bane 2/5 | Pandemic 2/3 (Malevolence daje to samo) |

Bane wypada, wchodzi Nightfall, a Improved Corruption jest wcześniej. Suppression przechodzi z 44-45 na 49-50. Na 45 kosztuje to 0,1 kills/h. Od 46, przy Drain Life, krótszy czas rzucania Corruption (−0,4 s na rangę) i +2% obrażeń na rangę są warte więcej niż Suppression.

### Rotacja

1 mob na pull:

| Levele | Rotacja |
|---|---|
| 40-43 | jak dotąd: Agony, Corruption, Immolate → Shadow Bolt r1; progi TTK Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life przy HP ≤ 70%; Searing Pain po DoT-ach |
| 44-45 | to samo bez Immolate |
| 46-48, 58-59 | Agony, Corruption → Drain Life; Shadow Bolt r1, gdy TTK ≤ 5 s; Searing Pain po DoT-ach |
| 49-57 | Agony, Corruption → Drain Life; Searing Pain po DoT-ach |

2 moby na pull:

| Levele | Rotacja |
|---|---|
| 40-43 | jak dotąd |
| 44-45 | jak dotąd, ale Searing Pain przed DoT-ami |
| 46-55 | Agony, Corruption → Drain Life; Shadow Bolt r1, gdy TTK ≤ 5 s; Searing Pain przed DoT-ami |
| 56-59 | to samo z Searing Pain po DoT-ach |

W walce z jednym mobem (`switch_hybf.log` i `switch_old.log`, 300 pulli na level) wygląda to tak:
- **Na 46** hybryda rzuca 2,3 Drain Life na pull i dobija Shadow Boltem r1 w ostatnich ok. 1,8 s (1,1 Shadow Bolta na pull). `A_SB_R1` rzuca w tym czasie 5,9 Shadow Bolta r1 i Immolate.
- **Na 50-54** rzuca 2,9–3,1 Drain Life i żadnego Shadow Bolta.
- **Walki są krótsze**, np. na 50 17,0 s zamiast 18,0 s, na 54 16,5 s zamiast 18,0 s.

### Kills/h po levelach

Bazowe ustawienia, 1000 sparowanych sesji na level (`levelscen_final.log`):

| Level | 1 mob: `A_SB_R1` | 1 mob: hybryda | 2 moby: `A_SB_R1` | 2 moby: hybryda |
|---|---|---|---|---|
| 40 | 113.4 | 113.4 | 102.3 | 102.3 |
| 42 | 115.3 | 115.3 | 104.7 | 104.7 |
| 44 | 122.2 | 122.3 | 112.9 | 114.0 |
| 45 | 122.7 | 122.6 | 119.3 | 119.5 |
| 46 | 126.3 | 128.5 | 119.0 | 124.9 |
| 47 | 127.2 | 129.8 | 119.1 | 125.7 |
| 48 | 130.2 | 135.1 | 120.5 | 129.1 |
| 50 | 131.6 | 136.2 | 120.6 | 128.6 |
| 52 | 133.3 | 137.8 | 123.5 | 134.0 |
| 54 | 136.6 | 143.8 | 126.3 | 136.6 |
| 56 | 140.0 | 144.2 | 124.6 | 134.6 |
| 58 | 142.4 | 146.7 | 125.6 | 135.1 |
| 59 | 142.6 | 146.4 | 125.2 | 135.1 |

## Odporność

Czas na 40-59 wobec obecnego `A_SB_R1` w 14 scenariuszach odporności z `forever:plan` (niepewne założenia modelu, 2 moby, inny sprzęt, inne polityki Life Tapa), 600 sparowanych sesji na level. Warianty 1-2 z `robust.log`, reszta z `robust_final.log`. n.i. = różnica nieistotna statystycznie.

| Scenariusz | Wariant 1 | Wariant 2 | Wariant 3 | Hybryda | Hybryda 40-50 / 51-59 | `DEMO_SAC_SB1` |
|---|---|---|---|---|---|---|
| Założenia bazowe | −0,06% | −1,87% | −2,66% | **−2,44%** | −1,43% / −3,35% | +0,62% |
| HP mobów ×1,25 ponad zmierzony trend | −0,04% | −0,84% | −4,72% | **−3,98%** | −2,39% / −5,40% | −0,07% |
| HP mobów jak w Classic | −0,07% | −0,72% | −2,46% | **−2,35%** | −1,29% / −3,23% | +0,31% |
| Obrażenia peta ×0,7 | +0,01% (n.i.) | −1,95% | −3,04% | **−2,88%** | −1,82% / −3,83% | +0,58% |
| Obrażenia peta ×1,3 | −0,03% | −0,65% | −1,74% | **−1,61%** | −0,40% / −2,67% | −0,03% |
| Drain ×0,7 | −0,05% | −0,94% | +0,13% | **−0,22%** | +0,17% / −0,56% | +2,27% |
| Niska ranga czaru: połowa kary z Classic | +0,05% | −2,39% | −3,61% | **−3,13%** | −1,71% / −4,39% | −0,11% |
| Niska ranga czaru: kara jak w Classic | +0,05% | −3,53% | −4,89% | **−4,10%** | −2,15% / −5,82% | −1,11% |
| Pesymistyczny (HP ×1,25, pet ×0,7, Drain ×0,7) | +0,03% | −0,37% | +0,90% | **−0,88%** | +0,02% (n.i.) / −1,67% | +2,80% |
| 2 moby na pull | −0,06% | −0,14% | −5,30% | **−5,21%** | −2,97% / −7,17% | +1,22% |
| Sprzęt: questowy | −0,10% | −1,17% | −2,87% | **−2,56%** | −1,30% / −3,64% | +0,21% |
| Sprzęt: dobry | −0,15% | +2,51% | −0,95% | **−1,03%** | −1,16% / −0,92% | +0,76% |
| Polityka: Bez Life Tapa | −0,05% | +2,74% | +7,77% | **+5,70%** | +2,43% / +8,50% | +8,29% |
| Polityka: Reguła użytkownika | −0,03% | −2,46% | −2,86% | **−2,81%** | −1,75% / −3,74% | −0,09% |

Wnioski:
- **Wariant 3 (Drain Life od 40)** jest najszybszy w bazie, ale traci na 40-47, gdy Drain Life jest słabszy, niż zakłada model (`levelscen_final.log`). Przy Drain ×0,7 traci na 40-41 ok. 2% kills/h, w scenariuszu pesymistycznym na 40-45 od 4% do 9%. Bez osobnych reguł dla 2 mobów tracił też 15–16% przy 2 mobach na 40-43 (`levelscen.log`). Końcowa wersja (`opt3f.json`) ma już reguły dla 2 mobów z hybrydy.
- **Hybryda** oddaje część zysku z 41-45, w bazie 0,2% czasu. Za to na 40-59 nie przegrywa w żadnym scenariuszu niepewności modelu. Słabiej wypada tylko na 45-47 przy Drain ×0,7 i w scenariuszu pesymistycznym, od −0,5% do −3,0% kills/h na levelu.
- **Bez Life Tapa** buildy z Drain Life tracą najwięcej, bo Drain Life zużywa dużo many. To wybór polityki, a nie niepewność modelu: z Life Tapem hybryda jest szybsza.

## Jak szukane

1. **Rotacja globalnie** (`global.log`): hill-climb wspólnej rotacji na całe 40-59, z regułami `A_SB_R1` (bez Immolate na 44, 51-52 i od 58). Bez zmian: najlepszy ruch, próg TTK dla Immolate, dawał −0,015%.
2. **Rotacja po levelach** (`perlevel.log`, `perlevel3.log`): na każdym levelu każda zmiana o jeden krok (DoT-y, progi TTK, drugi filler z warunkiem, kolejność Searing Pain). Przesiew na 400 sesjach, potwierdzenie na 3000 świeżych, ruch brany przy istotnym zysku ≥ 0,25%. Pary zmian sprawdzał `pairs.log` (7540 wariantów).
3. **Synteza** (`synth.log`, `synth3.log`): programowanie dynamiczne wybiera rotację na każdy level z kandydatów, z karą 0,05% czasu za każdą regułę. Wynik to wariant 2: od 44 Drain Life, gdy TTK ≥ 15 s, potem Shadow Bolt r1.
4. **Talenty** (`tp.log`, `tp3.log`, `tp_sb.log`): lokalne szukanie po talentach na 40 i punktach 41-59. Dozwolone ruchy: zamiana punktu, zamiana dwóch punktów, przeniesienie punktu, wymiana punktu z 40 na punkt z drogi. Przesiew na 150 sesjach, potwierdzenie na 2000, końcowa weryfikacja na 3000. Punkt na 60 wybierany symulacją na 60. Dla rotacji z SB r1 (wariant 1) dało to tylko −0,054%.
5. **Pety** (`pets.log`): wszystkie 16 kombinacji peta i poświęconego demona na levelach 40, 44, 48, 52, 56 i 59. Succubus z poświęconym Voidwalkerem wygrywa na każdym z nich. Succubus z poświęconym Felhunterem jest prawie równy na 56 i 59 (−0,1% i 0,0%), reszta jest wyraźnie gorsza.
6. **Główny filler** (`fillers.log`, `synth4.log`, `tp4.log`): wyszukiwanie po levelach z dozwoloną zmianą głównego fillera. Drain Life wygrywa na 44-45 i 47-57 (+0,4% do +1,1% kills/h na levelu wobec wariantu 2). Synteza dała wariant 3, z Drain Life od 40, a dopracowanie jego talentów kolejne −0,22%.
7. **Odporność** (`robust.log`, `levelscen.log`): warianty 1-3 w 14 scenariuszach, potem po levelach. Wyszło, gdzie wariant 3 przegrywa: na 40-47 przy słabszym Drain Life i przy 2 mobach.
8. **Hybryda** (`levelscen_hyb.log`, `tp_hyb46.log`, `pl_hyb1.log`): SB r1 do 45, Drain Life od 46, potem dopracowanie talentów (−0,18%: Improved Corruption na 44-45 zamiast Suppression). Ponowne wyszukiwanie rotacji po levelach dodało tylko brak Immolate na 45 (+0,33%). Przejście na Drain Life od 48 jest odrobinę bezpieczniejsze, ale w bazie wolniejsze o 0,1%.
9. **2 moby** (`pl_hyb2.log`, `synth_m2.log`): to samo wyszukiwanie po levelach przy 2 mobach i synteza reguł tylko dla 2 mobów. Największy zysk daje Searing Pain przed DoT-ami na 44-55, do +3,5% kills/h na levelu. Trzy reguły dają przy 2 mobach −5,2% czasu wobec `A_SB_R1` i −1,0% wobec hybrydy, w której 2 moby grały tę samą rotację co 1 mob.
10. **Końcowa weryfikacja** (`levelscen_final.log`, `robust_final.log`): hybryda i wariant 3 z tymi samymi regułami dla 2 mobów (`opt3f.json`), na świeżych sesjach.

## Pliki

- `builds/`: buildy w formacie `builds.json` (kolejność talentów w pliku): `hybf.json` (hybryda), `opt1.json`, `opt2.json`, `opt3.json`, `opt3f.json` (wariant 3 z regułami dla 2 mobów), `builtin_sb.json` (`A_SB_R1` sprzed zmian), plany pośrednie.
- `hybryda.build.json`, `wariant3_dl40.build.json`, `wariant2.build.json`: hybryda i warianty 3 i 2 do importu w aplikacji („Własny build” → Importuj), z talentami do 60 i regułami po levelach. Wbudowany `A_SB_R1_DL` gra dokładnie tak jak zaimportowany `hybryda.build.json` (sprawdza to `tests/forever/builds-a.test.ts`).
- `scripts/`: skrypty wyszukiwania (tsx, pule wątków). Mają ścieżki bezwzględne z sesji, w której były uruchamiane.
- Logi i wyniki każdego kroku: `*.log` i `*.json` o nazwach z sekcji „Jak szukane”.

## Uwagi

- **Siła Drain Life.** To nadal największa niepewność. Hybryda zostaje szybsza od obecnego `A_SB_R1` nawet przy Drain ×0,7, ale z mniejszym zapasem. Jeśli w grze Drain Life okaże się dużo słabszy, przejście na Drain Life można przesunąć z 46 na 48: wystarczy zmienić level w dwóch regułach (1 mob od 46, 2 moby 46-55).
- **Searing Pain przy 2 mobach.** Przy 2 mobach wyszukiwanie wybrało Searing Pain przed DoT-ami na 44-55, a od 56 znowu po DoT-ach. Model nie mówi dlaczego: od 56 kolejność po DoT-ach jest lepsza o 1–2% kills/h.
- **Punkt na 60.** Pandemic 2/3 i Malevolence 1/5 dają to samo (148,3 kills/h na 60). Wzięty Pandemic.
