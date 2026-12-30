---
title: "Keep NPC pursuit responsive during mass aggro"
description: "Test whether large groups of enemies can chase, change course and return home promptly."
category: "Combat & Classes"
status: planned
priority: low
dependencies: []
draft: false
---

A change under review helps enemies return to their patrols when a path is blocked. We still need to test a crowd chasing players at once, including a workload of 200 path requests per second.

Run the same route with one player drawing a crowd and with several players pulling different groups. Compare reaction times near the front and back of each group, then check for stranded enemies after everyone leaves. This needs a dedicated chase test even when ordinary multiplayer sessions run smoothly.
