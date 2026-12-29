---
title: "Expand combat and magic abilities"
description: "Implement the class ability catalogues, ranked skills, class training and ability book, starting with the Warrior prototype and validating combat behaviour in-game."
category: "Combat & Classes"
status: in-progress
priority: unassigned
dependencies: ["class-system"]
draft: false
---

The first-pass design covers ten classes and 250 ability families, including their descriptions and progression milestones. Start runtime implementation with the Warrior and expand in validated slices.

- Implement core and specialisation abilities, rank progression and class-specific resources.
- Support class trainers and an ability book showing learned actives, ranks and passives.
- Validate targeting, resources, cooldowns, damage and healing, tooltips, persistence and native-client combat.
- Tune numerical values through playtesting; the design is not yet a playable release.
