---
title: "Windows DirectX 12 client validation"
description: "The latest Windows playtest passed the current DirectX 12 milestone. Vulkan remains the comparison baseline."
category: "Client & Performance"
status: completed
priority: unassigned
dependencies: ["windows-launcher","windows-vulkan-validation"]
draft: false
---

The latest Windows playtest went well after fixes to armour, character meshes and window handling. That completes the current DirectX 12 milestone.

The long delay seen on an earlier restart was traced to the launcher checking installed files. We’ll measure that step separately from rendering performance in [launcher update tests](../launcher-auto-update/).

For future regression checks, compare the same character and scene on both renderers, then resize, minimise and restore the window.
