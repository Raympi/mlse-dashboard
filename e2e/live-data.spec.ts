import { test, expect } from '@playwright/test';

/**
 * Flow 1 — Page loads and renders live data.
 * Selectors verified against App.jsx: section headings, .games-grid,
 * .empty-state, and the LoadingSpinner "Fetching..." messages.
 */
test.describe('Live data rendering', () => {
  test('renders the Atlantic Division standings table with all 8 teams', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /atlantic division standings/i }),
    ).toBeVisible({ timeout: 15_000 });

    const standings = page.getByRole('table');
    await expect(standings).toBeVisible({ timeout: 15_000 });

    // Expected vs actual: 8 Atlantic teams + 1 header row
    await expect(standings.getByRole('row')).toHaveCount(9, { timeout: 15_000 });

    // The Leafs must appear (they're the highlighted row)
    await expect(standings).toContainText(/maple leafs|toronto/i);
  });

  test('schedule section renders games or a proper empty state', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /upcoming games/i }),
    ).toBeVisible({ timeout: 15_000 });

    // In-season: game cards render in the grid.
    // Offseason: App.jsx renders "No upcoming games this week."
    // Either is correct behaviour; a blank section is not.
    const gameCards = page.locator('.games-grid > *');
    const emptyState = page.getByText(/no upcoming games this week/i);

    await expect(gameCards.first().or(emptyState)).toBeVisible({ timeout: 15_000 });
  });

  test('loading spinners resolve instead of hanging', async ({ page }) => {
    await page.goto('/');

    // LoadingSpinner renders "Fetching schedule..." / "Fetching standings..."
    // It may flash by too fast to catch, so only assert it eventually clears
    await expect(page.getByText(/fetching/i)).toHaveCount(0, { timeout: 15_000 });
  });
});
