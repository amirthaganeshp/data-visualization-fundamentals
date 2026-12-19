# 04.1 · BI & Dashboarding Platforms (Detailed Guide & Start Links)

Interactive Business Intelligence (BI) platforms connect directly to databases, spreadsheets, and cloud warehouses so teams can explore, filter, and publish governed executive dashboards with minimal or zero application code.

```mermaid
flowchart LR
  SRC["Warehouses & Files\n(BigQuery · Snowflake · Excel)"] --> BI["BI Semantic Layer"]
  BI --> TB["Tableau\nVisual Exploration & LODs\nlearn.tableau.com"]
  BI --> PB["Power BI\nDAX & Microsoft Stack\nlearn.microsoft.com/power-bi"]
  BI --> LK["Looker Studio\nFree Web & BigQuery\nsupport.google.com/looker-studio"]
```

---

## 1. Tableau (Desktop, Public & Prep)
- **Official Start Guide:** [Tableau Free Training & Getting Started](https://www.tableau.com/learn/training) | [Tableau Public Gallery](https://public.tableau.com/)
- **Core Philosophy:** Fast visual discovery powered by **VizQL** (drags translate straight to database queries), **Blue Discrete vs Green Continuous pills**, and flexible **LOD (`FIXED` / `INCLUDE` / `EXCLUDE`)** expressions.
- **Data Engine:** Live SQL pushdown or ultra-fast columnar **`.hyper` extracts**; clean/reshape upstream in **Tableau Prep**.
- **Strengths:** Best-in-class ad-hoc visual exploration speed, built-in geographic mapping, dual-axis **Lollipop/Combo** precision, and free community portfolio publishing via **Tableau Public**.
- **Trade-offs & Watch Outs:** Expensive Creator enterprise licenses; **Tableau Public** requires extracts and exposes workbooks publicly (never upload private PII data).
- **See Repo Deep Dive:** [03_tableau_bi/README.md](../03_tableau_bi/README.md)

```tableau
// Tableau LOD Example: Share of Regional Total even when filtering categories
SUM([Sales]) / MAX({ FIXED [Region] : SUM([Sales]) })
```

---

## 2. Microsoft Power BI
- **Official Start Guide:** [Microsoft Learn — Power BI Documentation](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview) | [DAX Reference](https://learn.microsoft.com/en-us/dax/)
- **Core Philosophy:** Strict **Star Schema** data modeling (`Fact` + `Dimension` tables) combined with **Power Query (M)** ETL and **DAX (Data Analysis Expressions)** measures.
- **Data Engine:** In-memory **VertiPaq** columnar engine + DirectQuery to Azure/SQL Server/Fabric.
- **Strengths:** Deep native integration with Excel, Teams, SharePoint, and Microsoft Fabric; significantly **lower per-user licensing costs** (`Free` Desktop authoring, affordable Pro seats) for Microsoft enterprises.
- **Trade-offs & Watch Outs:** Windows-only Power BI Desktop (macOS users need VMs or web service); complex **DAX filter context** (`CALCULATE`, `ALL`, `ALLEXCEPT`) has a steeper formula learning curve than basic drag-and-drop.

```dax
-- Power BI DAX Example: YoY Revenue Growth %
Revenue YoY % =
VAR CurrentRev = SUM(Orders[Sales])
VAR PriorYearRev = CALCULATE(SUM(Orders[Sales]), SAMEPERIODLASTYEAR('Date'[Date]))
RETURN DIVIDE(CurrentRev - PriorYearRev, PriorYearRev)
```

---

## 3. Google Looker Studio
- **Official Start Guide:** [Looker Studio Help & Quickstart](https://support.google.com/looker-studio/answer/6283323)
- **Core Philosophy:** **100% browser-based, Google-Docs-style collaborative dashboarding** built directly on top of Google connectors.
- **Data Engine:** Live queries via native connectors (**BigQuery**, **Google Sheets**, **GA4**, Google Ads) plus BI Engine caching.
- **Strengths:** **Completely free** to author and share interactive dashboards via URL; unbeatable speed for **BigQuery** and digital marketing (`GA4` / Google Ads) reporting with zero desktop software installs.
- **Trade-offs & Watch Outs:** Limited complex multi-table modeling & custom calculated LOD logic compared to Tableau/Power BI; heavy live dashboards over unpartitioned BigQuery tables can become sluggish or pricey if `SELECT *` isn't controlled.

---

## Side-by-Side Selection Matrix

| Feature | **Tableau** | **Power BI** | **Looker Studio** |
|---|---|---|---|
| **Free Tier** | Tableau Public (public only) | Power BI Desktop (Windows) | Fully free browser + sharing |
| **Formula Engine** | VizQL + `{FIXED}` LODs | **DAX** + Power Query (M) | SQL / Calculated Fields |
| **Visual Freedom** | Highest ad-hoc visual nuance | Clean corporate templates + AppSource | Clean standard charts & links |
| **Best Ecosystem** | Multi-cloud / Executive Discovery | Microsoft 365 / Excel / Azure | Google Cloud / BigQuery / GA4 |
