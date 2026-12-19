# Data Visualization Fundamentals (Core Design · Tableau BI · Python/R · JS 2D/3D)

Visual chart selection, data integrity principles, **Tableau BI** core concepts & real packaged `.twbx` examples, **Power BI / Looker Studio / Python / R (`ggplot2`)**, **JavaScript (`Chart.js`, `D3.js`, `ECharts`, `ApexCharts`, `Plotly.js`, `Recharts`, `Highcharts`, `Three.js`)**, and an automated Python `.twb/.twbx` XML inspector.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/data-visualization-fundamentals/

## Curriculum Modules

| Section | Focus & Handbooks |
|---|---|
| `00_viz_fundamentals_and_design` | [01_choose_chart_by_analytical_goal.md](00_viz_fundamentals_and_design/01_choose_chart_by_analytical_goal.md) (6 analytical goals + pitfalls), [02_visual_design_and_integrity.md](00_viz_fundamentals_and_design/02_visual_design_and_integrity.md) (Zero axes, purposeful color, colorblind-safe, data-ink ratio, logical sorting) |
| `00_tableau_basics_cheatsheet` | [README.md](00_tableau_basics_cheatsheet/README.md) (Desktop vs Public vs Prep, `.twb` vs `.twbx`, Blue Discrete vs Green Continuous pills, Workspace & `Show Me`), [demo_basics.py](00_tableau_basics_cheatsheet/demo_basics.py) + [sales_sample.csv](00_tableau_basics_cheatsheet/demo_data/sales_sample.csv) |
| `01_tableau_prep_and_modeling` | [README.md](01_tableau_prep_and_modeling/README.md) — Tableau Prep cleaning, Relationships (Noodles) vs Joins & `.hyper` extracts |
| `02_calculated_fields_and_lod` | [README.md](02_calculated_fields_and_lod/README.md) — Row vs aggregate calcs, `FIXED`/`INCLUDE`/`EXCLUDE` LODs & Tableau Order of Operations |
| `03_dashboard_design_and_actions` | [README.md](03_dashboard_design_and_actions/README.md) — Real Superstore/FDIC patterns (Lollipop, Maps, Treemaps, Forecasts), Parameters & Actions |
| `04_bi_and_coding_viz_stack` | [01_bi_spreadsheets_and_design_tools.md](04_bi_and_coding_viz_stack/01_bi_spreadsheets_and_design_tools.md) (Tableau, Power BI, Looker Studio, Python, R `ggplot2`, Excel/Datawrapper/Flourish), [02_javascript_and_3d_viz_libraries.md](04_bi_and_coding_viz_stack/02_javascript_and_3d_viz_libraries.md) (Chart.js, D3, ECharts, ApexCharts, Plotly, Recharts, Highcharts, Three.js 2D/3D) |
| `workbooks/` | Packaged `.twbx` examples: [Superstore Forecast & Maps](workbooks/01_superstore_forecast_and_maps.twbx), [FDIC Bank Ratios](workbooks/02_fdic_bank_ratios_geospatial.twbx), [Superstore LOD & Ranks](workbooks/03_superstore_lod_and_table_calcs.twbx) |
| `tools/inspect_twb.py` | Python CLI inspecting `.twb`/`.twbx` XML for datasources, worksheets, dashboards, and LOD formulas |

## Quickstart

```bash
uv sync
uv run python tools/inspect_twb.py workbooks/*.twbx
uv run python 00_tableau_basics_cheatsheet/demo_basics.py
uv run ruff check .
uv run pytest -v
```
