---
name: sspymes-dashboard-taste
description: |
  Taste layer for SSPyMes+ operational dashboards (es-CR). Use after
  sspymes-enterprise-dashboard generates structure and before
  impeccable-design-polish. Fixes density, hierarchy, rhythm, chart/table
  craft, and states without redefining tokens. Reuses SSPyMes+ Core.
triggers:
  - "dashboard taste"
  - "pulir dashboard"
  - "taste dashboard"
  - "densidad dashboard"
  - "kpi hierarchy"
  - "cockpit density"
  - "resumen contable"
  - "accounting overview"
od:
  mode: utility
  category: design-systems
  surface: web
  platform: desktop
  scenario: finance
  design_system:
    requires: true
    sections: [color, typography, layout, components]
  craft:
    requires: [typography, color, state-coverage, accessibility-baseline, laws-of-ux]
  example_prompt: "Aplica sspymes-dashboard-taste al accounting overview: 3 KPIs con delta absoluto, tabla con totales, gráfico con tokens, skeleton con misma geometría, y estados completos."
---

# SSPyMes+ Dashboard Taste

Thin taste wrapper. It does NOT generate layout from scratch, does NOT
pick palettes, does NOT invent components. Structure comes from
`sspymes-enterprise-dashboard`, gates from `sspymes-design-audit`,
evidence from `ui-ux-pro-max --domain chart|ux`, final pass from
`impeccable-design-polish`.

## When to use vs other skills

- `sspymes-enterprise-dashboard` first: shell 104+248, 3 KPIs, chart + insights + table, es-CR data rules.
- This skill second: density, hierarchy, rhythm, chart/table craft, redundancy, states tone.
- `sspymes-design-audit` third: P0/P1/P2 gate, score >= 20/24.
- `impeccable-design-polish` last: micro-polish, motion, harden.
- NEVER use `design-taste-frontend` / `gpt-taste` for dashboards: they target
  landing pages (AIDA, hero 2-line rule, bento, GSAP pin). Local
  `taste-skill/SKILL.md:35` says explicitly: Not dashboards, not data tables.

## Non-negotiable inputs (reuse enterprise-dashboard)

1. Company (name + cédula jurídica in switcher), 2. Period (`Noviembre 2026` + comparison), 3. Audience (all-day accountant, density > whitespace), 4. One primary action (`Registrar asiento`).

## Taste rules

### 1. Density = cockpit, not gallery
- `VISUAL_DENSITY 8-10`: gaps 16px KPI, 24px sections, card padding 16px.
- No card boxes for metrics when 1px hairline + tabular numbers suffice.
- Numbers: Sora 600/700 `clamp(24px,2.2vw,30px)`, `letter-spacing -.03em`, `tabular-nums`, `₡1.234.567,89`.
- Never 14px base to fit more. Use Grande `data-ui-size` (54/58/60/44/20).

### 2. Hierarchy: one question per zone
Order: Where am I > Period > How are we doing (3 KPIs) > Why (1 chart) > What needs attention (3-5 insights with number + next step) > What happened (6-8 rows) > What can I do (1 action).
- `h1` Sora 24px, KPI value 24-30px is the dominant element by intent.
- Eyebrow max 1 per 3 sections. No `·` chains, no em-dash flourishes.
- No duplicate counters: same figure in KPI + list is P1.

### 3. Tokens: zero raw hex
- Only 7 canonical: `#f8fafc #ffffff #0f172a #64748b #e5e7eb #0f5daa #f2b200` (yellow brand only).
- Banned in ops UI: `#0077d9 #1677d9 #2563eb #001b3d` literal, `#075bff`, gradients, glass, heavy shadow.
- Spacing from `--space-*` scale only. No `3/7/9/10/11px` literals.
- Radius 12px controls/cards/tables, 16px sheets, pill only chips/avatars.
- `--info` removed: info states use `color-mix(accent 12%, surface)`.

### 4. Chart craft (smallest chart that answers)
- Income `--accent`, expenses `--color-state-warning`, net `--color-state-success`, previous `--muted`. Never `--danger` for normal expenses.
- One y-axis, x = period, unit in subtitle (`Montos en colones`).
- Legend only if >1 series. Tooltip: period + series + formatted amount.
- Focus: visible `:focus-visible` ring (chart SVG `opacity .78` alone fails).
- No 3D/gradients/glow. Max 150ms opacity fade. No-data = same frame + `Sin movimientos en el período` + link.

### 5. Table craft
- TanStack `DataTable`: sticky header 52px rows (58 Grande), 16px cell pad, amounts right + tabular, status = color + text + icon.
- Must have: `<caption>` or accessible name, toolbar (search/filter/density/pagination), footer totals row reconciled with visible set.
- Truncation must be keyboard-accessible (not `title`-only). First column sticky on scroll.
- Dates `dd/mm/aaaa`, `%` as `8,4 %` with nbsp.

### 6. States (all four + partial)
- Loading skeleton mirrors final geometry exactly (e.g. `1.2fr 1fr 1fr`, not `repeat(3,1fr)`). `aria-hidden`, `role=status`.
- Empty: `Sin movimientos en el período` + 1 action. Distinct from no-results (filtered out).
- Error: `No se pudo cargar el resumen` + retry + preserves shell/period.
- Partial: failed KPI shows `—` + card retry, never fails whole dashboard.
- No demo scaffolding in chrome: remove `Vista` selector before ship.

### 7. Shell + voice
- Grid `104px 248px minmax(0,1fr)`, rail `48px` buttons, sidebar `248px`, topbar `56px`.
- Controls 50px (54 Grande), touch targets >=44px. `axis-label` >=12px or AAA.
- es-CR, no tuteo, `comprobante electrónico / consecutivo / cédula jurídica`. Demo labelled `Datos de demostración` in footer. Never invent tax/Hacienda rules.

## Sequence
1. Generate with enterprise-dashboard recipe.
2. Apply this taste file (top 5 fixes only, decisive not churn).
3. Evidence check with `ui-ux-pro-max` (`--domain chart`, `--domain ux`) — no palette output.
4. Gate with design-audit (target 20/24, P0 blocks).
5. Polish with `impeccable-design-polish`.

## Validation (fail = no ship)
- [ ] 3 KPIs, each label + value + absolute delta + % vs previous + optional context + `Ver detalle`.
- [ ] No raw hex outside `:root`, no spacing literals, Sora/DM Sans/JetBrains Mono only.
- [ ] Chart labelled, token colours, focus ring, no-data state.
- [ ] Table caption, totals reconcile, right-aligned tabular amounts.
- [ ] Skeleton = same grid, empty/error/partial exist, no `Vista` andamio.
- [ ] Holds at 1440x900, 1280x800, 768x1024, 390x844. `prefers-reduced-motion` honoured.

## References
- `references/taste-checklist.md` — 5-minute pre-ship check with file:line evidence slots.
