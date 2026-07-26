import { test, expect } from '@playwright/test';

/**
 * Flow 3 — The fallback path.
 *
 * Two failure layers exist in this app:
 *
 * Layer 1 (server-side, built into routes/nhl.js): if the NHL API is
 *   unreachable, Express serves mock data — invisible to the browser,
 *   covered implicitly because Flow 1 still passes on mock data.
 *
 * Layer 2 (client-side, tested here): if the BACKEND is unreachable,
 *   App.jsx renders "Could not load schedule/standings: ..." via its
 *   error-state branches. These tests force that path with network
 *   interception and assert the UI degrades gracefully.
 */
test.describe('API-unavailable fallback', () => {
  test('shows error states when the backend is completely unreachable', async ({ page }) => {
    // Kill every proxied API call before first paint
    await page.route('**/api/nhl/**', (route) => route.abort('failed'));

    await page.goto('/');

    // No white screen — the shell still renders
    await expect(page.locator('#root')).not.toBeEmpty({ timeout: 10_000 });
    await expect(page.locator('header')).toBeVisible();

    // App.jsx error branches: "Could not load schedule: ..." and
    // "Could not load standings: ..."
    await expect(page.getByText(/could not load schedule/i)).toBeVisible({
      timeout: 10_000,
    });
    await expect(page.getByText(/could not load standings/i)).toBeVisible({
      timeout: 10_000,
    });
  });

  test('handles a 500 from the backend without breaking', async ({ page }) => {
    // Different failure mode — the server responds, but with an error.
    // Non-JSON body ensures the hook's res.json()/ok check lands in the
    // error branch either way.
    await page.route('**/api/nhl/**', (route) =>
      route.fulfill({ status: 500, contentType: 'text/plain', body: 'Internal Server Error' }),
    );

    await page.goto('/');

    await expect(page.locator('#root')).not.toBeEmpty({ timeout: 10_000 });
    await expect(page.getByText(/could not load/i).first()).toBeVisible({
      timeout: 10_000,
    });
  });

  test('slow API shows loading state, then data still lands', async ({ page }) => {
    // Delay every API response by 3s: the spinner must appear while
    // waiting, and real data must still render afterwards
    await page.route('**/api/nhl/**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      await route.continue();
    });

    await page.goto('/');

    // LoadingSpinner messages from App.jsx
    await expect(page.getByText(/fetching/i).first()).toBeVisible({ timeout: 2500 });

    // Standings table arrives once the delayed responses come through
    await expect(page.getByRole('table')).toBeVisible({ timeout: 20_000 });
  });
});
