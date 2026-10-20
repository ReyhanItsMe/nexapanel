# Build and Deploy

## Production build

```bash
npm run build      # -> dist/
npm run preview    # serves dist/ on http://localhost:4173
```

Vite emits:

```text
dist/index.html                 0.77 kB
dist/assets/index-[hash].css   ~24 kB
dist/assets/index-[hash].js    ~735 kB (≈197 kB gzip)
```

The single JS chunk is expected for a demo template that ships Recharts and the full icon set on the
dashboard route. To trim it:

```js
// src/app/router.jsx — lazy-load non-dashboard routes
const ServersPage = lazy(() => import('../components/pages/ServersPage.jsx'))
```

and wrap the layout outlet in `<Suspense fallback={<Spinner />}>`.

## Static hosting

Any static host works: Netlify, Vercel, Cloudflare Pages, GitHub Pages, Nginx, S3 + CloudFront.

### SPA fallback (required)

Because routing is client-side, every unknown path must return `index.html`:

- **Netlify** — `public/_redirects`: `/*  /index.html  200`
- **Vercel** — `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Nginx**:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

- **GitHub Pages** — copy `dist/index.html` to `dist/404.html` in CI.

### Sub-path deployments

If the app is served from `/nexapanel/`, set `base: '/nexapanel/'` in `vite.config.js` and ensure the
host rewrites to that base.

## Environment configuration

No variables are required for demo mode. If you point repositories at an API:

```bash
# .env
VITE_API_URL=https://api.example.com
```

Only `VITE_`-prefixed variables are exposed to the client. Never put secrets in them.

## Troubleshooting deployments

| Symptom | Cause | Fix |
| --- | --- | --- |
| Blank page after deploy | `base` mismatch | set `base` to the deploy sub-path |
| 404 on refresh of `/servers/3` | missing SPA rewrite | add the fallback rule above |
| Assets 404 | hosting only `dist/assets` | upload the whole `dist/` |
| API calls blocked | CORS | allow the deployed origin server-side |
