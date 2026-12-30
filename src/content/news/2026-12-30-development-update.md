---
title: "Development Update: Ten Classes, Combat Balance and a New Tester Experience"
description: "Our first complete class and specialisation design, extensive PvE simulations, faster server preparation, Windows and Linux launcher downloads, quest progression, and improvements to the playable client."
date: 2026-12-30
category: Development
image: images/covenant-high-city.webp
imageAlt: "Concept art of the Covenant coastal capital and harbour"
draft: false
---

Since our [27 December development update](/news/2026-12-27-windows-ashen-reach-and-release-infrastructure/), development has accelerated across Theia Online's gameplay, story, client, launcher and server. We are ending the year with a first complete design for all ten playable classes, a much more rigorous approach to combat balance, significant improvements to world startup and a new way for approved testers to install the game on Windows and Linux.

These are different kinds of milestones: some changes are available in the tester channel, others are review builds or tested engineering candidates, and the new classes and combat progression are still principally design and offline simulation work. We are not announcing a public Alpha release.

<!-- Hand-written development update -->

## Release versions: 27 December → 30 December

| Component | 27 December news | 30 December news |
| --- | --- | --- |
| Windows launcher | Windows x64 preview (early QA: 0.1.29) | **0.1.38** (R17J Setup) |
| Linux launcher | 0.1.23 | **0.1.29** (R17J Debian / AppImage) |
| Windows client | R17 preview (0.1.0.18 compatibility) | **0.1.0.18** (R17I client in R17J tester channel) |
| Linux client | 0.1.0.18 (R17) | **0.1.0.18** (R17I client in R17J tester channel) |
| Sydney server | R17 (numeric server release not listed in last news) | **0.1.0.19** (R17; R17J compatibility record) |

The December 27 news item did not publish a numeric Windows launcher version or a numeric server release; the early Windows QA record identifies launcher 0.1.29. Client versions in this table are the admitted game-release identifiers. Although the client retains 0.1.0.18 compatibility, its R17I review build includes substantial client changes. The R17J launcher packages move these builds into the approved-tester distribution channel; this is not a public release or promotion of every engineering candidate described below.

## Ten playable classes and 30 specialisations

The first-pass class roster and racial availability are now agreed. Each faction has access to all ten classes, with 38 race–class combinations across the eight peoples of Theia. Individual peoples have four or five class options, reflecting their traditions and training rather than a collection of racial power bonuses.

All ten class catalogues have now been written, including player-facing descriptions, proposed ability ranks, resource systems and specialisation pathways.

| Class | Three proposed specialisations |
| --- | --- |
| Warrior | Bastion, Breaker, Skirmisher |
| Ranger | Longsight, Beastwarden, Trailkeeper |
| Paladin | Oathguard, Dawnsworn, Lightwarden |
| Priest | Mender, Sanctuary, Penitent |
| Mage | Emberwright, Frostbinder, Arcanist |
| Shaman | Stormcaller, Stoneward, Spiritweaver |
| Rogue | Nightblade, Cutthroat, Saboteur |
| Druid | Wildheart, Grovekeeper, Ironhide |
| Warlock | Binder, Hexwright, Ruinweaver |
| Necromancer | Bonecaller, Plaguewright, Mortuary |

<figure>
  <a href="../../images/news/sidekick-race-lineup.webp">
    <img src="../../images/news/sidekick-race-lineup.webp" width="1480" height="998" loading="lazy" alt="Earlier development character previews of all eight peoples, with four Covenant above four Dominion characters">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Earlier character-customiser armour studies of the eight peoples who underpin our class roster. This is an existing development capture, not a preview of the new class system in play.</figcaption>
</figure>

There are **250 ability families** across the catalogue: ten shared abilities per class and five unique active abilities for each of its three pathways. Characters begin learning their core skills at level one and choose a specialisation at level 10. Pathway abilities arrive at levels 10, 25, 40, 60 and 80; the shared class toolkit continues to develop alongside them. Appropriate abilities gain stronger ranks without taking an additional action-bar slot.

