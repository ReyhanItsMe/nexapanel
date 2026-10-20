# Troubleshooting

### `npm install` fails with ERESOLVE
Use Node 18+ and `npm install --legacy-peer-deps` once; delete `node_modules` and `package-lock.json`
if the tree is corrupted.

### Tailwind classes have no effect
Check that `tailwind.config.js` content globs include `./src/**/*.{js,jsx}` and that
`src/styles/globals.css` is imported from `src/main.jsx` **before** any component renders.

### Frosted cards look flat
`backdrop-filter` requires a non-opaque background behind the card. The layout renders a fixed
gradient layer (`-z-10`) in `MainLayout`; if you replace it with a solid colour the blur has nothing
to sample.

### Dark mode text is unreadable
Dark overrides live in `src/styles/globals.css` (`.dark [class*="bg-white"]`, `text-slate-*`). New
components that hard-code hex values will not adapt — switch them to tokens from
`src/styles/tokens.css`.

### Chart has zero height
`ResponsiveContainer` needs a parent with a measurable height. Wrap it in a `div` with an explicit
height (the dashboard uses `h-[220px]`).

### `Ctrl + K` does nothing
The listener is attached in `Topbar` and focuses `#global-search`; make sure a custom search input
keeps that id, and that the browser is not intercepting the shortcut (Chrome uses it for the address
bar in some configurations).

### Route changes cause a full reload
Use `<Link>` / `NavLink` / `navigate()` instead of `<a href>`. The server detail rows currently use a
plain `<a>` for simplicity; swap it for `<Link>` when you introduce stateful filters.

### Tests fail with `Cannot find module '@testing-library/dom'`
Install the peer dependency: `npm i -D @testing-library/dom`.

### Port already in use
`npm run dev -- --port 5174` (and update any proxy config).

### `npm run lint` reports unused imports
`no-unused-vars` is a warning by design; remove the import or prefix it with `_` if it is a
placeholder for a planned feature.
