# Routing

Routing uses `react-router-dom` v6 with `createBrowserRouter` and a single layout route.

```jsx
// src/app/router.jsx
export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'servers', element: <ServersPage /> },
      { path: 'servers/:serverId', element: <ServerDetailPage /> },
      { path: 'applications', element: <ApplicationsPage /> },
      { path: 'databases', element: <DatabasesPage /> },
      { path: 'backups', element: <BackupsPage /> },
      { path: 'stargate', element: <StargatePage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
```

| Path | Page | Template |
| --- | --- | --- |
| `/` | redirect | → `/dashboard` |
| `/dashboard` | `DashboardPage` | `DashboardTemplate` |
| `/servers` | `ServersPage` | `ServerListTemplate` |
| `/servers/:serverId` | `ServerDetailPage` | `ServerDetailTemplate` |
| `/applications` | `ApplicationsPage` | `ApplicationListTemplate` |
| `/databases` | `DatabasesPage` | `DatabaseListTemplate` |
| `/backups` | `BackupsPage` | `BackupManagementTemplate` |
| `/stargate` | `StargatePage` | inline |
| `/users` | `UsersPage` | `UserManagementTemplate` |
| `/settings` | `SettingsPage` | `SettingsTemplate` |
| `*` | `NotFoundPage` | `NotFoundTemplate` |

## Behaviours

- Active sidebar state comes from `NavLink`'s `isActive` render prop inside `NavigationItem`.
- Client-side navigation avoids full reloads; browser back/forward work because the history API is
  used by `createBrowserRouter`.
- `MainLayout` renders `<Outlet />`, so every child route inherits the sidebar, topbar and background.

## Static hosting

Any SPA host must rewrite unknown paths to `index.html`, otherwise a manual reload of
`/servers/3` returns 404 from the server. See `docs/BUILD-AND-DEPLOY.md`.

## Adding a route

1. Create the page in `src/components/pages` and its template in `src/components/templates`.
2. Register it in `src/app/router.jsx`.
3. Add a nav entry in `src/constants/routes.js` (path, label, react-icons name).
