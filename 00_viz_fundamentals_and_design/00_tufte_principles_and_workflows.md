# 00.0 · Tufte’s 6 Graphical Integrity Principles & Visualization Workflows

Start here before drawing a single bar or line. Good visualization pairs **honest graphical integrity** (Edward Tufte) with a repeatable **end-to-end creation pipeline**.

---

## 1. Edward Tufte’s 6 Principles of Graphical Integrity

In *The Visual Display of Quantitative Information*, Edward Tufte defines six strict principles that prevent visuals from exaggerating or hiding truth:

| # | Principle | Rule in Plain English | Real Failure Example & Fix |
|---|---|---|---|
| **1** | **Proportional Representation** (`Lie Factor ≈ 1.0`) | Visual area/length change must match actual numerical change: $\text{Lie Factor} = \frac{\%\Delta\text{ graphic}}{\%\Delta\text{ data}}$ | Drawing a fuel-economy car icon twice as tall *and* twice as wide (`4×` area) for a `50%` data increase yields `Lie Factor = 8.0`. Keep bar/icon proportions 1:1 with data! |
| **2** | **Clear, Detailed Labeling** | Write explicit titles, units (`$M`, `%`, `°F`), legends, and direct callouts at anomalies | Never force viewers to guess whether `"Sales"` means Units, Revenue `$K`, or YoY % |
| **3** | **Show Data Variation, Not Design Variation** | Keep bar widths, tick spacing, and panel scales uniform across comparisons | Don't widen recent years on a timeline or switch color rules mid-dashboard |
| **4** | **Standardized Units for Time-Series Money** | Always use **inflation-adjusted (constant/real) dollars** instead of nominal figures over multi-year periods | `"Box Office Hits"` or `"1980–2026 Wages"` in raw nominal dollars look artificially booming purely from inflation — deflate with CPI |
| **5** | **Match Variable Dimensions to Data Dimensions** | Never render 1D or 2D numbers with **fake 3D depth**, cones, or tilted pies | Perspective tilts back slices smaller and foreground slices bigger — use flat 2D bars or dots |
| **6** | **Maintain Context** | Never cherry-pick a narrow date window, hide baselines, or omit reference context | Show the full trend window alongside anomalies (`26°–29°F` launch forecast in Challenger 1986) |

---

## 2. The 5-Step Practical Data Visualization Workflow

```mermaid
flowchart LR
  S1["1. Define Goal\nPin down specific questions"] --> S2["2. Collect Data\nPull internal/public records"]
  S2 --> S3["3. Clean Data\nFix nulls, dupes & outliers"]
  S3 --> S4["4. Select Visuals\nMatch chart to relationship"]
  S4 --> S5["5. Create & Polish\nBuild, label & remove clutter"]
```

1. **Define the goal:** Pin down exact decision questions before querying (e.g., *"Which product packaging drives the highest repeat sales?"*).
2. **Collect the data:** Gather relevant internal tables, logs, or public datasets (sales history, campaigns, packaging specs).
3. **Clean the data:** Remove duplicates, handle missing/outlier values, and separate holiday spikes or promo anomalies from baseline averages.
4. **Select the visuals:** Match chart encoding to analytical intent (`Bar` for ranking, `Line` for trends, `Scatter` for correlation).
5. **Create & polish the visuals:** Build in Tableau/Power BI/Python/JS, then tune axis zeros, typography, hierarchy, and direct annotations.

---

## 3. Ben Fry’s 7-Stage Visualization Pipeline

When engineering custom data software or interactive code visuals, Ben Fry expands the process into 7 disciplined stages:

| Stage | Action | Example |
|---|---|---|
| **1. Acquire** | Obtain raw files, SQL extracts, APIs, or survey exports | Pull daily order events & weather logs |
| **2. Parse** | Give data types, schemas, timestamps & units clear structure | Parse strings into `DATE`, `FLOAT64`, USD |
| **3. Filter** | Strip irrelevant rows, bots, duplicates, and edge noise | Remove canceled test orders (`status != 'Test'`) |
| **4. Mine** | Apply summary stats, clustering, or regressions to surface signal | Compute `Median`, `IQR`, correlation `r`, trend |
| **5. Represent** | Map structure to basic visual geometry (`bar`, `line`, `map`, `tree`) | Choose `Scatter Plot (Temp °F vs Damage Index)` |
| **6. Refine** | Improve visual hierarchy, typography, gridlines, and color contrast | Remove heavy chrome, colorblind-safe accent |
| **7. Interact** | Add hover tooltips, sliders, filters, and zoom for exploration | Allow drilling from Region → State → Order |
