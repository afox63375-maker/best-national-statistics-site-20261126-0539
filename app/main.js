// NusaData — the site's behaviour: hash routing, views and controls.
// All data comes from data.js (figures fixed at build time). All charts are
// drawn by charts.js as inline SVG. Nothing here fetches anything.

import {
  META, HEADLINE, POPULATION_SERIES, AGE_GROUPS, DEMOGRAPHY,
  GDP_SERIES, SECTORS, INFLATION_SERIES, POVERTY_SERIES,
  UNEMPLOYMENT_SERIES, HDI_SERIES, HEALTH_EDU, PROVINCES,
  ISLAND_GROUPS, SOURCES, METHODS,
} from './data.js';
import { lineChart, barChart, hbarChart, donutChart, sparkline } from './charts.js';

const app = document.getElementById('app');
const NAV = { overview: '#/', population: '#/population', economy: '#/economy', health: '#/health-education', regions: '#/regions', sources: '#/sources' };

const state = {
  popYear: 2024,
  econTab: 'gdp',
  econYear: 2024,
  regionIsland: 'All',
  regionSort: { key: 'pop', dir: -1 },
  selectedProvince: 'West Java',
  healthSort: { key: 'label', dir: 1 },
};

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function fmtInt(n) { return n.toLocaleString('en-US'); }
function sourceLine(source, year) {
  return '<p class="source-line">Source: <b>' + esc(source) + '</b> · ' + esc(year) + '</p>';
}
function setActiveNav(key) {
  document.querySelectorAll('nav.main-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === key);
  });
}
function head(title, lede) {
  return '<div class="page-head"><h1>' + esc(title) + '</h1><p class="lede">' + esc(lede) + '</p></div>';
}

// ---------- shared pieces ----------

function kpiCard(item, target, sparkValues, sparkColor) {
  return '<a class="card kpi kpi-link" href="' + target + '">' +
    '<div class="kpi-label">' + esc(item.label) + '</div>' +
    '<div class="kpi-value">' + esc(item.value) + '</div>' +
    '<div class="kpi-detail">' + esc(item.detail) + '</div>' +
    (sparkValues ? '<div class="spark">' + sparkline(sparkValues, { color: sparkColor || '#0f766e' }) + '</div>' : '') +
    '<div class="source-line">' + esc(item.source) + ' · ' + esc(item.year) + '</div></a>';
}

function yearOptions(series, selected) {
  return series.map((r) => '<option value="' + r.year + '"' + (r.year === selected ? ' selected' : '') + '>' + r.year + '</option>').join('');
}

function sectorLegend() {
  const total = SECTORS.reduce((a, s) => a + s.share, 0);
  return '<ul class="legend">' + SECTORS.map((s, i) =>
    '<li><span class="swatch" style="background:' + ['#0f766e', '#d97706', '#2f6db3', '#7c5cbf', '#be4a3c', '#4d8a4f', '#b07d2b', '#5b7a8c', '#8a5a7a'][i % 9] + '"></span>' +
    esc(s.name) + '<span class="val">' + s.share.toFixed(1) + '%</span></li>').join('') +
    '<li><span class="swatch" style="background:transparent"></span>Total<span class="val">' + total.toFixed(1) + '%</span></li></ul>';
}

// ---------- Overview ----------

