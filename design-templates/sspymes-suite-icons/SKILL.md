---
name: sspymes-suite-icons
description: |
  Slide deck for the four SSPyMes+ suite symbols (Contable, Ventas,
  Proveeduría, RRHH) — final kits for Ventas (D16b) and RRHH (C2),
  R3 set for Contable and Proveeduría, all with official-guide
  treatment (objectBoundingBox gradients, 0.16 node-only shadow).
  Shows brand/flat/white versions, scale behavior, Home application
  and the rules for adding a fifth suite. Use when the brief asks to
  present, review or approve suite identity.
triggers:
  - "suite icons"
  - "iconos de suites"
  - "suite identity deck"
  - "presentar suites"
  - "brand deck suites"
od:
  mode: deck
  preview:
    type: html
    entry: example.html
  design_system:
    requires: true
    sections: [color, typography, layout, components]
  example_prompt: "Present the four SSPyMes+ suite icons as a review deck: brand treatment, versions, scale, Home application and approval checklist."
---

# SSPyMes+ Suite Icons Deck

Senior brand-identity deck presenting the suite set: final kits for
**Ventas (D16b)** and **RRHH (C2 Equipo)**, R3 for Contable and
Proveeduría. Same visual language as the official Soluciones SS /
SSPyMes+ guide (navy + premium yellow, Sora / DM Sans / JetBrains
Mono), same slide-deck navigation contract as every `od.mode: deck`
template.

## Build order

1. Start from `example.html` verbatim. Do not rebuild the shell.
2. Suite artwork lives in `assets/symbols/`:
   `ventas-{master,mono,color,on-dark,small}.svg` and
   `rrhh-{master,mono,color,on-dark,small}.svg` (final kits),
   `r3-contable-*` / `r3-proveeduria-*` (R3, still current for those
   suites). Never hand-edit geometry in the HTML — replace the asset
   and keep the `<img>` reference.
3. `brand` = large cards and brand moments only (gradients + 0.16 node
   shadow, same recipe as `isotipo.svg`). `flat` = dense UI (tables,
   rails 16–24 px). `white` = navy sidebar only.
4. Honest notes stay on the slides: Proveeduría loses detail at 16 px
   and needs a small cut; Ventas and RRHH ship a small cut for
   16–20 px.

## Hard nos

- No recoloring the SVGs via CSS filters except the licensed-state
  grayscale already shown on slide 06.
- No gradients outside large brand surfaces.
- No Lucide icons as suite symbols; Lucide stays for functional UI.
