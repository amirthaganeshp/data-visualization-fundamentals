# 00.2 · Visual Design & Data Integrity Principles

A great chart reveals truth cleanly in 3 seconds. A misleading chart tricks stakeholders or buries insight under visual noise.

```mermaid
flowchart LR
  P1["1. Zero-Baseline Axes"] --> T["Trustworthy\nExecutive Visuals"]
  P2["2. Purposeful Color"] --> T
  P3["3. Colorblind-Safe Palettes"] --> T
  P4["4. High Data-Ink Ratio"] --> T
  P5["5. Logical Sort Order"] --> T
```

---

## The 5 Essential Principles

| Principle | What to Do | Why It Matters | Real Example |
|---|---|---|---|
| **1. Start bar axes at zero** | Always anchor bar/column charts at `0` | Truncating a y-axis at `90` makes a `95` vs `98` difference look like **3×** instead of **3%** | Keep `Include Zero` enabled on Tableau axes for bars (only allow zoomed baselines on **line charts** tracking narrow stock/sensor deltas) |
| **2. Use color with purpose** | Use **1 neutral gray/slate** base and highlight **1 key bar/point** with an accent color | Rainbow colors force readers to jump back and forth to the legend constantly | Highlight unprofitable `Tables` sub-category in amber/coral while keeping profitable categories muted slate |
| **3. Design for colorblindness** | Use **Blue ↔ Orange** (or Viridis) instead of Red ↔ Green alone; add direct labels | ~8% of men have red-green color vision deficiency (Deuteranopia) | In `02_fdic_bank_ratios_geospatial.twbx`, pair diverging Blue-Orange shading with numeric text marks |
| **4. Maximize data-ink ratio** | Remove heavy gridlines, double borders, shadows, dark backgrounds, and decorative 3D bevels | Every pixel of ink should carry actual data variance rather than decoration | Compare Superstore **Lollipop charts** (`01_superstore_forecast_and_maps.twbx`) — thin stem + clean dot mark |
| **5. Order data logically** | Sort bars **largest to smallest** (or follow natural order like Jan→Dec / Age brackets) | Alphabetical sorting scrambles rankings and forces viewers to hunt for #1 and #2 | Sort Sub-Categories descending by `SUM(Sales)` (`ORDER BY SUM(Sales) DESC` in Tableau shelves) |

---

## Before vs After Checklist Before Sharing Any Dashboard

- [ ] **Bar chart y-axis starts at `0`** (zero truncation).
- [ ] **Title states the insight**, not just `"Sales by Region"` (e.g., `"West Region Drives 44% of Tech Revenue"`).
- [ ] **Direct data labels** replace cluttered secondary legends where possible.
- [ ] **Color encodes meaning** (maximum 3–5 categories colored cleanly; safe for colorblind viewers).
- [ ] **Sorted logically** (descending by value for rankings, chronological for dates).