function viewOverview() {
  setActiveNav('overview');
  const pop = POPULATION_SERIES.map((p) => ({ x: String(p.year).slice(2), y: p.value }));
  const gdp = GDP_SERIES.map((g) => ({ label: String(g.year).slice(2), value: g.gdp }));
  const sparkPop = POPULATION_SERIES.map((p) => p.value);
  const sparkGdp = GDP_SERIES.map((g) => g.gdp);
  const sparkPov = POVERTY_SERIES.map((p) => p.value);
  const sparkHdi = HDI_SERIES.map((h) => h.hdi);
  app.innerHTML =
    head('Indonesia in numbers', 'The country at a glance: 283.5 million people, the world’s 16th-largest economy, and a Human Development Index that has risen every year since 2020. Pick any card to dig into the section behind it.') +
    '<div class="grid kpis">' +
    kpiCard(HEADLINE[0], '#/population', sparkPop) +
    kpiCard(HEADLINE[1], '#/economy', sparkGdp) +
    kpiCard(HEADLINE[2], '#/economy', GDP_SERIES.map((g) => g.growth), '#d97706') +
    kpiCard(HEADLINE[3], '#/economy') +
    kpiCard(HEADLINE[4], '#/economy') +
    kpiCard(HEADLINE[5], '#/economy', sparkPov, '#be4a3c') +
    kpiCard(HEADLINE[6], '#/economy') +
    kpiCard(HEADLINE[7], '#/health-education', sparkHdi) +
    kpiCard(HEADLINE[8], '#/health-education') +
    kpiCard(HEADLINE[9], '#/health-education') +
    kpiCard(HEADLINE[10], '#/population') +
    kpiCard(HEADLINE[11], '#/economy') +
    '</div>' +
    '<div class="grid two">' +
    '<section class="card"><p class="chart-title">Population, 2015–2025</p><p class="chart-sub">Millions, mid-year estimates</p><div class="chart">' +
    lineChart(pop, { format: (v) => v.toFixed(0) }) + '</div>' + sourceLine('UN World Population Prospects 2024', '2015–2025') + '</section>' +
    '<section class="card"><p class="chart-title">GDP, 2015–2024</p><p class="chart-sub">Billions of current US dollars</p><div class="chart">' +
    barChart(gdp, { format: (v) => '$' + v.toFixed(0) + 'bn' }) + '</div>' + sourceLine('World Bank, World Development Indicators', '2015–2024') + '</section>' +
    '</div>' +
    '<div class="grid two">' +
    '<section class="card"><p class="chart-title">What the economy is made of</p><p class="chart-sub">Share of gross value added, 2024</p><div class="donut-flex"><div class="chart">' +
    donutChart(SECTORS.map((s) => ({ value: s.share })), { center: '100%' }) + '</div>' + sectorLegend() + '</div>' +
    sourceLine('BPS national accounts; World Bank WDI', '2024') + '</section>' +
    '<section class="card"><h2 style="margin-top:0">Three things to know</h2>' +
    '<p><strong>Java holds most of the country.</strong> 156.9 million people — 55% of Indonesia — live on Java, an island of 7% of the land. West Java alone (50.3 million) has more people than Spain.</p>' +
    '<p><strong>Poverty is at its lowest ever recorded.</strong> 8.57% in September 2024, the lowest since BPS began publishing the series in 1960 — down from 11.22% in 2015.</p>' +
    '<p><strong>Growth has held near 5% for a decade.</strong> Apart from the pandemic year 2020 (−2.1%), real GDP growth stayed between 3.7% and 5.3% every year from 2015 to 2024.</p>' +
    sourceLine('BPS — Statistics Indonesia; World Bank', '2024') + '</section>' +
    '</div>' +
    '<div class="callout">New here? Start with <a href="#/population">Population</a> for who lives where, <a href="#/economy">Economy</a> for what the country earns, and <a href="#/regions">Regions</a> to compare the 38 provinces.</div>';
}

// ---------- Population ----------

function viewPopulation() {
  setActiveNav('population');
  const row = POPULATION_SERIES.find((p) => p.year === state.popYear);
  const prev = POPULATION_SERIES.find((p) => p.year === state.popYear - 1);
  const growth = prev ? (((row.value - prev.value) / prev.value) * 100).toFixed(2) : '—';
  app.innerHTML =
    head('Population', 'Indonesia is the world’s fourth most populous country. Use the year selector to see any year from 2015 to 2025, and the charts below for who those people are.') +
    '<div class="controls"><div class="control"><label for="pop-year">Year</label><select id="pop-year">' + yearOptions(POPULATION_SERIES, state.popYear) + '</select></div></div>' +
    '<div class="grid three">' +
    '<div class="card kpi"><div class="kpi-label">Population in ' + row.year + '</div><div class="kpi-value">' + row.value.toFixed(2) + ' million</div><div class="kpi-detail">Mid-year estimate</div>' + sourceLine('UN World Population Prospects 2024', row.year) + '</div>' +
    '<div class="card kpi"><div class="kpi-label">Growth on previous year</div><div class="kpi-value">' + growth + '%</div><div class="kpi-detail">About ' + fmtInt(Math.round((row.value - (prev ? prev.value : row.value)) * 1000000)) + ' more people than ' + (prev ? prev.year : '—') + '</div>' + sourceLine('UN World Population Prospects 2024', row.year) + '</div>' +
    '<div class="card kpi"><div class="kpi-label">World rank</div><div class="kpi-value">4th</div><div class="kpi-detail">After China, India and the United States — 3.5% of everyone on Earth</div>' + sourceLine('UN World Population Prospects 2024', '2024') + '</div>' +
    '</div>' +
    '<div class="grid two">' +
    '<section class="card"><p class="chart-title">Population, 2015–2025</p><p class="chart-sub">Millions, mid-year estimates</p><div class="chart">' +
    lineChart(POPULATION_SERIES.map((p) => ({ x: String(p.year).slice(2), y: p.value })), { format: (v) => v.toFixed(0) }) + '</div>' + sourceLine('UN World Population Prospects 2024', '2015–2025') + '</section>' +
    '<section class="card"><p class="chart-title">Who they are: age groups, 2024</p><p class="chart-sub">Share of the population</p><div class="chart">' +
    hbarChart(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), { unit: '%', format: (v) => v.toFixed(1) }) + '</div>' + sourceLine('UN World Population Prospects 2024', '2024') + '</section>' +
    '</div>' +
    '<section class="card"><h2 style="margin-top:0">Demography in detail</h2><dl class="stat-list">' +
    DEMOGRAPHY.map((d) => '<div><dt>' + esc(d.label) + '</dt><dd>' + esc(d.value) + ' <small>' + esc(d.source) + ' · ' + esc(d.year) + '</small></dd></div>').join('') +
    '</dl></section>' +
    '<div class="callout">Indonesia’s median age is 30.1 years and the fertility rate is 2.12 births per woman (2024) — close to replacement level. The working-age share is still rising, which is why economists talk about a demographic dividend lasting into the 2030s.</div>';
  document.getElementById('pop-year').addEventListener('change', (e) => {
    state.popYear = Number(e.target.value);
    viewPopulation();
  });
}

