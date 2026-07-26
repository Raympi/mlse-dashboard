import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config for the MLSE Dashboard (Raympi/mlse-dashboard).
 *
 * Matches the repo's architecture:
 * - Express backend on :3001 (started first, health-checked via /api/health)
 * - Vite frontend on :5173, proxying /api/* to the backend
 *
 * This file lives at the repo ROOT, alongside client/ and server/.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // One retry in CI absorbs cold-start flake; zero locally so real failures are loud
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'html',

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Playwright boots both halves of the stack before running tests
  webServer: [
    {
      command: 'npm run dev --prefix server',
      url: 'http://localhost:3001/api/health',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'npm run dev --prefix client',
      url: 'http://localhost:5173',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
});
