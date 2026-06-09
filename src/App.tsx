import { useState, useEffect, useMemo } from "react";
import { Stock, MutualFund, UserPortfolio, NewsItem, ChatMessage } from "./types";
import Header from "./components/Header";
import MainOverview from "./components/MainOverview";
import SecuritiesPortal from "./components/SecuritiesPortal";
import FundManagers from "./components/FundManagers";
import TrusteesPortal from "./components/TrusteesPortal";
import GriffinLending from "./components/GriffinLending";
import AdvisoryChat from "./components/AdvisoryChat";
import ResearchInsights from "./components/ResearchInsights";

const INITIAL_STOCKS: Stock[] = [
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

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  
  // Simulated Stock Data state periodically updated from the server
  const [stocks, setStocks] = useState<Stock[]>(INITIAL_STOCKS);
  const [index, setIndex] = useState({
    points: 98450.5,
    change: 120.4,
    changePercent: 0.12,
    name: "NGX All-Share All-Cap Index"
  });

  // News Highlights state loaded from server on mount
  const [news, setNews] = useState<NewsItem[]>([]);

  // User persistent portfolio metrics loaded from LocalStorage
  const [portfolio, setPortfolio] = useState<UserPortfolio>(() => {
    const saved = localStorage.getItem("vetiva_sim_portfolio");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved portfolio, reloading defaults", e);
      }
    }
    return {
      cash: 10000000.0, // Default ₦10,000,000.00 cash simulator allocation
      fundsInvested: [],
      stocksOwned: []
    };
  });

  // Transaction Ledger records
  const [transactions, setTransactions] = useState<{ id: string; symbol: string; qty: number; price: number; isBuy: boolean; date: string }[]>(() => {
    const saved = localStorage.getItem("vetiva_sim_transactions");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse transactions, reloading defaults", e);
      }
    }
    return [];
  });

  // Advisor Chat Thread log state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatPending, setChatPending] = useState<boolean>(false);

  // Sync state variables with LocalStorage
  useEffect(() => {
    localStorage.setItem("vetiva_sim_portfolio", JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem("vetiva_sim_transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Periodically fetch live streaming-like ticks from /api/stocks
  useEffect(() => {
    const syncStocks = async () => {
      try {
        const response = await fetch("/api/stocks");
        if (response.ok) {
          const data = await response.json();
          if (data.stocks) setStocks(data.stocks);
          if (data.index) setIndex(data.index);
        }
      } catch (e) {
        console.warn("Express backend market endpoint not accessible yet. Falling back to local internal simulated ticker cycles.", e);
        // Fallback local dynamic fluctuations if server is not fully up
        setStocks((prevStocks) => {
          return prevStocks.map((s) => {
            const pct = (Math.random() * 1.6 - 0.77) / 100;
            const delta = s.price * pct;
            const newPrice = Number((s.price + delta).toFixed(2));
            const change = Number((newPrice - s.prevPrice).toFixed(2));
            const changePercent = Number(((change / s.prevPrice) * 100).toFixed(2));
            const high = newPrice > s.high ? newPrice : s.high;
            const low = newPrice < s.low ? newPrice : s.low;
            return {
              ...s,
              price: newPrice,
              change,
              changePercent,
              high,
              low,
              history: [...s.history.slice(1), newPrice]
            };
          });
        });
      }
    };

    // Initial load
    syncStocks();

    // Pull/fluctuate every 4 seconds
    const interval = setInterval(syncStocks, 4000);
    return () => clearInterval(interval);
  }, []);

  // Fetch initial News listings on mount
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch("/api/news");
        if (response.ok) {
          const data = await response.json();
          setNews(data);
        }
      } catch (e) {
        console.warn("Could not retrieve market news, utilizing static indicators.", e);
        // Fallback simulated news if offline
        setNews([
          {
            id: "fake-1",
            title: "Inflation Rate Adjustment Boosts Mutual Fund Target Inflows",
            content: "Macro adjustments drive capital towards sovereign fixed income shields handled by Vetiva Trustees.",
            timestamp: "Just now",
            source: "Local desk reports",
            impact: "neutral"
          }
        ]);
      }
    };
    fetchNews();
  }, []);

  // Compute live portfolio stock total valuation at current rates
  const portfolioStockValue = useMemo(() => {
    return portfolio.stocksOwned.reduce((sum, holding) => {
      const liveStock = stocks.find((s) => s.symbol === holding.symbol);
      const currentRate = liveStock ? liveStock.price : holding.avgPrice;
      return sum + holding.qty * currentRate;
    }, 0);
  }, [portfolio.stocksOwned, stocks]);

  // Compute live portfolio mutual fund total valuation at current NAV rates
  const portfolioFundValue = useMemo(() => {
    // Current NAV metrics mapped directly
    const navMapping: Record<string, number> = {
      "vet-griffin30": 31.85,
      "vet-banking": 9.45,
      "vet-fixedinc": 124.50,
      "vet-money": 1.00
    };
    return portfolio.fundsInvested.reduce((sum, f) => {
      const liveNAV = navMapping[f.fundId] || f.purchaseNAV;
      return sum + f.units * liveNAV;
    }, 0);
  }, [portfolio.fundsInvested]);

  const totalSimulatedHoldingsValue = portfolioStockValue + portfolioFundValue;

  // Handler: Simulate active stock transactions (Buy vs Sell)
  const handleTradeStock = (
    symbol: string,
    qty: number,
    price: number,
    isBuy: boolean
  ): { success: boolean; message: string } => {
    const tradeValue = qty * price;
    const commission = tradeValue * 0.015; // 1.5% simulated brokerage commission fee
    const totalRequiredOutlay = tradeValue + commission;

    if (isBuy) {
      if (portfolio.cash < totalRequiredOutlay) {
        return {
          success: false,
          message: `Insufficient simulated cash. Order requires ${totalRequiredOutlay.toLocaleString("en-NG", {
            style: "currency",
            currency: "NGN"
          })} (including 1.5% brokerage fee), but you only have ${portfolio.cash.toLocaleString("en-NG", {
            style: "currency",
            currency: "NGN"
          })} available.`
        };
      }

      // Process trade outlay deductions
      setPortfolio((prev) => {
        const existingHolding = prev.stocksOwned.find((s) => s.symbol === symbol);
        let updatedHoldings = [];

        if (existingHolding) {
          const newQty = existingHolding.qty + qty;
          const newAvgPrice = (existingHolding.qty * existingHolding.avgPrice + qty * price) / newQty;
          updatedHoldings = prev.stocksOwned.map((s) =>
            s.symbol === symbol ? { ...s, qty: newQty, avgPrice: Number(newAvgPrice.toFixed(2)) } : s
          );
        } else {
          updatedHoldings = [...prev.stocksOwned, { symbol, qty, avgPrice: price }];
        }

        return {
          ...prev,
          cash: Number((prev.cash - totalRequiredOutlay).toFixed(2)),
          stocksOwned: updatedHoldings
        };
      });

      // Add audit logs record
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          symbol,
          qty,
          price,
          isBuy: true,
          date: new Date().toLocaleTimeString()
        },
        ...prev
      ]);

      return {
        success: true,
        message: `Order Executed! Successfully purchased ${qty.toLocaleString()} shares of ${symbol} at ₦${price.toFixed(
          2
        )} apiece.`
      };
    } else {
      // Process Sell order
      const existingHolding = portfolio.stocksOwned.find((s) => s.symbol === symbol);
      if (!existingHolding || existingHolding.qty < qty) {
        return {
          success: false,
          message: `Insufficient inventory. You only hold ${
            existingHolding ? existingHolding.qty.toLocaleString() : "no"
          } shares of ${symbol} to sell.`
        };
      }

      const totalRevenuePayout = tradeValue - commission;

      setPortfolio((prev) => {
        const remainingQty = existingHolding.qty - qty;
        let updatedHoldings = [];

        if (remainingQty > 0) {
          updatedHoldings = prev.stocksOwned.map((s) =>
            s.symbol === symbol ? { ...s, qty: remainingQty } : s
          );
        } else {
          updatedHoldings = prev.stocksOwned.filter((s) => s.symbol !== symbol);
        }

        return {
          ...prev,
          cash: Number((prev.cash + totalRevenuePayout).toFixed(2)),
          stocksOwned: updatedHoldings
        };
      });

      // Add transaction audit logs
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          symbol,
          qty,
          price,
          isBuy: false,
          date: new Date().toLocaleTimeString()
        },
        ...prev
      ]);

      return {
        success: true,
        message: `Order Executed! Successfully liquidated ${qty.toLocaleString()} shares of ${symbol} at ₦${price.toFixed(
          2
        )} apiece.`
      };
    }
  };

  // Handler: Purchase Mutual Funds
  const handleInvestFund = (fundId: string, amount: number): { success: boolean; message: string } => {
    if (portfolio.cash < amount) {
      return {
        success: false,
        message: `Insufficient funds. Purchase requires ₦${amount.toLocaleString()} in cash, but your available sim-balance is ₦${portfolio.cash.toLocaleString()}.`
      };
    }

    const navMapping: Record<string, number> = {
      "vet-griffin30": 31.85,
      "vet-banking": 9.45,
      "vet-fixedinc": 124.50,
      "vet-money": 1.00
    };
    const nav = navMapping[fundId] || 10.0;
    const unitsBought = amount / nav;

    setPortfolio((prev) => {
      const existingPurchase = prev.fundsInvested.find((f) => f.fundId === fundId);
      let updatedFunds = [];

      if (existingPurchase) {
        updatedFunds = prev.fundsInvested.map((f) =>
          f.fundId === fundId
            ? {
                ...f,
                amount: f.amount + amount,
                units: f.units + unitsBought,
                date: new Date().toLocaleDateString()
              }
            : f
        );
      } else {
        updatedFunds = [
          ...prev.fundsInvested,
          {
            fundId,
            amount,
            units: unitsBought,
            purchaseNAV: nav,
            date: new Date().toLocaleDateString()
          }
        ];
      }

      return {
        ...prev,
        cash: Number((prev.cash - amount).toFixed(2)),
        fundsInvested: updatedFunds
      };
    });

    return {
      success: true,
      message: `Fund purchase confirmed! Allocated ₦${amount.toLocaleString()} into Vetiva mutual index. Acquired ${unitsBought.toFixed(
        3
      )} units at NAV of ₦${nav.toFixed(2)}.`
    };
  };

  // Handler: Borrow structured loan credit
  const handleGrantLoan = (amount: number): { success: boolean; message: string } => {
    setPortfolio((prev) => {
      return {
        ...prev,
        cash: Number((prev.cash + amount).toFixed(2))
      };
    });

    return {
      success: true,
      message: `Credit request approved! Preapproved margin funds of ₦${amount.toLocaleString()} successfully credited as active Sim Cash to your drawdown account.`
    };
  };

  // Handler: Post Advisor Chat queries
  const handleSendAdvisorMessage = async (text: string) => {
    const userMessage: ChatMessage = {
      id: `chat-${Date.now()}-user`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString()
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatPending(true);

    try {
      const response = await fetch("/api/adviser/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMessage]
        })
      });

      if (!response.ok) {
        throw new Error("Chat execution failed on advisor desk.");
      }

      const data = await response.json();
      const botMessage: ChatMessage = {
        id: `chat-${Date.now()}-bot`,
        sender: "advisor",
        text: data.text || "I am processing your investment allocations. Could you provide your targeted asset maturity duration?",
        timestamp: new Date().toLocaleTimeString()
      };
      setChatMessages((prev) => [...prev, botMessage]);
    } catch (e: any) {
      console.error(e);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `chat-${Date.now()}-err`,
          sender: "advisor",
          text: `An error occurred: ${e.message}. Please verify the Express development server is active or enter a valid API key inside your secrets configuration.`,
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } finally {
      setChatPending(false);
    }
  };

  const handleResetChat = () => {
    setChatMessages([]);
    setChatPending(false);
  };

  return (
    <div className="min-h-screen bg-brand-navy-950 flex flex-col justify-between overflow-x-hidden select-none">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        index={index}
        stocks={stocks}
        cash={portfolio.cash}
        portfolioValue={totalSimulatedHoldingsValue}
      />

      <main className="flex-1 bg-gradient-to-b from-brand-navy-950 to-brand-navy-900 border-t border-brand-navy-900">
        {activeTab === "overview" && (
          <MainOverview
            setActiveTab={setActiveTab}
            index={index}
            stocks={stocks}
            news={news}
            cash={portfolio.cash}
            portfolioValue={totalSimulatedHoldingsValue}
          />
        )}

        {activeTab === "securities" && (
          <SecuritiesPortal
            stocks={stocks}
            portfolio={portfolio}
            onTrade={handleTradeStock}
            transactions={transactions}
          />
        )}

        {activeTab === "funds" && (
          <FundManagers
            portfolio={portfolio}
            onInvestFund={handleInvestFund}
          />
        )}

        {activeTab === "trustees" && <TrusteesPortal />}

        {activeTab === "lending" && (
          <GriffinLending
            portfolioValue={totalSimulatedHoldingsValue}
            cash={portfolio.cash}
            onGrantLoan={handleGrantLoan}
          />
        )}

        {activeTab === "advisor" && (
          <AdvisoryChat
            chatMessages={chatMessages}
            onSendMessage={handleSendAdvisorMessage}
            onResetChat={handleResetChat}
            isPending={chatPending}
          />
        )}

        {activeTab === "research" && <ResearchInsights />}
      </main>

      {/* Global standard humble footer */}
      <footer className="bg-brand-navy-950 border-t border-brand-navy-900 py-6 text-center text-[11px] text-brand-navy-300 font-sans tracking-wide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p>&copy; {new Date().getFullYear()} Vetiva Capital Management Clone. All rights reserved.</p>
          <p className="text-[10px] text-brand-navy-350 max-w-2xl mx-auto leading-relaxed">
            Corporate members of the Nigerian Exchange Group (NGX). Licensed by Securities and Exchange Commission (SEC) Nigeria as Trustees, Advisers and Fund Managers. Built purely for startup financial simulations.
          </p>
        </div>
      </footer>
    </div>
  );
}
