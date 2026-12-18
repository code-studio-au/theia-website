import { test, expect } from '@playwright/test';
import narrativeData from '../src/data/story-progress.json' with { type: 'json' };
import implementationData from '../src/data/implementation-progress.json' with { type: 'json' };
import milestones from '../src/data/milestone-progress.json' with { type: 'json' };
import playtest from '../src/data/playtest-progress.json' with { type: 'json' };
import { playtestSnapshot } from '../src/lib/playtest.mjs';
import { acceptanceScore, type Review } from '../src/lib/milestone-coverage';
import criteria from '../docs/MILESTONE_CRITERIA.json' with { type: 'json' };

function verifyAlphaEvidence() {
  for (const [snapshot, group] of [
    [milestones.narrative, criteria.categories['Narrative & Lore']],
    [milestones.implementation, criteria.categories.Implementation],
  ] as const) {
    expect(Object.keys(snapshot).sort()).toEqual(Object.keys(group).sort());
    for (const [name, entry] of Object.entries(group)) {
      const gate = Object.entries(snapshot).find(([key]) => key === name)![1];
      const evidenced = entry.alpha.filter(check => check.documented).length;
      expect(gate.checks.Alpha, name).toEqual({ evidenced, total: entry.alpha.length });
      expect(gate.checks.Beta, name).toBeNull();
      expect(gate.checks.Release, name).toBeNull();
      const accepted = snapshot === milestones.narrative && ['Shared campaign', 'Zone design'].includes(name);
      expect(gate.completedGates, name).toBe(accepted ? 1 : 0);
      if (accepted) expect(evidenced).toBe(entry.alpha.length);
    }
  }
}

test('playtest snapshot accepts partial results and rejects private data and invalid counts', () => {
  expect(playtestSnapshot.parse(playtest)).toEqual(playtest);
  const partial = {
    ...playtest,
    quests: { done: 7, total: 10 },
    objectives: { done: 11, total: 14 },
    restarts: { done: 0, total: 2 },
  };
  expect(playtestSnapshot.parse(partial)).toEqual(partial);
  for (const change of [
    { characters: [] },
    { quests: { ...partial.quests, titles: [] } },
    { schema: 2 },
    { tested: '2026-02-29' },
    { catalogueSha256: 'missing' },
    { quests: { done: 11, total: 10 } },
    { objectives: { done: 3, total: 14 } },
    { objectives: { done: 7.5, total: 14 } },
    { restarts: { done: 0, total: 0 } },
  ]) {
    expect(playtestSnapshot.safeParse({ ...partial, ...change }).success).toBe(false);
  }
});

test('later reviews distinguish unassessed, measured and accepted milestones', () => {
  expect(acceptanceScore(null, false)).toBeNull();
  expect(acceptanceScore({ evidenced: 0, total: 4 }, false)?.value).toBe(0);
  expect(acceptanceScore({ evidenced: 2, total: 5 }, false)?.value).toBe(40);
  expect(acceptanceScore({ evidenced: 5, total: 5 }, false)?.detail).toContain('provisional');
  expect(acceptanceScore(null, true)?.count).toBe('Accepted');
  expect(() => acceptanceScore({ evidenced: 6, total: 5 }, false)).toThrow(/Invalid progress/);
  expect(() => acceptanceScore({ evidenced: 0, total: 0 }, false)).toThrow(/Invalid progress/);
});

