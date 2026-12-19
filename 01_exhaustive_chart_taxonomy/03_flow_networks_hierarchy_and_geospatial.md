# 01.3 · Exhaustive Chart Taxonomy: Flows, Networks, Hierarchies & Geospatial Maps

```mermaid
flowchart LR
  F["Flow, Network & Hierarchy\n(Nodes, Edges, Paths)"] --> F1["Sankey · Chord · Node-Link\nAdjacency Matrix · Dendrogram"]
  G["Geospatial Maps\n(Location + Value)"] --> G1["Choropleth · Symbol Map\nGeo Hexbin · Flow Map"]
```

---

## Family 6 · Flow, Network & Hierarchical Diagrams

| Chart Type | Best When You Need To… | Watch Out For |
|---|---|---|
| **Sankey Diagram** | Trace conserved quantities flowing stage-to-stage (`Traffic → Page → Checkout`, `Energy`, `Budget Allocation`) | Loops/cycles break clean left-to-right readability |
| **Chord Diagram** | Visualize symmetric two-way flows between entities (`Migration`, `Trade`, `Microservice Calls`) | Dense spaghetti center past 10–12 entities without interactive hover filtering |
| **Network (Force-Directed Node-Link)** | Uncover hubs, bridges, fraud rings & clusters in social/citation/dependency graphs | Random hairball layouts hide structure past ~150 nodes -> switch to **Adjacency Matrix** |
| **Adjacency Matrix** | Display dense networks cleanly without crossing edges (`Clustered heatmap` of `Node i → Node j`) | Matrix row/column ordering matters — seriate/cluster rows to reveal blocks |
| **Dendrogram / Tree Diagram** | Show hierarchical clustering splits or org/taxonomy trees with branch distances | Leaves overlap fast without horizontal scrollable spacing |
| **Word Cloud** | Quick qualitative vibe check of high-frequency survey/review themes | Word length & bright color distort frequency perception — use a **Horizontal Bar** for exact rankings! |

---

## Family 7 · Geospatial & Mapping Charts

| Map Type | Visual Mechanism | Best When You Need To… | Critical Geographic Pitfall |
|---|---|---|---|
| **Choropleth (Filled) Map** | Shades administrative boundaries (`States`, `ZIPs`, `Countries`) by normalized metric | Show **rates/percentages** (`GDP per Capita`, `Unemployment %`, `Votes %`) | **Never map raw counts (`Population`, `Total Sales`) with Choropleth!** Large rural polygons visually dwarf small dense cities — normalize per capita or use Symbol Map |
| **Proportional Symbol Map** | Scales circles/bubbles at coordinates `(Lat, Lon)` | Show raw totals (`Store Revenue`, `Hospital Beds`, `Earthquake Magnitude`) without polygon-area distortion | Overlapping circles in dense urban corridors require translucent fill + sorting small markers on top |
| **Geo Hexbin / Dot-Density Map** | Uniform equal-area hex cells or 1 dot = `N` units | Show unbiased spatial concentration (`Uber Pickups`, `Census Housing Density`) across uneven boundary sizes | Hex grid size changes perceived hotspots (Modifiable Areal Unit Problem) |
| **Origin-Destination Flow Map** | Curved weighted arcs linking `From → To` coordinates | Map flight routes, supply-chain shipping corridors, or migration streams | Crossing arcs clutter continents without bundling or filtering top routes |
| **Cartogram** | Resizes regions intentionally proportional to data (`Electoral Votes`) | Correct land-area bias completely in election or population analysis | Heavy distortion makes unfamiliar countries unrecognizable |
