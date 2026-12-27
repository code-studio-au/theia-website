---
title: "Development Update: Windows Previews, Ashen Reach and Release Infrastructure"
description: "Windows launcher and client previews, the R17 Sydney deployment, Ashen Reach, NPC interaction and a new verified game distribution pipeline."
date: 2026-12-27
category: Development
image: images/covenant-high-city.webp
imageAlt: "Concept art of the Covenant coastal capital and harbour"
draft: false
---

Theia Online has reached another important development milestone. Alongside our ongoing Alpha validation, we have expanded platform support, updated the Sydney-hosted realm, introduced a new expedition region and strengthened the infrastructure that delivers the game to testers.

## Windows launcher and game client

Development is progressing beyond Linux with the introduction of Windows x64 launcher and game client previews.

The Windows launcher follows the existing Linux launcher design, including the Play, News and Settings pages, installation progress, signed update verification and browser-based account sign-in. The Windows game client preview is being built against the same R17 game baseline.

These builds are an important step towards making Theia accessible to a wider audience. Public Windows distribution and hosted gameplay qualification remain ahead of us.

## A new release and deployment infrastructure

Theia now has a dedicated release and distribution platform, establishing a more structured, secure and repeatable process for delivering game updates.

- **Independent launcher development.** The launcher has its own project, build process and release versions, allowing it to evolve independently of the game client.
- **Dedicated distribution platform.** A stable download address serves installers, signed update feeds, realm information and release notes. Large game archives are distributed through versioned releases.
- **Automated build and publishing workflows.** Reviewed client builds, runtime assets and launcher revisions pass through separate build, signing, verification and publishing stages before distribution.
- **Secure installation and updates.** The launcher verifies digital signatures, archive checksums and individual game files before activating a release. Installation progress shows downloading, extraction and verification separately.
- **Installation protection.** Interrupted, cancelled or corrupt updates preserve the existing active installation. Previously verified archives can be reused when resuming an update.
- **Client and server synchronisation.** Release checks compare the packaged client with the hosted realm's world identity and required client version before admission.
- **Website integration.** Verified release notes can be imported automatically into the website while retaining the signed release history.
- **Cross-platform foundations.** Separate Linux and Windows build workflows provide the basis for broader platform availability.

The projects are now coordinated through a consolidated development workspace that records the exact revisions of the game, launcher, story, website and release components. This makes it easier to reproduce a specific release while preserving each project's independent development history.

The latest verified Linux release, client **0.1.0.18** with launcher **0.1.23**, completed a clean installation of 42,781 files. Existing Linux testers using an older launcher should install the current launcher once to switch to the new update feed, keeping their existing game folder. See the [current Linux installer](https://code-studio-au.github.io/theia-releases/downloads/theia-launcher_amd64.deb).

## Sydney server deployment

The Theia realm hosted in Sydney has been updated to the R17 world revision. The packaged Linux client matched the deployed world identity, the account service passed its encrypted readiness check and the existing database was backed up and retained.

These checks establish deployment readiness and package compatibility. A complete live player sign-in and gameplay session on this release remains to be validated.

## Introducing Ashen Reach

Ashen Reach is the twenty-first region on the Covenant map, occupying approximately **3.47 km²** of previously unassigned land on the southeastern peninsula, east of Sylvaren and south of Anchor Marches.

The region introduces a Dominion expedition landing, a coastal camp, a transport lift, a lookout, an ancient quarry and a Covenant garrison. There are 22 new speaking NPC placements, comprising 17 Dominion and five Covenant contacts, and six new landmarks.

Two provisional Dominion expedition quests, *A Watch Without Wagons* and *The Second Haul*, have been added. These explore the expedition's presence in the region and its quarry operations. Both visits have been exercised in local server tests with all four Dominion races: Orc, Halfling, Vaelari and Vorrath. The full crossing from the Dominion homeland and final progression requirements remain future work.

The coast is visible to everyone, while expedition landmarks and quest offers are filtered according to the character's alliance.

## NPC interaction and quest improvements

NPC selection has been improved so players can select contacts using their character model, overhead name or quest marker. Left-click displays an interaction prompt, while right-click or the interaction key opens dialogue when the character is in range.

The four Covenant homeland campaigns have also been regression-tested against their shared quest handoffs. Each race must complete its own homeland finale before proceeding into the shared summons. Local server checks confirmed quest progress and journal recovery following a database restart.

World traversal checks covered roads, public and interior routes, and approaches to speaking contacts. Quest and dialogue validation continued against the approved story material.

The R17 Covenant world now includes **21 regions, 198 landmarks, 606 speaking NPC placements and 194 quests** (150 campaign, 42 local and two provisional expedition quests).

## Looking ahead

Our focus remains on completing Human level 1–20 Alpha validation, qualifying Windows gameplay and expanding hosted multiplayer testing. Theia remains in pre-Alpha development, and these milestones establish the foundations for a more accessible, reliable playtesting experience.

Thank you for following the journey. Follow our [development progress](/progress/) and [roadmap](/roadmap/) for the latest updates.
