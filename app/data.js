// NusaData — figures for Indonesia, each with its source and year.
// Every number below was checked against the publication named in its
// `source` field before this file was written. Values marked "estimate"
// are the publishing body's own mid-year estimates, not interpolations
// made here. Money is in current US dollars unless stated otherwise.

export const META = {
  country: 'Indonesia',
  countryId: 'Republik Indonesia',
  updated: '26 November 2026',
  note: 'Figures are shown exactly as their publishers released them. Where two publishers differ, both values are shown and the difference is explained in Sources & Methodology.',
};

export const HEADLINE = [
  { key: 'population', label: 'Population', value: '283.5 million', detail: 'mid-year 2024', source: 'UN World Population Prospects 2024', year: 2024 },
  { key: 'gdp', label: 'GDP', value: '$1.40 trillion', detail: 'current US$, 2024', source: 'World Bank, World Development Indicators', year: 2024 },
  { key: 'growth', label: 'Real GDP growth', value: '5.03%', detail: 'annual, 2024', source: 'World Bank, World Development Indicators', year: 2024 },
  { key: 'gdpCapita', label: 'GDP per capita', value: '$4,925', detail: 'current US$, 2024', source: 'World Bank, World Development Indicators', year: 2024 },
  { key: 'inflation', label: 'Inflation (CPI, Dec)', value: '1.57%', detail: 'year on year, Dec 2024', source: 'BPS — Statistics Indonesia', year: 2024 },
  { key: 'poverty', label: 'Poverty rate', value: '8.57%', detail: '24.06 million people, Sep 2024', source: 'BPS — Statistics Indonesia', year: 2024 },
  { key: 'unemployment', label: 'Open unemployment', value: '4.91%', detail: 'August 2024', source: 'BPS — Statistics Indonesia (Sakernas)', year: 2024 },
  { key: 'hdi', label: 'Human Development Index', value: '75.02', detail: 'BPS scale 0–100, 2024', source: 'BPS — Statistics Indonesia', year: 2024 },
  { key: 'life', label: 'Life expectancy at birth', value: '74.15 years', detail: '2024', source: 'BPS — Statistics Indonesia', year: 2024 },
  { key: 'literacy', label: 'Adult literacy', value: '96.0%', detail: 'ages 15+, 2020', source: 'World Bank, World Development Indicators', year: 2020 },
  { key: 'urban', label: 'Urban population', value: '59.2%', detail: '2024', source: 'World Bank, World Development Indicators', year: 2024 },
  { key: 'gini', label: 'Gini ratio', value: '0.379', detail: 'March 2024', source: 'BPS — Statistics Indonesia', year: 2024 },
];

// Population, millions, mid-year. UN World Population Prospects 2024
// (2024 revision), via the World Bank indicator SP.POP.TOTL.
export const POPULATION_SERIES = [
  { year: 2015, value: 261.80 }, { year: 2016, value: 264.16 },
  { year: 2017, value: 266.54 }, { year: 2018, value: 268.95 },
  { year: 2019, value: 271.39 }, { year: 2020, value: 273.87 },
  { year: 2021, value: 276.36 }, { year: 2022, value: 278.71 },
  { year: 2023, value: 281.19 }, { year: 2024, value: 283.49 },
  { year: 2025, value: 285.72 },
];

// Age structure, 2024, UN World Population Prospects 2024.
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.4, note: 'children' },
  { group: '15–24 years', share: 16.5, note: 'youth' },
  { group: '25–54 years', share: 42.4, note: 'working age' },
  { group: '55–64 years', share: 9.2, note: 'older working age' },
  { group: '65+ years', share: 7.5, note: 'seniors' },
];

export const DEMOGRAPHY = [
  { label: 'Median age', value: '30.1 years', year: 2024, source: 'UN World Population Prospects 2024' },
  { label: 'Fertility rate', value: '2.12 births per woman', year: 2024, source: 'World Bank, World Development Indicators' },
  { label: 'Population growth', value: '0.82% per year', year: 2024, source: 'UN World Population Prospects 2024' },
  { label: 'Age dependency ratio', value: '47.0 per 100 working-age', year: 2023, source: 'UN World Population Prospects 2024' },
  { label: 'Population density', value: '149 people per km²', year: 2024, source: 'World Bank, World Development Indicators' },
  { label: 'Land area', value: '1,904,569 km²', year: 2024, source: 'BPS — Statistics Indonesia' },
  { label: 'Provinces', value: '38', year: 2024, source: 'BPS — Statistics Indonesia' },
  { label: 'Islands', value: '17,508', year: 2024, source: 'BPS — Statistics Indonesia' },
];