The 30 draft specialisation trees also include **240 passive talent candidates**, with four proposed choice tiers per pathway at levels 20, 35, 55 and 70. The intent is for talents to change how existing abilities work, giving players meaningful choices and trade-offs rather than an ever-expanding collection of buttons.

Class mechanics are deliberately distinct: Warriors build Momentum, Rangers use Focus, Rogues spend Guile, Paladins develop Conviction, Shamans build Resonance, and Druids use Instinct in their animal forms. Warlocks and Necromancers have Pact Charges and Grave Essence respectively, alongside the applicable magical resource rules. Mana-based casting, companions, damage over time, healing, protection and crowd control are represented in the designs. Exact ability values and the class trainer, ability book, respecialisation and runtime systems require implementation and playtesting.

## Character progression and the combat foundation

We have agreed a hybrid approach to character attributes. Every level gained after level one will provide four class-assigned attribute points and two points the player can assign or save. Automatic growth gives each class a dependable foundation; elective points allow players to develop their own build.

The five primary attributes are Strength, Agility, Stamina, Intellect and Spirit. A Warrior investing heavily in Strength should be different from one investing in Stamina, while both should remain capable of ordinary levelling. Stamina increases health; armour, resistance, shields and defensive abilities provide mitigation. We want decisions to matter without letting a single maximised statistic trivialise the game or an unusual allocation make ordinary progression impossible.

The design also specifies a detailed character-stat display and rank-aware ability tooltips. Players should be able to inspect gear, attributes, derived combat stats and talent modifiers, and see how changing a specialisation choice affects the relevant ability's damage, healing, cost, duration or cooldown.

One of the most important areas of work has been designing a unified damage, healing and mitigation pipeline:

- Direct attacks and periodic effects resolve as separate components. A fireball can strike immediately and then burn over time; the burn does not inherit an already-amplified hit and apply the same bonuses again.
- Physical damage uses armour. Nonphysical components use their matching resistance; Fire, Frost, Lightning, Nature, Poison, Arcane, Radiant, Necrotic, Psychic and Shadow are the candidate catalogue-driven damage schools. Poison is explicitly represented, including the Rogue's Stinging Vial. General elemental bonuses are selectors for the appropriate schools, not a second damage event.
- Level-aware mitigation has an initial diminishing-returns curve, with progressively smaller gains after 60% and an ordinary combined prevention ceiling of 80%. A landed positive-damage event retains at least 20% of its post-offensive-modifier damage before remaining-health clipping, unless a specifically authored exception applies. Temporary invulnerability is a separate, bounded status, not something achieved by stacking armour and wards.
- Explicit rules for hit and critical outcomes, penetration, shields, healing, damage over time, enemy attack timing, equipment and consumables prevent unintended double scaling, duplicate resource generation and repeated credit.
- Threat is being calibrated around actual damage dealt and effective healing. Tank abilities, taunts, ranged and melee aggro thresholds, pets and encounter membership have distinct rules. Damage, threat and encounter credit remain separate.

These are our candidate numerical foundations. The reference curves now connect player and enemy health, damage, fight duration, ability ranks, equipment and experience from levels 1–80. Actual production coefficients will be tuned against gameplay; we will not apply a second blanket level-damage multiplier on top of ranks and attributes.

## PvE balance: evidence rather than guesswork

To assess how the designs behave before everything is implemented, we have been writing repeatable offline combat simulators, including solo levelling, group encounters, resource endurance, consumables, equipment variations, healing and threat. The latest passes cover all 30 specialisations, every level (core class before level 10), and extreme elective allocations, including characters who bank every elective point.

We intentionally test situations well outside the ordinary level-appropriate fight: consecutive pulls with limited rest, multiple opponents, under- and over-equipment, higher-level enemies and mismatched damage resistances. A stress-case failure is not necessarily a balance defect: a depleted, poorly equipped character taking on several opponents ought to face consequences.

