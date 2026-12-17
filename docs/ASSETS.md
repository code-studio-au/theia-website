# Artwork and UI assets

## Reference and generated artwork

Visual reference supplied by the user: `Theia Online_ Explore a Living World.png`.

The built-in image generation tool produced `assets/artwork-source.png`, a text-free art plate preserving the reference composition. WebP regions are packaged in `public/images/`. The source plate is not served to browsers. All site text, layout, buttons, cards and links are real HTML/CSS; no image is used as a whole-page substitute.

The artwork was generated with this prompt:

> Edit target: the attached Theia website reference. Produce a clean art-only background plate maintaining EXACTLY the original 1024 by 1536 composition and every illustration's location and size. Remove ALL lettering, headings, logos, buttons, icons, gold rules, gold borders and interface elements, seamlessly inpainting with underlying artwork. Preserve the hero landscape at y60-500 with three adventurers left and castle right, navy header at y0-60, world ruins panorama y500-690, dark blue play section y690-940 with four distinct artwork thumbnails at x77-285,x300-507,x520-726,x740-948 and y744-850 (human elf dwarf portrait, sword combat, woman crafting, community gathering), story magical golden anchor panorama y940-1155, news art thumbnails y1210-1305 at x78-352,x376-653,x677-950, and misty mountain footer y1380-1450. Fill former text areas with natural matching navy backgrounds. NO TEXT anywhere, NO interface, NO borders. Highest fidelity to original artwork, painterly luminous epic fantasy style. This image will be used as an art atlas behind real accessible HTML, so precise placement is critical.

Assets: `hero.webp`, `world.webp`, `story.webp`, `races.webp`, `combat.webp`, `crafting.webp`, `community.webp`, `news-development.webp`, `news-anchors.webp`, `news-community.webp`, `mountains.webp`. News images can be freely replaced per Markdown entry.

## Existing game sprites

Copied at the user's request from `theia-mmo/content/ui/sprites-v3/sprites/`:

| Website file | Game source |
| --- | --- |
| `public/ui/swords.png` | `icon/swords.png` |
| `public/ui/party.png` | `icon/party.png` |
| `public/ui/experience.png` | `icon/experience.png` |
| `public/ui/crest.png` | `crest/compass.png` |

The header, homepage hero and footer use `public/ui/theia-logo.webp`, derived from the game's transparent `content/ui/frontend/title.png`. At the user's request, the subtitle “A Persistent World MMORPG” is cropped off using the same rectangle as `apps/launcher/chrome.py`: left 61, top 0, width 1610, height 771. The crop is resized to 640px wide and exported as lossless WebP with transparency preserved. The original game asset is unchanged.

The exploration icon remains a code-native compass SVG. Fonts (Cinzel and Crimson Text) are self-hosted through Fontsource; their license files remain with their npm packages.

## Dominion faction crest

Created with the built-in image generation tool at the user's request. The full-resolution transparent master is `assets/dominion-crest.png`; the lossless web export is `public/ui/dominion-crest.webp`, used beside Dominion on the races page. Crimson, gold and the four-bladed crown are proposed website visual design, not previously established heraldry from the lore. The four civilizations and trial-selected High Ruler are grounded in the World Bible.

Generation prompt:

> Use case: logo-brand. Create one original Dominion faction crest for Theia Online, a high-fantasy MMORPG. This is a proposed visual identity for an alliance of four distinct civilizations (Orcs, Halflings, Vaelari elves and Vorrath trolls) whose High Ruler is chosen through trials. The emblem should express strength, ambition and unity, not evil. Asset: standalone polished game UI heraldic insignia on a genuinely transparent background. Front-facing, strictly symmetrical, tall shield silhouette with angular shoulders and pointed base. Deep wine-crimson enamel inset, rich bevelled antique gold rim, subtle dark iron recesses. At its centre a bold original gold sigil: four ascending blade-like facets forming a unified crown around one small glowing amber diamond. Keep this central symbol simple and instantly readable at 60 pixels high. Match the premium illustrated fantasy-game UI style of a navy and gold compass shield: dimensional gold highlights, crisp clean edges, richly shaded metal, restrained ornament, no excessive filigree. The crest fills most of a square canvas, fully visible with a small clear margin. No lettering, no words, no ribbons, no skulls, no animals, no background, no floor, no cast shadow outside the crest, no watermark. Only the complete isolated crimson and gold Dominion shield.

