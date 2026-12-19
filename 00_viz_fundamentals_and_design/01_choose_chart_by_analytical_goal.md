# 00.1 · Choose the Right Chart by Analytical Goal

Before opening Tableau, Python, or Chart.js, start with **one question**: *What question am I trying to answer with this data?*

```mermaid
flowchart TD
  Q["What is your analytical goal?"] --> A["Compare Categories\n(Region, Dept)"]
  Q --> B["Trends Over Time\n(Monthly Sales)"]
  Q --> C["Relationships\n(Spend vs Revenue)"]
  Q --> D["Distributions\n(Latency, Salaries)"]
  Q --> E["Part-to-Whole\n(% Market Share)"]
  Q --> F["Geographic Data\n(Sales by State)"]
  A --> A1["Bar / Horizontal Bar / Bullet"]
  B --> B1["Line / Area Chart"]
  C --> C1["Scatter / Bubble / Heatmap"]
  D --> D1["Histogram / Box Plot / Violin"]
  E --> E1["Stacked Bar / Treemap / Donut"]
  F --> F1["Choropleth / Symbol Map"]
```

---

## Chart Selection Matrix

| Analytical Goal | Best Chart Types | Real Example (from `workbooks/`) | Watch Out For (Common Pitfall) |
|---|---|---|---|
| **Compare categories** | Bar chart (vertical or horizontal), Lollipop, Bullet chart | `Bar chart` comparing bank performance ratios (`02_fdic_bank_ratios_geospatial.twbx`) & `Lollipop_chart` ranking Sub-Categories (`01_superstore_forecast_and_maps.twbx`) | Pie charts with **more than 3–4 slices** — human eyes judge bar lengths far more accurately than angles |
| **Show trends over time** | Line chart, Area chart | `Binder_Sales_forecast` tracking continuous monthly Superstore order trends + confidence bands | Too many overlapping lines (**"spaghetti charts"**) — keep to 3–5 lines max or use small multiples |
| **Show relationships** | Scatter plot, Bubble chart, Heatmap | Correlation matrix heatmap (`Sales` vs `Discount` vs `Profit`) or scatter plot of store spend vs foot traffic | **Assuming correlation means causation** — check lurking confounding variables first |
| **Show distributions** | Histogram, Box plot, Violin plot | Distribution of customer order totals or delivery lead times across shipping tiers | Hiding skewed data or extreme outliers behind a single average (`AVG`) |
| **Show part-to-whole** | Stacked bar chart, Treemap, Donut chart | `Tree map` sizing banking assets/ratios hierarchically (`02_fdic_bank_ratios_geospatial.twbx`) | **3D pie/bar effects** that visually stretch foreground slices and distort true proportions |
| **Show geographic data** | Choropleth (filled) map, Symbol map | `Symbol map` & Superstore filled state maps (`01_superstore_forecast_and_maps.twbx`) | **Geographic distortion bias:** huge rural states visually overpower dense cities — pair with a ranked bar chart or symbol sizing |

---

## Quick Rule of Thumb

- **Nominal/Ranked labels (`Sub-Category`, `Bank Name`)?** Horizontal **Bar** or **Lollipop** chart (easy to read labels without rotating text!).
- **Continuous timestamps (`Order Date`)?** **Line** chart connecting chronological order cleanly.
- **2 continuous numbers (`X` vs `Y`)?** **Scatter** plot; add a **3rd number** on `Size` -> **Bubble** plot.
