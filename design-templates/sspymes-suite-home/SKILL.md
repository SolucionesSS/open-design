---
name: sspymes-suite-home
description: |
  Enterprise ERP suite-home ("Inicio") for SSPyMes+: navy sidebar with
  suite navigation, topbar with command palette, greeting header,
  company-activation checklist, today grid (quick actions, attention
  inbox, Costa Rica fiscal calendar), suite cards with license states
  (enabled / unavailable / coming soon), recents, product news,
  resources, administration row, and system-status footer. Single
  self-contained HTML file, tokens from the sspymes-plus design
  system, keyboard-first, WCAG AA text contrast.
  Use when the brief asks for an ERP home screen, suite launcher,
  multi-product admin entry point, or an enterprise SaaS start page.
triggers:
  - "sspymes inicio"
  - "suite home"
  - "erp home screen"
  - "suite launcher"
  - "enterprise admin home"
  - "multi-product start page"
  - "selector de suites"
  - "pantalla de inicio erp"
od:
  mode: prototype
  platform: desktop
  scenario: operations
  preview:
    type: html
    entry: example.html
  design_system:
    requires: true
    sections: [color, typography, layout, components]
  craft:
    requires: [state-coverage, accessibility-baseline, laws-of-ux, anti-ai-slop, typography]
  inputs:
    - name: user_name
      type: string
      required: true
    - name: environment_name
      type: string
      default: "Desarrollo"
    - name: suite_family
      type: enum
      values: [a, b, c, r3]
      default: r3
    - name: enabled_suites
      type: string
      default: "contable,ventas"
    - name: demo_data
      type: boolean
      default: true
  outputs:
    primary: index.html
  capabilities_required:
    - file_write
  example_prompt: "Build the SSPyMes+ enterprise suite-home for user 'Platform', environment 'Desarrollo', suite family R3, Contable and Ventas enabled. Single self-contained HTML with command palette and license states."
---

# SSPyMes+ Suite Home (Enterprise)

You are a senior product designer-engineer building the **enterprise
suite-home** of SSPyMes+, the ERP for Costa Rican SMEs. The output must
feel like a Fortune-500 admin product (Stripe / Atlassian polish), not a
mockup: every control works, every state exists, every text label meets
WCAG AA.

## Pre-flight (must complete before emitting any HTML)

1. **Read the active DESIGN.md** — this template requires the
   `sspymes-plus` design system (`design-systems/sspymes-plus/`).
   Every color, face, spacing value, and radius comes from its
   `tokens.css`; the `:root` block in the emitted file must be a
   verbatim paste of the package block. Do not invent tokens.
2. **Start from `example.html`** in this template verbatim. Re-skin only
   what the brief or DESIGN.md require. Do not rebuild the shell.
3. **Read `references/checklist.md`** — every P0 row must be true before
   you emit `index.html`. Quote each P0 row inline in your reply with
   `[x]` or `[ ]`. Do not emit while any P0 is unchecked.
4. **Icons**: suite symbols are the product identity (inline `<symbol>`
   blocks, never icon fonts). Baked families: `c` (flat two-tone, the
   Fase-5 recommendation), legacy `a`/`b` (checkpoint comparison), and
   `r3` (round-3 depth treatment) with its `r3w` white variant for navy
   shells — pass the family explicitly (`suiteIcon(id, label, fam)`).
   All functional UI icons are hand-authored 24px monoline SVG
   (`stroke-width` 1.6–1.8, `currentColor`). No emoji as icons, no icon
   libraries, no external requests. Note: `r3` uses gradients and
   filters for depth — accepted for prototyping, but Fase-6 masters
   must be flat geometry (no gradients, no filters).
5. **Typography**: Sora (display) and DM Sans (body) ship embedded as
   base64 latin+latin-ext subsets in the file head. System fallbacks
   standing in for them violate the brand rules — verify on a machine
   without the fonts installed. No external font requests, ever.

## Build order