<figure>
  <a href="../../images/news/2026-12-30-pve-regression.png">
    <img src="../../images/news/2026-12-30-pve-regression.png" width="1200" height="600" loading="lazy" alt="Offline PvE clear counts: ordinary solo 20,160 of 20,160, stress solo 38,825 of 39,600, standard group 1,440 of 1,440, hard group 237 of 240">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Latest PvE regression results across the 30 paths. These are scripted design tests, not sessions played on the live realm.</figcaption>
</figure>

| Latest regression panel | Result |
| --- | --- |
| Ordinary solo progression | 20,160 / 20,160 cleared |
| Solo stress scenarios | 38,825 / 39,600 cleared (98.04%) |
| Matching-school mitigation checks | 13,200 / 13,200 passed |
| Equipment and extreme allocation projections | 19,200 / 19,200 passed |
| Paired multi-seed level-difference cases | 7,199 / 7,200 cleared |
| Standard group encounters | 1,440 / 1,440 cleared without deaths |
| Hard group encounters | 237 / 240 cleared |
| Automated balance tests | 175 passed |

The latest iteration recovered 19 previously failing solo stress cases without breaking a previously successful case. There were still 759 deaths and 16 timeouts in the stress matrix. All ordinary solo profiles cleared; 20 still exceeded three times the target fight duration. This is why we report both completion and the quality of the result.

Among the recent refinements are improved Mage mana management and burn timing during repeated fights, earlier defensive ability use for selected Druid and summoner builds, and a more sensible balance between damage and emergency support for the Priest's Penitent path. In its focused hard-group panel, Penitent clears improved from 29/32 to 32/32, with tank deaths falling from 17 to three. The accompanying damage reduction is an intentional support trade-off, not a free improvement.

We have also exercised five-player dungeon sequences, including packs, elites, minibosses and final bosses, and exploratory larger encounters with 10, 20 and 40 simulated participants. These experiments help establish the role of preparation, rest, positioning, interrupts and tank swaps; they are not confirmed raid sizes or playable raid content.

The next balance priorities include early Binder and Bonecaller multi-enemy encounters, harder Lightwarden groups, high-level extreme Mage endurance, Penitent's damage/support budget and real gameplay variance. **PvP balancing remains deferred** until the PvE and runtime foundations are stronger.

## Story and quest progression across all eight peoples

The accepted Covenant and Dominion narrative baselines remain the foundation for our campaign. Work since the last news update has focused on connecting those stories to the character progression design, rather than rewriting the approved lore.

The new first-pass quest alignment covers **369 homeland quest concepts across 24 zones**: 148 Covenant and 221 Dominion, comprising 234 main-story and 135 optional quests. Each racial route from level 1–20 has a proposed sequence of optional unlocks tied to its own story milestones.

The goal is to begin with one introductory quest and gradually offer a manageable selection of work, typically one main quest and one or two optional quests. A proposed maximum of five accepted unfinished quests through level 20 keeps the early journal focused. Compatible objectives can progress together, but optional quests must never become compulsory just to advance the main story.

Our new linked XP and combat progression plan is intended to support three meaningful routes: main story only, a mix of main and optional content, and completionist play. The main story and the activities naturally encountered along it should bring a player to level 20 without requiring additional grinding. Optional content should reward exploration without making later story encounters trivial.

This is a documented authoring handoff based on the Story repository's existing racial campaigns and quest catalogues; the individual unlocks, XP rewards and final level gates still need to be bound to the verified runtime catalogue, preserving stable quest identities and existing characters' progress. No new Story export or deployed quest-reward rebalance is claimed. Human level 1–20 through Millhaven, Stoneford, Valecrown and Tidehold remains the Alpha acceptance target.

## Windows and Linux: a better tester installation experience

