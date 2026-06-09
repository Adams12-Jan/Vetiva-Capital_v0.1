import { useState } from "react";
import { 
  TrendingUp, 
  Wallet, 
  HelpCircle, 
  Newspaper, 
  FileText, 
  ShieldCheck, 
  Globe, 
  DollarSign, 
  Menu, 
  X,
  PiggyBank
} from "lucide-react";
import { Stock } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  index: { points: number; change: number; changePercent: number; name: string };
  stocks: Stock[];
  cash: number;
  portfolioValue: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  index,
  stocks,
  cash,
  portfolioValue
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const formattedTotal = (cash + portfolioValue).toLocaleString("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2
  });

  const menuItems = [
    { id: "overview", label: "Gateway" },
    { id: "securities", label: "Securities Trading" },
    { id: "funds", label: "Fund Managers" },
    { id: "trustees", label: "Estate Trustees" },
    { id: "lending", label: "Structured Lending" },
    { id: "research", label: "Research Desk" },
    { id: "advisor", label: "AI Advisor" }
  ];

  return (
    <header className="bg-brand-navy-950 border-b border-brand-navy-800 text-white font-sans sticky top-0 z-50">
      {/* Top micro-bar for Index performance */}
      <div className="bg-brand-navy-900 px-4 py-1.5 text-xs flex justify-between items-center overflow-x-auto whitespace-nowrap scrollbar-none border-b border-brand-navy-800">
        <div className="flex items-center space-x-4">
          <span className="text-brand-navy-300 font-mono flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500 mr-1" />
            <span>NGX COG:</span>
          </span>
          <span className="font-mono font-semibold text-gray-200">
            {index.points.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <span className={`font-mono text-[11px] px-1 rounded ${index.change >= 0 ? "text-emerald-400 bg-emerald-950/40" : "text-rose-400 bg-rose-950/40"}`}>
            {index.change >= 0 ? "+" : ""}{index.change.toFixed(2)} ({index.changePercent >= 0 ? "+" : ""}{index.changePercent.toFixed(2)}%)
          </span>
        </div>
        <div className="flex items-center space-x-4 text-brand-navy-300 font-mono text-[11px]">
          <span>Institutional Wealth Partner</span>
          <span className="h-3 w-px bg-brand-navy-700"></span>
          <span className="text-brand-gold-400">Passionately Professional</span>
        </div>
      </div>

      {/* Stock Marquee Banner */}
      <div className="bg-brand-navy-950 border-b border-brand-navy-900 overflow-hidden relative h-9 flex items-center shadow-inner">
        <div className="flex whitespace-nowrap animate-ticker hover:[animation-play-state:paused] cursor-pointer">
          {/* Duplicate stock ticks to make endless scrolling gapless */}
          {[...stocks, ...stocks].map((stock, i) => (
            <div 
              key={`${stock.symbol}-${i}`} 
              className="inline-flex items-center space-x-2 px-6 border-r border-brand-navy-900 py-1"
              id={`ticker-${stock.symbol}-${i}`}
            >
              <span className="font-display font-medium text-xs text-white tracking-wider">{stock.symbol}</span>
              <span className="font-mono text-xs text-brand-gold-100">₦{stock.price.toFixed(2)}</span>
              <span className={`font-mono text-[10px] ${stock.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                {stock.changePercent >= 0 ? "▲" : "▼"} {Math.abs(stock.changePercent)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main NavBar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("overview")} id="brand-logo">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-maroon-800 to-brand-maroon-600 flex items-center justify-center border border-brand-gold-500 shadow-md">
              <span className="font-display font-bold text-lg text-brand-gold-100">V</span>
            </div>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="font-display font-bold text-xl tracking-wider text-white">VETIVA</span>
                <span className="text-brand-gold-400 font-display font-light text-xs tracking-widest hidden sm:inline">CAPITAL</span>
              </div>
              <p className="text-[9px] text-brand-navy-300 tracking-wider font-mono uppercase leading-tight">passionately professional</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1" id="desktop-nav">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-md text-xs font-medium tracking-wide transition-all ${
                  activeTab === item.id
                    ? "bg-brand-maroon-900 text-brand-gold-100 border-b-2 border-brand-gold-500"
                    : "text-brand-navy-300 hover:bg-brand-navy-900 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* User Portfolio Quick Bar */}
          <div className="hidden md:flex items-center space-x-4 bg-brand-navy-900 border border-brand-navy-800 rounded-lg px-3 py-1.5 shadow-sm">
            <div className="flex items-center space-x-2">
              <div className="p-1 rounded-md bg-brand-maroon-900/50 border border-brand-gold-500/20">
                <Wallet className="w-4 h-4 text-brand-gold-400" />
              </div>
              <div>
                <p className="text-[9px] text-brand-navy-300 uppercase tracking-widest font-mono">Sim Balance</p>
                <p className="font-mono text-xs font-semibold text-brand-gold-100">{formattedTotal}</p>
              </div>
            </div>
            <div className="h-6 w-px bg-brand-navy-800"></div>
            <button 
              onClick={() => setActiveTab("securities")}
              className="bg-brand-maroon-800 hover:bg-brand-maroon-600 border border-brand-gold-500/30 text-white font-display text-[11px] font-medium tracking-wide px-2.5 py-1 rounded transition-colors"
              id="trade-btn-header"
            >
              Order Desk
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-navy-300 hover:text-white hover:bg-brand-navy-900 focus:outline-none"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-navy-900 border-b border-brand-navy-800" id="mobile-nav-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                  activeTab === item.id
                    ? "bg-brand-maroon-900 text-brand-gold-100 border-l-4 border-brand-gold-500"
                    : "text-brand-navy-300 hover:bg-brand-navy-850 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Mobile Portfolio Indicator */}
            <div className="mt-4 pt-4 border-t border-brand-navy-800 px-3 pb-3">
              <div className="flex items-center space-x-3 mb-2">
                <Wallet className="w-5 h-5 text-brand-gold-400" />
                <div>
                  <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">SIMULATED NET WORTH</p>
                  <p className="font-mono text-sm font-bold text-white">{formattedTotal}</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setActiveTab("securities");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center bg-brand-maroon-800 hover:bg-brand-maroon-600 hover:text-white text-white font-display text-xs font-semibold py-2 px-4 rounded border border-brand-gold-500/20 shadow-md transition-colors"
              >
                Open Trading Board
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
