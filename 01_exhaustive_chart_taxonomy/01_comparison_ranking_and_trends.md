# 01.1 · Exhaustive Chart Taxonomy: Comparison, Ranking & Time-Series Trends

Every visualization begins with the **data types** you have (`Discrete Categories`, `Continuous Numbers`, `Time`) and **the question you need to answer**.

```mermaid
flowchart LR
  C["Comparison & Ranking\n(Categories + Metric)"] --> C1["Bar · Lollipop · Bullet\nDumbbell · Slope · Radar"]
  T["Trends & Change Over Time\n(Time + Metrics)"] --> T1["Line · Area · Streamgraph\nCandlestick · Waterfall · Gantt"]
```

---

## Family 1 · Comparison & Ranking Charts

| Chart Type | Visual Encoding | Required Data | Best When You Need To… | Watch Out For (Pitfall) |
|---|---|---|---|---|
| **Vertical / Horizontal Bar** | Length from `0` baseline | 1 Category + 1 Metric | Compare discrete categories cleanly; use **Horizontal** when labels are long (`Sub-Category`, `Country`) | **Never truncate y-axis above 0**; always sort descending unless natural order applies |
| **Lollipop Chart** | Thin stem + circle dot | 1 Category + 1 Metric | Rank 10–30 categories with less ink & clutter than thick solid bars | Tiny dots without direct labels make exact reading harder |
| **Grouped / Clustered Bar** | Side-by-side bars per group | 2 Categories + 1 Metric | Compare sub-groups across 2–3 cohorts (e.g., `Sales` by `Category` × `Year`) | >4 bars per cluster turns into dense visual noise |
| **Bullet Chart** | Bar + Target line + Qualitative bands | Metric + Target + Benchmarks | Replace cluttered speedometer gauges (`Actual Sales vs Quota` + `Poor/Good/Great` bands) | Hard to scan without clear legend for the target line |
| **Dumbbell / Barbell Chart** | 2 connected dots per row | 1 Category + 2 Timepoints/Groups | Highlight the **gap** between two periods (`2024 vs 2026`, `Before vs After`) | Too many overlapping wide labels if gap is very narrow |
| **Slope Chart** | Line connecting `T1 → T2` | Category + Value at `T1` & `T2` | Compare rank + magnitude changes simultaneously across exactly 2 time points | More than 6–8 lines crossing looks messy |
| **Radar / Spider Chart** | Radial spokes around center | 1–3 Entities × 5–8 Metrics | Compare multi-axis player/product skill profiles on uniform `0–100` scales | Area inside polygons grows quadratically, misleading visual weight; avoid >3 overlays |

---

## Family 2 · Trends, Change & Process Over Time

| Chart Type | Visual Encoding | Required Data | Best When You Need To… | Watch Out For (Pitfall) |
|---|---|---|---|---|
| **Line Chart** | Continuous slope connecting `(x, y)` | Continuous Date + 1–5 Metrics | Show acceleration, seasonality & trajectory over time | **"Spaghetti chart"** when >5 lines overlap -> switch to **Small Multiples** |
| **Area Chart** | Line + shaded area to `0` | Continuous Date + 1 Metric | Emphasize cumulative volume/magnitude over time (`Active Users`) | Stacking semi-transparent overlapping series muddies colors |
| **Stacked Area / Streamgraph** | Layered volume bands | Date + Category + Volume | Show total volume *and* shifting share over time (**Streamgraph** centers around zero for organic rhythm) | Hard to judge exact middle-layer thickness because baselines wiggle |
| **Candlestick / OHLC** | Body (`Open–Close`) + Wick (`High–Low`) | Date + Open, High, Low, Close | Financial price action, intraday volatility & reversal signals | Meaningless without consistent color rule (`Green/Blue = Up`, `Red/Orange = Down`) |
| **Waterfall Chart** | Floating `+ / -` bridge bars | Start + Sequential Deltas + End | Explain **how** you got from Start to End (`Gross Revenue → Discounts → COGS → Net Profit`) | Unclear colors if gains, losses, and subtotals look identical |
| **Gantt Chart** | Horizontal time intervals `(start → end)` | Task/Phase + Start Date + Duration | Project schedules, milestones, critical path overlaps & microservice latency traces | Too many rows without grouping milestones becomes unreadable |
