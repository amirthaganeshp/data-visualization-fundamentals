const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0. Foundations: Tufte's 6 Principles & 5-Step / 7-Stage Fry Workflows ---
let wfMode = '5step';
let wfStepIdx = 0;
const WORKFLOWS = {
  '5step': {
    lbl: '5-Step Practical Workflow',
    steps: [
      ['1. Define Goal', 'Pin down exact questions before querying (e.g., "Which product packaging drives the highest sales?").'],
      ['2. Collect Data', 'Pull internal sales, campaign, and packaging logs or verified public datasets.'],
      ['3. Clean Data', 'Strip duplicates, fix missing values, and filter holiday spikes/promo blips to get true baselines.'],
      ['4. Select Visuals', 'Match chart encoding to the relationship (Bar for categories, Line for trends, Scatter for correlation).'],
      ['5. Create & Polish', 'Build in BI/Code, enforce zero baselines, clear units, hierarchy & remove clutter.'],
    ],
  },
  fry7: {
    lbl: '7-Stage Fry Pipeline',
    steps: [
      ['1. Acquire', 'Pull raw data from SQL warehouses, CSV files, REST APIs, or surveys.'],
      ['2. Parse', 'Assign clean schemas, timestamps, units & categories so code or tools read reliably.'],
      ['3. Filter', 'Strip irrelevant bot rows, test orders, nulls, and out-of-scope outliers.'],
      ['4. Mine', 'Run summary stats, clustering, percentiles, or regressions to uncover real signal.'],
      ['5. Represent', 'Map patterns to visual form (bar, line, scatter, heatmap, spatial map).'],
      ['6. Refine', 'Polish typography, axis ticks, purposeful color accent, and direct annotations.'],
      ['7. Interact', 'Add hover tooltips, zoom/pan, sliders, or cross-filtering when exploration helps.'],
    ],
  },
};

const TUFTE_6 = [
  ['1. Proportional Representation', 'Visual size change must match numeric change: Lie Factor = (%Δ Graphic ÷ %Δ Data) ≈ 1.0.'],
  ['2. Clear, Detailed Labeling', 'Add thorough titles, units ($M, °F, %), and direct annotations at anomalies so nothing is guessed.'],
  ['3. Data Variation, Not Design', 'Keep bar widths, axis intervals & layout uniform so decoration shifts never mimic trends.'],
  ['4. Standardized Money Units', 'Use inflation-adjusted (Real / Constant) dollars instead of nominal dollars on multi-year money series.'],
  ['5. Match Variable & Data Dims', 'Never use fake 3D perspective bars or tilted cones to represent 1D or 2D numbers.'],
  ['6. Maintain Context', 'Never cherry-pick narrow windows or truncate baselines in ways that flip the broader story.'],
];

