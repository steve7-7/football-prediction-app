import { useState } from "react";

export function PrivacyPage() {
  const [cookiesAllowed, setCookiesAllowed] = useState(true);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(true);

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn pb-12">
      {/* Privacy Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-white/10 rounded-3xl p-8 md:p-12 text-center relative shadow-xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-block px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-extrabold uppercase tracking-widest mb-4">
          🛡️ Secure & Transparent by Design
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-3">
          Privacy Policy & Security
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Last Updated: January 1, 2026. Fully compliant with GDPR, CCPA, and international financial privacy
          guidelines. We respect your digital footprints.
        </p>
      </div>

      {/* Interactive Cookie Toggles */}
      <div className="bg-slate-900 border border-white/10 rounded-3xl p-7 shadow-xl space-y-6">
        <div className="flex items-center gap-2 text-white font-extrabold text-lg">
          <span>🍪</span> Cookie & Bot Tracking Preferences
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Customize how GoalEdge processes your anonymous device metrics. We never sell or distribute your private contact details to third-party marketing brokers or sportsbooks.
        </p>

        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5">
            <div>
              <div className="font-bold text-sm text-white">Essential Algorithmic Cookies</div>
              <div className="text-xs text-slate-500">
                Required for your member authentication session & Telegram account linking
              </div>
            </div>
            <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              Always Active
            </span>
          </div>

          <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5 cursor-pointer hover:border-white/15 transition">
            <div>
              <div className="font-bold text-sm text-white">Functional Web Application Cookies</div>
              <div className="text-xs text-slate-400">
                Remembers your customized league filter chips and favorite team bookmarks
              </div>
            </div>
            <input
              type="checkbox"
              checked={cookiesAllowed}
              onChange={(e) => setCookiesAllowed(e.target.checked)}
              className="w-5 h-5 accent-emerald-400 rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5 cursor-pointer hover:border-white/15 transition">
            <div>
              <div className="font-bold text-sm text-white">AI Machine Learning Performance Feedback</div>
              <div className="text-xs text-slate-400">
                Helps our neural network train faster by analyzing which tips users bookmark most
              </div>
            </div>
            <input
              type="checkbox"
              checked={analyticsAllowed}
              onChange={(e) => setAnalyticsAllowed(e.target.checked)}
              className="w-5 h-5 accent-emerald-400 rounded cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Structured Policy Text Accordions / Cards */}
      <div className="space-y-6">
        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <span>1.</span> Information We Collect
          </h2>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-3">
            When you register for a GoalEdge Free or Premium account, we collect your submitted name, email address,
            and optional Telegram bot handle. All password strings and payment tokens are salted and encrypted via industry-standard 256-bit SSL protocols before entering our isolated database vaults.
          </p>
        </div>

        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <span>2.</span> How We Use Your Data
          </h2>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            Your data is utilized strictly to provide real-time predictive value-bet alerts, manage your VIP
            membership permissions, and dispatch requested technical assistance. Under no circumstances do we permit algorithmic advertising scrapers access to our registered member lists.
          </p>
        </div>

        <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <span>3.</span> Your GDPR Right to Erasure
          </h2>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            In compliance with European Union privacy legislation, you maintain the full right to request total 
            anonymization or complete deletion of your GoalEdge profile record at any moment. You may initiate this request directly from your Account settings or by emailing our data compliance officer at <strong className="text-emerald-400">privacy@goaledge.ai</strong>.
          </p>
        </div>
      </div>

      {/* Security badge banner */}
      <div className="flex flex-wrap items-center justify-around gap-4 p-6 bg-slate-950 border border-white/10 rounded-2xl text-xs text-slate-400 font-semibold">
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 text-base">✓</span> 256-Bit TLS Encryption
        </div>
        <div className="flex items-center gap-2">
          <span className="text-blue-400 text-base">✓</span> PCI-DSS Compliant Payment Gateway
        </div>
        <div className="flex items-center gap-2">
          <span className="text-purple-400 text-base">✓</span> ISO 27001 Data Protection
        </div>
      </div>
    </div>
  );
}
