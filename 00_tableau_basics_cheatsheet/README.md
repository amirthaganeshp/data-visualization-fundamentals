# Tableau Fundamentals & Quick Reference

Quick-reference guide to Tableau data fields, Order of Operations, core calculated field formulas, LOD syntax, and table calculations.

## 1. Field Types & Shelf Roles

| Concept | Blue (Discrete) | Green (Continuous) |
|---|---|---|
| Visual behavior | Draws headers / categories | Draws an axis / numeric range |
| Color behavior | Distinct categorical palette | Sequential or diverging gradient |
| Date example | `MONTH(Order Date)` → `Jan`, `Feb` | `DATETRUNC('month', Order Date)` → timeline |

## 2. Tableau Order of Operations (Top to Bottom)

1. **Extract Filters** & **Data Source Filters**
2. **Context Filters** *(add to Context to run before `FIXED` LODs)*
3. **`FIXED` LOD Expressions** & **Sets / Top N**
4. **Dimension Filters**
5. **`INCLUDE` / `EXCLUDE` LOD Expressions**
6. **Measure Filters**
7. **Table Calculations** (`INDEX()`, `WINDOW_AVG()`, `RUNNING_SUM()`) & **Table Calc Filters**

## 3. Essential Calculated Field Patterns

| Pattern | Formula Example | Purpose |
|---|---|---|
| Safe ratio | `SUM([Profit]) / NULLIF(SUM([Sales]), 0)` | Aggregate ratio avoiding zero-division errors |
| Null handling | `ZN([Discount])` / `IFNULL([Region], "Unknown")` | Replace `NULL` with `0` or fallback string |
| Date truncation | `DATETRUNC('month', [Order Date])` | Bucket timestamps to start of month |
| Cohort (`FIXED`) | `{ FIXED [Customer ID] : MIN([Order Date]) }` | Customer's first purchase date across entire dataset |
| Nested grain (`INCLUDE`) | `{ INCLUDE [Order ID] : SUM([Sales]) }` | Compute order total even when view is at Region grain |
| Rolling 3-row avg | `WINDOW_AVG(SUM([Sales]), -2, 0)` | 3-period moving average along the partition |
| Rank | `RANK_UNIQUE(SUM([Sales]), 'desc')` | Deterministic tie-breaking rank |
| Year-over-Year | `(ZN(SUM([Sales])) - LOOKUP(ZN(SUM([Sales])), -1)) / ABS(LOOKUP(ZN(SUM([Sales])), -1))` | YoY % change across year columns |