## Races page High City backgrounds

Generated with the built-in image generation tool on 23 November 2026. Each panorama is 2172 × 724 (3:1). Full-resolution masters: `assets/covenant-high-city.png` and `assets/dominion-high-city.png`. Browser exports: `public/images/covenant-high-city.webp` and `public/images/dominion-high-city.webp` (WebP quality 85).

The races page gives each faction a full-width section. CSS masks fade each image in at the top and out at the bottom without fading text or crests. The mobile layout retains a city panorama above stacked race descriptions.

Lore sources in the adjacent `theia-mmo` checkout: `docs/story/Theia/Lore/Institutions/Covenant.md`, `Dominion.md`, `docs/story/THEIA_WORLD_BIBLE.md` sections 6–7 and 13, and `docs/story/THEIA_INTERWOVEN_CHRONICLE.md` alliance formation passages. Covenant's High Ruler governs from a multicultural coastal metropolis; Dominion's trial-selected High Ruler governs from a multicultural highland capital. These alliance capitals are distinct from the individual peoples' capitals. Architecture, lighting and colours are illustrative interpretations, not approved city plans or new canonical landmarks.

### Covenant generation prompt

> Use case: stylized-concept. Asset: text-free panoramic background for one full-width, half-page faction section on the Theia Online races website. Generate one image at a wide 3:1 landscape aspect ratio, ideally 3072x1024. Premium painterly epic-fantasy game environment concept art, detailed believable inhabited architecture, luminous atmospheric depth, sophisticated navy shadows and warm golden highlights. Elevated wide establishing view. Make the city skyline most legible in the upper-middle band; leave the lower third as quieter, darker foreground terraces and atmospheric shadow for HTML race descriptions. Keep focal architecture within the middle 70 percent for responsive crops, with scenery extending fully to both edges. Top and bottom must be low contrast, suitable for subsequent CSS fades. Do not bake in a black border or vignette. No text, lettering, interface, crests, logos, watermark, collage, split screen, or giant foreground portraits. This is a single unified city environment, not a screenshot of a website. Subject: Covenant's High Ruler's capital, a great multicultural COASTAL metropolis belonging to Humans, Dwarves, Aelari woodland elves and Korrath highland trolls. This is the alliance capital, distinct from the inland human racial capital. Depict a sweeping sheltered sea harbour and a dense grand city rising above it, with elegant human royal towers, masterfully engineered dwarven stone bridges and seawalls, living green terraces and graceful Aelari architecture, and monumental ancient-looking Korrath stone halls suggesting chronicles and scholarship. These architectural details are visual interpretations of their cultures, not named canonical landmarks. A dignified royal citadel crowns the city without dwarfing the thriving districts. Small distant citizens and sailing vessels provide scale. Cool azure sea and slate-blue roofs, pale stone, lush restrained greens, warm late-afternoon light through ocean haze. Welcoming grandeur and enduring traditions, not an empty fortress. No other faction or invading army.

### Dominion generation prompt

