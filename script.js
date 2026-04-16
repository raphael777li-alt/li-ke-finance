const appToday = new Date();
appToday.setHours(12, 0, 0, 0);

const appTodayDateString = [
  appToday.getFullYear(),
  String(appToday.getMonth() + 1).padStart(2, "0"),
  String(appToday.getDate()).padStart(2, "0"),
].join("-");

const featuredPick = {
  ticker: "TDY",
  sentiment: "Today’s Pick",
  company: "Teledyne",
  link: "teledyne.html",
  summary:
    "Teledyne stands out as the cleaner defense-exposure idea: it has direct government revenue, lower leverage, diversified end markets, and margin upside tied to imaging, marine instrumentation, and mission-critical defense electronics.",
  focus: "Defense mix, pricing power in specialized systems, and margin expansion from higher-value imaging and instrumentation",
  catalyst: "More spending in drones, naval systems, space, and critical sensing can drive backlog, mix, and earnings re-rating",
  risk: "Growth depends on sustaining technical leadership and converting defense and energy demand into faster earnings growth",
};

const archiveEntries = [
  {
    ticker: "TDG",
    date: "Apr 14",
    company: "TransDigm",
    link: "transdigm.html",
    summary:
      "A dominant aerospace components compounder with proprietary parts, deep aftermarket lock-in, and stronger near-term sales growth, but with materially higher leverage and less direct defense exposure than Teledyne.",
  },
];

const calendarEntries = [
  {
    type: "macro",
    date: "2026-04-03",
    timeLabel: "08:30 ET",
    tag: "Macro",
    impact: "High impact",
    title: "U.S. Nonfarm Payrolls",
    description:
      "Trading Economics shows the March 2026 payroll release on Friday, April 3, 2026.",
  },
  {
    type: "macro",
    date: "2026-04-09",
    timeLabel: "08:30 ET",
    tag: "Macro",
    impact: "High impact",
    title: "U.S. PCE Price Index",
    description:
      "Trading Economics shows the February 2026 PCE release on Thursday, April 9, 2026.",
  },
  {
    type: "macro",
    date: "2026-04-09",
    timeLabel: "08:30 ET",
    tag: "Macro",
    impact: "Medium impact",
    title: "U.S. GDP Growth Rate",
    description:
      "Trading Economics shows a scheduled GDP Growth Rate release on Thursday, April 9, 2026.",
  },
  {
    type: "macro",
    date: "2026-04-14",
    timeLabel: "08:30 ET",
    tag: "Macro",
    impact: "High impact",
    title: "U.S. Core PPI",
    description:
      "Trading Economics shows a March 2026 Core PPI release on Tuesday, April 14, 2026.",
  },
  {
    type: "macro",
    date: "2026-04-15",
    timeLabel: "08:30 ET",
    tag: "Macro",
    impact: "High impact",
    title: "U.S. Retail Sales",
    description:
      "A key consumer-demand release that can shift growth, rates, and retail expectations.",
  },
  {
    type: "earnings",
    date: "2026-04-14",
    timeLabel: "08:30 ET",
    tag: "Earnings",
    impact: "Estimated",
    title: "JPMorgan Chase (JPM)",
    description:
      "Q1 2026 earnings date is estimated for Tuesday, April 14, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-04-14",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "Wells Fargo (WFC)",
    description:
      "Q1 2026 earnings date is estimated for Tuesday, April 14, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-04-15",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Confirmed",
    title: "ASML Holding (ASML)",
    description:
      "Q1 2026 results scheduled for Wednesday, April 15, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-16",
    timeLabel: "02:00 ET",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Taiwan Semiconductor (TSM)",
    description:
      "Q1 2026 earnings conference scheduled for Thursday, April 16, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-15",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "Bank of America (BAC)",
    description:
      "Q1 2026 earnings date is estimated for Wednesday, April 15, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-04-16",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Netflix (NFLX)",
    description:
      "Q1 2026 financial results scheduled for Thursday, April 16, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-16",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "PepsiCo (PEP)",
    description:
      "Trading Economics lists PepsiCo on Thursday, April 16, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-04-22",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Lam Research (LRCX)",
    description:
      "March-quarter financial conference call scheduled for Wednesday, April 22, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-23",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Estimated",
    title: "Alphabet (GOOG)",
    description:
      "Q1 2026 earnings date is currently estimated for Thursday, April 23, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-23",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Estimated",
    title: "Alphabet (GOOGL)",
    description:
      "Q1 2026 earnings date is currently estimated for Thursday, April 23, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-23",
    timeLabel: "Estimated",
    tag: "Earnings",
    impact: "Estimated",
    title: "American Express (AXP)",
    description:
      "Q1 2026 earnings date is estimated for Thursday, April 23, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-24",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Charter Communications (CHTR)",
    description:
      "First-quarter 2026 results webcast scheduled for Friday, April 24, 2026.",
  },
  {
    type: "earnings",
    date: "2026-04-28",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Estimated",
    title: "Tesla (TSLA)",
    description:
      "Q1 2026 earnings date is estimated for Tuesday, April 28, 2026 after market close.",
  },
  {
    type: "earnings",
    date: "2026-04-28",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Spotify (SPOT)",
    description:
      "First-quarter 2026 results scheduled for Tuesday, April 28, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-04-28",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Visa (V)",
    description:
      "Fiscal Q2 2026 results scheduled for Tuesday, April 28, 2026 after market close.",
  },
  {
    type: "earnings",
    date: "2026-04-29",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Meta Platforms (META)",
    description:
      "First-quarter 2026 results scheduled for Wednesday, April 29, 2026 after market close.",
  },
  {
    type: "earnings",
    date: "2026-04-29",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Microsoft (MSFT)",
    description:
      "FY26 Q3 financial results scheduled for Wednesday, April 29, 2026 after the close.",
  },
  {
    type: "earnings",
    date: "2026-04-30",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "Eli Lilly (LLY)",
    description:
      "Q1 2026 earnings date is estimated for Thursday, April 30, 2026 before market open.",
  },
  {
    type: "macro",
    date: "2026-05-01",
    timeLabel: "10:00 ET",
    tag: "Macro",
    impact: "Medium impact",
    title: "ISM Manufacturing PMI",
    description:
      "A closely watched manufacturing and demand read that often affects cyclical sectors.",
  },
  {
    type: "earnings",
    date: "2026-05-01",
    timeLabel: "Estimated",
    tag: "Earnings",
    impact: "Estimated",
    title: "Exxon Mobil (XOM)",
    description:
      "Q1 2026 earnings date is estimated for Friday, May 1, 2026.",
  },
  {
    type: "earnings",
    date: "2026-05-04",
    timeLabel: "Estimated",
    tag: "Earnings",
    impact: "Estimated",
    title: "Berkshire Hathaway (BRK.B)",
    description:
      "Q1 2026 results are currently estimated for Monday, May 4, 2026.",
  },
  {
    type: "earnings",
    date: "2026-05-05",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "Advanced Micro Devices (AMD)",
    description:
      "Q1 2026 earnings date is estimated for Tuesday, May 5, 2026.",
  },
  {
    type: "earnings",
    date: "2026-05-05",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Shopify (SHOP)",
    description:
      "First-quarter 2026 financial results scheduled for Tuesday, May 5, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-05-05",
    timeLabel: "Estimated",
    tag: "Earnings",
    impact: "Estimated",
    title: "TransDigm Group (TDG)",
    description:
      "Next earnings date is estimated for Tuesday, May 5, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-05-06",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Uber (UBER)",
    description:
      "First-quarter 2026 results conference call scheduled for Wednesday, May 6, 2026.",
  },
  {
    type: "earnings",
    date: "2026-05-07",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Estimated",
    title: "Amazon (AMZN)",
    description:
      "Q1 2026 earnings date is estimated for Thursday, May 7, 2026 after market close.",
  },
  {
    type: "earnings",
    date: "2026-05-07",
    timeLabel: "Estimated",
    tag: "Earnings",
    impact: "Estimated",
    title: "Apple (AAPL)",
    description:
      "Q2 2026 earnings date is estimated for Thursday, May 7, 2026.",
  },
  {
    type: "earnings",
    date: "2026-05-14",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "Toast (TOST)",
    description:
      "Next earnings date is estimated for Thursday, May 14, 2026 before market open.",
  },
  {
    type: "earnings",
    date: "2026-05-27",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Estimated",
    title: "NVIDIA (NVDA)",
    description:
      "Next earnings date is estimated for Wednesday, May 27, 2026 after market close.",
  },
  {
    type: "earnings",
    date: "2026-05-28",
    timeLabel: "After close",
    tag: "Earnings",
    impact: "Confirmed",
    title: "Costco (COST)",
    description:
      "Q3 2026 earnings results scheduled for Thursday, May 28, 2026.",
  },
  {
    type: "earnings",
    date: "2026-05-28",
    timeLabel: "Before open",
    tag: "Earnings",
    impact: "Estimated",
    title: "lululemon (LULU)",
    description:
      "Next earnings date is estimated for Thursday, May 28, 2026 before market open.",
  },
];

