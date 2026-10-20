# Data Layer

NexaPanel separates data concern by concern so the mock layer can be replaced by HTTP without
touching a single component:

```
Pages → Hooks → Services → Repositories → Mock data (src/data)
```

## Responsibilities

| Layer | Location | Responsibility |
| --- | --- | --- |
| Mock data | `src/data/*.js` | Plain JS arrays with realistic shapes (`servers`, `applications`, `databases`, `backups`, `users`, `activities`, `notifications`, `resourceUsage`). |
| Repository | `src/repositories/*.js` | Async access to one entity. Owns latency simulation and lookup logic. |
| Service | `src/services/*.js` | Validates inputs, wraps results in `ApiResult`, translates repository failures into user-facing errors. |
| Hook | `src/hooks/*.js` | React state: `loading`, `error`, data; triggers service calls inside `useEffect`. |
| Page / Template | `src/components/{pages,templates}` | Renders only; receives data from hooks or the shared organism data source. |

## Contract

```js
/**
 * @typedef {Object} ApiResult
 * @property {boolean} success
 * @property {*} data
 * @property {string} [error]
 */
```

Every service resolves — it never rejects — so hooks can branch on `success` without try/catch:

```js
const result = await serverService.listServers()
if (result.success) setServers(result.data)
else setError(result.error)
```

## Swapping in a real backend

1. Add the base URL to `src/config/appConfig.js`, sourced from `import.meta.env.VITE_API_URL`.
2. Replace the body of each repository method with `fetch`:

```js
// src/repositories/serverRepository.js
const BASE = import.meta.env.VITE_API_URL ?? '/api'

export const serverRepository = {
  async getAll(){
    const res = await fetch(`${BASE}/servers`)
    if(!res.ok) throw new Error('Gagal memuat server')
    return res.json()
  },
  async getById(id){
    const res = await fetch(`${BASE}/servers/${id}`)
    if(!res.ok) throw new Error('Server tidak ditemukan')
    return res.json()
  },
}
```

3. Keep the returned shapes identical to the JSDoc typedefs in `src/types/jsdoc/typedefs.js`;
   mapping belongs in the repository, not in components.
4. For mutations (restart, delete, create) add `update()` / `remove()` / `create()` methods and call
   them from the service that already owns validation. UI actions currently call
   `ToastContext.push()` to mark themselves as simulations — swap those calls for real mutations and
   surface `ApiResult.error` through the same toast.
5. Authentication belongs in a request interceptor or a small `httpClient` module; never store
   tokens in `localStorage` for production templates — prefer httpOnly cookies.
