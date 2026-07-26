# E2E Test Suite — Playwright

End-to-end tests for the MLSE Dashboard, written in Playwright + TypeScript, running in GitHub Actions CI on every commit. Playwright boots both the Express backend (:3001, health-checked via `/api/health`) and the Vite frontend (:5173) automatically before each run.

All selectors are matched to the real app: section headings from `App.jsx`, the `.games-grid` layout, the `LoadingSpinner` "Fetching..." messages, and the `error-state` "Could not load..." branches.

## What's tested

| Spec | Flow | Asserts |
|---|---|---|
| `e2e/live-data.spec.ts` | Live data rendering | Standings table has 8 Atlantic teams + header with the Leafs present; schedule shows games or its proper empty state; spinners resolve |
| `e2e/dashboard.spec.ts` | Full dashboard | Header, both always-on sections, and footer GitHub link render; Recent Results cards have content when finished games exist (skips cleanly in offseason) |
| `e2e/fallback.spec.ts` | Failure paths | Backend unreachable → both "Could not load" error states render, no white screen; backend 500 → graceful error; slow API → spinner shows, then data lands |

## Running locally

From the repo root (this folder structure sits alongside `client/` and `server/`):

```bash
npm install                       # installs @playwright/test at root
npx playwright install chromium   # one-time browser download
npx playwright test               # boots server + client, runs all specs
npx playwright test --ui          # interactive mode
npx playwright show-report        # HTML report after a run
```

## CI

`.github/workflows/playwright.yml` installs all three package trees (root, server, client), runs the suite on every push and PR to `main`, fails the build on regressions, and uploads the HTML report as an artifact.

## Notes

- The server's own fallback (mock data when the NHL API is down) is a different layer than what the browser can see — it's covered implicitly, since the standings test passes on mock data too.
- `dashboard.spec.ts` skips the Recent Results assertions (rather than failing) when the current schedule window has no finished games, e.g. offseason.
