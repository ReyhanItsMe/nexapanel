# NexaPanel — Modern Server Management Dashboard

![NexaPanel](https://img.shields.io/badge/version-1.0.0-indigo) ![React](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)

Premium light-mode glassmorphism dashboard template for server, application, database and user management. Built with React + Vite, strict Atomic Design, and production-ready tooling.

## ✨ Features
- Glassmorphism light UI with frosted cards, soft shadows, rounded 12–24px
- Dashboard overview: welcome, metrics (5/8/6/12), server status, resource chart, activity
- Server management: 5 servers, list, detail, search, sort, pagination, restart simulation, delete confirm
- Applications (8), Databases (6), Backups, Stargate (tunnels), Users (table + search), Settings
- Topbar: search (Ctrl+K), notifications, theme toggle (light/dark persistent), profile dropdown
- Sidebar: collapsible, mobile drawer, active route, Upgrade-to-Pro card
- Right contextual panel: latest servers, quick actions, quote
- Charts with Recharts (7-day CPU/RAM/Storage)
- Toasts, confirm dialogs, empty/error/loading states, accessible semantics
- Mock data layer ready for real API swap

## 🖼 Screenshots

| Dashboard (desktop) | Mobile |
| --- | --- |
| ![Dashboard](public/screenshots/dashboard.png) | ![Mobile](public/screenshots/mobile.png) |

Additional shots live in `public/screenshots/` (`servers.png`). Regenerate them by running
`npm run dev` and capturing `/dashboard`, `/servers` at 1440×900 and 420×900.

## 🧰 Tech Stack
React 18, Vite 5, React Router DOM 6, React Icons 5, Tailwind CSS 3, Recharts 2, Vitest, ESLint, JSDoc

## 📋 Requirements
Node.js 18+, npm 9+

## 🚀 Installation
```bash
git clone <repo>
cd nexapanel
npm install
npm run dev
# open http://localhost:5173
```

## 📦 Scripts
```bash
npm run dev        # dev server
npm run build      # production build -> dist/
npm run preview    # preview build
npm run lint       # eslint
npm run test       # vitest watch
npm run test:run   # single run
```

## 📁 Project Structure
```
src/
  app/ (App.jsx, router.jsx, layouts/, providers/)
  components/atoms|molecules|organisms|templates|pages
  hooks/, contexts/, services/, repositories/, data/, utils/, constants/, config/, styles/, types/jsdoc
docs/ (18 markdown files)
```

## 🏛 Architecture
Pages → Hooks → Services → Repositories → Mock Data. Atomic Design strict: atoms→molecules→organisms→templates→pages. Import boundaries enforced via ESLint.

## 🔗 Docs Index
- [Installation](docs/INSTALLATION.md)
- [Quickstart](docs/QUICKSTART.md)
- [Project Structure](docs/PROJECT-STRUCTURE.md)
- [Atomic Design](docs/ATOMIC-DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Components](docs/COMPONENTS.md)
- [Routing](docs/ROUTING.md)
- [State Management](docs/STATE-MANAGEMENT.md)
- [Data Layer](docs/DATA-LAYER.md)
- [Mock Data](docs/MOCK-DATA.md)
- [JSDoc](docs/JSDOC.md)
- [Theming](docs/THEMING.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Responsive](docs/RESPONSIVE-DESIGN.md)
- [Testing](docs/TESTING.md)
- [Build & Deploy](docs/BUILD-AND-DEPLOY.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [FAQ](docs/FAQ.md)
- [Roadmap](docs/ROADMAP.md)

## ⚠️ Demo Limitations
No real backend. All actions (restart, create, delete) are simulated via toasts + local mock data. No secrets stored—only theme preference in localStorage.

## 🔌 Adding Real Backend
Implement HTTP calls in `src/repositories/*` keeping same async interface, inject baseURL via `src/config/appConfig.js`, handle auth tokens via headers. See [DATA-LAYER](docs/DATA-LAYER.md).

## 📄 License
MIT — see [LICENSE](LICENSE)
