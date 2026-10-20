# Quickstart
```bash
npm install
npm run dev
```
Navigate sidebar: Dashboard, Servers, Applications, Databases, Backups, Stargate, Users, Settings.
## Modify Data
Edit `src/data/*.js` (servers, applications, databases, backups, users, activities).
## New Component
- Atom: `src/components/atoms/MyAtom.jsx` + JSDoc
- Molecule composing atoms
- Organism composing molecules
- Template for layout
- Page for route; add route in `src/app/router.jsx`
## New Route
Add entry in `src/constants/routes.js`, component in `src/components/pages/`, and route in `router.jsx`.
