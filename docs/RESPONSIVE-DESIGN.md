# Responsive Design

Breakpoints follow Tailwind defaults. The layout adapts in three main stages.

## Breakpoint behaviour

| Viewport | Shell | Dashboard grid | Tables |
| --- | --- | --- | --- |
| `< 768px` | Sidebar hidden, hamburger opens a drawer overlay; topbar condenses (search shrinks, profile shows avatar only) | single column stack | horizontal scroll inside `.overflow-x-auto` |
| `768px – 1023px` | Sidebar still a drawer | 1 column, metric cards 2-up | same |
| `1024px – 1279px` | Sidebar fixed at 272px (collapsible to 76px) | two columns: status/promo + chart/activity; secondary panels wrap below | full width |
| `≥ 1280px` | Sidebar fixed | three columns `1.15fr / 1fr / 0.85fr` | full width, CPU bars visible |
| `≥ 1536px` | Sidebar fixed | three columns with wider chart | CPU percentages and chevrons revealed |

## Implementation notes

- The sidebar animates width (`w-[272px]` ↔ `w-[76px]`) and the content compensates with
  `lg:pl-[272px]` / `lg:pl-[76px]` so no layout jump occurs.
- `SidebarContext` holds both `collapsed` (desktop) and `mobileOpen` (drawer); the overlay is
  rendered only under `lg`.
- Metric cards use `grid-cols-1 md:grid-cols-2 xl:grid-cols-4`.
- `ResponsiveContainer` from Recharts measures its parent, so the chart height is set on a wrapper
  (`h-[220px]`) and the width follows the column.
- Long strings use `truncate` with `min-w-0` on their flex parent to prevent overflow; specs text in
  the server list truncates instead of wrapping.
- Tables are wrapped in `overflow-x-auto` rather than switching to card layouts, keeping data
  scannable on tablets.

## Testing responsiveness

```bash
npm run dev
# then resize to 360×800, 768×1024, 1440×900 and check:
#  - drawer opens and closes
#  - no horizontal page scroll
#  - chart redraws without clipping
#  - header date card wraps under the title on small screens
```
