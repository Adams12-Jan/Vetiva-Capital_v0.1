export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  prevPrice: number;
  high: number;
  low: number;
  volume: number;
  sector: string;
  history: number[]; // Sparkline details
}

export interface MutualFund {
  id: string;
  name: string;
  type: string; // "Equity", "Bond", "Money Market", "ETF"
  nav: number; // Net Asset Value
  ytdReturn: number; // Percentage
  threeYearReturn: number; // Compounded annual percentage
  risk: "Low" | "Medium" | "High";
  description: string;
}

export interface UserPortfolio {
  cash: number;
  fundsInvested: {
    fundId: string;
    amount: number;
    units: number;
    purchaseNAV: number;
    date: string;
  }[];
  stocksOwned: {
    symbol: string;
    qty: number;
    avgPrice: number;
  }[];
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  timestamp: string;
  source: string;
  impact: "positive" | "negative" | "neutral";
  sectorAffected?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "advisor";
  text: string;
  timestamp: string;
}

export interface ResearchBrief {
  summary: string;
  marketSentiment: "Bullish" | "Neutral" | "Bearish";
  ngxIndexStatus: {
    indexPoints: number;
    change: number;
    changePercent: number;
  };
  sectorAnalysis: {
    sector: string;
    sentiment: string;
    topStock: string;
  }[];
  topGainers: string[];
  topLosers: string[];
  generatedTime: string;
}
