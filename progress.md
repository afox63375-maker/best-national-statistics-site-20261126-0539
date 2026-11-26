# NusaData — best-national-statistics-site-20261126-0539

## What was built

**NusaData — Statistics of Indonesia**, an original national statistics site
for Indonesia. Six sections, each reached by a link in the top navigation
(hash routes):

- **Overview** (`#/`): 12 headline indicator cards (population, GDP, growth,
  GDP per capita, inflation, poverty, unemployment, HDI, life expectancy,
  literacy, urban share, Gini), each with a sparkline and a link into its
  section; population line chart; GDP bar chart; sector donut with legend;
  "three things to know".
- **Population** (`#/population`): year selector 2015–2025 (population +
  growth for the chosen year), ten-year population line, age-group shares,
  demography table (median age, fertility, dependency ratio, density, land
  area, provinces, islands).
- **Economy** (`#/economy`): tabs (Output & sectors / Prices / Poverty &
  jobs), year selector, GDP bars, sector donut, inflation line, poverty and
  unemployment lines, the decade in one table.
- **Health & Education** (`#/health-education`): HDI and life-expectancy
  lines 2020–2024, sortable table of 9 indicators.
- **Regions** (`#/regions`): island-group filter tabs, province selector
  with profile card, ranked bar chart of the 8 largest provinces, sortable
  table of the 13 most populous provinces (population, area, density, HDI).
- **Sources & Methodology** (`#/sources`): every publisher, what it
  supplied, and five method notes (two HDI scales, estimates vs counts,
  measurement months, rounding, no live data).

Design: original identity — deep teal on warm paper, amber accent, serif
display headings, system type only. Charts are the site's own SVG code
(`charts.js`: line, bar, ranked horizontal bar, donut, sparkline). No
libraries, no network, no external assets, no fetch/eval/cookies/service
worker. Responsive: 4-col KPI grid collapses to 2 on phones, nav scrolls
horizontally.

## Figures and sources (all verified by web search before building)

| Figure | Value | Source |
| --- | --- | --- |
| Population | 283.49m, mid-2024 (285.72m, 2025) | UN World Population Prospects 2024, via World Bank |
| GDP | $1,396.3bn (2024) | World Bank WDI |
| Real GDP growth | 5.03% (2024) | World Bank WDI |
| GDP per capita | $4,925 (2024) | World Bank WDI |
| Inflation (CPI, Dec yoy) | 1.57% (2024) | BPS — Statistics Indonesia |
| Poverty rate | 8.57%, 24.06m people (Sep 2024) | BPS — Statistics Indonesia |
| Open unemployment | 4.91% (Aug 2024) | BPS (Sakernas) |
| HDI (BPS, 0–100) | 75.02 (2024); life expectancy 74.15 | BPS — Statistics Indonesia |
| HDI (UNDP, 0–1) | 0.728, rank 113 (2023) | UNDP HDR 2023–24 |
| Adult literacy | 96.0% (2020) | World Bank WDI |
| Median age 30.1 (2024); fertility 2.12 (2024); urban 59.2% (2024) | UN / World Bank |
| Gini | 0.379 (Mar 2024) | BPS |
| Largest provinces, mid-2024 | West Java 50,345,200; East Java 41,814,500; Central Java 37,892,300; North Sumatra 15,588,500; Banten 12,431,400; Jakarta 10,684,900 | BPS |
| Sector shares 2024 | Agriculture 12.6%, industry 39.3%, services 43.8% (WDI); manufacturing 18.7%, trade 12.9% (BPS) | World Bank / BPS |
| Poverty series 2015–2024, unemployment series 2015–2024, inflation 2015–2024, HDI 2020–2024 | BPS published series | BPS |

## Files (all in the work dir, not in kit/)

- `.makefun/freshness.json` + `LICENSE` (MIT) — from kit init
- `main.ts` — hand-in program, authored in 2 write messages
- `vendor/makefun-frontend.ts` — kit copy, unchanged (sha256 matches kit)
- `app/index.html`, `app/style.css`, `app/data.js`, `app/charts.js`, `app/main.js`
- `screenshots/1-overview.jpg` (1280×800, cover), `2-economy.jpg` (1280×800),
  `3-regions.jpg` (1280×800), `4-overview-phone.jpg` (390×844)
- `shots.json`, `README.md` (3 make.fun badge lines at top), `prompt.txt`
  ("Selesaikan 1persatu"), `progress.md` (this file)

## Verification (2026-11-27, ~01:39 WIB)

- Kit init: `makefun anchor 4fa2800872d573fa75c5b383892d1eec49f6bd01 round 34304851`
  (note printed by init: kit copy is level 53, make.fun is at level 55 — left
  as-is; the parent may re-download the kit if it wants the current level).
- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — exit 0, twice.
  `dossier.json` sha256 identical across both runs:
  `ad60d6586bf224247d476981918472128d7f008a85ae3c3dacb73f6599ef9abb`.
- app/ total 56,055 bytes (limit 16 MiB); index.html 1,720 bytes (limit 1 MiB);
  dossier.json 457,886 bytes (limit 1.5 MiB); screenshots 46–95 KiB each
  (limit 256 KiB), long side ≤1280, short side ≥360.
- No `http://`, `https://`, `fetch(`, `eval(`, XHR, WebSocket, cookie or
  service-worker references anywhere in app/; no absolute URL in dossier.json.
- All six routes render in headless Chrome with no console errors
  (dump-dom checks for population, health-education, sources; screenshots
  visually inspected for overview desktop + phone, economy, regions).
- Controls wired: population/economy year selectors, economy tabs, island
  filter tabs, province selector, sortable tables (health, regions).

## Not done (parent's pipeline)

No git init/commit/push, no bundle, no check, no submit — as instructed.