const watchlistUniverse = [
  ["TSM", "Taiwan Semiconductor"],
  ["NVDA", "NVIDIA"],
  ["GOOG", "Alphabet"],
  ["AAPL", "Apple"],
  ["MSFT", "Microsoft"],
  ["AMZN", "Amazon"],
  ["AVGO", "Broadcom"],
  ["META", "Meta Platforms"],
  ["TSLA", "Tesla"],
  ["BRK.B", "Berkshire Hathaway"],
  ["WMT", "Walmart"],
  ["JPM", "JPMorgan Chase"],
  ["LLY", "Eli Lilly"],
  ["XOM", "Exxon Mobil"],
  ["V", "Visa"],
  ["JNJ", "Johnson & Johnson"],
  ["MU", "Micron Technology"],
  ["ORCL", "Oracle"],
  ["MA", "Mastercard"],
  ["NFLX", "Netflix"],
  ["COST", "Costco"],
  ["AMD", "AMD"],
  ["BAC", "Bank of America"],
  ["CVX", "Chevron"],
  ["ABBV", "AbbVie"],
  ["CAT", "Caterpillar"],
  ["LRCX", "Lam Research"],
  ["HD", "Home Depot"],
  ["PG", "Procter & Gamble"],
  ["GE", "General Electric"],
  ["KO", "Coca-Cola"],
  ["CSCO", "Cisco"],
  ["PLTR", "Palantir"],
  ["INTC", "Intel"],
  ["AMAT", "Applied Materials"],
  ["MRK", "Merck"],
  ["MS", "Morgan Stanley"],
  ["UNH", "UnitedHealth"],
  ["RTX", "RTX"],
  ["GS", "Goldman Sachs"],
  ["GEV", "GE Vernova"],
  ["WFC", "Wells Fargo"],
  ["PM", "Philip Morris International"],
  ["KLAC", "KLA"],
  ["C", "Citigroup"],
  ["IBM", "IBM"],
  ["AXP", "American Express"],
  ["MCD", "McDonald's"],
  ["PEP", "PepsiCo"],
  ["TMUS", "T-Mobile US"],
  ["TXN", "Texas Instruments"],
  ["TMO", "Thermo Fisher Scientific"],
  ["ANET", "Arista Networks"],
  ["VZ", "Verizon"],
  ["NEE", "NextEra Energy"],
  ["AMGN", "Amgen"],
  ["APH", "Amphenol"],
  ["DIS", "Walt Disney"],
  ["T", "AT&T"],
  ["TJX", "TJX Companies"],
  ["BA", "Boeing"],
  ["ABT", "Abbott Laboratories"],
  ["GILD", "Gilead Sciences"],
  ["SCHW", "Charles Schwab"],
  ["ADI", "Analog Devices"],
  ["ISRG", "Intuitive Surgical"],
  ["BLK", "BlackRock"],
  ["DE", "Deere & Company"],
  ["CRM", "Salesforce"],
  ["SCCO", "Southern Copper"],
  ["BX", "Blackstone"],
  ["PFE", "Pfizer"],
  ["UBER", "Uber"],
  ["UNP", "Union Pacific"],
  ["WELL", "Welltower"],
  ["GLW", "Corning"],
  ["HON", "Honeywell"],
  ["APP", "AppLovin"],
  ["COP", "ConocoPhillips"],
  ["BKNG", "Booking Holdings"],
  ["QCOM", "QUALCOMM"],
  ["LMT", "Lockheed Martin"],
  ["DHR", "Danaher"],
  ["SNDK", "SanDisk"],
  ["LOW", "Lowe's"],
  ["SYK", "Stryker"],
  ["PANW", "Palo Alto Networks"],
  ["IBKR", "Interactive Brokers"],
  ["NEM", "Newmont"],
  ["PLD", "Prologis"],
  ["SPGI", "S&P Global"],
  ["WDC", "Western Digital"],
  ["PH", "Parker-Hannifin"],
  ["COF", "Capital One"],
  ["DELL", "Dell"],
  ["VRT", "Vertiv"],
  ["BMY", "Bristol-Myers Squibb"],
  ["MRVL", "Marvell Technology"],
  ["PGR", "Progressive"],
  ["VRTX", "Vertex Pharmaceuticals"],
  ["SBUX", "Starbucks"],
].map(([ticker, company]) => ({ ticker, company }));