test('local checks are separate from the recorded acceptance checklist', () => {
  expect(implementationData.metrics.map(({ coverage }) => [coverage.done, coverage.total])).toEqual([
    [4, 4], [36, 36], [44, 44], [19, 19], [11, 11], [9, 9], [1, 2], [192, 192],
  ]);
  const proposals = implementationData.metrics.filter(metric => metric.coverage.pendingChecks);
  expect(proposals).toHaveLength(0);
  expect(milestones.implementation['World population'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.implementation['Zone editor & authoring'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.implementation['Combat & character systems'].checks.Alpha.evidenced).toBe(5);
  for (const label of ['NPCs & dialogue', 'Quest engine & content'] as const) {
    expect(milestones.implementation[label].checks.Alpha).toEqual({ evidenced: 6, total: 7 });
    expect(acceptanceScore(milestones.implementation[label].checks.Alpha, false)?.value).toBe(86);
  }
  expect(milestones.narrative['Named quest NPC development'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.narrative['Racial campaigns'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.narrative['Homeland quest authoring'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.narrative['World history & lore'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.narrative['Homeland dialogue authoring'].checks.Alpha.evidenced).toBe(5);
  expect(milestones.narrative['Zone design'].checks.Alpha.evidenced).toBe(6);
  expect(milestones.narrative['Shared campaign'].checks.Alpha.evidenced).toBe(6);
});

// Independent counts keep the Alpha slice, later campaign inventory and released jobs separate.
const coverageCounts: Record<string, ([number, number] | null)[]> = {
  'World history & lore': [[13, 13], [13, 13], [13, 13]],
  'Racial campaigns': [[1, 1], [8, 8], [8, 8]],
  'Homeland quest authoring': [[34, 34], [369, 369], [369, 369]],
  'Named quest NPC development': [[15, 15], [35, 110], [35, 110]],
  'Homeland dialogue authoring': [[34, 34], [369, 369], [369, 369]],
  'Zone design': [[3, 3], [24, 24], [24, 24]],
  'Shared campaign': [[2, 2], [26, 26], [119, 119]],
  'World population': [[4, 4], [12, 24], [12, 24]],
  'Quest engine & content': [[36, 36], [150, 497], [150, 590]],
  'NPCs & dialogue': [[44, 44], [296, 738], [296, 738]],
  'Combat & character systems': [[19, 19], [19, 39], [19, 79]],
  'Multiplayer & persistence': [[11, 11], [150, 497], [150, 590]],
  'Zone editor & authoring': [[9, 9], [12, 24], [12, 24]],
  'Client, interface & launcher': [[1, 2], null, null],
  'Playtesting & release readiness': [[192, 192], [150, 497], [150, 590]],
};

test('each coverage and acceptance bar shows Alpha, Beta and Release independently', async ({ page }) => {
  await page.goto('./progress/#panel-implementation');
  await expect(page.locator('#panel-implementation')).toBeVisible();
  for (const tab of ['implementation', 'narrative'] as const) {
    await page.locator('#tab-' + tab).click();
    const panel = page.locator('#panel-' + tab);
    await expect(panel).not.toContainText('%');
    const metrics = tab === 'narrative' ? narrativeData.metrics : implementationData.metrics;
    const snapshot: Record<string, Review> = milestones[tab];
    for (const metric of metrics) {
      const group = panel.getByRole('group', { name: metric.label, exact: true });
      const alpha = snapshot[metric.label].checks.Alpha!;
      const card = panel.locator('.metric').filter({ has: page.getByRole('heading', { name: metric.label, exact: true }) });
      await expect(card.locator('.scope')).toHaveCount(0);
      await expect(group.locator('table + details > summary')).toHaveText('Milestone details');
      await expect(card.locator('p:visible')).toHaveCount(0);
      const checklist = tab === 'narrative' ? criteria.categories['Narrative & Lore'] : criteria.categories.Implementation;
      const entry = Object.entries(checklist).find(([key]) => key === metric.label)![1];
      const outstanding = entry.alpha.filter(item => !item.documented).map(item => item.requirement);
      await expect(group.locator('details li')).toHaveText(outstanding);
      if ('coverage' in metric) await expect(group.locator('details')).toContainText(metric.coverage.detail);
      const table = group.getByRole('table', { name: metric.label + ' milestones' });
      await expect(table.getByRole('columnheader')).toHaveText(['Alpha', 'Beta', 'Release']);
      await expect(table.getByRole('rowheader').locator('strong')).toHaveText(['Coverage', 'Acceptance']);
      if ('coverage' in metric) await expect(table.locator('.subject')).toHaveText(metric.coverage.subject);
      for (const kind of ['coverage', 'acceptance']) {
        const bar = table.locator('.' + kind);
        for (const [i, stage] of milestones.gates.entries()) {
          const segment = bar.locator('.gate-segment').nth(i);
          const progress = segment.getByRole('progressbar');
          if (kind === 'acceptance' && i < snapshot[metric.label].completedGates) {
            await expect(segment.locator('.fraction')).toHaveText('Accepted');
            await expect(progress).toHaveAttribute('value', '100');
            await expect(progress).toHaveAttribute('aria-valuetext', 'Criteria met');
            continue;
          }
          const pair = kind === 'coverage' ? coverageCounts[metric.label][i]
            : i === 0 ? [alpha.evidenced, alpha.total] : null;
          if (pair === null) {
            await expect(segment.locator('.unscored-track')).toBeVisible();
            await expect(segment.locator('.fraction')).toHaveText('Pending');
            await expect(progress).toHaveCount(0);
            continue;
          }
          const [done, total] = pair;
          const percent = Math.round(100 * done / total);
          await expect(segment.locator('.fraction')).toContainText(`${done} of ${total}`);
          await expect(progress).toHaveAccessibleName(`${metric.label} · ${stage} ${kind}`);
          await expect(progress).toHaveAttribute('value', String(percent));
          await expect(progress).toHaveAttribute('aria-valuetext', new RegExp(`^${done} of ${total} `));
        }
      }
      await expect(group.locator('.acceptance .measure-heading')).toHaveText('Acceptance');
      if ('coverage' in metric && metric.coverage.pendingChecks) {
        const actual = group.locator('.acceptance .gate-segment').first();
        await expect(group.locator('.proposed-fill')).toHaveCount(1);
        await expect(actual.locator('.proposed-fill')).toBeVisible();
        await expect(actual.getByRole('progressbar')).toHaveAttribute('aria-valuetext', /1 proposed check$/);
      } else {
        await expect(group.locator('.proposed-fill')).toHaveCount(0);
      }
    }
  }
});

test('development progress switches independent tabs on desktop and mobile', async ({ page }) => {
  await test.step('Verify provisional Alpha bars against the milestone criteria', verifyAlphaEvidence);
  for (const width of [1440, 1280, 1024, 768, 390, 360, 320]) {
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
    await expect(narrativePanel.locator('.review')).toContainText('37 of 42 checks have evidence. 2 of 7 categories accepted.');
    await expect(narrativePanel.locator('.review')).toContainText('70 prerequisite links across 91 entries');
    await expect(narrativePanel.locator('.review')).toContainText('Acceptance review pending.');
    await expect(narrativePanel).toContainText('campaign editorial baselines are approved (8 of 8 racial routes)');
    await expect(narrativePanel.locator('.gate-axis [aria-current="step"]')).toHaveText('Alpha');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `narrative ${width}px`).toBe(true);
    await implementation.click();
    await expect(implementation).toHaveAttribute('aria-selected', 'true');
    await expect(implementationPanel).toBeVisible();
    await expect(narrativePanel).toBeHidden();
    await expect(implementationPanel.locator('.gate-chart')).toHaveCount(8);
    await expect(implementationPanel.locator('.gate-axis li')).toHaveText(['Start','Alpha','Beta','Release']);
    await expect(implementationPanel.locator('.gate-axis [aria-current="step"]')).toHaveText('Alpha');
    await expect(implementationPanel.locator('.explanation')).toContainText('local build');
    await expect(implementationPanel.locator('.review')).toContainText('38 of 56 checks have evidence. 0 of 8 categories accepted.');
    await expect(implementationPanel.locator('.review')).toContainText('4 of 8 races verified to level 20');
    await expect(implementationPanel.locator('.review')).toContainText('0 of 8 through level 40');
    await expect(implementationPanel.locator('.review')).toContainText('150 of 497 campaign quests');
    await expect(implementationPanel).not.toContainText('Seven Roads');
    await expect(implementationPanel).not.toContainText('R9 implementation details');
    await expect(implementationPanel.locator('.playtest')).toHaveCount(0);
    const topic = implementationPanel.getByRole('group', {name: 'Quest engine & content', exact: true});
    await topic.locator('summary').click();
    await expect(topic.locator('dt')).toHaveText(['Alpha', 'Beta', 'Release']);
    await expect(topic.locator('details')).toContainText('150 of 497 identified campaign quests');
    await expect(topic.locator('details')).toContainText('150 of 590 identified campaign quests');
    await expect(topic.locator('details')).toContainText(criteria.categories.Implementation['Quest engine & content'].beta);
    await expect(topic.locator('details')).toContainText(criteria.categories.Implementation['Quest engine & content'].release);
    await expect(page.getByRole('heading', { name: 'How to read this tracker' })).toHaveCount(0);
    const misaligned = await implementationPanel.locator('.gate-chart table').evaluateAll(tables =>
      tables.filter(table => {
        const columns = Array.from(table.querySelectorAll('thead th'));
        return Array.from(table.querySelectorAll('.measure')).some(row => {
          const label = row.querySelector('strong')!.getBoundingClientRect();
          const tracks = row.querySelectorAll('.score-track, .unscored-track');
          return tracks.length !== 3 || Array.from(tracks).some((track, i) => {
            const bar = track.getBoundingClientRect();
            const header = columns[i].getBoundingClientRect();
            return label.right >= bar.left || bar.height !== 12 || Math.abs(label.top + label.height / 2 - bar.top - bar.height / 2) > 1
              || Math.abs(header.right - bar.right) > 1 || track.scrollWidth > track.clientWidth;
          });
        });
      }).map(table => table.getAttribute('aria-label')));
    expect(misaligned, `Headers, labels and bar values fit at ${width}px even with details open`).toEqual([]);
    const proposals = await implementationPanel.locator('.proposed-fill').evaluateAll(fills =>
      fills.map(fill => {
        const bar = fill.parentElement!.querySelector('progress')!.getBoundingClientRect();
        const stripe = fill.getBoundingClientRect();
        return {
          start: Math.round(100 * (stripe.left - bar.left) / bar.width),
          end: Math.round(100 * (stripe.right - bar.left) / bar.width),
          sameRow: stripe.top === bar.top && stripe.height === bar.height && stripe.height > 0,
        };
      }));
    expect(proposals, `Inline proposed Alpha checks at ${width}px`).toEqual(
      []);
    if (width > 760) {
      const tops = await implementationPanel.locator('.acceptance progress')
        .evaluateAll(elements => elements.map(el => el.getBoundingClientRect().top));
      for (let i = 0; i < tops.length; i += 2) expect(Math.abs(tops[i] - tops[i + 1])).toBeLessThan(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `implementation ${width}px`).toBe(true);
    await implementation.press('ArrowLeft');
    await expect(narrative).toBeFocused();
    await expect(narrativePanel).toBeVisible();
  }
});
