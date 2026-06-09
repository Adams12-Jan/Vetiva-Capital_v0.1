import React, { useState, useMemo } from "react";
import { 
  Building, 
  Coins, 
  Wallet, 
  ArrowUpRight, 
  HelpCircle, 
  BookmarkCheck, 
  Sliders, 
  Check,
  TrendingUp,
  Award
} from "lucide-react";
import { MutualFund, UserPortfolio } from "../types";

interface FundManagersProps {
  portfolio: UserPortfolio;
  onInvestFund: (fundId: string, amount: number) => { success: boolean; message: string };
}

export default function FundManagers({
  portfolio,
  onInvestFund
}: FundManagersProps) {
  const [selectedFundId, setSelectedFundId] = useState<string>("vet-griffin30");
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(50000);
  const [investmentYears, setInvestmentYears] = useState<number>(10);
  const [investAmount, setInvestAmount] = useState<string>("250000");
  const [investMessage, setInvestMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const funds: MutualFund[] = [
    {
      id: "vet-griffin30",
      name: "Vetiva Griffin 30 ETF",
      type: "ETF",
      nav: 31.85,
      ytdReturn: 14.50,
      threeYearReturn: 16.20,
      risk: "High",
      description: "Replicates the performance tracker of the NGX 30 Index, capturing the thirty largest capital companies listed in Nigeria."
    },
    {
      id: "vet-banking",
      name: "Vetiva Banking ETF",
      type: "ETF",
      nav: 9.45,
      ytdReturn: 18.90,
      threeYearReturn: 20.40,
      risk: "High",
      description: "Fully tracks the NGX Banking Sector index. Comprises leading tier-1 systemic banking groups undergoing capital thresholds upgrades."
    },
    {
      id: "vet-fixedinc",
      name: "Vetiva Fixed Income Fund",
      type: "Bond",
      nav: 124.50,
      ytdReturn: 15.80,
      threeYearReturn: 14.90,
      risk: "Medium",
      description: "Actively managed mutual fund investing in highly secure sovereign credit instruments, corporate debt trust issuances, and treasury bills."
    },
    {
      id: "vet-money",
      name: "Vetiva Money Market Fund",
      type: "Money Market",
      nav: 1.00,
      ytdReturn: 13.40,
      threeYearReturn: 12.85,
      risk: "Low",
      description: "A highly defensive investment vehicle designed to preserve principal capital while distributing dynamic yields sourced from short-term bills."
    }
  ];

  // Active highlighted fund details
  const activeFund = useMemo(() => {
    return funds.find(f => f.id === selectedFundId) || funds[0];
  }, [selectedFundId]);

  // Compute Wealth compound projections based on slider inputs
  const wealthProjection = useMemo(() => {
    const rate = activeFund.threeYearReturn / 100;
    const monthlyRate = rate / 12;
    const months = investmentYears * 12;
    
    // Formula for Compounded Future Value with recurring monthly deposits (Annuity Future Value)
    // FV = P * [ ((1 + r)^n - 1) / r ] * (1 + r)
    let futureValue = 0;
    if (monthlyRate > 0) {
      futureValue = monthlyDeposit * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    } else {
      futureValue = monthlyDeposit * months;
    }

    const totalCost = monthlyDeposit * months;
    const totalGains = Math.max(0, futureValue - totalCost);

    // Build values over intervals for tracking chart bars
    const yearlyIntervals = [];
    for (let yr = 1; yr <= investmentYears; yr += Math.max(1, Math.floor(investmentYears / 5))) {
      const yrMonths = yr * 12;
      let val = 0;
      if (monthlyRate > 0) {
        val = monthlyDeposit * (((Math.pow(1 + monthlyRate, yrMonths) - 1) / monthlyRate) * (1 + monthlyRate));
      } else {
        val = monthlyDeposit * yrMonths;
      }
      yearlyIntervals.push({
        year: yr,
        cost: monthlyDeposit * yrMonths,
        value: val
      });
    }

    return {
      totalCost,
      futureValue,
      totalGains,
      intervals: yearlyIntervals
    };
  }, [activeFund, monthlyDeposit, investmentYears]);

  // Handle Mutual Fund investment
  const handleInvestInFund = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(investAmount);
    if (!amount || amount <= 0) {
      setInvestMessage({ type: "error", text: "Please enter a valid investment principal amount." });
      return;
    }

    const { success, message } = onInvestFund(activeFund.id, amount);
    if (success) {
      setInvestMessage({ type: "success", text: message });
      setTimeout(() => setInvestMessage(null), 4000);
    } else {
      setInvestMessage({ type: "error", text: message });
    }
  };

  // Find user holdings for the active fund
  const userFundHoldings = useMemo(() => {
    return portfolio.fundsInvested.filter(f => f.fundId === activeFund.id);
  }, [portfolio, activeFund]);

  const totalFundUnitsOwned = useMemo(() => {
    return userFundHoldings.reduce((sum, h) => sum + h.units, 0);
  }, [userFundHoldings]);

  const totalFundCurrentValue = totalFundUnitsOwned * activeFund.nav;

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-200">
      
      {/* Editorial Title */}
      <div>
        <h2 className="text-2xl font-display font-medium text-white tracking-tight">Vetiva Fund Managers</h2>
        <p className="text-sm text-brand-navy-300 mt-1 max-w-2xl">
          Empowering financial freedom with award-winning mutual funds and index trackers. Backtest compound targets, and allocate wealth.
        </p>
      </div>

      {/* Funds Catalogue Cards GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="funds-grid">
        {funds.map((fund) => {
          const isSelected = fund.id === selectedFundId;
          return (
            <div
              key={fund.id}
              id={`fund-card-${fund.id}`}
              onClick={() => setSelectedFundId(fund.id)}
              className={`p-5 rounded-xl border cursor-pointer transition-all ${
                isSelected 
                  ? "bg-brand-navy-900 border-brand-gold-500 glow-gold" 
                  : "bg-brand-navy-900/40 border-brand-navy-850 hover:border-brand-navy-700"
              }`}
            >
              <div className="flex justify-between items-start">
                <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-mono tracking-wider ${
                  fund.type === "ETF" 
                    ? "bg-brand-maroon-900/70 text-brand-gold-100" 
                    : "bg-brand-navy-950 text-brand-navy-300"
                }`}>
                  {fund.type}
                </span>
                <span className="text-[11px] font-mono font-semibold text-emerald-400">
                  {fund.ytdReturn.toFixed(1)}% YTD
                </span>
              </div>
              
              <h3 className="text-sm font-display font-semibold text-white mt-3 select-none leading-snug">{fund.name}</h3>
              <p className="text-xs text-brand-navy-300 font-mono mt-1">NAV: ₦{fund.nav.toLocaleString()}</p>
              
              <div className="mt-4 pt-3 border-t border-brand-navy-850 flex justify-between text-[11px] text-brand-navy-350">
                <span>Risk rating:</span>
                <span className={`font-semibold ${
                  fund.risk === "High" ? "text-rose-400" : fund.risk === "Medium" ? "text-amber-400" : "text-emerald-400"
                }`}>{fund.risk}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Calculator Slider Modeling and Invest Split panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Projection Slider modeling (7 columns) */}
        <div className="lg:col-span-8 bg-brand-navy-900/60 border border-brand-navy-850 rounded-xl p-6 space-y-6">
          <div className="flex justify-between items-baseline border-b border-brand-navy-800 pb-3">
            <h3 className="text-base font-display font-medium text-white flex items-center space-x-2">
              <Sliders className="w-5 h-5 text-brand-gold-400" />
              <span>Investment Compound Target Modeler</span>
            </h3>
            <span className="text-xs font-mono text-brand-gold-400 font-semibold">{activeFund.name} ({activeFund.threeYearReturn.toFixed(1)}% CAGR)</span>
          </div>

          <div className="space-y-6">
            {/* Slider 1: Recurring Amount */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-brand-navy-300">Monthly Contribution:</span>
                <span className="font-mono font-bold text-white">
                  {monthlyDeposit.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })}
                </span>
              </div>
              <input
                type="range"
                min="5000"
                max="500000"
                step="5000"
                id="deposit-slider"
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                className="w-full h-1.5 bg-brand-navy-950 rounded-lg appearance-none cursor-pointer accent-brand-gold-400"
              />
              <div className="flex justify-between text-[10px] text-brand-navy-400 font-mono">
                <span>₦5,000</span>
                <span>₦250,000</span>
                <span>₦500,000</span>
              </div>
            </div>

            {/* Slider 2: Duration years */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-brand-navy-300">Target Timeframe Months/Years:</span>
                <span className="font-mono font-bold text-white">{investmentYears} Years</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                id="years-slider"
                value={investmentYears}
                onChange={(e) => setInvestmentYears(Number(e.target.value))}
                className="w-full h-1.5 bg-brand-navy-950 rounded-lg appearance-none cursor-pointer accent-brand-gold-400"
              />
              <div className="flex justify-between text-[10px] text-brand-navy-400 font-mono">
                <span>1 Year</span>
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          {/* Projection Indicator Outputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-brand-navy-950 border border-brand-navy-850 p-4 rounded-xl">
            <div>
              <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">Principal Cumulative Cost</p>
              <h4 className="text-base font-mono font-bold text-gray-200 mt-1">
                {wealthProjection.totalCost.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })}
              </h4>
            </div>
            <div>
              <p className="text-[10px] text-brand-gold-500 uppercase tracking-widest font-mono">Sim Compounded Value</p>
              <h4 className="text-base font-mono font-bold text-brand-gold-100 mt-1">
                {wealthProjection.futureValue.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })}
              </h4>
            </div>
            <div>
              <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-mono">Model Capital Gains</p>
              <h4 className="text-base font-mono font-bold text-emerald-400 mt-1">
                {wealthProjection.totalGains.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })}
              </h4>
            </div>
          </div>

          {/* Simple visual bar chart plotting compounding visual increments */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-navy-300">Wealth growth curve trend</h4>
            <div className="flex items-end justify-between h-40 pt-4 px-2 border-b border-brand-navy-800 bg-brand-navy-950/30 rounded-lg">
              {wealthProjection.intervals.map((item) => {
                const maxFV = wealthProjection.futureValue || 1;
                const costHeightMatch = (item.cost / maxFV) * 100;
                const fvHeightMatch = (item.value / maxFV) * 100;

                return (
                  <div key={item.year} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="relative w-7 sm:w-12 h-28 flex items-end justify-center space-x-1">
                      {/* Cost Bar */}
                      <div 
                        style={{ height: `${costHeightMatch}%` }} 
                        className="w-1.5 sm:w-3 bg-brand-navy-700 rounded-t transition-all duration-300 relative group"
                      >
                        <span className="hidden group-hover:block absolute bottom-full mb-1 left-12 transform -translate-x-1/2 bg-brand-navy-950 border border-brand-navy-800 text-[9px] px-1 py-0.5 rounded whitespace-nowrap z-50">
                          Cost: ₦{item.cost.toLocaleString()}
                        </span>
                      </div>
                      {/* FV Compounded Bar */}
                      <div 
                        style={{ height: `${fvHeightMatch}%` }} 
                        className="w-1.5 sm:w-3 bg-brand-gold-400 rounded-t transition-all duration-300 relative group"
                      >
                        <span className="hidden group-hover:block absolute bottom-full mb-1 left-12 transform -translate-x-1/2 bg-brand-navy-950 border border-brand-gold-400/30 text-[9px] px-1 py-0.5 rounded whitespace-nowrap z-50 text-brand-gold-400">
                          FV: ₦{item.value.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-brand-navy-300 font-mono">Yr {item.year}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-center space-x-6 text-[10px] font-mono text-brand-navy-300">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 bg-brand-navy-700 rounded"></span>
                <span>Cumulative Savings</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 bg-brand-gold-400 rounded text-brand-gold-400"></span>
                <span>Compounded Capital Balance</span>
              </span>
            </div>
          </div>

        </div>

        {/* Right Side: Allocation order desk panel (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Invest Ticket form */}
          <div className="bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 space-y-4 glow-gold">
            <div className="border-b border-brand-navy-800 pb-3">
              <span className="text-[9px] uppercase tracking-widest font-mono text-brand-gold-400">Fund Account Desk</span>
              <h3 className="text-base font-display font-semibold text-white mt-0.5">
                Fund Purchase Order
              </h3>
              <p className="text-xs text-brand-navy-300 mt-1">
                Purchase units of **{activeFund.name}**
              </p>
            </div>

            <form onSubmit={handleInvestInFund} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 mb-1.5">
                  Investment Capital (NGN)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="10000"
                    step="1000"
                    id="invest-amount-input"
                    value={investAmount}
                    onChange={(e) => setInvestAmount(e.target.value)}
                    className="w-full bg-brand-navy-950 border border-brand-navy-800 rounded-lg p-2.5 font-mono text-sm font-semibold text-white focus:outline-none focus:border-brand-gold-500 text-right pr-4"
                  />
                  <div className="absolute left-3 top-2.5 text-xs text-brand-navy-305 pointer-events-none">
                    ₦ PRINCIPAL
                  </div>
                </div>
                <div className="flex justify-between items-center text-[10px] text-brand-navy-300 font-mono mt-1 px-1">
                  <span>Minimum purchase ₦10,000</span>
                  <span>Cash balance: ₦{portfolio.cash.toLocaleString()}</span>
                </div>
              </div>

              {/* Purchase summary calculation fields */}
              <div className="bg-brand-navy-950/65 rounded-lg border border-brand-navy-850 p-3 space-y-2 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-brand-navy-300">Fund Net Asset Val:</span>
                  <span>₦{activeFund.nav.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-navy-300">Simulate acquired:</span>
                  <span className="text-brand-gold-100">
                    {(Number(investAmount || 0) / activeFund.nav).toFixed(3)} units
                  </span>
                </div>
                <div className="h-px bg-brand-navy-850"></div>
                <div className="flex justify-between text-white font-semibold">
                  <span>Authorized Cost:</span>
                  <span>₦{Number(investAmount || 0).toLocaleString()}</span>
                </div>
              </div>

              {/* Status prompt */}
              {investMessage && (
                <div 
                  id="invest-status-msg"
                  className={`p-3 rounded text-xs leading-relaxed border ${
                    investMessage.type === "success" 
                      ? "text-emerald-400 bg-emerald-950/20 border-emerald-900/30" 
                      : "text-rose-450 bg-rose-950/20 border-rose-900/30"
                  }`}
                >
                  {investMessage.text}
                </div>
              )}

              <button
                type="submit"
                id="invest-submit-btn"
                className="w-full py-3 bg-gradient-to-r from-brand-maroon-800 to-brand-maroon-600 hover:from-brand-maroon-600 hover:to-brand-maroon-500 text-white font-display font-bold text-xs tracking-wider rounded-lg border border-brand-gold-500/25 shadow-md active:translate-y-px transition-all"
              >
                SUBMIT FUND PURCHASE
              </button>
            </form>
          </div>

          {/* Active Fund Allocation portfolio status card */}
          <div className="bg-brand-navy-900/50 border border-brand-navy-850 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-display font-semibold text-white flex items-center space-x-1.5">
              <BookmarkCheck className="w-4 h-4 text-brand-gold-400" />
              <span>Investment Allocations Status</span>
            </h4>
            
            <div className="space-y-4">
              <div className="bg-brand-navy-950/50 border border-brand-navy-850 rounded-lg p-3 space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-brand-navy-300 block">{activeFund.symbol} Asset holdings</span>
                <div className="flex justify-between text-xs font-mono">
                  <span>Bought units:</span>
                  <span className="text-white font-bold">{totalFundUnitsOwned.toFixed(3)} units</span>
                </div>
                <div className="flex justify-between text-xs font-mono border-t border-brand-navy-850 pt-2">
                  <span>Current live value:</span>
                  <span className="text-brand-gold-100 font-bold">{totalFundCurrentValue.toLocaleString("en-NG", { style: "currency", currency: "NGN" })}</span>
                </div>
              </div>

              {/* Fund detail descriptions info block */}
              <div className="text-[11px] leading-relaxed text-brand-navy-300/90 bg-brand-navy-950/20 border border-brand-navy-850/60 p-3 rounded-lg space-y-1">
                <span className="font-semibold text-white block">Key prospectus details:</span>
                <p>{activeFund.description}</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