const currentNasdaq100Tickers = new Set([
  "AAPL", "ABNB", "ADBE", "ADI", "ADP", "ADSK", "AEP", "ALNY", "AMAT", "AMD",
  "AMGN", "AMZN", "APP", "ARM", "ASML", "AVGO", "AXON", "BKNG", "BKR", "CCEP",
  "CDNS", "CEG", "CHTR", "CMCSA", "COST", "CPRT", "CRWD", "CSCO", "CSGP", "CSX",
  "CTAS", "CTSH", "DASH", "DDOG", "DXCM", "EA", "EXC", "FANG", "FAST", "FER",
  "FTNT", "GEHC", "GILD", "GOOG", "GOOGL", "HON", "IDXX", "INSM", "INTC", "INTU",
  "ISRG", "KDP", "KHC", "KLAC", "LIN", "LRCX", "MAR", "MCHP", "MDLZ", "MELI",
  "META", "MNST", "MPWR", "MRVL", "MSFT", "MSTR", "MU", "NFLX", "NVDA", "NXPI",
  "ODFL", "ORLY", "PANW", "PAYX", "PCAR", "PDD", "PEP", "PLTR", "PYPL", "QCOM",
  "REGN", "ROP", "ROST", "SBUX", "SHOP", "SNPS", "STX", "TEAM", "TMUS", "TRI",
  "TSLA", "TTWO", "TXN", "VRSK", "VRTX", "WBD", "WDAY", "WDC", "WMT", "XEL", "ZS",
]);

const datedCalendarTickers = new Set(
  calendarEntries
    .filter((entry) => entry.type === "earnings")
    .map((entry) => {
      const match = entry.title.match(/\(([^)]+)\)/);
      return match ? match[1] : null;
    })
    .filter(Boolean),
);

const activeWatchlistUniverse = watchlistUniverse.filter(
  (entry) =>
    currentNasdaq100Tickers.has(entry.ticker) && datedCalendarTickers.has(entry.ticker),
);

const homeWatchlistEntries = [
  {
    ticker: "AAPL",
    company: "Apple",
    note: "Large-cap consumer hardware with a closely watched May earnings window.",
  },
  {
    ticker: "NVDA",
    company: "NVIDIA",
    note: "Lead AI infrastructure name and a major signal for hyperscaler spending appetite.",
  },
  {
    ticker: "GOOG",
    company: "Alphabet",
    note: "Search durability, cloud growth, and AI monetization remain central to the thesis.",
  },
  {
    ticker: "AMZN",
    company: "Amazon",
    note: "Cloud demand, fulfillment efficiency, and advertising trends all matter into earnings.",
  },
  {
    ticker: "META",
    company: "Meta Platforms",
    note: "Ad trends, engagement, and AI capex commentary remain high-value items to watch.",
  },
  {
    ticker: "MSFT",
    company: "Microsoft",
    note: "Software and AI bellwether with a confirmed late-April report date.",
  },
];

