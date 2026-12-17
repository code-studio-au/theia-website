---
title: Development Update — 14 December 2026
description: "Explore the expanded twenty-region Covenant realm, four level 1–20 campaigns, the latest Linux client and launcher, and the completed editorial review of both faction stories."
date: 2026-12-17
category: Development
image: images/covenant-high-city.webp
imageAlt: "Concept art of the Covenant coastal capital and harbour"
---

This week we moved from the Seven Roads development area to a much broader Covenant realm. The new Linux Development client brings together the Human, Dwarven, Aelari and Korrath homelands, their four opening quest itineraries and the routes connecting them. We also completed the editorial baseline review for both factions' level 1–80 stories. The early game is taking shape as a continuous world rather than a collection of test settlements.

<!-- Hand-written development update -->

## World building and settlements

- Expand the Covenant world to a **16 × 16 km** terrain survey, with 20 populated regions: twelve racial homeland zones and eight shared regions. Each has a settlement or station, speaking contacts and quest work.
- Build out five capitals. Valecrown now has a royal hall, gardens and a garrison; Tidehold has four delegation quarters, a market, a coastal promenade and seven walkable piers. Kar Durn has its cliff gate and Great Hall, Drom Kar its witness and remembrance courts, and Sylvaren its raised and lower walkways. Ships are present as scenery; sailing and upper palace floors are not yet playable.
- Add six public workplaces, nine roadside stops and twenty-one travellers. New roadside shelters, trade goods, work surfaces and cliff details give journeys more distinct places to stop. Our latest survey counted **610,310 scenery placements**, 508 lights, 192 landmarks and 584 speaking posts.
- Improve the terrain and road approaches. The longest sampled straight-line distance from a road to a landmark or speaking post fell from 1,481 metres to 486 metres. This does not represent walking distance, but it gives us a useful measure of how much activity is close to the roads.

<figure>
  <a href="../../images/news/covenant-realm-r16-map.png">
    <img src="../../images/news/covenant-realm-r16-map.png" width="2000" height="2000" loading="lazy" alt="The current Covenant development realm map showing the coastline, mountains, roads and five capital layouts">
  </a>
  <figcaption><em>(click to enlarge)</em><br>The terrain and road overview from the released Covenant realm map, including the new harbour on the eastern coast. This is a game map asset, not concept art.</figcaption>
</figure>

## Quests and racial campaigns

- Bring all four Covenant opening campaigns into the development quest catalogue: **34 Human, 40 Dwarven, 34 Aelari and 40 Korrath quests**. Each has its own opening itinerary, main quests and optional work. The Human path continues through the two Tidehold transition quests.
- Expand the shared journal to **192 playable quest entries**, including the 148 homeland story concepts, two Human handoff quests and 42 local playtest jobs. Ten new optional jobs include four walking companions, who wait if the player falls behind, and work at the new roadside and civic sites.
- Use the existing story references to map quest orders, speakers, prerequisites and objectives into the server-owned journal. Some planned rescues, repairs, rituals and other sequences still use dialogue, checkpoints or staged encounters as playable adaptations instead of their final world-state behaviours.
- In four fresh local simulations, each racial opening route reached level 20 using the current development experience thresholds. Two further runs completed all 192 quests and restored their journals and inventories after a database restart. Together they covered 26 answers across 13 branching stages.

## Lore and narrative

- Accept the **Covenant and Dominion levels 1–80 editorial campaign baselines**, including their distinct racial homelands, faction perspectives, capital visits and eventual shared campaign. All eight racial journeys now have documented and accepted narrative direction.
- The story inventory contains 369 unique homeland quest concepts across the two factions and 119 shared quest references. The shared campaign is one sequence of world events with different perspectives, not separate copies for every race.
- Review major dialogue scenes, faction-specific handoffs, revelation order and the narrative conclusions. The initial wider lore audit identifies remaining detailed consistency, optional-state and conditional dialogue checks. Editorial acceptance is not the same as final script completion or playable quest implementation.

<figure>
  <a href="../../images/news/sidekick-race-lineup.webp">
    <img src="../../images/news/sidekick-race-lineup.webp" width="1480" height="998" loading="lazy" alt="Earlier armoured character previews of all eight peoples, four Covenant above four Dominion characters">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Earlier local character previews from 4 December. All eight peoples now have an approved campaign narrative baseline; the four Covenant openings are in the current development build.</figcaption>
</figure>

## Client, characters and gameplay

- Use the animated Sidekick character rigs for the realm's Human, Dwarven, Aelari and Korrath speaking posts, with species-specific creature art for animals and nonhumanoid enemies. Enemy homes, patrols and quest encounters are maintained on the authoritative server.
- The updated realm map includes roads, settlement locations and landmarks. Graphics view distance now adjusts world fog and how far away scenery draws, helping distant towers and ships remain visible when using the maximum setting.
- In a native local Linux check, we entered the Human opening, opened the map, accepted the first quest, walked to Darian with keyboard controls and received server-side objective credit from the conversation. Full walking playthroughs, encounter pacing and the Windows client remain to be qualified.

## Server, editor and testing

- The full realm export contains 67,944 population actors; the server verified 66,726 independent field homes. The field navigation cache is prepared separately and verified before use, so the realm does not have to recompute every patrol on each cold start.
- Validate the world's road and contact routes independently of quest automation. The controller checks covered **278 roads (103.5 km each way)**, 110 other routes, 584 speaker approaches, ten quest markers and five escorts. The nine starting-location exports share the same quest, dialogue and field content.
- Run the selected Rust suite with 1,543 passing tests and 56 ignored, alongside formatting, lint and 135 Covenant Python checks. Review 208 offscreen environment views and separate live-client screenshots locally. The offscreen survey does not measure frame rate or player capacity.
- The larger world also exposed a migration issue with old reward records. The development realm's gameplay state was reset while sign-in access was retained. Future migration tests need to check those reward records before admitting existing characters.

## Launcher and downloads

- Publish Linux Development client **0.1.0.17**, following the Seven Roads **0.1.0.16** release, and Linux launcher **0.1.22**.
- Show download, extraction and verification as separate installation steps. An isolated Linux rehearsal upgraded from 0.1.0.16 to 0.1.0.17: once the signed archives were downloaded, processing 42,781 files took 17.4 seconds before Play was ready. This measures installation, not download speed or hosted login time.
- Retain the previous release for rollback, verify staged files before activation and handle cancellation and disk errors safely. The launcher, installer, hosted release, candidate and gateway suites passed 52 tests. The signed-download publishing workflow completed successfully.

## Development progress and what's next

The [development progress tracker](../../progress/) now reflects the approved editorial baselines and the new implementation evidence. Populated homeland coverage has increased from six to twelve of the 24 planned homeland zones; the number of story-linked quests in the tested export has increased from 43 to 150. These are coverage measures, not statements that Alpha, Beta or release has been accepted.

Our next focus is continuous play through the Human route from Millhaven to Tidehold, multiplayer quest and reconnect checks, encounter and reward balance, Windows testing, and deeper story-state and dialogue verification. The Dominion's narrative is ready as an authoring baseline, but its homelands are not part of this playable export.

Approved pre-alpha testers can find the Linux launcher in their [website account](../../account/). If you are not yet a tester, [request access](../pre-alpha-requests-now-open/).
