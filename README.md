# Tableau Visualization Playbook

Practical Tableau Desktop & Prep patterns, Level of Detail (LOD) and table calculation references, packaged `.twbx` workbooks, and a Python XML metadata inspector (`inspect_twb.py`).

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/tableau-viz-playbook/

## Contents

| Section | Focus |
|---|---|
| `00_tableau_basics_cheatsheet` | [README.md](00_tableau_basics_cheatsheet/README.md), [demo_basics.py](00_tableau_basics_cheatsheet/demo_basics.py) — Tableau anatomy, Blue vs Green pills, Order of Operations, core formulas & dummy LOD demo |
| `01_tableau_prep_and_modeling` | Tableau Prep cleaning steps, relationships vs joins, extracts & `.hyper` performance |
| `02_calculated_fields_and_lod` | Row vs aggregate calcs, `FIXED`/`INCLUDE`/`EXCLUDE` LODs, Tableau order of operations |
| `03_dashboard_design_and_actions` | Chart selection (lollipop, treemap, maps, dual-axis), parameters & dashboard actions |
| `workbooks/` | Packaged `.twbx` workbooks (Superstore forecasting/maps, FDIC bank ratios, LOD & rank analysis) |
| `tools/inspect_twb.py` | Python CLI inspecting `.twb`/`.twbx` XML for datasources, worksheets, dashboards, and LOD formulas |

## Quickstart

```bash
uv sync
uv run python tools/inspect_twb.py workbooks/*.twbx
uv run ruff check .
uv run pytest -v
```
