# Atomic Design

NexaPanel applies Atomic Design strictly: each UI element lives in exactly one layer, and imports
flow downward only.

```
atoms → molecules → organisms → templates → pages
```

Supporting layers (`utils`, `hooks`, `services`, `repositories`, `data`, `constants`, `config`,
`contexts`, `styles`) are not Atomic Design categories; they may be imported by any component layer.

## Layers, with real examples

### Atoms — `src/components/atoms`
Indivisible primitives with no business knowledge: `Button`, `IconButton`, `Input`, `SearchInput`,
`Badge`, `Avatar`, `Tooltip`, `Divider`, `Spinner`, `Skeleton`, `ProgressBar`, `Toggle`,
`Card`/`GlassCard`, `Heading`/`Text`.

```jsx
// src/components/atoms/ProgressBar.jsx
export function ProgressBar({ value, color='bg-indigo-500' }){ … }
```

Create an atom when two or more molecules would otherwise duplicate the same markup and styling.

### Molecules — `src/components/molecules`
One functional unit assembled from atoms: `SearchBar`, `MetricCard`, `ActivityItem`,
`ServerResourceBar`, `Pagination`, `ConfirmDialog`, `FormControl`, `UserProfileMenu`,
`NotificationButton`, `NavigationItem`, `QuickActionButton`, `StatusIndicator`, `EmptyState`,
`ErrorState`, `ChartLegend`, `DateRangeSelector`.

```jsx
// MetricCard = Card atom + react-icons + SVG sparkline
<MetricCard title="Total Server" value="5" delta="2" variant="server" trend={[10,18,22,26,30]} />
```

### Organisms — `src/components/organisms`
Complex, page-section level composition built **from molecules and atoms**, never re-implementing
their markup: `Sidebar`, `Topbar`, `DashboardHeader`, `MetricsGrid`, `ServerStatusList`,
`ResourceUsageChart`, `RecentActivityPanel`, `LatestServersPanel`, `QuickActionsPanel`,
`DocumentationPromo`, `ServerManagementTable`, `UserManagementTable`, `NotificationCenter`,
`SettingsPanel`.

```jsx
// src/components/organisms/MetricsGrid.jsx
export function MetricsGrid(){
  return <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
    <MetricCard title="Total Server" value="5" delta="2" variant="server" … />
    …
  </div>
}
```

### Templates — `src/components/templates`
Page layout and slot structure. Templates do not fetch data; they arrange organisms and accept
content through props/children where a page needs to inject it: `DashboardTemplate`,
`ServerListTemplate`, `ServerDetailTemplate`, `ApplicationListTemplate`, `DatabaseListTemplate`,
`BackupManagementTemplate`, `UserManagementTemplate`, `SettingsTemplate`, `NotFoundTemplate`.

### Pages — `src/components/pages`
Route-level entry points connected in `src/app/router.jsx`. In this template pages are deliberately
thin wrappers so the composition is obvious:

```jsx
// src/components/pages/DashboardPage.jsx
export function DashboardPage(){ return <DashboardTemplate /> }
```

When a page needs data from hooks/services, that wiring belongs here (or in the template if the
template is route-specific) — never inside atoms or molecules.

## Dependency rules

| Layer | Allowed imports |
| --- | --- |
| atoms | other atoms, `utils`, `styles` |
| molecules | atoms, molecules, hooks, `utils` |
| organisms | atoms, molecules, `hooks`, `contexts`, `data`, `constants` |
| templates | atoms, molecules, organisms |
| pages | templates |

Enforced by review; `docs/PROJECT-STRUCTURE.md` documents the same table for contributors. An
import-boundary ESLint rule (`eslint-plugin-import` with `no-restricted-imports`) can be layered on
top if the team wants it machine-checked — it is not enabled in this build to keep the lint output
focused on correctness.

## Avoiding duplication and cycles

- Organisms compose molecules; they never re-style an atom's internals.
- No barrel `index.js` files, so relative imports (`../atoms/Badge.jsx`) can be traced statically and
  cycles cannot hide behind aggregation.
- Shared data access goes through hooks/services, not through cross-imported organisms.
- Card chrome lives in the `Card` atom; every panel consumes it rather than re-declaring
  `glass rounded-[18px]`.

## Documented exceptions

1. **`ServerStatusList` and `LatestServersPanel` import `src/data/servers.js` directly.** These are
   dashboard panels whose reference design shows the current list with no loading state. The
   service/hook path (`useServers`) is implemented and used by the tables; migrating these panels is
   a roadmap item.
2. **`ServerDetailTemplate` resolves the `:serverId` param itself** instead of delegating to a page
   hook, because the detail view is a pure read of static mock data.
3. **`DocumentationPromo` contains an inline CSS illustration** rather than a separate atom; it is
   used once, and extracting it would add a file without reuse.
