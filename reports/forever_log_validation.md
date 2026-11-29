# Symulator Forever a gra: dwa nagrania combat logu (28 XI 2026)

Postać: gnom warlock, level 35, Voidwalker, build Drain Life (Suppression 4, Improved Corruption 5, Soul
Harvest 1, Grim Reach 2, Improved Drains 2, Improved Life Tap 2, Improved Bane of Agony 2, Pandemic 3,
Siphon Life 1, Soul Siphon 3, Shadow Mastery 1).

| Nagranie | Czas | Zabite moby (level 30-32) | Zdrowie postaci | Uwagi |
|---|---|---:|---:|---|
| 1 | 17:37-17:45 | 15 (Torn Fin Oracle i Tidehunter) | 1124 | rotacja DT_SS bez zmian |
| 2 | 19:01-19:15 | 26 (Cave Yeti i Ferocious Yeti) | 1584 | CoE, różne fillery, Eureka!, Health Funnel, jedna walka z 2 mobami |

Walki z ok. 17:54-18:11 są tylko w logu addonu (22 pulle), bo combat log był wtedy wyłączony.
Talenty w nagraniu 2 przyjąłem jak w nagraniu 1 (ticki są identyczne); spell power w obu to 108.

## 1. Sprawdzian całościowy

Symulator dla tej postaci z nagrania 2, w trzech krokach (400 walk, mob na levelu 35, rotacja DT_SS bez CoE):

| Wariant | Czas zabicia | Udział peta w obrażeniach |
|---|---:|---:|
| symulator bez zmian | 16,8 s | 15,3% |
| zdrowie i obrażenia moba jak w logu | 17,9 s | 15,4% |
| do tego obrażenia peta x0,68 | 18,9 s | 11,0% |
| **gra** (24 walki z jednym mobem) | **20,0 s** | **10,9%** |

Tabela powstała przed poprawkami z sekcji 6. Po ich wprowadzeniu (razem z Consume Shadows) symulator daje dla
tej postaci i mobów z logu 127,4 zabić na godzinę przy zabiciu w 17,5 s, a w nagraniu 2 było 122 i 20,0 s
(przy mieszanej rotacji gracza). Używa przy tym Consume Shadows ok. 3 razy na 26 zabić (gracz: 2 razy i raz
Health Funnel).

**Korekta (29 XI):** wcześniejsza wersja tego raportu podawała dla tej postaci 119,8 zabić na godzinę i tabelę
sposobów gry liczoną omyłkowo z Succubusem zamiast Voidwalkera. Liczby w tej sekcji i w sekcji 4 są poprawione.

## 2. Zgodne z grą

| Co | Gra | Symulator |
|---|---|---|
| Ticki Corruption / Siphon Life / Drain Life (3 efekty) | 56 / 16-17 / 51-52 | 56 / 17 / 52 |
| Bane of Agony po poprawce | 24 / 32 / 40 | 24 / 32 / 40 |
| Curse of the Elements ranga 2 | koszt 100, +6% obrażeń cienia | tak samo |
| Eureka! | +10% Drain Life i Shadow Bolt, bez zmian na Corruption i Siphon Life | tak samo |
| Shadow Bolt ranga 1 | 1,7 s, 25 many, średnio 68 (rozrzut 62-78) | 1,7 s, 25 many, 68 |
| Shadow Bolt ranga 5 (2 trafienia) | 3,0 s, 160 many, 184-186 | 3,0 s, 160 many, 180 |
| Health Funnel ranga 3 | leczy 43/s przez 10 s, kosztuje 24 zdrowia i 17/s | tak samo |
| Life Tap przy Spirit 91-92 | 231 zdrowia za 277-278 many | 232 za 278 |
| Przerwa między walkami | mediana 8,6 s (nagranie 2), ok. 10 s (nagranie 1) | 8 s |
| Obrażenia moba przed pancerzem (bez Enrage) | 45-50 co 2,0 s | 51 co 2,0 s |

Immolate ranga 4 wychodzi w grze o ok. 4-5% słabiej (82 i 31-32 wobec 86 i 33), ale to tylko jedno rzucenie.

## 3. Rozbieżności

