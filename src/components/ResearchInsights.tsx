import { useState, useEffect } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  BookOpen, 
  ChevronRight, 
  FileSearch,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { ResearchBrief } from "../types";

export default function ResearchInsights() {
  const [brief, setBrief] = useState<ResearchBrief | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchBrief = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/research/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (!response.ok) {
        throw new Error("Failed to compile capital analysis briefing.");
      }
      const data = await response.json();
      setBrief(data);
    } catch (e: any) {
      console.error(e);
      setErrorMsg("Failed to synchronize chief researcher's briefing board: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch brief on load
  useEffect(() => {
    fetchBrief();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-gray-200">
      
      {/* Title */}
      <div className="flex justify-between items-start border-b border-brand-navy-800 pb-3 flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-display font-medium text-white tracking-tight">Vetiva proprietary Research Desk</h2>
          <p className="text-sm text-brand-navy-300 mt-1 max-w-xl">
            Institutional macro analysis, capital indexes trackers, and chief economist executive morning briefings generated live.
          </p>
        </div>

        <button
          onClick={fetchBrief}
          disabled={loading}
          className="px-4 py-2 bg-brand-maroon-805 hover:bg-brand-maroon-600 disabled:opacity-50 text-white rounded-lg border border-brand-gold-500/20 text-xs font-semibold tracking-wide flex items-center space-x-1.5 active:translate-y-px transition-all shrink-0"
          id="regenerate-brief-btn"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-brand-gold-100 ${loading ? "animate-spin" : ""}`} />
          <span>{loading ? "Compiling Intelligence..." : "Refresh Desk Brief"}</span>
        </button>
      </div>

      {loading && !brief ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-12 h-12 rounded-full border-2 border-t-brand-gold-400 border-r-transparent border-l-transparent border-b-transparent animate-spin mx-auto"></div>
          <p className="text-xs text-brand-navy-300 font-mono">Consolidating simulated indices and seeding automated research models...</p>
        </div>
      ) : errorMsg ? (
        <div className="p-4 bg-rose-950/20 border border-rose-900/30 rounded-lg text-rose-455 text-xs flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : brief ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left: General Commentary Summary (8 cols) */}
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
            
            {/* Lead Brief Draft */}
            <div className="bg-brand-navy-900/60 border border-brand-navy-850 rounded-xl p-6 space-y-4 shadow-sm flex-1">
              <div className="flex justify-between items-center border-b border-brand-navy-800 pb-3">
                <span className="text-[10px] uppercase tracking-widest font-mono text-brand-gold-400 flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Executive Morning Desk Note</span>
                </span>
                <span className="text-[10px] font-mono text-brand-navy-300">Generated {brief.generatedTime}</span>
              </div>

              {/* Main Text Markdown summary output */}
              <div className="space-y-4 text-xs sm:text-sm text-brand-navy-100 leading-relaxed text-left font-sans">
                {loading ? (
                  <div className="space-y-2 animate-pulse py-4">
                    <div className="h-4 bg-brand-navy-850 rounded w-full"></div>
                    <div className="h-4 bg-brand-navy-850 rounded w-5/6"></div>
                    <div className="h-4 bg-brand-navy-850 rounded w-4/5"></div>
                  </div>
                ) : (
                  <p className="whitespace-pre-line text-[13.5px] font-sans">
                    {brief.summary}
                  </p>
                )}
              </div>

              {/* Brief tags */}
              <div className="pt-3 flex flex-wrap gap-2 text-[10px] font-mono leading-tight">
                <span className="px-2.5 py-1 rounded bg-brand-navy-950 text-gray-400 border border-brand-navy-850">
                  Securities Analyst coverage: Active
                </span>
                <span className="px-2.5 py-1 rounded bg-brand-navy-950 text-gray-400 border border-brand-navy-850">
                  Macro Desk: Underweight inflation indices
                </span>
              </div>
            </div>

            {/* Quick Sector Sentiments Table */}
            <div className="bg-brand-navy-900/40 border border-brand-navy-850/60 rounded-xl p-6 space-y-4 shadow-inner">
              <h3 className="text-sm font-display font-medium text-white flex items-center space-x-1.5">
                <BarChart3 className="w-4 h-4 text-brand-gold-400" />
                <span>Sector Sentiment Covenants</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-brand-navy-800 text-brand-navy-300 text-[9px] uppercase tracking-widest">
                      <th className="pb-2">Strategic Sector</th>
                      <th className="pb-2 text-center">Desk Sentiment</th>
                      <th className="pb-2 text-right">Top Pick Equities</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-navy-850/60 leading-normal">
                    {brief.sectorAnalysis.map((sa, idx) => (
                      <tr key={idx} className="hover:bg-brand-navy-850/20">
                        <td className="py-2.5 font-sans font-semibold text-white">{sa.sector} Desk</td>
                        <td className="py-2.5 text-center">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-brand-navy-950 border border-brand-navy-850 text-brand-gold-400">
                            {sa.sentiment}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-bold text-brand-gold-100">{sa.topStock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* Right: Indicators and sentiment status charts (4 cols) */}
          <div className="lg:col-span-4 bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 space-y-6 flex flex-col justify-between">
            
            {/* Sentiments status card */}
            <div className="space-y-3">
              <span className="text-[9px] uppercase tracking-widest font-mono text-brand-navy-300">Desk Tone</span>
              <h4 className="text-sm font-display font-semibold text-white">Aggregated Market Tone</h4>
              
              <div className="bg-brand-navy-950 p-4 rounded-xl border border-brand-navy-850 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-brand-navy-300 font-mono">Simulated index trends</p>
                  <p className={`text-base font-display font-bold mt-0.5 uppercase ${
                    brief.marketSentiment === "Bullish" ? "text-emerald-400" : brief.marketSentiment === "Bearish" ? "text-rose-400" : "text-amber-400"
                  }`}>
                    {brief.marketSentiment}
                  </p>
                </div>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center border ${
                  brief.marketSentiment === "Bullish" ? "border-emerald-500/20 bg-emerald-950/20 text-emerald-400" : brief.marketSentiment === "Bearish" ? "border-rose-500/20 bg-rose-950/20 text-rose-450" : "border-amber-500/20 bg-amber-950/20 text-amber-400"
                }`}>
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Index summary indicators */}
            <div className="space-y-3 border-t border-brand-navy-850 pt-4">
              <h4 className="text-xs font-display font-semibold text-white uppercase tracking-wider text-[10px] text-brand-navy-300">Dynamic Indices Performance</h4>
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between p-2 rounded bg-brand-navy-950">
                  <span className="text-brand-navy-300">Index points:</span>
                  <span className="text-white font-bold">
                    {brief.ngxIndexStatus.indexPoints.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between p-2 rounded bg-brand-navy-950">
                  <span className="text-brand-navy-300">Absolute rate change:</span>
                  <span className={brief.ngxIndexStatus.change >= 0 ? "text-emerald-400 font-bold" : "text-rose-455 font-bold"}>
                    {brief.ngxIndexStatus.change >= 0 ? "+" : ""}{brief.ngxIndexStatus.change.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between p-2 rounded bg-brand-navy-950">
                  <span className="text-brand-navy-300">Percentage change:</span>
                  <span className={brief.ngxIndexStatus.changePercent >= 0 ? "text-emerald-400 font-bold" : "text-rose-455 font-bold"}>
                    {brief.ngxIndexStatus.changePercent >= 0 ? "+" : ""}{brief.ngxIndexStatus.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Movers Indicators lists */}
            <div className="space-y-3 border-t border-brand-navy-850 pt-4">
              <h4 className="text-xs font-display font-semibold text-white">Chief Movers Allocation Ledger</h4>
              
              <div className="space-y-2 text-xs">
                {/* Gainers */}
                <div className="flex flex-col space-y-1 font-mono">
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Top Sector Gainers:</span>
                  <p className="text-white text-[11px] leading-tight select-none">
                    {brief.topGainers.join(", ") || "DANGCEM, VETBANK"}
                  </p>
                </div>
                {/* Losers */}
                <div className="flex flex-col space-y-1 font-mono pt-1">
                  <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider">Top Sector Losers:</span>
                  <p className="text-white text-[11px] leading-tight select-none">
                    {brief.topLosers.join(", ") || "NESTLE, MTNN"}
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial credit footer */}
            <div className="text-[10px] text-brand-navy-350 leading-relaxed font-sans pt-3 border-t border-brand-navy-850">
              Research metrics reflect simulated execution lists under standard Securities broker mandates. Daily updates reflect active ticker histories.
            </div>

          </div>

        </div>
      ) : null}

    </div>
  );
}
