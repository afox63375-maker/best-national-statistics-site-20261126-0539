[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/afox63375-maker/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/afox63375-maker/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# NusaData — Statistics of Indonesia

An original national statistics site for Indonesia, built for the make.fun bounty **best-national-statistics-site-20261126-0539**. It runs entirely from its own files — no network, no libraries, no build step — on a desktop and on a phone.

## What it is

Six sections, each reached by a link in the top navigation (hash routes):

- **Overview** — twelve headline indicators as cards (population, GDP, growth, GDP per capita, inflation, poverty, unemployment, HDI, life expectancy, literacy, urban share, Gini), each with a sparkline and a link into its section; population and GDP charts; the economy's sector mix; three things to know.
- **Population** — year selector (2015–2025) with that year's population and growth, the ten-year population line, age-group shares, and a demography table (median age, fertility, dependency ratio, density, land area, provinces, islands).
- **Economy** — tabs for output & sectors, prices, and poverty & jobs; a year selector; GDP bars, sector donut, inflation line, poverty and unemployment lines, and the decade in one table.
- **Health & Education** — HDI and life-expectancy lines (2020–2024) and a sortable table of nine indicators.
- **Regions** — island-group filter tabs, a province selector with a profile card, a ranked bar chart of the eight largest provinces, and a sortable table of the 13 most populous provinces (population, area, density, HDI).
- **Sources & Methodology** — every publisher, what it supplied, and five notes on how to read the numbers (two HDI scales, estimates vs counts, measurement months, rounding, no live data).

## Figures

Every figure carries its source and year on the page. Headline values were verified against the publishers before the build:

| Figure | Value | Source |
| --- | --- | --- |
| Population | 283.5 million (2024) | UN World Population Prospects 2024 |
| GDP | $1.40 trillion (2024) | World Bank WDI |
| Real GDP growth | 5.03% (2024) | World Bank WDI |
| GDP per capita | $4,925 (2024) | World Bank WDI |
| Inflation (CPI, Dec) | 1.57% (2024) | BPS — Statistics Indonesia |
| Poverty rate | 8.57% (Sep 2024) | BPS — Statistics Indonesia |
| Open unemployment | 4.91% (Aug 2024) | BPS — Statistics Indonesia |
| HDI (BPS) | 75.02 (2024) | BPS — Statistics Indonesia |
| Life expectancy | 74.15 years (2024) | BPS — Statistics Indonesia |
| Adult literacy | 96.0% (2020) | World Bank WDI |

Full source list and method notes are on the site's Sources & Methodology page.

## How it is built

- `app/index.html` — page shell, navigation, footer.
- `app/style.css` — the whole design (system type only; deep teal on warm paper, amber accent; responsive down to phone width).
- `app/data.js` — every figure, with source and year attached.
- `app/charts.js` — the site's own SVG chart builders (line, bar, ranked horizontal bar, donut, sparkline). No chart library.
- `app/main.js` — hash router, the six views, and every control (year selectors, tabs, island filter, province selector, sortable tables).
- `main.ts` — the hand-in program (Node 22 stdlib only): copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
- `screenshots/` — four real renders of the site in headless Chrome; the first by name is the cover.

## Run it

Serve `app/` with any static server and open it:

```
cd app && python3 -m http.server 8080
```

Verify the hand-in:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
