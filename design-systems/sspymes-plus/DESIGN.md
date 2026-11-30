# Design System Inspired by SSPyMes+

> Category: Productivity & SaaS
> Enterprise ERP for Costa Rican SMEs. Operational clarity, licensed product suites, command-palette-first navigation.

Source condensed from the SSPyMes+ Core `DESIGN.md` (brand pipeline output:
prose, `brand.json`, tokens, assets, logos). That document stays the source
of truth; this package is its portable agent-facing contract. Where the two
disagree on a value, the Core document wins and this package must be re-synced.

## 1. Visual Theme & Atmosphere

SSPyMes+ looks like the tool a careful accountant trusts: a light
operational canvas (`#f8fafc`) that keeps dense work readable, a deep-navy
shell (`#0b1d3a`) that frames navigation without competing with content,
and exactly one action blue (`#0f5daa`) marking the single most important
control per screen. Surfaces stay flat with hairline borders (`#e5e7eb`);
elevation is a whisper, never a shadow statement. Nothing glows, nothing
gradients, nothing is glass — operational surfaces earn trust by restraint.

The brand mark is a dual-crescent S in yellow and blue with a Sora
wordmark; the mark never goes monochrome in product surfaces. Product
suites are licensed siblings, not features: each carries its own hue
(Contable blue, Ventas green, Proveeduría orange, RRHH violet) bound to a
shared brand-yellow core, and every suite symbol must remain legible as
pure geometry — license state is always carried by explicit text
(`Habilitado`, `Requiere licencia`, `Próximamente`), never by color alone.

**Key Characteristics:**
- Light canvas `#f8fafc`, white surfaces, navy shell `#0b1d3a`
- One action blue `#0f5daa` with darker hover/active steps
- Hairline `#e5e7eb` borders, hairline-soft inner separators
- Suite hues identify suites only; body text stays on ink/muted
- Tabular numerals on every amount, date, and folio

## 2. Color Palette & Roles

### Background Surfaces
- **Canvas** (`#f8fafc`): page background for operational screens.
- **Surface** (`#ffffff`): cards, panels, topbar, dialogs.
- **Navy** (`#0b1d3a`): sidebar shell, footer of navigation; secondary
  navy `#12294d` for nested depth.
- **Neutral tint** (`#f1f5f9`): icon tiles, disabled fills, skeleton base.

### Text & Content
- **Ink** (`#0f172a`): primary text, lockups, amounts.
- **Secondary** (`#475569`): list labels, descriptions.
- **Muted** (`#64748b`): sublines, metadata; reserved for non-essential
  captions, never for form values.
- **Faint** (`#94a3b8`): eyebrows, placeholders, disabled hints.

### Brand & Accent
- **Action blue** (`#0f5daa`): primary actions, links, focus, the one
  focal element per screen. Hover `#0c4e91`, active `#0a4379`.
- **Brand yellow** (`#f2b200`): suite-symbol core, environment and demo
  markers; never a text color on light surfaces.
- **Suite hues**: Contable `#075bff` / dark `#001a5f`, Ventas `#16a34a` /
  dark `#14532d`, Proveeduría `#ea580c` / dark `#431407`, RRHH `#7c3aed` /
  dark `#4c1d95`. Dark tones carry small text; bright tones never do.

### Status Colors
- **Success** (`#16a34a` on `#eaf7ef`): habilitado, accepted, reconciled.
- **Warning** (`#d97706` on `#fdf3e3`): vencimientos próximos, borradores.
- **Danger** (`#dc2626` on `#fdecec`): vencido, bloqueante.
- **Neutral** (`#475569` on `#f1f5f9`): requiere licencia, inactivo.

## 3. Typography

- **Display: Sora** — page titles, section headings, lockups, wordmark.
  Page titles are `2xl` bold with tight tracking; never Inter, Roboto, or
  a system fallback standing in.
- **Body: DM Sans** — all UI copy, labels, tables, forms at 15px base
  with 1.5 line-height. Compress layout with density, never by shrinking
  the base size.
- **Mono: JetBrains Mono** — consecutive numbers, cédula jurídica,
  invoice keys, token values. Never body copy.
- Scale: label 12px, small 13px, body 15px, H3 18px, H2 20px,
  section 24px, H1 30px, display 36px. Eyebrows are 11px uppercase with
  wide tracking; captions are 11–12px muted.

## 4. Spacing, Layout & Density

- 4px base scale (4/8/12/16/20/24/32/48); content max 1280px with
  24/20/16px gutters across desktop/tablet/phone breakpoints.
- Suite grids run 4 → 2 → 1 columns; DS-04.1 shell composes SuiteRail 104px
  + SuiteCollapsibleModuleSidebar 248px on desktop ≥1280px and a derived
  compact drawer below that, while the topbar persists.
