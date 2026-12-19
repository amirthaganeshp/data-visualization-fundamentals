# 00 · Tableau BI Core Concepts, Editions, Workspace & Real Examples

Start here to master **Tableau BI** fundamentals, see how real `.twbx` workbooks in `workbooks/` are built, and run `demo_basics.py` on dummy CSV orders.

---

## 1. Core Editions & Workbook Files

| Edition / File | What It Is | Real-World Usage & Example |
|---|---|---|
| **Tableau Desktop** | Licensed authoring tool for building views, connecting to **live** or **extracted** data sources, and publishing to Tableau Server / Cloud | Used to build our Superstore & FDIC workbooks ([01_superstore_forecast_and_maps.twbx](../workbooks/01_superstore_forecast_and_maps.twbx)) |
| **Tableau Public** | **Free** edition for practicing and sharing public portfolio vizzes (**extract-based only**, row limits apply — **never** upload private/PII company data!) | Publishing interactive resume portfolios & Viz of the Day challenges |
| **Tableau Prep** | Visual ETL tool for **cleaning, shaping, pivoting, and joining** messy files before analysis (outputs `.hyper` / `.tfl`) | Standardizing mismatched CSV column headers & trimming nulls before loading Desktop |
| **`.twb` (Workbook XML)** | Lightweight XML text file saving sheets, pills, calculated fields, and formatting — **does not store raw data** | Version-controlling dashboard definitions cleanly in Git |
| **`.twbx` (Packaged Workbook)** | ZIP archive bundling the `.twb` XML + `.hyper` extract + local images together so anyone can open it standalone | All 3 examples in `workbooks/` (`01_superstore...`, `02_fdic_bank...`, `03_superstore_lod...`) |

---

## 2. Data Pane & Field Types (Dimensions vs Measures · Blue vs Green)

```text
Tableau Data Pane
├── Dimensions (Usually Blue / Discrete)
│   └── Qualitative buckets: Region, Category, Customer ID, Sub-Category
└── Measures (Usually Green / Continuous)
    └── Quantitative numbers that aggregate: SUM(Sales), AVG(Profit Ratio), COUNTD(Order ID)
```

- **Discrete (`Blue` pill):** Creates **distinct headers, panes, and discrete color swatches** (e.g., `MONTH(Order Date)` groups all `Jan` years together into discrete `Jan, Feb, Mar` headers).
- **Continuous (`Green` pill):** Draws an **unbroken numeric/time axis** or **smooth color gradient** (e.g., `DATETRUNC('month', [Order Date])` plots a continuous timeline across years).
- *Important nuance:* Dimensions *can* be turned Green (continuous date axis), and Measures *can* be turned Blue (discrete KPI text columns on a table)! **Color = Discrete vs Continuous**, while **Top/Bottom section = Dimension vs Measure**.

---

## 3. Workspace & Building Blocks

```text
Tableau Workspace Flow
1. Data Source View  ──► Connect Excel/CSV/BigQuery, inspect previews, Relate (Noodles) or Join tables
2. Worksheets        ──► Drag fields to Columns, Rows, Filters, Pages & Marks Card (Color, Size, Label, Detail)
3. Show Me Panel     ──► Clickable chart recommender (Bar, Line, Map, Scatter, Treemap) from selected pills
4. Dashboards        ──► Combine multiple worksheets (Tiled or Floating), align grids, wire Filter Actions
5. Stories           ──► Sequence multiple sheets/dashboards into a guided step-by-step executive narrative
```

### Real Examples Inside `workbooks/` (Inspect Live via `tools/inspect_twb.py`)

| Packaged Workbook | Real Techniques Used Inside |
|---|---|
| **[01_superstore_forecast_and_maps.twbx](../workbooks/01_superstore_forecast_and_maps.twbx)** | Dual-axis **`Lollipop_chart`** (`Bar` + `Circle` Marks), **`Binder_Sales_forecast`** (continuous Green `Order Date` time-series forecast), Filled Geographic Maps (`Orders (Sample - Superstore)`) |
| **[02_fdic_bank_ratios_geospatial.twbx](../workbooks/02_fdic_bank_ratios_geospatial.twbx)** | **`Bar chart`**, **`Symbol map`** (proportional marks), **`Tree map`** (part-to-whole banking condition ratios on `20090331_Performance and Condition Ratios`) |
| **[03_superstore_lod_and_table_calcs.twbx](../workbooks/03_superstore_lod_and_table_calcs.twbx)** | `CategoryQuantity [LOD]` (`{ FIXED [Category] : SUM([Quantity]) }`), **`RANK(SUM([Profit]))`** table calculations across 7 coordinated worksheets |

Run our Python `.twbx` XML inspector to inspect every datasource, sheet, dashboard, and LOD formula directly:

```bash
uv run python tools/inspect_twb.py workbooks/*.twbx
```

---

## 4. Tableau Order of Operations & Core Formulas

1. Extract & Data Source Filters
2. **Context Filters** *(add dimension filters to Context when `{ FIXED }` must respect them)*
3. **`FIXED` LOD Expressions** & Sets / Top N
4. Dimension Filters (`WHERE` at view level)
5. **`INCLUDE` / `EXCLUDE` LOD Expressions**
6. Measure Filters
7. **Table Calculations** (`WINDOW_AVG`, `RUNNING_SUM`, `RANK`)

| Category | Formula | Purpose |
|---|---|---|
| **Safe Ratio** | `SUM([Profit]) / NULLIF(SUM([Sales]), 0)` | Prevent zero-division errors at aggregate grain |
| **Null Handling** | `ZN([Discount])` / `IFNULL([Region], "Unknown")` | Replace `NULL` with `0` or fallback text |
| **Row-Level Flag** | `IIF([Profit] > 0, "Profitable", "Loss")` | Evaluated per row before aggregation |
| **`FIXED` LOD** | `{ FIXED [Region] : SUM([Sales]) }` | Region total independent of deeper view dimensions |
| **`INCLUDE` LOD** | `AVG({ INCLUDE [Order ID] : SUM([Sales]) })` | Average order total even if `Order ID` is not in view |
| **Moving Avg** | `WINDOW_AVG(SUM([Sales]), -2, 0)` | 3-mark rolling average across table partition |
| **Rank** | `RANK(SUM([Profit]))` | Rank partitions without collapsing rows |

### Runnable Dummy Data Demo (`demo_basics.py`)
Test how **Row-Level**, **Aggregate**, and **`FIXED` LOD** calculations differ on the same 6 orders in [demo_data/sales_sample.csv](demo_data/sales_sample.csv):

```bash
uv run python 00_tableau_basics_cheatsheet/demo_basics.py
```
