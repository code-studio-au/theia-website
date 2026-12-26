# Public development roadmap

The static Astro roadmap uses 12 initial spoiler-free Markdown cards in src/content/roadmap. The board is at /roadmap/ and each published task has a stable route at /roadmap/<file-id>/. No database, custom API, or Giscus configuration is required.

## Maintenance

- Edit a card's title, description, category, status, priority, dependencies or body. Status accepts planned, in-progress, validation or completed.
- Priority accepts unassigned, low, medium or high. Initial priorities are unassigned; initial statuses are proposed.
- Set draft: true to hide a card and its route. New cards default to drafts. Keep task file IDs stable.
- References must resolve to existing card IDs without cycles. Published pages only link to published prerequisites.
- Run npm run check and npm run build; the pull request workflow also checks the roadmap layout and filtering.
- Giscus can be added to task detail pages later, after setting up GitHub Discussions and selecting a stable mapping. Do not expose internal story details.
- The roadmap is distinct from the Alpha/Beta milestone progress tracker. Planned features are not automatically Alpha release gates.
