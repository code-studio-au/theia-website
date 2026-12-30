---
title: "Automatically update and restart the Windows and Linux launchers"
description: "Install a verified launcher update, restart once and continue any pending game download without a second click."
category: "Client & Performance"
status: in-progress
priority: high
dependencies: ["windows-launcher"]
draft: false
---

The current launchers check for updates after sign-in. An installed game can already update automatically. When the launcher itself needs an update, players still have to choose **Update Launcher**.

## What should happen next

1. Check for a newer signed release and verify the installer before making any changes. Wait until the game has closed.
2. Update Windows Setup, the Linux Debian package or the Linux AppImage as appropriate. Honour any permission prompt required by the operating system.
3. Restart the launcher once, reopen the same game folder and check for pending game updates. Reuse verified downloads and ask for sign-in only if the session has expired.

## How we’ll test it

Publish a launcher update and a game update together on a test channel. On each platform, start from the previous release and check that the launcher reaches **Play** without a second manual launch. Repeat with a dropped connection, a declined permission prompt and an invalid signature. Players should be able to retry without losing their installation or getting stuck in a restart loop.

## Restart timing

An earlier Windows trace spent about 151 of 158 verification seconds opening files and checking paths. Time that step separately from game startup. Compare a restart with unchanged files against one with a pending patch, and check that an interrupted update resumes without repeating completed work. Keep signature and file integrity checks in place.
