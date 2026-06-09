import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini Client Lazily/Gracefully as per Guidelines
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      try {
        aiClient = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
      } catch (e) {
        console.error("Failed to initialize Google GenAI SDK:", e);
      }
    } else {
      console.warn("GEMINI_API_KEY is not defined. Falling back to structured mock advisory.");
    }
  }
  return aiClient;
}

// Global Simulated Markets State
let stocks = [
  {
    symbol: "DANGCEM",
    name: "Dangote Cement PLC",
    price: 650.0,
    change: 5.5,
    changePercent: 0.85,
    prevPrice: 644.5,
    high: 655.0,
    low: 641.0,
    volume: 1250400,
    sector: "Industrial",
    history: [640, 642, 645, 644, 646, 643, 642, 645, 647, 644, 645, 650]
  },
  {
    symbol: "MTNN",
    name: "MTN Nigeria Communications PLC",
    price: 220.5,
    change: -2.3,
    changePercent: -1.03,
    prevPrice: 222.8,
    high: 224.0,
    low: 219.0,
    volume: 2450800,
    sector: "Telecom",
    history: [225, 224, 226, 223, 222, 224, 223, 221, 222, 223, 222, 220.5]
  },
  {
    symbol: "GTCO",
    name: "Guaranty Trust Holding Co.",
    price: 48.2,
    change: 1.1,
    changePercent: 2.34,
    prevPrice: 47.1,
    high: 49.0,
    low: 47.0,
    volume: 15400200,
    sector: "Banking",
    history: [46.2, 46.5, 46.8, 47.0, 47.1, 47.2, 47.0, 47.5, 47.8, 47.9, 48.0, 48.2]
  },
  {
    symbol: "ZENITHBANK",
    name: "Zenith Bank PLC",
    price: 41.5,
    change: 0.85,
    changePercent: 2.09,
    prevPrice: 40.65,
    high: 42.1,
    low: 40.5,
    volume: 18900500,
    sector: "Banking",
    history: [39.5, 39.8, 40.0, 40.1, 40.3, 40.2, 40.4, 40.6, 40.8, 41.0, 41.2, 41.5]
  },
  {
    symbol: "NESTLE",
    name: "Nestle Nigeria PLC",
    price: 880.0,
    change: -10.0,
    changePercent: -1.12,
    prevPrice: 890.0,
    high: 895.0,
    low: 875.0,
    volume: 450300,
    sector: "Consumer Goods",
    history: [898, 895, 896, 892, 894, 890, 891, 888, 892, 885, 890, 880]
  },
  {
    symbol: "FBNH",
    name: "FBN Holdings PLC",
    price: 24.8,
    change: 0.45,
    changePercent: 1.85,
    prevPrice: 24.35,
    high: 25.1,
    low: 24.2,
    volume: 22400100,
    sector: "Banking",
    history: [23.5, 23.8, 24.0, 24.2, 24.1, 24.3, 24.2, 24.4, 24.3, 24.5, 24.3, 24.8]
  },
  {
    symbol: "VETIVA30",
    name: "Vetiva Griffin 30 ETF",
    price: 31.85,
    change: 0.25,
    changePercent: 0.79,
    prevPrice: 31.6,
    high: 32.1,
    low: 31.5,
    volume: 350000,
    sector: "ETF",
    history: [31.2, 31.4, 31.5, 31.3, 31.6, 31.5, 31.6, 31.7, 31.6, 31.8, 31.7, 31.85]
  },
  {
    symbol: "VETBANK",
    name: "Vetiva Banking ETF",
    price: 9.45,
    change: 0.18,
    changePercent: 1.94,
    prevPrice: 9.27,
    high: 9.6,
    low: 9.2,
    volume: 980100,
    sector: "ETF",
    history: [9.1, 9.2, 9.2, 9.15, 9.3, 9.25, 9.3, 9.35, 9.3, 9.4, 9.35, 9.45]
  },
  {
    symbol: "VETIND",
    name: "Vetiva Industrial ETF",
    price: 28.5,
    change: 0.12,
    changePercent: 0.42,
    prevPrice: 28.38,
    high: 28.8,
    low: 28.2,
    volume: 120500,
    sector: "ETF",
    history: [28.1, 28.2, 28.3, 28.2, 28.4, 28.3, 28.4, 28.5, 28.3, 28.5, 28.4, 28.5]
  }
];