function renderFoundations() {
  document.getElementById('wfTabs').innerHTML = Object.entries(WORKFLOWS).map(([id, w]) => `<button type="button" class="seg-btn ${id === wfMode ? 'active' : ''}" data-id="${id}">${w.lbl}</button>`).join('');
  document.getElementById('wfTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { wfMode = b.dataset.id; wfStepIdx = 0; renderFoundations(); }));

  const steps = WORKFLOWS[wfMode].steps;
  document.getElementById('wfSteps').innerHTML = steps.map(([title], i) => `<button type="button" class="wf-pill ${i === wfStepIdx ? 'active' : ''}" data-i="${i}">${title}</button>`).join('<span style="color:var(--muted)">→</span>');
  document.getElementById('wfSteps').querySelectorAll('.wf-pill').forEach((b) => b.addEventListener('click', () => { wfStepIdx = Number(b.dataset.i); renderFoundations(); }));
  document.getElementById('wfDetail').innerHTML = `<strong>${steps[wfStepIdx][0]}:</strong> ${steps[wfStepIdx][1]}`;

  document.getElementById('tufteCards').innerHTML = TUFTE_6.map(([k, v]) => `<div class="card"><strong>${k}</strong><span>${v}</span></div>`).join('');

  const mult = Number(document.getElementById('lieMult').value);
  const moneyMode = document.getElementById('moneyMode').value;
  document.getElementById('lieMultVal').textContent = `${mult.toFixed(1)}×`;

  // Real data doubled (+100% from 20 to 40). Visual height scales by 20 + 20 * mult
  const dataDeltaPct = 100;
  const hBase = 40;
  const hSecond = Math.min(118, hBase * (1 + mult));
  const gfxDeltaPct = Math.round(((hSecond - hBase) / hBase) * 100);
  const lieFactor = (gfxDeltaPct / dataDeltaPct).toFixed(2);
  const lieCol = Math.abs(Number(lieFactor) - 1) <= 0.1 ? '#34d399' : '#fb923c';

  const linePts = moneyMode === 'real' ? '230,114 268,110 306,108 344,104 382,100' : '230,126 268,108 306,86 344,58 382,34';
  const moneyCol = moneyMode === 'real' ? '#38bdf8' : '#fb923c';

  document.getElementById('tufteSvg').innerHTML = `
    <svg viewBox="0 0 410 165">
      <text x="8" y="14" fill="${lieCol}" font-size="10.5" font-weight="700">Lie Factor = ${lieFactor} (Ideal = 1.00)</text>
      <rect x="24" y="${142 - hBase}" width="38" height="${hBase}" rx="3" fill="#94a3b8"/>
      <rect x="82" y="${142 - hSecond}" width="38" height="${hSecond}" rx="3" fill="${lieCol}"/>
      <text x="43" y="156" text-anchor="middle" fill="var(--muted)" font-size="10">$20M</text>
      <text x="101" y="156" text-anchor="middle" fill="var(--text)" font-size="10">$40M (+100%)</text>
      <line x1="185" y1="22" x2="185" y2="152" stroke="var(--border)" stroke-dasharray="3,3"/>
      <text x="200" y="14" fill="${moneyCol}" font-size="10.5" font-weight="700">${moneyMode === 'real' ? 'CPI Deflated Real Revenue (Honest)' : 'Raw Nominal $ (Inflation Illusion!)'}</text>
      <polyline points="${linePts}" fill="none" stroke="${moneyCol}" stroke-width="3"/>
      <line x1="215" y1="142" x2="392" y2="142" stroke="var(--border)"/>
      <text x="225" y="156" fill="var(--muted)" font-size="9.5">1995 → 2026 Time Series</text>
    </svg>`;
  document.getElementById('tufteMeta').textContent = Number(lieFactor) === 1
    ? 'Honest 1:1 visual proportionality (Lie Factor = 1.00) with inflation-adjusted real trend.'
    : `Distorted! A +100% data change looks like +${gfxDeltaPct}% visually (Lie Factor = ${lieFactor}).`;
}
document.getElementById('lieMult').addEventListener('input', renderFoundations);
document.getElementById('moneyMode').addEventListener('change', renderFoundations);

// --- 1. Classic Masterpieces & Tufte Case Studies ---
let classicId = 'minard';
let chalView = 'after';
const CLASSICS = [
  {
    id: 'minard', lbl: 'Minard 1812 (Moscow)',
    cards: [
      ['6 Variables on 1 Sheet', 'Army Size (ribbon width: 422k → 10k), Lat, Lon, Advance/Retreat color, Dates & Freezing Winter °R curve.'],
      ['Multivariate Design Masterpiece', 'Every pixel maps quantitative collapse: crossing Berezina River + -30°R frost vertically align below.'],
      ['Design Lesson Today', 'Combine small aligned sub-charts sharing a common X-axis rather than cramming Dual Y-Axes.'],
    ],
  },
  {
    id: 'challenger', lbl: 'Challenger 1986 (Before vs Tufte)',
    cards: [
      ['Before: Morton Thiokol Rockets', 'Sorted chronologically (SRM 1..24) inside rocket illustrations — buries temperature & hides danger!'],
      ['After: Tufte Temperature Scatter', 'Plots Temperature (°F) on X vs O-Ring Damage Index on Y + highlights the fatal 26°–29°F launch window.'],
      ['Life-Saving Lesson', 'Visual encoding directly drives human judgment: never let decorative templates hide key X-Y correlation.'],
    ],
  },
  {
    id: 'playfair', lbl: 'Playfair 1786 (Trade Balance)',
    cards: [
      ['Father of Statistical Charts', 'William Playfair invented line, area, bar & pie charts to turn dense trade ledgers into immediate visuals.'],
      ['Direct Gap Shading', 'Shaded pink ("Balance Against") vs gold ("Balance in Favour") highlights crossover point instantaneously.'],
      ['Design Lesson Today', 'Label directly inside curves/areas instead of making readers chase separate corner legends.'],
    ],
  },
  {
    id: 'snow', lbl: 'John Snow 1854 (Cholera Map)',
    cards: [
      ['Geospatial Pinpoint Discovery', 'Plotting death counts on street addresses beside water pumps exposed a tight cluster at Broad Street Pump.'],
      ['Real-World Action', 'Removing the pump handle immediately halted the 1854 London cholera outbreak & birthed modern epidemiology.'],
      ['Design Lesson Today', 'Map raw incidents accurately at point level (Symbol/Dot map) to prevent polygon area distortion.'],
    ],
  },
];
function renderClassics() {
  document.getElementById('classicTabs').innerHTML = CLASSICS.map((c) => `<button type="button" class="seg-btn ${c.id === classicId ? 'active' : ''}" data-id="${c.id}">${c.lbl}</button>`).join('');
  document.getElementById('classicTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { classicId = b.dataset.id; renderClassics(); }));

  document.getElementById('challengerCtrl').style.display = classicId === 'challenger' ? 'flex' : 'none';
  document.getElementById('chalBtns').innerHTML = [
    ['after', 'Tufte Redesign: Damage vs Temp (°F)'],
    ['before', 'Original Rocket Order Diagram (Hidden Risk)'],
  ].map(([id, lbl]) => `<button type="button" class="seg-btn ${chalView === id ? 'active' : ''}" data-id="${id}">${lbl}</button>`).join('');
  document.getElementById('chalBtns').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { chalView = b.dataset.id; renderClassics(); }));

  if (classicId === 'minard') {
    document.getElementById('classicVisual').innerHTML = `<img class="plate-img" src="assets/minard_1812.jpg" alt="Charles Minard 1812 Napoleon Russian Campaign Map">`;
  } else if (classicId === 'playfair') {
    document.getElementById('classicVisual').innerHTML = `<img class="plate-img" src="assets/playfair_1786.jpg" alt="William Playfair 1786 Exports and Imports Chart">`;
  } else if (classicId === 'challenger') {
    document.getElementById('classicVisual').innerHTML = chalView === 'before'
      ? `<img class="plate-img" src="assets/challenger_rockets.jpg" alt="Original Morton Thiokol Rocket Order O-Ring Table">`
      : `<img class="plate-img" src="assets/challenger_tufte_scatter.jpg" alt="Edward Tufte Challenger O-Ring Damage vs Temperature Scatter Plot">`;
  } else {
    document.getElementById('classicVisual').innerHTML = `
      <svg viewBox="0 0 400 210">
        <text x="8" y="15" fill="var(--muted)" font-size="11">John Snow (1854) — Broad Street Water Pump Outbreak Cluster</text>
        <line x1="30" y1="95" x2="370" y2="85" stroke="var(--border)" stroke-width="10"/>
        <line x1="185" y1="28" x2="205" y2="195" stroke="var(--border)" stroke-width="10"/>
        <circle cx="195" cy="90" r="10" fill="#fb923c"/><text x="210" y="94" fill="#fb923c" font-size="11" font-weight="700">Broad St. Pump (Contaminated)</text>
        ${[[172, 78], [182, 82], [186, 104], [202, 106], [164, 98], [216, 86], [176, 114], [190, 68], [208, 72], [154, 84], [228, 102]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="10" rx="1" fill="#38bdf8"/>`).join('')}
        <circle cx="72" cy="158" r="6" fill="#34d399"/><text x="82" y="162" fill="#34d399" font-size="10">Clean Pump (Few Deaths)</text>
      </svg>`;
  }

  const cur = CLASSICS.find((c) => c.id === classicId);
  document.getElementById('classicInfo').innerHTML = `<div class="card-grid">${cur.cards.map(([k, v]) => `<div class="card"><strong>${k}</strong><span>${v}</span></div>`).join('')}</div>`;
}

// --- 2. Exhaustive Chart Taxonomy (7 Families · 36 Charts) ---
const FAMILIES = [
  { id: 'all', lbl: 'All Families' },
  { id: 'comp', lbl: '1. Comparison' },
  { id: 'trend', lbl: '2. Trends & Time' },
  { id: 'dist', lbl: '3. Distributions' },
  { id: 'rel', lbl: '4. Relationships' },
  { id: 'part', lbl: '5. Part-to-Whole' },
  { id: 'flow', lbl: '6. Flow & Network' },
  { id: 'geo', lbl: '7. Geospatial' },
];

const CHARTS = [
  {
    id: 'bar', fam: 'comp', name: 'Bar / Horizontal Bar', tag: 'Ranking & Totals',
    data: '1 Discrete Category + 1 Continuous Metric',
    use: 'Standard workhorse for comparing totals or averages across categories; use Horizontal when labels are long.',
    ind: 'Retail SKU sales, Marketing ROAS, Bank asset comparisons',
    pitfall: 'Truncating the y-axis above 0 exaggerates minor differences. Sort descending unless ordered naturally.',
    tools: 'All BI (Tableau, Power BI), Chart.js, Matplotlib, ggplot2',
    svg: () => {
      const d = [['Phones', 330, '#38bdf8'], ['Chairs', 295, '#94a3b8'], ['Storage', 224, '#94a3b8'], ['Tables', 160, '#fb923c']];
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Sorted Horizontal Bar (Zero-Anchored · 1 Accent)</text>${d.map(([k, v, c], i) => { const y = 26 + i * 34; const w = (v / 360) * 245; return `<text x="6" y="${y + 16}" fill="var(--muted)" font-size="11">${k}</text><rect x="64" y="${y}" width="${w.toFixed(1)}" height="22" rx="4" fill="${c}"/><text x="${(70 + w).toFixed(1)}" y="${y + 15}" fill="var(--text)" font-size="11" font-weight="700">$${v}k</text>`; }).join('')}</svg>`;
    },
  },
  {
    id: 'lollipop', fam: 'comp', name: 'Lollipop Chart', tag: 'Clean Many-Item Rank',
    data: '1 Category (10–30 items) + 1 Metric',
    use: 'Ranks many categories with thin stems instead of heavy solid rectangles (high data-ink ratio).',
    ind: 'HR attrition by department, Sub-Category profit rankings',
    pitfall: 'Without direct numbers at each dot, exact magnitude is slightly slower to judge than thick bars.',
    tools: 'Tableau Dual-Axis (03_tableau_bi/workbooks/01_superstore...), D3.js, Python',
    svg: () => {
      const d = [['West', 320], ['East', 290], ['Central', 210], ['South', 165]];
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Lollipop Chart (Minimal Ink Stem + Circle)</text>${d.map(([k, v], i) => { const y = 32 + i * 34; const x = 68 + (v / 350) * 255; return `<text x="6" y="${y + 4}" fill="var(--muted)" font-size="11">${k}</text><line x1="68" y1="${y}" x2="${x.toFixed(1)}" y2="${y}" stroke="#38bdf8" stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y}" r="6.5" fill="#38bdf8"/><text x="${(x + 11).toFixed(1)}" y="${y + 4}" fill="var(--text)" font-size="11" font-weight="700">$${v}k</text>`; }).join('')}</svg>`;
    },
  },
  {
    id: 'grouped', fam: 'comp', name: 'Grouped / Clustered Bar', tag: 'Multi-Group Compare',
    data: '2 Discrete Categories + 1 Metric',
    use: 'Compare sub-categories side-by-side within parent groups (e.g., 2025 vs 2026 per Region).',
    ind: 'YoY SaaS quarter compare, Segment × Channel revenue',
    pitfall: 'More than 3–4 bars per group turns into cluttered noise — switch to Small Multiples.',
    tools: 'Power BI, Excel, Chart.js, Seaborn, Recharts',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Grouped Bar (2025 Slate vs 2026 Blue)</text><line x1="24" y1="146" x2="360" y2="146" stroke="var(--border)"/><rect x="44" y="68" width="26" height="78" rx="3" fill="#94a3b8"/><rect x="74" y="42" width="26" height="104" rx="3" fill="#38bdf8"/><text x="72" y="162" text-anchor="middle" fill="var(--muted)" font-size="11">East</text><rect x="154" y="84" width="26" height="62" rx="3" fill="#94a3b8"/><rect x="184" y="56" width="26" height="90" rx="3" fill="#38bdf8"/><text x="182" y="162" text-anchor="middle" fill="var(--muted)" font-size="11">West</text><rect x="264" y="96" width="26" height="50" rx="3" fill="#94a3b8"/><rect x="294" y="74" width="26" height="72" rx="3" fill="#38bdf8"/><text x="292" y="162" text-anchor="middle" fill="var(--muted)" font-size="11">South</text></svg>`,
  },
  {
    id: 'bullet', fam: 'comp', name: 'Bullet Chart', tag: 'Actual vs Target',
    data: 'Actual + Target + Poor/Avg/Good bands',
    use: 'Superior compact replacement for speedometer gauges showing KPI progress vs quota + qualitative thresholds.',
    ind: 'Sales quota attainment, SLA compliance, Finance budget vs actual',
    pitfall: 'Needs clear annotation explaining the vertical target bar vs background shaded bands.',
    tools: 'Tableau Reference Lines, Highcharts, Apache ECharts, D3.js',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Bullet Chart (Shaded Bands + Actual Bar + Target Tick)</text>${[['Q1 Revenue', 260, 235], ['Q2 Revenue', 210, 245]].map(([l, a, tg], i) => { const y = 42 + i * 58; return `<text x="8" y="${y + 18}" fill="var(--muted)" font-size="11">${l}</text><rect x="92" y="${y}" width="260" height="28" rx="4" fill="rgba(148,163,184,0.16)"/><rect x="92" y="${y}" width="180" height="28" rx="4" fill="rgba(148,163,184,0.28)"/><rect x="92" y="${y + 7}" width="${a}" height="14" rx="2" fill="#38bdf8"/><line x1="${92 + tg}" y1="${y - 3}" x2="${92 + tg}" y2="${y + 31}" stroke="#fb923c" stroke-width="3.5"/>`; }).join('')}</svg>`,
  },
  {
    id: 'dumbbell', fam: 'comp', name: 'Dumbbell / Range Plot', tag: 'Before vs After Gap',
    data: '1 Category + 2 Paired Values (T1, T2)',
    use: 'Emphasizes the exact delta/gap between two groups or time periods (2024 vs 2026).',
    ind: 'Healthcare pre/post treatment, Pay equity gap, Conversion A vs B',
    pitfall: 'Crowded if dozens of rows have tiny overlapping dots.',
    tools: 'D3.js, Plotly, R ggplot2, Tableau Gantt/Circle dual-axis',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Dumbbell Plot (2024 Slate → 2026 Blue Delta)</text>${[['Tech', 140, 290], ['Health', 180, 315], ['Retail', 230, 195]].map(([k, a, b], i) => { const y = 44 + i * 42; return `<text x="10" y="${y + 4}" fill="var(--muted)" font-size="11">${k}</text><line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="#94a3b8" stroke-width="3"/><circle cx="${a}" cy="${y}" r="7" fill="#94a3b8"/><circle cx="${b}" cy="${y}" r="7" fill="${b > a ? '#38bdf8' : '#fb923c'}"/>`; }).join('')}</svg>`,
  },
  {
    id: 'slope', fam: 'comp', name: 'Slope Chart', tag: '2-Period Rank & Delta',
    data: 'Category + Value at T1 & T2',
    use: 'Shows both rank order reversals and growth slopes simultaneously between exactly two snapshots.',
    ind: 'Market share 2024 vs 2026, Country metric ranks across two decades',
    pitfall: 'Becomes tangled spaghetti when more than 6–8 categories cross.',
    tools: 'Datawrapper, Tableau, D3.js, Matplotlib',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Slope Chart (Rank Swap Between 2024 &amp; 2026)</text><line x1="90" y1="30" x2="90" y2="152" stroke="var(--border)"/><line x1="290" y1="30" x2="290" y2="152" stroke="var(--border)"/><text x="90" y="166" text-anchor="middle" fill="var(--muted)" font-size="10">2024</text><text x="290" y="166" text-anchor="middle" fill="var(--muted)" font-size="10">2026</text><line x1="90" y1="48" x2="290" y2="96" stroke="#94a3b8" stroke-width="2.5"/><line x1="90" y1="106" x2="290" y2="46" stroke="#38bdf8" stroke-width="3"/><line x1="90" y1="136" x2="290" y2="132" stroke="#34d399" stroke-width="2.5"/><text x="300" y="50" fill="#38bdf8" font-size="11" font-weight="700">Cloud (#1)</text><text x="300" y="100" fill="var(--muted)" font-size="11">Legacy (#2)</text></svg>`,
  },
  {
    id: 'radar', fam: 'comp', name: 'Radar / Spider Chart', tag: 'Multi-Metric Profile',
    data: '1–3 Entities × 5–7 Normalized Axes',
    use: 'Compare compact multi-dimensional profiles (e.g., Model A vs Model B across Precision, Recall, Speed, Cost).',
    ind: 'Sports scouting, Vendor capability scoring, ML model trade-offs',
    pitfall: 'Polygon area exaggerates small linear gains and turns unreadable with >3 overlaid polygons.',
    tools: 'Chart.js, Apache ECharts, ApexCharts, Plotly',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Radar Chart (5 Normalized Axes · Max 2 Entities)</text><polygon points="190,34 252,78 228,148 152,148 128,78" fill="none" stroke="var(--border)"/><polygon points="190,56 230,86 214,132 166,132 150,86" fill="none" stroke="var(--border)"/><polygon points="190,40 245,84 218,138 156,126 142,80" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/><polygon points="190,62 222,94 236,144 168,142 136,88" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="2"/></svg>`,
  },
  {
    id: 'line', fam: 'trend', name: 'Line / Multi-Line Chart', tag: 'Continuous Trajectory',
    data: 'Continuous Time + 1–5 Numeric Series',
    use: 'Show seasonality, acceleration, inflection points & forecasts over time cleanly.',
    ind: 'SaaS DAU/MAU, Macroeconomic GDP, Revenue trends',
    pitfall: '>5 crossing lines create a "spaghetti chart" — split into Small Multiples.',
    tools: 'Tableau, Looker Studio, Chart.js, ECharts, Plotly, Matplotlib',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Line Chart w/ Forecast Band</text><polyline points="24,132 88,112 152,120 216,84 270,68" fill="none" stroke="#38bdf8" stroke-width="3"/><polygon points="270,68 356,30 356,74" fill="rgba(52,211,153,0.18)"/><polyline points="270,68 356,50" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="5,4"/><line x1="20" y1="146" x2="360" y2="146" stroke="var(--border)"/></svg>`,
  },
  {
    id: 'area', fam: 'trend', name: 'Area / Stacked Area', tag: 'Cumulative Volume',
    data: 'Time + 1–4 Additive Series',
    use: 'Highlight cumulative total volume & shifting segment contributions over time.',
    ind: 'Cloud spend by service, Renewable vs fossil energy mix',
    pitfall: 'Middle layers wiggle on uneven baselines — make bottom layer the most stable category.',
    tools: 'ApexCharts, Recharts, Highcharts, Tableau, Power BI',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Stacked Area Volume Trend</text><polygon points="24,146 24,104 110,92 196,80 282,62 356,42 356,146" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/><polygon points="24,146 24,126 110,120 196,114 282,102 356,94 356,146" fill="rgba(52,211,153,0.35)" stroke="#34d399" stroke-width="2"/></svg>`,
  },
  {
    id: 'stream', fam: 'trend', name: 'Streamgraph', tag: 'Organic Shifting Shares',
    data: 'Time + 5–10 Categories',
    use: 'Silhouette centered around a rolling baseline highlighting rise and fall of themes/genres.',
    ind: 'Music genre trends, News topic surges, Search volume waves',
    pitfall: 'Purely aesthetic/macro view — impossible to read exact numeric y-values without tooltips.',
    tools: 'D3.js (d3.stackOffsetWiggle), Flourish, Apache ECharts',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Streamgraph (Symmetric Center Baseline)</text><path d="M24,90 Q110,54 190,82 T356,64 L356,116 Q260,136 190,112 T24,108 Z" fill="rgba(56,189,248,0.5)"/><path d="M24,98 Q120,82 190,94 T356,88 L356,104 Q260,118 190,104 T24,104 Z" fill="rgba(52,211,153,0.65)"/></svg>`,
  },
  {
    id: 'candle', fam: 'trend', name: 'Candlestick / OHLC', tag: 'Financial Price Action',
    data: 'Time + Open, High, Low, Close',
    use: 'Standard financial chart capturing intraday volatility, wicks, and bullish/bearish sessions.',
    ind: 'Equities, Crypto, Commodities & Quant Trading desks',
    pitfall: 'Use colorblind-safe Blue/Orange or solid/hollow bodies when printing.',
    tools: 'Highcharts Stock, TradingView Lightweight Charts, Apache ECharts, Plotly',
    svg: () => {
      const c = [[58, 120, 74, 82, 110, '#34d399'], [120, 96, 52, 62, 86, '#34d399'], [182, 92, 46, 84, 58, '#fb923c'], [244, 112, 64, 102, 74, '#fb923c'], [306, 98, 42, 48, 86, '#34d399']];
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Candlestick OHLC (Wicks = High/Low · Body = Open/Close)</text>${c.map(([x, lo, hi, top, bot, col]) => { const y = Math.min(top, bot), h = Math.abs(bot - top); return `<line x1="${x}" y1="${hi}" x2="${x}" y2="${lo}" stroke="${col}" stroke-width="2"/><rect x="${x - 11}" y="${y}" width="22" height="${h}" rx="2" fill="${col}"/>`; }).join('')}</svg>`;
    },
  },
  {
    id: 'waterfall', fam: 'trend', name: 'Waterfall Chart', tag: 'Cumulative Bridge (+/-)',
    data: 'Start + Signed Deltas + Total',
    use: 'Explains step-by-step what drove change from Start to End (Gross → Discounts → COGS → Net, or MRR Bridge).',
    ind: 'Finance P&L bridges, SaaS ARR Net Retention, Headcount bridge',
    pitfall: 'Always visually distinguish Totals/Subtotals from positive & negative step bars.',
    tools: 'Tableau Gantt Trick, Power BI, Highcharts, Plotly Waterfall',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Waterfall Bridge (Gross → +Upsell → -Churn → Net ARR)</text><rect x="24" y="66" width="52" height="82" rx="3" fill="#94a3b8"/><rect x="102" y="38" width="52" height="28" rx="3" fill="#34d399"/><rect x="180" y="38" width="52" height="36" rx="3" fill="#fb923c"/><rect x="258" y="74" width="52" height="74" rx="3" fill="#38bdf8"/><text x="50" y="162" text-anchor="middle" fill="var(--muted)" font-size="10">Start</text><text x="128" y="162" text-anchor="middle" fill="#34d399" font-size="10">+Expansion</text><text x="206" y="162" text-anchor="middle" fill="#fb923c" font-size="10">-Churn</text><text x="284" y="162" text-anchor="middle" fill="#38bdf8" font-size="10">Net End</text></svg>`,
  },
  {
    id: 'gantt', fam: 'trend', name: 'Gantt Chart', tag: 'Timelines & Dependencies',
    data: 'Task + Start Timestamp + Duration',
    use: 'Track overlapping project timelines, critical paths, shift schedules, or API span traces.',
    ind: 'Supply Chain scheduling, Construction PM, Distributed Tracing waterfalls',
    pitfall: 'Do not crowd 50+ micro-tasks onto one view without collapsible milestones.',
    tools: 'Tableau Gantt Mark, D3.js, Highcharts Gantt, Looker/Sheets',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Gantt Schedule Bars (Task Durations Over Weeks)</text>${[['Extract', 82, 95, '#38bdf8'], ['Clean', 155, 88, '#34d399'], ['Model', 225, 110, '#a78bfa'], ['Deploy', 310, 46, '#fb923c']].map(([k, x, w, c], i) => { const y = 34 + i * 32; return `<text x="8" y="${y + 15}" fill="var(--muted)" font-size="11">${k}</text><rect x="${x}" y="${y}" width="${w}" height="20" rx="5" fill="${c}"/>`; }).join('')}</svg>`,
  },
  {
    id: 'hist', fam: 'dist', name: 'Histogram', tag: 'Binned Shape & Skew',
    data: '1 Continuous Numeric Column',
    use: 'Inspect skew, central peak, gaps & tail outliers across equal-width numeric bins.',
    ind: 'Order basket size, Delivery times, Age demographics',
    pitfall: 'Changing bin width drastically alters perceived shape — test 2–3 bin counts.',
    tools: 'Python Seaborn/Matplotlib, Tableau Bins, Plotly, Chart.js',
    svg: () => {
      const h = [16, 46, 94, 108, 72, 34, 14, 10];
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Histogram (Continuous Value Bins)</text>${h.map((v, i) => `<rect x="${28 + i * 40}" y="${146 - v}" width="36" height="${v}" rx="3" fill="${i === 3 ? '#34d399' : '#38bdf8'}"/>`).join('')}<line x1="24" y1="146" x2="356" y2="146" stroke="var(--border)"/></svg>`;
    },
  },
  {
    id: 'kde', fam: 'dist', name: 'KDE Density Curve', tag: 'Smooth Distribution',
    data: '1 Continuous Column (1–3 Groups)',
    use: 'Compare smoothed probability densities of 2–3 overlapping cohorts cleanly without bar clutter.',
    ind: 'Control vs Treatment score distributions, Salary comparison',
    pitfall: 'Kernel bandwidth smoothing can extend slightly past hard limits (like < 0).',
    tools: 'Seaborn (sns.kdeplot), R ggplot2 (geom_density), D3.js',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Overlaid KDE Density Curves (Group A vs Group B)</text><path d="M24,144 C70,144 95,46 145,46 C195,46 215,144 290,144" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/><path d="M90,144 C150,144 180,60 235,60 C285,60 310,144 356,144" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="2.5"/></svg>`,
  },
  {
    id: 'box', fam: 'dist', name: 'Box Plot (IQR & Whiskers)', tag: 'Multi-Group Spread',
    data: '1 Category + 1 Continuous Metric',
    use: 'Compare median, Q1–Q3 spread & outlier points across 5–15 categories at once.',
    ind: 'API latency across microservices, Clinical dosage response, Salaries by grade',
    pitfall: 'Completely hides bimodal (two-humped) shapes inside the rectangular IQR box.',
    tools: 'Tableau Reference Band, Seaborn, Plotly, Apache ECharts',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Box Plot (Min/Whisker · Q1–Q3 Box · Median Line · Outliers)</text>${[[95, 60, 128, 86, '#38bdf8'], [195, 42, 118, 72, '#34d399'], [295, 74, 134, 108, '#fb923c']].map(([x, t2, b2, m, c]) => `<line x1="${x}" y1="${t2 - 22}" x2="${x}" y2="${b2 + 16}" stroke="var(--muted)" stroke-width="2"/><rect x="${x - 24}" y="${t2}" width="48" height="${b2 - t2}" rx="4" fill="rgba(56,189,248,0.16)" stroke="${c}" stroke-width="2.5"/><line x1="${x - 24}" y1="${m}" x2="${x + 24}" y2="${m}" stroke="#f8fafc" stroke-width="2.5"/>`).join('')}<circle cx="295" cy="36" r="4.5" fill="#fb923c"/></svg>`,
  },
  {
    id: 'violin', fam: 'dist', name: 'Violin Plot', tag: 'Quartiles + Full Shape',
    data: '1 Category + 1 Continuous Metric',
    use: 'Combines Box Plot summary quartiles with full mirrored KDE density to expose bimodal groups.',
    ind: 'Biotech biomarker assays, Pricing elasticity clusters, Test scores',
    pitfall: 'Brief label needed for non-technical business executives unfamiliar with mirrored density.',
    tools: 'Seaborn (sns.violinplot), Plotly.js, R ggplot2, D3.js',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Violin Plot (Exposes Bimodal Waist Invisible in Box Plots!)</text><path d="M120,28 C156,48 152,66 132,88 C158,110 156,134 120,152 C84,134 82,110 108,88 C88,66 84,48 120,28 Z" fill="rgba(56,189,248,0.3)" stroke="#38bdf8" stroke-width="2"/><rect x="116" y="64" width="8" height="52" fill="#e2e8f0"/><path d="M260,34 C298,64 294,108 260,150 C226,108 222,64 260,34 Z" fill="rgba(52,211,153,0.3)" stroke="#34d399" stroke-width="2"/><rect x="256" y="72" width="8" height="44" fill="#e2e8f0"/></svg>`,
  },
  {
    id: 'ridge', fam: 'dist', name: 'Ridgeline (Joy) Plot', tag: 'Many Ordered Distributions',
    data: 'Ordered Time/Group + Continuous Metric',
    use: 'Shows how a distribution shifts across many sequential months or cohorts smoothly.',
    ind: 'Climate temperature shift by decade, Transit time by hour of day',
    pitfall: 'Heavy vertical overlap hides shorter peaks behind taller foreground curves.',
    tools: 'R ggridges, Python JoyPy / Seaborn, D3.js',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Ridgeline Plot (Seasonal Distribution Shift)</text>${[0, 1, 2, 3].map((i) => `<path d="M30,${52 + i * 26} Q${120 + i * 32},${14 + i * 26} ${180 + i * 32},${52 + i * 26} L355,${52 + i * 26}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>`).join('')}</svg>`,
  },
  {
    id: 'beeswarm', fam: 'dist', name: 'Beeswarm / Strip Plot', tag: 'Every Point Visible',
    data: 'Category + Metric (<2,000 pts)',
    use: 'Displays every individual observation cleanly without overlap so true sample size n is obvious.',
    ind: 'Clinical trial patients, Product A/B test samples, Small sample sports stats',
    pitfall: 'Overcrowds past ~2,000 dots — sample or switch to Violin/Box.',
    tools: 'D3 force simulation, Seaborn swarmplot, R ggbeeswarm',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Beeswarm Plot (Zero Hidden Points)</text>${[[88, 70], [98, 86], [105, 62], [116, 102], [124, 78], [136, 90], [220, 96], [234, 80], [244, 112], [254, 68], [268, 90], [280, 74]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${i < 6 ? '#38bdf8' : '#34d399'}"/>`).join('')}</svg>`,
  },
  {
    id: 'scatter', fam: 'rel', name: 'Scatter Plot', tag: '2D Correlation & Clusters',
    data: '2 Continuous Metrics (X, Y)',
    use: 'Reveal correlation, non-linear curves, clusters & anomalies (Discount vs Profit, Challenger O-Ring).',
    ind: 'Marketing spend vs revenue, Price elasticity, ML residual diagnostics',
    pitfall: 'Never assume correlation proves causation. Use alpha blending when points overlap.',
    tools: 'Tableau, Power BI, Matplotlib, Seaborn, Plotly, D3.js',
    svg: () => {
      const pts = [[46, 134, '#38bdf8'], [82, 118, '#38bdf8'], [128, 102, '#38bdf8'], [172, 86, '#38bdf8'], [218, 66, '#38bdf8'], [274, 48, '#38bdf8'], [312, 128, '#fb923c']];
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Scatter Plot (Trend + Orange Anomaly)</text><line x1="28" y1="24" x2="28" y2="150" stroke="var(--border)"/><line x1="28" y1="150" x2="356" y2="150" stroke="var(--border)"/><line x1="36" y1="138" x2="310" y2="38" stroke="rgba(148,163,184,0.4)" stroke-dasharray="4,4"/>${pts.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('')}</svg>`;
    },
  },
  {
    id: 'bubble', fam: 'rel', name: 'Bubble Chart', tag: '3 Continuous Variables',
    data: 'X + Y + Size (+ Color Category)',
    use: 'Add a 3rd quantitative dimension (like Population or Budget) onto a 2D scatter.',
    ind: 'Gapminder GDP vs Health, Portfolio Risk vs Return sized by Exposure',
    pitfall: 'Scale bubble area (not radius) proportional to value so bubbles do not look 4x too big!',
    tools: 'Plotly, D3.js, Highcharts, Tableau Marks Size',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Bubble Plot (X, Y + Area Size + Category Color)</text><circle cx="76" cy="116" r="10" fill="#38bdf8" opacity="0.8"/><circle cx="152" cy="92" r="18" fill="#34d399" opacity="0.8"/><circle cx="238" cy="64" r="24" fill="#38bdf8" opacity="0.8"/><circle cx="308" cy="108" r="14" fill="#fb923c" opacity="0.85"/></svg>`,
  },
  {
    id: 'heatmap', fam: 'rel', name: 'Matrix / Correlation Heatmap', tag: '2D Color Grid',
    data: 'Row Category × Col Category × Metric',
    use: 'Spot hot/cold patterns across dense matrices (Cohort Retention Month × Signup, Hour × Weekday, or Correlation r).',
    ind: 'E-Commerce cohorts, Web traffic hour-of-week, Feature correlation matrices',
    pitfall: 'Always pair sequential/diverging colors with exact numbers inside cells when space allows.',
    tools: 'Seaborn (sns.heatmap), Apache ECharts, Tableau Highlight Table',
    svg: () => {
      const cols = ['#0284c7', '#38bdf8', '#7dd3fc', '#34d399', '#fb923c', '#0284c7', '#38bdf8', '#7dd3fc', '#38bdf8', '#0284c7', '#fb923c', '#34d399'];
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Matrix / Cohort Retention Heatmap</text>${cols.map((c, i) => `<rect x="${42 + (i % 4) * 76}" y="${30 + Math.floor(i / 4) * 40}" width="70" height="34" rx="4" fill="${c}" opacity="0.85"/>`).join('')}</svg>`;
    },
  },
  {
    id: 'hexbin', fam: 'rel', name: 'Hexbin / 2D Density', tag: 'Big Data Overplotting Fix',
    data: '(X, Y) with 50k–1M+ Points',
    use: 'Replaces solid overplotted scatter blobs with hexagon density bins showing true cluster centers.',
    ind: 'Clickstream coordinates, Geospatial pickup density, Sensor telemetry',
    pitfall: 'Bin diameter hides ultra-local edge spikes if hexagons are too coarse.',
    tools: 'Matplotlib hexbin, D3-hexbin, Deck.gl, Plotly',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Hexbin Density (Solves Scatter Overplotting)</text>${[[120, 74, '#38bdf8'], [165, 74, '#34d399'], [210, 74, '#38bdf8'], [142, 112, '#34d399'], [187, 112, '#fb923c'], [232, 112, '#38bdf8']].map(([cx, cy, c]) => `<polygon points="${cx},${cy - 22} ${cx + 20},${cy - 10} ${cx + 20},${cy + 10} ${cx},${cy + 22} ${cx - 20},${cy + 10} ${cx - 20},${cy - 10}" fill="${c}" opacity="0.85"/>`).join('')}</svg>`,
  },
  {
    id: 'treemap', fam: 'part', name: 'Treemap', tag: 'Nested Hierarchy Shares',
    data: '1–3 Hierarchy Levels + Positive Metric',
    use: 'Pack dozens of nested categories & sub-categories cleanly into one rectangular view.',
    ind: 'Budget spend breakdown, S&P 500 sector cap, FDIC asset ratios',
    pitfall: 'Difficult to compare skinny vertical boxes vs wide squares with precision.',
    tools: 'Tableau, Power BI, Apache ECharts, D3.js, Plotly',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Treemap (Hierarchical Area Proportions)</text><rect x="16" y="26" width="192" height="132" rx="6" fill="#38bdf8" opacity="0.85"/><text x="26" y="48" fill="#0f172a" font-size="12" font-weight="700">Technology (46%)</text><rect x="214" y="26" width="150" height="76" rx="6" fill="#34d399" opacity="0.85"/><text x="224" y="48" fill="#0f172a" font-size="12" font-weight="700">Furniture (32%)</text><rect x="214" y="108" width="150" height="50" rx="6" fill="#fb923c" opacity="0.85"/><text x="224" y="136" fill="#0f172a" font-size="11.5" font-weight="700">Office (22%)</text></svg>`,
  },
  {
    id: 'stacked100', fam: 'part', name: '100% Stacked Bar', tag: 'Normalized Composition',
    data: '2 Categories + Positive Metric',
    use: 'Compare relative percentage breakdown across groups (% Mobile vs Desktop per Country).',
    ind: 'Survey Likert ratings, Cloud cost split by dept, Churn reasons %',
    pitfall: 'Keep to <=4 slices; middle segments float without a shared alignment axis.',
    tools: 'Excel, Tableau, Power BI, Chart.js, Recharts',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">100% Stacked Bar (Share Across Regions)</text>${[[42, 160, 95, 65], [88, 120, 125, 75], [134, 195, 75, 50]].map(([y, a, b, c]) => `<rect x="44" y="${y}" width="${a}" height="28" fill="#38bdf8"/><rect x="${44 + a}" y="${y}" width="${b}" height="28" fill="#34d399"/><rect x="${44 + a + b}" y="${y}" width="${c}" height="28" fill="#fb923c"/>`).join('')}</svg>`,
  },
  {
    id: 'waffle', fam: 'part', name: 'Waffle Chart (10×10)', tag: 'Visceral Percentage Grid',
    data: 'Shares summing to 100%',
    use: 'Makes percentages (72 out of 100) crystal clear in executive decks & journalism.',
    ind: 'Budget votes, Survey splits, Progress toward target %',
    pitfall: 'Clumsy when showing sub-1% tiny segments.',
    tools: 'Python pywaffle, R waffle, D3.js, Flourish',
    svg: () => {
      const cells = Array.from({ length: 40 }, (_, i) => `<rect x="${44 + (i % 10) * 28}" y="${32 + Math.floor(i / 10) * 30}" width="22" height="22" rx="4" fill="${i < 27 ? '#38bdf8' : i < 35 ? '#34d399' : '#94a3b8'}"/>`).join('');
      return `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Waffle Grid (Each Square = Clear Unit Share)</text>${cells}</svg>`;
    },
  },
  {
    id: 'donut', fam: 'part', name: 'Donut / Pie Chart', tag: '2–4 Coarse Shares Only',
    data: '1 Category (<=4 items) + Positive Value',
    use: 'Strictly when showing 2–4 high-level shares summing to 100%; place headline KPI in Donut center.',
    ind: 'Binary split (Pass vs Fail), Top-3 revenue mix',
    pitfall: 'Never use 3D tilt, exploded wedges, or >4 tiny slices (switch to Bar/Treemap).',
    tools: 'Chart.js, ApexCharts, Recharts, Tableau, Power BI',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Donut Chart (<=3 Slices + Center Headline KPI)</text><circle cx="190" cy="94" r="54" fill="none" stroke="var(--border)" stroke-width="24"/><circle cx="190" cy="94" r="54" fill="none" stroke="#38bdf8" stroke-width="24" stroke-dasharray="210 340"/><circle cx="190" cy="94" r="54" fill="none" stroke="#34d399" stroke-width="24" stroke-dasharray="90 340" stroke-dashoffset="-210"/><text x="190" y="99" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="800">62%</text></svg>`,
  },
  {
    id: 'funnel', fam: 'part', name: 'Funnel Chart', tag: 'Sequential Drop-Off',
    data: 'Ordered Stages + Decreasing Counts',
    use: 'Show sequential conversion & attrition from top of pipeline to closed-won.',
    ind: 'E-Commerce Visit→Cart→Checkout, Sales CRM pipeline, Hiring funnel',
    pitfall: 'Label exact step-to-step conversion % clearly instead of guessing trapezoid area.',
    tools: 'Amplitude/Mixpanel, Power BI, Highcharts, Plotly, Apache ECharts',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Conversion Funnel (Visit → Signup → Checkout)</text><polygon points="56,30 324,30 294,64 86,64" fill="#38bdf8"/><polygon points="88,70 292,70 260,104 120,104" fill="#34d399"/><polygon points="122,110 258,110 226,144 154,144" fill="#fb923c"/><text x="190" y="51" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Visits (100%)</text><text x="190" y="91" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Cart (42%)</text><text x="190" y="131" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Paid (14%)</text></svg>`,
  },
  {
    id: 'sankey', fam: 'flow', name: 'Sankey Diagram', tag: 'Flow & Conservation',
    data: 'Source → Target + Flow Weight',
    use: 'Trace proportional quantities moving across multi-step pipelines (Budget, Energy, User Journeys).',
    ind: 'Marketing channel attribution, Energy grids, SaaS onboarding flow',
    pitfall: 'Cyclic loops tangle the left-to-right flow; aggregate tail sources into "Other".',
    tools: 'Apache ECharts, D3-sankey, Plotly, Tableau extensions',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Sankey Flow Diagram (Ribbon Thickness = Volume)</text><rect x="24" y="34" width="16" height="62" rx="3" fill="#38bdf8"/><rect x="24" y="106" width="16" height="44" rx="3" fill="#34d399"/><path d="M40,54 C140,54 200,48 336,48" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="28"/><path d="M40,82 C140,82 200,118 336,118" fill="none" stroke="rgba(56,189,248,0.3)" stroke-width="14"/><path d="M40,128 C140,128 200,130 336,130" fill="none" stroke="rgba(52,211,153,0.45)" stroke-width="22"/><rect x="336" y="32" width="16" height="44" rx="3" fill="#38bdf8"/><rect x="336" y="104" width="16" height="46" rx="3" fill="#a78bfa"/></svg>`,
  },
  {
    id: 'network', fam: 'flow', name: 'Node-Link Network Graph', tag: 'Hubs & Fraud Rings',
    data: 'Nodes + Directed/Undirected Edges',
    use: 'Expose clusters, bottlenecks, influence hubs & suspicious rings in connected data.',
    ind: 'AML fraud detection, Microservice call graphs, Social communities',
    pitfall: 'Above ~150 dense nodes, hairballs obscure insight -> switch to Adjacency Matrix.',
    tools: 'D3 force-directed, Cytoscape.js, Apache ECharts, Gephi',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Force-Directed Node-Link Graph (Central Hub Highlighted)</text><line x1="190" y1="88" x2="96" y2="54" stroke="var(--muted)" stroke-width="2"/><line x1="190" y1="88" x2="108" y2="132" stroke="var(--muted)" stroke-width="2"/><line x1="190" y1="88" x2="280" y2="58" stroke="var(--muted)" stroke-width="2"/><line x1="190" y1="88" x2="274" y2="134" stroke="#fb923c" stroke-width="2.5"/><circle cx="190" cy="88" r="16" fill="#38bdf8"/><circle cx="96" cy="54" r="10" fill="#34d399"/><circle cx="108" cy="132" r="10" fill="#34d399"/><circle cx="280" cy="58" r="10" fill="#a78bfa"/><circle cx="274" cy="134" r="11" fill="#fb923c"/></svg>`,
  },
  {
    id: 'chord', fam: 'flow', name: 'Chord Diagram', tag: 'Inter-Entity Exchange',
    data: 'Square From-To Flow Matrix',
    use: 'Show reciprocal flows around a circle (Imports ↔ Exports, Region ↔ Region Migration).',
    ind: 'Trade flows, Telecom routing, Inter-team code reviews',
    pitfall: 'Limit to <=10 entities so ribbons remain separable.',
    tools: 'D3.js (d3.chord), Apache ECharts, HoloViews/Plotly',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Chord Diagram (Symmetric Exchange Around Arcs)</text><circle cx="190" cy="96" r="58" fill="none" stroke="var(--border)" stroke-width="10"/><path d="M138,68 Q190,104 244,72" fill="none" stroke="rgba(56,189,248,0.55)" stroke-width="14"/><path d="M144,126 Q190,82 238,128" fill="none" stroke="rgba(52,211,153,0.5)" stroke-width="12"/></svg>`,
  },
  {
    id: 'dendro', fam: 'flow', name: 'Dendrogram / Hierarchy Tree', tag: 'Clusters & Taxonomies',
    data: 'Parent-Child Tree / Merge Distances',
    use: 'Visualize org charts, product taxonomies, or hierarchical clustering split distances.',
    ind: 'Genomics clustering, Customer taxonomy, ML hierarchical clustering',
    pitfall: 'Deep trees compress leaf text without interactive collapse/expand.',
    tools: 'SciPy + Matplotlib, D3.tree, ECharts tree',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Hierarchy Tree / Dendrogram</text><line x1="60" y1="88" x2="150" y2="54" stroke="#38bdf8" stroke-width="2"/><line x1="60" y1="88" x2="150" y2="122" stroke="#34d399" stroke-width="2"/><line x1="150" y1="54" x2="270" y2="38" stroke="#38bdf8" stroke-width="2"/><line x1="150" y1="54" x2="270" y2="70" stroke="#38bdf8" stroke-width="2"/><line x1="150" y1="122" x2="270" y2="108" stroke="#34d399" stroke-width="2"/><line x1="150" y1="122" x2="270" y2="140" stroke="#34d399" stroke-width="2"/><circle cx="60" cy="88" r="6" fill="#e2e8f0"/><circle cx="270" cy="38" r="5" fill="#38bdf8"/><circle cx="270" cy="70" r="5" fill="#38bdf8"/><circle cx="270" cy="108" r="5" fill="#34d399"/><circle cx="270" cy="140" r="5" fill="#34d399"/></svg>`,
  },
  {
    id: 'choro', fam: 'geo', name: 'Choropleth (Filled) Map', tag: 'Rates Across Regions',
    data: 'Region Polygon + Normalized Rate',
    use: 'Compare normalized intensity (% Growth, Cases per 100k, Median Income) across states/countries.',
    ind: 'Public health epidemiology, Elections, Macroeconomic per-capita maps',
    pitfall: 'NEVER map raw counts (Total Customers) on choropleth — huge empty rural regions overpower small dense cities!',
    tools: 'Tableau, Datawrapper, D3-geo, Plotly, Apache ECharts',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Choropleth Map (Use Normalized Rates, Not Raw Counts!)</text><polygon points="36,42 134,36 142,102 42,108" fill="#0284c7"/><polygon points="146,38 242,46 236,112 146,104" fill="#38bdf8"/><polygon points="246,48 344,36 338,108 240,114" fill="#34d399"/><polygon points="62,114 218,116 212,152 68,148" fill="#94a3b8"/></svg>`,
  },
  {
    id: 'symmap', fam: 'geo', name: 'Proportional Symbol Map', tag: 'Raw Totals by Location',
    data: 'Lat/Lon Coordinates + Raw Count/Total',
    use: 'Display raw volume (Store Sales, Bank Assets, Earthquakes) safely without polygon-area distortion.',
    ind: 'Retail store revenue, FDIC bank branches, Logistics hubs',
    pitfall: 'Sort smaller circles on top & add semi-transparency so dense metro hubs remain visible.',
    tools: 'Tableau Symbol Map, Mapbox/Deck.gl, Plotly Scattergeo',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Proportional Symbol Map (Safe for Raw Totals)</text><rect x="20" y="26" width="340" height="130" rx="10" fill="rgba(148,163,184,0.08)" stroke="var(--border)"/><circle cx="76" cy="84" r="18" fill="#38bdf8" opacity="0.8"/><circle cx="176" cy="112" r="12" fill="#34d399" opacity="0.85"/><circle cx="294" cy="64" r="22" fill="#38bdf8" opacity="0.8"/><circle cx="238" cy="84" r="10" fill="#fb923c" opacity="0.85"/></svg>`,
  },
  {
    id: 'flowmap', fam: 'geo', name: 'Origin–Destination Flow Map', tag: 'Routes & Supply Corridors',
    data: 'Origin (Lat,Lon) → Dest (Lat,Lon) + Volume',
    use: 'Visualize shipping corridors, flight traffic, or capital movement across geography.',
    ind: 'Supply chain logistics, Airlines, Telecom & Migration flows',
    pitfall: 'Filter to top N routes or bundle arcs so oceans do not turn into solid webs.',
    tools: 'Deck.gl ArcLayer, Three.js / ECharts-GL, Kepler.gl',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Origin–Destination Geo Flow Arcs</text><rect x="20" y="26" width="340" height="130" rx="10" fill="rgba(148,163,184,0.08)" stroke="var(--border)"/><path d="M74,104 Q180,28 298,74" fill="none" stroke="#38bdf8" stroke-width="3"/><path d="M74,104 Q160,132 232,118" fill="none" stroke="#34d399" stroke-width="2"/><circle cx="74" cy="104" r="6" fill="#fb923c"/><circle cx="298" cy="74" r="6" fill="#38bdf8"/><circle cx="232" cy="118" r="5" fill="#34d399"/></svg>`,
  },
  {
    id: 'geohex', fam: 'geo', name: 'Geo Hexbin Map', tag: 'Equal-Area Density Grid',
    data: 'Thousands of GPS Points (Lat, Lon)',
    use: 'Aggregate millions of dense pickups/incidents into equal-size hex bins free of zip-code shape bias.',
    ind: 'Ride-share demand, Crime hotspots, Real-estate price density',
    pitfall: 'Small hex resolution shifts boundary counts (MAUP effect).',
    tools: 'Deck.gl HexagonLayer, Kepler.gl, BigQuery GeoViz + Looker',
    svg: () => `<svg viewBox="0 0 380 175"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Equal-Area Geo Hexbin Grid (Removes ZIP Area Bias)</text>${[[120, 74, '#38bdf8'], [165, 74, '#fb923c'], [210, 74, '#34d399'], [142, 112, '#34d399'], [187, 112, '#38bdf8']].map(([cx, cy, c]) => `<polygon points="${cx},${cy - 20} ${cx + 18},${cy - 9} ${cx + 18},${cy + 9} ${cx},${cy + 20} ${cx - 18},${cy + 9} ${cx - 18},${cy - 9}" fill="${c}" opacity="0.82"/>`).join('')}</svg>`,
  },
];

let famId = 'all';
let chartId = 'bar';
function renderTaxonomy() {
  document.getElementById('famTabs').innerHTML = FAMILIES.map((f) => `<button type="button" class="seg-btn ${f.id === famId ? 'active' : ''}" data-id="${f.id}">${f.lbl}</button>`).join('');
  document.getElementById('famTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => {
    famId = b.dataset.id;
    const list = famId === 'all' ? CHARTS : CHARTS.filter((c) => c.fam === famId);
    if (!list.some((c) => c.id === chartId)) chartId = list[0].id;
    renderTaxonomy();
  }));
  const list = famId === 'all' ? CHARTS : CHARTS.filter((c) => c.fam === famId);
  document.getElementById('taxGrid').innerHTML = list.map((c) => `<button type="button" class="tax-tile ${c.id === chartId ? 'active' : ''}" data-id="${c.id}"><strong>${c.name}</strong><span>${c.tag}</span></button>`).join('');
  document.getElementById('taxGrid').querySelectorAll('.tax-tile').forEach((b) => b.addEventListener('click', () => { chartId = b.dataset.id; renderTaxonomy(); }));

  const cur = CHARTS.find((c) => c.id === chartId) || list[0];
  document.getElementById('taxSvg').innerHTML = cur.svg();
  document.getElementById('taxDetail').innerHTML = `
    <div class="card"><strong>${cur.name} — When to Use</strong><span>${cur.use}</span></div>
    <div class="card" style="margin-top:8px;"><strong>Required Data &amp; Best Industries</strong><span><b>Data:</b> ${cur.data}<br><b>Industries:</b> ${cur.ind}</span></div>
    <div class="card" style="margin-top:8px;"><strong>Best Tools</strong><span>${cur.tools}</span></div>
    <div class="callout-warn"><strong>Watch Out For:</strong> ${cur.pitfall}</div>`;
}

// --- 3. Industry Best Visualizations & KPI Blueprints ---
const INDUSTRIES = [
  {
    id: 'fin', lbl: 'Finance & Banking',
    stack: 'Waterfall (P&L Bridge) + Candlestick (OHLC) + Bullet (Budget vs Target) + Network Graph (AML)',
    kpis: 'Net Income Bridge, Sharpe / Risk Ratios, VaR, Fraud Ring Centrality',
    pitfall: 'Using pie charts across 20+ asset classes instead of Treemap or Sorted Bar.',
    svg: () => `<svg viewBox="0 0 400 170"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Finance Trio: P&amp;L Waterfall + Asset Candlestick + Budget Bullet</text><rect x="14" y="34" width="118" height="120" rx="8" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="24" y="52" fill="#38bdf8" font-size="10" font-weight="700">1. Waterfall Bridge</text><rect x="26" y="76" width="18" height="62" fill="#94a3b8"/><rect x="50" y="60" width="18" height="16" fill="#34d399"/><rect x="74" y="60" width="18" height="26" fill="#fb923c"/><rect x="98" y="86" width="18" height="52" fill="#38bdf8"/><rect x="142" y="34" width="118" height="120" rx="8" fill="rgba(52,211,153,0.08)" stroke="var(--border)"/><text x="152" y="52" fill="#34d399" font-size="10" font-weight="700">2. OHLC Volatility</text><line x1="176" y1="68" x2="176" y2="132" stroke="#34d399" stroke-width="2"/><rect x="169" y="82" width="14" height="32" fill="#34d399"/><line x1="218" y1="74" x2="218" y2="138" stroke="#fb923c" stroke-width="2"/><rect x="211" y="92" width="14" height="26" fill="#fb923c"/><rect x="270" y="34" width="118" height="120" rx="8" fill="rgba(251,146,60,0.08)" stroke="var(--border)"/><text x="280" y="52" fill="#fb923c" font-size="10" font-weight="700">3. Target Bullet</text><rect x="282" y="88" width="94" height="22" fill="rgba(148,163,184,0.22)"/><rect x="282" y="94" width="76" height="10" fill="#38bdf8"/><line x1="352" y1="84" x2="352" y2="114" stroke="#fb923c" stroke-width="3"/></svg>`,
  },
  {
    id: 'ecom', lbl: 'E-Commerce & Retail',
    stack: 'Funnel (Checkout) + Cohort Retention Heatmap + Treemap (Category Mix) + Symbol Map',
    kpis: 'Cart Conversion %, Day-30 Cohort Retention, Median vs P90 Basket Value',
    pitfall: 'Reporting Mean AOV alone on skewed baskets instead of Box/Histogram distribution.',
    svg: () => `<svg viewBox="0 0 400 170"><text x="8" y="14" fill="var(--muted)" font-size="10.5">E-Commerce Trio: Funnel + Cohort Matrix + SKU Treemap</text><rect x="14" y="34" width="118" height="120" rx="8" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="24" y="52" fill="#38bdf8" font-size="10" font-weight="700">1. Checkout Funnel</text><polygon points="28,68 118,68 106,88 40,88" fill="#38bdf8"/><polygon points="42,94 104,94 92,114 54,114" fill="#34d399"/><polygon points="56,120 90,120 80,140 66,140" fill="#fb923c"/><rect x="142" y="34" width="118" height="120" rx="8" fill="rgba(52,211,153,0.08)" stroke="var(--border)"/><text x="152" y="52" fill="#34d399" font-size="10" font-weight="700">2. Cohort Heatmap</text><rect x="154" y="68" width="28" height="22" fill="#0284c7"/><rect x="186" y="68" width="28" height="22" fill="#38bdf8"/><rect x="218" y="68" width="28" height="22" fill="#7dd3fc"/><rect x="154" y="96" width="28" height="22" fill="#38bdf8"/><rect x="186" y="96" width="28" height="22" fill="#34d399"/><rect x="270" y="34" width="118" height="120" rx="8" fill="rgba(251,146,60,0.08)" stroke="var(--border)"/><text x="280" y="52" fill="#fb923c" font-size="10" font-weight="700">3. Category Treemap</text><rect x="282" y="68" width="54" height="72" fill="#38bdf8"/><rect x="340" y="68" width="38" height="38" fill="#34d399"/><rect x="340" y="110" width="38" height="30" fill="#fb923c"/></svg>`,
  },
  {
    id: 'saas', lbl: 'SaaS & Product',
    stack: 'MRR Waterfall Bridge + User Path Sankey + Active Stickiness Line + Cohort Grid',
    kpis: 'Net Dollar Retention (NDR), DAU/MAU Stickiness, Time-to-Value Activation',
    pitfall: 'Showing vanity cumulative signup lines instead of Net New vs Churned cohorts.',
    svg: () => `<svg viewBox="0 0 400 170"><text x="8" y="14" fill="var(--muted)" font-size="10.5">SaaS Trio: MRR Retention Bridge + Activation Sankey + Trend</text><rect x="14" y="34" width="118" height="120" rx="8" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="24" y="52" fill="#38bdf8" font-size="10" font-weight="700">1. MRR Bridge</text><rect x="28" y="84" width="20" height="54" fill="#94a3b8"/><rect x="54" y="64" width="20" height="20" fill="#34d399"/><rect x="80" y="64" width="20" height="12" fill="#fb923c"/><rect x="104" y="76" width="20" height="62" fill="#38bdf8"/><rect x="142" y="34" width="118" height="120" rx="8" fill="rgba(52,211,153,0.08)" stroke="var(--border)"/><text x="152" y="52" fill="#34d399" font-size="10" font-weight="700">2. Path Sankey</text><path d="M156,84 C190,84 210,74 246,74" fill="none" stroke="rgba(56,189,248,0.55)" stroke-width="14"/><path d="M156,118 C190,118 210,126 246,126" fill="none" stroke="rgba(251,146,60,0.45)" stroke-width="10"/><rect x="270" y="34" width="118" height="120" rx="8" fill="rgba(251,146,60,0.08)" stroke="var(--border)"/><text x="280" y="52" fill="#fb923c" font-size="10" font-weight="700">3. DAU/MAU Trend</text><polyline points="282,130 306,118 332,102 356,84 376,74" fill="none" stroke="#34d399" stroke-width="3"/></svg>`,
  },
  {
    id: 'health', lbl: 'Healthcare & Clinical',
    stack: 'Violin/Box Trial Plots + Step Survival Curve + Choropleth per 100k + Dumbbell Pre/Post',
    kpis: 'Survival Probability, Trial Effect Size, Cases per 100k Residents, Readmission Rate',
    pitfall: 'Mapping raw disease counts instead of per-100k rates (creates a population map!).',
    svg: () => `<svg viewBox="0 0 400 170"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Healthcare Trio: Violin Response + Survival Curve + Rate Map</text><rect x="14" y="34" width="118" height="120" rx="8" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="24" y="52" fill="#38bdf8" font-size="10" font-weight="700">1. Trial Violin</text><path d="M72,62 C92,82 90,114 72,140 C54,114 52,82 72,62 Z" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="2"/><rect x="142" y="34" width="118" height="120" rx="8" fill="rgba(52,211,153,0.08)" stroke="var(--border)"/><text x="152" y="52" fill="#34d399" font-size="10" font-weight="700">2. Survival Step</text><polyline points="154,72 184,72 184,92 214,92 214,116 246,116" fill="none" stroke="#34d399" stroke-width="2.5"/><rect x="270" y="34" width="118" height="120" rx="8" fill="rgba(251,146,60,0.08)" stroke="var(--border)"/><text x="280" y="52" fill="#fb923c" font-size="10" font-weight="700">3. Per-100k Map</text><rect x="284" y="72" width="42" height="62" fill="#0284c7"/><rect x="330" y="72" width="42" height="62" fill="#38bdf8"/></svg>`,
  },
  {
    id: 'supply', lbl: 'Supply Chain & Ops',
    stack: 'Gantt Schedule + SPC Control Line (±3σ) + Origin-Destination Flow Map + Lead-Time Histogram',
    kpis: 'On-Time In-Full (OTIF), Lead-Time P95 Tail, Route Bottleneck Cost',
    pitfall: 'Hiding warehouse SLA misses inside smooth monthly averages without tail percentiles.',
    svg: () => `<svg viewBox="0 0 400 170"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Ops Trio: Gantt Schedule + ±3σ Control Chart + Geo Arcs</text><rect x="14" y="34" width="118" height="120" rx="8" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="24" y="52" fill="#38bdf8" font-size="10" font-weight="700">1. Gantt Schedule</text><rect x="26" y="70" width="54" height="14" rx="3" fill="#38bdf8"/><rect x="58" y="94" width="52" height="14" rx="3" fill="#34d399"/><rect x="86" y="118" width="36" height="14" rx="3" fill="#fb923c"/><rect x="142" y="34" width="118" height="120" rx="8" fill="rgba(52,211,153,0.08)" stroke="var(--border)"/><text x="152" y="52" fill="#34d399" font-size="10" font-weight="700">2. ±3σ Control</text><line x1="152" y1="74" x2="248" y2="74" stroke="#fb923c" stroke-dasharray="3,3"/><polyline points="154,116 178,104 202,110 226,66 246,100" fill="none" stroke="#38bdf8" stroke-width="2"/><rect x="270" y="34" width="118" height="120" rx="8" fill="rgba(251,146,60,0.08)" stroke="var(--border)"/><text x="280" y="52" fill="#fb923c" font-size="10" font-weight="700">3. Shipping Flow</text><path d="M286,120 Q330,68 372,96" fill="none" stroke="#38bdf8" stroke-width="2.5"/></svg>`,
  },
  {
    id: 'mktg', lbl: 'Marketing & Growth',
    stack: 'Multi-Touch Sankey + Sorted ROAS Lollipop + A/B Lift Confidence Forest Plot',
    kpis: 'ROAS by Channel, CAC : LTV Ratio, Incremental Lift % + CI',
    pitfall: 'Truncating A/B conversion bars to hype tiny 0.2% uncalibrated noise.',
    svg: () => `<svg viewBox="0 0 400 170"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Marketing Trio: Attribution Sankey + ROAS Lollipop + A/B Lift CI</text><rect x="14" y="34" width="118" height="120" rx="8" fill="rgba(56,189,248,0.08)" stroke="var(--border)"/><text x="24" y="52" fill="#38bdf8" font-size="10" font-weight="700">1. Touch Sankey</text><path d="M26,76 C66,76 80,104 118,104" fill="none" stroke="#38bdf8" stroke-width="10"/><rect x="142" y="34" width="118" height="120" rx="8" fill="rgba(52,211,153,0.08)" stroke="var(--border)"/><text x="152" y="52" fill="#34d399" font-size="10" font-weight="700">2. ROAS Lollipop</text><line x1="156" y1="84" x2="236" y2="84" stroke="#34d399" stroke-width="2.5"/><circle cx="236" cy="84" r="5" fill="#34d399"/><line x1="156" y1="114" x2="210" y2="114" stroke="#38bdf8" stroke-width="2.5"/><circle cx="210" cy="114" r="5" fill="#38bdf8"/><rect x="270" y="34" width="118" height="120" rx="8" fill="rgba(251,146,60,0.08)" stroke="var(--border)"/><text x="280" y="52" fill="#fb923c" font-size="10" font-weight="700">3. Lift Interval</text><line x1="326" y1="68" x2="326" y2="140" stroke="var(--muted)" stroke-dasharray="3,3"/><line x1="312" y1="96" x2="364" y2="96" stroke="#34d399" stroke-width="3"/><circle cx="338" cy="96" r="5" fill="#34d399"/></svg>`,
  },
];
let indId = 'fin';
function renderIndustry() {
  document.getElementById('indTabs').innerHTML = INDUSTRIES.map((x) => `<button type="button" class="seg-btn ${x.id === indId ? 'active' : ''}" data-id="${x.id}">${x.lbl}</button>`).join('');
  document.getElementById('indTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { indId = b.dataset.id; renderIndustry(); }));
  const cur = INDUSTRIES.find((x) => x.id === indId);
  document.getElementById('indSvg').innerHTML = cur.svg();
  document.getElementById('indCards').innerHTML = `
    <div class="card"><strong>Best Chart Stack</strong><span>${cur.stack}</span></div>
    <div class="card"><strong>High-Signal KPIs</strong><span>${cur.kpis}</span></div>
    <div class="callout-warn" style="grid-column:1/-1;"><strong>Domain Mistake to Avoid:</strong> ${cur.pitfall}</div>`;
}

// --- 4. Visual Design & Data Integrity Lab ---
let intMode = 'honest';
const INT_MODES = [
  { id: 'honest', lbl: 'Honest (Zero Axis + Blue/Orange Accent)' },
  { id: 'trunc', lbl: 'Misleading: Truncated Y-Axis (Starts at 90)' },
  { id: 'rainbow', lbl: 'Cluttered: Rainbow + Red/Green + Unsorted' },
];
function renderIntegrity() {
  document.getElementById('intTabs').innerHTML = INT_MODES.map((m) => `<button type="button" class="seg-btn ${m.id === intMode ? 'active' : ''}" data-id="${m.id}">${m.lbl}</button>`).join('');
  document.getElementById('intTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { intMode = b.dataset.id; renderIntegrity(); }));

  const base = intMode === 'rainbow'
    ? [['Center', 96, '#ef4444'], ['East', 99, '#22c55e'], ['South', 95, '#eab308'], ['West', 98, '#ec4899']]
    : [['East', 99, '#38bdf8'], ['West', 98, '#94a3b8'], ['Center', 96, '#94a3b8'], ['South', 95, '#fb923c']];
  const minAxis = intMode === 'trunc' ? 90 : 0;
  const bars = base.map(([k, v, col], i) => {
    const h = ((v - minAxis) / (105 - minAxis)) * 108;
    const x = 44 + i * 82;
    return `${intMode === 'rainbow' ? `<line x1="30" y1="${136 - h}" x2="355" y2="${136 - h}" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>` : ''}<rect x="${x}" y="${(136 - h).toFixed(1)}" width="46" height="${h.toFixed(1)}" rx="4" fill="${col}"/><text x="${x + 23}" y="${(130 - h).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${v}%</text><text x="${x + 23}" y="152" text-anchor="middle" fill="var(--muted)" font-size="11">${k}</text>`;
  }).join('');
  document.getElementById('intChart').innerHTML = `<svg viewBox="0 0 380 165"><text x="8" y="13" fill="${intMode === 'honest' ? '#34d399' : '#fb923c'}" font-size="10.8" font-weight="700">${intMode === 'trunc' ? 'MISLEADING: Baseline=90% makes 99% vs 95% look 2x taller!' : intMode === 'rainbow' ? 'CLUTTERED: Alphabetical + Red/Green + heavy gridlines' : 'HONEST: Y=0 Baseline + Sorted + Colorblind-Safe Accent'}</text><line x1="30" y1="136" x2="355" y2="136" stroke="var(--border)"/><text x="6" y="138" fill="var(--muted)" font-size="10">${minAxis}%</text>${bars}</svg>`;

  document.getElementById('intNotes').innerHTML = [
    ['1. Start Bar Axes at Zero', 'Truncating bar baselines turns small 3% differences into exaggerated 2x visuals.'],
    ['2. Use Color with Purpose', 'Neutral slate base + single accent highlight beats a 6-color rainbow palette.'],
    ['3. Colorblind-Safe Palettes', 'Blue (#38bdf8) vs Orange (#fb923c) + direct labels avoids red-green ambiguity.'],
    ['4. Data-Ink Ratio & Order', 'Drop heavy gridlines/3D bevels and sort largest-to-smallest unless natural order applies.'],
  ].map(([t2, d]) => `<div class="card"><strong>${t2}</strong><span>${d}</span></div>`).join('');
}

// --- 5. Broad Tool Classification + Full-Width Quadrant (Clean Non-Overlapping Coords!) ---
let toolTab = 'all';
const TOOL_TABS = [
  { id: 'all', lbl: 'All 3 Categories' },
  { id: 'bi', lbl: '1. BI & Dashboarding' },
  { id: 'pyr', lbl: '2A. Code: Python & R' },
  { id: 'js', lbl: '2B. Code: JS 2D & 3D' },
  { id: 'design', lbl: '3. Spreadsheets & Design' },
];
const MD_STACK = 'https://github.com/amirthaganeshp/data-visualization-fundamentals/blob/main/04_bi_and_coding_viz_stack';
const TOOLS_ALL = [
  // Curated spacing in viewBox 680x450: plot area x:[85..645], y:[52..385]
  { name: 'Tableau', cat: 'bi', badge: 'BI Platform · VizQL / .hyper', best: 'Ad-hoc visual discovery, LOD calculations, geographic maps & Tableau Public portfolios.', trade: 'Creator licenses cost more; Tableau Public requires extracts.', guide: 'https://www.tableau.com/learn/training', md: `${MD_STACK}/01_bi_and_dashboarding_platforms.md`, qx: 205, qy: 120, dx: 10, dy: -6 },
  { name: 'Microsoft Power BI', cat: 'bi', badge: 'BI Platform · DAX & VertiPaq', best: 'Excel/Microsoft 365 integration, star-schema DAX modeling & low Pro seat cost.', trade: 'Windows-only authoring app; DAX filter context takes practice.', guide: 'https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview', md: `${MD_STACK}/01_bi_and_dashboarding_platforms.md`, qx: 185, qy: 165, dx: 10, dy: 4 },
  { name: 'Google Looker Studio', cat: 'bi', badge: 'BI Platform · Free Web BI', best: 'Zero-cost browser dashboards wired live to BigQuery, Sheets & Google Analytics.', trade: 'Less suited for complex multi-table LOD modeling.', guide: 'https://support.google.com/looker-studio/answer/6283323', md: `${MD_STACK}/01_bi_and_dashboarding_platforms.md`, qx: 155, qy: 235, dx: 10, dy: 4 },

  { name: 'Plotly (Python)', cat: 'pyr', badge: 'Python · Interactive + 3D', best: 'Zoom/hover EDA, funnel/Sankey & 3D scatter/surface plots + Dash apps.', trade: 'Large bundled HTML size (>1 MB offline).', guide: 'https://plotly.com/python/getting-started/', md: `${MD_STACK}/02_code_libraries_python_and_r.md`, qx: 425, qy: 118, dx: 10, dy: 4 },
  { name: 'R ggplot2', cat: 'pyr', badge: 'R · Grammar of Graphics', best: 'Composable publication-grade layered visuals (data + aes + geom + facet).', trade: 'Requires R/tidyverse; static unless paired with Shiny.', guide: 'https://ggplot2.tidyverse.org/', md: `${MD_STACK}/02_code_libraries_python_and_r.md`, qx: 445, qy: 155, dx: 10, dy: 4 },
  { name: 'Altair (Vega-Lite)', cat: 'pyr', badge: 'Python · Declarative Grammar', best: 'Concise Grammar of Graphics syntax + linked brush filtering in web notebooks.', trade: 'Default 5,000-row inline JSON cap unless optimized.', guide: 'https://altair-viz.github.io/getting_started/overview.html', md: `${MD_STACK}/02_code_libraries_python_and_r.md`, qx: 430, qy: 195, dx: 10, dy: 4 },
  { name: 'Matplotlib', cat: 'pyr', badge: 'Python · Static Precision', best: 'Total control over every axis spine, annotation & publication PDF/SVG figure.', trade: 'Verbose boilerplate; static images by default.', guide: 'https://matplotlib.org/stable/tutorials/index.html', md: `${MD_STACK}/02_code_libraries_python_and_r.md`, qx: 465, qy: 235, dx: 10, dy: 4 },
  { name: 'Seaborn', cat: 'pyr', badge: 'Python · Statistical EDA', best: '1-line histograms, KDEs, violins, boxplots & correlation heatmaps on DataFrames.', trade: 'Built on Matplotlib so static without hover tooltips.', guide: 'https://seaborn.pydata.org/tutorial.html', md: `${MD_STACK}/02_code_libraries_python_and_r.md`, qx: 385, qy: 278, dx: 10, dy: -6 },

  { name: 'Three.js', cat: 'js', badge: 'JS · WebGL / WebGPU · Native 3D · MIT', best: 'Custom 3D spatial point clouds, globes, simulations & hardware digital twins.', trade: 'Low-level 3D scene/camera setup (not a prebuilt bar chart library).', guide: 'https://threejs.org/docs/#manual/en/introduction/Creating-a-scene', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 610, qy: 72, dx: -10, dy: -10, anchor: 'end' },
  { name: 'Apache ECharts', cat: 'js', badge: 'JS · Canvas / SVG / echarts-gl · Apache 2.0', best: 'High-volume enterprise dashboards, rich maps, Sankey & 3D globes.', trade: 'Heavier bundle size (~300 KB).', guide: 'https://echarts.apache.org/handbook/en/get-started/', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 545, qy: 100, dx: 10, dy: 4 },
  { name: 'D3.js', cat: 'js', badge: 'JS · SVG / Canvas / HTML · BSD-3', best: 'Bespoke interactive editorial visuals with total pixel-level control.', trade: 'Steep learning curve (build scales, axes & tooltips manually).', guide: 'https://d3js.org/getting-started', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 618, qy: 138, dx: -10, dy: 4, anchor: 'end' },
  { name: 'Plotly.js', cat: 'js', badge: 'JS · SVG / WebGL · Built-in 3D · MIT', best: 'Scientific statistics, box/violin & built-in 3D surface/scatter plots.', trade: 'Very large bundle size (>1 MB).', guide: 'https://plotly.com/javascript/getting-started/', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 510, qy: 132, dx: -10, dy: -8, anchor: 'end' },
  { name: 'Highcharts', cat: 'js', badge: 'JS · SVG · Accessibility & Stock', best: 'Top-tier ARIA screen-reader accessibility & financial candlestick stock UI.', trade: 'Requires paid license for commercial products.', guide: 'https://www.highcharts.com/docs/index', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 505, qy: 265, dx: 10, dy: 4 },
  { name: 'Recharts', cat: 'js', badge: 'JS · SVG (on D3) · React · MIT', best: 'Clean declarative JSX chart components inside React & Next.js apps.', trade: 'Tied strictly to React.', guide: 'https://recharts.org/en-US/guide', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 425, qy: 310, dx: 10, dy: 4 },
  { name: 'ApexCharts', cat: 'js', badge: 'JS · SVG · 2D · MIT', best: 'Modern, polished SaaS admin panels with sleek tooltips out-of-the-box.', trade: 'SVG slows down on massive high-density point counts.', guide: 'https://apexcharts.com/docs/installation/', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 385, qy: 338, dx: 10, dy: 4 },
  { name: 'Chart.js', cat: 'js', badge: 'JS · HTML5 Canvas · 2D · MIT', best: 'Lightweight (~60 KB) plug-and-play standard bars, lines & donut cards.', trade: '2D only; less flexible for custom bespoke layouts.', guide: 'https://www.chartjs.org/docs/latest/getting-started/', md: `${MD_STACK}/03_javascript_and_3d_viz_libraries.md`, qx: 350, qy: 365, dx: 10, dy: 4 },

  { name: 'Flourish', cat: 'design', badge: 'Editorial Design · Scrollytelling', best: 'No-code animated bar-chart races, Sankey stories & rich visual templates.', trade: 'Free tier makes underlying datasets public.', guide: 'https://help.flourish.studio/en/', md: `${MD_STACK}/04_spreadsheets_and_design_tools.md`, qx: 245, qy: 270, dx: 10, dy: 4 },
  { name: 'Datawrapper', cat: 'design', badge: 'Editorial Design · Newsroom UI', best: 'Responsive journalism charts, choropleths & automatic colorblind checks.', trade: 'Snapshot-oriented rather than live warehouse self-serve.', guide: 'https://academy.datawrapper.de/', md: `${MD_STACK}/04_spreadsheets_and_design_tools.md`, qx: 215, qy: 306, dx: 10, dy: 4 },
  { name: 'Microsoft Excel', cat: 'design', badge: 'Spreadsheet · PivotCharts', best: 'Ad-hoc financial variance bridges, PivotTables & fast stakeholder decks.', trade: 'Defaults have heavy clutter; slows near 1M rows.', guide: 'https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2', md: `${MD_STACK}/04_spreadsheets_and_design_tools.md`, qx: 130, qy: 332, dx: 10, dy: -4 },
  { name: 'Google Sheets', cat: 'design', badge: 'Spreadsheet · Collaborative Web', best: 'Zero-install team trackers & Connected Sheets over BigQuery tables.', trade: 'Fewer fine typography controls than Excel/Datawrapper.', guide: 'https://support.google.com/docs/answer/63824', md: `${MD_STACK}/04_spreadsheets_and_design_tools.md`, qx: 115, qy: 368, dx: 10, dy: 4 },
];
const REC_DATA = {
  bi: { rec: 'Pick Power BI (Microsoft/DAX), Tableau (LOD/visual discovery), or Looker Studio (free BigQuery).', code: "// Tableau Safe Margin & FIXED Regional Share\nSUM([Profit]) / NULLIF(SUM([Sales]), 0)\nSUM([Sales]) / MAX({ FIXED [Region] : SUM([Sales]) })" },
  eda: { rec: 'Pick Python Seaborn/Plotly for statistical distributions & R ggplot2 for layered Grammar of Graphics.', code: "import seaborn as sns\nsns.violinplot(data=df, x='region', y='profit', inner='quartile')\n# R: ggplot(df, aes(region, profit)) + geom_violin() + theme_minimal()" },
  web2d: { rec: 'Pick Chart.js (~60KB Canvas), Recharts (React JSX), or ApexCharts (SaaS admin panels).', code: "new Chart(ctx, {\n  type: 'bar',\n  data: { labels: ['East','West'], datasets: [{ data: [790, 730] }] },\n  options: { scales: { y: { beginAtZero: true } } }\n});" },
  bespoke: { rec: 'Pick D3.js for bespoke interactive SVG or Datawrapper/Flourish for zero-code newsrooms.', code: "const x = d3.scaleLinear().domain([0, 800]).range([0, 360]);\nd3.select('svg').selectAll('rect').data([790, 730])\n  .join('rect').attr('width', d => x(d)).attr('height', 24);" },
  viz3d: { rec: 'Pick Three.js (native WebGL/WebGPU 3D), Plotly.js (built-in 3D charts), or ECharts-GL (3D globes).', code: "Plotly.newPlot('plot3d', [{\n  type: 'scatter3d', mode: 'markers',\n  x: [1,2,3], y: [4,5,6], z: [7,2,9]\n}]);" },
};
function renderTools() {
  document.getElementById('toolTabs').innerHTML = TOOL_TABS.map((x) => `<button type="button" class="seg-btn ${x.id === toolTab ? 'active' : ''}" data-id="${x.id}">${x.lbl}</button>`).join('');
  document.getElementById('toolTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { toolTab = b.dataset.id; renderTools(); }));

  const catColor = { bi: '#38bdf8', pyr: '#34d399', js: '#a78bfa', design: '#fb923c' };
  const pts = TOOLS_ALL.map((tool) => {
    const active = toolTab === 'all' || tool.cat === toolTab;
    const lbl = tool.name.replace('Microsoft ', '').replace('Google ', '').replace('Apache ', '');
    return `<circle cx="${tool.qx}" cy="${tool.qy}" r="${active ? 7 : 4.5}" fill="${catColor[tool.cat]}" opacity="${active ? 0.94 : 0.22}"/><text x="${tool.qx + tool.dx}" y="${tool.qy + tool.dy}" text-anchor="${tool.anchor || 'start'}" fill="var(--text)" font-size="11.5" font-weight="${active ? '600' : '400'}" opacity="${active ? 0.96 : 0.22}">${lbl}</text>`;
  }).join('');

  document.getElementById('toolQuadSvg').innerHTML = `
    <svg viewBox="0 0 680 450">
      <text x="85" y="20" fill="var(--text)" font-size="12.5" font-weight="700">Tool Quadrant: Ease of Setup vs Analytical Depth, Interactivity &amp; 3D Scale</text>
      <circle cx="92" cy="38" r="5" fill="#38bdf8"/><text x="102" y="42" fill="#38bdf8" font-size="11" font-weight="600">BI Platforms</text>
      <circle cx="205" cy="38" r="5" fill="#34d399"/><text x="215" y="42" fill="#34d399" font-size="11" font-weight="600">Python &amp; R</text>
      <circle cx="315" cy="38" r="5" fill="#a78bfa"/><text x="325" y="42" fill="#a78bfa" font-size="11" font-weight="600">JS 2D &amp; 3D WebGL</text>
      <circle cx="460" cy="38" r="5" fill="#fb923c"/><text x="470" y="42" fill="#fb923c" font-size="11" font-weight="600">Spreadsheets &amp; Design</text>
      <rect x="85" y="52" width="560" height="335" rx="8" fill="rgba(148,163,184,0.04)" stroke="var(--border)"/>
      <line x1="365" y1="52" x2="365" y2="387" stroke="var(--border)" stroke-dasharray="4,4"/>
      <line x1="85" y1="220" x2="645" y2="220" stroke="var(--border)" stroke-dasharray="4,4"/>
      <text x="225" y="70" text-anchor="middle" fill="var(--muted)" font-size="10">High Scale / Enterprise No-Code BI</text>
      <text x="505" y="70" text-anchor="middle" fill="var(--muted)" font-size="10">Custom Interactions, Big Data &amp; 3D Code</text>
      <text x="225" y="378" text-anchor="middle" fill="var(--muted)" font-size="10">Fast Ad-Hoc &amp; Editorial Stories</text>
      <text x="505" y="378" text-anchor="middle" fill="var(--muted)" font-size="10">Lightweight 2D SaaS &amp; Static Plots</text>
      <text x="80" y="64" text-anchor="end" fill="var(--muted)" font-size="10">High / 3D</text>
      <text x="80" y="224" text-anchor="end" fill="var(--muted)" font-size="10">Medium</text>
      <text x="80" y="384" text-anchor="end" fill="var(--muted)" font-size="10">Standard 2D</text>
      <text transform="rotate(-90 22 220)" x="22" y="220" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700">Y-Axis: Analytical Depth, Interactivity &amp; 3D Scale ↑</text>
      <text x="365" y="422" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700">← X-Axis: No-Code Setup Speed   |   Full Code &amp; Pixel Control →</text>
      ${pts}
    </svg>`;

  const visible = toolTab === 'all' ? TOOLS_ALL : TOOLS_ALL.filter((x) => x.cat === toolTab);
  document.getElementById('toolCards').innerHTML = visible.map((tool) => `
    <div class="card">
      <span class="badge-pill">${tool.badge}</span>
      <strong>${tool.name}</strong>
      <span><b>Use:</b> ${tool.best}<br><b>Trade-off:</b> ${tool.trade}</span>
      <div class="tool-links">
        <a class="mini-link" href="${tool.guide}" target="_blank" rel="noopener">Start Guide ↗</a>
        <a class="mini-link" href="${tool.md}" target="_blank" rel="noopener">.md Deep Dive ↗</a>
      </div>
    </div>`).join('');

  document.getElementById('toolTableWrap').innerHTML = `<table><tr><th>Tool / Library</th><th>Broad Category</th><th>Engine / Key Capability</th><th>Start Guide</th></tr>${visible.map((tool) => `<tr><td><strong>${tool.name}</strong></td><td>${tool.cat === 'bi' ? 'BI Platform' : tool.cat === 'pyr' ? 'Code (Python / R)' : tool.cat === 'js' ? 'Code (JS 2D/3D)' : 'Spreadsheets & Design'}</td><td>${tool.badge}</td><td><a href="${tool.guide}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;">Docs ↗</a></td></tr>`).join('')}</table>`;

  const rec = REC_DATA[document.getElementById('recFlow').value];
  document.getElementById('recResult').textContent = rec.rec;
  document.getElementById('toolCode').textContent = rec.code;
}
document.getElementById('recFlow').addEventListener('change', renderTools);

// --- 6. Compact Spotlight: Tableau BI Submodule (03_tableau_bi/) ---
let tabMini = 'editions';
const TAB_MINI = [
  {
    id: 'editions', lbl: 'Editions & Workspace',
    chart: () => `<svg viewBox="0 0 380 155"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Tableau Architecture (One Subfolder in Repo: 03_tableau_bi/)</text><rect x="12" y="30" width="108" height="52" rx="7" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="66" y="54" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Prep (.tfl)</text><text x="66" y="70" text-anchor="middle" fill="var(--muted)" font-size="9.5">Clean &amp; Shape</text><rect x="136" y="30" width="112" height="52" rx="7" fill="rgba(52,211,153,0.14)" stroke="#34d399"/><text x="192" y="54" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Desktop / Public</text><text x="192" y="70" text-anchor="middle" fill="var(--muted)" font-size="9.5">Show Me &amp; Stories</text><rect x="264" y="30" width="104" height="52" rx="7" fill="rgba(251,146,60,0.14)" stroke="#fb923c"/><text x="316" y="54" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">.twbx Workbooks</text><text x="316" y="70" text-anchor="middle" fill="var(--muted)" font-size="9.5">.twb + .hyper ZIP</text><text x="12" y="110" fill="var(--text)" font-size="11" font-weight="700">Real .twbx Examples in 03_tableau_bi/workbooks/:</text><text x="12" y="128" fill="var(--muted)" font-size="10">Superstore Lollipop + Forecast · FDIC Bank Symbol Map &amp; Treemap · LOD Ranks</text></svg>`,
    cards: [
      ['Editions & Files', 'Desktop (licensed), Public (free/extracts), Prep (ETL), .twb (XML) vs .twbx (packaged ZIP).'],
      ['Blue vs Green Pills', 'Blue = Discrete distinct headers; Green = Continuous axes & color gradients.'],
      ['Workspace Flow', 'Data Source → Worksheets (Cols/Rows/Marks) → Show Me → Dashboards → Stories.'],
    ],
  },
  {
    id: 'lod', lbl: 'LOD & Filter Order',
    chart: () => `<svg viewBox="0 0 380 155"><text x="8" y="14" fill="var(--muted)" font-size="10.5">Standard SUM vs {FIXED [Region] : SUM([Sales])}</text><text x="8" y="48" fill="var(--muted)" font-size="10.5">West · Tech (View)</text><rect x="118" y="34" width="120" height="20" rx="4" fill="#38bdf8"/><text x="244" y="48" fill="var(--text)" font-size="10.5" font-weight="700">$420k</text><text x="8" y="82" fill="var(--muted)" font-size="10.5">West FIXED Region</text><rect x="118" y="68" width="208" height="20" rx="4" fill="#fb923c"/><text x="332" y="82" fill="var(--text)" font-size="10.5" font-weight="700">$730k</text><text x="8" y="116" fill="var(--muted)" font-size="10.5">Order Precedence:</text><text x="8" y="134" fill="var(--muted)" font-size="10">Extract → Context → FIXED LOD → Dim Filter → INCLUDE/EXCLUDE → Table Calc</text></svg>`,
    cards: [
      ['FIXED LOD Trap', 'Runs BEFORE regular Dimension Filters — promote filters to Context when needed!'],
      ['INCLUDE / EXCLUDE', 'Evaluate finer or coarser grain dynamically relative to current View pills.'],
      ['Python CLI Auditor', 'uv run python tools/inspect_twb.py 03_tableau_bi/workbooks/*.twbx'],
    ],
  },
];
function renderTableauMini() {
  document.getElementById('tabMiniTabs').innerHTML = TAB_MINI.map((x) => `<button type="button" class="seg-btn ${x.id === tabMini ? 'active' : ''}" data-id="${x.id}">${x.lbl}</button>`).join('');
  document.getElementById('tabMiniTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { tabMini = b.dataset.id; renderTableauMini(); }));
  const cur = TAB_MINI.find((x) => x.id === tabMini);
  document.getElementById('tabMiniChart').innerHTML = cur.chart();
  document.getElementById('tabMiniInfo').innerHTML = cur.cards.map(([k, d]) => `<div class="card"><strong>${k}</strong><span>${d}</span></div>`).join('') + `<a class="card" href="https://github.com/amirthaganeshp/data-visualization-fundamentals/tree/main/03_tableau_bi" target="_blank" rel="noopener"><strong>Open 03_tableau_bi/ Folder ↗</strong><span>Full Tableau docs, demo_basics.py &amp; .twbx workbooks</span></a>`;
}

// --- 7. Curriculum Folders ---
const TREE = 'https://github.com/amirthaganeshp/data-visualization-fundamentals/tree/main';
const BLOB = 'https://github.com/amirthaganeshp/data-visualization-fundamentals/blob/main';
const CARDS = [
  ['00_viz_fundamentals_and_design', 'Tufte’s 6 Principles, 5-step & 7-stage workflows, Goal matrix & Minard/Challenger/Playfair classics', `${TREE}/00_viz_fundamentals_and_design`],
  ['01_exhaustive_chart_taxonomy', '3 segmented .md guides covering 36 charts across all 7 families', `${TREE}/01_exhaustive_chart_taxonomy`],
  ['02_industry_use_cases_and_kpis', 'Best charts, KPIs & pitfalls across Finance, E-Com, SaaS, Health, Ops & Marketing', `${TREE}/02_industry_use_cases_and_kpis`],
  ['03_tableau_bi (Dedicated Subfolder)', 'Editions, Blue/Green pills, Prep, LODs, demo_basics.py & 3 .twbx workbooks', `${TREE}/03_tableau_bi`],
  ['04_bi_and_coding_viz_stack', '4 per-tool deep dives with Start Guides across BI, Python/R, JS 2D/3D & Spreadsheets', `${TREE}/04_bi_and_coding_viz_stack`],
  ['tools/inspect_twb.py', 'Python XML metadata inspector audited via pytest & GitHub Actions', `${BLOB}/tools/inspect_twb.py`],
];
document.getElementById('wbGrid').innerHTML = CARDS.map(([n, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${n} ↗</strong><span>${d}</span></a>`).join('');

renderFoundations();
renderClassics();
renderTaxonomy();
renderIndustry();
renderIntegrity();
renderTools();
renderTableauMini();
