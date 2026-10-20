# Project Structure

```text
nexapanel/
├── docs/                      # developer documentation (this folder)
├── public/screenshots/        # README screenshots
├── src/
│   ├── app/
│   │   ├── App.jsx            # RouterProvider entry
│   │   ├── router.jsx         # route table
│   │   ├── layouts/MainLayout.jsx
│   │   └── providers/         # re-exports of context providers
│   ├── components/
│   │   ├── atoms/             # Button, Input, Badge, Card, ProgressBar…
│   │   ├── molecules/         # MetricCard, ActivityItem, Pagination…
│   │   ├── organisms/         # Sidebar, Topbar, MetricsGrid, charts, tables
│   │   ├── templates/         # page layouts (data-shape agnostic)
│   │   └── pages/             # route-level components
│   ├── config/appConfig.js
│   ├── constants/routes.js    # navigation metadata
│   ├── contexts/              # ThemeContext, SidebarContext, ToastContext
│   ├── data/                  # mock datasets
│   ├── hooks/                 # useServers, useSearch, useTheme, useDebounce…
│   ├── repositories/          # async mock data access
│   ├── services/              # validation + ApiResult wrappers
│   ├── styles/                # tokens.css, globals.css (Tailwind layers)
│   ├── test/                  # Vitest setup + suites
│   ├── types/jsdoc/typedefs.js
│   ├── utils/                 # cn, formatDate, validators
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.cjs
└── package.json
```

## Naming conventions

- Files are PascalCase for components (`MetricCard.jsx`) and camelCase for modules
  (`serverService.js`, `useSearch.js`).
- One exported component per file; the file name matches the component name.
- Mock datasets are plural nouns (`servers.js`); repositories and services are singular +
  suffix (`serverRepository.js`, `serverService.js`).

## Import boundaries

| Layer | May import from |
| --- | --- |
| atoms | other atoms, `utils`, `styles` |
| molecules | atoms, molecules, `utils`, `hooks` |
| organisms | atoms, molecules, `hooks`, `contexts`, `data`, `constants` |
| templates | atoms, molecules, organisms |
| pages | templates (thin wrappers) |
| hooks | services |
| services | repositories |
| repositories | `data` |

Supporting layers (`utils`, `hooks`, `services`, `repositories`, `data`, `constants`, `config`,
`contexts`) are not Atomic Design categories and may be imported by any component layer as needed.
Imports never point upward: an atom must not import an organism.

## Examples from the codebase

- `Sidebar` (organism) composes `NavigationItem` (molecule) which imports `NAV_ITEMS` from
  `src/constants/routes.js`.
- `MetricsGrid` (organism) renders four `MetricCard` (molecule) instances; `MetricCard` uses the
  `Card` atom.
- `useServers` (hook) calls `serverService.listServers()`, which delegates to `serverRepository`.
