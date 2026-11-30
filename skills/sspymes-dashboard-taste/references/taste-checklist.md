# Taste checklist — SSPyMes+ dashboard (5 min)

Use after enterprise-dashboard generation, before design-audit gate.
Mark FAIL with `file:line`.

## 1. Tokens
- [ ] `grep -rn "#[0-9a-fA-F]\\{6\\}" index.html` only hits inside `:root` block.
- [ ] No `#0077d9 #1677d9 #2563eb #075bff #001b3d` literals outside tokens.
- [ ] Spacing uses `--space-*`, no `3px/7px/9px/10px/11px` literals.
- [ ] Radius 12px cards/controls, 16px sheets, pill only chips/avatars.

## 2. KPIs
- [ ] Exactly 3. 4+ = FAIL prioritisation.
- [ ] Each: label 13px muted > value Sora 24-30 tabular > `+₡X (+Y % vs mes)` + arrow + semantic color > optional context > `Ver detalle`.
- [ ] No vanity (`vistas`, `transacciones` sin monto). Missing = `—` + `Sin datos del período`.
- [ ] Same figure not repeated in KPI + side list.

## 3. Chart
- [ ] One question, smallest chart (bar/line default, stacked for composition, ref-line for threshold).
- [ ] Series: income `--accent`, expenses `--warning`, net `--success`, prev `--muted`. No `--danger` for normal gasto.
- [ ] Axes labelled, unit in subtitle, legend only if >1 series.
- [ ] `:focus-visible` ring on bars/points, tooltip with period + series + `₡`.
- [ ] No-data frame preserved.

## 4. Table
- [ ] `<caption>` or `aria-label`, sticky header, 52px rows, 16px pad.
- [ ] Amounts right + tabular + `₡1.234.567,89`, dates `dd/mm/aaaa`.
- [ ] Footer totals = sum of visible/filtered rows.
- [ ] Truncation keyboard-accessible. First col sticky on mobile scroll.

## 5. States + shell
- [ ] Skeleton geometry == final (`1.2fr 1fr 1fr` vs `repeat(3,1fr)` = FAIL shift).
- [ ] Empty / no-results distinct, error with retry, partial isolates to card.
- [ ] No `Vista` / demo switcher in shipped chrome. Footer `Datos de demostración` if mock.
- [ ] Grid `104px 248px 1fr`, controls 50px, targets >=44px, `prefers-reduced-motion` collapses to static.
- [ ] Holds 1440x900 / 1280x800 / 768x1024 / 390x844, no page h-scroll.

## 6. Voice es-CR
- [ ] `Noviembre 2026`, `8,4 %` nbsp, no tuteo, `cédula jurídica / consecutivo / comprobante electrónico`.
- [ ] Insights 3-5, each number + next step link. No `keep monitoring`.

Score: 0 FAIL = pass to audit. 1-2 FAIL = fix now. 3+ = regenerate section.
