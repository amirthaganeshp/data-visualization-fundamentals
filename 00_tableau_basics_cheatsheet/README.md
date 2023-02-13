# 00 · Tableau Anatomy, Core Formulas & Dummy-Data Demo

Start here before `01_tableau_prep_and_modeling`. This module explains the anatomy of a Tableau workbook/view, **Blue (Discrete)** vs **Green (Continuous)** pills, **Order of Operations**, core calculated field functions, and includes a dummy CSV (`demo_data/sales_sample.csv`) + runnable Python simulator (`demo_basics.py`) showing how row-level, aggregate, and `{FIXED}` LOD calculations differ on the exact same rows.

---

## 1. Anatomy of a Tableau Workbook & View

```text
Workbook (.twb / .twbx)
├── Data Sources (Connections, Relationships / Joins, Extracts .hyper)
├── Data Pane
│   ├── Dimensions (categorical: Region, Category, Order Date)
│   └── Measures (aggregatable numbers: Sales, Profit, Quantity)
├── Worksheets (Sheets)
│   ├── Columns & Rows Shelves  (x/y axes or table headers)
│   ├── Filters & Pages         (slice data before/after LODs)
│   └── Marks Card              (Color, Size, Label, Detail, Tooltip)
└── Dashboards & Stories        (Tiled/Floating sheets + Filter/Parameter Actions)
```

### Blue (Discrete) vs Green (Continuous)
| Pill Type | Visual Effect | Date Example |
|---|---|---|
| **Blue (Discrete)** | Distinct headers / categories | `MONTH(Order Date)` → `Jan`, `Feb`, `Mar` |
| **Green (Continuous)** | Continuous axis / color gradient | `DATETRUNC('month', [Order Date])` → continuous timeline |

---

## 2. Tableau Order of Operations (Top → Bottom)

1. Extract & Data Source Filters
2. **Context Filters** *(right-click filter → Add to Context so it runs before `FIXED`)*
3. **`FIXED` LOD Expressions** & Sets / Top N
4. Dimension Filters
5. **`INCLUDE` / `EXCLUDE` LOD Expressions**
6. Measure Filters
7. Table Calculations (`WINDOW_AVG`, `RUNNING_SUM`, `RANK`) & Table Calc Filters

---

## 3. Core Formula & Function Cheat Sheet

| Category | Formula | Purpose |
|---|---|---|
| **Safe Ratio** | `SUM([Profit]) / NULLIF(SUM([Sales]), 0)` | Avoid zero-division errors at aggregate grain |
| **Null Handling** | `ZN([Discount])` / `IFNULL([Region], "Unknown")` | Replace `NULL` with `0` or fallback text |
| **Row-Level Flag** | `IIF([Profit] > 0, "Profitable", "Loss")` | Computed per row before aggregation |
| **Date Bucket** | `DATETRUNC('month', [Order Date])` | Truncate timestamp to month start |
| **`FIXED` LOD** | `{ FIXED [Region] : SUM([Sales]) }` | Region total independent of deeper view dimensions |
| **`INCLUDE` LOD** | `{ INCLUDE [Order ID] : SUM([Sales]) }` | Compute order total even if Order ID isn't on the shelf |
| **Moving Avg** | `WINDOW_AVG(SUM([Sales]), -2, 0)` | 3-mark rolling average across the table partition |
| **Rank** | `RANK_UNIQUE(SUM([Sales]), 'desc')` | Deterministic tie-breaking rank |

---

## 4. Dummy Data & Runnable LOD Comparison Demo

Inspect [demo_data/sales_sample.csv](demo_data/sales_sample.csv) and run [demo_basics.py](demo_basics.py) to see how **Row-Level Ratio**, **Aggregate Profit Ratio (`SUM(Profit)/SUM(Sales)`)**, and **`{FIXED [Region]: SUM(Sales)}`** produce completely different numbers on the same 6 orders:

```bash
uv run python 00_tableau_basics_cheatsheet/demo_basics.py
```
