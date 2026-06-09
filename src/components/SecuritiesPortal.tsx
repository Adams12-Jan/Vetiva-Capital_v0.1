import React, { useState, useMemo } from "react";
import { 
  Building, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  Coins, 
  Wallet, 
  FileCheck2, 
  BarChart3, 
  ChevronRight,
  Info
} from "lucide-react";
import { Stock, UserPortfolio } from "../types";

interface SecuritiesPortalProps {
  stocks: Stock[];
  portfolio: UserPortfolio;
  onTrade: (symbol: string, qty: number, price: number, isBuy: boolean) => { success: boolean; message: string };
  transactions: { id: string; symbol: string; qty: number; price: number; isBuy: boolean; date: string }[];
}

export default function SecuritiesPortal({
  stocks,
  portfolio,
  onTrade,
  transactions
}: SecuritiesPortalProps) {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("VETIVA30");
  const [tradeTab, setTradeTab] = useState<"buy" | "sell">("buy");
  const [tradeQty, setTradeQty] = useState<string>("100");
  const [infoMessage, setInfoMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Active highlighted stock
  const activeStock = useMemo(() => {
    return stocks.find(s => s.symbol === selectedSymbol) || stocks[0];
  }, [stocks, selectedSymbol]);

  // Compute portfolio detail metrics
  const portfolioSummary = useMemo(() => {
    let totalInvestedValue = 0;
    const items = portfolio.stocksOwned.map(holding => {
      const liveStock = stocks.find(s => s.symbol === holding.symbol);
      const currentPrice = liveStock ? liveStock.price : holding.avgPrice;
      const totalCost = holding.qty * holding.avgPrice;
      const currentValue = holding.qty * currentPrice;
      const pnl = currentValue - totalCost;
      const pnlPercent = totalCost > 0 ? (pnl / totalCost) * 100 : 0;
      totalInvestedValue += currentValue;
      return {
        ...holding,
        currentPrice,
        totalCost,
        currentValue,
        pnl,
        pnlPercent
      };
    });
    return { items, totalInvestedValue };
  }, [portfolio, stocks]);

  // Handle placing a transaction order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(tradeQty);
    if (!qty || qty <= 0) {
      setInfoMessage({ type: "error", text: "Please provide a valid quantity greater than zero." });
      return;
    }

    const { success, message } = onTrade(activeStock.symbol, qty, activeStock.price, tradeTab === "buy");
    if (success) {
      setInfoMessage({ type: "success", text: message });
      // Reset indicator message after 4s
      setTimeout(() => setInfoMessage(null), 4000);
    } else {
      setInfoMessage({ type: "error", text: message });
    }
  };

  // Generate simulated dynamic order-book bids/asks
  const orderBook = useMemo(() => {
    const p = activeStock.price;
    return {
      bids: [
        { price: p - 0.05, value: Math.floor(Math.random() * 8000) + 1500 },
        { price: p - 0.12, value: Math.floor(Math.random() * 12000) + 2000 },
        { price: p - 0.20, value: Math.floor(Math.random() * 18000) + 3000 }
      ],
      asks: [
        { price: p + 0.05, value: Math.floor(Math.random() * 7000) + 1000 },
        { price: p + 0.15, value: Math.floor(Math.random() * 14000) + 3500 },
        { price: p + 0.25, value: Math.floor(Math.random() * 22000) + 4000 }
      ]
    };
  }, [activeStock.price]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-200">
      
      {/* Top Portfolio Status banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-brand-navy-900 border border-brand-navy-800 rounded-xl p-5 shadow-sm">
        <div>
          <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">Available Sim Cash</p>
          <h3 className="text-xl font-mono font-bold text-white mt-1">
            {portfolio.cash.toLocaleString("en-NG", { style: "currency", currency: "NGN" })}
          </h3>
          <span className="text-[11px] text-brand-navy-300 font-mono mt-0.5 block">NGX Simulation Limit</span>
        </div>
        <div className="border-t md:border-t-0 md:border-l border-brand-navy-800 pt-3 md:pt-0 md:pl-4">
          <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">Sim Stock Equities</p>
          <h3 className="text-xl font-mono font-bold text-white mt-1">
            {portfolioSummary.totalInvestedValue.toLocaleString("en-NG", { style: "currency", currency: "NGN" })}
          </h3>
          <span className="text-[11px] text-brand-navy-300 font-mono mt-0.5 block">Calculated at current price</span>
        </div>
        <div className="border-t md:border-t-0 md:border-l border-brand-navy-800 pt-3 md:pt-0 md:pl-4">
          <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">Sim Net Worth</p>
          <h3 className="text-xl font-mono font-bold text-brand-gold-100 mt-1">
            {(portfolio.cash + portfolioSummary.totalInvestedValue).toLocaleString("en-NG", { style: "currency", currency: "NGN" })}
          </h3>
          <span className="text-[11px] text-brand-gold-400 font-mono mt-0.5 block">Asset allocation 100% active</span>
        </div>
        <div className="border-t md:border-t-0 md:border-l border-brand-navy-800 pt-3 md:pt-0 md:pl-4 flex items-center justify-end">
          <div className="flex bg-brand-navy-950 p-1.5 rounded-lg border border-brand-navy-800 w-full md:w-auto">
            <div className="px-3 py-1 bg-brand-maroon-900/40 border border-brand-gold-500/20 rounded-md text-center text-xs font-mono font-bold text-brand-gold-400 w-full">
              SIMULATOR ON
            </div>
          </div>
        </div>
      </div>

      {/* Main Trading Area Split Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Real-time Stock Listing Board (7 columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Stock Equities List */}
          <div className="bg-brand-navy-900/60 border border-brand-navy-850 rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="text-base font-display font-medium text-white">Active NGX Corporate Equities</h3>
                <p className="text-xs text-brand-navy-300 mt-0.5">Showing live simulated fluctuations directly on the NGX board.</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded animate-pulse">● LIVE DATA</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-brand-navy-800 text-brand-navy-300 text-[10px] uppercase tracking-wider">
                    <th className="pb-3 pt-1">Company</th>
                    <th className="pb-3 pt-1 text-right">Last Price</th>
                    <th className="pb-3 pt-1 text-right">Change</th>
                    <th className="pb-3 pt-1 text-right">High / Low</th>
                    <th className="pb-3 pt-1 text-center">Trend (15t)</th>
                    <th className="pb-3 pt-1 text-right">Volume</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-navy-850/60 font-mono">
                  {stocks.map((stock) => {
                    const isSelected = selectedSymbol === stock.symbol;
                    const changePositive = stock.changePercent >= 0;
                    
                    // Simple sparkline path calculations
                    const hist = stock.history;
                    const minVal = Math.min(...hist);
                    const maxVal = Math.max(...hist);
                    const range = maxVal - minVal || 1;
                    const width = 60;
                    const height = 18;
                    const points = hist.map((val, idx) => {
                      const x = (idx / (hist.length - 1)) * width;
                      const y = height - ((val - minVal) / range) * height;
                      return `${x},${y}`;
                    }).join(" ");

                    return (
                      <tr 
                        key={stock.symbol}
                        id={`row-${stock.symbol}`}
                        onClick={() => setSelectedSymbol(stock.symbol)}
                        className={`hover:bg-brand-navy-850/40 cursor-pointer transition-colors ${
                          isSelected ? "bg-brand-navy-900 border-l-4 border-brand-gold-500" : ""
                        }`}
                      >
                        <td className="py-3.5 pr-2 pl-1.5 font-sans">
                          <p className="font-semibold text-white tracking-wider text-[13px]">{stock.symbol}</p>
                          <p className="text-[10px] text-brand-navy-300 max-w-[130px] sm:max-w-none truncate leading-normal">{stock.name}</p>
                        </td>
                        <td className="py-3.5 text-right font-semibold text-brand-gold-100 text-[13px]">
                          ₦{stock.price.toFixed(2)}
                        </td>
                        <td className={`py-3.5 text-right font-semibold ${changePositive ? "text-emerald-400" : "text-rose-450"}`}>
                          <span className="flex justify-end items-center space-x-1">
                            {changePositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                            <span>{changePositive ? "+" : ""}{stock.changePercent.toFixed(2)}%</span>
                          </span>
                        </td>
                        <td className="py-3.5 text-right text-brand-navy-300 text-[10px] leading-tight">
                          <p>H: <span className="text-gray-300">₦{stock.high.toFixed(2)}</span></p>
                          <p>L: <span className="text-gray-300 font-normal">₦{stock.low.toFixed(2)}</span></p>
                        </td>
                        <td className="py-3.5 text-center">
                          <div className="inline-block py-1">
                            <svg width={width} height={height} className="overflow-visible">
                              <polyline
                                fill="none"
                                stroke={changePositive ? "#10b981" : "#f43f5e"}
                                strokeWidth="1.5"
                                points={points}
                              />
                            </svg>
                          </div>
                        </td>
                        <td className="py-3.5 text-right text-[11px] text-brand-navy-300 font-sans">
                          {stock.volume.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* User Portfolio Holdings Section */}
          <div className="bg-brand-navy-900/60 border border-brand-navy-850 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-display font-medium text-white flex items-center space-x-2">
              <FileCheck2 className="w-5 h-5 text-brand-gold-400" />
              <span>Your Equities Hold Sheet</span>
            </h3>

            {portfolioSummary.items.length === 0 ? (
              <div className="py-8 text-center bg-brand-navy-950/45 border border-dashed border-brand-navy-800 rounded-lg text-brand-navy-300 text-xs text-balance">
                Your portfolio holds no equities yet. Select a stock above and place a "Buy Order" to start tracking profits.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-brand-navy-800 text-brand-navy-300 text-[10px] uppercase tracking-wider">
                      <th className="pb-2">Asset</th>
                      <th className="pb-2 text-right">Shares Owned</th>
                      <th className="pb-2 text-right">Avg Cost</th>
                      <th className="pb-2 text-right">Live Price</th>
                      <th className="pb-2 text-right">Hold Value</th>
                      <th className="pb-2 text-right">Profit / Loss</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-navy-850/60">
                    {portfolioSummary.items.map((holding) => {
                      const isPnlPositive = holding.pnl >= 0;
                      return (
                        <tr key={holding.symbol} className="hover:bg-brand-navy-850/20">
                          <td className="py-3 font-sans font-semibold text-white select-none hover:text-brand-gold-100 cursor-pointer" onClick={() => setSelectedSymbol(holding.symbol)}>
                            {holding.symbol}
                          </td>
                          <td className="py-3 text-right">{holding.qty.toLocaleString()}</td>
                          <td className="py-3 text-right">₦{holding.avgPrice.toFixed(2)}</td>
                          <td className="py-3 text-right text-brand-gold-100">₦{holding.currentPrice.toFixed(2)}</td>
                          <td className="py-3 text-right font-semibold text-white">₦{holding.currentValue.toFixed(2)}</td>
                          <td className={`py-3 text-right font-semibold ${isPnlPositive ? "text-emerald-400" : "text-rose-450"}`}>
                            <p>{isPnlPositive ? "+" : ""}₦{holding.pnl.toFixed(2)}</p>
                            <span className="text-[10px] font-normal font-mono">({isPnlPositive ? "+" : ""}{holding.pnlPercent.toFixed(2)}%)</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Order Entry Desk, Ticket, and Book (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Interactive Trading Ticket */}
          <div className="bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 space-y-4 glow-maroon">
            <div className="border-b border-brand-navy-800 pb-3">
              <span className="text-[9px] uppercase tracking-widest font-mono text-brand-gold-400">Trading Desk</span>
              <h3 className="text-base font-display font-semibold text-white mt-0.5">
                Place {activeStock.symbol} Order
              </h3>
              <p className="text-xs text-brand-navy-300 mt-1">
                ₦{activeStock.price.toFixed(2)} per share on live board
              </p>
            </div>

            {/* Buy / Sell Tab Switches */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-brand-navy-950 rounded-lg border border-brand-navy-850">
              <button
                type="button"
                id="trade-tab-buy"
                onClick={() => { setTradeTab("buy"); setInfoMessage(null); }}
                className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                  tradeTab === "buy"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-brand-navy-300 hover:text-white"
                }`}
              >
                BUY EQUITIES
              </button>
              <button
                type="button"
                id="trade-tab-sell"
                onClick={() => { setTradeTab("sell"); setInfoMessage(null); }}
                className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                  tradeTab === "sell"
                    ? "bg-rose-600 text-white shadow-sm"
                    : "text-brand-navy-300 hover:text-white"
                }`}
              >
                SELL EQUITIES
              </button>
            </div>

            {/* Trade Forms inputs */}
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 mb-1.5">
                  Shares Quantity
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    id="trade-qty-input"
                    value={tradeQty}
                    onChange={(e) => setTradeQty(e.target.value)}
                    className="w-full bg-brand-navy-950 border border-brand-navy-800 rounded-lg p-2.5 font-mono text-sm font-semibold text-white focus:outline-none focus:border-brand-gold-500 text-right pr-4"
                  />
                  <div className="absolute left-3 top-2.5 text-xs text-brand-navy-300 pointer-events-none">
                    QTY
                  </div>
                </div>
              </div>

              {/* Price Calculation Fields */}
              <div className="bg-brand-navy-950/65 rounded-lg border border-brand-navy-850 p-3 space-y-2 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-brand-navy-300">Equities Volume:</span>
                  <span>{parseInt(tradeQty || "0").toLocaleString()} shares</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-navy-300">Live Rate Price:</span>
                  <span>₦{activeStock.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-gold-400">
                  <span>Securities Commission:</span>
                  <span>₦{((parseInt(tradeQty || "0") * activeStock.price || 0) * 0.015).toFixed(2)} (1.5%)</span>
                </div>
                <div className="h-px bg-brand-navy-850"></div>
                <div className="flex justify-between text-white font-semibold">
                  <span>Est Total Cost:</span>
                  <span className="text-xs">
                    ₦{((parseInt(tradeQty || "0") * activeStock.price || 0) * 1.015).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Display Result Alert */}
              {infoMessage && (
                <div 
                  id="trade-message"
                  className={`p-3 rounded text-xs leading-relaxed border ${
                    infoMessage.type === "success" 
                      ? "text-emerald-400 bg-emerald-950/20 border-emerald-900/30" 
                      : "text-rose-450 bg-rose-950/20 border-rose-900/30"
                  }`}
                >
                  {infoMessage.text}
                </div>
              )}

              <button
                type="submit"
                id="place-order-submit"
                className={`w-full py-3 font-display font-bold text-xs tracking-wider rounded-lg border shadow-md active:translate-y-px transition-all ${
                  tradeTab === "buy"
                    ? "bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white border-emerald-500/20"
                    : "bg-gradient-to-r from-rose-700 to-rose-600 hover:from-rose-600 hover:to-rose-500 text-white border-rose-500/20"
                }`}
              >
                PLACE SIMULATED {tradeTab.toUpperCase()} ORDER
              </button>
            </form>
          </div>

          {/* Dynamic Order Book Details */}
          <div className="bg-brand-navy-900/50 border border-brand-navy-850 rounded-xl p-5 space-y-3 font-mono text-xs">
            <h4 className="text-xs font-display font-medium text-white border-b border-brand-navy-800 pb-2 flex items-center space-x-1.5">
              <BarChart3 className="w-4 h-4 text-brand-gold-400" />
              <span>Real-Time Market Depth</span>
            </h4>

            <div className="space-y-4">
              {/* Asks (Sell Orders) - Red */}
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-widest text-rose-500 font-semibold block">Asks (Sell depth)</span>
                {orderBook.asks.map((ask, i) => (
                  <div key={i} className="flex justify-between items-center text-[11px]">
                    <span className="text-rose-400">₦{ask.price.toFixed(2)}</span>
                    <span className="text-brand-navy-300">{ask.value.toLocaleString()} units</span>
                  </div>
                ))}
              </div>

              {/* Bids (Buy Orders) - Green */}
              <div className="space-y-1 pt-1.5 border-t border-brand-navy-850">
                <span className="text-[9px] uppercase tracking-widest text-emerald-500 font-semibold block">Bids (Buy depth)</span>
                {orderBook.bids.map((bid, i) => (
                  <div key={i} className="flex justify-between items-center text-[11px]">
                    <span className="text-emerald-400">₦{bid.price.toFixed(2)}</span>
                    <span className="text-brand-navy-300">{bid.value.toLocaleString()} units</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-[10px] text-brand-navy-350 leading-relaxed pt-2 flex items-center space-x-1 font-sans">
              <Info className="w-3.5 h-3.5 text-brand-gold-400" />
              <span>Depth represents active simulated retail bids at Vetiva floor desks.</span>
            </div>
          </div>

          {/* Historic transaction audit log */}
          <div className="bg-brand-navy-900/40 border border-brand-navy-850/60 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-display font-semibold text-white">Execution Logs</h4>
            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <p className="text-[11px] text-brand-navy-300 italic pt-1">No execution logs processed in this session.</p>
              ) : (
                transactions.map((t) => (
                  <div key={t.id} className="p-2 bg-brand-navy-950/40 border border-brand-navy-850 rounded text-[10px] font-mono leading-normal">
                    <div className="flex justify-between">
                      <span className={t.isBuy ? "text-emerald-400 font-bold" : "text-rose-455 font-bold"}>
                        {t.isBuy ? "BUY" : "SELL"} {t.symbol}
                      </span>
                      <span className="text-brand-navy-350">{t.date}</span>
                    </div>
                    <p className="text-gray-300 mt-1">Filled {t.qty.toLocaleString()} shares at ₦{t.price.toFixed(2)}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
