import { test, expect } from '@playwright/test';

test('development progress switches independent tabs on desktop and mobile', async ({ page }) => {
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('./progress/');
    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    const narrative = page.getByRole('tab', { name: 'Narrative & Lore' });
    const implementation = page.getByRole('tab', { name: 'Implementation' });
    const narrativePanel = page.locator('#panel-narrative');
    const implementationPanel = page.locator('#panel-implementation');
    await expect(narrative).toHaveAttribute('aria-selected', 'true');
    await expect(narrativePanel).toBeVisible();
    await expect(implementationPanel).toBeHidden();
    await expect(narrativePanel.locator('.gate-chart')).toHaveCount(7);
    await expect(narrativePanel.locator('.gate-label').first()).toHaveText('67% towards Alpha (provisional)');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `narrative ${width}px`).toBe(true);
    await implementation.click();
    await expect(implementation).toHaveAttribute('aria-selected', 'true');
    await expect(implementationPanel).toBeVisible();
    await expect(narrativePanel).toBeHidden();
    await expect(implementationPanel.locator('.gate-chart')).toHaveCount(8);
    await expect(implementationPanel.locator('.gate-label').first()).toHaveText('57% towards Alpha (provisional)');
    await expect(implementationPanel.locator('.gate-axis').first().locator('span')).toHaveText(['Start','Alpha','Beta','Release']);
    await expect(implementationPanel.locator('.coverage-count')).toContainText('8%');
    await expect(implementationPanel.locator('.coverage-count')).toContainText('2 of 24');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `implementation ${width}px`).toBe(true);
    await implementation.press('ArrowLeft');
    await expect(narrative).toBeFocused();
    await expect(narrativePanel).toBeVisible();
  }
});
