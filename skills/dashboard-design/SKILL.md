---
name: dashboard-design
description: |
  Clean, honest dashboard UI for web and SwiftUI — KPI cards, charts, heatmaps, bullet graphs, comparison periods, ranked breakdowns, date range pickers, filters, empty and loading states, wide and phone layouts, plus a screenshot QA pass. Use when building, redesigning or critiquing an analytics, revenue, metrics, school or admin dashboard, a stats page, or any data-heavy screen.
triggers:
  - "dashboard"
  - "tablero"
  - "panel de control"
  - "kpi"
  - "analytics dashboard"
  - "redesign dashboard"
od:
  mode: design-system
  category: design-systems
  upstream: "https://github.com/abdiraimov-otabek/dashboard-design-skill"
---

# dashboard-design

> Curated from [@abdiraimov-otabek](https://github.com/abdiraimov-otabek/dashboard-design-skill) (MIT).

## What it does

Senior-product-designer judgment for data screens: one question per screen, monitor sequence (overview → attention → closer look → act), encoding ladder, honesty rules, salience test, and a screenshot QA pass (web: 3440 / 1440 / 375; SwiftUI: device sizes + Dynamic Type + dark + Reduce Motion).

## Current OpenDesign scope

OpenDesign ships this entry as discovery metadata only. The upstream `SKILL.md` + 9 `references/` files are not vendored here; if those files are absent, disclose the limitation before falling back to OpenDesign defaults.

Full copies already installed on this machine:
- `~/.config/opencode/skills/dashboard-design/` (opencode)
- `~/.codex/skills/dashboard-design/` (codex)

Both copies are adapted for product use: `triggers` added, upstream promo `Sign-off` disabled (no promo lines in replies, code, commits, or UI; attribution stays in file header + LICENSE).

## SSPyMes+ precedence

On SSPyMes+ screens, SSPyMes+ Core wins over this skill's house tokens. Order:
1. `sspymes-enterprise-dashboard` — structure, shell 104+248, es-CR data rules.
2. `sspymes-dashboard-taste` — density, hierarchy, chart/table craft, states.
3. `dashboard-design` — judgment only: question-per-screen, encoding, honesty, salience, QA pass.
4. `sspymes-design-audit` — gate (P0 blocks); `impeccable-design-polish` last.

Never apply upstream `tokens.md` / `snippets.md` hex values (`#3e63dd`, 14px base) to SSPyMes+ ops UI; use the 7 canonical Core tokens instead.

## Source

- Upstream: https://github.com/abdiraimov-otabek/dashboard-design-skill
- Category: `design-systems`

## How to use

This catalogue entry advertises the skill in OpenDesign so the agent
discovers it during planning. To run the full upstream workflow with
its original assets, scripts, and references, install the upstream
bundle into your active agent's skills directory:

```bash
# Inspect the upstream README for exact paths
open https://github.com/abdiraimov-otabek/dashboard-design-skill
```

Then ask the agent to invoke this skill by name (`dashboard-design`) or with
one of the trigger phrases listed in this skill's frontmatter.
