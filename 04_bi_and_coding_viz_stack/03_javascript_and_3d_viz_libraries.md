# 04.3 · JavaScript 2D & 3D Web Visualization Libraries (Detailed Guide & Start Links)

JavaScript visualization libraries run directly in the browser — ranging from zero-boilerplate dashboard charting to low-level SVG engines and GPU-accelerated **WebGL/WebGPU 3D**.

---

## 1. Top JavaScript 2D & Dashboarding Libraries

| Library | Official Start Guide | Best For | Rendering | License | Key Trade-off |
|---|---|---|---|---|---|
| **Chart.js** | [chartjs.org/docs](https://www.chartjs.org/docs/latest/getting-started/) | Quick dashboards & standard charts | HTML5 Canvas | MIT (Free) | Lightweight (~60 KB) & easy setup, limited for custom bespoke layouts |
| **D3.js** | [d3js.org/getting-started](https://d3js.org/getting-started) | Completely custom, bespoke visuals | SVG, Canvas, HTML | BSD-3 / ISC (Free) | Total pixel control; steep learning curve (you build scales & tooltips yourself) |
| **Apache ECharts** | [echarts.apache.org/handbook](https://echarts.apache.org/handbook/en/get-started/) | Enterprise dashboards & big datasets | Canvas & SVG | Apache 2.0 (Free) | Huge built-in chart/map catalog (~300 KB bundle) |
| **ApexCharts** | [apexcharts.com/docs](https://apexcharts.com/docs/installation/) | Modern SaaS admin panels | SVG | MIT (Free) | Polished styling & tooltips out-of-the-box, slower on massive point counts |
| **Plotly.js** | [plotly.com/javascript](https://plotly.com/javascript/getting-started/) | Scientific, statistical & 3D charts | SVG & WebGL | MIT (Free) | Built-in zoom/pan, box/violin & 3D, very large bundle (>1 MB) |
| **Recharts** | [recharts.org/guide](https://recharts.org/en-US/guide) | React & Next.js apps | SVG (on D3) | MIT (Free) | Clean declarative JSX components, tied strictly to React |
| **Highcharts** | [highcharts.com/docs](https://www.highcharts.com/docs/index) | Accessibility & financial stock charts | SVG | Commercial (Free non-commercial) | Top-tier ARIA screen-reader accessibility, paid commercial license |

---

## 2. Rendering Technology & 3D WebGL Support

| Library | Rendering Tech | 3D Support | Best Use Case | License |
|---|---|---|---|---|
| **[Three.js](https://threejs.org/docs/#manual/en/introduction/Creating-a-scene)** | **WebGL / WebGPU** | Native 3D Engine | Custom 3D scenes, spatial point clouds, robotics/digital twins | MIT (Free) |
| **[Plotly.js](https://plotly.com/javascript/3d-charts/)** | **SVG / WebGL** | Built-in 3D Charts | 3D scatter, 3D surface plots, scientific / ML latent-space plots | MIT (Free) |
| **[Apache ECharts](https://echarts.apache.org/en/option-gl.html)** | **Canvas / SVG / WebGL** | Via `echarts-gl` | High-volume enterprise dashboards, 3D globes & 3D bars | Apache 2.0 (Free) |
| **[D3.js](https://d3js.org/)** | **SVG / Canvas / HTML** | 2D (3D via projection) | Bespoke data journalism graphics, custom Sankey/Network layouts | ISC (Free) |
| **[Chart.js](https://www.chartjs.org/)** | **HTML5 Canvas** | None (2D only) | Fast, lightweight standard KPI web cards | MIT (Free) |

---

## 3. When to Pick Each JS Library (+ Minimal Starter Code)

### `Chart.js` — Standard KPIs in 5 Lines (Canvas · MIT)
```javascript
new Chart(document.getElementById('salesChart'), {
  type: 'bar',
  data: { labels: ['East', 'West', 'Central'], datasets: [{ label: 'Sales ($k)', data: [790, 730, 501], backgroundColor: '#38bdf8' }] },
  options: { scales: { y: { beginAtZero: true } } }
});
```

### `D3.js` — Bespoke Interactive SVG (`scaleLinear` + `.join()`)
```javascript
const x = d3.scaleLinear().domain([0, 800]).range([0, 400]);
d3.select('#svgChart').selectAll('rect')
  .data([790, 730, 501])
  .join('rect')
  .attr('y', (_, i) => i * 32)
  .attr('width', d => x(d)).attr('height', 24).attr('fill', '#38bdf8');
```

### `Recharts` — Declarative React Components
```jsx
<ResponsiveContainer width="100%" height={240}>
  <BarChart data={regionSales}>
    <XAxis dataKey="region" /><YAxis /><Tooltip />
    <Bar dataKey="sales" fill="#38bdf8" radius={[6, 6, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
```

### `Apache ECharts` — Large-Scale Enterprise Option Config
```javascript
const chart = echarts.init(document.getElementById('echartsBox'));
chart.setOption({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['East', 'West', 'Central'] },
  yAxis: { type: 'value' },
  series: [{ type: 'bar', data: [790, 730, 501], large: true }]
});
```

### `Three.js` — Native WebGL 3D Spatial Visualization
```javascript
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
// Add 3D BufferGeometry point clouds / extruded spatial bars -> renderer.render(scene, camera)
```
