---
title: "Design and implement open-world events"
description: "Let nearby players join a local event and see its objective, progress and outcome without forming a party."
category: "World & Environment"
status: planned
priority: unassigned
dependencies: []
draft: false
---

Design a reusable open-world event system for Theia's regions. Players should be able to join a nearby event without forming a formal party.

- Discover events through local world cues and clear objective/status information.
- Scale challenge with the number of eligible players in the immediate event radius, using bounded server-authoritative participation and stable scaling that cannot be exploited by rapid boundary changes.
- Define event start, progress, completion, failure, reset and repeatability, as well as participation-based credit and rewards.
- Validate performance and encounter viability for solo and larger groups. Events remain optional and do not block mandatory story progression.

For the first trial, have one player start alone, a second join halfway through and a third leave and return. Check that difficulty settles, each contributor receives credit once and a failed event can start again for the next group.
