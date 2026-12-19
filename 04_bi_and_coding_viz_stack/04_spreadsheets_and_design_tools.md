# 04.4 · Spreadsheets & No-Code Design Tools (Detailed Guide & Start Links)

Not every project warrants a cloud warehouse or JavaScript framework. For ad-hoc financial summaries and editorial storytelling, spreadsheets and no-code design platforms deliver clean, shareable visuals in minutes.

```mermaid
flowchart LR
  NG["No-Code & Fast Delivery"] --> SS["Spreadsheets\nExcel · Google Sheets\nInstant Pivot & Conditional Formatting"]
  NG --> ED["Editorial Design Tools\nDatawrapper · Flourish\nNewsroom Embeds, Colorblind Checked & Animations"]
```

---

## 1. Microsoft Excel
- **Official Start Guide:** [Microsoft Excel — Create a Chart Start to Finish](https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2)
- **Best For:** Financial models, quick **PivotCharts**, sparklines, budget variance waterfalls, and fast executive decks where numbers live in workbooks.
- **Strengths:** Ubiquitous across every finance/ops team; supports **Power Query**, PivotTables, Sparklines, and clean Combo/Waterfall templates.
- **Trade-offs & Watch Outs:** Default Office templates include heavy gridlines, 3D pie temptations, and muted rainbow themes — apply visual integrity rules (`Zero baseline`, remove 3D, use clean accent color). Weak past ~1M rows.

---

## 2. Google Sheets
- **Official Start Guide:** [Google Docs Editors — Add & Edit a Chart](https://support.google.com/docs/answer/63824)
- **Best For:** Collaborative team trackers, live marketing logs, lightweight KPI dashboards via **Connected Sheets** (BigQuery integration), and fast link sharing.
- **Strengths:** Free, zero installation, real-time multi-user editing, easy embedding in Google Slides & Looker Studio.
- **Trade-offs & Watch Outs:** Less granular chart formatting/export DPI than Excel or Datawrapper; slows down on large datasets (>100k cells).

---

## 3. Datawrapper
- **Official Start Guide:** [Datawrapper Academy — Your First Chart](https://academy.datawrapper.de/)
- **Best For:** Journalism, newsletters, policy reports, public blogs, **clean responsive tables**, **choropleth/symbol maps**, and **slope/split bars**.
- **Strengths:** Built by newsroom designers (used by Reuters, NYT, Axios) — enforces typography, mobile responsiveness, direct labeling, and **automatic colorblindness simulation checks**!
- **Trade-offs & Watch Outs:** Built for static/guided interactive snapshots rather than connected live enterprise warehouse querying with complex filters.

---

## 4. Flourish
- **Official Start Guide:** [Flourish Help — Getting Started](https://help.flourish.studio/en/)
- **Best For:** Interactive **scrollytelling**, **animated bar-chart races**, **Sankey diagrams**, **survey swarms**, and **chord/network stories** without writing D3.js.
- **Strengths:** Turns complex D3-style animations and multi-slide data stories into simple spreadsheet-upload templates ready to embed cleanly via iframe.
- **Trade-offs & Watch Outs:** Free plan publishes data publicly (paid plans required for private company datasets or CSV download control).
