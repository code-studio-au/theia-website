---
title: "Windows launcher implementation and validation"
description: "The Windows alpha installer is available to approved testers, with sign-in, game installation, updates and repair."
category: "Client & Performance"
status: completed
priority: unassigned
dependencies: []
draft: false
---

Windows Setup installs for the current user. After signing in, testers can install the game, launch it and repair damaged files. The installer passed installation, reinstallation and removal checks. Removing the launcher leaves game files and preferences in place.

The alpha installer may show **Unknown publisher** in Windows. The launcher verifies signed release information before applying updates. The next step is [automatic launcher updates and restart](../launcher-auto-update/).
