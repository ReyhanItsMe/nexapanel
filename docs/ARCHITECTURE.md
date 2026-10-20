# Architecture

## High-level

```text
main.jsx
 └── ThemeProvider → SidebarProvider → ToastProvider
      └── App → RouterProvider (src/app/router.jsx)
           └── MainLayout (Sidebar + Topbar + <Outlet/>)
                └── pages → templates → organisms → molecules → atoms
```

Data flows the opposite way:

```text
pages/templates → hooks → services → repositories → src/data (mock)
```

## Layer responsibilities

**Components** — presentation only. They receive props, render semantic HTML, and never call
`fetch` or read mock modules (with two documented exceptions in `docs/ATOMIC-DESIGN.md`).

**Hooks** (`src/hooks`) — own async lifecycle: `loading`, `error`, data, cleanup.
`useServers`, `useApplications`, `useDatabases`, `useUsers`, `useSearch`, `useDebounce`, `useTheme`.

**Services** (`src/services`) — input validation and error normalisation. Every method resolves an
`ApiResult` `{ success, data, error? }` so callers never need try/catch.

**Repositories** (`src/repositories`) — the only modules that know where data lives. Today they
import arrays from `src/data`; tomorrow they call `fetch`. The interface stays
`getAll()` / `getById(id)`.

**Contexts** (`src/contexts`) — theme, sidebar shell state, toast queue. No global data store.

## Cross-cutting concerns

| Concern | Implementation |
| --- | --- |
| Theming | `ThemeContext` + CSS custom properties in `src/styles/tokens.css`, `.dark` override |
| Layout shell | `MainLayout` + `SidebarContext` (collapse, mobile drawer) |
| Feedback | `ToastContext.push(message)` for simulated actions; `ConfirmDialog` for destructive ones |
| Keyboard | `Ctrl+K` listener in `Topbar` focuses the global search input |
| Error handling | Service-level `ApiResult.error`, `ErrorState` molecule, `EmptyState` for empty lists |

## Design decisions

- **No TypeScript** — JavaScript + JSDoc per the project brief; typedefs centralised in
  `src/types/jsdoc/typedefs.js`.
- **Browser router** — `createBrowserRouter` gives data-router APIs and clean nested layouts; static
  hosts need an SPA fallback (documented in `BUILD-AND-DEPLOY.md`).
- **No icon components of our own** — `react-icons` is the single icon source, imported per icon so
  unused glyphs are tree-shaken.
- **Recharts over hand-rolled SVG** for the multi-series area chart; the tiny metric sparklines stay
  hand-drawn to keep the dashboard light.
- **One JS chunk** — acceptable for a template demo; splitting guidance is in the roadmap.

## Extension points

1. Replace repository bodies with HTTP calls (no component changes).
2. Add routes in `src/app/router.jsx` + `src/constants/routes.js`.
3. Add design tokens in `src/styles/tokens.css`; they propagate through Tailwind and CSS alike.
4. Add a new organism by composing existing molecules, then place it in a template.
