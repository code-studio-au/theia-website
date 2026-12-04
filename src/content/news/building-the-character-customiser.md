---
title: Development Update — 4 December 2026
description: "Preview eight peoples in Theia’s new character customiser, browse fitted armour, and see how the Orc and Halfling move."
date: 2026-12-04
category: Development
image: images/covenant-high-city.webp
imageAlt: "Concept art of the Covenant’s coastal capital overlooking its harbour"
draft: false
---

From 1–4 December, we brought all eight peoples into Theia’s new character customiser and began fitting outfits and animations to their different builds. This week’s screenshots come from the local development client.

<!-- Hand-written development update -->

## Factions and character creation

- Choose **Covenant** to preview Humans, Dwarves, Aelari, and Korrath, or **Dominion** to preview Orcs, Halflings, Vaelari, and Vorrath. The viewer switches from the Covenant’s coastal capital to the Dominion’s highland terraces as you change faction.
- Keep the camera at the same distance as you switch peoples. You can see the difference between a Halfling at about **1.25 metres** and an Orc at about **2 metres**, then rotate either model or zoom in on the face.
- Compare the same character in Standard view and with armour. We also fixed the brief flash of outstretched arms that could appear while a new model loaded.

<figure>
  <a href="../../images/news/sidekick-race-lineup.webp">
    <img src="../../images/news/sidekick-race-lineup.webp" width="1480" height="998" loading="lazy" alt="Eight armoured character previews at the same scale, with the Covenant on the top row and the Dominion on the bottom row">
  </a>
  <figcaption><em>(click to enlarge)</em><br>Early armour studies for all eight peoples, shown at the same camera distance.</figcaption>
</figure>

## Appearance and equipment

- Browse hair, facial features, and equipment in scrollable galleries. Each thumbnail uses the actual fitted piece and shows the character’s current colours.
- Give each people **eight skin tones** based on its starting palette. Changing skin tone also updates the ears and nose. Hair and eye colours have their own palettes, and armour uses muted cloth, leather, and metal colours.
- Reset a piece to the race’s default without losing its dye choices. The NPC editor keeps the wider range of body proportions and colours so we can give people in the world more varied looks.

<figure>
  <a href="../../images/news/sidekick-outfit-picker.webp">
    <img src="../../images/news/sidekick-outfit-picker.webp" width="1600" height="1000" loading="lazy" alt="The Sidekick character customiser with Covenant and Dominion tabs, a human in armour, and a scrollable gallery of numbered torso options">
  </a>
  <figcaption><em>(click to enlarge)</em><br>The outfit picker shows the fitted torso models beside the live character preview.</figcaption>
</figure>

## Animation and armour fit

- Build animation libraries for the Orc and Halfling from six source packs, with **1,318 source character clips** for each. The libraries cover movement, idles, and combat including sword and bow. The Halfling also has a short sword fitted to its smaller frame.
- Refine the Halfling’s shoulder and forearm proportions and check how the Orc’s elbow guards and wrist cuffs fit as the arms bend. We’ve been reviewing those joins in idle, walking, and combat previews.

We’ve checked the faction switch, armour views, colour palettes, and part selection in the local Linux client. The next milestone is integrating this customiser into the game’s Create Character flow and checking that the chosen look carries through into play.
