import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://theiaonline.com',
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  redirects: { '/news/2026-12-31-multiplayer-testing/': '/news/2027-01-01-r17l-live/' },
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