let ngxASI = 98450.5;
let ngxChange = 120.4;
let ngxChangePercent = 0.12;

// Fluctuator simulation runs in background
setInterval(() => {
  let totalDelta = 0;
  stocks = stocks.map((s) => {
    // Generate a reasonable fluctuation (-1.2% to +1.4%)
    const pct = (Math.random() * 2.6 - 1.2) / 100;
    const delta = s.price * pct;
    const newPrice = Number((s.price + delta).toFixed(2));
    
    // Check boundaries
    const high = newPrice > s.high ? newPrice : s.high;
    const low = newPrice < s.low ? newPrice : s.low;
    const change = Number((newPrice - s.prevPrice).toFixed(2));
    const changePercent = Number(((change / s.prevPrice) * 100).toFixed(2));
    const volume = s.volume + Math.floor(Math.random() * 5000);

    // Roll history buffer (max 15 records)
    let history = [...s.history, newPrice];
    if (history.length > 15) {
      history.shift();
    }

    totalDelta += changePercent;

    return {
      ...s,
      price: newPrice,
      change,
      changePercent,
      high,
      low,
      volume,
      history
    };
  });

  const avgChangePercent = totalDelta / stocks.length;
  ngxChangePercent = Number(avgChangePercent.toFixed(2));
  ngxChange = Number((ngxASI * (ngxChangePercent / 100)).toFixed(2));
  ngxASI = Number((ngxASI + ngxChange).toFixed(2));
}, 3000);

