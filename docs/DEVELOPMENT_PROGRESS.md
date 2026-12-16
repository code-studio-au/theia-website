# Development progress tracker

The public /progress/ page has separate Narrative & Lore and Implementation tabs. It uses separate versioned `src/data/story-progress.json` and `src/data/implementation-progress.json` snapshots. Edit the appropriate file for the next update; the page is static and does not fetch repository data at runtime.

## Scoring and recurring update checklist

- Narrative weights: concept approval 20%, detailed design 25%, first authoring pass 25%, consistency/dependency review 20%, final sign-off 10%. Award each weight in proportion to documented coverage. For homeland quests, the review stage is split into dependency graph 10% and full consistency/branch review 10%. Unknown coverage receives no credit, not a claim of no work.
- Update the numerator/denominator and explanatory scope for each metric from source documentation. Update the summary counts and per-race totals together. Never count shared quests multiple times as unique world events. Use `override` or `raceOverrides` only with a reviewed rationale; retain evidence and update date.
- NPC quest contact slots, named characters, drafted profile documents and runtime actors are separate quantities. Provisional role labels are not approved characters. Zone concept planning, detailed layout and playable terrain are separate stages.
- Implementation percentages require their own agreed denominator. A prototype or a successful isolated test is not a completed production feature. Until assessed, leave the percentage pending. Existing XP values are untouched; campaign XP balancing is deferred.
- Compare the new snapshot against the previous one, record source revision and date, validate the data and build, and review the desktop/mobile page before publication.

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

Implementation chart design approved for the draft: each category shows Start, Alpha, Beta and Release, with independently assessed next-gate completion. Unassessed gate values remain null. Content coverage is reported separately. Update gateIndex, completedGates and gatePercentage only after acceptance review.

Both tabs now use the shared milestone bar component. The local milestone-gate assessment contains the proposed Alpha checklist for each of 15 public areas. The public-draft aggregate snapshot holds only checklist counts and provisional scores. Keep narrative authoring maturity and test-zone coverage separate. Alpha and Beta scope are locked: Alpha is the complete Human 1–20 campaign across Millhaven, Stoneford, Valecrown and Tidehold; Beta is all eight races 1–40. These draft checklist figures remain provisional evidence coverage, not gate acceptance. End-to-end verification is required before marking a gate complete. Category-specific Beta and Release requirements are proposed in docs/MILESTONE_CRITERIA.json. These depend on approved scope and remain unscored until validated.

## Seven Roads coverage review · 17 December 2026

MMO revision `1550d75d` and Linux client `0.1.0.16` supersede the initial 2/24 population snapshot above. Count a homeland once when the export contains its populated settlement. Three Human, one Dwarven and two Aelari settings meet this definition. The seventh region is a frontier outside the homeland denominator. Only three of the four required Alpha locations are represented.

The 6/24 figure (25%) measures test coverage. The draft 4/7 world-population check count belongs to the separate milestone snapshot. The review adds no completed gates. Keep all provisional percentages unchanged pending the fresh assessment required by [the criteria](MILESTONE_CRITERIA.json). The 212 speakers and 32 quests have separate implementation counts. They add no narrative concepts, profile documents or approvals.
