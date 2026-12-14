const t=document.getElementById('themeToggle');if(t)t.addEventListener('click',()=>{const c=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',c);try{localStorage.setItem('theme',c);}catch(e){}});

const ROWS = [
  { key: 'West · Tech', view: 420, fixedReg: 730, excludeCat: 730, avgOrder: 140 },
  { key: 'West · Furn', view: 310, fixedReg: 730, excludeCat: 730, avgOrder: 103 },
  { key: 'East · Tech', view: 510, fixedReg: 790, excludeCat: 790, avgOrder: 170 },
  { key: 'East · Furn', view: 280, fixedReg: 790, excludeCat: 790, avgOrder: 93 },
];

let lodMode = 'view';
const LOD_MODES = [
  { id: 'view', lbl: 'Standard SUM(Sales)', formula: 'SUM([Sales])', desc: 'Aggregates strictly at current View grain (Region × Category).' },
  { id: 'fixed', lbl: 'FIXED [Region]', formula: '{FIXED [Region] : SUM([Sales])}', desc: 'Locks aggregation at Region grain (East = 790, West = 730), ignoring Category.' },
  { id: 'exclude', lbl: 'EXCLUDE [Category]', formula: '{EXCLUDE [Category] : SUM([Sales])}', desc: 'Drops Category from View grain—repeats the Regional total across both bars.' },
  { id: 'include', lbl: 'INCLUDE [Sub-Cat]', formula: 'AVG({INCLUDE [Sub-Category] : SUM([Sales])})', desc: 'Evaluates finer Sub-Category grain first, then averages inside each View mark.' },
];
document.getElementById('lodTabs').innerHTML = LOD_MODES.map((m) => `<button type="button" class="seg-btn ${m.id === 'view' ? 'active' : ''}" data-id="${m.id}">${m.lbl}</button>`).join('');
document.getElementById('lodTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { lodMode = b.dataset.id; renderLod(); }));

function renderLod() {
  const m = LOD_MODES.find((x) => x.id === lodMode);
  document.getElementById('lodTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.id === lodMode));
  document.getElementById('lodDesc').innerHTML = `<code>${m.formula}</code> — ${m.desc}`;

  const vals = ROWS.map((r) => lodMode === 'view' ? r.view : lodMode === 'fixed' ? r.fixedReg : lodMode === 'exclude' ? r.excludeCat : r.avgOrder);
  const maxV = 860, w = 440, h = 195, pad = 28;
  const bh = (h - pad * 2) / ROWS.length;
  const svg = ROWS.map((r, i) => {
    const bw = (vals[i] / maxV) * (w - 150);
    const y = pad + i * bh + 5;
    return `<text x="6" y="${y + 16}" fill="#94a3b8" font-size="11">${r.key}</text><rect x="108" y="${y}" width="${bw.toFixed(1)}" height="${bh - 10}" rx="4" fill="${lodMode === 'fixed' ? '#fbbf24' : '#38bdf8'}" /><text x="${(114 + bw).toFixed(1)}" y="${y + 16}" fill="#e2e8f0" font-size="11" font-weight="700">$${vals[i]}k</text>`;
  }).join('');
  document.getElementById('lodChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${svg}</svg>`;
  document.getElementById('lodMeta').textContent = `Compare: Standard SUM breaks Region into Category; FIXED/EXCLUDE return full Regional total ($730k West, $790k East).`;
}

const STAGES = [
  ['1. Extract Filters', 'Applied first when creating .hyper extracts'],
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

const TREE = 'https://github.com/amirthaganeshp/tableau-viz-playbook/tree/main';
const BLOB = 'https://github.com/amirthaganeshp/tableau-viz-playbook/blob/main';
const CARDS = [
  ['00_tableau_basics_cheatsheet', 'Blue vs Green pills, shelves, demo_basics.py', `${TREE}/00_tableau_basics_cheatsheet`],
  ['01_tableau_prep_and_modeling', 'Relationships (Noodles) vs Joins & .hyper extracts', `${TREE}/01_tableau_prep_and_modeling`],
  ['02_calculated_fields_and_lod', 'FIXED / INCLUDE / EXCLUDE & Row vs Aggregate', `${TREE}/02_calculated_fields_and_lod`],
  ['03_dashboard_design_and_actions', 'Parameter Actions, Set Actions, Lollipop & Treemaps', `${TREE}/03_dashboard_design_and_actions`],
  ['01_superstore_forecast_and_maps.twbx', 'Regional sales forecasting & filled geographic maps', `${BLOB}/workbooks/01_superstore_forecast_and_maps.twbx`],
  ['02_fdic_bank_ratios_geospatial.twbx', 'FDIC banking financial ratios & geospatial scatter', `${BLOB}/workbooks/02_fdic_bank_ratios_geospatial.twbx`],
  ['03_superstore_lod_and_table_calcs.twbx', 'Customer cohort FIXED LOD & window rank comparisons', `${BLOB}/workbooks/03_superstore_lod_and_table_calcs.twbx`],
  ['tools/inspect_twb.py', 'Automated XML audit inspecting datasources & worksheets', `${BLOB}/tools/inspect_twb.py`],
];
document.getElementById('wbGrid').innerHTML = CARDS.map(([n, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${n} ↗</strong><span>${d}</span></a>`).join('');

renderLod();
renderFunnel();
