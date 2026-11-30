# Vendored suite symbols (snapshot)

Flat two-tone families (`a-*`, `b-*`, `c-*`) are exact copies of the
concept SVGs from the SSPyMes+ suite-identity review repo:

- Source: `/home/cgranados/code/sspymes-suite-identity/concepts/`
  (`family-a-doble-luna/`, `family-b-retícula/`, `family-c-eje/`),
  files `*-tokens.svg`.
- Snapshot date: 2026-11-08.

Round-3 families (`r3-*` color for light surfaces, `r3w-*` white for
navy shells; `-brand` = color, `-flat` = flat, `-white` = white) are
owned by the icon track in `design-templates/sspymes-suite-icons/`
(round 3, 2026-11-08) and vendored here. The copies inlined in
`example.html` are identical except gradient/filter IDs are namespaced
per symbol (`masa` → `r3-contable-masa`) so shared IDs never collide in
one document. They use gradients and `feGaussianBlur` filters for depth:
fine for prototyping, but Fase-6 production masters must be flat
geometry (no gradients, no filters, no rasters, no text).

## Refresh after Fase 6 (final icon approval)

1. Copy the 12 approved `*-tokens.svg` over these files (keep names).
2. Re-bake: in each of `example.html` and `examples/family-*.html`,
   replace everything between `<!--SYMBOLS-START-->` and
   `<!--SYMBOLS-END-->` with 12 `<symbol id="<family>-<suite>"
   viewBox="0 0 256 256">…</symbol>` blocks built from these files
   (inner SVG content only, drop `<title>`), and set the baked
   `FAMILY` constant in the inline `<script>` to the matching family.
3. Re-screenshot at 1440px and confirm 16px legibility per
   `references/checklist.md`.

Do not hand-edit symbol geometry inside the HTML files.

## Ronda 3 · set pulido `r3` (2026-11-08)

- `r3-<suite>-brand.svg`: misma geometría que `flat`, con el tratamiento de la
  guía oficial (`marca-oficial/.../isotipo.svg`): gradientes `objectBoundingBox`
  y sombra `0.16` solo en los nodos. Uso: tarjetas del Home (fondos claros).
- `r3-<suite>-white.svg`: misma geometría en blanco puro. Uso: sidebar navy.
- `r3-<suite>-flat.svg`: master plano de producción (1–3 tintas, sin filtros).
- `example.html` incrusta `r3-*` (tarjetas) y `r3w-*` (sidebar) entre
  `SYMBOLS-START/END`; `FAMILY = "r3"`. Las familias A/B/C quedan intactas.


## Final aprobado · Ventas (2026-11-09)

La familia C se mantiene como referencia histórica, pero **Ventas** fue rediseñado
y aprobado: dos etiquetas de venta apiladas con perforación real. Sustituye a la
V de barras+arco.

- Fuente: `final-ventas/ventas-{master,mono,color,on-dark,small}.svg`.
- `example.html` usa `#r3-ventas` (color) y `#r3w-ventas` (blanco).
- No volver a introducir el icono anterior de barras+arco ni un documento/página
  con pliegue: ese territorio es de Excel.

## Final aprobado · RRHH (2026-11-10)

El set R3 de RRHH (arco + persona + nodos) quedó superado por la dirección C2:
tres personas con profundidad real, el equipo por delante.

- Fuente: `final-rrhh/rrhh-{master,mono,color,on-dark,small}.svg`.
- `example.html` usa `#r3-rrhh` (color) y `#r3w-rrhh` (blanco).
