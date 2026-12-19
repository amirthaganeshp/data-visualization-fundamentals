# Data Visualization Fundamentals

A comprehensive, tool-agnostic guide to **visual communication**, **exhaustive chart taxonomy** (30+ chart types across 7 analytical families), **industry KPI & chart blueprints**, **visual design integrity**, **Tableau BI** (`03_tableau_bi/`), **Power BI / Looker Studio / Python / R (`ggplot2`)**, and **JavaScript 2D & 3D WebGL libraries**.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/data-visualization-fundamentals/

## Curriculum Structure

| Folder | What You Learn |
|---|---|
| `00_viz_fundamentals_and_design/` | [01_choose_chart_by_analytical_goal.md](00_viz_fundamentals_and_design/01_choose_chart_by_analytical_goal.md) (Goal-based selection) & [02_visual_design_and_integrity.md](00_viz_fundamentals_and_design/02_visual_design_and_integrity.md) (Zero baselines, colorblind safety, data-ink ratio, sorting) |
| `01_exhaustive_chart_taxonomy/` | [Comparison & Trends](01_exhaustive_chart_taxonomy/01_comparison_ranking_and_trends.md) (Bar, Lollipop, Bullet, Dumbbell, Slope, Radar, Line, Area, Streamgraph, Candlestick, Waterfall, Gantt), [Distributions, Relationships & Composition](01_exhaustive_chart_taxonomy/02_distributions_relationships_and_part_to_whole.md) (Histogram, KDE, Box, Violin, Ridgeline, Beeswarm, Scatter, Bubble, Hexbin, Heatmap, Treemap, Sunburst, Waffle, Funnel), [Flows, Networks & Geospatial](01_exhaustive_chart_taxonomy/03_flow_networks_hierarchy_and_geospatial.md) (Sankey, Chord, Node-Link, Adjacency, Choropleth, Symbol, Geo Flow) |
| `02_industry_use_cases_and_kpis/` | [Industry Visualization Playbook](02_industry_use_cases_and_kpis/README.md) — Proven chart pairings, KPIs & pitfalls across Finance, E-Commerce, SaaS, Healthcare, Supply Chain & Marketing |
| `03_tableau_bi/` | Dedicated Tableau subfolder: [README.md](03_tableau_bi/README.md) — Editions & `.twb`/`.twbx`, Blue vs Green pills, Prep, LODs, Order of Operations, `demo_basics.py` & 3 real `.twbx` workbooks |
| `04_bi_and_coding_viz_stack/` | [BI, Python/R & Design Tools](04_bi_and_coding_viz_stack/01_bi_spreadsheets_and_design_tools.md) (Tableau, Power BI, Looker Studio, Matplotlib, Seaborn, Plotly, R `ggplot2`, Excel/Datawrapper/Flourish) & [JS 2D/3D Libraries](04_bi_and_coding_viz_stack/02_javascript_and_3d_viz_libraries.md) (Chart.js, D3.js, Apache ECharts, ApexCharts, Plotly.js, Recharts, Highcharts, Three.js) |
| `tools/inspect_twb.py` | Python CLI inspecting packaged Tableau `.twb`/`.twbx` XML metadata |

## Quickstart

```bash
uv sync
uv run python tools/inspect_twb.py 03_tableau_bi/workbooks/*.twbx
uv run python 03_tableau_bi/demo_basics.py
uv run ruff check .
uv run pytest -v
```
