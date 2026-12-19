# 04.1 · BI Platforms, Python/R Code Libraries & Design Tools

No single visualization tool fits every task. Pick your stack based on whether you are building **executive BI dashboards**, **statistical notebooks**, or **publication journalism charts**.

---

## 1. BI & Dashboarding Platforms

| Platform | Strengths & Sweet Spot | Data Modeling / Query Engine | Best For |
|---|---|---|---|
| **Tableau** | Industry leader for fast drag-and-drop visual exploration, `Show Me`, `LOD` expressions, maps, and executive interactive dashboards | VizQL + `.hyper` extracts + Relationships (Noodles) | Executive KPI suites, ad-hoc visual discovery, public portfolios (**Tableau Public**) |
| **Microsoft Power BI** | Tight integration with Excel, Teams, and Azure; lower per-seat enterprise licensing cost | Star-schema relationships + Power Query (M) + **DAX** measures | Microsoft-centric orgs, P&L financial reporting, governed enterprise BI |
| **Looker Studio (Google)** | **Free**, browser-based dashboarding sharing via link like Google Docs | Native live connectors to **BigQuery**, Google Sheets & GA4 | Fast marketing/web analytics & lightweight BigQuery reporting without licenses |

---

## 2. Code-Based Libraries (`Python` & `R`)

| Language / Library | Style & Philosophy | Clean Runnable Snippet |
|---|---|---|
| **Python · Matplotlib** | Low-level complete control over every figure, axis, tick, and annotation | `fig, ax = plt.subplots(); ax.barh(cats, vals); ax.set_xlim(0, max_v)` |
| **Python · Seaborn** | High-level statistical themes built on Matplotlib (`histplot`, `boxplot`, `heatmap`) | `sns.boxplot(data=df, x="region", y="profit", hue="category")` |
| **Python · Plotly** | Interactive hover tooltips, zoom/pan, and multi-subplot HTML exports | `px.scatter(df, x="sales", y="profit", color="region", hover_data=["subcat"])` |
| **R · `ggplot2`** | **"Grammar of Graphics"** layering (`data + aes + geom + facet + theme`) for publication plots | `ggplot(df, aes(x=reorder(subcat, sales), y=sales)) + geom_col() + coord_flip()` |

### Python Reproducible Example (Comparing Categories & Highlighting One Accent Bar)
```python
import matplotlib.pyplot as plt

categories = ["Chairs", "Phones", "Binders", "Tables"]
profits = [26590, 44516, 30222, -17725]  # Unprofitable Tables stands out
colors = ["#94a3b8" if p >= 0 else "#f97316" for p in profits]  # Colorblind-safe accent

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.barh(categories, profits, color=colors)
ax.axvline(0, color="#334155", linewidth=1)
ax.set_title("Profit by Sub-Category (Tables Needs Pricing Audit)")
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()
```

---

## 3. Spreadsheets & Editorial Design Tools

| Tool | Sweet Spot | When to Reach for It |
|---|---|---|
| **Excel / Google Sheets** | Instant pivot charts, conditional formatting & ad-hoc stakeholder tables | Quick financial checks, small tables (<100k rows), zero-setup business sharing |
| **Datawrapper / Flourish** | Browser-based, mobile-responsive, colorblind-checked journalism graphics with zero coding | Newsrooms, blog posts, animated bar-chart races, clean embeddable maps |

---

## Quick Decision Guide by Workflow

- **Recurring self-serve company dashboards?** → **Tableau** or **Power BI** (or **Looker Studio** if stack is all Google/BigQuery).
- **EDA, distributions, ML diagnostics & stats?** → **Python (`Seaborn` / `Plotly`)** or **R (`ggplot2`)**.
- **Public presentation / newsletter embed?** → **Datawrapper / Flourish** or **Tableau Public**.
- **Custom interactive SaaS web application?** → Jump to [02_javascript_and_3d_viz_libraries.md](02_javascript_and_3d_viz_libraries.md)!