let spreadsheetWatchlist = [
  {
    "ticker": "GOOGL",
    "price": 337.12,
    "pe": 31.1859,
    "changePct": 0.012646,
    "high": 349.0,
    "dipPct": 0.03404011461318046,
    "beta": 1.1376,
    "low": 146.1,
    "increasePct": 1.307460643394935
  },
  {
    "ticker": "UNH",
    "price": 314.05,
    "pe": 23.8029,
    "changePct": -0.00044560000000000004,
    "high": 594.81,
    "dipPct": 0.4720162741043358,
    "beta": 0.4572,
    "low": 234.6,
    "increasePct": 0.3386615515771527
  },
  {
    "ticker": "UBER",
    "price": 77.28,
    "pe": 16.3205,
    "changePct": 0.059937,
    "high": 101.99,
    "dipPct": 0.24227865477007549,
    "beta": 1.194,
    "low": 68.46,
    "increasePct": 0.128834355828221
  },
  {
    "ticker": "SPOT",
    "price": 531.17,
    "pe": 43.3038,
    "changePct": 0.038740000000000004,
    "high": 785.0,
    "dipPct": 0.32335031847133766,
    "beta": 1.727,
    "low": 405.0,
    "increasePct": 0.31153086419753073
  },
  {
    "ticker": "ASML",
    "price": 1481.77,
    "pe": 51.0497,
    "changePct": -0.02406,
    "high": 1547.22,
    "dipPct": 0.042301676555370316,
    "beta": 1.9084,
    "low": 614.062,
    "increasePct": 1.413062524631063
  },
  {
    "ticker": "TSM",
    "price": 375.1,
    "pe": 35.4807,
    "changePct": -0.012608999999999999,
    "high": 390.205,
    "dipPct": 0.0387104214451377,
    "beta": 1.3987,
    "low": 145.84,
    "increasePct": 1.571996708721887
  },
  {
    "ticker": "RL",
    "price": 369.36,
    "pe": 25.1431,
    "changePct": -0.009759,
    "high": 389.15,
    "dipPct": 0.05085442631376069,
    "beta": 1.4685,
    "low": 198.01,
    "increasePct": 0.8653603353365993
  },
  {
    "ticker": "AMAT",
    "price": 394.26,
    "pe": 40.3961,
    "changePct": -0.0034879999999999998,
    "high": 407.29,
    "dipPct": 0.03199194677011474,
    "beta": 1.6937,
    "low": 132.8,
    "increasePct": 1.9688253012048191
  },
  {
    "ticker": "LRCX",
    "price": 265.16,
    "pe": 54.3443,
    "changePct": -0.026614,
    "high": 273.5,
    "dipPct": 0.03049360146252278,
    "beta": 1.8852,
    "low": 61.14,
    "increasePct": 3.336931632319268
  },
  {
    "ticker": "HII",
    "price": 398.13,
    "pe": 25.8943,
    "changePct": 0.0001507,
    "high": 460.0,
    "dipPct": 0.13450000000000006,
    "beta": 0.3625,
    "low": 211.49,
    "increasePct": 0.8825003546266963
  },
  {
    "ticker": "XNYS:CAT",
    "price": 770.17,
    "pe": 40.9087,
    "changePct": -0.030318,
    "high": 798.54,
    "dipPct": 0.0355273373907381,
    "beta": 1.5628,
    "low": 282.4563,
    "increasePct": 1.7266872787047056
  },
  {
    "ticker": "SHOP",
    "price": 127.41,
    "pe": 136.4644,
    "changePct": 0.08305,
    "high": 182.19,
    "dipPct": 0.3006751193808661,
    "beta": 2.755,
    "low": 80.35,
    "increasePct": 0.585687616677038
  },
  {
    "ticker": "NVDA",
    "price": 198.87,
    "pe": 40.5712,
    "changePct": 0.01201,
    "high": 212.1899,
    "dipPct": 0.06277348733375143,
    "beta": 2.3148,
    "low": 95.04,
    "increasePct": 1.0924873737373737
  },
  {
    "ticker": "JPM",
    "price": 305.93,
    "pe": 15.2883,
    "changePct": -0.016682,
    "high": 337.25,
    "dipPct": 0.09286879169755369,
    "beta": 1.0526,
    "low": 226.336,
    "increasePct": 0.3516630142796551
  },
  {
    "ticker": "RTX",
    "price": 198.39,
    "pe": 39.9727,
    "changePct": -0.021793999999999997,
    "high": 214.5,
    "dipPct": 0.07510489510489515,
    "beta": 0.4174,
    "low": 112.63,
    "increasePct": 0.7614312350173134
  },
  {
    "ticker": "LMT",
    "price": 611.1,
    "pe": 28.4417,
    "changePct": -0.0007849,
    "high": 692.0,
    "dipPct": 0.116907514450867,
    "beta": 0.2306,
    "low": 410.11,
    "increasePct": 0.4900880251639803
  },
  {
    "ticker": "BRK.B",
    "price": 474.09,
    "pe": 15.2735,
    "changePct": -0.0072250000000000005,
    "high": 542.07,
    "dipPct": 0.12540815761801993,
    "beta": 0.662,
    "low": 455.185,
    "increasePct": 0.04153256368289804
  },
  {
    "ticker": "AMZN",
    "price": 248.5,
    "pe": 34.6475,
    "changePct": -0.002088,
    "high": 258.6,
    "dipPct": 0.03905645784996137,
    "beta": 1.4172,
    "low": 165.285,
    "increasePct": 0.5034637141906404
  },
  {
    "ticker": "AXP",
    "price": 329.06,
    "pe": 21.3968,
    "changePct": 0.006423,
    "high": 387.49,
    "dipPct": 0.15079098815453307,
    "beta": 1.126,
    "low": 239.27,
    "increasePct": 0.37526643540769844
  },
  {
    "ticker": "BKNG",
    "price": 185.69,
    "pe": 27.944,
    "changePct": 0.025232,
    "high": 233.5765,
    "dipPct": 0.20501420305552998,
    "beta": 1.1969,
    "low": 150.618,
    "increasePct": 0.2328539749565126
  },
  {
    "ticker": "MSFT",
    "price": 411.22,
    "pe": 25.7295,
    "changePct": 0.046069000000000006,
    "high": 555.45,
    "dipPct": 0.2596633360338464,
    "beta": 1.0972,
    "low": 355.67,
    "increasePct": 0.156184103241769
  },
  {
    "ticker": "PM",
    "price": 157.19,
    "pe": 21.6421,
    "changePct": -0.014296999999999999,
    "high": 191.3,
    "dipPct": 0.17830632514375333,
    "beta": 0.3995,
    "low": 142.11,
    "increasePct": 0.10611498135247333
  },
  {
    "ticker": "META",
    "price": 671.58,
    "pe": 22.9753,
    "changePct": 0.013721,
    "high": 796.25,
    "dipPct": 0.15657142857142847,
    "beta": 1.3305,
    "low": 479.8,
    "increasePct": 0.399708211754898
  },
  {
    "ticker": "FICO",
    "price": 1030.81,
    "pe": 38.1604,
    "changePct": 0.02336,
    "high": 2217.6,
    "dipPct": 0.5351686507936508,
    "beta": 1.3005,
    "low": 909.0,
    "increasePct": 0.13400440044004402
  },
  {
    "ticker": "V",
    "price": 315.91,
    "pe": 29.6435,
    "changePct": 0.014581,
    "high": 375.51,
    "dipPct": 0.15871747756384647,
    "beta": 0.7646,
    "low": 293.89,
    "increasePct": 0.07492599271836409
  },
  {
    "ticker": "MA",
    "price": 519.96,
    "pe": 31.464,
    "changePct": 0.013250999999999999,
    "high": 601.77,
    "dipPct": 0.13594895059574252,
    "beta": 0.8056,
    "low": 480.5,
    "increasePct": 0.08212278876170664
  },
  {
    "ticker": "NFLX",
    "price": 107.71,
    "pe": 42.6207,
    "changePct": 0.013455,
    "high": 134.115,
    "dipPct": 0.19688327181896148,
    "beta": 1.7033,
    "low": 75.01,
    "increasePct": 0.43594187441674426
  },
  {
    "ticker": "ACLS",
    "price": 117.88,
    "pe": 31.052,
    "changePct": 0.042632,
    "high": 120.985,
    "dipPct": 0.02566433855436623,
    "beta": 1.7282,
    "low": 43.0,
    "increasePct": 1.7413953488372091
  },
  {
    "ticker": "CMG",
    "price": 35.25,
    "pe": 30.8167,
    "changePct": 0.00945,
    "high": 58.42,
    "dipPct": 0.3966107497432386,
    "beta": 1.0764,
    "low": 29.75,
    "increasePct": 0.18487394957983194
  },
  {
    "ticker": "TOST",
    "price": 28.16,
    "pe": 50.0107,
    "changePct": 0.039114,
    "high": 49.66,
    "dipPct": 0.4329440193314539,
    "beta": 1.8558,
    "low": 24.35,
    "increasePct": 0.15646817248459954
  },
  {
    "ticker": "LULU",
    "price": 162.74,
    "pe": 11.3205,
    "changePct": 0.013325,
    "high": 340.25,
    "dipPct": 0.5217046289493019,
    "beta": 1.0473,
    "low": 143.96,
    "increasePct": 0.13045290358432893
  },
  {
    "ticker": "FTNT",
    "price": 79.64,
    "pe": 32.8181,
    "changePct": 0.011944,
    "high": 109.33,
    "dipPct": 0.2715631574133358,
    "beta": 0.9248,
    "low": 70.12,
    "increasePct": 0.13576725613234442
  },
  {
    "ticker": "CELH",
    "price": 35.28,
    "pe": 143.906,
    "changePct": 0.022312,
    "high": 66.74,
    "dipPct": 0.4713814803715912,
    "beta": 1.0199,
    "low": 32.36,
    "increasePct": 0.09023485784919649
  },
  {
    "ticker": "ANF",
    "price": 91.45,
    "pe": 8.7792,
    "changePct": 0.002082,
    "high": 133.11,
    "dipPct": 0.3129742318383293,
    "beta": 1.0742,
    "low": 65.45,
    "increasePct": 0.3972498090145149
  },
  {
    "ticker": "RH",
    "price": 129.52,
    "pe": 23.3485,
    "changePct": -0.00918,
    "high": 257.0,
    "dipPct": 0.49603112840466923,
    "beta": 1.9899,
    "low": 106.3037,
    "increasePct": 0.21839597304703418
  },
  {
    "ticker": "NKE",
    "price": 45.44,
    "pe": 26.6446,
    "changePct": 0.028054000000000003,
    "high": 80.165,
    "dipPct": 0.43316908875444404,
    "beta": 1.2231,
    "low": 42.09,
    "increasePct": 0.07959135186505084
  },
  {
    "ticker": "COST",
    "price": 984.75,
    "pe": 52.7502,
    "changePct": 0.010206999999999999,
    "high": 1067.08,
    "dipPct": 0.07715447763991445,
    "beta": 0.9395,
    "low": 844.06,
    "increasePct": 0.16668246333199077
  },
  {
    "ticker": "ADBE",
    "price": 244.66,
    "pe": 14.6539,
    "changePct": 0.037926,
    "high": 422.95,
    "dipPct": 0.4215391890294361,
    "beta": 1.4585,
    "low": 224.13,
    "increasePct": 0.09159862579752831
  },
  {
    "ticker": "DUOL",
    "price": 98.78,
    "pe": 11.6514,
    "changePct": 0.08003500000000001,
    "high": 544.93,
    "dipPct": 0.8187290110656414,
    "beta": 0.8144,
    "low": 87.89,
    "increasePct": 0.12390488110137676
  },
  {
    "ticker": "INTU",
    "price": 389.72,
    "pe": 25.3507,
    "changePct": 0.062486,
    "high": 813.7,
    "dipPct": 0.5210519847609685,
    "beta": 1.093,
    "low": 342.105,
    "increasePct": 0.1391824147557037
  },
  {
    "ticker": "TDG",
    "price": 1274.69,
    "pe": 40.9947,
    "changePct": -0.016883,
    "high": 1519.353,
    "dipPct": 0.16103104413523384,
    "beta": 1.0068,
    "low": 1123.61,
    "increasePct": 0.13445946547289545
  }
];

