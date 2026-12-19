# 03.1 · Tableau Editions, Files, Data Pane Pills & Workspace

---

## 1. Core Editions & Workbook Files

| Edition / File | Purpose | Practical Rule |
|---|---|---|
| **Tableau Desktop** | Licensed authoring app for live or extracted connections and private publishing (Server / Cloud) | Full feature set for enterprise BI & modeling |
| **Tableau Public** | Free community edition (**extract-based only**, row limits apply) | Public resume portfolios only — **never upload confidential/PII data** |
| **Tableau Prep** | Visual ETL workbench to clean, split, pivot, union & shape tables before analysis | Fix messy headers & duplicates upstream into `.hyper` / `.tfl` |
| **`.twb` (XML)** | Stores worksheet layout, shelves, formulas & styling XML — **no raw data** | Lightweight for Git version control |
| **`.twbx` (Packaged ZIP)** | Bundles `.twb` + `.hyper` extract + local shapes/images into one portable file | Share standalone workbooks (used in `03_tableau_bi/workbooks/*.twbx`) |

---

## 2. Data Pane & Field Types

```text
Tableau Data Pane
├── Dimensions (Qualitative buckets: Region, Category, Order Date)
└── Measures (Quantitative numbers that aggregate: Sales, Profit, Quantity)
```

| Pill Color | Meaning | Visual Result on Shelves | Date Example |
|---|---|---|---|
| **Blue (Discrete)** | Distinct headers / categories | Creates separate panes & columns | `MONTH(Order Date)` → `Jan`, `Feb`, `Mar` |
| **Green (Continuous)** | Continuous range (`-∞ .. +∞`) | Draws unbroken numeric axes or color gradients | `DATETRUNC('month', [Order Date])` → continuous timeline |

---

## 3. Workspace & Building Blocks

1. **Data Source View:** Connect CSV/Excel/Snowflake/BigQuery, inspect previews, and link tables via **Relationships (Noodles)** or physical **Joins**.
2. **Worksheets:** Drag Dimensions & Measures onto **`Columns`**, **`Rows`**, **`Filters`**, **`Pages`**, and the **`Marks Card`** (`Color`, `Size`, `Label`, `Detail`, `Tooltip`).
3. **`Show Me` Panel:** Clickable chart recommender (`Bar`, `Line`, `Map`, `Scatter`, `Treemap`) active based on your selected pills.
4. **Dashboards:** Arrange multiple worksheets on a **Tiled** or **Floating** canvas and enable **`Use as Filter`** or Highlight actions.
5. **Stories:** Sequence sheets & dashboards into an annotated slide-by-slide narrative.
