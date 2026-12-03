# Shadow Bolt r1 kontra Affliction Wrack, levele 40-50 (2026-12-03)

Szukane: najlepszy build na levele 40-50 z Shadow Bolt rank 1 i najlepszy build Affliction z Wrackiem (talenty, rotacja, pety, droga talentów 41-50), potem ich porównanie. Ustawienia wszędzie: profil average, 1 mob na pull, polityka „Najlepsza", levele ważone XP do następnego levelu.

## Wynik

**Build z Shadow Bolt r1 przechodzi levele 40-50 o 6,3% szybciej niż build z Wrackiem.** Wynik pochodzi z 1000 sesji na level, sparowanych i ważonych XP (`duel_polished.md`). Różnica jest istotna na każdym levelu.

| | SB r1 | Wrack |
|---|---|---|
| Archetyp | Demonology 0/31/0 na 40, Succubus (Voidwalker poświęcony) | Affliction 31/0/0 na 40, Voidwalker |
| Rotacja | Agony, Corruption, Immolate → Shadow Bolt r1; progi TTK: Agony 12 s, Corruption 12 s, Immolate 0 s; Drain Life przy HP ≤ 70%; Searing Pain (Demonic Brand) po DoT-ach | Agony, Corruption, Siphon Life → Wrack; progi TTK: Agony 6 s, Corruption 6 s, Siphon Life 12 s; Shadow Bolt, gdy pet nie żyje |
| kills/h L40 / L45 / L50 | 113.3 / 122.6 / 131.6 | 103.2 / 118.0 / 125.9 |
| kills/h L41-50 (ważone XP) | 123.9 | 116.5 |
| HP na zabicie | +230…+295 (Drain Life leczy) | −6…−104 |
| Przestój | 6–13% | 15–22% |
| Zgony/h | 0 | do 0,18 |
| Import („Własny build" → Importuj) | `duel_polished.1.build.json` | `duel_polished.2.build.json` |

Odporność werdyktu, czyli te same dwie drogi w 14 scenariuszach: SB r1 wygrywa w 12.
- Wrack jest szybszy tylko w scenariuszu pesymistycznym (HP mobów ×1,25, pet ×0,7, Drain ×0,7), o 2,4%, i przy 2 mobach na pull, o 1,5%.
- Przy samym Drain ×0,7 przewaga SB r1 spada do 0,3%. Siła Drain Life to największa niepewność tego werdyktu.
- Bez Life Tapa build z Wrackiem traci najwięcej: SB r1 jest wtedy szybszy o 29,7%.

## Jak szukane

1. **Discovery na levelu 40**: talenty × rotacje × pety, a potem mieszanie rotacji (drugi filler z warunkiem, osobne progi TTK dla każdego DoT-a, kolejność Searing Pain wobec DoT-ów). Każda rodzina liczona z 2 ziarnami (średni i duży budżet).

   | Plik | Ziarno | Kombinacje | Mieszane warianty | W głąb | Symulacje | Czas | Najlepszy (kills/h) |
   |---|---|---|---|---|---|---|---|
   | `discover_L40_sb1` | 1 | 4032 | 5066 | 640 | 331 571 | 7 min | 113.3 |
   | `discover_L40_sb1_big` | 2 | 4032 | 10 108 | 1800 | 669 140 | 1 h 29 min | 112.1 |
   | `discover_L40_wrack_req` | 1 | 16 128 | 2473 | 640 | 317 530 | 21 min | 101.9 |
   | `discover_L40_wrack_req_big` | 2 | 16 128 | 5025 | 2400 | 746 088 | 39 min | 102.4 |
   | `discover_L40_wrack_no_require` | 1 | 16 128 | 4036 | 640 | 393 220 | 17 min | 113.3 (bez Wracka, patrz niżej) |

   Oba ziarna wskazały ten sam archetyp i ten sam szkielet rotacji. Różnią się progami TTK. W SB r1 lepszy jest wariant z ziarna 1 (o ok. 1%), w Wracku z ziarna 2 (o 0,5%). Dla porównania znane buildy: DEMO_SAC_SB1 ma 112.2–112.4, AFF_WRACK 91.4–91.5.

2. **Plan 40-50** (`plan_*_L40_50`): najlepsze buildy z obu plików discovery, do 3 na archetyp, uzupełnione drogą talentów do 50 (greedy plus lokalne szukanie). Do tego tuner rotacji po levelach, weryfikacja na świeżych sesjach i 14 scenariuszy odporności.
3. **Pierwszy pojedynek** (`duel_sb1_vs_wrack`): 3 najlepsze drogi z każdego planu, każda grana z regułami tunera i bez nich, 1000 sesji na level. Wynik: SB r1 szybszy o 6,4%. Build SB r1 gra lepiej **bez** reguły tunera („bez Immolate od 44"), o 0,1%.
4. **Dopracowanie talentów** (`polish_*`): lokalne szukanie po talentach na 40 i po punktach 41-50. Dozwolone ruchy: zamiana punktu, zamiana kolejności, przeniesienie punktu na inny level, wymiana punktu z 40 z punktem z drogi. Każdy ruch sprawdzany jest na sparowanych sesjach: 200 na przesiew, 2000 na potwierdzenie i 2000 świeżych na końcową weryfikację.
   - SB r1: −0,05% czasu. Punkt z Decimation (model jej nie ocenia) idzie do Demonic Aegis 2/2, a Improved Corruption przed Suppression.
   - Wrack: −0,25% czasu. Pandemic 3/3 już na 40, Unholy Power zamiast Improved Health Funnel, Improved Voidwalker zamiast Fel Vitality.
5. **Końcowy pojedynek** (`duel_polished`): dopracowane buildy, te same ziarna co w pojedynku z punktu 3.

## Uwagi

- **Punkty bez efektu w modelu.** Model wolał Demonic Aegis 2/2 od Decimation 1, ale zysk to tylko 0,05%, a efektu Decimation model nie liczy. Rozdanie tego punktu zostaw sobie. To samo dotyczy Grim Reach 1 w buildzie z Wrackiem.
- **Wariant SB r1 bez Drain Life** (#8 w `plan_sb1_L40_50`: Succubus z poświęconym Felhunterem, Shadow Bolt r1, Shadow Bolt przy więcej niż 1 mobie). W bazie jest wolniejszy o 5,7%, ale w scenariuszu pesymistycznym wygrywa z #5 (97,7 vs 94,5 kills/h).
- **Wrack bez wymogu talentu.** Discovery z fillerami Wracka bez `--require wrack` znalazło buildy Demonology z Drain Life, w ogóle bez Wracka. Filler „Wrack na pojedynczych, inaczej Drain Life" nie wymaga talentu. Najlepszy z nich (Agony, Corruption → Drain Life, Shadow Bolt r1 przy więcej niż 1 mobie, Searing Pain po DoT-ach) ma na 40 tyle samo co najlepszy SB r1: 113.3.
