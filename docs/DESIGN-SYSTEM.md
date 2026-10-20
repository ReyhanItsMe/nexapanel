# Design System

NexaPanel uses a **light-first glassmorphism** visual language. Every colour, radius, shadow and
layout dimension is a CSS custom property defined in `src/styles/tokens.css`; Tailwind consumes the
same variables through `tailwind.config.js` so utility classes and raw CSS never drift apart.

## Token catalogue

| Token | Value (light) | Purpose |
| --- | --- | --- |
| `--color-bg` | `#eef3ff` | page background base |
| `--color-surface` | `#ffffff` | solid surfaces (tables, inputs) |
| `--color-surface-glass` | `rgba(255,255,255,.72)` | frosted cards |
| `--color-text-primary` | `#1e293b` | headings and body |
| `--color-text-secondary` | `#64748b` | supporting copy |
| `--color-border` | `rgba(226,232,240,.9)` | hairline borders |
| `--color-primary` | `#6366f1` | brand / primary actions |
| `--color-success` / `--color-warning` / `--color-danger` | `#10b981` / `#f59e0b` / `#ef4444` | status semantics |
| `--radius-sm…xl` | 10 / 14 / 18 / 24 px | corner rounding |
| `--shadow-sm…lg` | layered blue-grey shadows | elevation |
| `--blur-glass` | `16px` | backdrop blur strength |
| `--sidebar-width` / `--sidebar-collapsed` / `--topbar-height` | 272 / 76 / 64 px | shell geometry |
| `--chart-blue`, `--chart-violet`, `--chart-mint`, `--chart-pink` | `#3b82f6`, `#8b5cf6`, `#10b981`, `#ec4899` | chart series |

## Glass surfaces

Two utility classes implement the frosted look (`src/styles/globals.css`):

```css
.glass        /* 72% white, 16px blur — default cards */
.glass-strong /* 88% white, stronger border — sidebar, menus, dialogs */
```

Cards are composed with the `Card` atom (`src/components/atoms/Card.jsx`):

```jsx
<Card className="p-4">…</Card>
<GlassCard className="p-6">…</GlassCard>
```

Rules of thumb:

- Blur is capped at 16px — higher values hurt text contrast.
- Never stack more than one translucent layer on top of another; dialogs and popovers use
  `.glass-strong` with an opaque backdrop scrim.
- Accent gradients are reserved for decorative backgrounds (`DocumentationPromo`, quote card).

## Typography

- `Inter` for UI text, `Plus Jakarta Sans` for headings (loaded in `index.html`).
- Scale: `text-xs` (11–12px labels) → `text-sm` (body) → `text-2xl` (page titles) →
  `text-2xl font-bold` metric values.
- Muted blue-grey text (`--color-text-secondary`) for supporting copy; primary text stays neutral.

## Spacing & layout

- 4px base grid; card padding is `p-4`/`p-5`, grid gaps are `gap-4`.
- Dashboard breakpoints:
  - `< 768px` — single column, sidebar becomes a drawer.
  - `768px – 1279px` — two-column grid (status + chart, secondary panels wrap).
  - `≥ 1280px` — three columns: `1.15fr / 1fr / 0.85fr`.
- Sidebar width animates between 272px and 76px; the content padding compensates
  (`lg:pl-[272px]` / `lg:pl-[76px]`).

## Adding a colour accent

1. Add the variable to `:root` **and** the `.dark` block in `src/styles/tokens.css`.
2. Reference it in components through `var(--color-…)` or an arbitrary Tailwind value
   (`bg-[var(--color-primary)]`).
3. If it is a chart series, add a `--chart-*` token and consume it in the chart organism.
