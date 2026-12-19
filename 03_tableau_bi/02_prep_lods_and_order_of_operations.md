# 03.2 · Tableau Prep, Data Modeling, LODs & Order of Operations

---

## 1. Data Prep & Modeling Best Practices

1. **Clean early in Tableau Prep (`.tfl`):** Standardize text case, trim whitespace, parse dates, and pivot wide columns before Desktop.
2. **Relationships ("Noodles") vs Physical Joins:**
   - **Relationships (Logical Layer):** Preserves each table's native granularity (`Orders` vs `Targets`) until query time—prevents duplicate-row inflation!
   - **Physical Joins:** Use when row-level filtering across tables or custom SQL requires flattening tables into one extract.
3. **Extracts (`.hyper`) vs Live:** Use `.hyper` extracts for CSVs/Excel or wide tables; hide unused columns before extracting.

---

## 2. Tableau Order of Operations (Filter Precedence)

```text
1. Extract Filters           (smallest dataset before load)
2. Data Source Filters       (workbook-wide exclusions)
3. Context Filters           ◄── Right-click → "Add to Context" to filter BEFORE FIXED LODs!
4. FIXED LOD & Top-N / Sets
5. Dimension Filters         ◄── Regular Blue WHERE filters
6. INCLUDE / EXCLUDE LOD
7. Measure Filters & Table Calcs (RANK, RUNNING_SUM, WINDOW_AVG)
```

---

## 3. Calculated Fields & LOD Reference

| Pattern | Formula | What It Solves |
|---|---|---|
| **Safe Aggregate Ratio** | `SUM([Profit]) / NULLIF(SUM([Sales]), 0)` | Avoids row-level average traps & zero-division errors |
| **`FIXED` LOD** | `{ FIXED [Category] : SUM([Quantity]) }` | Locks grain independently of view pills (used in `03_superstore_lod_and_table_calcs.twbx`) |
| **Customer First Order** | `{ FIXED [Customer ID] : MIN([Order Date]) }` | Customer acquisition cohort tagging |
| **`INCLUDE` LOD** | `AVG({ INCLUDE [Order ID] : SUM([Sales]) })` | Computes finer order-level sum, then averages at region grain |
| **`EXCLUDE` LOD** | `{ EXCLUDE [Sub-Category] : SUM([Sales]) }` | Shows broader parent category sum inside sub-category bars |
| **Table Calc Rank** | `RANK(SUM([Profit]))` | Ranks partitions without collapsing marks |

Run [demo_basics.py](demo_basics.py) to compare row-level vs aggregate vs `{ FIXED }` calculations on real dummy orders (`demo_data/sales_sample.csv`):

```bash
uv run python 03_tableau_bi/demo_basics.py
```
