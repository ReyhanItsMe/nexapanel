# Mock Data

All datasets are plain ES modules under `src/data/` and are consumed only through repositories.

| File | Export | Records | Shape |
| --- | --- | --- | --- |
| `servers.js` | `servers` | 5 | `id, name, ip, status, specs, cpu, ram, storage, region, icon` |
| `applications.js` | `applications` | 8 | `id, name, version, server, status, domain` |
| `databases.js` | `databases` | 6 | `id, name, type, size, server, status` |
| `backups.js` | `backups` | 4 | `id, server, date, size, status, type` |
| `users.js` | `users` | 6 | `id, name, email, role, status, avatar` |
| `activities.js` | `activities` | 5 | `id, title, time (ISO), type` |
| `notifications.js` | `notifications` | 3 | `id, title, desc, time, unread` |
| `resourceUsage.js` | `resourceHistory` | 7 | `date, cpu, ram, storage` |

Timestamps in `activities.js` are computed relative to `Date.now()` so the timeline always reads
"2 menit yang lalu", "1 jam yang lalu", etc.

## Editing data

```js
// src/data/servers.js
export const servers = [
  { id:'6', name:'Edge Server', ip:'192.168.1.15', status:'online',
    specs:'2 vCPU · 2 GB · 25 GB', cpu:22, ram:38, storage:18, region:'ID', icon:'cloud' },
  ...servers
]
```

Any card that reads `servers` (status list, latest servers panel, management table) updates
immediately. Keep `id` unique — it is used as the React key and as the `:serverId` route param.

## Conventions

- Keep realistic but obviously non-sensitive values; no real hostnames or credentials.
- `status` values are constrained: `online|offline|maintenance` for servers,
  `running|stopped` for applications.
- Numeric resource values are percentages (0–100) so `ProgressBar` can clamp them.

## Replacing with an API

Repositories are the only modules that import from `src/data`. Point them at an HTTP client and the
rest of the app keeps working — see `docs/DATA-LAYER.md` for a drop-in `fetch` implementation.
