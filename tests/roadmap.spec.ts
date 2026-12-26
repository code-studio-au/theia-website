import { test, expect } from '@playwright/test';
import { readdir, readFile } from 'node:fs/promises';

test('public roadmap renders published cards, category filtering, responsive layout and task routes', async ({ page, request }) => {
  // Keep CI independent of a real community discussion and third-party network.
  await page.route('https://giscus.app/**', route => route.abort());
  const files = (await readdir('src/content/roadmap')).filter(file => file.endsWith('.md'));
  let published = 0;
  for (const file of files) {
    const source = await readFile('src/content/roadmap/' + file, 'utf8');
    const path = 'roadmap/' + file.replace(/\.md$/, '') + '/';
    const draft = !/^draft: false$/m.test(source);
    const response = await request.get(path);
    expect(response.status(), path).toBe(draft ? 404 : 200);
    if (!draft) {
      published++;
      const html = await response.text();
      for (const marker of [
        'https://giscus.app/client.js',
        'data-repo="code-studio-au/theia-community"',
        'data-repo-id="R_kgDOWi8oeg"',
        'data-category-id="DIC_kwDOWi8oes4DOclI"',
        'data-mapping="pathname"',
        'data-strict="1"',
        'data-loading="lazy"',
      ]) expect(html, path).toContain(marker);
    }
  }
  for (const width of [1440, 1024, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./roadmap/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { name: 'Development Roadmap', exact: true })).toBeVisible();
    await expect(page.locator('.roadmap-column')).toHaveCount(4);
    await expect(page.locator('.roadmap-card')).toHaveCount(published);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const filter = page.getByLabel('Category');
    if (await page.locator('.roadmap-card[data-category="Combat & Classes"]').count()) {
      await filter.selectOption('Combat & Classes');
      const visible = page.locator('.roadmap-card:visible');
      expect(await visible.count()).toBeGreaterThan(0);
      expect(await visible.evaluateAll(cards => cards.every(card => card.getAttribute('data-category') === 'Combat & Classes'))).toBe(true);
      await filter.selectOption('');
      await expect(page.locator('.roadmap-card:visible')).toHaveCount(published);
    }
  }
  const discussionResponse = await request.get('discussions/');
  expect(discussionResponse.status()).toBe(200);
  const discussionHtml = await discussionResponse.text();
  expect(discussionHtml).toContain('data-category="General"');
  expect(discussionHtml).toContain('data-category-id="DIC_kwDOWi8oes4DOclJ"');
  expect(discussionHtml).not.toContain('DIC_kwDOWi8oes4DOclI');
  await page.goto('./discussions/');
  await expect(page.getByRole('heading', { name: 'Community Discussions' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'General discussion' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Browse all discussions' })).toHaveAttribute('href', 'https://github.com/code-studio-au/theia-community/discussions');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.goto('./roadmap/');
  if (published) {
    const first = page.locator('.roadmap-card a').first();
    const href = await first.getAttribute('href');
    await first.click();
    expect(new URL(page.url()).pathname).toBe(href);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Community discussion' })).toBeVisible();
    await expect(page.locator('script[src="https://giscus.app/client.js"]')).toHaveCount(1);
    await page.getByRole('link', { name: 'Return to the roadmap' }).click();
    await expect(page.locator('.roadmap-card')).toHaveCount(published);
  }
});
