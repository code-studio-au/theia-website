import { test, expect } from '@playwright/test';
import implementationData from '../src/data/implementation-progress.json' with { type: 'json' };
import milestones from '../src/data/milestone-progress.json' with { type: 'json' };
import criteria from '../docs/MILESTONE_CRITERIA.json' with { type: 'json' };

function verifyAlphaEvidence() {
  for (const [snapshot, group] of [
    [milestones.narrative, criteria.categories['Narrative & Lore']],
    [milestones.implementation, criteria.categories.Implementation],
  ] as const) {
    expect(Object.keys(snapshot).sort()).toEqual(Object.keys(group).sort());
    for (const [name, entry] of Object.entries(group)) {
      const gate = Object.entries(snapshot).find(([key]) => key === name)![1];
      if (gate.gateIndex !== 0 || gate.completedGates !== 0) continue;
      const evidenced = entry.alpha.filter(check => check.documented).length;
      expect(gate.evidenced, name).toBe(evidenced);
      expect(gate.total, name).toBe(entry.alpha.length);
      expect(gate.percentage, name).toBe(Math.round(100 * evidenced / entry.alpha.length));
    }
  }
}

test('development progress switches independent tabs on desktop and mobile', async ({ page }) => {
  await test.step('Verify provisional Alpha bars against the milestone criteria', verifyAlphaEvidence);
  const population = implementationData.metrics.find(metric => metric.label === 'World population')!;
  expect(population).toMatchObject({ done: 6, total: 24 });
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
    const coverage = implementationPanel.locator('.metric').filter({ hasText: 'World population' }).locator('.coverage-count');
    await expect(coverage).toContainText(Math.round(100 * population.done! / population.total!) + '%');
    await expect(coverage).toContainText('6 of 24 homeland settings have a populated test hub');
    await expect(implementationPanel).toContainText('212 residents with dialogue');
    await expect(implementationPanel).toContainText('32 journal quests in the playtest');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `implementation ${width}px`).toBe(true);
    await implementation.press('ArrowLeft');
    await expect(narrative).toBeFocused();
    await expect(narrativePanel).toBeVisible();
  }
});