- Page header: title left with dated subline, demo chip and actions
  right-aligned on the same row. Operational headers compress padding,
  not type size.
- Data tables (each suite owns its own): sticky header, 52px rows,
  16px cell padding, caption-size header labels — always the shared
  table component, never a duplicated table.

## 5. Components

- **Sidebar**: navy, wordmark, `Inicio` active pill, one admin link,
  `SUITES DISPONIBLES` rows (22px symbol + name + license dot),
  `SOPORTE` group, org card. Desktop ≥1280px uses SuiteRail 104px +
  SuiteCollapsibleModuleSidebar 248px; compact uses a derived drawer.
- **Topbar** (56px, sticky): collapse control, environment pill,
  `Operativo` status with pulse, global search trigger (`Ctrl/⌘K`),
  help, notifications with unread dot, user chip.
- **Suite card**: license pill + favorite star, 84px symbol hero,
  `SSPyMes+ / <Suite>` lockup in the suite dark tone, three module rows,
  full-width CTA (`Abrir suite`, `Solicitar acceso`, `Avísenme`).
- **Today panels**: quick actions (create without entering the suite),
  severity-ordered attention inbox, Costa Rica fiscal calendar with
  computed deadlines (IVA D-104, CCSS/INS, D-151, aguinaldo).
- **Command palette**: overlay dialog grouping Suites / quick actions /
  recents / administration; full keyboard operation; an honest empty
  state that echoes the query with suggestions.
- **Forms**: visible labels, validation on blur (never on first
  keystroke), error text next to the field, submit locks while pending.

## 6. States, Accessibility & Motion

- Every surface renders loading (skeletons, ~700ms, skipped under
  `prefers-reduced-motion`), populated, unavailable, coming-soon, and
  empty states. License gating routes to the request flow, never to a
  dead end.
- Body text meets 4.5:1 against canvas and surface; muted metadata stays
  out of form values; focus is a visible double ring (`--focus-ring`).
- Landmarks (`aside`/`header`/`main`), exactly one `h1`, sequential
  headings; toasts use `role="status"` with `aria-live="polite"`, dialogs use `role="dialog"` +
  `aria-modal`.
- Motion is 150ms micro / 200ms state-change with `cubic-bezier(0, 0, 0.58, 1)`;
  exit is faster than enter; reduced-motion disables skeletons, pulses,
  and transitions.
- Density is a layout choice: airy marketing, standard operations,
  dense tables — the type scale does not change between them.

## 7. Voice, Copy & Localization

- Product copy is es-CR: `Computadora` never `ordenador`, formal `usted`
  in empty states, dates as `8 de noviembre de 2026`.
- Numbers use `₡` with thousands separators and tabular figures; demo
  content is always explicitly badged `Datos de demostración`.
- Never invent metrics, versions, or uptime claims; placeholders are
  labeled, never `lorem ipsum`.
- Toasts confirm every consequential action (favorites, license
  requests, activation steps) and never stack.

## 8. Hard Nos (Anti-Patterns)

- No Inter, Roboto, or system fallbacks standing in for Sora/DM Sans.
- No bright-blue literals or legacy-navy literals in components — use
  accent and foreground tokens.
- No 14px base UI text, no 44px controls, no 8px default radius, no
  dark-mode styling: none match the shipped product.
- No duplicated tables, headers, or sidebars — use the shared component.
- No colour-only status, glowing shadows, gradients on operational
  surfaces, glassmorphism, or 3D/glossy logo treatments.
- No rounded card with a colored left-border accent; no emoji as icons.
- The home orients, launches, resumes, and reminds — it is not a KPI
  dashboard and must not become one.

## 9. Shell DS-04.1 (Shared, Call — Don't Copy)

- Single composition, consumed — never re-implemented per project:
  `SidebarProvider.d-root > SuiteAppShell(SuiteRail 104px +
  SuiteCollapsibleModuleSidebar 248px) > SidebarInset.d-inset >
  PortalDesktopContentColumn(WebShellTopBar 56px + PageShell)`.
- Desktop ≥1280px is the reference geometry: exact widths, 0 overflow,
  0 console errors, 0 external requests. Compact <1280px is a derived
  representation with a real drawer, never `MobileAppShell`.
- Module content lives only inside `PageShell`; shell CSS/JS lives only
  in the versioned runtime (`assets/runtime/0.2.0-ds041/`). Projects ship
  experiences, not shells.
- Feedback contract: compact navigation and notifications close the drawer,
  show a `role="status"` toast with `aria-live="polite"`, and return focus
  to the trigger. Active icon uses `#059669`.
- Honest copy: “componentes reales, composición adaptada”. No claims of a
  complete `CloudSuiteAppShell`/`DesktopAppShell`, no Tauri modeling, no
  accessibility certification. Primary review path is the full-tab preview.
