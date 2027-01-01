---
title: "Keep players connected during crowded fights"
description: "Investigate disconnects during bursts of combat events and measure how much traffic each player needs."
category: "Client & Performance"
status: in-progress
priority: medium
dependencies: []
draft: false
---

Two early 96-player tests exposed a disconnect when combat messages arrived in bursts. We moved the simulated players onto separate machines and tested how clients catch up when their queues fill.

In a 15-minute test across 16 locations, all 160 players stayed connected and reloaded at their saved positions. Traffic fell 32% compared with the previous run. The busiest queue used six of 16 slots across the world and 15 of 16 during a concentrated boss fight.

## What we’re checking next

- Trace where the western group stopped and confirm that players approaching from every direction can land hits.
- Repeat longer 160-player fights under uneven network conditions. Track late simulation steps, queue depth and missing or duplicate combat events.
- Check saved progress after each restart before considering any change to live capacity.

Read the [R17L multiplayer results](/news/2027-01-01-r17l-live/) for the full comparison.
