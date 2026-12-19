# 04.2 · JavaScript & 3D Web Visualization Libraries

When building custom interactive web apps, choose a JavaScript visualization library based on **customization vs speed**, **React integration**, and **Canvas/SVG vs WebGL (3D)** scale.

---

## 1. Top JavaScript 2D & Dashboarding Libraries

| Library | Best For | Rendering | License | Key Trade-off |
|---|---|---|---|---|
| **[Chart.js](https://www.chartjs.org/)** | Quick dashboards & standard charts (bar, line, radar, pie) | HTML5 Canvas | MIT (Free) | Super lightweight (~60 KB) & easy setup, but limited for bespoke custom layouts |
| **[D3.js](https://d3js.org/)** | Completely custom, bespoke editorial visuals & custom interactions | SVG, Canvas, HTML | BSD-3 / ISC (Free) | Total pixel-level control, but steep learning curve — you build axes, scales & tooltips manually |
| **[Apache ECharts](https://echarts.apache.org/)** | Enterprise dashboards & large datasets (100k+ pts) | Canvas & SVG | Apache 2.0 (Free) | Huge chart/map variety & built-in zoom/brush, heavier bundle (~300 KB) |
| **[ApexCharts](https://apexcharts.com/)** | Modern, polished SaaS admin panels | SVG | MIT (Free) | Gorgeous defaults & annotations out-of-the-box, slower on massive point counts |
| **[Plotly.js](https://plotly.com/javascript/)** | Scientific, statistical, contour & 3D analytics charts | SVG & WebGL | MIT (Free) | Built-in zoom/pan, box/violin & 3D plots, very large bundle (>1 MB) |
| **[Recharts](https://recharts.github.io/)** | **React & Next.js** component dashboards | SVG (built on D3) | MIT (Free) | Clean declarative JSX (`<ResponsiveContainer><LineChart />`), tied strictly to React |
| **[Highcharts](https://www.highcharts.com/)** | Enterprise accessibility (`ARIA`/screen readers) & financial candlestick charts | SVG | Commercial (Free non-commercial) | Best-in-class accessibility & stock charts, requires paid license for commercial products |

---

## 2. Rendering Technology & 3D Support Comparison

| Library | Rendering Tech | 3D Support | Best Use Case | License |
|---|---|---|---|---|
| **[Three.js](https://threejs.org/)** | **WebGL / WebGPU** | Native 3D Engine | Custom 3D scenes, spatial geometry, particle sims, terrain flythroughs | MIT (Free) |
| **[Plotly.js](https://plotly.com/javascript/)** | **SVG / WebGL** | Built-in 3D Charts | 3D scatter, 3D surface plots, scientific / ML latent-space inspection | MIT (Free) |
| **[Apache ECharts](https://echarts.apache.org/)** | **Canvas / SVG / WebGL** | Via `echarts-gl` | High-volume enterprise dashboards, 3D bars, 3D globes & geo scatter | Apache 2.0 (Free) |
| **[D3.js](https://d3js.org/)** | **SVG / Canvas / HTML** | 2D (3D via projection math) | Bespoke data journalism graphics, custom force-directed graphs & choropleths | ISC (Free) |
| **[Chart.js](https://www.chartjs.org/)** | **HTML5 Canvas** | None (2D only) | Fast, lightweight standard KPI & executive web cards | MIT (Free) |

---

## 3. Minimal Starter Snippets (`Chart.js` vs `D3.js` vs `Recharts`)

### A. Quick `Chart.js` Bar Chart (Canvas · MIT)
```javascript
new Chart(document.getElementById('salesChart'), {
  type: 'bar',
  data: {
    labels: ['East', 'West', 'Central', 'South'],
    datasets: [{ label: 'Sales ($k)', data: [790, 730, 501, 391], backgroundColor: '#38bdf8' }]
  },
  options: { scales: { y: { beginAtZero: true } } } // Integrity rule #1!
});
```

### B. Bespoke `D3.js` Scale + SVG Binding (Full Control)
```javascript
const x = d3.scaleLinear().domain([0, 800]).range([0, 400]);
d3.select('#svgChart').selectAll('rect')
  .data([790, 730, 501, 391])
  .join('rect')
  .attr('y', (_, i) => i * 32)
  .attr('width', d => x(d))
  .attr('height', 24)
  .attr('fill', '#38bdf8');
```

### C. Declarative React with `Recharts`
```jsx
<ResponsiveContainer width="100%" height={260}>
  <BarChart data={regionSales}>
    <XAxis dataKey="region" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="sales" fill="#38bdf8" radius={[6, 6, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
```