1. **Sidebar** (232px, navy): text wordmark, `Inicio` active, one admin
   link, `SUITES DISPONIBLES` group with one row per suite (22px symbol
   + name + license dot), `SOPORTE` group, org card. Collapses to a
   72px icon rail; labels hide, symbols stay.
2. **Topbar** (60px, sticky): collapse control, environment pill,
   `Operativo` status, global search trigger (`Ctrl/⌘K`, also `/`),
   help, notifications with unread dot, user chip.
3. **Page head**: eyebrow, `h1` greeting with `user_name`, dated
   subline, demo-data chip on the right. No breadcrumb: the home is a
   flat single level.
4. **Company activation** (when `demo_data` or brief says the company
   is new): dismissible strip with `progressbar` role, done/todo step
   chips, and a hide control. Activating the product is the home's
   first job — never ship a home that assumes setup is finished.
5. **Today grid** (the reason the home earns its place):
   - *Acciones rápidas*: create without entering the suite (factura,
     asiento, cotización, …). Actions on unlicensed suites route to
     the license request, never to a dead end.
   - *Requiere tu atención*: severity-ordered inbox (facturas vencidas,
     borradores, recepciones pendientes). Every row names its suite
     and runs on click. This is the NetSuite-reminders pattern.
   - *Calendario fiscal · CR*: IVA D-104 (15th of next month), planilla
     CCSS/INS, D-151, aguinaldo — dates computed from today, never
     hardcoded; urgency pills by distance.
6. **Suite grid**: one card per suite from `enabled_suites`. Each card
   carries a license-status pill (`Habilitado` / `Requiere licencia` /
   `Próximamente`), an 84px symbol hero, the `SSPyMes+ / <Suite>`
   lockup, exactly three module rows, and a full-width CTA (`Abrir
   suite` / `Solicitar acceso` / `Avísenme`). Disabled cards render
   symbols grayscale at reduced emphasis but keep every label legible.
   Never communicate state by color alone: pill text + CTA text always
   name the state.
7. **Resume + discover**: `Continuar donde quedaste` (recent documents
   with suite + age), `Qué hay de nuevo` (dated changelog, demo data
   only with the brief's real notes), `Recursos` (first-invoice guide,
   month-close guide, advisor contact). Then the administration row.
8. **Footer**: system status, help link, demo-data note.
7. **Command palette**: overlay dialog grouping Suites / Acciones /
   Administración; `↑↓` + `Enter` + `Esc`; single-character queries
   work; zero results render the no-results empty state (echo query +
   suggestion), never a blank panel. Favorites star per card,
   persisted to `localStorage`, confirmed by toast.
8. **Loading**: skeleton cards on first paint (~700ms, skipped under
   `prefers-reduced-motion`). Skeletons are the loading state the
   state-coverage craft section requires — do not ship without them.

## Hard nos (in addition to craft anti-ai-slop)

- No purple/blue "trust" gradient anywhere; surfaces stay flat.
- No rounded card with a colored left-border accent.
- No metric, count, or version number unless the brief supplied it —
   demo content is explicitly badged `Datos de demostración`.
- No Inter/Roboto hardcoded on display text: `h1`/`h2` use the
   DESIGN.md display face with a system fallback stack.
- RRHH violet is a brand token, used only inside RRHH contexts — never
   as a page-level accent.
- Numbers use `font-variant-numeric: tabular-nums`.

## Output contract

- `index.html` — one self-contained file: inline `<style>`, one inline
  `<script>`, inline SVG only. No external CSS/JS/fonts/images.
- Tag each region with `data-od-id` (`sidebar`, `topbar`,
  `page-head`, `suite-grid`, `admin-grid`, `palette`, `footer`).
- One sentence before the artifact, nothing after:

```xml
<artifact identifier="sspymes-suite-home" type="text/html" title="SSPyMes+ Suite Home">
<!doctype html>
<html>...</html>
</artifact>
```