// ---------- Economy ----------

function econTabButton(id, label) {
  return '<button type="button" data-tab="' + id + '" aria-pressed="' + (state.econTab === id) + '">' + esc(label) + '</button>';
}

function viewEconomy() {
  setActiveNav('economy');
  const g = GDP_SERIES.find((r) => r.year === state.econYear);
  let body = '';
  if (state.econTab === 'gdp') {
    body = '<section class="card"><p class="chart-title">GDP and real growth, 2015–2024</p><p class="chart-sub">Bars: GDP in billions of current US dollars. Line values shown in the table below.</p><div class="chart">' +
      barChart(GDP_SERIES.map((r) => ({ label: String(r.year).slice(2), value: r.gdp })), { format: (v) => '$' + v.toFixed(0) + 'bn' }) + '</div>' +
      sourceLine('World Bank, World Development Indicators', '2015–2024') + '</section>' +
      '<section class="card"><p class="chart-title">What the economy is made of</p><p class="chart-sub">Share of gross value added, 2024</p><div class="donut-flex"><div class="chart">' +
      donutChart(SECTORS.map((s) => ({ value: s.share })), { center: '100%' }) + '</div>' + sectorLegend() + '</div>' +
      sourceLine('BPS national accounts; World Bank WDI', '2024') + '</section>';
  } else if (state.econTab === 'inflation') {
    body = '<section class="card wide"><p class="chart-title">Inflation (CPI), December year on year, 2015–2024</p><p class="chart-sub">The 2022 spike to 5.51% followed the fuel-price adjustment; by December 2024 inflation was back to 1.57%, inside Bank Indonesia’s 2.5% ± 1 target band.</p><div class="chart">' +
      lineChart(INFLATION_SERIES.map((r) => ({ x: String(r.year).slice(2), y: r.value })), { unit: '%', color: '#d97706', format: (v) => v.toFixed(2) }) + '</div>' +
      sourceLine('BPS — Statistics Indonesia', '2015–2024') + '</section>';
  } else {
    body = '<div class="grid two">' +
      '<section class="card"><p class="chart-title">Poverty rate, 2015–2024</p><p class="chart-sub">Percent of the population below the national poverty line</p><div class="chart">' +
      lineChart(POVERTY_SERIES.map((r) => ({ x: String(r.year).slice(2), y: r.value })), { unit: '%', color: '#be4a3c', yMin: 0, format: (v) => v.toFixed(1) }) + '</div>' +
      sourceLine('BPS — Statistics Indonesia', '2015–2024 (2024: September)') + '</section>' +
      '<section class="card"><p class="chart-title">Open unemployment, 2015–2024</p><p class="chart-sub">Percent of the labour force, August each year</p><div class="chart">' +
      lineChart(UNEMPLOYMENT_SERIES.map((r) => ({ x: String(r.year).slice(2), y: r.value })), { unit: '%', color: '#2f6db3', yMin: 0, format: (v) => v.toFixed(1) }) + '</div>' +
      sourceLine('BPS — Statistics Indonesia (Sakernas)', '2015–2024') + '</section></div>' +
      '<div class="callout teal">Poverty fell to 8.57% in September 2024 — 24.06 million people — the lowest since BPS began the series in 1960. The poverty line that month was Rp 595,242 per person per month. Urban poverty was 6.66%; rural poverty 11.34%.</div>';
  }
  const rows = GDP_SERIES.map((r) => {
    const pov = POVERTY_SERIES.find((p) => p.year === r.year);
    const un = UNEMPLOYMENT_SERIES.find((u) => u.year === r.year);
    const inf = INFLATION_SERIES.find((i) => i.year === r.year);
    return { year: r.year, gdp: r.gdp, growth: r.growth, inflation: inf ? inf.value : null, poverty: pov ? pov.value : null, unemployment: un ? un.value : null };
  });
  app.innerHTML =
    head('Economy', 'Southeast Asia’s largest economy: $1.40 trillion in 2024, growing 5.03% a year. Switch tabs to see prices and jobs, or pick a year to read that year’s numbers.') +
    '<div class="controls"><div class="control"><label for="econ-year">Year</label><select id="econ-year">' + yearOptions(GDP_SERIES, state.econYear) + '</select></div>' +
    '<div class="control"><label>Selected year</label><div style="font-size:15px;padding:8px 0"><strong>GDP $' + g.gdp.toFixed(1) + 'bn · growth ' + g.growth.toFixed(2) + '%</strong></div></div></div>' +
    '<div class="tabs" role="group" aria-label="Economy views">' + econTabButton('gdp', 'Output & sectors') + econTabButton('inflation', 'Prices') + econTabButton('jobs', 'Poverty & jobs') + '</div>' +
    '<div class="grid two">' + body + '</div>' +
    '<section class="card"><h2 style="margin-top:0">The decade in one table</h2><div class="table-wrap"><table class="data"><thead><tr><th>Year</th><th class="num">GDP (US$ bn)</th><th class="num">Real growth (%)</th><th class="num">Inflation, Dec (%)</th><th class="num">Poverty (%)</th><th class="num">Unemployment (%)</th></tr></thead><tbody>' +
    rows.map((r) => '<tr' + (r.year === state.econYear ? ' class="selected"' : '') + '><td><strong>' + r.year + '</strong></td><td class="num">' + r.gdp.toFixed(1) + '</td><td class="num">' + r.growth.toFixed(2) + '</td><td class="num">' + (r.inflation === null ? '—' : r.inflation.toFixed(2)) + '</td><td class="num">' + (r.poverty === null ? '—' : r.poverty.toFixed(2)) + '</td><td class="num">' + (r.unemployment === null ? '—' : r.unemployment.toFixed(2)) + '</td></tr>').join('') +
    '</tbody></table></div>' + sourceLine('World Bank WDI; BPS — Statistics Indonesia', '2015–2024') + '</section>';
  document.getElementById('econ-year').addEventListener('change', (e) => {
    state.econYear = Number(e.target.value);
    viewEconomy();
  });
  document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
    state.econTab = b.dataset.tab;
    viewEconomy();
  }));
}

