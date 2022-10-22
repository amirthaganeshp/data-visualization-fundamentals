# Calculated Fields, LOD Expressions, and Table Calculations

## Tableau Order of Operations (Filter Precedence)
1. Extract & Data Source Filters
2. **Context Filters** *(promote dimension filters here when `FIXED` LODs must respect them)*
3. **`FIXED` LOD Expressions** + Sets + Top N
4. Dimension Filters
5. **`INCLUDE` / `EXCLUDE` LOD Expressions**
6. Measure Filters
7. **Table Calculations** (`RANK`, `RUNNING_SUM`, `WINDOW_AVG`, `LOOKUP`)

## Key Patterns

```tableau
// FIXED LOD: Total category quantity regardless of sub-category view granularity
{ FIXED [Category] : SUM([Quantity]) }

// Customer cohort first order date
{ FIXED [Customer ID] : MIN([Order Date]) }

// INCLUDE LOD: Average order sales per customer within a region view
AVG({ INCLUDE [Customer ID] : SUM([Sales]) })

// Table Calculation: Profit rank within partition
RANK(SUM([Profit]))
```
