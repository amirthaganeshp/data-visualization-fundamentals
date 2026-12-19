# Data Visualization Fundamentals

A visual-first, tool-agnostic guide to **chart classification** (36 chart types across 7 analytical families), **industry KPI & chart blueprints**, **visual design integrity**, **BI platforms (`Tableau`, `Power BI`, `Looker Studio`)**, **code libraries (`Python`, `R`, `JavaScript 2D & 3D WebGL`)**, and **spreadsheets & editorial design tools**.

---

## Start Here: Interactive Visual Guide Website
> **[Launch Data Visualization Fundamentals Web Lab → https://amirthaganeshp.github.io/data-visualization-fundamentals/](https://amirthaganeshp.github.io/data-visualization-fundamentals/)**  
> Explore all **36 interactive SVG chart anatomies**, test **Honest vs Misleading axis/color toggles**, inspect **6 industry dashboards**, and compare **BI, Code & Spreadsheet/Design platforms** with official Getting Started links.

---

## Curriculum Structure

| Folder | What You Learn |
|---|---|
| `00_viz_fundamentals_and_design/` | [01_choose_chart_by_analytical_goal.md](00_viz_fundamentals_and_design/01_choose_chart_by_analytical_goal.md) (Goal-based selection) & [02_visual_design_and_integrity.md](00_viz_fundamentals_and_design/02_visual_design_and_integrity.md) (Zero baselines, colorblind safety, data-ink ratio, sorting) |
| `01_exhaustive_chart_taxonomy/` | [Comparison & Trends](01_exhaustive_chart_taxonomy/01_comparison_ranking_and_trends.md) · [Distributions, Relationships & Composition](01_exhaustive_chart_taxonomy/02_distributions_relationships_and_part_to_whole.md) · [Flows, Networks & Geospatial](01_exhaustive_chart_taxonomy/03_flow_networks_hierarchy_and_geospatial.md) |
| `02_industry_use_cases_and_kpis/` | [Industry Visualization Playbook](02_industry_use_cases_and_kpis/README.md) — Proven chart pairings, KPIs & pitfalls across Finance, E-Commerce, SaaS, Healthcare, Supply Chain & Marketing |
| `03_tableau_bi/` | Dedicated Tableau BI subfolder: [README.md](03_tableau_bi/README.md) — Editions & `.twb`/`.twbx`, Blue vs Green pills, Prep, LODs, Order of Operations, `demo_basics.py` & 3 real `.twbx` workbooks |
| `04_bi_and_coding_viz_stack/` | **Detailed per-tool guides + Official Start Links:**<br>• [BI & Dashboarding Platforms](04_bi_and_coding_viz_stack/01_bi_and_dashboarding_platforms.md) (`Tableau`, `Power BI`, `Looker Studio`)<br>• [Code Libraries: Python & R](04_bi_and_coding_viz_stack/02_code_libraries_python_and_r.md) (`Matplotlib`, `Seaborn`, `Plotly`, `Altair`, `ggplot2`)<br>• [JS 2D & 3D WebGL Libraries](04_bi_and_coding_viz_stack/03_javascript_and_3d_viz_libraries.md) (`Chart.js`, `D3.js`, `Apache ECharts`, `ApexCharts`, `Plotly.js`, `Recharts`, `Highcharts`, `Three.js`)<br>• [Spreadsheets & Design Tools](04_bi_and_coding_viz_stack/04_spreadsheets_and_design_tools.md) (`Excel`, `Google Sheets`, `Datawrapper`, `Flourish`) |
| `tools/inspect_twb.py` | Python CLI inspecting packaged Tableau `.twb`/`.twbx` XML metadata |

## Quickstart

```bash
uv sync
uv run python tools/inspect_twb.py 03_tableau_bi/workbooks/*.twbx
uv run python 03_tableau_bi/demo_basics.py
uv run ruff check .
uv run pytest -v
```
