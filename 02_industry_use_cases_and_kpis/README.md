# 02 · Industry Visualization Playbook: Best Charts, KPIs & Pitfalls

Different industries rely on distinct KPIs and visual pairings. Use this reference to pick proven chart stacks per domain.

---

## Industry-by-Industry Chart Blueprints

| Industry | Core Questions & KPIs | Best Visualization Stack | Common Pitfall to Avoid |
|---|---|---|---|
| **Finance, Banking & Fintech** | P&L variance, Risk/Return, Asset ratios, Fraud alerts, Price OHLC | **Waterfall** (P&L bridge), **Candlestick + Volume**, **Bullet Chart** (Budget vs Target), **Correlation Heatmap** (Portfolio diversification), **Network Graph** (AML fraud rings) | Using raw pie charts for portfolio attribution across 20+ holdings instead of Treemap / Sorted Bar |
| **E-Commerce & Retail** | Conversion rate, Cohort retention, AOV spread, RFM customer tiers, Cart drop-off | **Funnel Chart** (View → Cart → Checkout), **Cohort Heatmap** (Monthly Retention %), **Treemap** (SKU share), **Proportional Symbol Map** (Store sales) | Reporting mean order value (`AVG`) alone on right-skewed baskets — use **Histogram / Box Plot** or Median + P90 |
| **SaaS & Product Analytics** | MRR/ARR growth bridge, DAU/MAU stickiness, Feature adoption, Churn flow | **Waterfall** (New + Expansion - Contraction - Churn MRR), **Sankey** (User onboarding paths), **Line + Forecast Band**, **Line vs Target Bullet** | Tracking vanity cumulative signups (`UP and to the right!`) instead of active net retention |
| **Healthcare, Pharma & Biotech** | Patient survival, Trial dosage spread, Readmission rates, Disease outbreaks | **Step/Line Survival Curve** (Kaplan-Meier), **Box / Violin + Swarm Plots** (Biomarker response across trial arms), **Choropleth per 100k** (Normalized epidemiology) | Mapping raw case counts instead of cases **per 100k residents** (creates population map illusion!) |
| **Supply Chain, Logistics & Manufacturing** | Lead-time variance, On-time delivery %, Defect control limits, Route shipping | **Gantt Chart** (Production schedules), **Line w/ Control Limits (±3σ / SPC)**, **Origin-Destination Flow Map**, **Histogram** (Transit days) | Hiding delivery SLA breaches inside monthly averages without showing **P95 tail** |
| **Marketing & Growth** | Multi-touch attribution, CAC vs LTV, A/B test lift, Channel ROI | **Sankey** (Channel → Touchpoint → Conversion), **Lollipop / Sorted Bar** (ROAS by campaign), **Error-Bar / Forest Plot** (A/B lift CI) | Truncating conversion-rate y-axes to exaggerate negligible `0.2%` noisy lift |

---

## Multi-Chart Executive Dashboard Pattern ("F-Pattern Rule")

1. **Top Row:** 3–4 concise **KPI Headline Cards** (`Actual`, `Δ vs Prior`, `Target Bullet` / Sparkline).
2. **Primary Visual (Top-Left Anchor):** The core analytical answer (**Trend Line**, **Waterfall**, or **Proportional Map**).
3. **Diagnostic Breakdown (Top-Right / Bottom):** Ranked **Lollipop / Horizontal Bar** + **Distribution / Cohort Heatmap** wired via cross-filtering.