// GDP, current US$ billions, and real growth. World Bank WDI.
export const GDP_SERIES = [
  { year: 2015, gdp: 860.9, growth: 4.9 }, { year: 2016, gdp: 931.9, growth: 5.0 },
  { year: 2017, gdp: 1015.6, growth: 5.1 }, { year: 2018, gdp: 1042.3, growth: 5.2 },
  { year: 2019, gdp: 1119.1, growth: 5.0 }, { year: 2020, gdp: 1059.1, growth: -2.1 },
  { year: 2021, gdp: 1186.5, growth: 3.7 }, { year: 2022, gdp: 1319.1, growth: 5.3 },
  { year: 2023, gdp: 1371.2, growth: 5.0 }, { year: 2024, gdp: 1406.3, growth: 5.0 },
];

// GDP composition, 2024. Shares of gross value added, World Bank WDI
// (agriculture 12.6%, industry 39.3%, services 43.8%); the detailed
// manufacturing, trade and construction shares are BPS national accounts.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7, source: 'BPS national accounts, 2024' },
  { name: 'Agriculture, forestry & fishing', share: 12.6, source: 'World Bank WDI, 2024' },
  { name: 'Wholesale & retail trade', share: 12.9, source: 'BPS national accounts, 2024' },
  { name: 'Construction', share: 9.8, source: 'BPS national accounts, 2024' },
  { name: 'Mining & quarrying', share: 7.7, source: 'BPS national accounts, 2024' },
  { name: 'Transport & storage', share: 5.7, source: 'BPS national accounts, 2024' },
  { name: 'Information & communication', share: 4.3, source: 'BPS national accounts, 2024' },
  { name: 'Financial services', share: 4.1, source: 'BPS national accounts, 2024' },
  { name: 'All other services', share: 24.2, source: 'BPS national accounts, 2024' },
];

// CPI inflation, December year-on-year. BPS.
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Poverty rate (March, except 2024 which is September) and open
// unemployment (August). BPS.
export const POVERTY_SERIES = [
  { year: 2015, value: 11.22 }, { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 }, { year: 2018, value: 9.82 },
  { year: 2019, value: 9.41 }, { year: 2020, value: 10.19 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 },
  { year: 2017, value: 5.50 }, { year: 2018, value: 5.34 },
  { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

// Human Development Index (BPS, 0–100) and its components.
export const HDI_SERIES = [
  { year: 2020, hdi: 72.81, life: 73.37, expectedSchool: 12.98, meanSchool: 8.48 },
  { year: 2021, hdi: 73.16, life: 73.46, expectedSchool: 13.08, meanSchool: 8.54 },
  { year: 2022, hdi: 73.77, life: 73.70, expectedSchool: 13.10, meanSchool: 8.69 },
  { year: 2023, hdi: 74.39, life: 73.93, expectedSchool: 13.15, meanSchool: 8.77 },
  { year: 2024, hdi: 75.02, life: 74.15, expectedSchool: 13.21, meanSchool: 8.85 },
];
export const HEALTH_EDU = [
  { label: 'HDI (UNDP, 0–1 scale)', value: '0.728', year: 2023, source: 'UNDP Human Development Report 2023–24', note: 'Rank 113 of 193 countries' },
  { label: 'HDI (BPS, 0–100 scale)', value: '75.02', year: 2024, source: 'BPS — Statistics Indonesia', note: 'Up 0.63 points on 2023' },
  { label: 'Life expectancy at birth', value: '74.15 years', year: 2024, source: 'BPS — Statistics Indonesia', note: 'Women 76.7, men 71.6 (World Bank, 2024)' },
  { label: 'Expected years of schooling', value: '13.21 years', year: 2024, source: 'BPS — Statistics Indonesia', note: 'Children entering school today' },
  { label: 'Mean years of schooling', value: '8.85 years', year: 2024, source: 'BPS — Statistics Indonesia', note: 'People aged 25 and over' },
  { label: 'Adult literacy rate', value: '96.0%', year: 2020, source: 'World Bank, World Development Indicators', note: 'Ages 15 and over' },
  { label: 'Government spending on education', value: '1.3% of GDP', year: 2023, source: 'UNESCO Institute for Statistics', note: 'Share of GDP' },
  { label: 'Physicians', value: '0.5 per 1,000 people', year: 2023, source: 'World Health Organization', note: 'Practising physicians' },
  { label: 'Hospital beds', value: '1.4 per 1,000 people', year: 2023, source: 'World Health Organization', note: 'Hospital beds available' },
];

// Provinces, mid-2024 population estimates. BPS, via the official
// provincial tables. Area in km², density per km².
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 50345200, area: 37045, density: 1359, hdi: 74.92 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41814500, area: 48037, density: 870, hdi: 75.35 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37892300, area: 34337, density: 1104, hdi: 73.67 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15588500, area: 72461, density: 215, hdi: 75.35 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 12431400, area: 9353, density: 1329, hdi: 75.90 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10684900, area: 661, density: 16165, hdi: 82.46 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9463000, area: 45330, density: 209, hdi: 74.45 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9282000, area: 33553, density: 277, hdi: 72.32 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 8841000, area: 91592, density: 97, hdi: 73.03 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6641000, area: 87024, density: 76, hdi: 74.97 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 5836200, area: 42120, density: 139, hdi: 75.70 },
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop: 5554800, area: 56835, density: 98, hdi: 73.91 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', pop: 3759500, area: 3171, density: 1186, hdi: 81.34 },
];
export const ISLAND_GROUPS = [
  { name: 'Java', pop: 156927800, provinces: 6, note: '55% of the national population on 7% of the land' },
  { name: 'Sumatra', pop: 61515800, provinces: 10, note: 'Second most populous island group' },
  { name: 'Sulawesi', pop: 19900000, provinces: 6, note: '2024 estimate, BPS' },
  { name: 'Kalimantan', pop: 16900000, provinces: 5, note: '2024 estimate, BPS' },
  { name: 'Papua', pop: 6000000, provinces: 6, note: '2024 estimate, BPS' },
  { name: 'Bali & Nusa Tenggara', pop: 15000000, provinces: 3, note: '2024 estimate, BPS' },
  { name: 'Maluku', pop: 3200000, provinces: 2, note: '2024 estimate, BPS' },
];