| Co | Gra | Symulator | Próbka | Pewność |
|---|---|---|---|---|
| Zdrowie mobów na levelu 30 / 31 / 32 | 1366 / 1439 / 1511 | 1003 / 1066 / 1131 (gra x1,34-1,36) | 41 mobów, 2 rodziny, identyczne | wysoka |
| Obrażenia Voidwalkera na cios (z krytami i pudłami) | 17,3 | 25,7 (gra ok. x0,67) | 392 ciosy | wysoka |
| Zdrowie Voidwalkera | 1499 + 2 x Stamina gracza (1661 i 1753) | 1990 + 2 x Stamina | 2 komplety ekwipunku | wysoka |
| Koszt Torment na tym levelu | 65 many | 20 many (wartość niższej rangi) | ponad 130 rzuceń | wysoka |
| Mana peta poza walką | 9,2-9,7 na sekundę (w walce 5,3) | 0,5 | wiele przerw | wysoka |
| Zdrowie peta poza walką | skoki po 5,3% maksimum, średnio 0,6-0,7%/s | 2,6%/s | ok. 40 skoków | średnia |
| Consume Shadows (pet leczy się sam) | ok. 820 zdrowia za 215 many | brak | 3 użycia | pewne, że istnieje |
| Krytyki peta | ok. 4% | brak | 392 ciosy | średnia |
| Thrill of Adventure po zabiciu moba | ok. 22-25 many i 11-16 zdrowia | brak | 40 buffów | pewne, że istnieje |
| Regeneracja many poza walką, na 2 s | 35-39 | 31-33 | nagranie 2: 363 s | średnia |
| Mana maksymalna (nagranie 1) | 2313 | 2360 | 1 postać | przyczyna nieznana |
| Moby czarujące i Enrage | Lightning Bolt, leczenie, Frost Nova, Enrage | moby tylko biją | 2 rodziny | pewne, że istnieją |

Własne czary ani razu nie spudłowały (moby były 3-5 leveli niżej, więc to nic nie mówi o mobach na tym samym
levelu). Krytyki ticków: 4,0% w nagraniu 1 i 7,5% w nagraniu 2, zawsze x2.

## 4. Sposoby gry z nagrania 2

### Z samego logu (za mała próbka, żeby rozstrzygać)

Walki z jednym mobem, bez tej zaczętej od Health Funnel.

| Grupa | Walki | Czas zabicia |
|---|---:|---:|
| bez CoE | 10 | 19,4 s |
| CoE po DoT-ach | 9 | 19,2 s |
| CoE przed DoT-ami | 4 | 20,9 s |
| filler Drain Life | 17 | 19,3 s |
| filler Shadow Bolt | 3 | 21,3 s |
| filler mieszany | 3 | 19,7 s |
| z Eureka! | 5 | 19,2 s |
| bez Eureka! | 18 | 19,7 s |

Różnice mieszczą się w rozrzucie między walkami, a grupy nakładają się (dwie z czterech walk "CoE przed
DoT-ami" to walki z Shadow Boltem).

### W symulatorze

600 sesji na wiersz, ta postać z Voidwalkerem, level 35, zdrowie i obrażenia mobów z logu, symulator z
poprawkami z sekcji 6.

| Sposób gry | 1 mob: zabić/h | 2 moby: zabić/h | 2 moby: śmierci peta/h |
|---|---:|---:|---:|
| filler Drain Life | 127,4 | 118,3 | 3,1 |
| to samo + Eureka! | 127,9 | 119,1 | 3,5 |
| + Immolate | 126,1 | 115,9 | 0,0 |
| + Curse of the Elements (rzucane jako pierwsze) | 120,8 | 112,5 | 3,7 |
| filler Shadow Bolt ranga 1 | 105,8 | 103,0 | 0,5 |
| filler Shadow Bolt maksymalnej rangi | 107,0 | 104,6 | 0,0 |

Dla tej postaci: Drain Life jako filler, bez Curse of the Elements, z Eureka! (zysk z niej jest mały). Immolate
kosztuje ok. 1-2,5 zabicia na godzinę, a przy 2 mobach ratuje peta. Postać nie ginie w żadnym wariancie.
Symulator rzuca CoE tylko przed DoT-ami, więc wariantu "po DoT-ach" nie porównałem.

## 5. Czego brakuje w nagraniach

Wrack, Drain Soul, jedzenie i picie, śmierć, więcej walk z 2 mobami, inne demony, moby na levelu postaci lub
wyższym.

## 6. Poprawki symulatora

1. **Wprowadzone 28 XI** (rejestr danych, sekcja 13). Voidwalker: obrażenia x0,675, bazowe zdrowie x0,7535,
   koszt Torment według rangi. Wszystkie demony: regeneracja zdrowia 0,63%/s i many 1,15%/s poza walką,
   0,65%/s w walce. Tabele w sekcjach 2 i 3 oraz tabela w sekcji 1 pokazują stan sprzed tej poprawki.
2. **Wprowadzone 29 XI:** Consume Shadows (ranga według levelu, 10 s poza walką, poniżej 70% zdrowia peta,
   w czasie jedzenia i Health Funnel bez dodatkowego postoju).

Niewprowadzone:

3. Zdrowie mobów x1,35 (zmierzone na levelach 30-32, dla wyższych to założenie).
4. Buff po zabiciu moba.
5. Import ekwipunku: odczytywać opis "healing done by up to X and damage done by up to Y".

Pomiary pochodzą z jednej postaci na jednym levelu, więc dla innych leveli i demonów to założenia.
