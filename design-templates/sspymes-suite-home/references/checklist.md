# Suite-home checklist (gate before emitting)

Check every row against the emitted `index.html`. P0 rows block emission.

## P0 — must all be true

- [ ] Single self-contained file: inline CSS + one inline script + inline
  SVG only; zero external CSS/JS/font/image requests (brand faces travel
  as embedded base64 subsets, never as links).
- [ ] Sora/DM Sans actually render — verified on a machine without the
  fonts installed, not just declared in the stack.
- [ ] Every color/face/spacing/radius comes from the active DESIGN.md
  (SSPyMes+ Core); no invented tokens, no raw indigo accent.
- [ ] Body text meets WCAG AA (4.5:1): suite hues never carry small text;
  dark suite tones carry the lockup and CTA labels.
- [ ] All five craft states render: loading skeletons, populated cards,
  unavailable suite (`Solicitar acceso` + toast), coming-soon suite
  (`Avísenme` + toast), palette no-results empty (echo query +
  suggestion).
- [ ] Keyboard complete: `Ctrl/⌘K` and `/` open the palette, `↑↓` move,
  `Enter` runs, `Esc` closes; every card CTA reachable by `Tab` with a
  visible focus ring; icon-only buttons have `aria-label`.
- [ ] Quick actions create without entering the suite; actions on
  unlicensed suites route to the license request, never to a dead end.
- [ ] Attention inbox is severity-ordered, every row names its suite,
  and license-gated rows resolve to the request flow.
- [ ] Fiscal dates are computed from today (D-104 = 15th of next month,
  D-151 = last business day of February, aguinaldo = Dec 20); urgency
  pills by distance; nothing hardcoded that can go stale.
- [ ] Activation strip (when shown) has a `progressbar` role with
  correct values, done/todo step chips, and a working dismiss control.
- [ ] Recents show document + suite + age; news items are dated and come
  from the brief, not invented.
- [ ] Landmarks + heading order: `aside`/`header`/`main`, exactly one
  `h1`, then `h2` sections; toast uses `role="status"`, palette uses
  `role="dialog"` + `aria-modal`.
- [ ] No emoji as icons, no gradients, no left-border card accents, no
  colored progress bars, no invented metrics; demo content badged.
- [ ] Responsive with no horizontal scroll at 1440 / 768 / 390px;
  sidebar collapses to rail, then hides; grids go 4 → 2 → 1.
- [ ] `prefers-reduced-motion` disables skeletons/transitions/pulse.
- [ ] `data-od-id` on sidebar, topbar, page-head, suite-grid,
  admin-grid, palette, footer.

## P1 — should all be true

- [ ] Numbers use tabular numerals; dates in `es-CR` format.
- [ ] Suite symbols legible at 22px (sidebar rows) and 84px (card hero);
  disabled suites grayscale without losing label legibility.
- [ ] State is never color-only: every status has explicit text.
- [ ] Favorites persist across reload (`localStorage`) with toast
  confirmation; toasts auto-dismiss and never stack.
- [ ] Zero console errors; palette filters 100+ items without lag.