let spreadsheetAverageMap = {
  "GOOGL": { avg365: 249.86023999999986, aboveAvgPct: 0.34923427592961653 },
  "UNH": { avg365: 319.0924399999999, aboveAvgPct: -0.01580244270281017 },
  "UBER": { avg365: 85.98404000000005, aboveAvgPct: -0.10122855357808314 },
  "SPOT": { avg365: 616.3304799999999, aboveAvgPct: -0.13817340333387362 },
  "ASML": { avg365: 1008.6173800000003, aboveAvgPct: 0.4691101198355312 },
  "TSM": { avg365: 275.15912000000003, aboveAvgPct: 0.363211221201754 },
  "RL": { avg365: 317.31684000000007, aboveAvgPct: 0.1640100790112493 },
  "AMAT": { avg365: 238.14372000000003, aboveAvgPct: 0.6555548892912226 },
  "LRCX": { avg365: 148.04648000000006, aboveAvgPct: 0.7910591322400906 },
  "HII": { avg365: 310.71764000000013, aboveAvgPct: 0.28132409862536223 },
  "XNYS:CAT": { avg365: 520.47108, aboveAvgPct: 0.47975560909167125 },
  "SHOP": { avg365: 133.61924000000002, aboveAvgPct: -0.04646965511852952 },
  "NVDA": { avg365: 170.97619999999998, aboveAvgPct: 0.16314434406660117 },
  "JPM": { avg365: 294.7992, aboveAvgPct: 0.03775722593548436 },
  "RTX": { avg365: 168.1857600000001, aboveAvgPct: 0.17958856921061495 },
  "LMT": { avg365: 509.88251999999994, aboveAvgPct: 0.19851137473785152 },
  "BRK.B": { avg365: 493.45603999999975, aboveAvgPct: -0.03924572490793665 },
  "AMZN": { avg365: 220.4153999999999, aboveAvgPct: 0.12741668685581908 },
  "AXP": { avg365: 326.14908000000014, aboveAvgPct: 0.008925120990682656 },
  "BKNG": { avg365: 204.65678400000021, aboveAvgPct: -0.0926760580778021 },
  "MSFT": { avg365: 467.2860000000001, aboveAvgPct: -0.11998219505827279 },
  "PM": { avg365: 167.29404000000017, aboveAvgPct: -0.060396891604746705 },
  "META": { avg365: 671.8173400000001, aboveAvgPct: -0.00035328055093075683 },
  "FICO": { avg365: 1587.5573599999993, aboveAvgPct: -0.3506943270383627 },
  "V": { avg365: 338.46560000000005, aboveAvgPct: -0.06664074576559631 },
  "MA": { avg365: 553.3804000000002, aboveAvgPct: -0.060393176194892706 },
  "NFLX": { avg365: 108.41254200000004, aboveAvgPct: -0.006480264986315376 },
  "ACLS": { avg365: 79.96306000000004, aboveAvgPct: 0.4741807029395815 },
  "CMG": { avg365: 41.61128000000001, aboveAvgPct: -0.15287393226067558 },
  "TOST": { avg365: 36.97099999999997, aboveAvgPct: -0.2383219279976191 },
  "LULU": { avg365: 204.52006, aboveAvgPct: -0.20428343312631525 },
  "FTNT": { avg365: 87.89467999999997, aboveAvgPct: -0.09391558169390879 },
  "CELH": { avg365: 47.20594, aboveAvgPct: -0.2526364266869805 },
  "ANF": { avg365: 89.39799999999998, aboveAvgPct: 0.022953533636099532 },
  "RH": { avg365: 186.97336000000016, aboveAvgPct: -0.3072809944689452 },
  "NKE": { avg365: 64.67868000000001, aboveAvgPct: -0.2974501025685745 },
  "COST": { avg365: 959.9398599999995, aboveAvgPct: 0.0258455149471557 },
  "ADBE": { avg365: 335.84938000000005, aboveAvgPct: -0.27151867899830584 },
  "DUOL": { avg365: 274.6348399999998, aboveAvgPct: -0.6403224004645585 },
  "INTU": { avg365: 627.7671800000003, aboveAvgPct: -0.3791965996056056 },
  "TDG": { avg365: 1325.0333196000006, aboveAvgPct: -0.03799400275851039 },
};

