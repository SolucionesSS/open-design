# SSPyMes+ Usage

Design System package guide for OpenDesign agents and reviewers.

## Read Order

1. Read this file first to understand the package contract.
2. Read `DESIGN.md` for visual intent, constraints, and anti-patterns — §9 owns the DS-04.1 shell.
3. Paste `tokens.css` into the first artifact `<style>` block before writing component CSS — the `:root` block is canonical and must not be re-typed.
4. Use `components.manifest.json` for the compact component inventory; open `components.html` when exact selectors or states matter.
5. For app shells, call — don't copy — the versioned runtime in `assets/runtime/0.2.0-ds041/` and mount `PageShell` for module content. See `preview/shell-desktop.html` and `DESIGN.md §9`.
6. Inspect `preview/` pages when a visual sanity check is useful.

## Design Highlights

- Light operational canvas (`#f8fafc`), deep-navy shell (`#0b1d3a`), one action blue (`#0f5daa`).
- Sora display / DM Sans body / JetBrains Mono numerals; tabular numerals on every amount.
- Shared shell DS-04.1: SuiteRail 104px + Sidebar 248px + Topbar 56px + PageShell; projects ship experiences, not shells.
- Four licensed suites: Contable blue, Ventas green, Proveeduría orange, RRHH violet, brand-yellow core; license is always a text state, never color-only.
- Command palette (`Ctrl/⌘K`, also `/`) is the primary navigation contract, not a bonus.
- Hairline borders, flat surfaces, whisper elevation; no gradients, no glow, no glass.

## Do

- Preserve the schema token names exactly so cross-brand switching stays reliable; brand-only tokens live in `BRAND_EXTENSIONS["sspymes-plus"]`.
- Use `--accent` for the single most important action per screen; suite hues identify suites, never generic actions.
- Reuse component groups from `components.manifest.json` before inventing new controls.
- Badge every demo number with an explicit demo-data note; never invent metrics.
- Keep body copy at 15px with 1.5 line-height; compress layout with density, not by shrinking type.

## Avoid

- Avoid raw hex values outside the copied `:root` token block.
- Avoid system fallbacks standing in for Sora/DM Sans; the faces ship embedded in artifacts.
- Avoid Inter/Roboto accents, bright-blue literals, 44px controls, and 8px default radii — none match the shipped product.
- Avoid colour-only status, glowing shadows, gradients on operational surfaces, and 3D/glossy logo treatments.
- Avoid turning the home into a KPI dashboard — each suite owns its dashboard; the home orients, launches, resumes, and reminds.