// ---------- Health & Education ----------

function viewHealth() {
  setActiveNav('health');
  const sorted = HEALTH_EDU.slice().sort((a, b) => {
    const k = state.healthSort.key;
    const av = a[k], bv = b[k];
    const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
    return cmp * state.healthSort.dir;
  });
  const arrow = (key) => state.healthSort.key === key ? (state.healthSort.dir === 1 ? ' ▲' : ' ▼') : '';
  app.innerHTML =
    head('Health & Education', 'How long Indonesians live, how long they study, and how the country’s human development has moved since 2020. Two HDI scales exist — both are shown, each labelled, so they never look like a contradiction.') +
    '<div class="grid two">' +
    '<section class="card"><p class="chart-title">Human Development Index (BPS), 2020–2024</p><p class="chart-sub">Scale 0–100. Up 0.63 points in 2024 alone.</p><div class="chart">' +
    lineChart(HDI_SERIES.map((h) => ({ x: String(h.year).slice(2), y: h.hdi })), { format: (v) => v.toFixed(2) }) + '</div>' +
    sourceLine('BPS — Statistics Indonesia', '2020–2024') + '</section>' +
    '<section class="card"><p class="chart-title">Life expectancy at birth, 2020–2024</p><p class="chart-sub">Years. Children born in 2024 are expected to live 0.22 years longer than those born in 2023.</p><div class="chart">' +
    lineChart(HDI_SERIES.map((h) => ({ x: String(h.year).slice(2), y: h.life })), { format: (v) => v.toFixed(2), color: '#7c5cbf' }) + '</div>' +
    sourceLine('BPS — Statistics Indonesia', '2020–2024') + '</section>' +
    '</div>' +
    '<section class="card"><h2 style="margin-top:0">Health &amp; education indicators</h2><p class="lede" style="margin-bottom:12px">Tap a column heading to sort the table.</p><div class="table-wrap"><table class="data"><thead><tr>' +
    '<th><button type="button" data-sort="label">Indicator' + arrow('label') + '</button></th>' +
    '<th><button type="button" data-sort="value">Value' + arrow('value') + '</button></th>' +
    '<th class="num"><button type="button" data-sort="year">Year' + arrow('year') + '</button></th>' +
    '<th><button type="button" data-sort="source">Source' + arrow('source') + '</button></th></tr></thead><tbody>' +
    sorted.map((r) => '<tr><td><strong>' + esc(r.label) + '</strong><br><span style="color:var(--muted);font-size:13px">' + esc(r.note) + '</span></td><td>' + esc(r.value) + '</td><td class="num">' + r.year + '</td><td>' + esc(r.source) + '</td></tr>').join('') +
    '</tbody></table></div></section>' +
    '<div class="callout">Schooling keeps rising: expected years of schooling reached 13.21 in 2024 and mean years of schooling 8.85 — up from 12.98 and 8.48 in 2020. Adult literacy was 96.0% in 2020, the latest World Bank figure.</div>';
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.sort;
    if (state.healthSort.key === key) state.healthSort.dir *= -1;
    else state.healthSort = { key, dir: 1 };
    viewHealth();
  }));
}

