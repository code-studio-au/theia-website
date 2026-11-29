---
title: Development Update — 23 November 2026
description: Pre-alpha invitations open as we build the road from Millhaven to Stoneford, expand character creation, and test new wildlife and quests.
date: 2026-11-29
category: Development
image: images/news/stoneford.webp
imageAlt: Concept art of Stoneford's river crossing and market buildings
---

From 23–29 November, we opened requests for the hosted pre-alpha and built a new local playtest around two neighbouring Covenant settlements. The hosted build starts in Millhaven. In the local build, we’re following the grain carts from Millhaven’s fields across Stoneford’s bridge and out towards Greyfall Quarry.

<!-- Hand-written development update -->

## Launcher and website

- Ship Linux launcher **0.1.19** and Development client **0.1.0.15** during the week. Signed installs can resume interrupted downloads, and updates reuse unchanged files. Play opens sign-in inside the launcher, where testers can complete password changes and verification steps.
- Open [pre-alpha invitation requests](../pre-alpha-requests-now-open/). Approved testers can get the Linux launcher from their website account. The account page shows approval status and, when the realm is online, saved character level, experience, and the last save time.
- Bring the refreshed HUD, nameplates, and the full playtest ability catalogue to the hosted build, including Arcane Bolt’s cast and impact effects. The realm starts on demand and saves progress before shutting down when idle.

## World building and quests

- Lay out Millhaven around six clusters of fields, with fences, farmhouses, wells, and a granary. Give villagers places to work around the fields and lanes so you meet them as you move through town.
- Build Stoneford around its river crossing, with a caravan stop, freight yard, mill, and market. A separate work track leads to Greyfall Quarry. Several of the larger buildings still use simple placeholder shapes. [Read the Stoneford lore spotlight.](../lore-spotlight-stoneford/)
- Add six quests that start with grain shipments and farm errands, then follow the freight records across the bridge to the market yards and an overdue quarry shift. Ranger Elowen’s escort now leads to a wolf encounter where she fights alongside the player.

<figure>
  <a href="../../images/news/stoneford-layout-preview.webp">
    <img src="../../images/news/stoneford-layout-preview.webp" width="1510" height="632" loading="lazy" alt="Stoneford in the zone editor with a stone bridge, market stalls, a well, and placeholder buildings">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Stoneford’s river crossing and market in the zone editor.</figcaption>
</figure>

## Client and characters

- Open up the full modular character catalogue, with larger colour previews for hair, faces, features, and headwear. The creator offers twelve skin tones and seven dye channels, so cloth, leather, and metal can each be coloured independently.
- Save custom parts and dyes with the character. On entering the world, the game captures an eye-centred portrait of the character with their current gear and prepares it before the HUD appears.
- Limit new Tab targets to enemies within range and show a known enemy’s portrait as soon as you cycle to it.

<figure>
  <a href="../../images/news/character-creator-headwear.webp">
    <img src="../../images/news/character-creator-headwear.webp" width="1920" height="1080" loading="lazy" alt="Character Customisation screen with clothing dye controls, a character preview, and coloured headwear options">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Clothing dyes and close-up headwear previews in character creation.</figcaption>
</figure>

## Server and gameplay

- Place lower-level wolf packs near the settlements that fight back when attacked. Farther from town, stronger packs start a fight when you enter their range. Both patrol and respawn at their original homes.
- Add rabbits in Millhaven and foxes in Stoneford. They pause between trips, flee when approached, and can be caught by players or hunted by wolves.
- Scale health and damage with level and let living characters recover health more slowly than mana. Fix a playtest disconnect that occurred when health began to recover after taking damage.

## Editor and terrain

- Give villagers different looks using the same modular models and animations as player characters. Save each NPC’s appearance and Elowen’s encounter settings in the editor.
- Blend grass, dirt, rock, and snow using slope, elevation, and regional biome boundaries. Use season settings to change the ground cover and paint over the result to keep roads and town yards where they belong.
- Add a separate grass quality setting so players can reduce nearby grass density while keeping authored scenery visible.

We signed in and entered both settlements in the local Linux build and checked the freight road and bridge for walkable ground. The complete quest route is still being tested.
