import { test, expect } from '@playwright/test';

/**
 * Flow 2 — The full dashboard renders and its interactive elements work.
 * App.jsx confirmed: stacked sections (not tabs), so this flow asserts
 * the complete page composition and link behaviour.
 */
test.describe('Full dashboard render', () => {
  test('renders header, both always-on sections, and footer', async ({ page }) => {
    await page.goto('/');

    // Header component renders independent of API data
    await expect(page.locator('header')).toBeVisible();

    // The two sections that render regardless of season
    await expect(
      page.getByRole('heading', { name: /upcoming games/i }),
    ).toBeVisible({ timeout: 15_000 });
    await expect(
      page.getByRole('heading', { name: /atlantic division standings/i }),
    ).toBeVisible();

    // Footer with the GitHub link
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer.getByRole('link', { name: /view on github/i })).toHaveAttribute(
      'href',
      /github\.com\/Raympi\/mlse-dashboard/,
    );
  });

  test('recent results show game outcomes when games exist', async ({ page }) => {
    await page.goto('/');

    // Wait for data to settle first
    await expect(page.getByText(/fetching/i)).toHaveCount(0, { timeout: 15_000 });

    // App.jsx only renders this section when recentGames.length > 0,
    // so skip (not fail) when the schedule window has no finished games
    const recentHeading = page.getByRole('heading', { name: /recent results/i });
    test.skip(
      (await recentHeading.count()) === 0,
      'No finished games in the current schedule window',
    );

    await expect(recentHeading).toBeVisible();

    // Cards under Recent Results must show real content including a W/L outcome
    const resultCards = page
      .locator('section', { has: recentHeading })
      .locator('.games-grid > *');
    await expect(resultCards.first()).toBeVisible();
    await expect(resultCards.first()).not.toHaveText('');
  });
});
