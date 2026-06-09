import { 
  Building, 
  Coins, 
  ShieldCheck, 
  Briefcase, 
  HelpCircle, 
  TrendingUp, 
  FileText, 
  ArrowRight,
  TrendingDown,
  Sparkles,
  BookOpen,
  DollarSign
} from "lucide-react";
import { Stock, NewsItem } from "../types";

interface MainOverviewProps {
  setActiveTab: (tab: string) => void;
  index: { points: number; change: number; changePercent: number; name: string };
  stocks: Stock[];
  news: NewsItem[];
  cash: number;
  portfolioValue: number;
}

export default function MainOverview({
  setActiveTab,
  index,
  stocks,
  news,
  cash,
  portfolioValue
}: MainOverviewProps) {
  
  const totalWealth = cash + portfolioValue;
  const growthStocks = [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 3);
  const dipStocks = [...stocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 3);

  const divisions = [
    {
      id: "securities",
      title: "Vetiva Securities",
      badge: "NGX Brokerage",
      desc: "Full-service stockbrokerage and dealing engine providing premium execution, algorithmic order management, and live portfolios.",
      icon: TrendingUp,
      cta: "Trade Simulated Equities",
      color: "from-brand-maroon-900 to-brand-maroon-800"
    },
    {
      id: "funds",
      title: "Vetiva Fund Managers",
      badge: "Wealth & ETFs",
      desc: "Flagship exchange traded funds (ETFs) and managed mutual funds compound capital over time. Calculate and backtest wealth projections.",
      icon: Coins,
      cta: "Project & Invest",
      color: "from-brand-navy-900 to-brand-navy-800"
    },
    {
      id: "trustees",
      title: "Vetiva Trustees",
      badge: "Estate & Fiduciary",
      desc: "Professional fiduciary backing, corporate bond trust coordination, trust deeds drafting, and digital private will creators.",
      icon: ShieldCheck,
      cta: "Structure Fiduciary Trust",
      color: "from-brand-navy-950 to-brand-navy-900"
    },
    {
      id: "lending",
      title: "Griffin Structured Finance",
      badge: "Credit Solutions",
      desc: "Unlocking fast capital. Request liquidity backed directly by your active stock holdings with simulated low pre-approved rates.",
      icon: Briefcase,
      cta: "Request Credits",
      color: "from-brand-maroon-950 to-brand-maroon-900"
    }
  ];

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in text-gray-200">
      
      {/* Editorial Corporate Greeting Hero */}
      <div className="relative rounded-2xl overflow-hidden bg-brand-navy-900 border border-brand-navy-800 p-8 sm:p-12 glow-gold">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-maroon-900/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold-500/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold text-brand-gold-400 bg-brand-gold-500/10 border border-brand-gold-500/25">
              <Sparkles className="w-3 h-3" />
              <span>Global FinTech & Capital Systems</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-medium text-white tracking-tight leading-none">
              Investment solutions for a <span className="text-brand-gold-400 font-semibold italic">brighter future</span>.
            </h1>
            <p className="text-brand-navy-300 text-sm sm:text-base max-w-xl leading-relaxed">
              We are passionately professional. Unlock financial freedom through institutional-grade private equity backing, automated asset allocation modeling, and direct Securities pipelines.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setActiveTab("securities")}
                className="bg-gradient-to-r from-brand-maroon-800 to-brand-maroon-600 hover:from-brand-maroon-600 hover:to-brand-maroon-500 text-white font-display text-sm font-semibold tracking-wide py-3 px-6 rounded-lg shadow-md border border-brand-gold-400/20 active:translate-y-px transition-all flex items-center space-x-2"
                id="hero-trade-btn"
              >
                <span>Launch Order Desk</span>
                <ArrowRight className="w-4 h-4 text-brand-gold-100" />
              </button>
              <button
                onClick={() => setActiveTab("advisor")}
                className="bg-brand-navy-800 hover:bg-brand-navy-750 text-white font-display text-sm font-semibold py-3 px-6 rounded-lg shadow border border-brand-navy-700 transition-colors flex items-center space-x-2"
                id="hero-ai-btn"
              >
                <span>Consult Custom AI Desk</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-brand-navy-950 p-5 rounded-xl border border-brand-navy-850">
              <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">Sim Portfolio Value</p>
              <h3 className="text-xl sm:text-2xl font-mono font-bold text-white mt-1">
                {portfolioValue.toLocaleString("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 })}
              </h3>
              <p className="text-[11px] text-emerald-400 flex items-center mt-2 font-mono">
                Active simulated balance sheet
              </p>
            </div>

            <div className="bg-brand-navy-950 p-5 rounded-xl border border-brand-navy-850">
              <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">NGX Composite</p>
              <h3 className="text-xl sm:text-2xl font-mono font-bold text-white mt-1">
                {index.points.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </h3>
              <p className={`text-[11px] font-mono flex items-center mt-2 ${index.changePercent >= 0 ? "text-emerald-400" : "text-rose-450"}`}>
                {index.changePercent >= 0 ? "+" : ""}{index.changePercent.toFixed(2)}% Trade Tick
              </p>
            </div>

            <div className="col-span-2 bg-gradient-to-br from-brand-maroon-950 to-brand-navy-950 p-5 rounded-xl border border-brand-navy-850/60">
              <p className="text-[10px] text-brand-gold-400 uppercase tracking-widest font-mono">VETIVA Flagship ETF</p>
              <div className="flex justify-between items-end mt-1">
                <div>
                  <h3 className="text-xl font-display font-medium text-white">Vetiva Griffin 30 ETF</h3>
                  <p className="text-[11px] text-brand-navy-300 font-mono mt-0.5">Top-30 High liquidity listing</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-base font-semibold text-brand-gold-100">₦31.85</p>
                  <span className="text-[10px] font-mono text-emerald-400">+0.79%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Corporate Service Hubs */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-baseline">
          <div>
            <h2 className="text-2xl font-display font-medium text-white tracking-tight">Our Core Services</h2>
            <p className="text-sm text-brand-navy-300 mt-1 max-w-xl">Five primary strategic corporate offerings built with premium software systems for modern wealth management.</p>
          </div>
          <button 
            onClick={() => setActiveTab("advisor")}
            className="text-xs font-semibold text-brand-gold-400 hover:text-brand-gold-100 transition-colors mt-2 sm:mt-0 flex items-center space-x-1"
          >
            <span>Ask our AI Advisor for guidance</span>
            <span>&rarr;</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2" id="services-grid">
          {divisions.map((div) => {
            const IconComponent = div.icon;
            return (
              <div 
                key={div.id}
                id={`overview-card-${div.id}`}
                className="bg-brand-navy-900/60 rounded-xl border border-brand-navy-850 p-6 glow-maroon transition-all hover:border-brand-gold-500/30 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-brand-navy-950 rounded-xl border border-brand-navy-800">
                      <IconComponent className="w-6 h-6 text-brand-gold-400 group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase border border-brand-navy-800 px-2.5 py-1 rounded bg-brand-navy-950 text-brand-navy-300">
                      {div.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-medium text-white group-hover:text-brand-gold-100 transition-colors">{div.title}</h3>
                    <p className="text-xs text-brand-navy-300 mt-2 leading-relaxed">{div.desc}</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-brand-navy-850/60 flex justify-between items-center text-xs">
                  <span className="text-brand-gold-400 font-medium font-mono group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1 cursor-pointer" onClick={() => setActiveTab(div.id)}>
                    <span>{div.cta}</span>
                    <span>&rarr;</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tickers Gainers/Losers and News Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        
        {/* Gainers & Losers Leaderboard */}
        <div className="bg-brand-navy-900/50 rounded-xl border border-brand-navy-850 p-6 space-y-4 lg:col-span-1">
          <h3 className="text-base font-display font-medium text-white border-b border-brand-navy-800 pb-2 flex items-center space-x-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>NGX Dynamic Leaderboard</span>
          </h3>
          
          <div className="space-y-5">
            {/* Gainers */}
            <div className="space-y-2">
              <h4 className="text-xs uppercase font-mono tracking-widest text-emerald-400 text-[10px]">Top Active Movers</h4>
              <div className="space-y-2.5">
                {growthStocks.map(s => (
                  <div key={s.symbol} className="flex justify-between items-center text-xs" onClick={() => setActiveTab("securities")}>
                    <div className="cursor-pointer hover:text-white">
                      <p className="font-medium">{s.symbol}</p>
                      <p className="text-[10px] text-brand-navy-300 font-mono">₦{s.price.toFixed(2)}</p>
                    </div>
                    <span className="font-mono text-emerald-400 bg-emerald-950/45 px-2 py-0.5 rounded text-[10px]">
                      +{s.changePercent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Losers */}
            <div className="space-y-2 pt-2 border-t border-brand-navy-850">
              <h4 className="text-xs uppercase font-mono tracking-widest text-rose-450 text-[10px]">Technical Retracements</h4>
              <div className="space-y-2.5">
                {dipStocks.map(s => (
                  <div key={s.symbol} className="flex justify-between items-center text-xs" onClick={() => setActiveTab("securities")}>
                    <div className="cursor-pointer hover:text-white">
                      <p className="font-medium">{s.symbol}</p>
                      <p className="text-[10px] text-brand-navy-300 font-mono">₦{s.price.toFixed(2)}</p>
                    </div>
                    <span className="font-mono text-rose-450 bg-rose-950/45 px-2 py-0.5 rounded text-[10px]">
                      {s.changePercent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Real-time Market Intelligence & Reports Card (Lg Col-Span 2) */}
        <div className="bg-brand-navy-900/50 rounded-xl border border-brand-navy-850 p-6 space-y-4 lg:col-span-2">
          <div className="flex justify-between items-baseline border-b border-brand-navy-800 pb-2">
            <h3 className="text-base font-display font-medium text-white flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-brand-gold-400" />
              <span>Market Intelligence Highlights</span>
            </h3>
            <span className="text-[10px] font-mono text-brand-navy-300">Vetiva Realtime Feeder</span>
          </div>

          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
            {news.map((item) => (
              <div key={item.id} className="p-4 rounded-lg bg-brand-navy-950/50 border border-brand-navy-850 text-xs hover:border-brand-navy-700 transition-colors space-y-2">
                <div className="flex justify-between items-center">
                  <span className={`px-2 py-0.5 rounded-[4px] text-[9px] uppercase tracking-wider font-mono ${
                    item.impact === "positive" 
                      ? "text-emerald-400 bg-emerald-950/30" 
                      : item.impact === "negative" 
                        ? "text-rose-400 bg-rose-950/30" 
                        : "text-brand-gold-400 bg-brand-gold-500/10"
                  }`}>
                    {item.sectorAffected || "Macro"} Desk
                  </span>
                  <span className="text-[10px] text-brand-navy-300 font-mono">{item.timestamp}</span>
                </div>
                <h4 className="font-display font-semibold text-sm text-white">{item.title}</h4>
                <p className="text-brand-navy-300 text-[11px] leading-relaxed">{item.content}</p>
                <div className="flex justify-between items-center text-[10px] text-brand-navy-350 font-mono pt-1">
                  <span>Source: {item.source}</span>
                  <span className={`font-semibold uppercase tracking-widest ${
                    item.impact === "positive" ? "text-emerald-400" : item.impact === "negative" ? "text-rose-400" : "text-brand-gold-400"
                  }`}>{item.impact} influence</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
