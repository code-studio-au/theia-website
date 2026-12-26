# Public development roadmap — draft content

This branch stages 12 initial, spoiler-free Markdown task cards only. The existing Astro static site and published progress tracker are unchanged. No route, navigation link, production content collection or Giscus configuration is installed. All cards have `draft: true` pending review. The overall project phase is pre-Alpha / Alpha Validation; these roadmap cards are not all Alpha release gates.

## Proposed integration

- Add an Astro content collection named `roadmap` in `src/content.config.ts`, mirroring the existing news collection pattern, loading `src/content/roadmap/**/*.md`.
- Suggested fields: title, description, category, status (planned, in-progress, validation, completed), priority (unassigned, low, medium, high), dependencies (stable file IDs), draft.
- Validate unique IDs, existing dependency references and acyclic dependencies. Do not render draft cards or draft detail routes publicly. Use `/roadmap/` for a board and `/roadmap/<id>/` for stable task detail pages.
- Keep the board static and read-only for visitors. Changing card status means changing Markdown and rebuilding the website. No database or custom API is required.
- Giscus is optional and not yet configured. Add comments later to published task detail pages using stable mapping, after the public Discussions repository and category have been configured. Do not add placeholder repository IDs or expose internal story details.
- Before publication, review titles and status with the creator, assign priorities if needed, and run the site's normal Astro checks and build. Keep the existing progress tracker distinct from the roadmap.

## Dependency notes

The Covenant scale decision precedes the Dominion landmass and terrain work. Class definition informs ability expansion and companion design. The day/night card is a decision to evaluate, not a commitment to implement. Dependencies and statuses are draft proposals; no unapproved feature is represented as completed.

## Cards

- [Validate Covenant landmass scale](../src/content/roadmap/covenant-landmass-scale.md) — validation
- [Develop the Dominion landmass](../src/content/roadmap/dominion-landmass.md) — planned
- [Develop Dominion terrain and zone layout](../src/content/roadmap/dominion-terrain-and-zones.md) — planned
- [Define playable classes and skills](../src/content/roadmap/class-system.md) — planned
- [Expand combat and magic abilities](../src/content/roadmap/combat-and-magic-abilities.md) — planned
- [Introduce auras, buffs and debuffs](../src/content/roadmap/auras-buffs-debuffs.md) — planned
- [Develop minions and pets](../src/content/roadmap/summons-and-pets.md) — planned
- [Design and prototype rideable mounts](../src/content/roadmap/rideable-mounts.md) — planned
- [Design explorable underground environments](../src/content/roadmap/underground-exploration.md) — planned
- [Place environmental particle effects zone by zone](../src/content/roadmap/environmental-particle-placement.md) — planned
- [Develop sky rendering](../src/content/roadmap/sky-rendering.md) — planned
- [Evaluate a day–night cycle](../src/content/roadmap/day-night-cycle.md) — planned
