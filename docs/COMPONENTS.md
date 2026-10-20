# Component Inventory

All components export a named function component and carry JSDoc. Props below are the contract;
optional props are marked `?`.

## Atoms — `src/components/atoms`

| Component | Props | Notes |
| --- | --- | --- |
| `Button` | `variant?` (`primary`\|`secondary`\|`ghost`), `size?` (`sm`\|`md`\|`lg`), `onClick?`, `children`, `...rest` | Renders a native `<button>`; forwards ARIA attributes. |
| `IconButton` | `onClick?`, `children`, `...rest` | 36×36 glass square, requires `aria-label` from the caller. |
| `Input` | native input props | Base field styling, forwards `ref`-less props. |
| `SearchInput` | `value`, `onChange`, `placeholder?` | Search icon + `Ctrl + K` hint. |
| `Badge` | `variant?` (`default`\|`success`\|`warning`\|`danger`\|`online`) | Status pill. |
| `Avatar` | `src`, `alt?`, `size?` | Circular image with white ring. |
| `ProgressBar` | `value`, `color?` | Clamped 0–100%, `role`-less decorative bar (value announced by the parent). |
| `Toggle` | `checked`, `onChange` | Switch built on `<button>`; caller supplies label text. |
| `Skeleton` | `className?` | Pulse placeholder for loading states. |
| `Spinner` | — | Indeterminate loader. |
| `Card` / `GlassCard` | `children`, `className?` | Surface primitives (`.glass` / `.glass-strong`). |
| `Heading` / `Text` | `level?`, `className?`, `children` | Typography primitives. |

## Molecules — `src/components/molecules`

`SearchBar`, `UserProfileMenu`, `NotificationButton`, `MetricCard`, `StatusIndicator`,
`ServerResourceBar`, `DateRangeSelector`, `ChartLegend`, `ActivityItem`, `NavigationItem`,
`QuickActionButton`, `EmptyState`, `ErrorState`, `Pagination`, `ConfirmDialog`, `FormControl`.

`MetricCard` example:

```jsx
<MetricCard title="Total Server" value="5" delta="2" variant="server" trend={[10,18,22,26,30]} />
```

`variant` selects the icon and accent palette; `trend` draws the sparkline in a pure SVG path
(no chart library on the dashboard cards).

## Organisms — `src/components/organisms`

`Sidebar`, `Topbar`, `DashboardHeader`, `MetricsGrid`, `ServerStatusList`, `ResourceUsageChart`,
`RecentActivityPanel`, `LatestServersPanel`, `QuickActionsPanel`, `DocumentationPromo`,
`UserManagementTable`, `ServerManagementTable`, `NotificationCenter`, `SettingsPanel`.

## Templates & pages

Templates own layout only (`DashboardTemplate`, `ServerListTemplate`, `ServerDetailTemplate`,
`ApplicationListTemplate`, `DatabaseListTemplate`, `BackupManagementTemplate`,
`UserManagementTemplate`, `SettingsTemplate`, `NotFoundTemplate`).
Pages are thin route wrappers in `src/components/pages`.

## Accessibility checklist per component

- Interactive elements are real `<button>` / `<a>` / `<input>`; no clickable `<div>`.
- Icon-only controls receive `aria-label`.
- Tables use `<thead>`/`<th>`; charts are decorative and paired with a text legend.
- Dialogs render a scrim and trap focus through native focus order; `Escape` closes popovers
  via the click-outside handlers in the menu molecules.
