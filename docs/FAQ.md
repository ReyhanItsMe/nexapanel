# FAQ

**Is this a full-stack app?**
No. It is a frontend template with a mock data layer. Every mutation (restart, delete, create,
backup) is a simulation flagged in the toast text.

**Why no TypeScript?**
The brief requires JavaScript ES Modules. Types are documented with JSDoc typedefs in
`src/types/jsdoc/` so editor tooling still gets hints.

**Why three contexts instead of Redux/Zustand?**
Only theme, sidebar shell state and toasts are genuinely cross-cutting. Everything else is local to a
page, so a store would add indirection without benefit.

**Can I use this commercially?**
Yes — MIT licence. Replace the mock data, brand name and screenshots.

**How do I change the name and logo?**
The wordmark lives in `src/components/organisms/Sidebar.jsx` and the page title in `index.html`.
Swap the `N` tile for an `<img>` or SVG of your own mark.

**How do I add a new page?**
Create a template + page, register the route in `src/app/router.jsx`, and add an entry to
`src/constants/routes.js` so it appears in the sidebar.

**Why does the dashboard show hard-coded metrics (5 / 8 / 6 / 12)?**
`MetricsGrid` renders static values that match the mock datasets. Derive them from `src/data/*` with
`useServers()` / `useUsers()` when the counts should follow the data.

**Where is the search going?**
`SearchBar` is wired to `Topbar` state (`Ctrl + K` focuses it) but filtering across entities is not
implemented yet; per-page tables have their own working filters.

**Does dark mode persist?**
Yes, in `localStorage['nexapanel-theme']`. Nothing sensitive is stored.

**Are the icons emoji?**
No, all interface icons come from `react-icons` (`fi` and `fa` sets). Emoji appear only as
decorative content (wave, quote mark).

**How do I connect a real backend?**
Replace repository bodies with `fetch` calls — see `docs/DATA-LAYER.md`. Keep the returned shapes
identical to the typedefs.
