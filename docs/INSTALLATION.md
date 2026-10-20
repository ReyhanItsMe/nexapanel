# Installation
## Prerequisites
Node.js 18+, npm 9+. Verify: `node -v` `npm -v`
## Steps
```bash
git clone <repo> && cd nexapanel
npm install
npm run dev
```
Open http://localhost:5173
## Env
No env vars required for demo. For API, set `VITE_API_URL` in `.env` and read via `import.meta.env.VITE_API_URL` in `src/config/appConfig.js`.
## Common Errors
- `npm ERR! ERESOLVE` → use Node 18+, delete `node_modules` + `package-lock.json`, reinstall
- Tailwind not applying → ensure `tailwind.config.js` content globs include `src/**/*.{js,jsx}`
- Port busy → `npm run dev -- --port 5174`
