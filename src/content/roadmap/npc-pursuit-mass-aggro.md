---
title: "Keep NPC pursuit responsive during mass aggro"
description: "Test large groups of hostile NPCs chasing players and improve how the server handles simultaneous path requests before alpha."
category: "Combat & Classes"
status: planned
priority: low
dependencies: []
draft: false
---

When players run through a crowded area, many hostile NPCs can give chase at once. We’ll test how quickly they react, change direction and return home as players move out of range.

The server currently starts up to about 200 pursuit path requests per second. That’s enough for pre-alpha. Before alpha, we’ll address that limit and repeat the tests to check that NPCs respond promptly even when many groups join the chase at once.