> Use case: stylized-concept. Asset: text-free panoramic background for one full-width, half-page faction section on the Theia Online races website. Generate one image at a wide 3:1 landscape aspect ratio, ideally 3072x1024. Premium painterly epic-fantasy game environment concept art, detailed believable inhabited architecture, luminous atmospheric depth, sophisticated navy shadows and warm golden highlights. Elevated wide establishing view. Make the city skyline most legible in the upper-middle band; leave the lower third as quieter, darker foreground terraces and atmospheric shadow for HTML race descriptions. Keep focal architecture within the middle 70 percent for responsive crops, with scenery extending fully to both edges. Top and bottom must be low contrast, suitable for subsequent CSS fades. Do not bake in a black border or vignette. No text, lettering, interface, crests, logos, watermark, collage, split screen, or giant foreground portraits. This is a single unified city environment, not a screenshot of a website. Subject: Dominion's High Ruler's capital, a HUGE MULTICULTURAL HIGHLAND metropolis belonging to Orcs, Halflings, Vaelari elves and Vorrath trolls. This is the alliance capital, not the orc grassland capital, Vaelari mountain-lake city, or Vorrath storm-coast city. Depict an immense thriving terraced city set across rugged highland ridges with mountain valleys and distant peaks. Monumental sophisticated orc clan halls and strong defensive stonework, ingenious halfling-built bridges and civic mechanisms, slender elegant Vaelari arcane scholarly towers with very restrained magical light, and soaring Vorrath sacred architecture coexist in a single coherent city. A great civic assembly terrace suggests leadership selected by trials among champions of all four peoples; no fight is happening. These architectural details are concept interpretations rather than named canonical landmarks. Small distant citizens provide scale. Slate stone, bronze details, restrained wine-crimson banners with no symbols, cool violet-blue mountain haze and amber evening sunlight. Proud, cultivated, ambitious and alive; not evil, not a monstrous wasteland, no skulls, lava, infernal spikes or primitive huts. No sea or harbour, no other faction or invading army.

## Race character samples

Eight head-and-shoulders portraits were created with the built-in image generation tool on 23 November 2026 and added to the race boxes. The final selection has six male characters and two female characters (Halfling and Aelari), with varied head angles, expressions and gazes. The Human is a male royal scout. The female Halfling retains broader outward-set ears, a button nose and compact fantasy facial proportions, with narrowed eyes, a lowered brow and a menacing smirk, as requested.

Full-resolution transparent PNG masters are saved in `assets/races/`; matching 640 × 640 alpha-preserving WebP exports (quality 88) are in `public/images/races/`. Filenames: `human`, `dwarf`, `aelari`, `korrath`, `orc`, `halfling`, `vaelari`, and `vorrath`. Exact generation prompts and the Halfling revision prompt are recorded in `assets/races/prompts.json`. CSS fades the portraits' lower edges into their cards.

Culture and clothing direction use the eight `docs/story/Theia/Lore/Peoples/` pages and World Bible cultural traditions in the adjacent `theia-mmo` checkout. These unnamed characters are illustrative samples: facial anatomy, skin tones and costumes are concept design, not newly established racial canon or promised character customization options.

## World page illustrated map

The user supplied `Theia_Post_Sundering_Terrace_Valley_v2 (1).png` as the geography reference. The built-in image generation tool restyled it as a dark-ocean relief map. At the user's direction, the detached top-centre and bottom-centre expansion continents are omitted entirely, and the central land is completely concealed by a swirling dark shroud. The two main continents retain their reference arrangement and terrain identities. This remains illustrative geography rather than a finalized playable map.

The final master is `assets/world-map-shrouded.png` (1254 × 1254); the WebP quality-88 export is `public/images/world-map-shrouded.webp`. Only the final shrouded map is packaged for the website. The World page uses a full-width background with CSS fades at its top and bottom. The description sits directly below the title, and the four story panels overlay the map with dark translucent surfaces for readability. On desktop, the map fills the World section using centred cover sizing: excess top and bottom artwork is cropped on ultrawide displays, while the fades follow the visible section edges. The section clips overflow so artwork cannot enlarge the document or spill below the footer. Mobile keeps the complete map width behind the stacked content.

### Map generation prompt

