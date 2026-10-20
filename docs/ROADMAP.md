# Roadmap

## 1.1 — Interaction depth
- Global search overlay (Ctrl+K) with cross-entity results
- Focus trap + `Escape` handling for popovers and dialogs
- Server create/edit form wired to `validateServerForm`
- Persisted table state (page, sort, filter) per route

## 1.2 — Real data
- `httpClient` module with interceptors and typed errors
- Mutation methods in every repository (create/update/remove)
- Optimistic restart flow with rollback on failure
- Loading skeletons on the tables and server detail

## 1.3 — Platform
- Route-level code splitting to cut the 735 kB chunk
- Storybook (or Ladle) catalogue for atoms and molecules
- Playwright smoke tests for navigation, filtering and theme toggle
- i18n layer (id/en) with the current Indonesian strings as the default catalogue

## 2.0 — Product features
- Stargate tunnels with real connection lifecycle states
- Backup scheduling UI and retention policy editor
- RBAC-aware user management (roles currently display-only)
- Audit log view backed by `activityService`
- Charts with selectable ranges driven by a real query parameter

## Explicitly out of scope
Backend implementation, authentication server, billing and the Pro upsell flow (the "Upgrade to Pro"
card is decorative in the demo).
