import { useState, useMemo } from "react";
import { 
  ShieldCheck, 
  FileText, 
  Scale, 
  Copy, 
  PenTool, 
  Check, 
  Download, 
  HelpCircle,
  Eye
} from "lucide-react";

export default function TrusteesPortal() {
  const [settlorName, setSettlorName] = useState<string>("Jane Doe Osoba");
  const [beneficiaries, setBeneficiaries] = useState<string>("Spouse (Tokunboh Osoba) and Children (Shola, Funke Osoba)");
  const [appointedExecutor, setAppointedExecutor] = useState<string>("Vetiva Trustees Limited");
  const [assets, setAssets] = useState<string>("Nigeria Land Registry Plot 44 Lekki, Vetiva Griffin 30 ETF Holdings (Units: 45,000), First Bank Shares (Simulated)");
  const [specialDirectives, setSpecialDirectives] = useState<string>("Educate children to tertiary degrees before lump-sum distribution of corpus at age 25.");
  const [copied, setCopied] = useState<boolean>(false);
  const [deedGenerated, setDeedGenerated] = useState<boolean>(false);

  // Compile formal Estate Trust deed document in markdown format
  const generatedDeedMarkDown = useMemo(() => {
    return `
# IN THE COURT OF FIDUCIARY JURISDICTION
## PRIVATE ESTATE TRUST DEED OF ESTATE SETTLEMENT

**THIS DEED OF PRIVATE TRUST AGREEMENT** is formulated on this 8th day of June 2026, by and between:

1. **THE SETTLOR**: **${settlorName || "[NAME]"}** of sound physical mind and disposition (hereinafter individually designated as the "Settlor"); and
2. **THE TRUSTEE**: **${appointedExecutor || "Vetiva Trustees Limited"}**, incorporated under laws of Nigeria and licensed of the SEC to govern estate, corporate bonds, and fiduciary settlements (hereinafter designated as the "Trustee").

---

### PREAMBLE OF INTENT & COVENANTS

**WHEREAS**, the Settlor is the legitimate title holder of specific assets listed in **Schedule A** appended hereto; and 
**WHEREAS**, the Settlor aims to secure legacy protection, corporate insolvency shielding, and wealth transfer continuity;
**NOW, THEREFORE**, it is agreed and declared as follows:

### ARTICLE I: DISPOSITION OF CORPUS & SETTLEMENTS
The Settlor hereby transfers, assigns, and delivers to the Trustee ALL property listings described under Schedule A for fiduciary preservation and management. Any accumulated capital gains, ETF yields, or land rents shall compound inside the principal Trust Settlement account.

### ARTICLE II: PRIMARY BENEFICIARIES & TRUST USES
The Trustee shall hold the Trust Corpus and compound interest on behalf of:
*   **Primary Beneficiary(ies)**: **${beneficiaries || "[BENEFICIARIES]"}**.
*   The assets shall be protected secure from general bankruptcy claims of any third party.

### ARTICLE III: SPECIAL FIDUCIARY DIRECTIVES & COVENANTS
The Settlor instructs of the Trustee specific execution guidelines:
> *"${specialDirectives || "[DIRECTIVES]"}"*

### ARTICLE IV: EXECUTOR DUTIES & DISCRETIONS
The Trustee (${appointedExecutor}) is vested with structural authority to trade equities, collect bond dividends, manage real property repairs, and file mandatory estate declarations.

---

### SCHEDULE A: SCHEDULE OF CODIFIED ASSETS
The following assets are hereby transferred into the legal custodianship of the Trustee:
1.  **Estate Properties**: ${assets || "Unspecified asset lists."}
2.  All accrued Vetiva simulation capital allocations.

---

**IN WITNESS WHEREOF**, the Settlor has hereunto set their hand and signature, and the Trustee has caused its corporate seal to be affixed the day and year first above written.

*   *Settlor Signature*: ____________________________
*   *For Trustee (${appointedExecutor})*: Corporate Seal Affixed June 2026.
    `;
  }, [settlorName, beneficiaries, appointedExecutor, assets, specialDirectives]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedDeedMarkDown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-200 font-sans">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-display font-medium text-white tracking-tight">Vetiva Executors & Trustees</h2>
        <p className="text-sm text-brand-navy-300 mt-1 max-w-2xl">
          Fiduciary security, estate preservation, and private trust creation. Draft an interactive digital trust blueprint for asset protection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Parameters Form inputs (5 columns) */}
        <div className="lg:col-span-5 bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 space-y-4 glow-gold">
          <div className="border-b border-brand-navy-800 pb-2.5">
            <h3 className="text-base font-display font-semibold text-white flex items-center space-x-1.5">
              <PenTool className="w-4 h-4 text-brand-gold-400" />
              <span>Trust Settlement parameters</span>
            </h3>
            <p className="text-xs text-brand-navy-300 mt-1">Structure details for a Legitimate Private Trust settle draft.</p>
          </div>

          <div className="space-y-4 text-xs font-sans">
            {/* Field 1: Settlor */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 font-medium">
                The Trust Settlor (Your Name)
              </label>
              <input
                type="text"
                id="settlor-input"
                value={settlorName}
                onChange={(e) => setSettlorName(e.target.value)}
                className="w-full bg-brand-navy-950 border border-brand-navy-804 rounded-lg p-2.5 text-white font-medium focus:outline-none focus:border-brand-gold-500"
              />
            </div>

            {/* Field 2: Appointed Executor */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 font-medium">
                Appointed Corporate Trustee
              </label>
              <select
                id="trustee-select"
                value={appointedExecutor}
                onChange={(e) => setAppointedExecutor(e.target.value)}
                className="w-full bg-brand-navy-950 border border-brand-navy-804 rounded-lg p-2.5 text-white font-medium focus:outline-none focus:border-brand-gold-500"
              >
                <option value="Vetiva Trustees Limited">Vetiva Trustees Limited (Licensed Fiduciary SEC)</option>
                <option value="Co-Trustee Joint Advisory">Co-Trustee Joint Advisory (Joint Bank & Trust)</option>
                <option value="Private Estate Administrator">Private Selected Individual Administrator</option>
              </select>
            </div>

            {/* Field 3: Beneficiaries */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 font-medium">
                Beneficiary allocations
              </label>
              <textarea
                rows={2}
                id="beneficiary-input"
                value={beneficiaries}
                onChange={(e) => setBeneficiaries(e.target.value)}
                className="w-full bg-brand-navy-950 border border-brand-navy-804 rounded-lg p-2.5 text-white font-medium focus:outline-none focus:border-brand-gold-500"
                placeholder="Spouse, dependants, children"
              />
            </div>

            {/* Field 4: Assets Schedule */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 font-medium">
                Schedule assets listing
              </label>
              <textarea
                rows={2}
                id="assets-input"
                value={assets}
                onChange={(e) => setAssets(e.target.value)}
                className="w-full bg-brand-navy-950 border border-brand-navy-804 rounded-lg p-2.5 text-white font-medium focus:outline-none focus:border-brand-gold-500"
                placeholder="Real estate plots, ETF units, stocks"
              />
            </div>

            {/* Field 5: Special instruct */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono tracking-widest text-brand-navy-300 font-medium">
                Special trust directives
              </label>
              <textarea
                rows={2}
                id="directives-input"
                value={specialDirectives}
                onChange={(e) => setSpecialDirectives(e.target.value)}
                className="w-full bg-brand-navy-950 border border-brand-navy-804 rounded-lg p-2.5 text-white font-medium focus:outline-none focus:border-brand-gold-500"
                placeholder="Age markers, school payouts, medical trusts"
              />
            </div>

            <button
              onClick={() => setDeedGenerated(true)}
              className="w-full py-3 bg-gradient-to-r from-brand-maroon-800 to-brand-maroon-600 hover:from-brand-maroon-600 hover:to-brand-maroon-500 text-white font-display font-medium text-xs tracking-wider rounded-lg border border-brand-gold-500/20 shadow-md transition-all uppercase"
              id="generate-deed-btn"
            >
              Compose Fiduciary Deed Draft
            </button>
          </div>
        </div>

        {/* Right Side: Compiled Trust Deed preview (7 columns) */}
        <div className="lg:col-span-7 bg-brand-navy-900 border border-brand-navy-850 rounded-xl p-5 h-[530px] flex flex-col justify-between">
          {!deedGenerated ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="p-4 rounded-full bg-brand-navy-950 border border-brand-navy-800">
                <Eye className="w-8 h-8 text-brand-gold-400" />
              </div>
              <div className="max-w-sm space-y-2">
                <h4 className="font-display font-semibold text-white">Trust Settlement Draft Preview</h4>
                <p className="text-xs text-brand-navy-300 leading-relaxed">
                  Provide your estate settle parameters in the panels on the left, then click on and compile your legal drafting preview here.
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center border-b border-brand-navy-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Scale className="w-5 h-5 text-brand-gold-400" />
                  <span className="font-display font-semibold text-white text-xs">VETIVA TRUSTEE DEED DECK</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleCopyCode}
                    className="p-1 px-2.5 rounded bg-brand-navy-950 hover:bg-brand-navy-850 border border-brand-navy-800 text-[10px] text-brand-gold-400 font-semibold flex items-center space-x-1 transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy Deed"}</span>
                  </button>
                </div>
              </div>

              {/* Scrollable markdown block */}
              <div className="flex-1 overflow-y-auto my-4 p-4 rounded-lg bg-brand-navy-950/80 border border-brand-navy-850 font-sans text-xs text-brand-navy-300 text-left whitespace-pre-line leading-relaxed scrollbar-thin">
                {generatedDeedMarkDown}
              </div>

              {/* Trustee Notice info */}
              <div className="border-t border-brand-navy-800 pt-3 flex items-start space-x-2 text-[10px] text-brand-navy-350 leading-relaxed font-sans">
                <ShieldCheck className="w-5 h-5 text-brand-gold-400 shrink-0" />
                <p>
                  **Notice**: This estate settlement blueprint tracks generic asset trustee frameworks as governed under Sec 3 Trustee Act. To finalize execution, present legal copies to a licensed Vetiva Trustees legal expert.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
