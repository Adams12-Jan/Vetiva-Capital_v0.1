import React, { useState, useRef, useEffect } from "react";
import { 
  Building, 
  HelpCircle, 
  Send, 
  Bot, 
  Sparkles, 
  RefreshCw, 
  User,
  ArrowRight,
  ShieldAlert
} from "lucide-react";
import { ChatMessage } from "../types";

interface AdvisoryChatProps {
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  onResetChat: () => void;
  isPending: boolean;
}

export default function AdvisoryChat({
  chatMessages,
  onSendMessage,
  onResetChat,
  isPending
}: AdvisoryChatProps) {
  const [userInput, setUserInput] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll messages
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isPending]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isPending) return;
    
    const text = userInput.trim();
    setUserInput("");
    await onSendMessage(text);
  };

  const quickPrompts = [
    { title: "Griffin 30 ETF prospectus", prompt: "Explain the Vetiva Griffin 30 ETF. What assets does it hold and how do I buy it?" },
    { title: "Inflation hedging strategy", prompt: "How can I allocate my Vetiva portfolio to hedge against inflation? Give me specific fund recommendations." },
    { title: "Construct a Fiduciary Trust", prompt: "What are the core steps to set up a private family estate trust with Vetiva Trustees?" },
    { title: "Stocks Vs Mutual Funds?", prompt: "Should I buy individual equities on the Securities desk or invest in Vetiva's managed Mutual Funds?" }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-gray-200">
      
      {/* Title */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-display font-medium text-white tracking-tight flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-brand-gold-400" />
            <span>AI Financial Advisory Desk</span>
          </h2>
          <p className="text-sm text-brand-navy-300 mt-1 max-w-xl">
            Live strategic wealth advice powered by Gemini. Ask questions about Vetiva's services, mutual funds, macroeconomics, or active portfolios.
          </p>
        </div>
        
        <button
          onClick={onResetChat}
          className="px-3 py-1.5 rounded-lg bg-brand-navy-950 border border-brand-navy-850 hover:bg-brand-navy-850 text-xs font-mono font-medium tracking-wide flex items-center space-x-1 transition-all"
          id="reset-chat-btn"
        >
          <RefreshCw className="w-3.5 h-3.5 text-brand-navy-300" />
          <span>Reset Session</span>
        </button>
      </div>

      {/* Main Chat Interface Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Chat thread (8 cols) */}
        <div className="lg:col-span-8 bg-brand-navy-900 border border-brand-navy-850 rounded-xl flex flex-col h-[520px] overflow-hidden">
          
          {/* Thread list container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {chatMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="p-4 bg-brand-navy-950 rounded-full border border-brand-navy-800">
                  <Bot className="w-8 h-8 text-brand-gold-400" />
                </div>
                <div className="max-w-xs space-y-1">
                  <h4 className="font-display font-semibold text-white">Vetiva Automated Wealth Advisor</h4>
                  <p className="text-xs text-brand-navy-300 leading-relaxed text-balance">
                    I am your automated fiduciary expert. Select a quick structured topic below or enter custom investment targets to analyze wealth compounding.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === "user";
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex space-x-3 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse space-x-reverse" : "mr-auto"}`}
                    >
                      {/* Avatar */}
                      <div className={`p-2 rounded-full shrink-0 h-9 w-9 flex items-center justify-center border ${
                        isUser 
                          ? "bg-brand-maroon-900/45 border-brand-gold-500/30" 
                          : "bg-brand-navy-950 border-brand-navy-800"
                      }`}>
                        {isUser ? <User className="w-4 h-4 text-brand-gold-400" /> : <Bot className="w-4 h-4 text-brand-gold-100" />}
                      </div>

                      {/* Msg bubble */}
                      <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                        isUser 
                          ? "bg-brand-navy-950 border border-brand-navy-850 rounded-tr-none text-gray-250 font-medium" 
                          : "bg-brand-navy-850/60 border border-brand-navy-800 rounded-tl-none text-gray-200"
                      }`}>
                        {/* Format paragraph text quickly with line break support */}
                        <div className="space-y-2 whitespace-pre-wrap font-sans text-[12.5px]">
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Loading typing bubble */}
                {isPending && (
                  <div className="flex space-x-3 mr-auto max-w-[85%] animate-pulse">
                    <div className="p-2 rounded-full bg-brand-navy-950 border border-brand-navy-800 h-9 w-9 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-brand-gold-400" />
                    </div>
                    <div className="bg-brand-navy-850/30 border border-brand-navy-800 rounded-2xl rounded-tl-none p-4 text-xs font-mono text-brand-navy-300">
                      Formulating fiduciary intelligence...
                    </div>
                  </div>
                )}
                <div ref={scrollRef}></div>
              </div>
            )}
          </div>

          {/* Form input console */}
          <form onSubmit={handleSend} className="p-3 border-t border-brand-navy-850 bg-brand-navy-950 flex items-center space-x-2">
            <input
              type="text"
              id="advisor-chat-input"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask Vetiva Advisor about ETFs, trusts, or credit limits..."
              className="flex-1 bg-brand-navy-900 border border-brand-navy-800 rounded-lg py-2.5 px-4 text-xs text-white placeholder-brand-navy-300 focus:outline-none focus:border-brand-gold-500"
              disabled={isPending}
            />
            <button
              type="submit"
              id="send-chat-submit"
              disabled={isPending || !userInput.trim()}
              className="p-2.5 bg-brand-maroon-800 hover:bg-brand-maroon-600 disabled:opacity-50 text-white rounded-lg border border-brand-gold-500/20 active:translate-y-px transition-all shrink-0"
            >
              <Send className="w-4 h-4 text-brand-gold-100" />
            </button>
          </form>

        </div>

        {/* Right: Quick Prompts List (4 cols) */}
        <div className="lg:col-span-4 bg-brand-navy-900/40 border border-brand-navy-850 rounded-xl p-5 space-y-4">
          <div>
            <h4 className="text-sm font-display font-semibold text-white">Suggested Advisories</h4>
            <p className="text-[11px] text-brand-navy-300 mt-1">Select an investment inquiry to seed the automated wealth planning desk.</p>
          </div>

          <div className="space-y-3 pt-1">
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                type="button"
                id={`quick-prompt-${i}`}
                onClick={() => onSendMessage(qp.prompt)}
                disabled={isPending}
                className="w-full text-left p-3.5 rounded-lg bg-brand-navy-900 border border-brand-navy-850 hover:border-brand-gold-500/30 text-xs hover:bg-brand-navy-850/20 transition-all font-sans block space-y-1 group"
              >
                <div className="flex justify-between items-center text-brand-gold-400 font-semibold group-hover:text-brand-gold-100 transition-colors">
                  <span>{qp.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-brand-navy-300 text-[11px] leading-relaxed line-clamp-2 pr-2">{qp.prompt}</p>
              </button>
            ))}
          </div>

          <div className="p-3 bg-brand-navy-950/60 border border-brand-navy-850 rounded-lg text-[10px] text-brand-navy-350 leading-relaxed font-sans flex items-start space-x-1.5">
            <ShieldAlert className="w-4 h-4 text-brand-gold-400 shrink-0 mt-0.5" />
            <p>
              **Compliance and Liability**: Fiduciary chats are powered by Gemini-3.5-flash context. Sim values track simulated securities parameters to help startup backtesting.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
