# Development progress tracker

The public /progress/ page has separate Narrative & Lore and Implementation tabs. It uses the versioned `src/data/story-progress.json` snapshot. Edit this file for the next update; the page is static and does not fetch repository data at runtime.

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
| Implementation | 1/24 homeland test-zone population coverage | Prototype coverage only; other production denominators pending |

Implementation milestones are sourced from the MMO repository README and dated implementation status; do not extrapolate tested prototype slices to launch readiness. Avoid publishing private working notes, character lists or plot details in this public repository. Keep detailed evidence in the story project/context.
