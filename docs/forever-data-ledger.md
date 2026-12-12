# WoW Forever data ledger (warlock leveling simulator)

Status as of 2026-11-25 (game version 1.60.1 per seemeta.com). Every number the simulator uses is
either **confirmed** from at least one Forever-specific source (listed here), or **flagged
`verify: true`** in `src/forever/data/*.json` with the reason. Anything not found is in the TODO
list at the end; the simulator needs a number there anyway, so the current stand-in is named.

Method: Wowhead Forever spell pages (`https://www.wowhead.com/forever/spell=<id>`, one page per
rank) were fetched through the web tool; they give mana, cast time, GCD, duration, tick size and
the spell power modifier per rank. Talent texts come from guildorder.com (rank 1 tooltip),
allthings.how and timesaver.gg (max rank), cross-checked; rank values are linear in rank
(23% x 3 = 70%, 7% x 3 = 20% and so on, displayed rounded). Blizzard's hotfix notes (10 Nov 2026)
fix the current Wrack and Soul Siphon.

## 1. Confirmed (with sources)

| Item | Value | Source |
|---|---|---|
| GCD | 1.5 s | Wowhead spell pages |
| Bane per rank | -0.1 s cast on Shadow Bolt, Immolate, Incinerate (0.5 s at 5/5). The earlier "1 s" reading was wrong; the players' 1.2 s rank 1 at 5/5 is exactly this | guildorder, allthings, timesaver |
| Shadow Bolt | 10 ranks; mana 25,40,70,110,160,210,265,315,370,380; cast 1.7, 2.2, 2.8, 3.0 s; SP mod .486,.629,.8,.857; rank 1 = 12-16, rank 2 = 22-27; rank levels 1,6,12,20,28,36,44,52,60,60; average damage 14,25,43,62,84,107,148,199,251,268 | Wowhead ids 686..25307; warcraft.wiki.gg; rankedboost (table) |
| Corruption | 7 ranks; 2 s cast; tick every 3 s: 10,13,22,28,40,57,73 over 12,15,18,18,18,18,18 s; SP mod 0.2 per tick; mana 35..340; levels 4,14,24,34,44,54,60. Totals match rankedboost's table | Wowhead ids 172..25311; rankedboost |
| Immolate | 8 ranks; 2 s cast; 15 s DoT, tick per 3 s 3,6,12,19,25,38,52,55; SP mod 0.2 direct / 0.13 per tick; mana 25,45,90,155,220,295,370,380; direct = rankedboost total - 5 ticks (10.8 at rank 1 per wiki) | Wowhead ids 348..25309; rankedboost verbatim table |
| Searing Pain | 6 ranks; 1.5 s; mana 45,68,91,118,141,168; SP mod 0.429; average damage 27,37,49,67,91,116; levels 18,26,34,42,50,58 | Wowhead ids 5676..17923; rankedboost |
| Bane of Agony | 6 ranks; instant; 24 s; tick every 2 s: 6,10,14,21,33,46; SP mod 0.133 per tick; mana 25,50,90,130,170,215 | Wowhead ids 980..11713 |
| Drain Life | 6 ranks; 5 s channel, leech per 1 s: 10,14,22,28,39,51; SP mod 0.1 per tick; mana 55,85,135,185,240,300 | Wowhead ids 689..11700 |
| Drain Soul | 4 ranks; 15 s channel, tick per 3 s: 17,34,54,84; SP mod 0.1 per tick; mana 55,125,210,290 | Wowhead ids 1120..11675 |
| Siphon Life | 4 ranks; instant; 30 s; leech per 3 s: 11,19,29,41; SP mod 0.05 per tick; mana 150,205,285,365 | Wowhead ids 18265..18881 |
| Wrack | 200 mana; 6 s channel, 1 s ticks; **60** damage per tick (after the 10 Nov hotfix: -30% damage and it no longer raises periodic damage); while channelling Siphon Life, Corruption, Bane of Agony tick 100% faster (skipped time carries over, durations unchanged, so the effects gain ticks: Blizzard's note "speeds up how often your periodic effects deal damage, not how long they last"); Wowhead spell 1316697: 25 per tick at level 40, SP mod 0.2002 (= 0.286 x 0.7) | warcraft.wiki.gg/wiki/Wrack, timesaver.gg, Blizzard hotfix notes, patchbot, wowhead.com/forever/spell=1316697 |
| Imp Firebolt | 7 ranks, levels 1,8,18,28,38,48,58; 2 s; mana 10,20,35,50,70,95,115; damage 6,11,15,18,25,35,44; SP mod .164,.314,.529,.571x4 | Wowhead ids 3110..11763; allthings (levels) |
| Succubus Lash of Pain | 6 ranks, levels 20,28,36,44,52,60; 12 s cooldown; mana 65,80,105,125,145,160; damage 16,22,30,36,43,50; SP mod 0.429 | Wowhead ids 7814..11780; wiki; allthings |
| Pet unlock levels | Imp 1, Voidwalker 10, Succubus/Incubus 20, Felhunter 30; Torment 5 s cooldown, 20 mana | allthings.how/?p=353577 |
| Talents (per rank) | Improved Life Tap +10% mana; Suppression +1% hit, -4% threat; Improved Corruption -0.4 s, +2%; Soul Harvest +50%/+100% regen 10 s; Improved Drains +20% at 3/3 (Drain Life/Soul/Mana only); Improved Bane of Agony +5%; Fel Concentration 70% at 3/3 (also Wrack); Pandemic +100% crit damage bonus at 3/3; Malevolence +1% crit on Shadow spells; Nightfall 2% per hit (Corruption, Drain Soul, Drain Life, Wrack), free cast time only; Soul Siphon +4% per effect per rank, 3 effects (Corruption, Siphon Life, Agony), 36% max, on Drain Life/Soul and Wrack; Shadow Mastery +2%; Improved Imp +10%; Unholy Power +2%; Demonic Aegis +15%; Fel Vitality +5%; Demonic Energies 8%/15% pet heal, Life Tap mana to pet 50%/100%; Improved Sayaad +10%; Demonic Sacrifice (Imp +15% Shadow, Succubus +15% Fire, Voidwalker 2% mana/4 s, Felhunter 3% HP/4 s); Demonic Brand 2/4/6 attacks, threat -17/-33/-50%; Soul Link 30%/+3%; Demonic Knowledge up to 100% of level; Master Demonologist 2%/rank; Demonic Pact; Improved Shadow Bolt +4% per rank Shadow damage taken for 12 s (not charges); Cataclysm -10% mana at 3/3; Aftermath +10% Immolate initial damage per rank; Ruin +20% crit bonus per rank; Agonizing Flames +3.3% damage and Searing Pain crit per rank | guildorder, allthings, timesaver (see `talents.json` `source`) |
| Tree layout | 17/19/16 talents, rows gated at 5 points, golden talents as in the task | guildorder |
| Downrank proc rule | Since 2 Nov most talents no longer lose proc chance with low ranks (Blizzard patch notes, via pcgames.de) | pcgames.de 3 Nov 2026 |
| XP to the next level | Levels 1-59: 400, 900, 1400, ... 67100 at 35, 90700 at 40, 209800 at 59 (the WoW Classic curve). Used only as the relative weight of a level in the time of a leveling path (weight = XP / 100000), not as an amount of XP | cmangos/mangos-classic `sql/base/mangos.sql`, table `player_xp_for_level` (`src/forever/data/xp.json`, flagged `verify`) |

## 2. Corrections to the first report

The first report used Classic-era numbers from memory for spell ranks and some wrong talent
mechanics. Now fixed: Shadow Bolt/Corruption/Immolate/Searing Pain/Drain/Agony tables; Suppression
is +1% hit per rank on every spell; Nightfall is not free (only instant); Pandemic doubles the crit
*bonus* (x2.0 at 3/3, not +0.3); Malevolence is all Shadow spells including Shadow Bolt; Soul
Siphon counts only Corruption, Siphon Life, Agony; Improved Shadow Bolt is a 12 s debuff, not
4 charges; Demonic Brand marks 2 attacks per rank (6 at 3/3), not 3; Improved Voidwalker is not
HP; Wrack is a 6 s channel of 60 per tick, not a 2 s cast; Fel Concentration 23%/rank; Cataclysm
10%; the Bane 0.2 s scenario is dropped (0.1 s is confirmed).

## 3. Conflicts between sources and the choice made

(Written on 25-27 Nov. Where a later section settles a point, the bullet says so: read it as history, the later section is the rule.)

- Wrack tick damage: 60 (wiki, timesaver) vs 124 (guildorder). Probably level-dependent tooltips
  (timesaver/wiki show the level the talent unlocks, guildorder shows level 60). **SUPERSEDED by
  section 7 item 6 (and section 1):** the model uses (36 + 2.5 x (level - 40) + 0.286 x SP) x 0.7 per
  tick, i.e. about 25 at level 40 and 60 at level 60; there is no 60-to-124 interpolation in the code.
  The old choice here ("60 at level 40, 124 at level 60, linear in between") is no longer used;
  guildorder's 124 stays unexplained.
- Siphon Life: 11 per 3 s (rank 1) vs 27 on guildorder (probably the top rank) vs Wowhead ranks
  11/19/29/41. Wowhead used.
- Demonic Brand: user text says "next 3 attacks"; sources say 6 attacks at 3/3 (2 per rank). Sources used.
- Brand damage rank 1 = 90-93 (guildorder, older) vs (level-26)*1.5 + 14..17 + 0.078*SP (65-68 at
  level 60). **Used: Wowhead Forever (spells 1293697/1293698, read 26 Nov): the formula at every
  rank**, the rank changes only the number of attacks. The hit is multiplied by Unholy Power and
  Master Demonologist (Fire with the Imp, Shadow otherwise), and by Soul Link (assumption). Master
  Demonologist also raises the demon's own spells (spells 23759/23761: Imp Fire, Succubus Shadow).
- Demonic Sacrifice (Wowhead Forever spell 18788, read 26 Nov): Imp +15% Shadow, Voidwalker 2%
  mana per 4 s, Succubus +15% Fire, Felhunter 3% health per 4 s. Confirmed; it differs from Classic.
- Curse of the Elements: until 27 Nov only rank 1 (+4%) was in the data. **Used: Wowhead Forever
  ranks 4/6/8/10% for 50/100/150/200 mana at levels 20/30/40/50**; it raises the demon's magic
  damage too (not its melee).
- Demon health between pulls: until 27 Nov every pull started with a full demon, for free, which
  flattered builds whose Imp holds the mob. **Used now:** the health carries over; out of combat the
  demon regains 2.6% per second (**estimate**: the cmangos Classic emulator, 13% per 5 s, not found
  for Forever; param `pet_ooc_regen_pct_per_sec`); below 70% the warlock channels Health Funnel
  between pulls (Wowhead Forever ranks, Improved Health Funnel +20% health and -15% cost per rank);
  a dead demon returns full after `pet_resummon_sec`. Not modelled: Health Funnel during a fight and
  the mana of a resummon.
- Pet critical strikes are **not modelled** (the 25 Nov hotfix fixed pet melee crit, so pets do
  crit); no chance found. Demonology results are a little low because of it.
- Life Tap: wiki "30 health -> 30 mana" at rank 1; guide summary "cost = base + Spirit, 1.2 mana
  per health". Used 1.0 and Spirit coefficient 1.0 (both flagged and in the sensitivity axes).

## 4. TODO: not found, to check or correct (most impactful first)

Every item has a stand-in in the data files (flagged `verify`). Each should be replaced by the
real value and the report regenerated.

1. **Mob health, damage, armor, level scaling, swing speed, spell miss chance for normal
   same-level mobs at levels 40-60.** Not published anywhere found. Stand-in: `levels.json`
   `mobs` anchors, `mob_miss_pct` 4%, `mob_swing_sec` 2. Affects every absolute result.
2. **Pet melee damage and attack speed** (Succubus/Incubus, Voidwalker, Felhunter), **pet health
   and mana per level** (the 10 Nov hotfix gave +15% base health), pet mana regeneration, pet armor.
   Stand-ins in `levels.json` `pets`. Affects the Demonology builds most.
3. **Spirit mana regeneration formula** (inside and outside the five-second rule), **drink and
   food restoration per level**, **base warlock health and mana per level**, Life Tap exact formula
   (Spirit term and conversion). Stand-ins: `spirit_regen_per_spirit`, `levels.json` `base`,
   `life_tap_spirit_coeff`, `life_tap_mana_per_health`. Affects downtime and therefore kills per hour.
4. **Gear profiles per level** (spell power, Spirit, Intellect, crit, hit, health). The three
   profiles in `levels.json` are invented. Best replaced by the user's real character stats.
5. **Wrack**: the damage scaling with level and the spell power coefficient are **RESOLVED** (section 7
   item 6; the "60 vs 124" conflict of section 3 is superseded). Still open: whether the DoT
   acceleration works exactly as modelled (the page text and the hotfix note differ in wording).
6. ~~Bane of Agony damage ramp~~ Measured in game on 28 Nov: section 12.
7. **Downranking spell-power penalty**: the Forever beta notes (1 Oct) say low ranks get "less
   benefit from Spell Damage"; the formula is not published (rankedboost: level-20 rule
   unconfirmed). Default model `none` (flagged, in sensitivity). **Measured 30 Nov 2026 at character
   level 36 (combat log):** Shadow Bolt rank 1 (spell level 1) with Shadow spell damage 105 hit for
   60-75 (16 non-crit hits, mean 65.0), the tooltip said 64-69 (12-17 with 0 spell damage); no penalty
   gives 65.5, `partial` 47.4, `classic` 29.2, so the factor on the bonus is 0.99 +- 0.05 (no penalty).
   Not yet measured at level 40+ or for other low ranks. The raw log is not kept (it holds other
   players' names).
8. **Rank levels** for Bane of Agony, Drain Life, Drain Soul, Siphon Life, Life Tap (Classic levels
   assumed; only rank 1 confirmed), and the damage **spread** of Shadow Bolt ranks 3+ (only averages).
9. **Curse of the Elements** ranks 2-4: **found on 27 Nov** (Wowhead Forever: 4/6/8/10% for 50/100/150/200
   mana at levels 20/30/40/50, see section 3). Still open: Amplify Curse cooldown.
10. **Threat**: Searing Pain's threat factor ("high amount"), Torment's threat, how mobs choose
    targets in Forever, initial aggro on pulls. `searing_pain_threat_mult`, `pet_initial_threat_per_level`.
11. **Demonic Brand**: rank 2 damage, whether the 60 in the formula is the caster level, and whether
    the "Shadow SP" term is the Shadow-specific spell power.
12. **Improved Shadow Bolt** on pet damage and Siphon Life/drain health (assumed player attacks only);
    **Suppression** school restriction (assumed all spells); Demonic Embrace's HP effect.
13. Immolate rank 2-6 direct damage is derived (rankedboost total minus ticks), Searing Pain
    average damage and the Shadow Bolt averages come from one table (rankedboost) that agrees with
    Wowhead at rank 1-2.
14. Imp Firebolt: whether the pet's spell power equals only the Demonic Knowledge bonus.
15. Siphon Life: whether it damages the target for the amount it heals (assumed).
16. Soul Fire, Incinerate and Conflagrate ranks are not used by any build.
17. **XP per level on a Forever server.** The level weights use the WoW Classic XP curve (`xp.json`); if
    Forever changed the XP needed per level, the weights (and the order of late-level points in a
    path) shift. The weights also assume the kills a level needs grow with its XP (quests follow the
    RestedXP route); the route's real kills per level would replace them.

Source pages can change with hotfixes (watch https://worldofwarcraft.blizzard.com/news/24315281).

## 5. Known model artifacts (not data, but they limit the conclusions)

- The rotations use an estimated time to kill (filler damage per second plus pet) to decide whether
  to cast DoTs (`corruption_min_ttk_sec`) and whether to skip Agony. Near these thresholds the
  result is not monotonic: Wrack x1.5 gave fewer kills per hour than x1.0 at level 50
  (88.8 vs 100.8). Treat differences of a few kills per hour near such points with care; a better
  rotation (cast DoTs when they pay back their mana, measured, not estimated) is an open task.
- The player's rest policy was a fixed mana threshold at first and produced steps from level to
  level; it is now adaptive (`pull_reserve_factor`), which is smoother but still an assumption.
- Pet HP, pet melee, mob damage and the player's regeneration are estimates (section 4), and the
  threat model is two numbers per mob. Absolute kills per hour are therefore not predictions.

## 6. Life Tap and break policy (user's rules, 25 Nov 2026)

In combat and between mobs: Life Tap when mana < 60% and HP > 80%, or mana < 20% and HP > 30%;
between mobs also when HP = 100% and mana < 90%. The only break is food and water below 30% HP; it
lasts until HP is full and the warlock drinks only during the meal. A Life Tap cast on the walk to the
next mob costs no extra time while the walk lasts (`transition_sec`). Assumptions to check:
out-of-combat HP regeneration was taken as zero here (formula not found); **superseded by section 8:
the code uses the Classic formula (Spirit x 0.12 + 1.5 per 2 s tick)**. HP is not healed by pets
or healing spells, and the HP safety floor of a Life Tap is 10% (`lt_safety_hp_pct`).

## 7. Second research round (25 Nov 2026): the eight open items

Rule followed: Classic Era numbers are not used for Forever. Where a source only gives Classic
numbers, the item stays open. Blizzard's own text (beta development notes, 3 Nov; hotfix notes,
5-23 Nov; class deep dive, 7 Oct) is used wherever it exists.

| # | Item | Result |
|---|---|---|
| 1 | Mob HP, damage, armor by level | **HP found for levels 30-35 (30 Nov, section 14):** every mob of one level has the same health, x1.36 (30) to x1.30 (35) of the Classic table, `1 + 0.012 x (60 - level)`; the model uses it since 30 Nov (`mob_hp_slope`), levels above 35 are an extrapolation. Melee damage and armor: section 14, no change needed. Before that: **NOT FOUND.** Blizzard (3 Nov): "increased the health of higher level creatures to compensate", no multiplier, no levels. Raw posts 1, 4-10 of the beta notes thread read in full: no table. Wowhead Forever NPC pages are JavaScript-rendered: the page reader returns no stats and a direct request is answered with an empty body (bot protection, not bypassed). PC Gamer and MassivelyOP bodies not retrievable; Icy Veins 403. **Needs:** Health of a few normal mobs per level bracket copied from Wowhead Forever (npc pages, "Health"/level) or measured in game. The data file `levels.json` keeps the estimates, flagged. |
| 2 | Pets | **Partly.** Confirmed: health from the master's Stamina is **2 per point (was 7.5)** (Blizzard, 3 Nov); Voidwalker base health +40 at all levels (6 Nov); Imp, Voidwalker, Succubus, Incubus base health +~15% (10 Nov); Orc Command +5% pet damage; Fel Vitality +5%/rank; Firebolt and Lash of Pain ranks (Wowhead). **Not found:** base health, mana, armor, melee damage and attack speed per level for any pet, whether armor/attack power/spell power are inherited. The pet numbers in `levels.json` (HP, mana, melee) remain estimates and are probably too high in health (the 7.5 -> 2 cut). |
| 3 | Spirit regeneration | **NOT FOUND.** Blizzard says Life Tap and Dark Sacrifice "scale with Spirit", Meditation-type talents keep 50% of regen while casting (30 Sep: "Mana benefit from spirit increased substantially"), Soul Harvest +50/100%. No coefficient anywhere (rankedboost: "not yet tested in play"). Stand-in `spirit_regen_per_spirit`. |
| 4 | Drink and food | **NOT FOUND.** Blizzard only notes "fixed drink tooltips" (16 Oct). Wowhead Forever item pages return titles only. **Needs:** the "Restores N mana over S sec" lines of the drinks and foods you use (item pages or in game). Stand-ins `drinkManaPerSecPerLevel`, `foodHpPerSecPerLevel`. |
| 5 | Base HP, mana, stats | **Partly, third party only.** Stamina -> 10 health per point (rankedboost, Warcraft Tavern; Blizzard has not confirmed); Intellect -> 15 mana (Tavern) while rankedboost says "not announced"; warlock spell crit about 1% per 60 Intellect at level 60, "far less at low levels" (rankedboost, Tavern). Base health and mana per level: not found. |
| 6 | Wrack scaling | **RESOLVED.** Blizzard (3 Nov): coefficient doubled to 0.286 per second, base damage per second +2.5 per level, 36 at level 40 and 86 at level 60 (hotfix 10 Nov: -30%, so 60 at level 60 = the wiki/timesaver tooltip). In the model: (36 + 2.5 x (level - 40) + 0.286 x SP) x 0.7 per tick (the -30% on the coefficient is confirmed by Wowhead's SP mod 0.2002, 26 Nov). Until 26 Nov the model kept the DoT tick count fixed under Wrack, so the effects expired early and Wrack added no DoT damage; fixed (tests/forever/wrack.test.ts). guildorder's 124 stays unexplained. |
| 7 | Bane of Agony ramp | **NOT FOUND.** Blizzard (3 Nov): Bane of Agony "now updates dynamically" and Amplify Curse (+50%, 30 s) now affects it. The 0.5/1.0/1.5 thirds pattern stays an assumption (in the sensitivity analysis). |
| 8a | Downranking | **Partly.** Blizzard (1 Oct, character sheet): spells at ranks "vastly below" your level "receive less benefit from your Spell Damage and Spell Healing". No formula or threshold published. Blizzard (3 Nov): "various talents no longer have a penalty to their chance to trigger" with low ranks; the penalty stays only for Arcane Concentration, Frostbite and Fingers of Frost (ranks learned more than 12 levels lower), so the warlock procs (Nightfall, Improved Shadow Bolt) are modelled without a penalty. **Measured 30 Nov 2026 (level 36): Shadow Bolt r1 shows no penalty** (hits 60-75, mean 65.0 vs 65.5 expected with none; section 7 item 7). |
| 8b | Curse of the Elements ranks 2-4 | **NOT FOUND on 25 Nov; found on 27 Nov** (Wowhead Forever: ranks 4/6/8/10% for 50/100/150/200 mana at levels 20/30/40/50, section 3). |
| 8c | Threat | **Partly.** Searing Pain "causes a high amount of threat" (wiki), Demonic Brand: Searing Pain -50% threat at 3/3, the Brand bonus damage "only does high threat when it deals Shadow damage" (Blizzard, 8 Oct); Torment 5 s cooldown, 20 mana. Factors not published. |
| - | Spell miss vs same level | Conflict: 4% (Method.gg) vs 3% (Warcraft Tavern); in the sensitivity analysis. |

Two non-Blizzard facts used with care: pet health numbers above come from Blizzard's notes; the
Stamina and Intellect conversions come from rankedboost/Tavern.

## 8. Third research round (25 Nov 2026): Classic data and Wowhead Forever in a real browser

Method: Wowhead Forever pages are JavaScript-rendered; the page reader sees nothing, but the
Chromium that ships with this environment (Playwright) loads them like a normal visitor (zone and
item list data are in the page, NPC and item pages show Health and tooltips). Classic data comes from the
cmangos emulator databases on GitHub (`cmangos/mangos-classic`, `cmangos/classic-db`), read with
`scripts/forever-extract-classic.py` into `src/forever/data/classic_base.json`. The user asked to
use Classic for items 1-4 below and to treat them as valid for Forever.

| Item | Result |
|---|---|
| Mob health | Wowhead Forever NPC pages show Health for 46 of the 292 mobs sampled in levels 38-60 (only "discovered" NPCs have stats). **44 of 46 equal the Classic value exactly**, so the pages carry Classic health, not Blizzard's pre-launch increase ("increased the health of higher level creatures", no number). Model: Classic health = class-1 base health x (1.15 + 0.01 x (level-40)) (fits the Classic medians at levels 38, 40, 45, 50, 55); `mob_hp_mult` (default 1.0) is the unknown Forever factor, tested at 1.25 and 1.5. |
| Mob damage and armor | Classic only: median melee damage per swing of normal mobs by level (line through the medians: -49.5 + 2.97 x level; 65 at 40, 99 at 50, about 126 at 59; levels 13, 27, 32 and 33 corrected on 28 Nov, section 11), attack speed 2.0 s, armor from `creature_template_classlevelstats` (class 1: 1964 at 40, 2999 at 50, 3489 at 59). |
| Warlock base health and mana | `player_classlevelstats` (class 9): e.g. level 40: 634 health, 923 mana; level 50: 979, 1163; level 59: 1366, 1352. Stamina gives 1 health per point for the first 20 and 10 after (**15 after, since the 1 Dec 2026 hotfix**, section 15); Intellect 1 mana for the first 20 and 15 after (cmangos StatSystem.cpp). Third-party Forever guides say the same (10 per Stamina, 15 per Intellect). (Checked in game, see section 9: health matched at 10 per Stamina, **before the 1 Dec 2026 hotfix, which made it 15**, see section 15; mana does not match.) |
| Gnome warlock base stats | `player_levelstats` (race 7, class 9): level 40: Str 29, Agi 40, Sta 45, Int 79, Spi 75; level 50: 34/46/54/98/93; level 59: 39/52/63/117/111. (Gnome Expansion was first applied as +5% Intellect: wrong in Forever, see section 9.) |
| Spirit mana regeneration | Classic warlock: (Spirit/5 + 15) per 2 s tick outside the five-second rule (cmangos `OCTRegenMPPerSpirit`). That is 15 mana/s at Spirit 75: much more than the 5.8/s the first versions assumed. After a cast the regeneration waits 5 s (`fsr_sec`). Forever has not published a formula (rankedboost: untested). |
| Out-of-combat health regeneration | Classic warlock: (Spirit x 0.12 + 1.5) per 2 s tick (cmangos `OCTRegenHPPerSpirit`), about 5 health/s at Spirit 75. Replaces the earlier zero assumption. |
| Drink and food | **Forever tooltips (Wowhead Forever item pages):** Sweet Nectar (req 25) 1345 mana/27 s; Moonberry Juice and Bottled Winterspring Water (req 35) 1915/30 s; Morning Glory Dew (req 45) 2821/30 s. Food: req 25 841 health/27 s; req 35 1338/30 s; req 45 2065/30 s. Best vendor item per level. Whether Spirit regeneration adds to a drink is unknown (assumed not, `drink_adds_spirit_regen`). |
| Pets | Classic `pet_levelstats` (health, mana, armor per level, e.g. Voidwalker 2052 health at 40, 2527 at 50), Classic melee from the cmangos pet damage formula (Voidwalker about 44 per 2 s swing at 40, 66 at 50), Forever rules on top: +2 health per point of the master's Stamina, +15% base health (10 Nov), Voidwalker +40 (6 Nov). **Not Forever tooltips**: Forever pet base health is said to be lower than Classic. |
| Bane of Agony ramp | **Not found.** WarcraftLogs returns 403 (no public data without login). Classic wiki: damage "dealt slowly at first, and builds up". The 0.5/1.0/1.5 thirds pattern comes from the AzerothCore Wrath implementation; kept as an assumption in the sensitivity analysis. A player can measure it in game: tick damage of the first, fifth and ninth tick of a fresh Bane of Agony on a target dummy. |
| Gear | **Placeholders.** Gear stat bonuses (Stamina, Intellect, Spirit, spell power, crit, hit, armor) per profile are guesses added on top of the base stats. Real totals from the user's character replace them. |

### Still open after this round
Pre-launch creature health factor; real gear totals; Spirit-regeneration and
drink behaviour in Forever as opposed to Classic; pet base health in Forever; spell crit by level.

## 9. Measured in game (user, 25 Nov 2026): level 1 warlocks without gear

| Character | Stamina | Intellect | Health | Mana |
|---|---:|---:|---:|---:|
| Gnome warlock | 20 | 25 | 43 | 194 |
| Human warlock | 21 | 22 | 53 | 140 |

- **Health matches Classic**: 23 base + 1 per Stamina for the first 20 + 10 per Stamina after (43 and 53).
- **Mana does not match Classic** (prediction for the gnome was 154, human 109). Wowhead Forever spell 20591:
  gnome racial "Expansive Mind: Maximum Mana increased by 5%" (not +5% Intellect). With that, the two
  points fit `(base + 20 + 15 x (Intellect - 20)) x racial` with a slope of 14.9 (15) per Intellect and a
  **base of 90 at level 1, i.e. 31 more than Classic's 59**: human 90 + 20 + 30 = 140, gnome
  (90 + 20 + 75) x 1.05 = 194.25.
- **Level 31 measurement (gnome warlock, with gear):** Stamina 72 (38 base + 34 gear) -> 938 health;
  Intellect 89 (61 base + 28 gear) -> 1815 mana. Classic formulas give exactly 938 and
  (674 + 20 + 15 x 69) x 1.05 = 1815.45, so the **+31 base mana offset is gone at level 31**: the
  Forever base mana equals Classic's there. Model: offset 31 at level 1, 0 from level 31 (linear
  between), so levels 38-60 use the Classic base mana, the 15 mana per Intellect and x 1.05 for the gnome.
- **Naked base stats differ slightly from the Classic table at level 31:** Stamina 38 and Intellect 61
  (Forever) against 37 and 64 (Classic). Not applied (Spirit and other levels not measured; a difference
  of a few points, about 2% of mana).
- Open: a measurement at level 50-60 would confirm that the Classic base mana and stat tables hold higher up.

## 10. Eureka! (gnome racial, 26 Nov 2026)

Source: Wowhead Forever spell 1259821, read in the browser (the plain page request is blocked), with its
"Modifies" list (89 rows). Instant, off the GCD, 2 min cooldown, 8 s, level 1.

- Effect 1: -10% mana cost. Effect 2: +10% damage of non-periodic abilities. Effect 3: +10% periodic damage,
  but only for Drain Life, Drain Soul, Wrack and Haunt.
- Spells it modifies: Immolate (cost and the direct part only), Shadow Bolt, Drain Life, Drain Soul,
  Hellfire, Searing Pain, Rain of Fire, Soul Fire, Death Coil, Conflagrate, Shadowburn, Wrack, Haunt.
  **Not** modified: Corruption, Bane of Agony, Siphon Life, Life Tap, curses, the damage over time of Immolate.
- Model: `eureka_policy` (default `off`, so earlier results do not change), `eureka_dur_sec`, `eureka_cd_sec`,
  `eureka_mod`. Assumption (verify): a channel tick inside the 8 s gets the bonus (not a snapshot at the start of the channel).
- Timing comparison (3000 paired pulls per cell, levels 25/35/45/55, BEST_1MOB, 1 mob; seconds off the pull,
  standard error about 0.01 s): using it with the **first cast of a modified spell** (`first_affected`) is best or
  tied for best in every rotation: Drain Life 0.35-0.42 s, Wrack 0.42-0.54 s, Demonology (Shadow Bolt)
  0.02-0.44 s, Fire (Searing Pain) 0.21-0.51 s, plus 8-105 mana. Using it with the first cast of the pull
  (`pull_start`) gives about half (it opens with Corruption and Bane, which it does not modify); keeping it for
  the end of the fight (`ttk`) or using it 9+ s in loses a third to nine tenths of the gain. Over a whole session
  the gain is 0.3-1 kills per hour (under 1%): it is a small bonus, one use per about five pulls.

## 11. Audit corrections (28 Nov 2026)

- **Mob damage per swing (audit A2-003).** The data in `classic_base.json` (`mob.<level>.swing`) was negative at
  level 13 (-10.9) and below the previous level at 27, 32 and 33, because levels with fewer than 8 sampled mobs
  fell back to the line fitted on levels 38-60 (section 8), which is far off below level 38. **Rule now (in
  `scripts/forever-extract-classic.py`, `repair_swings`):** below level 38 a level with fewer than 8 sampled mobs
  takes the linear interpolation between the nearest levels with 8+ mobs on each side (their real medians), and a
  running maximum keeps the series non-decreasing. Changed values, nothing else: level 13 -10.9 -> 19.9,
  level 27 30.6 -> 44.2, level 32 50.5 -> 51 (the real median 50.5 is below level 31's 51), level 33 48.4 -> 51.5.
  Levels 38-60 (including the snapshot levels 40, 50, 59) are unchanged. The test is in
  `tests/forever/spells-stats.test.ts` (positive and non-decreasing over 10-60). This is a Classic-derived
  stand-in like the rest of the series (section 8), not a Forever measurement.

- **Talent constants in `stats.ts` (audit A2-007, A3-009, A4-015).** `stats.ts` now reads Demonic Embrace
  (+3% Stamina per rank, key `staminaMultPerRank`), Fel Vitality (+5% maximum mana per rank, `playerManaPerRank`),
  Demonic Aegis (+15% Demon Armor per rank, `demonArmorMultPerRank`) and Improved Life Tap (+10% Life Tap mana per
  rank, `gainMultPerRank`) from `talents.json` instead of hard-coding them; the values are the section 1 values and
  the simulator's numbers do not change (pinned in `tests/forever/stats-a2-007.test.ts`). **Data key corrected:**
  Demonic Embrace carried `maxHpMultPerRank 0.015` ("HP effect is an assumption: Stamina taken as half of max HP"),
  which no code read and which contradicted the code and section 1; replaced by `staminaMultPerRank 0.03`. Two keys
  that no code reads stay as documentation of unmodelled effects, now listed in the test: Suppression
  `threatReducePerRank` (-4% threat) and Master Demonologist `felhunterMagicReduce`. Not in this ledger before and
  still unconfirmed by a second source: the Health Funnel table (`levels.json` `healthFunnel`, Wowhead spell 755,
  read 27 Nov), Demon Armor ranks (`levels.json` `demonArmor`, seemeta.com 210/300/390/480/570) and the Voidwalker
  order `(Classic hp + 40) x 1.15` (`petBaseAt`; +40 before the +15% gives 46 hp more than after it, negligible;
  Felhunter has no +15%).

## 12. Measured from a combat log (28 Nov 2026)

One session recorded by the user with advanced combat logging: level 35 gnome warlock, spell power 108,
Improved Bane of Agony 2/2, Shadow Mastery 1/5, 158 Bane of Agony ticks.

- **Bane of Agony ramp:** rank 3 ticked for 24 (ticks 1-4), 32 (ticks 5-8) and 40 (ticks 9-12), now and then
  1 lower (31, 39). This is `(14 x (0.5 | 1.0 | 1.5) + 0.133 x 108) x 1.10 x 1.02` = 23.97 / 31.83 / 39.68.
  So the thirds pattern holds, but **only the rank's own damage ramps; spell power adds the same to every
  tick**. Until this date the model ramped spell power too (16 / 32 / 48 here): the total over 24 s was
  the same, but a mob that died early took too little.
- Replaces the "Not found" entry of section 8. Measured for rank 3 only. Not measured: the Amplify Curse bonus.

## 13. Voidwalker from two combat logs (28 Nov 2026)

Level 35, no pet talents, two recordings (392 pet swings, 41 mobs of levels 30-32). Details in
`reports/forever_log_validation.md`. **Only the Voidwalker was measured.** Its health and damage are scaled in
`levels.json` (`pets.voidwalker.measured`); the other demons keep the Classic stand-ins, which may be just as
far off, so comparisons between demons now favour the unmeasured ones.

- **Health:** 1661 and 1753 at 81 and 127 Stamina of the master, i.e. 1499 + 2 x Stamina (Classic table:
  1989.5 + 2 x Stamina). Base health x0.7535, assumed at every level.
- **Melee:** 17.33 damage per swing with crits and misses (Classic model: 25.67). x0.675, assumed at every level.
- **Torment:** mana per rank 20 / 40 / 65 / 90 / 115 / 145 at levels 10 / 20 / 30 / 40 / 50 / 60 (Wowhead
  Forever spells 3716, 7809-7811, 11774, 11775; 65 also in the log). Replaces the flat 20 of section 1.
- **Regeneration** (all demons with mana for the mana rates, every demon for health): health 0.63% per second
  out of combat (was 2.6%, Classic emulator); mana 1.15% per second out of combat and 0.65% while fighting
  (was 0.5 mana per second). An Imp still regenerates no mana.
- **Consume Shadows** (modelled since 29 Nov): mana and health per rank 85/325, 150/576, 215/839, 285/1130,
  380/1528, 480/1969 at levels 18/26/34/42/50/58, 10 s channel, out of combat only (Wowhead Forever spells
  17767, 17850-17854; rank 3 in the log: 215 mana, 820 health). Used between pulls below
  `pet_consume_below_pct`; the channel runs alongside Health Funnel and food, only the rest is waited for.
- **Seen, not modelled:** pet critical strikes as such (they are inside the measured average), pet armor
  (2115 and 2163, following the master's gear; the model has 1911).

## 14. Measured from a combat log (30 Nov 2026)

One session of 51 minutes in Hillsbrad Foothills with advanced combat logging: level 36 warlock, Shadow spell damage 105,
Voidwalker, an Affliction-style rotation (43 kills, 66 distinct mobs seen, levels 22-35). The raw log is not kept in the repository
(it holds other players' names); the numbers below are what it gave.

- **Mob health (answers item 1 of section 8 for levels 30-35):** every mob of one level has the **same** health. Levels 30-35:
  1366, 1439, 1511, 1587, 1663, 1745 (4, 10, 31, 14, 3 mobs at levels 31-35, 1 at 30). Against the model table (`mob.hp`: 1003, 1066, 1131, 1199, 1268, 1342)
  that is **x1.36, x1.35, x1.34, x1.32, x1.31, x1.30**: the factor falls by about 0.012 per level, which fits `1 + 0.012 x (60 - level)` exactly
  (Blizzard: "increased the health of higher level creatures to compensate"). Extrapolated: x1.24 at level 40, x1.18 at 45, x1.12 at 50, x1.01 at 59
  (assumption beyond level 35). Three single mobs at levels 22, 23 and 25 (965, 1039, 927) do not follow it (x1.77, x1.75, x1.33); they may be special creatures.
  Since 30 Nov the model uses the trend (`mob_hp_slope` 0.012, `mob_hp_mult` stays 1 as the sensitivity multiplier on top).
- **Mob melee:** 604 non-crit hits at mob levels 32-34 averaged **44.4** damage before armor (model: 51-52.5), no critical strikes among them.
  Attack intervals sit in two groups, 1.5 s and 2.0 s (about half each, mean 1.8 s; model: 2.0 s). Mob damage per second is therefore about 4% **below** the model
  (44.4 / 1.8 = 24.7 vs 51.5 / 2.0 = 25.8). Armor mitigation: Voidwalker 39-40% (armor 2115 as in section 13; the model has 1911), the player 20-22%.
- **Life Tap:** 286 or 287 mana per cast (49 casts, level 36, Life Tap rank 4 in the model: 220 + Spirit). With coefficient 1.0 that means Spirit of about 67;
  the Spirit of the character in the log is not known, so the coefficient is not confirmed.
- **DoT and drain ticks match the model** (export of the character, 36: Shadow Mastery 2/5, Improved Corruption 5/5, Improved Bane of Agony 2/2, Improved Drains 2/3, Soul Siphon 3/3,
  Suppression 4/5, Pandemic 3/3, Siphon Life; Curse of the Elements at 6% on the target half of the time). At spell damage 105 the model's formulas give, without and with the curse:
  Drain Life rank 3 52.1 / 55.2 (log: 52 on 39 ticks, 55 on 124), Corruption rank 4 56.1 / 59.4 (log: 56, 59, 60), Siphon Life rank 1 16.9 / 17.9 (log: 17, 18),
  Bane of Agony rank 3 24.0 / 32.0 / 40.0 in the three thirds (log: 24, 32, and with the curse 34 and 42). Periodic critical strikes do about double. So `drain_dmg_mult` = 1
  is right at this level and the first reading "Drain Life x1.6-1.7 too weak in the model" was only the missing talents (Soul Siphon with three effects alone is +36%).
- **Pace of the session:** 43 kills in 44.5 minutes between the first and the last kill (58 per hour including skinning, resting and other activity), median 25 s from the
  first damage to the kill at mob health about 1587. Not comparable with simulated kills per hour (other build, gear above the `average` profile: Shadow 105 at level 36
  where the profiles give 6 / 17 / 31).

## 15. Hotfix of 1 Dec 2026 (Blizzard, "WoW: Forever Hotfixes", entry of 1 Dec)

Read in full on 2 Dec 2026 (https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-1-2026). It is the only entry after 25 Nov. Quotes are Blizzard's.
Changes that reach the simulation, and what the model does with them:

| Blizzard | Model |
|---|---|
| "Stamina now provides 15 health per point (was 10 health per point) of Stamina above 20 points of Stamina." | `HEALTH_PER_STAMINA = 15` in `stats.ts`. Maximum health of a level 40 gnome with the `quest` profile: 1104 -> 1329 (+20%). The developers say about +25% health for a leveling character. |
| "Health granted by bandages, food, and healing potions ... increased by 25%." | `consumables.foodMult = 1.25` in `levels.json` (the tooltip rows were read on 25 Nov, before the hotfix). Durations unchanged. |
| "Mana gained from drinks increased by 25%." | `consumables.drinkMult = 1.25`. |
| "Damage done by all outdoor world enemies increased by 20%." | `mob_dmg_mult` 1.0 -> **1.15** = 0.96 (measured 30 Nov: damage per second about 4% below the model, section 14) x 1.20. **Our estimate**: the notes do not say which levels it covers or how it applies to the 1.5 s / 2.0 s attack mix. Not measured since the hotfix. The sensitivity axis is now 0.9 / 1.15 / 1.4. |
| "Damage done by enemies in high-level (50+) dungeons increased by 10%." | Dungeons are not modelled: no effect. |
| Succubus and Incubus "not getting the correct spell critical strike chance" fixed (25 Nov: pets had 0% melee crit, Succubus and Incubus 5% too much crit) | Pet crits are not modelled separately (they are inside the measured averages): no change. |
| Demonic Sacrifice buff lost at login, Bane of Havoc, Wrack on the action bars | No effect on the numbers. |

**What moved.** Every result of every build: more health (Life Tap costs relatively less, fewer food breaks), faster eating and drinking, harder mobs. Pinned values in
the tests were re-pinned (variant-genes, Demonic Embrace health, gnome level 40 health). In the pet rules test the Voidwalker rule at level 24 with 2 mobs went from
15 against 0 kills per hour to 0.1 against 0.0: two mobs at that level are too much for either build now. The respec advisor test no longer finds DT_SS "already right"
at level 50-54 (a respec gains about 9%: Fel Concentration, Improved Voidwalker, Wrack), so that test uses DEMO_SAC_SB1. The Imp health test is pinned to `mob_dmg_mult` 1 (with 1.15 the Imp dies in almost every pull whatever it regenerates).

**To measure now:** the maximum health of a character with a known Stamina (the old measurements at levels 1 and 31 are void); the damage of a few normal mobs in the combat log
(is the +20% there, at which levels); the tooltips of the vendor drinks and food (do they already show the +25%, in which case `drinkMult` and `foodMult` go back to 1).


## 16. Hotfixes of 3 and 4 Dec 2026 and "Class Tuning Incoming – December 4, 7" (Blizzard)

Read on 5 Dec 2026: the entries of 3 and 4 Dec in "WoW: Forever Hotfixes" (https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-4-2026;
forum thread https://us.forums.blizzard.com/en/wow/t/2403040, posts 18 and 19) and the class tuning post of 4 Dec, whose changes go live on 4 and 7 Dec
(https://us.forums.blizzard.com/en/wow/t/class-tuning-incoming-%E2%80%93-december-4-7/2438971/1). Nothing in them reaches the simulation:

| Blizzard | Model |
|---|---|
| 3 Dec, Warlock (Demonology): Demonic Aegis made Demon Skin and Demon Armor fall off when entering or leaving an instance; fixed. | The model keeps Demon Skin or Demon Armor up all the time, with Demonic Aegis +15% armor per rank (`stats.ts`): no change. |
| 4 Dec and the class tuning: Hunter damage lower (Arcane Shot about -30%, Hunter's Mark and Trueshot Aura 90 Ranged Attack Power, Lone Wolf 15%, Volley 30 s cooldown, Summon Hawk about -25%: "This change accounts for an unintended increase to pet damage that was part of a previous fix."); Druid, Paladin, Shadow Priest, Rogue and Shaman tuning. | Other classes: no effect. The note on pet damage names neither the fix nor Warlock demons; pet critical strikes stay unmodelled (section 3). |
| Other entries of 3 and 4 Dec: Paladin and Rogue fixes, Dire Maul Tribute buffs, Stratholme, Blackmaw Hold, Discombobulator Ray, the fishing event, quests. | No effect. |

After 1 Dec (section 15) Blizzard changed nothing about outdoor enemies, player health, Stamina, food, drink, experience, or Warlock spells and demons. The raids that open on
9 Dec are not modelled. The measurements listed at the end of section 15 are still open.

## 17. Hotfix of 8 Dec 2026 (Blizzard, "WoW: Forever Hotfixes", entry of 8 Dec)

Read on 9 Dec 2026 in two copies: the forum post https://us.forums.blizzard.com/en/wow/t/2403040/21 (Kaivax, posted 9 Dec, headed "December 8, 2026")
and the running article https://worldofwarcraft.blizzard.com/en-us/news/24315281. The entry of 7 Dec has no Warlock change (class tuning of Druid, Paladin,
Priest, Rogue and Shaman). The Warlock part of 8 Dec opens with the developers' note "The following spells have been updated to reflect the impact of the
previously implemented increase in player stamina." (the Stamina hotfix of 1 Dec, section 15). The factors are constants in `stats.ts`, applied on top of
data read before the hotfix:

| Blizzard | Model |
|---|---|
| "All Pet Base Health increased by 25%." | `PET_BASE_HP_HOTFIX_MULT = 1.25` on the Classic table with the 10 Nov +15% and, for the Voidwalker, on its measured factor (section 13): its base health at level 35 is 1499 x 1.25 = 1874. |
| "All Pet Health Scaling increased by 25%." | Read as the health a demon gains per point of its master's Stamina (2 since 3 Nov): `PET_HP_PER_MASTER_STAMINA = 2.5`. With the base, every demon has 25% more health: the Voidwalker measured at 1661 and 1753 health has 2076 and 2191 now. |
| "Pet auto attack damage reduced by 20%. This is a fix to a bug that caused pets to unintentionally receive an increase to the damage they dealt." | `PET_MELEE_HOTFIX_MULT = 0.8` on the melee swings of every demon: the Voidwalker's measured 17.33 per swing is 13.9 now. Pet spells (Firebolt, Lash of Pain, Torment) and the Demonic Brand are unchanged. The Voidwalker was measured on 28 Nov, after the pet crit fix of 25 Nov, so the bug was probably part of that measurement. The other demons still have Classic stand-ins for their melee, now x0.8 as well. |
| "Health Funnel healing increased by 25%." | `HEALTH_FUNNEL_HOTFIX_MULT = 1.25` on the Wowhead ranks read on 27 Nov, with Improved Health Funnel on top. The cost of the channel is unchanged. |
| Items and Spells: "All ranks of Healthstone healing increased by 25%." | Healthstones are not modelled: no effect. |
| The Apprentice riding fix (Warlock and Paladin); Hunter pets (the same health and auto attack changes, Mend Pet +25%, pet hit chance, Summon Hawk); healing and absorbs of some items +25% (Manna Biscuits, Tea with Sugar, Whipper Root Tuber and others); Lesser Arcanum of Constitution +50%; Touch of the Grave; professions and quests. | No effect. The vendor food and drink of the model are +25% since 1 Dec already (section 15). |

**Unchanged assumptions:** Consume Shadows heals its Wowhead amounts (the notes do not mention it). Out of combat a demon regains a fixed share of its maximum
health (`pet_ooc_regen_pct_per_sec`, 0.63% per second measured for the Voidwalker); if the game regenerates a fixed amount instead, that share is now 20% smaller.

**To measure now:** a demon's maximum health at a known Stamina of the master (25% more than in section 13 if the model is right), the Voidwalker's melee per swing
(about 13.9 at level 35 against mobs of levels 30-32), and its health regained per second out of combat as a share of the new maximum.

**What moved** (9 Dec 2026): every built-in build at levels 10-59, 200 sessions per level with the same seeds before and after, the average profile, 1 mob
with the policy "Najlepsza, 1 mob" and 2 mobs with "Najlepsza, 2 moby". Time is weighted by the XP of each level, the method of the comparisons in the README;
the same data reproduces those pre-hotfix comparisons within 0.1 point.
- **1 mob.** The demon deals 20% less in melee, so most builds are slower: on 40-59 by up to 2.2% in time (`A_SB_R1_DL` +0.4% on 40-49 and +1.5% on
  50-59, `A_WRACK` +0.3% and +1.1%, `DEMO_SAC_SB1` +0.8% and +1.7%), on 20-29 by up to 10.5% (`DEMO_SAC_SB1`; `A_SB_R1` and `A_SB_R1_DL` 5.9%, the
  Voidwalker builds 0.4-4.1%) and by 21% for `DEMO_PACT_MAXRANK`. The demon also dies less and needs less Health Funnel (it loses a smaller share of its
  health, and the channel heals the same share per second as before), which outweighs the lost damage for some builds: the other `DEMO_PACT_*` builds,
  whose Succubus died up to 25 times per hour at level 20, are 10-16% faster on 20-29 and 0.7-1.8% on 40-59, `AFF_WRACK` 0.5% on 40-59. From level 44
  the best build per level is unchanged (`A_SB_R1_DL`, or `A_SB_R1` within 0.3 kills per hour where both play the same).
- **2 mobs.** Demons die much less (`A_SB_R1_DL` at level 40: 13 deaths per hour before, none after), so 2 mobs gain most where demons used to die:
  12-72% more kills per hour on 30-39 for the Succubus builds `A_SB_R1`, `A_SB_R1_DL` and `DEMO_SAC_SB1`, 14-183% on 30-35 for `A_WRACK`, 53-85% on 44-51
  for `DEMO_PACT_R1`. On 40-59 the leading builds change by less than 3% in time. `A_WRACK` stays the best 2-mob build from level 48 except at 55, where
  `A_SB_R1_DL` has 1.3% more kills per hour; on 36-43 `A_SB_R1` and `A_SB_R1_DL` overtake `DEMO_IMPSAC_DL`.
- **2 mobs against 1 mob** (the model's 8 s to the next pull): `A_WRACK` with 2 mobs against `A_SB_R1_DL` with 1 mob is 1.7% faster on 48-53 (a tie
  before) and 1.2% slower on 54-59 (2.1% before). 2 mobs pay off at a slightly shorter time to the next pull than before.
- **The README comparisons**, after (before): `A_SB_R1` against `A_WRACK` -5.8% (-6.4%) on 40-50 and -6.6% (-7.1%) on 51-59; against `DEMO_SAC_SB1`
  -1.7% (-1.8%) on 40-50 and +0.4% (+0.5%) on 51-59; `A_SB_R1_DL` against `A_SB_R1` on 40-59 -2.7% (-2.4%) with 1 mob and -5.5% (-5.2%) with 2 mobs.
  The robustness scenarios of the A_SB_R1 tuning report were not run again.


## 18. Hotfixes of 9, 10 and 11 Dec 2026 and "WoW Forever Class Tuning Incoming - December 15" (Blizzard)

Read on 12 Dec 2026: every staff post about WoW: Forever on the forums since the entry of 8 Dec (section 17), found through the forums' Blizzard tracker.
The hotfix entries of 9, 10 and 11 Dec are posts 22-24 of the thread https://us.forums.blizzard.com/en/wow/t/2403040/24; the entry of 11 Dec is also the
thread's first post and is in the running article https://worldofwarcraft.blizzard.com/en-us/news/24315281. The other posts: "WoW Forever Raid Adjustments –
December 10", "Adjustments to Consumables are Now Live - December 11", "WoW Forever Raid Items Update Incoming" and "WoW Forever Class Tuning Incoming - December 15"
(posted 12 Dec 05:56 UTC, for the maintenance of 15 Dec), the newest post read. `src/forever/data/blue-posts.json` keeps that time, the day of the check and the
hotfixes that changed the model; the app shows the last one under its title and all of them on the Założenia tab.

| Blizzard | Model |
|---|---|
| 11 Dec, Warlock: "Drain Life base points of Ranks 1-4 increased by 20% and Rank 5 by 9%. Rank 6 unchanged." Developers' note: "Several damage absorb spells and Drain Life have been increased in effectiveness for their lower-rank versions, to better reflect current player Health calculations. The intent is to improve leveling gameplay without increasing player power at level 60." | `tickDmg` of Drain Life in `spells.json`: 12, 16.8, 26.4, 33.6 and 42.51 per second for ranks 1-5 (the Wowhead amounts 10, 14, 22, 28 and 39 times 1.2 and 1.09), 51 for rank 6. The Wowhead Forever tooltips still showed the old amounts on 12 Dec. The products are not rounded, because the game's rounding is not known. The spell power share (0.1 per tick) is not mentioned and stays; the health leeched equals the damage, so the healing grows by the same factor. |
| 11 Dec: Mage and Priest absorbs (Ice Barrier, Mana Shield, Fire and Frost Ward, Power Word: Shield) | Other classes: no effect. |
| 9 Dec: Warchief's Blessing, Might of Stormwind and Rallying Cry of the Dragonslayer reach every capital city, no longer Durotar, The Barrens, Elwynn Forest, Westfall and Redridge Mountains | World buffs are not modelled: no effect. |
| 10 Dec: Felblood Scar - Ashen Acolyte has other spells than Shadow Bolt; Riverglades - Murloc Tideskimmer's Drink Healing Potion heals less and has a 1.5 s cast | Named enemies of two zones; the model's mobs are generic: no effect. |
| 9-11 Dec: dungeons and raids (Stratholme, Blackrock Spire, Barrow Deeps, Hyjal Summit, Ruins of Lordaeron), Hunter traps, Enchanting (Deflection), Alchemy (elixir durations, reagents), Darkmoon Faire decks, quests, Warsong Gulch honor; the raid, consumable and raid item posts | No effect. |
| "Class Tuning Incoming - December 15": Paladin, Priest and Shaman healing, Warrior | No Warlock change: no effect. |

`SIM_VERSION` (`src/forever/version.ts`) is now `2026-12-11-drain-life-hotfix`. It was not bumped for the hotfixes of 1 and 8 Dec, so discoveries saved in the
app and discover states from before today count as made by an older simulator only from this change on.

**To measure now:** a Drain Life tick in the combat log at a known spell power, rank 3, 4 or 5 (without spell power the model says 26.4, 33.6 and 42.51), which
also shows how the game rounds.

**What moved** (12 Dec 2026): every built-in build at levels 10-59, 200 sessions per level with the same seeds before and after, the average profile, 1 mob
with the policy "Najlepsza, 1 mob" and 2 mobs with "Najlepsza, 2 moby". Time is weighted by the XP of each level, as in section 17; "before" is the model
after the hotfix of 8 Dec, whose README comparisons the same data reproduces exactly. Levels 10-13 do not change (Drain Life is learned at 14), and neither do
levels 54-59 of builds that have rank 6 there.
- **1 mob.** Every build that casts Drain Life is faster, most where Drain Life is the filler or keeps a drain tank alive: `AFF_DRAINTANK` and `DT_SS` by
  6.5-8.3% in time on 20-39 and 6.9-7.1% on 40-49, `A_WRACK` and `AFF_WRACK` by 4.5-8.7% on 10-39 (from level 40 they cast Wrack instead and do not
  change), `DEMO_IMPSAC_DL` by 4.5% on 40-49. `A_SB_R1_DL`, `A_SB_R1` and `DEMO_SAC_SB1` are 1.7-1.9% faster on 40-49 and 0.4-0.7% on 50-59. The builds
  without Drain Life (`DEMO_PACT_*`, `DEMO_FIRE`) do not change. From level 44 the best build per level is unchanged (`A_SB_R1` at 44, `A_SB_R1_DL` from 45);
  below 36 it changes at 11 levels, mostly among the drain-tank and Wrack builds, which are within a few kills per hour of each other there.
- **2 mobs.** The builds that drain-tank two mobs at low levels gain most: `AFF_DRAINTANK`, `DT_SS` and `DEMO_IMPSAC_DL` are 33-46% faster in time on 10-29,
  `AFF_WRACK` 26-36%; on 40-49 `AFF_DRAINTANK`, `DT_SS` and `DEMO_IMPSAC_DL` are 3-7% faster and `A_SB_R1_DL` 1.2%, while `A_WRACK` does not change from
  level 40. `A_WRACK` stays the best 2-mob build from level 48 except at 55 (`A_SB_R1_DL`), but at 52-53 `A_SB_R1_DL` comes within 0.4% of it (137.9 and
  137.3 kills per hour against 138.1 and 137.8). `DEMO_IMPSAC_DL` becomes the best 2-mob build at 38, 42 and 43 (0.7-2.0 kills per hour ahead of `A_SB_R1`).
- **2 mobs against 1 mob** (the model's 8 s to the next pull): `A_WRACK` with 2 mobs against `A_SB_R1_DL` with 1 mob is level on 48-53 (+0.2% in time;
  1.7% faster before) and still 1.2% slower on 54-59, so 2 mobs need a slightly longer time to the next pull to pay off than after the 8 Dec hotfix. On
  14-18 the best 2-mob build (`AFF_WRACK`, `AFF_WRACK_IMMO` or `A_WRACK`) now has 1-12% more kills per hour than the best 1-mob build (the 2-mob results were
  30-41% lower before, except +2.3% at 14); these levels were never optimised, and the 2-mob results there swing strongly from level to level.
- **The README comparisons**, after (before): `A_SB_R1` against `A_WRACK` -7.4% (-5.8%) on 40-50 and -6.9% (-6.6%) on 51-59; against `DEMO_SAC_SB1`
  -1.7% (-1.7%) on 40-50 and +0.6% (+0.4%) on 51-59; `A_SB_R1_DL` against `A_SB_R1` on 40-59 -3.0% (-2.7%) with 1 mob and -5.9% (-5.5%) with 2 mobs.
  The robustness scenarios of the A_SB_R1 tuning report were not run again.