// ---------- Regions ----------

function provinceCard(p) {
  return '<div class="card"><h3 style="margin-top:0">' + esc(p.name) + '</h3>' +
    '<dl class="stat-list" style="grid-template-columns:1fr 1fr">' +
    '<div><dt>Capital</dt><dd style="font-size:16px">' + esc(p.capital) + '</dd></div>' +
    '<div><dt>Population (mid-2024)</dt><dd>' + fmtInt(p.pop) + '</dd></div>' +
    '<div><dt>Area</dt><dd>' + fmtInt(p.area) + ' km²</dd></div>' +
    '<div><dt>Density</dt><dd>' + fmtInt(p.density) + ' / km²</dd></div>' +
    '<div><dt>HDI (BPS, 2024)</dt><dd>' + p.hdi.toFixed(2) + '</dd></div>' +
    '<div><dt>Island group</dt><dd style="font-size:16px">' + esc(p.island) + '</dd></div>' +
    '</dl><p class="source-line">Source: <b>BPS — Statistics Indonesia</b> · 2024</p></div>';
}

function viewRegions() {
  setActiveNav('regions');
  const islands = ['All'].concat(ISLAND_GROUPS.map((g) => g.name));
  const filtered = state.regionIsland === 'All'
    ? PROVINCES.slice()
    : PROVINCES.filter((p) => p.island === state.regionIsland);
  const sorted = filtered.slice().sort((a, b) => {
    const k = state.regionSort.key;
    const cmp = typeof a[k] === 'number' ? a[k] - b[k] : String(a[k]).localeCompare(String(b[k]));
    return cmp * state.regionSort.dir;
  });
  const selected = PROVINCES.find((p) => p.name === state.selectedProvince) || PROVINCES[0];
  const arrow = (key) => state.regionSort.key === key ? (state.regionSort.dir === 1 ? ' ▲' : ' ▼') : '';
  const top = PROVINCES.slice().sort((a, b) => b.pop - a.pop).slice(0, 8);
  app.innerHTML =
    head('Regions', '38 provinces across seven island groups. Filter by island, sort the table by any column, or pick a province to see its profile. West Java alone has more people than most countries in Europe.') +
    '<div class="tabs" role="group" aria-label="Island group">' +
    islands.map((name) => '<button type="button" data-island="' + esc(name) + '" aria-pressed="' + (state.regionIsland === name) + '">' + esc(name) + '</button>').join('') + '</div>' +
    '<div class="controls"><div class="control"><label for="prov-select">Province profile</label><select id="prov-select">' +
    PROVINCES.map((p) => '<option value="' + esc(p.name) + '"' + (p.name === selected.name ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('') + '</select></div></div>' +
    '<div class="grid two">' + provinceCard(selected) +
    '<section class="card"><p class="chart-title">Largest provinces by population, 2024</p><p class="chart-sub">Millions of people, mid-year estimates</p><div class="chart">' +
    hbarChart(top.map((p) => ({ label: p.name, value: p.pop / 1000000 })), { unit: 'm', format: (v) => v.toFixed(1) }) + '</div>' +
    sourceLine('BPS — Statistics Indonesia', '2024') + '</section></div>' +
    '<section class="card"><h2 style="margin-top:0">All listed provinces — tap a heading to sort</h2><div class="table-wrap"><table class="data"><thead><tr>' +
    '<th><button type="button" data-sort="name">Province' + arrow('name') + '</button></th>' +
    '<th><button type="button" data-sort="capital">Capital' + arrow('capital') + '</button></th>' +
    '<th><button type="button" data-sort="island">Island group' + arrow('island') + '</button></th>' +
    '<th class="num"><button type="button" data-sort="pop">Population' + arrow('pop') + '</button></th>' +
    '<th class="num"><button type="button" data-sort="area">Area (km²)' + arrow('area') + '</button></th>' +
    '<th class="num"><button type="button" data-sort="density">Density' + arrow('density') + '</button></th>' +
    '<th class="num"><button type="button" data-sort="hdi">HDI' + arrow('hdi') + '</button></th></tr></thead><tbody>' +
    sorted.map((p) => '<tr' + (p.name === selected.name ? ' class="selected"' : '') + '><td><strong>' + esc(p.name) + '</strong></td><td>' + esc(p.capital) + '</td><td>' + esc(p.island) + '</td><td class="num">' + fmtInt(p.pop) + '</td><td class="num">' + fmtInt(p.area) + '</td><td class="num">' + fmtInt(p.density) + '</td><td class="num">' + p.hdi.toFixed(2) + '</td></tr>').join('') +
    '</tbody></table></div>' + sourceLine('BPS — Statistics Indonesia', 'mid-2024') +
    '<p class="source-line">The table lists the 13 most populous provinces. Island-group totals: ' + ISLAND_GROUPS.map((g) => esc(g.name) + ' ' + (g.pop / 1000000).toFixed(1) + 'm').join(' · ') + '.</p></section>';
  document.querySelectorAll('[data-island]').forEach((b) => b.addEventListener('click', () => {
    state.regionIsland = b.dataset.island;
    viewRegions();
  }));
  document.getElementById('prov-select').addEventListener('change', (e) => {
    state.selectedProvince = e.target.value;
    viewRegions();
  });
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.sort;
    if (state.regionSort.key === key) state.regionSort.dir *= -1;
    else state.regionSort = { key, dir: -1 };
    viewRegions();
  }));
}

