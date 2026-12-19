# 03.3 · Dashboards, Actions & Real Packaged `.twbx` Workbooks

All 3 packaged `.twbx` workbooks live under `03_tableau_bi/workbooks/` and are automatically parsed in CI by `tools/inspect_twb.py`.

---

## Packaged Workbook Inventory & Techniques

| Workbook | Datasource | Worksheets & Techniques |
|---|---|---|
| **[01_superstore_forecast_and_maps.twbx](workbooks/01_superstore_forecast_and_maps.twbx)** | `Orders (Sample - Superstore)` | **`Lollipop_chart`** (dual-axis bar + circle marks), **`Binder_Sales_forecast`** (exponential smoothing forecast), **`Filled map Region`**, **`Filled map Region with Pie chart`** |
| **[02_fdic_bank_ratios_geospatial.twbx](workbooks/02_fdic_bank_ratios_geospatial.twbx)** | `20090331_Performance and Condition Ratios` | **`Bar chart`**, **`Symbol map`** (proportional circles), **`Tree map`** (part-to-whole performance ratios) |
| **[03_superstore_lod_and_table_calcs.twbx](workbooks/03_superstore_lod_and_table_calcs.twbx)** | `Sample - Superstore` | 7 worksheets (`Hw5Q1`–`Hw5Q7`), **`CategoryQuantity [LOD]`** (`{FIXED [Category] : SUM([Quantity])}`), **`RANK(SUM([Profit]))`** |

Inspect all XML datasources, sheets & LOD formulas locally:

```bash
uv run python tools/inspect_twb.py 03_tableau_bi/workbooks/*.twbx
```