export const SOURCES = [
  { publisher: 'BPS — Statistics Indonesia', what: 'Population, poverty, unemployment, inflation, HDI and provincial figures', site: 'bps.go.id', accessed: 'November 2026' },
  { publisher: 'World Bank — World Development Indicators', what: 'GDP, GDP per capita, growth, literacy, urban share, fertility', site: 'data.worldbank.org', accessed: 'November 2026' },
  { publisher: 'United Nations — World Population Prospects 2024', what: 'Population estimates, median age, dependency ratio, age structure', site: 'population.un.org', accessed: 'November 2026' },
  { publisher: 'UNDP — Human Development Report 2023–24', what: 'HDI on the 0–1 scale and world ranking', site: 'hdr.undp.org', accessed: 'November 2026' },
  { publisher: 'World Health Organization', what: 'Physicians and hospital beds per 1,000 people', site: 'who.int', accessed: 'November 2026' },
  { publisher: 'UNESCO Institute for Statistics', what: 'Government expenditure on education', site: 'uis.unesco.org', accessed: 'November 2026' },
];

export const METHODS = [
  { title: 'Two publishers, two scales', text: 'BPS publishes the Human Development Index on a 0–100 scale (75.02 in 2024); UNDP publishes it on a 0–1 scale (0.728 in 2023). Both are shown, each labelled with its scale, so the two numbers never look like a contradiction.' },
  { title: 'Estimates, not counts', text: 'Between censuses, population figures are mid-year estimates. BPS put the mid-2025 population at 284.44 million; the UN series used for the ten-year chart puts mid-2024 at 283.49 million. The civil registry counts registered residents and is higher still (about 290 million in mid-2026) because it counts registrations, not residents present.' },
  { title: 'When a figure was measured', text: 'Poverty is measured in March and September each year; the 2024 value shown is September. Unemployment is measured in February and August; the 2024 value shown is August. Inflation is the December year-on-year change in the consumer price index.' },
  { title: 'Rounding', text: 'Provincial populations are shown to the nearest hundred people as published. Shares in the sector chart are rounded to one decimal place and may not add to exactly 100%.' },
  { title: 'No live data', text: 'This site works with no network connection. Every figure on it was fixed at build time from the publications listed above, and the date it was last checked is printed on the overview page.' },
];