The Windows launcher and its current validation milestone are now recorded as complete, and the Windows Vulkan validation milestone has also been accepted within the current test scope. Native Windows testing has progressed from early renderer and stability problems to successful character entry and gameplay on Vulkan.

The Windows and Linux launcher experiences have been brought closer together, with a dedicated sign-in area, shared game installation and verification behaviour, and the same approach to authenticated downloads, controlled updates and repair. The R17J tester channel introduces three installation options:

| Platform | Installer |
| --- | --- |
| Windows x64 | Launcher 0.1.38 · Windows Setup executable, approximately 59 MB |
| Linux AMD64 | Launcher 0.1.29 · Debian package, approximately 8.3 MB |
| Linux AMD64 | Launcher 0.1.29 · Portable AppImage, approximately 9.4 MB |

These are the installer sizes, not the full game. Approved testers can access the download buttons in their [account](/account/), then sign in through the launcher and select Install Game. Allow 10 GB free for the game and updates. The Windows Alpha installer is unsigned at the operating-system publisher level. The account page provides SHA-256 checksums, and game update metadata and client content continue to use the verified release mechanism.

The new distribution flow keeps files behind approved tester access, issues expiring download links and verifies signed release metadata. A protected signing workflow now accepts reviewed client and installer digests. Interrupted downloads can be retried and game data is retained when removing the launcher. R17J is a distribution update over the R17I client baseline, not a launch of the class or quest-progression designs.

### Faster and safer file verification

A Windows trace identified an important distinction: verifying the 42,781 installed files was slow primarily because of opening and validating file paths, rather than calculating SHA-256 hashes. In one recorded run, verification took about 158 seconds, of which 151 seconds were in file opening/path validation.

The shared verifier now avoids unnecessary path work and can switch to bounded parallel reads when it detects slow file opens. It still validates every installed file under the installation lock, including its location, size and digest. An injected slow-path Linux test fixture improved from 3.84 seconds to 1.44 seconds. That is an engineering test, not a guaranteed Windows startup time; clean and repeated native startup measurements remain important.

## Game client: character selection, graphics, minimap and quests

Successive R17 review builds have made substantial improvements to the game experience.

- **Character switching.** A new return-to-roster flow retains the client window and renderer, clears the old character and network state, and requests a fresh admission through the launcher. This is intended to remove the need to quit, reverify and relaunch the entire game merely to change character. The isolated client and launcher regression checks passed; complete hosted multi-character testing remains necessary.
- **Rendering.** Vulkan is the recommended Windows renderer and remains the main validation baseline. DirectX 12 work addressed distorted armour and character meshes, surface resizing, minimise/restore and loading stalls. In a later Windows review, models appeared correct and minimise/restore worked, but first entry could still stall during preparation. DirectX 12 remains under validation rather than being declared fully qualified.
- **Minimap.** The review client progressively increased the terrain sampling from 64 × 64 to 256 × 256 and then 512 × 512 across the same 256-metre extent. It includes clearer paths and streams, improved terrain and roof opacity, quest contact pins, highlighted search areas and better tracking of overlapping markers.
- **Quest interaction.** Players can now preview descriptions, objectives and rewards before accepting a quest in the review flow. Available work, active reminders and hand-ins are distinguished, and turn-ins have a review and confirmation step.
- **Journal and map.** The J-key design brings the quest list together with the map, story text, objectives and rewards. A selected quest highlights its related contacts and objective area; selecting a marker focuses the corresponding quest. The compact tracker can be collapsed or used to change focus.

The R17I client review passed 433 automated Linux client tests, with nine ignored by default, and the separate verified-path test passed. Native interaction and visual regression checks continue; we have not used concept mock-ups as evidence of a finished interface.

## A faster and more predictable Sydney realm

Server work has concentrated on predictable startup, safe shutdown and preserving the world's authored population. The main game repository now contains verified field-spawn reuse, parallel cached collision loading, and a shutdown change which waits for the service to finish persistence before exiting. The R17J review documentation identifies Sydney server compatibility version 0.1.0.19 with client compatibility version 0.1.0.18.

