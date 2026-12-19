# 01.2 · Exhaustive Chart Taxonomy: Distributions, Relationships & Part-to-Whole

```mermaid
flowchart LR
  D["Distributions\n(Shape & Outliers)"] --> D1["Histogram · KDE · Boxplot\nViolin · Ridgeline · Beeswarm"]
  R["Relationships\n(2+ Metrics)"] --> R1["Scatter · Bubble · Hexbin\nCorrelation Heatmap · Pair Plot"]
  P["Part-to-Whole\n(% Shares)"] --> P1["100% Stacked Bar · Treemap\nSunburst · Waffle · Funnel"]
```

---

## Family 3 · Distribution & Spread Charts

| Chart Type | What It Reveals | Best When You Need To… | Watch Out For |
|---|---|---|---|
| **Histogram** | Binned bar counts across value intervals | Inspect skew, modality (peaks), gaps & tail outliers of 1 continuous variable | Misleading bin widths (`bins=5` hides bimodality; `bins=200` looks noisy) |
| **KDE (Density Plot)** | Smooth continuous probability curve | Compare overlaid shapes of 2–3 distributions smoothly without binning jaggedness | Smooth tails can bleed below physical bounds (e.g., `< 0` for prices/ages) |
| **Box Plot (Box-and-Whisker)** | Median, `Q1–Q3` IQR box, `1.5×IQR` whiskers & outliers | Compare spread across 5–15 categories side-by-side (`Latency by Region`) | **Hides bimodal peaks** inside the box — pair with Violin or Strip points! |
| **Violin Plot** | Mirrored KDE density + inner Box Plot quartiles | Show both summary quartiles *and* multi-modal bumps per category | Unfamiliar to non-technical stakeholders without brief annotations |
| **Ridgeline (Joy) Plot** | Vertically stacked, slightly overlapping KDE curves | Compare distribution shifts across many ordered cohorts (`2018 → 2026`) | Excessive vertical overlap hides lower distribution peaks |
| **Beeswarm / Strip Plot** | Every individual observation plotted without overlap | Show real sample size (`n`) & clusters directly alongside summary medians | Collides or slows rendering past ~2,000 raw points |

---

## Family 4 · Relationships & Correlation Charts

| Chart Type | Required Data | Best When You Need To… | Watch Out For |
|---|---|---|---|
| **Scatter Plot** | 2 Continuous Metrics `(X, Y)` | Test linear/non-linear relationships, clusters & outliers (`Discount vs Profit`) | Overplotting when `n > 10,000` (use alpha transparency or **Hexbin**) |
| **Bubble Chart** | 3 Continuous Metrics `(X, Y, Size)` | Show `GDP vs Life Expectancy` sized by `Population` (encode `Size` by **area**, not radius!) | Encoding value into circle **diameter/radius** squares perceived area (`2×` radius = `4×` area illusion) |
| **Hexbin / 2D Density** | `(X, Y)` with 50k–1M+ points | Reveal dense hotspots where raw scatter points overlap into a solid blob | Needs clear color scale bar (`Count per Hex`) |
| **Correlation Heatmap** | `N × N` Numeric Matrix | Spot collinear features & strongly correlated KPIs quickly | Linear Pearson `r = 0` misses strong U-shaped curves |
| **Pair Plot (SPLOM)** | 3–6 Continuous Columns | Quick exploratory matrix of all pairwise scatters + diagonal histograms | Becomes unreadable past 6–7 variables |

---

## Family 5 · Part-to-Whole, Proportion & Funnel Charts

| Chart Type | Best When You Need To… | Watch Out For |
|---|---|---|
| **Stacked / 100% Stacked Bar** | Compare total size *and* internal composition across groups (e.g., `% Cloud vs On-Prem` per quarter) | Only bottom & top segments share a flat baseline; keep to ≤4 categories |
| **Treemap** | Display nested hierarchical shares (`Division → Department → SKU`) in dense space | Hard to compare aspect ratios between skinny vs square rectangles |
| **Sunburst Chart** | Show concentric multi-level tree rings expanding outward from root | Outer tiny slices become unreadable slivers without hover tooltips |
| **Waffle Chart (10×10 Grid)** | Make percentages (`73%` out of `100` squares) immediately visceral for executives | Poor for small `<1%` decimals |
| **Pie / Donut Chart** | Only **2–4 coarse shares** summing strictly to 100% (Donut center cleanly holds KPI headline) | Never use 3D tilt, exploded slices, or 8+ tiny slivers |
| **Funnel Chart** | Track sequential stage drop-offs (`Visit → Signup → Cart → Paid`) | Always label conversion `%` step-to-step, not just raw bar widths |
| **Marimekko (Mosaic) / Pyramid** | **Marimekko:** vary both width & height for 2-variable shares; **Pyramid:** compare two opposing groups (Age × Sex) | Marimekko labels easily crowd narrow columns |
