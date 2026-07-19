export type MarketMoveDirection = "up" | "down" | "flat";

export type MarketItem = {
  name: string;
  level: string;
  change: string;
  direction: MarketMoveDirection;
  note?: string;
};

export type MarketSection = {
  title: string;
  description: string;
  items: MarketItem[];
};

export type BriefingPoint = {
  label: string;
  text: string;
};

export const briefingMeta = {
  title: "Atlas Morning Brief",
  question: "What happened overnight in global macro markets?",
  timestamp: "Sample snapshot - Not live data",
};

export const briefingPoints: BriefingPoint[] = [
  {
    label: "Risk",
    text: "Equity futures are firmer, led by Nasdaq, while Asian equities are mixed.",
  },
  {
    label: "Rates",
    text: "US yields are modestly higher across the curve, with the 10Y up 5bp.",
  },
  {
    label: "Macro",
    text: "Dollar is softer, gold is higher, and oil is lower before the US session.",
  },
];

// Static seed data keeps the first dashboard focused on product shape.
// Later, this file can be replaced by API/database-backed market data.
export const marketSections: MarketSection[] = [
  {
    title: "Global Equities",
    description: "Major index futures and overnight equity markets.",
    items: [
      { name: "S&P Futures", level: "5,842", change: "+0.4%", direction: "up" },
      {
        name: "Nasdaq Futures",
        level: "20,390",
        change: "+0.7%",
        direction: "up",
      },
      { name: "Euro Stoxx", level: "5,065", change: "+0.2%", direction: "up" },
      { name: "Nikkei", level: "40,118", change: "-0.3%", direction: "down" },
      { name: "Hang Seng", level: "18,236", change: "-0.6%", direction: "down" },
    ],
  },
  {
    title: "Rates",
    description: "Sovereign yields and overnight basis-point moves.",
    items: [
      { name: "US 2Y", level: "4.74%", change: "+3bp", direction: "up" },
      { name: "US 10Y", level: "4.28%", change: "+5bp", direction: "up" },
      { name: "US 30Y", level: "4.42%", change: "+4bp", direction: "up" },
      { name: "Germany 10Y", level: "2.51%", change: "+2bp", direction: "up" },
      { name: "UK 10Y", level: "4.13%", change: "-1bp", direction: "down" },
    ],
  },
  {
    title: "FX",
    description: "Dollar index and major currency pairs.",
    items: [
      { name: "DXY", level: "104.2", change: "-0.2%", direction: "down" },
      { name: "EURUSD", level: "1.0840", change: "+0.3%", direction: "up" },
      { name: "USDJPY", level: "156.4", change: "-0.1%", direction: "down" },
      { name: "GBPUSD", level: "1.2715", change: "+0.2%", direction: "up" },
    ],
  },
  {
    title: "Commodities",
    description: "Metals and energy contracts watched by macro desks.",
    items: [
      { name: "Gold", level: "$2,342", change: "+0.6%", direction: "up" },
      { name: "Silver", level: "$29.54", change: "+0.4%", direction: "up" },
      { name: "WTI", level: "$78.20", change: "-1.1%", direction: "down" },
      { name: "Brent", level: "$82.10", change: "-0.9%", direction: "down" },
      { name: "Copper", level: "$4.55", change: "+0.3%", direction: "up" },
    ],
  },
  {
    title: "Volatility",
    description: "Equity and rates volatility gauges.",
    items: [
      { name: "VIX", level: "15.8", change: "-0.4", direction: "down" },
      { name: "MOVE", level: "102.5", change: "+1.9", direction: "up" },
    ],
  },
];