A further engineering candidate moves expensive, deterministic calculations into reusable preparation artifacts. The server can reuse field spawn and patrol products, navigation data, collision checks, placements, travel checks and quest/dialogue catalogue preparation when the exact corresponding inputs match. Products are separately verified and invalidated when their source or build changes; incompatible or corrupted data must not silently enter the world.

<figure>
  <a href="../../images/news/2026-12-30-server-startup.png">
    <img src="../../images/news/2026-12-30-server-startup.png" width="1200" height="600" loading="lazy" alt="Measured median R17 server process-to-ready times: strict 99.21 seconds, prepared V2 21.08, prepared V3 15.75, and V3 with five further products 14.19 seconds">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Measured local R17 startup comparison using the same server build and world. Cloud boot, sign-in and gameplay are outside these timings.</figcaption>
</figure>

In the controlled local benchmark, the median process-to-ready time dropped from **99.21 seconds with strict recomputation to 14.19 seconds with fully prepared data** — approximately 86% less time. Four fresh processes were measured per mode. The tests preserved the same 66,726 field homes, 67,944 actors and 606 contacts, with identical checked world, route and population identities. This is a review benchmark, not a measured production-host startup improvement or a live player-capacity claim.

Additional client preparation work defers some world assets until entry and improves scenery indexing and terrain reuse. A creature pursuit review also improves how returning enemies resume their patrol and retry blocked returns without teleporting or immediately acquiring another target.

We are keeping the more extensive startup and pursuit candidates separate from release promotion until their release and native regression checks are complete. A dedicated mass-aggro and path-dispatch test, including the planned 200 path requests per second workload, remains part of Alpha qualification.

## World development and the public roadmap

Our Covenant world remains at the 21-region R17 baseline introduced in the previous update. The next stage of world validation addresses distinct Human, Dwarven, Aelari and Korrath new-character starting positions and the initial quest routes. An isolated server review verified arrival and collision checks for all four proposed starts. The separate Dominion creation and entry policy allows the four Dominion races to be created while requiring their own playable map before world entry. This is review work; the Dominion homeland is not open for exploration.

The website's [public roadmap](/roadmap/) has been expanded with cards for the Windows launcher and Vulkan milestones, outstanding DirectX 12 validation, combat and class abilities, Warrior specialisation implementation, all eight racial quest routes, Covenant starting areas and the Dominion world-entry restriction.

We've also added plans for open-world events and a distinctive, optional public boss in Millhaven and eventually each racial starting region. Players should be able to join a nearby event without forming a formal group, with bounded, server-controlled difficulty based on eligible participants. These are introductory outdoor encounters, not mandatory story gates or early raids. They remain planned features.

The [development progress tracker](/progress/) and [community discussions](/discussions/) continue to separate design, implementation and ongoing validation. Approved testers can now use the authenticated download flow on the website. The public roadmap remains open for feedback and discussion.

## What comes next

Our immediate focus is to:

- Complete native Windows and Linux regression testing, especially first and repeat entry, character switching, quest interactions, verification performance and DirectX 12 stability.
- Qualify and promote the reviewed server preparation improvements, and continue creature pursuit and multiplayer performance testing.
- Implement the Warrior class and its three specialisations as the first playable runtime slice, bringing ranked skills, resources, talent choices and authoritative stats into the MMO.
- Reconcile the actual quest binding registry and validate the Human main-only, mixed and completionist level 1–20 routes before expanding the new pacing system to the other races.
- Continue PvE tuning with live combat telemetry and keep PvP for a later, separate balance pass.

Thank you to everyone who has signed up for pre-Alpha testing and followed Theia's development. We are building not only the world players will explore, but the underlying systems needed to make it consistent, rewarding and reliable over the long term.

Follow our [development progress](/progress/), [roadmap](/roadmap/) and [community discussions](/discussions/) as we continue into the new year.
