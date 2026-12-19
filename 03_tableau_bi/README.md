# 03 · Tableau BI Module

Tableau is one specialized BI platform inside **Data Visualization Fundamentals**. All Tableau editions, file formats (`.twb`/`.twbx`), Data Pane pills, LOD expressions, Prep workflows, and real Superstore / FDIC packaged workbooks live cleanly inside this subfolder.

## Inside This Subfolder

| File | Coverage |
|---|---|
| [01_editions_pills_and_workspace.md](01_editions_pills_and_workspace.md) | Desktop vs Public vs Prep, `.twb` vs `.twbx`, Dimensions (Blue) vs Measures (Green), Workspace (`Data Source`, `Worksheets`, `Show Me`, `Dashboards`, `Stories`) |
| [02_prep_lods_and_order_of_operations.md](02_prep_lods_and_order_of_operations.md) | Tableau Prep ETL, Relationships (Noodles) vs Joins, `.hyper` extracts, `FIXED`/`INCLUDE`/`EXCLUDE` LODs & Order of Operations |
| [03_dashboards_actions_and_workbooks.md](03_dashboards_actions_and_workbooks.md) | Visual patterns demonstrated in `workbooks/*.twbx` (Lollipop, Forecast, Filled & Symbol Maps, Treemap, Parameters & Actions) |
| [demo_basics.py](demo_basics.py) + [sales_sample.csv](demo_data/sales_sample.csv) | Runnable Python demo contrasting Row-Level ratios, Aggregate ratios, and `{ FIXED [Region] }` LOD calculations |
| `workbooks/` | 3 packaged `.twbx` examples audited via `uv run python tools/inspect_twb.py 03_tableau_bi/workbooks/*.twbx` |
