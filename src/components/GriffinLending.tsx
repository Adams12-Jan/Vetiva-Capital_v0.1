import React, { useState, useMemo } from "react";
import { 
  Briefcase, 
  Wallet, 
  HelpCircle, 
  DollarSign, 
  Calendar, 
  ArrowUpRight, 
  Percent, 
  Info,
  Check
} from "lucide-react";

interface GriffinLendingProps {
  portfolioValue: number;
  cash: number;
  onGrantLoan: (amount: number) => { success: boolean; message: string };
}

export default function GriffinLending({
  portfolioValue,
  cash,
  onGrantLoan
}: GriffinLendingProps) {
  const [requestedLoan, setRequestedLoan] = useState<number>(100000);
  const [termMonths, setTermMonths] = useState<number>(12);
  const [loanStatus, setLoanStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // pre-approved limit is exactly 60% of their actual simulated stock holdings value (minimum ₦200,000 default if holdings are small)
  const preApprovedLimit = useMemo(() => {
    const calculated = portfolioValue * 0.60;
    return Math.max(250000, Number(calculated.toFixed(0)));
  }, [portfolioValue]);

  // Handle borrowing requested amount
  const handleRequestLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (requestedLoan > preApprovedLimit) {
      setLoanStatus({ type: "error", text: "Requested loan has exceeded your pre-approved credit ceiling limit." });
      return;
    }

    const { success, message } = onGrantLoan(requestedLoan);
    if (success) {
      setLoanStatus({ type: "success", text: message });
      setTimeout(() => setLoanStatus(null), 4000);
    } else {
      setLoanStatus({ type: "error", text: message });
    }
  };

  // Compute Loan compounding or interest distributions
  // R = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
  const amortizationDetails = useMemo(() => {
    const p = requestedLoan || 10000;
    const annualRate = 0.115; // 11.5% fixed
    const monthlyRate = annualRate / 12;
    const n = termMonths;

    let monthlyPayment = 0;
    if (monthlyRate > 0) {
      monthlyPayment = p * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    } else {
      monthlyPayment = p / n;
    }

    const totalRepayment = monthlyPayment * n;
    const totalInterest = totalRepayment - p;

    // Generate monthly row balances
    const rows = [];
    let remainingPrincipal = p;
    for (let month = 1; month <= Math.min(12, n); month++) {
      const interestPayment = remainingPrincipal * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      remainingPrincipal = Math.max(0, remainingPrincipal - principalPayment);
      
      rows.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance: remainingPrincipal
      });
    }

    return {
      monthlyPayment,
      totalRepayment,
      totalInterest,
      rows
    };
  }, [requestedLoan, termMonths]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-200 font-sans">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-display font-medium text-white tracking-tight">Griffin Structured Consumer Finance</h2>
        <p className="text-sm text-brand-navy-300 mt-1 max-w-2xl">
          Convert stock equity values into immediate liquidity. Unlock flexible collateralized debt parameters at preapproved rates.
        </p>
      </div>

      {/* Credit Limits Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-brand-navy-900 border border-brand-navy-850 p-5 rounded-xl">
        <div className="space-y-1">
          <p className="text-[10px] text-brand-navy-300 uppercase tracking-widest font-mono">Your Equities Collateral</p>
          <h4 className="text-xl font-mono font-bold text-white">
            {portfolioValue.toLocaleString("en-NG", { style: "currency", currency: "NGN" })}
          </h4>
          <span className="text-[11px] text-brand-navy-350 font-mono block">60% Loan-to-Value (LTV) limit</span>
        </div>
        <div className="space-y-1 border-t md:border-t-0 md:border-l border-brand-navy-800 pt-3 md:pt-0 md:pl-4">
          <p className="text-[10px] text-brand-gold-500 uppercase tracking-widest font-mono">Pre-Approved Limit Ceiling</p>
          <h4 className="text-xl font-mono font-bold text-brand-gold-100">
            {preApprovedLimit.toLocaleString("en-NG", { style: "currency", currency: "NGN" })}
          </h4>
          <span className="text-[11px] text-emerald-400 font-mono block flex items-center space-x-1">
            <span>Dynamic pre-approved asset leverage</span>
          </span>
        </div>
        <div className="space-y-1 border-t md:border-t-0 md:border-l border-brand-navy-800 pt-3 md:pt-0 md:pl-4">
          <p className="text-[10px] text-brand-navy-305 uppercase tracking-widest font-mono">Interest Margin Rate</p>
          <h4 className="text-xl font-mono font-bold text-white">
            11.50% FIXED
          </h4>
          <span className="text-[11px] text-brand-navy-355 font-mono block">Compounded monthly per annum</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Input sliders form */}
        <div className="lg:col-span-5 bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 space-y-4 glow-maroon">
          <div className="border-b border-brand-navy-800 pb-2">
            <h3 className="text-base font-display font-semibold text-white">Request Structured Liquidity</h3>
            <p className="text-xs text-brand-navy-300 mt-1">Specify parameters for your margin-backed borrowing ticket.</p>
          </div>

          <form onSubmit={handleRequestLoan} className="space-y-5 text-xs font-sans">
            {/* Slider 1: Loan amount */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-brand-navy-300">Borrow Amount:</span>
                <span className="font-mono font-bold text-white">
                  {requestedLoan.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max={preApprovedLimit}
                step="10000"
                id="loan-slider"
                value={requestedLoan > preApprovedLimit ? preApprovedLimit : requestedLoan}
                onChange={(e) => setRequestedLoan(Number(e.target.value))}
                className="w-full h-1.5 bg-brand-navy-950 rounded-lg appearance-none cursor-pointer accent-brand-gold-400"
              />
              <div className="flex justify-between text-[10px] text-brand-navy-400 font-mono">
                <span>₦50,000</span>
                <span>Pre-approved ceiling: ₦{preApprovedLimit.toLocaleString()}</span>
              </div>
            </div>

            {/* Slider 2: Term duration */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-brand-navy-300">Payback Term length:</span>
                <span className="font-mono font-bold text-white">{termMonths} Months</span>
              </div>
              <input
                type="range"
                min="3"
                max="24"
                step="3"
                id="term-slider"
                value={termMonths}
                onChange={(e) => setTermMonths(Number(e.target.value))}
                className="w-full h-1.5 bg-brand-navy-950 rounded-lg appearance-none cursor-pointer accent-brand-gold-400"
              />
              <div className="flex justify-between text-[10px] text-brand-navy-400 font-mono">
                <span>3 Months</span>
                <span>12 Months</span>
                <span>24 Months</span>
              </div>
            </div>

            {/* Amortization Payout Summary indicator */}
            <div className="bg-brand-navy-950 border border-brand-navy-850 rounded-lg p-3.5 space-y-2.5 font-mono">
              <div className="flex justify-between">
                <span className="text-brand-navy-300">Monthly Payout:</span>
                <span className="text-brand-gold-100 font-bold text-sm">
                  ₦{amortizationDetails.monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-brand-navy-300">Compounded Pnl Interest:</span>
                <span>₦{amortizationDetails.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="h-px bg-brand-navy-850"></div>
              <div className="flex justify-between font-bold text-white text-[11px]">
                <span>Total Repay Balance:</span>
                <span>₦{amortizationDetails.totalRepayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Status MSG */}
            {loanStatus && (
              <div 
                id="loan-status-box"
                className={`p-3 rounded text-xs leading-relaxed border ${
                  loanStatus.type === "success" 
                    ? "text-emerald-400 bg-emerald-950/20 border-emerald-900/30" 
                    : "text-rose-450 bg-rose-950/20 border-rose-900/30"
                }`}
              >
                {loanStatus.text}
              </div>
            )}

            <button
              type="submit"
              id="credit-drawdown-btn"
              className="w-full py-3 bg-gradient-to-r from-brand-maroon-800 to-brand-maroon-600 hover:from-brand-maroon-600 hover:to-brand-maroon-500 text-white font-display font-medium text-xs tracking-wider rounded-lg border border-brand-gold-500/20 shadow-md transition-all uppercase"
            >
              Drawdown Capital to Portfolio
            </button>
          </form>
        </div>

        {/* Right: Amortization Schedule table (7 columns) */}
        <div className="lg:col-span-7 bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-base font-display font-semibold text-white">Compound Repayment Schedule</h3>
            <p className="text-xs text-brand-navy-300 mt-0.5">Amortization detail for the initial {termMonths} months of margin liability.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-brand-navy-800 text-brand-navy-300 text-[10px] uppercase tracking-wider pb-2">
                  <th className="pb-2">Month</th>
                  <th className="pb-2 text-right">Repayment Due</th>
                  <th className="pb-2 text-right font-normal">Principal component</th>
                  <th className="pb-2 text-right font-normal text-rose-455">Interest component</th>
                  <th className="pb-2 text-right">Outstanding balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-navy-850/60 leading-normal">
                {amortizationDetails.rows.map((row) => (
                  <tr key={row.month} className="hover:bg-brand-navy-850/20">
                    <td className="py-2.5">Month {row.month}</td>
                    <td className="py-2.5 text-right font-bold text-white">
                      ₦{row.payment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-2.5 text-right text-gray-300 font-normal">
                      ₦{row.principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-2.5 text-right text-rose-400 font-normal">
                      ₦{row.interest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-2.5 text-right text-brand-gold-100 font-bold">
                      ₦{row.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Collateral Risk disclaimer */}
          <div className="border-t border-brand-navy-800 pt-3 flex items-start space-x-2 text-[10px] text-brand-navy-350 leading-relaxed font-sans">
            <Info className="w-5 h-5 text-brand-gold-400 shrink-0" />
            <p>
              **Margin Collateral Risk Notice**: Credit drawdowns are secured in priority against your sim equities holdings. If stock holdings deprecate below a 30% margin threshold, simulated maintenance calls may issue to preserve parity.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
