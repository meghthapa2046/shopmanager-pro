# Design Brief — Shop Management Dashboard

**Tone:** Refined Utilitarian. Clean, grid-based, operational. Enterprise productivity dashboard prioritizing clarity and scanability over decoration.

**Theme Support:** Dual light/dark mode with class-based toggle (`.dark` on `<html>` root). Light mode is cool + professional; dark mode is high-contrast for extended focus sessions. Both themes equally polished — no default bias. Toggle persists to localStorage.

**Color Palette:**

| Token | Light (L C H) | Dark (L C H) | Purpose |
|-------|---------------|-------------|---------|
| Primary | 0.55 0.15 195 | 0.7 0.16 195 | Teal. Navigation, primary actions, active states. |
| Secondary | 0.92 0.04 70 | 0.24 0.02 70 | Warm neutral. Secondary buttons, muted states. |
| Accent | 0.63 0.18 145 | 0.7 0.15 145 | Emerald. Success states, approved transactions. |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Deep red. Warnings, deletions, negative states. |
| Background | 0.98 0.01 70 | 0.14 0.01 220 | Page surface. Cool white/very dark blue. |
| Card | 1.0 0.01 70 | 0.18 0.01 220 | Elevated surfaces. 1 px lighter than background. |
| Border | 0.88 0.02 220 | 0.28 0.01 220 | Subtle dividers. Always semantic, never decorative. |
| Foreground | 0.18 0.02 220 | 0.92 0.01 220 | Body text. Supports AA+ contrast. |

**Charts:** Teal (primary), Violet, Lime, Orange, Pink. Saturated palette for distinct series recognition.

**Typography:**

| Layer | Font | Scale | Weight | Usage |
|-------|------|-------|--------|-------|
| Display | Satoshi | 32/28/24/20 px | 600, 700 | Page titles, dashboard section headers. |
| Body | DM Sans | 16/14/12 px | 400, 500, 600 | Content text, labels, form inputs. |
| Mono | Geist Mono | 13/12 px | 400, 500 | Financial tables, invoice numbers, code snippets. |

**Shape Language:**
- **Border radius:** 4px (compact, utilitarian feel).
- **Elevation:** Subtle borders + light shadows. No gradients, no transparency tricks.
- **Density:** Tight vertical rhythm (px-3 py-2 for compact tables, px-4 py-3 for spacious cards).

**Structural Zones:**

| Zone | Treatment |
|------|-----------|
| Header | `bg-card border-b border-border`. Title + role badge + export buttons. Sticky on scroll. |
| Sidebar | `bg-sidebar border-r border-sidebar-border`. 240px fixed. Navigation links with icons. Role selector at bottom. |
| Main Content | `bg-background`. Grid layout: top KPI metrics (4-column), transaction tables (full-width), reports/charts (2-column). |
| KPI Cards | `bg-card border border-border rounded-md`. Hover: `border-primary/30`. Metric + sparkline. |
| Tables | Striped rows via `bg-muted/30` on even rows. Header: uppercase, small, `text-foreground/70`. Print-optimized. |
| Footer | Optional. `bg-muted/20 border-t border-border`. Pagination or export CTA. |

**Component Patterns:**
- **Buttons:** Primary (teal bg, white text), Secondary (light bg, dark text), Destructive (red bg, white text). 8px padding, 4px radius.
- **Forms:** 2-column layout on md+ screens, single column on mobile. Labels above inputs. Error state: red bottom border + destructive text.
- **Modals:** Centered, max-width 600px, backdrop blur. Header with close button.
- **Status badges:** Emerald for approved/completed, orange for pending, red for rejected/overdue, gray for draft.
- **Data tables:** Sortable headers (underline on hover). Row selection via checkbox. Sticky header on scroll.

**Motion:**
- **Entrance:** Fade-in (200ms) + slide-down (4px). Applied to modals, new rows, alerts.
- **Interaction:** Smooth transitions (300ms) on all color/border changes. Hover states on buttons, links, rows.
- **Loading:** Pulse-subtle (2s) on placeholder cards and table cells.
- **No bounce, no overshoot.** All cubic-bezier(0.4, 0, 0.2, 1).

**Print Optimization:**
- Invoices/receipts render on white background with black text (CSS media query: `@media print`).
- Sidebar, header buttons, navigation hidden.
- Card borders remain visible for section delineation.
- Tables use full width, compact spacing.
- Chart colors remain saturated for clarity.

**Roles & Visual Hierarchy:**
- **Admin:** Full access. Sidebar shows all sections (Dashboard, Transactions, Stock, Accounts, Staff, Reports).
- **Store Manager:** Limited access. Hides Staff records, shows approved transactions only.
- **Store Keeper:** Stock entry only. Dashboard shows inventory alerts, transaction list minimal.
- **Visual cue:** Role badge in header (top-right) and sidebar (bottom). Primary color for Admin, secondary for Manager, muted for Keeper.

**Signature Detail:**
Role-aware sidebar with status indicator dots. Green (online), amber (idle), gray (offline) next to user role. Reinforces multi-user, operational context. Never generic.

**Constraints:**
- Theme toggle button in header (top-right, compact icon button + label).
- Persistent theme preference via localStorage key `theme` (`light` | `dark`).
- System theme preference fallback if no localStorage value.
- Max content width: 1400px on 2xl screens.
- Container: centered with 2rem padding.
- Never use raw hex colors. Always resolve via CSS variables.
- All interactive elements keyboard-accessible. Focus state: 2px ring in ring color.
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1400px).
