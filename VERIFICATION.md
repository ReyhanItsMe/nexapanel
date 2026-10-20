# NexaPanel — Verification Report

Run on Node 18 / npm 9 inside the workspace. Commands and results below are from this project.

## 1. Build
```bash
npm run build
```
```
vite v5.4.21 building for production...
✓ 903 modules transformed.
dist/index.html                 0.77 kB│ gzip:   0.44 kB
dist/assets/index-*.css        26.37 kB│ gzip:   5.81 kB
dist/assets/index-*.js        745.14 kB│ gzip: 199.85 kB
✓ built in 4.5s
```

## 2. Lint
```bash
npm run lint
```
```
eslint src --ext js,jsx
→ 0 errors, 0 warnings
```

## 3. Tests
```bash
npm run test:run
```
```
✓ src/test/MetricCard.test.jsx  (1 test)
✓ src/test/serverService.test.js (2 tests)
Test Files  2 passed (2)
     Tests  3 passed (3)
```

## 4. Routes (checked in Chromium via Playwright)
| Route | Result |
| --- | --- |
| `/dashboard` | OK — 0 console errors |
| `/servers` | OK |
| `/servers/1` | OK (detail renders metrics) |
| `/applications` | OK |
| `/databases` | OK |
| `/backups` | OK |
| `/stargate` | OK |
| `/users` | OK |
| `/settings` | OK |
| `/unknown-route` | OK — 404 template |
| `/` | redirects to `/dashboard` |

The only console message is React Router's v7 future-flag notice (informational).

## 5. Responsive checks
- 1440×900 — three-column dashboard, CPU bars visible
- 1280×800 — three columns, condensed list
- 420×900 — single column, sidebar drawer, no horizontal overflow

## 6. Interactions verified manually
Theme toggle (persists via `localStorage`), sidebar collapse, mobile drawer, notification popover,
profile dropdown, table search, A→Z sort, pagination, delete confirmation, simulated actions with
toast feedback.

Screenshots: `public/screenshots/dashboard.png`, `servers.png`, `mobile.png`.