// Simulated News Articles
const financialNews = [
  {
    id: "news-1",
    title: "Vetiva Capital Advises Merger in Banking Sector Amid Capital Threshold Hikes",
    content: "With the Central Bank boosting licensing requirements, Vetiva Research notes a structural trend towards consolidated financial service groups, priming the banking equities for high-yield long-term returns.",
    timestamp: "10 mins ago",
    source: "Vetiva Research",
    impact: "positive",
    sectorAffected: "Banking"
  },
  {
    id: "news-2",
    title: "Dangote Cement Expansion: Production Increases Across Sub-Saharan Hubs",
    content: "Dangote Cement reported robust numbers from internal logistics improvements, driving solid volume growth in major construction centers. Analysts at Vetiva project a steady buy rating.",
    timestamp: "45 mins ago",
    source: "Bloomberg Africa",
    impact: "positive",
    sectorAffected: "Industrial"
  },
  {
    id: "news-3",
    title: "Macroeconomic Pressure: Inflation and Core Yield Adjustments",
    content: "High inflationary pressure prompts fixed income adjustments. Institutional investors are rotating increasingly into treasury vaults and high-yielding corporate sovereign trust plans managed by Vetiva Trustees.",
    timestamp: "2 hours ago",
    source: "NairaMetrics",
    impact: "neutral",
    sectorAffected: "ETF"
  },
  {
    id: "news-4",
    title: "Telemotive Volatility: Telecom CapEx Limits Short-Term Share Price Adjustments",
    content: "High infrastructure rollout costs under dollar volatility compress local margins for telecom conglomerates. MTNN trades slightly lower as a result of foreign exchange reallocation.",
    timestamp: "4 hours ago",
    source: "Financial Times",
    impact: "negative",
    sectorAffected: "Telecom"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API 1: Fetch live stocks & composite indicator
  app.get("/api/stocks", (req, res) => {
    res.json({
      index: {
        points: ngxASI,
        change: ngxChange,
        changePercent: ngxChangePercent,
        name: "NGX All-Share All-Cap Index"
      },
      stocks
    });
  });

  // API 2: Fetch market news
  app.get("/api/news", (req, res) => {
    res.json(financialNews);
  });

  // API 3: Gemini financial advisor chat route
  app.post("/api/adviser/chat", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response if API key is not configured yet
      const lastMessage = messages[messages.length - 1]?.text || "";
      let reply = "Thank you for reaching out to **Vetiva Advisory Services**. ";
      
      if (lastMessage.toLowerCase().includes("fund") || lastMessage.toLowerCase().includes("invest")) {
        reply += "We recommend evaluating our managed mutual fund line-up, including the **Vetiva Fixed Income Fund** or tracking our flagship **Vetiva Griffin 30 ETF**, which compiles the 30 largest capital companies. Would you like me to construct a dynamic wealth projecting path for you?";
      } else if (lastMessage.toLowerCase().includes("stock") || lastMessage.toLowerCase().includes("trade")) {
        reply += "Through **Vetiva Securities**, we provide high-grade brokerage accounts with execution pipelines directly to the Nigerian Exchange (NGX) floor. You can monitor active equities from the Securities module on our dashboard, manage buy/sell parameters, and inspect simulated portfolios in real-time.";
      } else if (lastMessage.toLowerCase().includes("trustee") || lastMessage.toLowerCase().includes("estate")) {
        reply += "With **Vetiva Trustees**, our goal is securing legacy transfers under structured trusts. Our services include Corporate Trust backing, private estate trusts, and digital fiduciary vaults. You can construct a baseline template under our Trustee planner.";
      } else {
        reply += "I am your automated Principal Wealth Advisor at Vetiva. I can walk you through our five corporate dimensions: **Advisory Services** (Investment Banking), **Fund Managers** (Mutual Funds & ETFs), **Securities** (Simulated Brokerage trading), **Trust Services** (Fiduciary Wills), and **Credit Structured Lending**.";
      }

      return res.json({
        text: reply + "\n\n*(Note: To enable active Gemini AI analytical advice, please enter your GEMINI_API_KEY inside the Secrets tab in Google AI Studio)*"
      });
    }

    try {
      // Formatted conversation for Gemini 3.5
      // Build a premium context combining current simulated stock values!
      const tickerSummary = stocks.map(s => `${s.symbol} (NGN ${s.price}, ${s.changePercent > 0 ? '+' : ''}${s.changePercent}%)`).join(", ");
      
      const systemInstruction = 
        `You are a Principal Wealth Advisor and Investment Specialist at Vetiva Capital Management (vetiva.com). 
         Your voice is highly professional, articulate, deeply knowledgeable about finance, and welcoming. 
         Vetiva is a flagship African investment banking, asset management, trust estate fiduciary, and securities brokerage firm.
         
         Current market conditions on our board:
         - Standard Index: NGX ASI is trading at ${ngxASI} pts (${ngxChangePercent > 0 ? '+' : ''}${ngxChangePercent}%).
         - Current Stock Prices: ${tickerSummary}.
         - Key Vetiva Funds: Vetiva Griffin 30 ETF (flagship stock tracer), Vetiva Banking ETF, and Vetiva Industrial ETF. Let users know about these specific Vetiva offerings where relevant.
         
         Answer investment strategies, capital distributions, structured lending, trust setup, and financial queries clearly in markdown format. 
         Keep responses helpful, objective, and expert. Never mention that you are an AI model or a chatbot; always refer to yourself as Vetiva's Automated Principal Advisor.`;

      // Translate previous chat history to Gemini SDK structure
      const contents = messages.map((msg: any) => {
        return {
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        };
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (e: any) {
      console.error("Gemini API Error:", e);
      res.status(500).json({ error: "Consultation error occurred: " + e.message });
    }
  });

  // API 4: Interactive Vetiva Research Market Analyst Brief API
  app.post("/api/research/brief", async (req, res) => {
    const ai = getGeminiClient();
    
    // Sort out gainers and losers
    const sortedStocks = [...stocks].sort((a, b) => b.changePercent - a.changePercent);
    const topGainers = sortedStocks.slice(0, 3).map(s => `${s.symbol} (${s.changePercent > 0 ? '+' : ''}${s.changePercent}%)`);
    const topLosers = sortedStocks.slice(-3).reverse().map(s => `${s.symbol} (${s.changePercent > 0 ? '+' : ''}${s.changePercent}%)`);

    if (!ai) {
      // Return beautiful mock analysis matching the live stocks
      const brief = {
        summary: "The stock index exhibits steady consolidation today led by notable volume surges in Banking and Industrial blue-chips. Institutional buyers are increasingly prioritizing high-yield ETFs like the flagship **Vetiva Griffin 30 ETF** to seek diversified insulation from macroeconomic currency adjustments.",
        marketSentiment: ngxChangePercent >= 0.2 ? "Bullish" : (ngxChangePercent <= -0.2 ? "Bearish" : "Neutral"),
        ngxIndexStatus: {
          indexPoints: ngxASI,
          change: ngxChange,
          changePercent: ngxChangePercent
        },
        sectorAnalysis: [
          { sector: "Banking", sentiment: "Bullish Accumulation", topStock: sortedStocks.find(s => s.sector === "Banking")?.symbol || "GTCO" },
          { sector: "Industrial", sentiment: "Moderate Consolidation", topStock: sortedStocks.find(s => s.sector === "Industrial")?.symbol || "DANGCEM" },
          { sector: "Telecom", sentiment: "Foreign Squeeze Pressure", topStock: "MTNN" }
        ],
        topGainers: sortedStocks.slice(0, 2).map(s => s.symbol),
        topLosers: sortedStocks.slice(-2).map(s => s.symbol),
        generatedTime: new Date().toLocaleTimeString()
      };
      return res.json(brief);
    }

    try {
      const summaryPrompt = `
        Given these real-time stock details at Vetiva:
        Index Points: ${ngxASI} (${ngxChangePercent > 0 ? '+' : ''}${ngxChangePercent}%)
        Stock List: ${JSON.stringify(stocks.map(s => ({ symbol: s.symbol, price: s.price, changePercent: s.changePercent, volume: s.volume, sector: s.sector })))}
        
        Write a concise, high-caliber, 3-sentence Financial Market brief for Vetiva's active investment desk. 
        Focus strictly on the top movers, the prevailing sector dynamics (Banking, ETF tracker indexes, Industrials), and advice for retail/institutional investors.
        Respond in plain markdown. Do not include markdown banners, just the clean paragraphs.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: summaryPrompt,
        config: {
          systemInstruction: "You are Vetiva's chief proprietary Capital Markets Researcher. Write elegant, brief market reports for the morning desk briefing.",
          temperature: 0.3,
        }
      });

      const sentiment: "Bullish" | "Neutral" | "Bearish" = 
        ngxChangePercent >= 0.15 ? "Bullish" : (ngxChangePercent <= -0.15 ? "Bearish" : "Neutral");

      const brief = {
        summary: response.text,
        marketSentiment: sentiment,
        ngxIndexStatus: {
          indexPoints: ngxASI,
          change: ngxChange,
          changePercent: ngxChangePercent
        },
        sectorAnalysis: [
          { sector: "Banking", sentiment: ngxChangePercent > 0.05 ? "Strong Accumulation" : "Tactical Placement", topStock: sortedStocks.find(s => s.sector === "Banking")?.symbol || "GTCO" },
          { sector: "Industrial", sentiment: "Capital Resilience", topStock: sortedStocks.find(s => s.sector === "Industrial")?.symbol || "DANGCEM" },
          { sector: "Telecom", sentiment: "FX Overhead Consolidation", topStock: "MTNN" }
        ],
        topGainers: sortedStocks.slice(0, 3).map(s => s.symbol),
        topLosers: sortedStocks.slice(-3).reverse().map(s => s.symbol),
        generatedTime: new Date().toLocaleTimeString()
      };

      res.json(brief);
    } catch (e: any) {
      console.error("Research generation failure:", e);
      res.status(500).json({ error: e.message });
    }
  });

  // Setup Vite Dev server vs Production assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Vetiva full-stack environment listening on http://localhost:${PORT}`);
  });
}

startServer();
