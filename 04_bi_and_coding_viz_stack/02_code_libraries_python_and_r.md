# 04.2 · Code-Based Visualization Libraries (`Python`, `R` & Declarative Code)

Code-based libraries live directly inside Jupyter notebooks, RStudio, automated pipelines, and web backends — ensuring **100% reproducibility**, statistical diagnostics, and version-controlled figures.

```mermaid
flowchart LR
  CODE["Code-Based Statistical & EDA Viz"] --> PY["Python Ecosystem"]
  CODE --> RR["R Ecosystem"]
  PY --> MPL["Matplotlib\nLow-Level Control\nmatplotlib.org"]
  PY --> SNS["Seaborn\nStatistical Themes\nseaborn.pydata.org"]
  PY --> PLY["Plotly Python\nInteractive + 3D\nplotly.com/python"]
  PY --> ALT["Altair / Vega-Lite\nDeclarative Grammar\naltair-viz.github.io"]
  RR --> GG["R ggplot2\nGrammar of Graphics\nggplot2.tidyverse.org"]
```

---

## 1. Python · Matplotlib
- **Official Start Guide:** [Matplotlib Official Tutorials & Quick Start](https://matplotlib.org/stable/tutorials/index.html)
- **Best For:** Publication-quality static figures (`.png`, `.svg`, `.pdf`) requiring pixel-level control over spines, annotations, custom tick formatters, and multi-subplot layouts.
- **Strengths:** The foundational backbone behind Pandas `.plot()` and Seaborn; renders anywhere with zero browser dependency.
- **Trade-offs:** Verbose API (`fig, ax`) for grouped or multi-dimensional charts compared to Seaborn or Altair; static out of the box.

```python
import matplotlib.pyplot as plt

categories = ["Phones", "Chairs", "Binders", "Tables"]
profits = [44516, 26590, 30222, -17725]
colors = ["#94a3b8" if p >= 0 else "#f97316" for p in profits]  # Colorblind-safe highlight

fig, ax = plt.subplots(figsize=(7, 3.2))
ax.barh(categories, profits, color=colors)
ax.axvline(0, color="#334155", linewidth=1)
ax.set_title("Sub-Category Profit (Tables Outliers Highlighted)")
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
```

---

## 2. Python · Seaborn
- **Official Start Guide:** [Seaborn User Guide & Tutorial](https://seaborn.pydata.org/tutorial.html)
- **Best For:** Fast **Exploratory Data Analysis (EDA)** directly on Pandas DataFrames — histograms, KDEs, **box plots**, **violin plots**, **correlation heatmaps**, and **pair plots**.
- **Strengths:** Concise 1-line syntax (`hue=`, `col=`, `row=` facets) with clean statistical defaults and built-in colorblind palettes (`palette="colorblind"`).
- **Trade-offs:** Still outputs static Matplotlib images (no native browser zoom/hover); deep custom tweaks require falling back to `matplotlib.axes.Axes`.

```python
import seaborn as sns

sns.set_theme(style="whitegrid", palette="colorblind")
sns.violinplot(data=df, x="region", y="profit", hue="category", inner="quartile")
```

---

## 3. Python · Plotly (`plotly.express` & `graph_objects`)
- **Official Start Guide:** [Plotly Python Getting Started](https://plotly.com/python/getting-started/)
- **Best For:** Interactive HTML charts with **hover tooltips, zoom/pan, range sliders, funnel/sankey diagrams, choropleths, and 3D WebGL scatter/surface plots**, plus interactive **Dash** web apps.
- **Strengths:** Interactive right inside notebooks or exported as standalone `.html`; massive chart catalog (`treemap`, `sunburst`, `scatter_3d`, `choropleth`).
- **Trade-offs:** Large JS/HTML file size (`>1 MB` when bundled offline); styling fine typography is slightly less crisp than `ggplot2` for print PDFs.

```python
import plotly.express as px

fig = px.scatter(
    df, x="sales", y="profit", size="quantity", color="region",
    hover_data=["sub_category"], title="Sales vs Profit (Bubble = Quantity)"
)
fig.show()
```

---

## 4. Python · Altair (Vega-Lite)
- **Official Start Guide:** [Altair Declarative Visualization Docs](https://altair-viz.github.io/getting_started/overview.html)
- **Best For:** Concise declarative **"Grammar of Graphics"** specs in Python that compile straight to interactive **Vega-Lite** web charts with linked brush filtering.
- **Strengths:** Clean `alt.Chart(df).mark_bar().encode(...)` syntax; effortless interactive multi-chart cross-filtering (`selection_interval()`).
- **Trade-offs:** Default 5,000-row embedded JSON ceiling without Vegafusion/URL data transform.

---

## 5. R · `ggplot2` (+ Tidyverse Extensions)
- **Official Start Guide:** [ggplot2 Official Reference & Cheatsheet](https://ggplot2.tidyverse.org/)
- **Best For:** Scientific papers, biostatistics, journalism (Financial Times / Economist themes), and composable layered charts (**`data + aes + geom + facet + coord + theme`**).
- **Strengths:** Unmatched theoretical consistency — swap `geom_boxplot()` -> `geom_violin()`, add `facet_wrap(~region)`, or extend with `ggridges` (Ridgelines) and `patchwork` (layouts).
- **Trade-offs:** Requires learning R/tidyverse idioms; static by default unless wrapped with `ggplotly()` or Shiny.

```r
library(ggplot2)

ggplot(orders, aes(x = reorder(sub_category, profit), y = profit, fill = profit > 0)) +
  geom_col(show.legend = FALSE) +
  coord_flip() +
  scale_fill_manual(values = c("TRUE" = "#38bdf8", "FALSE" = "#fb923c")) +
  labs(title = "Profit Ranking by Sub-Category", x = NULL, y = "Profit ($)") +
  theme_minimal()
```