const calendarState = {
  filter: "all",
  visibleMonth: new Date(appToday.getFullYear(), appToday.getMonth(), 1),
  selectedDate: appTodayDateString,
};

const watchlistState = {
  sort: "change-desc",
};

let watchlistWorkbookSignature = JSON.stringify({
  rows: spreadsheetWatchlist,
  averages: spreadsheetAverageMap,
});

async function loadSpreadsheetWatchlistFromWorkbook() {
  if (typeof XLSX === "undefined") {
    return false;
  }

  const response = await fetch("./watchlist.xlsx", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Unable to load workbook: ${response.status}`);
  }

  const workbookBuffer = await response.arrayBuffer();
  const workbook = XLSX.read(workbookBuffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[firstSheetName];

  if (!sheet) {
    throw new Error("Workbook is missing its first worksheet.");
  }

  const rows = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    range: 2,
    raw: true,
    defval: null,
  });

  const nextWatchlist = [];
  const nextAverageMap = {};
  const seenTickers = new Set();

  rows.slice(1).forEach((row) => {
    const ticker = String(row[2] || "").trim();
    if (!ticker || seenTickers.has(ticker)) {
      return;
    }

    const price = Number(row[10]);
    const pe = Number(row[11]);
    const changePct = Number(row[12]);
    const high = Number(row[13]);
    const dipPct = Number(row[14]);
    const beta = Number(row[15]);
    const low = Number(row[16]);
    const increasePct = Number(row[17]);
    const avg365 = Number(row[18]);
    const aboveAvgPct = Number(row[19]);

    if (
      [price, pe, changePct, high, dipPct, beta, low, increasePct].some((value) => Number.isNaN(value))
    ) {
      return;
    }

    seenTickers.add(ticker);
    nextWatchlist.push({
      ticker,
      price,
      pe,
      changePct,
      high,
      dipPct,
      beta,
      low,
      increasePct,
    });

    if (!Number.isNaN(avg365) && !Number.isNaN(aboveAvgPct)) {
      nextAverageMap[ticker] = { avg365, aboveAvgPct };
    }
  });

  if (nextWatchlist.length) {
    const nextSignature = JSON.stringify({
      rows: nextWatchlist,
      averages: nextAverageMap,
    });

    if (nextSignature !== watchlistWorkbookSignature) {
      spreadsheetWatchlist = nextWatchlist;
      spreadsheetAverageMap = nextAverageMap;
      watchlistWorkbookSignature = nextSignature;
      return true;
    }
  }

  return false;
}

function populateFeaturedPick(targetId) {
  const mount = document.querySelector(targetId);
  const template = document.querySelector("#featured-pick-template");

  if (!mount || !template) {
    return;
  }

  const node = template.content.cloneNode(true);
  node.querySelector(".ticker").textContent = featuredPick.ticker;
  node.querySelector(".sentiment").textContent = featuredPick.sentiment;
  node.querySelector(".company-name").textContent = featuredPick.company;
  node.querySelector(".feature-summary").textContent = featuredPick.summary;
  node.querySelector(".focus").textContent = featuredPick.focus;
  node.querySelector(".catalyst").textContent = featuredPick.catalyst;
  node.querySelector(".risk").textContent = featuredPick.risk;
  const noteLink = node.querySelector(".note-link");
  if (noteLink && featuredPick.link) {
    noteLink.href = featuredPick.link;
  }
  mount.appendChild(node);
}

function renderEventList(targetId, entries) {
  const mount = document.querySelector(targetId);
  const template = document.querySelector("#calendar-item-template");

  if (!mount || !template) {
    return;
  }

  mount.innerHTML = "";

  if (!entries.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "calendar-empty";
    emptyState.textContent = "No events for the selected filters on this date.";
    mount.appendChild(emptyState);
    return;
  }

  entries.forEach((entry) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".calendar-time").textContent = entry.timeLabel;
    node.querySelector(".calendar-tag").textContent = entry.tag;
    node.querySelector(".calendar-impact").textContent = entry.impact;
    node.querySelector(".calendar-title").textContent = entry.title;
    node.querySelector(".calendar-description").textContent = entry.description;
    mount.appendChild(node);
  });
}

function renderHomeEvents() {
  const upcoming = getFilteredCalendarEntries("all")
    .filter((entry) => new Date(`${entry.date}T00:00:00`) >= startOfDay(appToday))
    .slice(0, 3);

  renderEventList("#home-events", upcoming);
}

function renderWatchlist() {
  renderSpreadsheetWatchlist("#watchlist", 2, "change-desc");
}

function getMetricBarColor(direction, magnitude) {
  const intensity = Math.max(0, Math.min(magnitude, 1));

  if (direction === "flat") {
    return `hsl(24 8% ${58 - intensity * 8}%)`;
  }

  if (direction === "positive") {
    const saturation = 26 + intensity * 54;
    const lightness = 34 + intensity * 24;
    return `hsl(148 ${saturation}% ${lightness}%)`;
  }

  const saturation = 24 + intensity * 58;
  const lightness = 36 + intensity * 24;
  return `hsl(4 ${saturation}% ${lightness}%)`;
}

function renderSpreadsheetWatchlist(targetId, limit = null, sortMode = null) {
  const mount = document.querySelector(targetId);
  const template = document.querySelector("#watchlist-item-template");

  if (!mount || !template) {
    return;
  }

  mount.innerHTML = "";

  let rows = [...spreadsheetWatchlist]
    .sort(compareWatchlistRows(sortMode || watchlistState.sort))
  if (limit !== null) {
    rows = rows.slice(0, limit);
  }

  rows
    .forEach((entry) => {
    const node = template.content.cloneNode(true);
    const averageData = spreadsheetAverageMap[entry.ticker];
    node.querySelector(".watchlist-ticker").textContent = entry.ticker;
    node.querySelector(".watchlist-name").textContent = entry.ticker;
    node.querySelector(".watchlist-price").textContent = formatCurrency(entry.price);
    node.querySelector(".dip-value").textContent = formatPercent(entry.dipPct);
    node.querySelector(".avg-value").textContent = averageData
      ? formatSignedPercent(averageData.aboveAvgPct)
      : "N/A";
    const changeValue = node.querySelector(".change-value");
    changeValue.textContent = formatSignedPercent(entry.changePct);
    const isFlat = Math.abs(entry.changePct) < 0.001;
    changeValue.classList.toggle("is-negative", entry.changePct < -0.001);
    changeValue.classList.toggle("is-positive", entry.changePct > 0.001);
    changeValue.classList.toggle("is-flat", isFlat);
    node.querySelector(".pe-value").textContent = formatNumber(entry.pe);
    node.querySelector(".beta-value").textContent = formatNumber(entry.beta);
    const dipFill = node.querySelector(".dip-fill");
    const dipMagnitude = Math.min(entry.dipPct, 1);
    dipFill.style.width = `${dipMagnitude * 100}%`;
    dipFill.style.backgroundColor = getMetricBarColor("negative", dipMagnitude);
    const avgFill = node.querySelector(".avg-fill");
    if (averageData) {
      const avgMagnitude = Math.min(Math.abs(averageData.aboveAvgPct), 1) * 50;
      avgFill.style.width = `${avgMagnitude}%`;
      avgFill.style.left = averageData.aboveAvgPct >= 0 ? "50%" : `${50 - avgMagnitude}%`;
      avgFill.classList.toggle("is-positive", averageData.aboveAvgPct > 0.001);
      avgFill.classList.toggle("is-negative", averageData.aboveAvgPct < -0.001);
      avgFill.classList.toggle("is-flat", Math.abs(averageData.aboveAvgPct) <= 0.001);
      avgFill.style.backgroundColor = getMetricBarColor(
        Math.abs(averageData.aboveAvgPct) <= 0.001
          ? "flat"
          : averageData.aboveAvgPct > 0
            ? "positive"
            : "negative",
        Math.min(Math.abs(averageData.aboveAvgPct), 1),
      );
    } else {
      avgFill.style.width = "0";
      avgFill.style.left = "50%";
    }
    mount.appendChild(node);
  });
}

function compareWatchlistRows(mode) {
  const comparators = {
    "dip-desc": (a, b) => b.dipPct - a.dipPct,
    "increase-desc": (a, b) => b.increasePct - a.increasePct,
    "change-desc": (a, b) => b.changePct - a.changePct,
    "change-asc": (a, b) => a.changePct - b.changePct,
    "price-desc": (a, b) => b.price - a.price,
    "pe-asc": (a, b) => a.pe - b.pe,
    "beta-desc": (a, b) => b.beta - a.beta,
    "ticker-asc": (a, b) => a.ticker.localeCompare(b.ticker),
  };

  return comparators[mode] || comparators["dip-desc"];
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPercent(value) {
  return `${(value * 100).toFixed(1)}%`;
}

function formatSignedPercent(value) {
  const pct = (value * 100).toFixed(2);
  return value >= 0 ? `+${pct}%` : `${pct}%`;
}

function formatNumber(value) {
  return Number(value).toFixed(2);
}

function renderArchive() {
  const mount = document.querySelector("#archive-grid");
  const template = document.querySelector("#archive-card-template");

  if (!mount || !template) {
    return;
  }

  archiveEntries.forEach((entry) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".ticker").textContent = entry.ticker;
    node.querySelector(".archive-date").textContent = entry.date;
    node.querySelector(".company-name").textContent = entry.company;
    node.querySelector(".research-summary").textContent = entry.summary;
    const noteLink = node.querySelector(".note-link");
    if (noteLink && entry.link) {
      noteLink.href = entry.link;
    }
    const archiveNoteLink = node.querySelector(".archive-note-link");
    if (archiveNoteLink && entry.link) {
      archiveNoteLink.href = entry.link;
    }
    mount.appendChild(node);
  });
}

function getFilteredCalendarEntries(filter) {
  return [...calendarEntries]
    .filter((entry) => filter === "all" || entry.type === filter)
    .sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) {
        return dateCompare;
      }

      return a.title.localeCompare(b.title);
    });
}

function formatMonthLabel(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatFullDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateString}T00:00:00`));
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getEventsForDate(dateString, filter = calendarState.filter) {
  return getFilteredCalendarEntries(filter).filter((entry) => entry.date === dateString);
}

