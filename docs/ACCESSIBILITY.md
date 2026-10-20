# Accessibility

The template targets WCAG 2.1 AA contrast for text and uses semantic HTML throughout.

## Implemented

- **Landmarks**: `<aside>` for the sidebar, `<main>` for routed content, `<nav>` for navigation.
- **Headings** follow a single `h1` per page (`DashboardHeader`, page templates) with `h3` for card
  titles.
- **Interactive elements** are native `button`, `a` and `input`; the sidebar links use `NavLink`
  so the active route gets `aria-current="page"` automatically.
- **Icon-only controls** carry descriptions: the notification button has an accessible name, and
  server row links use `aria-label={`Detail ${server.name}`}`.
- **Popovers** (`UserProfileMenu`, `NotificationButton`) render as buttons that toggle content in the
  DOM; visibility is controlled by state, so keyboard users can tab into the revealed items.
- **Forms**: `FormControl` associates the label text with the input (`<label>` wrapping), and errors
  are rendered next to the field in `text-rose-600`.
- **Tables** use `<thead>`/`<tbody>`/`<th>` with a caption-style heading above the table.
- **Charts**: Recharts renders an SVG with a parallel text legend (`CPU`, `RAM`, `Storage`) and the
  numeric summary in `ServerStatusList`, so data is not colour-only.
- **Focus visibility**: browsers' default focus ring is preserved; glass surfaces keep a 1px border
  with sufficient contrast (≥ 3:1) against the background.
- **Reduced motion**: animations are limited to 150–300 ms transitions; no parallax or looping
  decoration.

## Known gaps

- Popovers do not yet trap focus or close on `Escape`; adding a `useOnEscape` hook is the first
  improvement on the roadmap.
- The mobile drawer overlay is a `div` with an `onClick` handler; it should move to a `<button>`
  with `aria-label="Tutup menu"`.
- Colour contrast of `text-slate-400` labels on glass is close to the AA threshold; use
  `text-slate-500` when copy is essential.

## Manual checklist

1. Tab through the shell: skip link → sidebar items → search → notifications → theme → profile.
2. Confirm the active sidebar item is announced as current.
3. Resize to 320px and confirm the drawer opens/closes and nothing overflows horizontally.
4. Toggle the theme and re-check contrast.