> Use case: stylized-concept / map style-transfer. INPUT IMAGE is the user's Theia post-Sundering world map, an authoritative reference for the visible coastline silhouettes and relative arrangement. Produce a polished TEXT-FREE fantasy atlas painting for a full-page website background, square 1536x1536 composition. CRITICAL GEOGRAPHY CHANGE: completely REMOVE the detached snowy continent at the TOP CENTRE and the detached sandy continent at the BOTTOM CENTRE. Those are unreleased expansion landmasses and MUST NOT appear at all, not even as shadows, silhouettes, outlines, submerged land, clouds shaped like land, insets or decorative islands. Fill both vacated regions with uninterrupted dark ocean. KEEP ONLY the large WESTERN continent on the left, large EASTERN continent on the right and SMALL CENTRAL GREEN ISLAND between them. Preserve the recognizable shapes, coastlines, orientation, positions relative to one another and terrain identities of these three retained landmasses and their small coastal islets. Do not replace the large continents with unrelated shapes or invent additional offshore continents. Preserve west's northwestern rugged highlands, central mountain spine, lower human plains and southern woodland; east's northern mountain-lake region, central grasslands, lower terraced valleys and southeastern storm coast. Central island remains green and rocky. This is a stylization of the retained map, not a new geography. REMOVE every label, word, red dot, star marker, footer strip, title and legend. ART DIRECTION: richly hand-painted high-fantasy relief cartography viewed from almost directly overhead, sculpted mountain ridges, miniature dense forest canopies, subtle river valleys and terraced foothills, exquisite naturalistic geographic detail but painterly rather than satellite photo. Deep midnight-teal and navy ocean blending into the website colour #031725; subtle ocean currents and gentle cloud wisps only over water; muted jade forests, slate mountains with restrained silver snow highlights, antique-gold sunlit plains and coast edges. NO parchment, paper, sepia sheet, frame, compass rose, grid, labels, roads-as-symbols, buildings-as-icons, glow effects or UI. COMPOSITION: retained western and eastern continents side by side, both fully visible, with the little island in the sea gap between them. Their entire group occupies the middle 84 percent of width and middle 60 percent of height, with generous uninterrupted deep ocean above and below for real website headings and content. Retain undistorted continent proportions: add ocean to make the square canvas rather than stretching the reference. Top and bottom end in calm dark navy ocean suitable for CSS fades. Cinematic quiet atmosphere, fine illustrated map detail, no text anywhere. Opaque background.

### Central shroud edit prompt

> Edit ONLY the small central green island and its immediately surrounding water in this square fantasy map. Hide the entire central island completely beneath an atmospheric SHROUD OF SWIRLING DARKNESS: dense layered charcoal, midnight-blue and near-black cloud tendrils spiralling around a concealed core, with very subtle desaturated violet depth, an ominous irregular storm-like veil. No visible green island, shoreline, mountain or terrain may show through the shroud. Make the darkness visible against the dark sea with fine cool-grey mist rims and spiral movement, not a flat black circle. Its footprint should be roughly 1.4 times the current small island's width and height, confined to the central sea gap. Do not overlap or obscure the large western or eastern continents. Not a bright portal, no neon, no glowing eye, face, tentacles, fiery vortex, lightning bolts or literal hole in the planet. Preserve the painterly high-fantasy relief-map style, both large continents' coastlines, mountains, forests, rivers and positions EXACTLY, the square composition, the dark ocean, and the absence of any top-centre or bottom-centre expansion continents. Those northern and southern areas remain empty ocean. No text or labels, no UI, no borders. Opaque background.

## Story chapter backgrounds

Four distinct 3:1 panoramas were generated with the built-in image generation tool on 23 November 2026 for the Story page: `age-of-wonders` (a flourishing archive), `world-changed` (weathered ruins), `anchor-mystery` (an unfamiliar small mechanism), and `heartlands` (a working rural village). Full-resolution PNGs are in `assets/story/`; quality-86 WebP exports are in `public/images/story/`. Exact prompts are saved in `assets/story/prompts.json`.

Each chapter is a full-width section with a separate background layer, top/bottom opacity masks and shading behind its expanded paragraph. Text alternates sides on desktop and stays readable over stronger shading on small screens. The introduction retains the existing `story.webp` artwork with matching fades. Background layers stay within section bounds at ultrawide sizes.

Artwork and expanded public copy draw on World Bible sections 4–5 and the Human Heartlands settlement register in the adjacent game checkout. The archive, ruins, mechanism and settlement layouts are visual interpretations; the mechanism is not a depiction of the First Anchor. No hidden-order identities or campaign endings are disclosed.

## News article panoramas

All news articles use full-width artwork with top and bottom fades, a height capped at 640px for ultrawide displays, and mobile cropping. The Anchor spotlight reuses `public/images/story/anchor-mystery.webp`.

