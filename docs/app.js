const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0. Choose the Chart by Analytical Goal ---
const GOALS = [
  {
    id: 'compare', lbl: 'Compare Categories',
    best: 'Vertical/Horizontal Bar Chart, Lollipop Chart, Bullet Chart',
    example: '01_superstore_forecast_and_maps.twbx (Lollipop_chart) & 02_fdic_bank_ratios (Bar chart)',
    pitfall: 'Avoid pie charts with > 3–4 slices — human eyes compare lengths much more accurately than angles.',
    svg: () => {
      const d = [['Phones', 330], ['Chairs', 328], ['Storage', 224], ['Tables', 207]];
      const bars = d.map(([k, v], i) => {
        const y = 18 + i * 34; const w = (v / 360) * 230;
        return `<text x="6" y="${y + 13}" fill="var(--muted)" font-size="11">${k}</text><line x1="72" y1="${y + 9}" x2="${(72 + w).toFixed(1)}" y2="${y + 9}" stroke="#38bdf8" stroke-width="3"/><circle cx="${(72 + w).toFixed(1)}" cy="${y + 9}" r="6" fill="#38bdf8"/><text x="${(83 + w).toFixed(1)}" y="${y + 13}" fill="var(--text)" font-size="11" font-weight="700">$${v}k</text>`;
      }).join('');
      return `<svg viewBox="0 0 380 165"><text x="6" y="12" fill="var(--muted)" font-size="10.5">Sorted Lollipop Ranking (Zero-Anchored)</text>${bars}</svg>`;
    },
  },
  {
    id: 'trend', lbl: 'Trends Over Time',
    best: 'Line Chart, Area Chart',
    example: '01_superstore_forecast_and_maps.twbx (Binder_Sales_forecast)',
    pitfall: 'Too many overlapping lines ("spaghetti charts") destroy readability — limit to 3–5 series or use small multiples.',
    svg: () => `<svg viewBox="0 0 380 165"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Monthly Trend + Forecast Band (Green Continuous Date)</text><polyline points="24,132 82,115 140,122 198,86 256,74" fill="none" stroke="#38bdf8" stroke-width="3"/><polygon points="256,74 352,32 352,70" fill="rgba(52,211,153,0.18)"/><polyline points="256,74 352,51" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="5,4"/><line x1="20" y1="142" x2="360" y2="142" stroke="var(--border)"/><text x="20" y="156" fill="var(--muted)" font-size="10">Q1</text><text x="140" y="156" fill="var(--muted)" font-size="10">Q2</text><text x="250" y="156" fill="var(--muted)" font-size="10">Q3 (Actual)</text><text x="315" y="156" fill="#34d399" font-size="10">Q4 Forecast</text></svg>`,
  },
  {
    id: 'rel', lbl: 'Relationships',
    best: 'Scatter Plot, Bubble Chart, Correlation Heatmap',
    example: 'Superstore Discount vs Profit scatter + FDIC Asset Ratio comparisons',
    pitfall: 'Never assume correlation proves causation — always check confounding dimensions like Category or Region.',
    svg: () => {
      const pts = [[40, 128, 5, '#38bdf8'], [75, 114, 7, '#38bdf8'], [120, 96, 6, '#38bdf8'], [165, 88, 9, '#38bdf8'], [220, 62, 10, '#34d399'], [275, 42, 7, '#34d399'], [310, 125, 8, '#fb923c']];
      return `<svg viewBox="0 0 380 165"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Sales vs Profit Bubble Scatter (Orange = Heavy Discount Outlier)</text><line x1="26" y1="24" x2="26" y2="144" stroke="var(--border)"/><line x1="26" y1="144" x2="355" y2="144" stroke="var(--border)"/><line x1="34" y1="132" x2="310" y2="36" stroke="rgba(148,163,184,0.4)" stroke-dasharray="4,4"/>${pts.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0.85"/>`).join('')}<text x="270" y="140" fill="#fb923c" font-size="10">Over-discounted</text></svg>`;
    },
  },
  {
    id: 'dist', lbl: 'Distributions',
    best: 'Histogram, Box Plot, Violin Plot',
    example: 'Order delivery lead-time bins & profit spread per shipping class',
    pitfall: 'A single summary average hides bimodal shapes, skew, and extreme negative outliers.',
    svg: () => {
      const h = [18, 42, 86, 106, 72, 34, 16, 10];
      return `<svg viewBox="0 0 380 165"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Histogram Bins Showing Right-Skewed Tail</text>${h.map((v, i) => `<rect x="${28 + i * 40}" y="${142 - v}" width="36" height="${v}" rx="3" fill="${i === 3 ? '#34d399' : '#38bdf8'}" opacity="0.85"/>`).join('')}<line x1="24" y1="142" x2="355" y2="142" stroke="var(--border)"/></svg>`;
    },
  },
  {
    id: 'part', lbl: 'Part-to-Whole',
    best: 'Stacked Bar Chart, Treemap, Donut Chart',
    example: '02_fdic_bank_ratios_geospatial.twbx (Tree map sizing performance)',
    pitfall: 'Avoid 3D pie/donut effects that tilt circles into ellipses and distort perceived slice area.',
    svg: () => `<svg viewBox="0 0 380 165"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Treemap Proportion Layout (Zero 3D Distortion)</text><rect x="14" y="24" width="190" height="126" rx="6" fill="#38bdf8" opacity="0.85"/><text x="24" y="46" fill="#0f172a" font-size="12" font-weight="700">Technology (46%)</text><rect x="210" y="24" width="154" height="72" rx="6" fill="#34d399" opacity="0.85"/><text x="220" y="46" fill="#0f172a" font-size="12" font-weight="700">Furniture (32%)</text><rect x="210" y="102" width="154" height="48" rx="6" fill="#fb923c" opacity="0.85"/><text x="220" y="128" fill="#0f172a" font-size="11.5" font-weight="700">Office Supplies (22%)</text></svg>`,
  },
  {
    id: 'geo', lbl: 'Geographic Data',
    best: 'Choropleth (Filled) Map, Proportional Symbol Map',
    example: '01_superstore_forecast_and_maps.twbx & 02_fdic_bank_ratios (Symbol map)',
    pitfall: 'Geographic area bias: huge sparsely populated states look dominant — pair maps with ranked bars or sized circles.',
    svg: () => `<svg viewBox="0 0 380 165"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Proportional Symbol Map (Circle Size = Volume, Prevents Area Bias)</text><rect x="14" y="24" width="350" height="126" rx="10" fill="rgba(148,163,184,0.08)" stroke="var(--border)"/><circle cx="72" cy="84" r="18" fill="#38bdf8" opacity="0.8"/><text x="72" y="88" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">CA</text><circle cx="176" cy="112" r="13" fill="#34d399" opacity="0.8"/><text x="176" y="116" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">TX</text><circle cx="294" cy="64" r="20" fill="#38bdf8" opacity="0.85"/><text x="294" y="68" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">NY</text><circle cx="242" cy="78" r="10" fill="#fb923c" opacity="0.85"/><text x="242" y="82" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">IL</text></svg>`,
  },
];
let goalId = 'compare';
function renderGoals() {
  document.getElementById('goalTabs').innerHTML = GOALS.map((g) => `<button type="button" class="seg-btn ${g.id === goalId ? 'active' : ''}" data-id="${g.id}">${g.lbl}</button>`).join('');
  document.getElementById('goalTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { goalId = b.dataset.id; renderGoals(); }));
  const g = GOALS.find((x) => x.id === goalId);
  document.getElementById('goalChart').innerHTML = g.svg();
  document.getElementById('goalInfo').innerHTML = `
    <div class="card"><strong>Best Chart Types</strong><span>${g.best}</span></div>
    <div class="card" style="margin-top:8px;"><strong>Real Repo Example</strong><span>${g.example}</span></div>
    <div class="callout-warn"><strong>Watch Out For:</strong> ${g.pitfall}</div>`;
}

// --- 1. Visual Design & Data Integrity Simulator ---
let intMode = 'honest';
const INT_MODES = [
  { id: 'honest', lbl: 'Honest (Zero Axis + Accent + Sorted)' },
  { id: 'trunc', lbl: 'Bad: Truncated Y-Axis (Starts at 90)' },
  { id: 'rainbow', lbl: 'Bad: Cluttered Rainbow + Unsorted' },
];
function renderIntegrity() {
  document.getElementById('intTabs').innerHTML = INT_MODES.map((m) => `<button type="button" class="seg-btn ${m.id === intMode ? 'active' : ''}" data-id="${m.id}">${m.lbl}</button>`).join('');
  document.getElementById('intTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { intMode = b.dataset.id; renderIntegrity(); }));

  const base = intMode === 'rainbow'
    ? [['Center', 96, '#ef4444'], ['East', 99, '#22c55e'], ['South', 95, '#eab308'], ['West', 98, '#ec4899']]
    : [['East', 99, '#38bdf8'], ['West', 98, '#94a3b8'], ['Center', 96, '#94a3b8'], ['South', 95, '#fb923c']];
  const minAxis = intMode === 'trunc' ? 90 : 0;
  const maxAxis = 105;
  const bars = base.map(([k, v, col], i) => {
    const h = ((v - minAxis) / (maxAxis - minAxis)) * 108;
    const x = 44 + i * 82;
    return `${intMode === 'rainbow' ? `<line x1="30" y1="${136 - h}" x2="355" y2="${136 - h}" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>` : ''}<rect x="${x}" y="${(136 - h).toFixed(1)}" width="46" height="${h.toFixed(1)}" rx="4" fill="${col}"/><text x="${x + 23}" y="${(130 - h).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${v}%</text><text x="${x + 23}" y="152" text-anchor="middle" fill="var(--muted)" font-size="11">${k}</text>`;
  }).join('');
  document.getElementById('intChart').innerHTML = `<svg viewBox="0 0 380 165"><text x="8" y="13" fill="${intMode === 'honest' ? '#34d399' : '#fb923c'}" font-size="11" font-weight="700">${intMode === 'trunc' ? 'MISLEADING: Baseline=90% makes 99% vs 95% look 2x taller!' : intMode === 'rainbow' ? 'CLUTTERED: Alphabetical + Red/Green + heavy gridlines' : 'HONEST: Y=0 Baseline + Sorted + Colorblind-Safe Accent'}</text><line x1="30" y1="136" x2="355" y2="136" stroke="var(--border)"/><text x="6" y="138" fill="var(--muted)" font-size="10">${minAxis}%</text>${bars}</svg>`;

  document.getElementById('intNotes').innerHTML = [
    ['1. Start Bar Axes at Zero', 'Truncating bar baselines exaggerates small 3% shifts into fake 2x differences.'],
    ['2. Purposeful Color', 'Neutral slate base + single accent highlight (instead of rainbow bars).'],
    ['3. Colorblind-Safe', 'Blue (#38bdf8) vs Orange (#fb923c) + direct labels avoids red-green ambiguity.'],
    ['4. Data-Ink & Logical Sort', 'Drop heavy gridlines/3D bevels and sort largest-to-smallest unless chronological.'],
  ].map(([t2, d]) => `<div class="card"><strong>${t2}</strong><span>${d}</span></div>`).join('');
}

// --- 2. Tableau BI Core Concepts, Editions, Workspace & Pills ---
let tabTopic = 'editions';
let pillMode = 'discrete';
const TAB_TOPICS = [
  {
    id: 'editions', lbl: 'Core Editions & .twb/.twbx',
    svg: () => `<svg viewBox="0 0 400 175"><rect x="10" y="16" width="118" height="62" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/><text x="69" y="40" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Tableau Prep</text><text x="69" y="58" text-anchor="middle" fill="var(--muted)" font-size="10">Clean &amp; Shape (.tfl)</text><line x1="128" y1="47" x2="152" y2="47" stroke="var(--muted)" stroke-width="2"/><rect x="152" y="16" width="124" height="62" rx="8" fill="rgba(52,211,153,0.16)" stroke="#34d399"/><text x="214" y="40" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Desktop / Public</text><text x="214" y="58" text-anchor="middle" fill="var(--muted)" font-size="10">Build Sheets &amp; Stories</text><line x1="276" y1="47" x2="300" y2="47" stroke="var(--muted)" stroke-width="2"/><rect x="300" y="16" width="90" height="62" rx="8" fill="rgba(251,146,60,0.16)" stroke="#fb923c"/><text x="345" y="40" text-anchor="middle" fill="#fb923c" font-size="11.5" font-weight="700">.twbx ZIP</text><text x="345" y="58" text-anchor="middle" fill="var(--muted)" font-size="10">.twb + .hyper</text><rect x="10" y="96" width="380" height="66" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="22" y="118" fill="var(--text)" font-size="11.5" font-weight="700">Real Packaged Workbooks in this Repo:</text><text x="22" y="136" fill="var(--muted)" font-size="10.5">• 01_superstore_forecast_and_maps.twbx (Lollipop + Forecast)</text><text x="22" y="152" fill="var(--muted)" font-size="10.5">• 02_fdic_bank_ratios_geospatial.twbx &amp; 03_superstore_lod_and_table_calcs.twbx</text></svg>`,
    cards: [
      ['Tableau Desktop', 'Licensed authoring tool connecting live or via .hyper extracts; publishes privately to Server/Cloud.'],
      ['Tableau Public', 'Free public sharing platform (extract-based only, row limits apply — avoid sensitive/PII data).'],
      ['Tableau Prep', 'Dedicated visual ETL workspace to clean, split, pivot & union messy files before Desktop.'],
      ['.twb vs .twbx Files', '.twb saves lightweight XML structure only; .twbx packages .twb + embedded .hyper extract together.'],
    ],
  },
  {
    id: 'pills', lbl: 'Data Pane & Blue/Green Pills',
    svg: null,
    cards: [
      ['Dimensions (Blue / Discrete)', 'Categorical buckets (Region, Category, Customer ID) that slice views into distinct headers & panes.'],
      ['Measures (Green / Continuous)', 'Numeric fields (SUM(Sales), AVG(Profit Ratio)) that aggregate along continuous axes or color gradients.'],
      ['Discrete Date: MONTH(Date)', 'Groups every year’s Jan together into separate discrete blue column headers (Jan | Feb | Mar).'],
      ['Continuous Date: DATETRUNC', 'Plots an unbroken green chronological timeline (2024 Jan → 2025 Jan) ideal for trend & forecast lines.'],
    ],
  },
  {
    id: 'workspace', lbl: 'Workspace & Building Blocks',
    svg: () => `<svg viewBox="0 0 400 175"><rect x="10" y="14" width="115" height="68" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="67" y="36" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">1. Data Source</text><text x="67" y="54" text-anchor="middle" fill="var(--muted)" font-size="9.5">Excel/CSV + Noodles</text><rect x="142" y="14" width="118" height="68" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399"/><text x="201" y="36" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">2. Worksheet</text><text x="201" y="54" text-anchor="middle" fill="var(--muted)" font-size="9.5">Cols/Rows + Marks</text><rect x="276" y="14" width="114" height="68" rx="8" fill="rgba(251,146,60,0.14)" stroke="#fb923c"/><text x="333" y="36" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">3. Show Me</text><text x="333" y="54" text-anchor="middle" fill="var(--muted)" font-size="9.5">Bar/Map/Treemap</text><rect x="10" y="98" width="182" height="64" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="101" y="122" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">4. Dashboards (Tiled/Floating)</text><text x="101" y="142" text-anchor="middle" fill="var(--muted)" font-size="10">Combine sheets + Use as Filter action</text><rect x="208" y="98" width="182" height="64" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="299" y="122" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">5. Stories</text><text x="299" y="142" text-anchor="middle" fill="var(--muted)" font-size="10">Sequence sheets into a guided narrative</text></svg>`,
    cards: [
      ['Data Source & Worksheets', 'Connect CSV/DB, Relate vs Join, then drag pills to Columns, Rows, Filters, Pages & Marks (Color/Size/Label/Detail).'],
      ['Show Me Panel', 'Automatically recommends valid charts (Bar, Line, Map, Scatter, Treemap) from your currently selected pills.'],
      ['Dashboards', 'Align multiple worksheets on one Tiled or Floating canvas and wire one chart as an interactive Filter Action.'],
      ['Stories', 'Chain dashboards & sheets into ordered caption points for executive walkthroughs.'],
    ],
  },
];
function renderTableauConcept() {
  document.getElementById('tabTabs').innerHTML = TAB_TOPICS.map((x) => `<button type="button" class="seg-btn ${x.id === tabTopic ? 'active' : ''}" data-id="${x.id}">${x.lbl}</button>`).join('');
  document.getElementById('tabTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { tabTopic = b.dataset.id; renderTableauConcept(); }));

  document.getElementById('pillModeBtns').innerHTML = [
    ['discrete', 'Blue Pill: Discrete (Headers)'],
    ['continuous', 'Green Pill: Continuous (Axis)'],
  ].map(([id, lbl]) => `<button type="button" class="seg-btn ${pillMode === id ? 'active' : ''}" data-id="${id}">${lbl}</button>`).join('');
  document.getElementById('pillModeBtns').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { pillMode = b.dataset.id; tabTopic = 'pills'; renderTableauConcept(); }));

  const cur = TAB_TOPICS.find((x) => x.id === tabTopic);
  if (cur.id === 'pills') {
    document.getElementById('tabDiagram').innerHTML = pillMode === 'discrete'
      ? `<svg viewBox="0 0 400 175"><rect x="10" y="14" width="160" height="26" rx="13" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/><text x="90" y="31" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">MONTH(Order Date) [Blue]</text><rect x="20" y="54" width="108" height="104" rx="6" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="74" y="74" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">Jan Pane</text><rect x="52" y="90" width="44" height="58" rx="4" fill="#38bdf8"/><rect x="144" y="54" width="108" height="104" rx="6" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="198" y="74" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">Feb Pane</text><rect x="176" y="102" width="44" height="46" rx="4" fill="#38bdf8"/><rect x="268" y="54" width="108" height="104" rx="6" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="322" y="74" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">Mar Pane</text><rect x="300" y="82" width="44" height="66" rx="4" fill="#38bdf8"/></svg>`
      : `<svg viewBox="0 0 400 175"><rect x="10" y="14" width="190" height="26" rx="13" fill="rgba(52,211,153,0.2)" stroke="#34d399"/><text x="105" y="31" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">DATETRUNC('month') [Green]</text><polyline points="28,130 96,112 164,120 232,80 300,66 368,46" fill="none" stroke="#34d399" stroke-width="3"/><line x1="20" y1="144" x2="375" y2="144" stroke="var(--border)"/><text x="24" y="160" fill="var(--muted)" font-size="10">Continuous Unbroken Time Axis (2024 → 2026)</text></svg>`;
  } else {
    document.getElementById('tabDiagram').innerHTML = cur.svg();
  }
  document.getElementById('tabCards').innerHTML = cur.cards.map(([t2, d]) => `<div class="card"><strong>${t2}</strong><span>${d}</span></div>`).join('');
}

// --- 3A & 3B. LOD Simulator & Order of Operations ---
const ROWS = [
  { key: 'West · Tech', view: 420, fixedReg: 730, excludeCat: 730, avgOrder: 140 },
  { key: 'West · Furn', view: 310, fixedReg: 730, excludeCat: 730, avgOrder: 103 },
  { key: 'East · Tech', view: 510, fixedReg: 790, excludeCat: 790, avgOrder: 170 },
  { key: 'East · Furn', view: 280, fixedReg: 790, excludeCat: 790, avgOrder: 93 },
];
let lodMode = 'view';
const LOD_MODES = [
  { id: 'view', lbl: 'Standard SUM', formula: 'SUM([Sales])', desc: 'Aggregates strictly at View grain (Region × Category).' },
  { id: 'fixed', lbl: 'FIXED [Region]', formula: '{FIXED [Region] : SUM([Sales])}', desc: 'Locks aggregation at Region grain (East=$790k, West=$730k).' },
  { id: 'exclude', lbl: 'EXCLUDE [Cat]', formula: '{EXCLUDE [Category] : SUM([Sales])}', desc: 'Drops Category from View grain—repeats Regional total.' },
  { id: 'include', lbl: 'INCLUDE [Sub]', formula: 'AVG({INCLUDE [Sub-Category] : SUM([Sales])})', desc: 'Evaluates finer Sub-Category grain first, then averages inside mark.' },
];
function renderLod() {
  document.getElementById('lodTabs').innerHTML = LOD_MODES.map((m) => `<button type="button" class="seg-btn ${m.id === lodMode ? 'active' : ''}" data-id="${m.id}">${m.lbl}</button>`).join('');
  document.getElementById('lodTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { lodMode = b.dataset.id; renderLod(); }));
  const m = LOD_MODES.find((x) => x.id === lodMode);
  document.getElementById('lodDesc').innerHTML = `<code>${m.formula}</code> — ${m.desc}`;
  const vals = ROWS.map((r) => lodMode === 'view' ? r.view : lodMode === 'fixed' ? r.fixedReg : lodMode === 'exclude' ? r.excludeCat : r.avgOrder);
  const maxV = 860, w = 440, h = 190, pad = 24;
  const bh = (h - pad * 2) / ROWS.length;
  const svg = ROWS.map((r, i) => {
    const bw = (vals[i] / maxV) * (w - 150);
    const y = pad + i * bh + 5;
    return `<text x="6" y="${y + 16}" fill="var(--muted)" font-size="11">${r.key}</text><rect x="108" y="${y}" width="${bw.toFixed(1)}" height="${bh - 10}" rx="4" fill="${lodMode === 'fixed' ? '#fb923c' : '#38bdf8'}" /><text x="${(114 + bw).toFixed(1)}" y="${y + 16}" fill="var(--text)" font-size="11" font-weight="700">$${vals[i]}k</text>`;
  }).join('');
  document.getElementById('lodChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${svg}</svg>`;
  document.getElementById('lodMeta').textContent = 'Compare: Standard SUM splits Category bars; FIXED & EXCLUDE return full Regional totals ($730k West, $790k East).';
}

const STAGES = [
  ['1. Extract Filters', 'Applied first when building .hyper extracts'],
  ['2. Data Source Filters', 'Restricts rows across entire workbook'],
  ['3. Context Filters', 'Runs BEFORE FIXED LODs & Top-N sets!'],
  ['4. FIXED LOD & Sets', 'Evaluated after Context, before Dimension Filters'],
  ['5. Dimension Filters', 'Blue pill WHERE filters on view dimensions'],
  ['6. INCLUDE / EXCLUDE LOD', 'Evaluated dynamically at View + LOD grain'],
  ['7. Measure Filters & Table Calcs', 'RUNNING_SUM, RANK, WINDOW_AVG evaluated last'],
];
let activeStage = 3;
function renderFunnel() {
  document.getElementById('orderFunnel').innerHTML = STAGES.map(([s, d], i) => `<div class="f-step ${i === activeStage ? 'hit' : ''}" data-i="${i}"><strong>${s}</strong><span>${d}</span></div>`).join('');
  document.getElementById('orderFunnel').querySelectorAll('.f-step').forEach((el) => el.addEventListener('click', () => { activeStage = Number(el.dataset.i); renderFunnel(); }));
  document.getElementById('orderNote').textContent = `Highlighted Stage: ${STAGES[activeStage][0]} — ${STAGES[activeStage][1]}`;
}

// --- 4. Popular BI, Code & JS 2D/3D Tool Stack ---
let toolTab = 'bi';
const TOOL_SETS = {
  bi: {
    lbl: 'BI & Design Tools',
    cols: ['Tool', 'Category', 'Strengths & Workflow', 'Licensing / Cost'],
    rows: [
      ['Tableau', 'BI Platform', 'Drag-and-drop visual analytics, LOD expressions, Show Me, Maps & Tableau Public', 'Commercial Desktop / Free Public'],
      ['Power BI', 'BI Platform', 'Deep Excel/Azure integration, DAX modeling & lower enterprise seat costs', 'Desktop Free / Pro Enterprise'],
      ['Looker Studio', 'BI Platform', 'Free browser dashboards connected directly to BigQuery, Sheets & GA4', 'Free (Google Workspace)'],
      ['Excel / Sheets', 'Spreadsheets', 'Fastest ad-hoc pivot charts & stakeholder summary tables', 'Office / Free Sheets'],
      ['Datawrapper / Flourish', 'Editorial Design', 'Clean responsive journalism charts & bar races with zero coding', 'Freemium / SaaS'],
    ],
  },
  pyR: {
    lbl: 'Python & R Code',
    cols: ['Library', 'Ecosystem', 'Ideal For', 'Key Advantage'],
    rows: [
      ['Matplotlib', 'Python', 'Custom axes, fine typography & multi-panel scientific figures', 'Total control over every artist/spine'],
      ['Seaborn', 'Python', 'Statistical EDA (histplot, boxplot, violin, correlation heatmaps)', 'Clean statistical defaults in 1 line'],
      ['Plotly', 'Python / Web', 'Interactive hover tooltips, zoom/pan & 3D scatter/surface exports', 'Standalone HTML + Dash dashboards'],
      ['ggplot2', 'R', 'Publication-grade charts built on the Grammar of Graphics (data+aes+geom)', 'Consistent composable grammar layers'],
    ],
  },
  js2d: {
    lbl: 'JavaScript 2D Libraries',
    cols: ['Library', 'Best For', 'Rendering', 'License & Key Trade-off'],
    rows: [
      ['Chart.js', 'Quick standard dashboards', 'HTML5 Canvas', 'MIT (~60 KB) — lightweight, less suited for bespoke custom layouts'],
      ['D3.js', 'Completely custom visuals', 'SVG, Canvas, HTML', 'BSD-3 / ISC — total pixel control, steep manual axes/tooltip curve'],
      ['Apache ECharts', 'Enterprise & large datasets', 'Canvas & SVG', 'Apache 2.0 (~300 KB) — huge chart/map catalog, heavier bundle'],
      ['ApexCharts', 'Modern SaaS admin panels', 'SVG', 'MIT — polished defaults & tooltips, slower on massive point counts'],
      ['Plotly.js', 'Scientific & 3D analytics', 'SVG & WebGL', 'MIT (>1 MB) — built-in zoom/3D/boxplots, large bundle size'],
      ['Recharts', 'React & Next.js apps', 'SVG (on D3)', 'MIT — clean declarative React components, React-only'],
      ['Highcharts', 'Accessibility & finance', 'SVG', 'Commercial (Free non-commercial) — best ARIA support, paid commercial license'],
    ],
  },
  js3d: {
    lbl: 'Rendering Tech & 3D Support',
    cols: ['Library', 'Rendering Tech', '3D Support', 'Best Use Case & License'],
    rows: [
      ['Three.js', 'WebGL / WebGPU', 'Native 3D Engine', 'Custom 3D scenes, spatial geometry & simulations · MIT (Free)'],
      ['Plotly.js', 'SVG / WebGL', 'Built-in 3D Charts', '3D scatter, 3D surface plots & scientific analytics · MIT (Free)'],
      ['Apache ECharts', 'Canvas / SVG / WebGL', 'Via echarts-gl', 'High-volume enterprise dashboards & 3D globes · Apache 2.0 (Free)'],
      ['D3.js', 'SVG / Canvas / HTML', '2D (3D via projection)', 'Bespoke editorial graphics & custom force/geo layouts · ISC (Free)'],
      ['Chart.js', 'HTML5 Canvas', 'None (2D only)', 'Fast, lightweight standard dashboard cards · MIT (Free)'],
    ],
  },
};
const REC_DATA = {
  bi: {
    rec: 'Recommended: Tableau Desktop/Public (interactive LOD discovery), Power BI (DAX + Microsoft orgs), or Looker Studio (free BigQuery).',
    code: "// Tableau Safe Margin & FIXED Regional Share\nSUM([Profit]) / NULLIF(SUM([Sales]), 0)\nSUM([Sales]) / MAX({ FIXED [Region] : SUM([Sales]) })",
  },
  eda: {
    rec: 'Recommended: Python Seaborn (distributions/heatmaps) or Plotly + R ggplot2 (layered Grammar of Graphics).',
    code: "import seaborn as sns\nsns.boxplot(data=df, x='region', y='profit', hue='category')\n# Or R: ggplot(df, aes(region, profit)) + geom_boxplot() + theme_minimal()",
  },
  web2d: {
    rec: 'Recommended: Chart.js (lightweight ~60KB Canvas), Recharts (React/Next.js JSX), or ApexCharts (SaaS admin UI).',
    code: "new Chart(ctx, {\n  type: 'bar',\n  data: { labels: ['East','West'], datasets: [{ data: [790, 730] }] },\n  options: { scales: { y: { beginAtZero: true } } }\n});",
  },
  bespoke: {
    rec: 'Recommended: D3.js (SVG/Canvas custom pixel control) or Datawrapper / Flourish (zero-code responsive newsroom embeds).',
    code: "const x = d3.scaleLinear().domain([0, 800]).range([0, 360]);\nd3.select('svg').selectAll('rect').data([790, 730])\n  .join('rect').attr('width', d => x(d)).attr('height', 24);",
  },
  viz3d: {
    rec: 'Recommended: Three.js (native WebGL/WebGPU 3D scenes), Plotly.js (built-in 3D surface/scatter), or Apache ECharts (echarts-gl globes).',
    code: "Plotly.newPlot('plot3d', [{\n  type: 'scatter3d', mode: 'markers',\n  x: [1,2,3], y: [4,5,6], z: [7,2,9]\n}]);",
  },
};
function renderTools() {
  document.getElementById('toolTabs').innerHTML = Object.entries(TOOL_SETS).map(([id, s]) => `<button type="button" class="seg-btn ${id === toolTab ? 'active' : ''}" data-id="${id}">${s.lbl}</button>`).join('');
  document.getElementById('toolTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { toolTab = b.dataset.id; renderTools(); }));
  const cur = TOOL_SETS[toolTab];
  document.getElementById('toolTableWrap').innerHTML = `<table><tr>${cur.cols.map((c) => `<th>${c}</th>`).join('')}</tr>${cur.rows.map((r) => `<tr>${r.map((v, i) => `<td>${i === 0 ? `<strong>${v}</strong>` : v}</td>`).join('')}</tr>`).join('')}</table>`;
  const rec = REC_DATA[document.getElementById('recFlow').value];
  document.getElementById('recResult').textContent = rec.rec;
  document.getElementById('toolCode').textContent = rec.code;
}
document.getElementById('recFlow').addEventListener('change', renderTools);

// --- 5. Repo Modules & Packaged Workbooks ---
const TREE = 'https://github.com/amirthaganeshp/data-visualization-fundamentals/tree/main';
const BLOB = 'https://github.com/amirthaganeshp/data-visualization-fundamentals/blob/main';
const CARDS = [
  ['00_viz_fundamentals_and_design', '6 analytical goals + 5 visual integrity principles (.md)', `${TREE}/00_viz_fundamentals_and_design`],
  ['00_tableau_basics_cheatsheet', 'Editions, .twb/.twbx, Blue vs Green pills, demo_basics.py', `${TREE}/00_tableau_basics_cheatsheet`],
  ['01_tableau_prep_and_modeling', 'Relationships (Noodles) vs Joins & .hyper extracts', `${TREE}/01_tableau_prep_and_modeling`],
  ['02_calculated_fields_and_lod', 'FIXED / INCLUDE / EXCLUDE & Order of Operations', `${TREE}/02_calculated_fields_and_lod`],
  ['03_dashboard_design_and_actions', 'Lollipop, Treemaps, Maps, Parameters & Dashboard Actions', `${TREE}/03_dashboard_design_and_actions`],
  ['04_bi_and_coding_viz_stack', 'Tableau/Power BI/Looker, Python/R ggplot2, JS 2D & 3D WebGL', `${TREE}/04_bi_and_coding_viz_stack`],
  ['01_superstore_forecast_and_maps.twbx', 'Dual-axis Lollipop, Forecast & Filled Maps workbook', `${BLOB}/workbooks/01_superstore_forecast_and_maps.twbx`],
  ['02_fdic_bank_ratios_geospatial.twbx', 'FDIC Bar chart, Symbol map & Treemap workbook', `${BLOB}/workbooks/02_fdic_bank_ratios_geospatial.twbx`],
  ['03_superstore_lod_and_table_calcs.twbx', 'FIXED CategoryQuantity LOD & Profit RANK workbook', `${BLOB}/workbooks/03_superstore_lod_and_table_calcs.twbx`],
  ['tools/inspect_twb.py', 'Python XML inspector parsing datasources, sheets & LODs', `${BLOB}/tools/inspect_twb.py`],
];
document.getElementById('wbGrid').innerHTML = CARDS.map(([n, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${n} ↗</strong><span>${d}</span></a>`).join('');

renderGoals();
renderIntegrity();
renderTableauConcept();
renderLod();
renderFunnel();
renderTools();
