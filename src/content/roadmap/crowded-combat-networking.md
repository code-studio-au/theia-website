---
title: "Keep players connected during crowded fights"
description: "Investigate disconnects during bursts of combat events and measure how much traffic each player needs."
category: "Client & Performance"
status: planned
priority: medium
dependencies: []
draft: false
---

Two 96-player simulations lost a client when reliable events filled its receive buffer. Smaller runs completed, but a delayed connection can also build up a backlog in a smaller group.

## First priority

Measure queued bytes by event type and how long the client waits for missing messages. Reproduce the disconnect with different patterns of latency and loss. Test a bounded fix that preserves event order, then check for missing or duplicate combat outcomes and verify saved positions after restart.

## Before expanding the playtest

- Keep 80 simulated players as the comparison point. Repeat the 96-player test with the simulated clients on a separate machine.
- Measure how much traffic we can save by sending only relevant nearby changes and encoding differences from confirmed snapshots.
- Compare batched UDP sends with the current approach. Check packet counts, bandwidth, missed deadlines and the age of updates players receive.

Use repeated runs to decide when to raise the test target. The [December multiplayer tests](/news/2026-12-31-multiplayer-testing/) explain why a single large run can be misleading.
