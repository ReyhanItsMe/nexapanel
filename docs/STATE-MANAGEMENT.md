# State Management

NexaPanel intentionally avoids a global state library. State is split by scope, and only three
cross-cutting concerns use React Context.

## State layers

| Scope | Mechanism | Example |
| --- | --- | --- |
| Local UI state | `useState` inside the component | `UserProfileMenu` open flag, `SettingsPanel` toggles, `ServerManagementTable` page/sort |
| Derived state | computed during render / `useMemo` | `Pagination` totals, `useSearch` filtered arrays, sorted server rows |
| Server-ish data | custom hooks wrapping services | `useServers`, `useApplications`, `useDatabases`, `useUsers` |
| Cross-cutting | Context providers | `ThemeProvider`, `SidebarProvider`, `ToastProvider` |
| Persistence | `localStorage` (theme only) | `nexapanel-theme` |

## Contexts

```jsx
// ThemeContext — { theme: 'light'|'dark', toggle(), setTheme() }
<ThemeContext.Provider value={{ theme, toggle, setTheme }}>…</ThemeContext.Provider>

// SidebarContext — shell state
{ collapsed, setCollapsed, mobileOpen, setMobileOpen }

// ToastContext — { push(message, type), toasts: [] }
```

Providers are mounted in `src/main.jsx` in this order:
`ThemeProvider → SidebarProvider → ToastProvider → App`. `src/app/providers/*` re-export two of them
for consumers that prefer the `app/providers` import path.

## Rules applied

- Never copy derived data into state (`useEffect` is not used to mirror props).
- `useEffect` only for real synchronisation: theme → `<html class>` + storage, data fetches,
  `Ctrl+K` listener, the 30-second clock interval. All of them clean up their subscriptions.
- Toasts are the only "global write" path used by demo actions, keeping simulation messaging
  consistent.
- No `useMemo`/`useCallback` unless a list is re-filtered or a handler is passed into a memoised
  child (`useSearch`, `ToastContext.push`).

## When to add a store

Only if three or more unrelated routes need to mutate the same collection without prop access, and
the data must survive navigation. The current demo treats each route's data as read-only mock
records, so a store would add complexity without benefit.