The Development Update and A World Worth Sharing illustrations were replaced with 2172 × 724 panoramas generated using the built-in image generation tool on 23 November 2026. Originals are `assets/news/development.png` and `assets/news/community.png`; quality-88 WebP exports replace `public/images/news-development.webp` and `public/images/news-community.webp`, including their shared news-card images. Exact prompts are recorded in `assets/news/prompts.json`. These scenes are illustrative world concept art, not game screenshots.

## Alliance map concept artwork

`assets/world-map-alliances.png` is a separate 1254 × 1254 presentation copy of the shrouded world map, created with the built-in image generation tool. It places the Covenant crest and name on the western continent, the Dominion crest and name on the eastern continent, the Theia Online logo at the top and The Shroud label below the central darkness. The central island remains concealed and northern/southern expansion continents remain absent. The original World page background is retained.

The Media gallery uses `public/images/world-map-alliances.webp` (quality 90), displaying the whole square composition with a link to the full image. Both edit prompts are stored in `assets/world-map-alliances-prompt.txt`. Inputs were `assets/world-map-shrouded.png`, `public/ui/crest.png`, `assets/dominion-crest.png` and `public/ui/theia-logo.webp`.

## Gameplay background and feature icons

`assets/gameplay-background.png` is a 1536 × 1024 illustration for Play Your Way, exported at quality 88 to `public/images/gameplay-background.webp`. The final art style follows the user-supplied Covenant city reference (`assets/covenant-high-city.png`), with natural shadows and no baked-in text shading. The page applies top and bottom fades and separate shading for readable text. The final built-in image generation prompt is saved in `assets/gameplay-background-prompt.txt`.

Eight matching gold-and-navy transparent icons were generated with the built-in image generation tool. Original PNGs and exact prompts are in `assets/icons/`; 256px WebP exports preserving transparency are in `public/ui/icons/`. Gameplay uses `combat`, `crafting`, `curiosity` and `together`; the homepage pillars use `explore`, `quest`, `choose` and `progress`. Their shared style uses bold bevelled gold shapes with navy recesses, designed to remain readable at small display sizes.

## World map style pass

The World page now uses `public/images/world-map-painterly.webp`, a quality-88 export of the 1254 × 1254 `assets/world-map-painterly.png`. Generated with the built-in image tool using the original shrouded map as the geography reference and the Covenant city illustration as the style reference, this version adds finer painterly terrain and water detail. The central shroud remains opaque and the northern/southern expansion continents remain absent. Existing top/bottom fades and centred ultrawide cropping are retained in CSS. The original map and the separate labelled Media concept artwork are retained. Exact edit instructions are in `assets/world-map-painterly-prompt.txt`.

## Homepage artwork refresh

The homepage uses seven new painterly illustrations in `public/images/home/`: `hero`, `world`, `races`, `combat`, `crafting`, `community` and `mountains`. Full-resolution originals and exact prompts are stored in `assets/home/`. All were generated with the built-in image tool using the earlier homepage images for their subject/composition and the approved Covenant city illustration for style. The four feature cards use 800 × 600 quality-88 WebP exports; the landscape backgrounds retain their generated resolution at quality 88.

The homepage Story section reuses `public/images/story/anchor-mystery.webp`. The recently refreshed news images, gold-and-navy pillar icons and Theia logo remain in use. The new hero is also the homepage social-sharing image and preload target. Older shared art remains available for other pages. Existing responsive layouts and CSS shading remain separate from the new artwork.

All project artwork and brand assets retain their original ownership. The repository does not grant a blanket third-party reuse license.


## Covenant realm R16 development update · 17 December 2026

`public/images/news/covenant-realm-r16-map.png` is an unmodified 2000 × 2000 PNG exported for the game map, copied from `theia-mmo` commit `ffbb85fe3bc6b609994911f93208b7cb70c7d46b`, path `release/theia/zone-map/overview.png` (identical Git blob `dce4e8bf418aae58f79e743c666db2430d3098e3`). It is release content, not an AI reconstruction or a live gameplay screenshot. The existing Sidekick race lineup (4 December) is reused and dated in its caption; the cover is existing concept art.