function renderCalendarMonth() {
  const mount = document.querySelector("#month-grid");
  const template = document.querySelector("#calendar-day-template");
  const monthLabel = document.querySelector("#calendar-month-label");

  if (!mount || !template || !monthLabel) {
    return;
  }

  monthLabel.textContent = formatMonthLabel(calendarState.visibleMonth);
  mount.innerHTML = "";

  const year = calendarState.visibleMonth.getFullYear();
  const month = calendarState.visibleMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstGridDate = new Date(firstDay);
  firstGridDate.setDate(firstGridDate.getDate() - firstDay.getDay());

  for (let index = 0; index < 42; index += 1) {
    const cellDate = new Date(firstGridDate);
    cellDate.setDate(firstGridDate.getDate() + index);
    const cellDateString = cellDate.toISOString().slice(0, 10);
    const dayEvents = getEventsForDate(cellDateString);
    const node = template.content.cloneNode(true);
    const button = node.querySelector(".calendar-day");
    const number = node.querySelector(".calendar-day-number");
    const markers = node.querySelector(".calendar-day-markers");

    number.textContent = cellDate.getDate();

    if (cellDate.getMonth() !== month) {
      button.classList.add("is-outside-month");
    }

    if (cellDateString === calendarState.selectedDate) {
      button.classList.add("is-selected");
    }

    if (cellDateString === appTodayDateString) {
      button.classList.add("is-today");
    }

    if (dayEvents.length) {
      button.classList.add("has-events");
      dayEvents.slice(0, 3).forEach((entry) => {
        const marker = document.createElement("span");
        marker.className = `event-marker event-marker-${entry.type}`;
        marker.textContent = entry.type === "macro" ? entry.title : entry.title.split(" (")[0];
        markers.appendChild(marker);
      });
    }

    button.addEventListener("click", () => {
      if (cellDate.getMonth() !== month) {
        calendarState.visibleMonth = new Date(cellDate.getFullYear(), cellDate.getMonth(), 1);
      }

      calendarState.selectedDate = cellDateString;
      renderCalendarMonth();
      renderSelectedDay();
    });

    mount.appendChild(node);
  }

  renderWatchlistUniverse();
}

