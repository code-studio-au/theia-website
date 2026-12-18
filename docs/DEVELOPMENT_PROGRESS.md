# Development progress tracker

The public /progress/ page has separate Narrative & Lore and Implementation tabs. It uses separate versioned `src/data/story-progress.json` and `src/data/implementation-progress.json` snapshots. The page reads review counts from `src/data/milestone-progress.json`. The [automated playtest results](#automated-playtest-results) remain a separate record for maintainers.

## Scoring and recurring update checklist

- Narrative weights: concept approval 20%, detailed design 25%, first authoring pass 25%, consistency/dependency review 20%, final sign-off 10%. Award each weight in proportion to documented coverage. For homeland quests, the review stage is split into dependency graph 10% and full consistency/branch review 10%. Unknown coverage receives no credit, not a claim of no work.
- Update the numerator/denominator and explanatory scope for each metric from source documentation. Update the summary counts and per-race totals together. Never count shared quests multiple times as unique world events. Use `override` or `raceOverrides` only with a reviewed rationale; retain evidence and update date.
- NPC quest contact slots, named characters, drafted profile documents and runtime actors are separate quantities. Provisional role labels are not approved characters. Zone concept planning, detailed layout and playable terrain are separate stages.
- Implementation percentages require their own agreed denominator. A prototype or a successful isolated test is not a completed production feature. Until assessed, leave the percentage pending. Existing XP values are untouched; campaign XP balancing is deferred.
- Compare the new snapshot against the previous one, record source revision and date, validate the data and build, and review the desktop/mobile page before publication.

## Current review · 18 December 2026

The [revision 8 report](https://github.com/code-studio-au/theia-mmo/tree/41b24b0b5cab63a7553251273d89f143d1598a9a/docs/gameplay/evidence/covenant-alpha-2026-12-18), [four-zone editorial review](https://github.com/code-studio-au/theia-story/blob/2cf5dfc2a36adacfeb2f721ab1586fb77658285e/Theia/Campaigns/Human_Alpha_R16_Editorial_Review_2026-12-18.md) and [creator decisions](https://github.com/code-studio-au/theia-story/blob/2cf5dfc2a36adacfeb2f721ab1586fb77658285e/DECISIONS.md) supersede the snapshots below. The candidate used MMO `41b24b0b` and Story inputs `9c743cd4`. The subsequent approvals changed the decision record and review notes only.

Narrative & Lore has **40 of 42 checks** with evidence, up from 32. The creator accepted five of seven categories for Alpha. Implementation has **39 of 56 checks**, up from 33, with all eight categories still open. Each chart distinguishes coverage from acceptance. The totals describe the checklists and carry no overall readiness percentage.

| Category | Alpha evidence | What the review established |
| --- | --- | --- |
| World history & lore | Accepted | The creator accepted the reviewed four-zone vocabulary and lore, including two corrected bounty texts. Image text and runtime-only prompts remain outside scope. |
| Racial campaigns | Accepted | The creator approved the [exact 21-quest Human route](https://github.com/code-studio-au/theia-story/blob/2cf5dfc2a36adacfeb2f721ab1586fb77658285e/Theia/Campaigns/Human_Alpha_R16_Editorial_Review_2026-12-18.md#approved-human-route). The server used development travel and restored all required quests at level 20. Continuous client play remains open. |
| Homeland quest authoring | Accepted | The creator accepted 34 Human homeland quests and two shared handoffs. The review reconciled 144 actions and the adapted movement, evacuation and arrest scenes. |
| Named quest NPC development | 5 of 6 | The creator approved 15 homeland and two transition profiles. The export matches 43 registered actors plus the separately approved practice speaker. All 44 need interaction coverage in play. |
| Homeland dialogue authoring | 5 of 6 | Both catalogue runs together exercised all 299 campaign interactions. The client still needs checks of incomplete stages, return visits, choices and reconnects. |
| Zone design | Accepted | The creator accepted the four-zone boundaries, access and placement. |
| Shared campaign | Accepted | The previously accepted handoff and briefing remain within their original scope. |
| Quest engine & content | 6 of 7 | Each race completed its required and full routes. The complete client journey awaits acceptance. |
| NPCs & dialogue | 6 of 7 | Controller checks reached 584 speakers. Linux checks sampled four locations and found a view where scenery obscured a speaker. The greeting and interaction worked. |
| Combat & character systems | 5 of 7 | The required Human run reached level 20 with four kills. Both full catalogues recorded four respawns outside that itinerary. Production balance and scenario qualification remain open. |
| Zone editor & authoring | 6 of 7 | All nine revision 8 starts matched the quest and dialogue catalogues. A second local workspace reproduced all 26 gameplay files from the bundled inputs. The authoring workflow handoff remains open. |

The earlier repeat export matched 35,964 of 35,965 files byte for byte. Two absolute paths differed in one report. The revised audit then identified three obsolete scope references in two local bounties. In revision 8 only the quest catalogue and two export reports changed. The audit found zero matches across 113,298 JSON values. Reproduction still needs local terrain, assets and a pinned bindings registry.

The creator visited every Covenant zone on 17 December without completing quests. Separate Linux client runs completed the opening quest, awarded 100 XP, accepted the next quest and checked greetings and locked offers at three other starting positions. A separate Linux client run completed the optional interview, including a rejected answer with no credit, the corrected response and a 75 XP turn-in. Continuous client progression, party play, Windows gameplay and legacy saves remain open. The 11 independent solo server recoveries count once each. The published playtest snapshot remains separate.

### Beta evidence

The eight homeland registers contain 369 quest concepts and 738 offer and return roles. The Human plan through level 40 contains 91 numbered references with 70 ordinary prerequisite links to earlier entries. The other race variants and all eight full routes still need review. The candidate demonstrated four races to level 20 and none through level 40. Each full simulation completed and restored 150 of the 497 identified campaign concepts through level 40. The 42 local jobs stay outside that count. Beta acceptance remains pending until it has a defined checklist.

## Initial evidence (17 December 2026)

Narrative snapshot derives from the story repository's racial campaign overview, quest and dialogue packs, NPC contact registers, zone briefs, world bible and authoring reviews. Source revision: 5a1dc8ccfe894a03b0cda93b9a984b13ed7d3263.

| Measure | Verified coverage | Qualification |
|---|---:|---|
| Foundational lore | 10/13 approved foundational directions; 13/13 written | Section-level proxy; no final topic sign-off |
| Racial campaigns | 8/8 routes documented | Full stage/route review outstanding |
| Homeland quests | 369/369 concepts and first-pass dialogue; 34 Human concepts covered by dependency-only review | No exhaustive branch review |
| Named quest contacts | 110 named; 31 individual profile documents | 738 offer/turn-in slots counted separately; excludes unnamed roles and ambient NPCs |
| Zones | 24/24 plans; 12/24 separate layout briefs | Not completed terrain or placement |
| Shared campaign | 119/119 Dominion first-pass quest references | Shared events not counted twice |
| Implementation | 2/24 homeland test-zone population coverage | Prototype coverage only; other production denominators pending |

Implementation milestones are sourced from the MMO repository README and dated implementation status; do not extrapolate tested prototype slices to launch readiness. Avoid publishing private working notes, character lists or plot details in this public repository. Keep detailed evidence in the story project/context.

## Coverage and acceptance

Each Narrative & Lore and Implementation card uses Alpha, Beta and Release
as column headers. Coverage and Acceptance label the two rows. Each slim bar
shows the fraction of work covered, with counts beneath it. The roadmap above
the grid highlights the first milestone still awaiting acceptance across that tab.

- **Coverage** uses the numerator and denominator for the named work in each
  segment. Expand *Milestone details* for the units and later review goals.
  The narrative maturity calculation and the released playtest stay separate.
- **Acceptance** uses the evidenced checks divided by all checks for that
  milestone in `milestone-progress.json`. The three entries under `checks`
  are independent. A later review can start before earlier milestones close.
  Only Alpha has a recorded checklist. The creator has accepted World history & lore, Homeland quest authoring, Zone design and Shared campaign for Alpha narrative. Beta and Release have proposed
  requirements in [the criteria](MILESTONE_CRITERIA.json).
- A grey striped **Pending** segment means there is no assessment. Use `null`
  until there is a defined denominator and a measured numerator. A measured
  zero has an empty track and an explicit count. A full checklist is provisional until the review updates
  `completedGates`. Reassess against the locked scope before publication.
- Solid gold shows recorded acceptance. Gold stripes extend the same bar from
  the recorded percentage to the proposed total using `coverage.pendingChecks`.
  For four of seven Alpha checks with one proposed, the bar fills to 57%
  and stripes extend to 71%. The progress value stays at 57%. Remove proposals
  when resolved. Automated results do not grant approval.

Alpha requires the complete Human 1–20 route through Millhaven, Stoneford,
Valecrown and Tidehold. Beta requires all eight races through level 40.
Release includes the full campaign through level 80 and launch readiness.

### Milestone counts · 17 December 2026

`src/lib/milestone-coverage.ts` uses the story and implementation snapshots.
The initial campaign inventory was checked against story revision `928a21e`
and the local Seven Roads campaign draft based on MMO revision `d0849688`.

- The Human homeland has 34 concepts, three zone plans and 11 character
  profiles for 15 distinct offer or turn-in contacts. This count uses the
  Covenant NPC index and individual profiles. It excludes a supporting lead
  without an independent endpoint. The two Tidehold transition quests form
  the Alpha handoff. Beta and Release share the full eight-race homeland
  inventory, including 31 profiles for 110 named contacts.
- Through level 40, count 369 homeland concepts, 67 Covenant concepts and
  61 additional Dominion concepts. The Covenant inventory already includes
  the 26 shared references through 40. Add only the remaining 93 of 119
  shared references through 80. This gives 497 and 590 identified concepts
  respectively. Unnumbered briefings and alternative versions add no entries.
  These are working inventories, subject to change as the story develops.
- The local campaign bindings contain 36 Human and transition quests, three
  Dwarven and four Aelari. All 43 appeared in both full simulation results
  and saved journals. Track the bound, completed and restored counts
  independently. The 32 local jobs contribute to the 75-quest playtest
  only. Exclude them from both campaign denominators and numerators.
- For the 41 homeland quests, both contacts matched exported NPCs with
  dialogue. That gives 82 of 738 offer and turn-in roles. The 43 distinct
  Alpha contacts are a separate measure. The six exported homeland hubs
  count against 24 planned homeland settings in both later milestones.
  These subsets do not measure the entire launch map or cast.
- Progression counts level gains from level 1 against 19, 39 and 79 gains.
  Development XP thresholds still need balancing. The Linux opening test
  covers one of two desktop platforms for Alpha. Later client coverage is
  pending a broader test.

### Local campaign coverage · 17 December 2026

The counts below describe the local campaign export and its Linux checks.
Keep the released R9 figures separate. Each measure has its own scope.
Do not average these percentages into a readiness score.

| Card | Local coverage measure |
| --- | --- |
| World population | 4 of 4 Alpha locations connected, including the provisional Tidehold docks |
| Quest engine & content | 36 of 36 Human and transition quests in the journal, including 21 required quests |
| NPCs & dialogue | 43 of 43 distinct NPCs referenced by those quests present in the export |
| Combat & character systems | 19 of 19 level gains from the required route, checked against the development XP thresholds |
| Multiplayer & persistence | 3 of 3 solo saves recovered after restart. Party questing remains open |
| Zone editor & authoring | 9 of 9 starts with matching quest, dialogue and trigger content |
| Client, interface & launcher | 1 of 2 desktop platforms checked for opening quest input. Linux passed and Windows is unverified |
| Playtesting & release readiness | 75 of 75 quests completed in both full simulated runs with accelerated travel |

The four connected locations and the mapping of campaign IDs to prerequisites
each support one proposed check. Both categories still have four of seven
checks recorded. Review each proposal against the committed build and the
locked scope before changing the recorded evidence.

## Seven Roads coverage review · 17 December 2026

MMO revision `1550d75d` and Linux client `0.1.0.16` supersede the initial 2/24 population snapshot above. Count a homeland once when the export contains its populated settlement. Three Human, one Dwarven and two Aelari settings meet this definition. The seventh region is a frontier outside the homeland denominator. Only three of the four required Alpha locations are represented.

The 6/24 figure (25%) measures test coverage. The draft 4/7 world-population check count belongs to the separate milestone snapshot. The review adds no completed gates. Keep all provisional percentages unchanged pending the fresh assessment required by [the criteria](MILESTONE_CRITERIA.json). The 212 speakers and 32 quests have separate implementation counts. They add no narrative concepts, profile documents or approvals.

## Editorial baseline and full Covenant R16 reassessment · 17 December 2026

Sources: Theia-Story audit at `2be62cfcf45cac68de36979dd1bb7beef3c4e807`, Covenant and Dominion creator decisions of 17 December (editorial only); Theia MMO `dc4e5f322861007711732e0fae1d0c0f744f9401` full-realm merge and `ffbb85fe3bc6b609994911f93208b7cb70c7d46b` launcher merge, including the dated status, continent and qualification documents. Linux client 0.1.0.17 / launcher 0.1.22 download publish run 50043164157 completed successfully.

- Both faction level 1–80 editorial baselines are accepted (8/8 racial routes). The 369 homeland drafts, 119 shared references, 31 profiles and planning denominators are unchanged. Exhaustive branch review, world lore inventory, placements and final authoring certification remain open; do not award the final-sign-off weight.
- All 12 Covenant homeland settings have populated hubs and exported terrain, up from six. The other eight shared regions do not enter the 24-homeland denominator.
- The full catalogue has 192 entries. Count only 148 homeland story concepts plus Q035–036, the two Human transition references, against the 497/590 campaign inventories. The other 42 local jobs are excluded. Both full simulations completed and recovered all 150 story-linked entries. The 148 homeland entries have giver and turn-in bindings (296/738 role assignments, not distinct NPCs); 584 speaking posts is a separate export count. Retain the earlier 43/43 scoped Human contacts count until a fresh distinct Alpha contact inventory is verified.
- Four fresh opening-route simulations reached level 20 and recovered state; two additional full-catalogue simulations recovered journal and inventory. Count six of six local recovery runs, not multiplayer or hosted migration success. The native opening check remains one of two platforms; no progression beyond level 20 is credited.

**Alpha evidence rechecked against locked scope:** Record the Human route and post-20 handoff documentation under Racial campaigns (5/6) and Shared campaign (4/6); the story-to-runtime Alpha quest ID mapping under Homeland quest authoring (4/6). Record the connected and populated four-zone world under World population (5/7) and the source-ref/prerequisite crosswalk under Quest engine & content (5/7), resolving the two formerly striped proposals. The adaptation mapping supports ID/dependency evidence only, not exact scene/reward/branch acceptance. Keep the other Alpha checklist items unchanged: no exhaustive lore, dialogue, contact, placement, native end-to-end, balance, repeatable authoring, supported-platform, party/reconnect or go/no-go qualification has been established. All completedGates remain zero. Beta and Release acceptance remain unassessed.

The internal R9 aggregate is retained as a distinct historical snapshot; R16's 192-quest results are recorded here and in implementation coverage, not inferred objective counts. The full R16 image gallery and client captures are generated locally and are not in the Git repositories. The current committed runtime overview map is included in the weekly news article.

## Human Alpha source evidence review · 18 December 2026

Source: Theia-Story review commit `b19ae030e99b62da430cb51dd721ba4d2ab83c31`; MMO R16 documentation and committed campaign/compiler sources at `ffbb85fe3bc6b609994911f93208b7cb70c7d46b`. The review compared 36 Human and transition quest scripts with 144 narrative stages, examined five explicit choice sets and the four location plans, and reconciled the shared handoff with creator-locked scope. Prior movement qualification and the creator's reported editor walkthrough support accessibility; no tests were re-run.

Record five additional source-level Alpha checklist items: world lore/terminology review (5/6), alternative dialogue review (4/6), four-location narrative zone/transition review (5/6), and the spoiler-free shared-arc scope/dependency review (6/6). Shared campaign's full provisional checklist does **not** constitute milestone acceptance. Racial route, quest authoring, NPC identity/placement, comprehensive dialogue/implementation, and exact scene acceptance retain their outstanding checks. All `completedGates` remain zero; Beta/Release acceptance and coverage counts are unchanged. Detailed review and limits are kept in the story project, including the unavailable generated binding evidence, scene adaptations, and deferred balance. No plot details are published here.

## Automated playtest results

The progress page omits the Seven Roads playtest results and R9 build details. The first snapshot covers the R9 catalogue shipped with Linux client 0.1.0.16. Two fresh characters each completed the 32 quests and 72 objectives in different orders. Both journals, inventories and XP totals matched after restarting the local simulation and PostgreSQL. Long journeys used accelerated travel.

### Refreshing the results

1. Use a reviewed aggregate from a single Linux simulation build and quest catalogue. Compare the exact quest file with the recorded SHA-256 digest. Keep logs, account data, per-character results and story details in the private project.
2. Run `npm run progress:import -- /path/to/aggregate.json` here. The [version 1 example](../src/data/playtest-progress.json) shows every accepted field. The [schema](../src/lib/playtest.mjs) checks the metadata and counts on import and in the test suite. The importer writes only the playtest snapshot.
3. Review the diff and any related implementation notes. Run `npm run check`, `npm run build` and `npm test -- tests/progress.spec.ts`. Review the Implementation tab on desktop and mobile before publishing.

Count distinct quest and objective IDs once per catalogue. A successful entry must have completed in every included run. Count one restart attempt per fresh character, with success requiring the saved journal, inventory and XP to match after reload. Keep failed attempts in the denominator.

Assess the Human campaign separately using the story project's quest references, objectives, contacts and prerequisites. Identical titles alone cannot establish equivalent quests. Alpha also requires supported clients, multiplayer and the full route through Tidehold. Importing local playtest results leaves the milestone checklists and narrative figures unchanged.


## Earlier narrative milestone reassessment — 18 December 2026

The Human 1–20 editorial consistency review has now addressed Q013 authenticated evidence and the distinct Q022 mandatory/Q025 optional witness roles in committed story authoring reviews. The Q021 Garrick-to-Mara handoff is also committed. Q026–Q034 were reviewed against the approved story, and Q035–Q036 have a confirmed shared Covenant narrative policy. This **strengthens Alpha narrative evidence** but is not proof of runtime acceptance or an exhaustive dialogue, NPC, lore and zone certification.

**Alpha:** The existing narrative *Shared campaign* evidence is already **6/6 checks**, so it must not be incremented beyond its denominator or represented as an accepted Alpha gate. The other narrative categories retain their recorded checklist values until each missing check has independent sign-off. In particular, *World history & lore* remains **5/6**; the core World Bible is documented, but its final Alpha lore verification is not evidenced. Human quest editorial corrections do not automatically close missing named-NPC, dialogue or authoring checks. All `completedGates` remain **0**.

**Beta:** There is genuine **editorial groundwork**, including accepted 1–80 narrative baselines for all eight races, 369 homeland quest concepts, 119 shared campaign references and the Covenant cross-race handoff policy. These overlap Beta's broader eight-race-through-level-40 scope, but do not establish Beta milestone acceptance, end-to-end branch coverage, runtime quest completion or balanced progression. The Beta checklist entries remain **unassessed (`null`)** until an explicit Beta-specific evidence review defines measured numerators and denominators. Do not report a made-up Beta percentage.

The engineering finding from that review is superseded. [MMO PR #81](https://github.com/code-studio-au/theia-mmo/pull/81) implemented the four-race handoff for [issue #80](https://github.com/code-studio-au/theia-mmo/issues/80). The candidate review below exercised it on all four routes.

## Creator acceptance — Shared campaign Alpha narrative · 18 December 2026

The creator explicitly signed off the **Shared campaign** Alpha narrative category after review of its six recorded requirements. The category now has **6/6 evidenced checks** and **1 completed Alpha narrative gate** in `src/data/milestone-progress.json`. Acceptance is scoped to editorial story and handoff documentation (including Q035–Q036); it does **not** certify server race-aware admission, executable quests, full Alpha playthrough, Beta, Release or overall Alpha entry. The World history & lore category remains 5/6 and unaccepted pending exhaustive player-facing terminology verification. Other gate counts remain unchanged.