// ---------- Sources ----------

function viewSources() {
  setActiveNav('sources');
  app.innerHTML =
    head('Sources & Methodology', 'Every figure on this site names its publisher and its year. Nothing here is fetched live — each number was fixed at build time from the publication listed, and checked on 26 November 2026.') +
    '<section class="card"><h2 style="margin-top:0">Where the numbers come from</h2><div class="table-wrap"><table class="data"><thead><tr><th>Publisher</th><th>What it supplied</th><th>Site</th><th>Checked</th></tr></thead><tbody>' +
    SOURCES.map((s) => '<tr><td><strong>' + esc(s.publisher) + '</strong></td><td>' + esc(s.what) + '</td><td>' + esc(s.site) + '</td><td>' + esc(s.accessed) + '</td></tr>').join('') +
    '</tbody></table></div></section>' +
    '<section class="card"><h2 style="margin-top:0">How to read the numbers</h2>' +
    METHODS.map((m) => '<h3>' + esc(m.title) + '</h3><p>' + esc(m.text) + '</p>').join('') + '</section>' +
    '<div class="callout">Found a figure that looks wrong? Every value on this site can be checked against the publication named beside it. Corrections go to the publisher first — this site republishes, it does not re-estimate.</div>';
}

// ---------- router ----------

function route() {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/population')) viewPopulation();
  else if (hash.startsWith('#/economy')) viewEconomy();
  else if (hash.startsWith('#/health-education')) viewHealth();
  else if (hash.startsWith('#/regions')) viewRegions();
  else if (hash.startsWith('#/sources')) viewSources();
  else viewOverview();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