function renderSelectedDay() {
  const label = document.querySelector("#selected-date-label");
  if (label) {
    label.textContent = formatFullDate(calendarState.selectedDate);
  }

  renderEventList("#selected-day-events", getEventsForDate(calendarState.selectedDate));
}

function wireCalendarFilters() {
  const chipButtons = document.querySelectorAll(".filter-chip");

  chipButtons.forEach((button) => {
    button.addEventListener("click", () => {
      chipButtons.forEach((chip) => chip.classList.remove("is-active"));
      button.classList.add("is-active");
      calendarState.filter = button.dataset.filter;
      renderCalendarMonth();
      renderSelectedDay();
    });
  });
}

function wireMonthNavigation() {
  const prevButton = document.querySelector("#prev-month");
  const nextButton = document.querySelector("#next-month");

  if (!prevButton || !nextButton) {
    return;
  }

  prevButton.addEventListener("click", () => {
    calendarState.visibleMonth = new Date(
      calendarState.visibleMonth.getFullYear(),
      calendarState.visibleMonth.getMonth() - 1,
      1,
    );
    renderCalendarMonth();
  });

  nextButton.addEventListener("click", () => {
    calendarState.visibleMonth = new Date(
      calendarState.visibleMonth.getFullYear(),
      calendarState.visibleMonth.getMonth() + 1,
      1,
    );
    renderCalendarMonth();
  });
}

function parseCalendarTicker(title) {
  const match = title.match(/\(([^)]+)\)\s*$/);
  return match ? match[1] : null;
}

function parseCalendarCompany(title) {
  return title.replace(/\s*\([^)]+\)\s*$/, "").trim();
}

function getVisibleMonthWatchlistEntries() {
  const year = calendarState.visibleMonth.getFullYear();
  const month = calendarState.visibleMonth.getMonth();
  const seenTickers = new Set();

  return calendarEntries
    .filter((entry) => {
      if (entry.type !== "earnings") {
        return false;
      }

      const eventDate = new Date(`${entry.date}T00:00:00`);
      return eventDate.getFullYear() === year && eventDate.getMonth() === month;
    })
    .sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) {
        return dateCompare;
      }

      return a.title.localeCompare(b.title);
    })
    .map((entry) => ({
      ticker: parseCalendarTicker(entry.title),
      company: parseCalendarCompany(entry.title),
      date: entry.date,
    }))
    .filter((entry) => entry.ticker)
    .filter((entry) => {
      if (seenTickers.has(entry.ticker)) {
        return false;
      }

      seenTickers.add(entry.ticker);
      return true;
    });
}

function renderWatchlistUniverse() {
  const mount = document.querySelector("#watchlist-universe");
  const template = document.querySelector("#watchlist-chip-template");

  if (!mount || !template) {
    return;
  }

  mount.innerHTML = "";

  const visibleEntries = getVisibleMonthWatchlistEntries();

  if (!visibleEntries.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "calendar-empty";
    emptyState.textContent = "No dated earnings names are on the visible month.";
    mount.appendChild(emptyState);
    return;
  }

  visibleEntries.forEach((entry) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".watchlist-chip-ticker").textContent = entry.ticker;
    node.querySelector(".watchlist-chip-name").textContent = entry.company;
    node.querySelector(".watchlist-chip-date").textContent = formatFullDate(entry.date);
    mount.appendChild(node);
  });
}

function setTodayDate() {
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(appToday);

  const inlineDate = document.querySelector("#today-date-inline");
  if (inlineDate) {
    inlineDate.textContent = formatted;
  }
}

function initHomePage() {
  populateFeaturedPick("#featured-pick");
  renderHomeEvents();
  renderWatchlist();
  setTodayDate();
}

function initResearchPage() {
  populateFeaturedPick("#research-featured-pick");
  renderArchive();
}

function initCalendarPage() {
  renderCalendarMonth();
  renderSelectedDay();
  renderWatchlistUniverse();
  wireCalendarFilters();
  wireMonthNavigation();
}

function initWatchlistPage() {
  renderSpreadsheetWatchlist("#watchlist-page-grid");
  updateWatchlistCount();

  const sortSelect = document.querySelector("#watchlist-sort");
  if (sortSelect) {
    sortSelect.value = watchlistState.sort;
    sortSelect.addEventListener("change", () => {
      watchlistState.sort = sortSelect.value;
      renderSpreadsheetWatchlist("#watchlist-page-grid");
    });
  }
}

function updateWatchlistCount() {
  const count = document.querySelector("#watchlist-count");
  if (count) {
    count.textContent = String(new Set(spreadsheetWatchlist.map((entry) => entry.ticker)).size);
  }
}

function refreshWatchlistDrivenViews() {
  const page = document.body.dataset.page;

  if (page === "home") {
    renderWatchlist();
  }

  if (page === "watchlist") {
    renderSpreadsheetWatchlist("#watchlist-page-grid");
    updateWatchlistCount();
  }
}

function startWorkbookAutoRefresh() {
  if (!window.location.protocol.startsWith("http")) {
    return;
  }

  window.setInterval(async () => {
    if (document.hidden) {
      return;
    }

    try {
      const workbookChanged = await loadSpreadsheetWatchlistFromWorkbook();
      if (workbookChanged) {
        refreshWatchlistDrivenViews();
      }
    } catch (error) {
      console.warn("Workbook auto-refresh skipped.", error);
    }
  }, 10000);
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const themeToggle = document.querySelector("#theme-toggle");
  if (themeToggle) {
    themeToggle.textContent = theme === "light" ? "Dark Mode" : "Light Mode";
  }
}

function initThemeToggle() {
  const themeToggle = document.querySelector("#theme-toggle");
  const savedTheme = localStorage.getItem("li-finance-theme") || "dark";

  applyTheme(savedTheme);

  if (!themeToggle) {
    return;
  }

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("li-finance-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

initThemeToggle();

async function initApp() {
  const page = document.body.dataset.page;

  try {
    await loadSpreadsheetWatchlistFromWorkbook();
  } catch (error) {
    console.warn("Falling back to embedded watchlist data.", error);
  }

  if (page === "home") {
    initHomePage();
  }

  if (page === "research") {
    initResearchPage();
  }

  if (page === "calendar") {
    initCalendarPage();
  }

  if (page === "watchlist") {
    initWatchlistPage();
  }

  startWorkbookAutoRefresh();
}

initApp();
