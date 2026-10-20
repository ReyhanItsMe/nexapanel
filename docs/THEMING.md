# Theming

## How the theme works

`src/contexts/ThemeContext.jsx` owns a single `theme` string (`'light' | 'dark'`):

1. Initial value is read from `localStorage['nexapanel-theme']` (falling back to `'light'`).
2. On every change an effect toggles the `dark` class on `<html>` and writes the preference back
   to `localStorage`.
3. `useTheme()` (`src/hooks/useTheme.js`) exposes `{ theme, toggle, setTheme }`; the topbar moon/sun
   button calls `toggle()`.

Only a UI preference is persisted — no tokens, credentials or personal data are stored.

## Token overrides

Dark mode is implemented as a token override in `src/styles/tokens.css`:

```css
.dark {
  --color-bg: #0f172a;
  --color-surface-glass: rgba(30,41,59,0.8);
  --color-text-primary: #f1f5f9;
  /* … */
}
```

Because components use tokens (or the mapped utility classes) rather than hard-coded hex values,
new components inherit both themes automatically. A small block of `.dark` rules at the end of
`src/styles/globals.css` remaps the common light utility palette
(`bg-white`, `text-slate-*`, `border-white`, `divide-slate-*`) so legacy utility usage stays legible.

## Changing the accent colour

```css
:root { --color-primary: #0ea5e9; --color-primary-hover: #0284c7; }
```

Then update the few utility classes that still use the literal brand colour
(`bg-[#6366f1]` in `Button`, `bg-indigo-600` in promo/CTA buttons) or migrate them to
`bg-[var(--color-primary)]`.

## Adding a third theme

1. Create `.theme-midnight { … }` in `tokens.css` with the full token set.
2. Extend the context to accept that value and toggle the corresponding class on
   `document.documentElement` (keep the same persistence key).
3. Add the option to any theme switcher in `SettingsPanel`.
