# Public development roadmap

The static Astro roadmap uses 12 initial spoiler-free Markdown cards in src/content/roadmap. The board is at /roadmap/ and each published task has a stable route at /roadmap/<file-id>/. No database or custom API is required. Giscus comments are enabled on task detail pages and a separate public /discussions/ page.

## Maintenance

- Edit a card's title, description, category, status, priority, dependencies or body. Status accepts planned, in-progress, validation or completed.
- Priority accepts unassigned, low, medium or high. Initial priorities are unassigned; initial statuses are proposed.
- Set draft: true to hide a card and its route. New cards default to drafts. Keep task file IDs stable.
- References must resolve to existing card IDs without cycles. Published pages only link to published prerequisites.
- Run npm run check and npm run build; the pull request workflow also checks the roadmap layout and filtering.
- Giscus uses the public code-studio-au/theia-community Discussions repository, its Announcements category for roadmap cards and General category for the site-wide conversation, strict pathname matching and a lazy-loading transparent dark theme. Keep published task URLs stable to preserve their discussions. Visitors may read anonymously and authenticate with GitHub to post. The first comment or reaction creates the discussion; moderate it in GitHub Discussions. Do not expose internal story details or mix private tester feedback into this repository.
- The build checks the embed configuration without relying on live Giscus. After deployment, verify the widget loads on two task pages and the public discussions page. No test comments are posted automatically.
- The roadmap is distinct from the Alpha/Beta milestone progress tracker. Planned features are not automatically Alpha release gates.
