import { useMemo, useState } from "react";
import type { User } from "../types";
import { predictions, stats, liveTips } from "../data";
import { PredictionCard } from "./PredictionCard";
import { Sidebar } from "./Sidebar";
import { PricingModal } from "./PricingModal";
import { Slides } from "./Slides";
import { ResultsPage } from "./ResultsPage";
import { ProfilePage } from "./ProfilePage";
import { ContactPage } from "./ContactPage";
import { AboutPage } from "./AboutPage";
import { PrivacyPage } from "./PrivacyPage";
import { ApiPredictionsPage } from "./ApiPredictionsPage";

interface Props {
  user: User;
  onLogout: () => void;
  onUpgrade: () => void;
  onUpdateUser: (user: User) => void;
}

export function Dashboard({ user, onLogout, onUpgrade, onUpdateUser }: Props) {
  const [active, setActive] = useState("predictions");
  const [showPricing, setShowPricing] = useState(false);
  const [leagueFilter, setLeagueFilter] = useState("All leagues");
  const [mobileOpen, setMobileOpen] = useState(false);

  const leagues = useMemo(() => {
    const set = new Set(predictions.map((p) => p.league));
    return ["All leagues", ...Array.from(set)];
  }, []);

  const filteredPredictions = useMemo(() => {
    if (leagueFilter === "All leagues") return predictions;
    return predictions.filter((p) => p.league === leagueFilter);
  }, [leagueFilter]);

  const isPremium = user.plan === "premium";

  const handleUpgradeClick = () => setShowPricing(true);
  const handleConfirmUpgrade = () => {
    setShowPricing(false);
    onUpgrade();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex select-none md:select-auto">
      {/* Sidebar navigation */}
      <Sidebar
        user={user}
        active={active}
        onChange={setActive}
        onLogout={onLogout}
        onUpgrade={handleUpgradeClick}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center gap-4">
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white"
            aria-label="Open menu"
          >
            ☰
          </button>

          <div className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-sm shadow">
              ⚽
            </div>
            <span className="font-extrabold text-lg text-white">GoalEdge</span>
          </div>

          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <input
                placeholder="Search teams, predictions, leagues…"
                className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-400"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={() => setActive("contact")}
              className="relative w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition shadow-sm"
              title="Support & Contact"
            >
              💬
            </button>

            {isPremium ? (
              <div className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 rounded-xl text-amber-300 text-xs font-black shadow-md">
                <span>⭐</span>
                <span className="hidden sm:inline">VIP Premium Edge</span>
              </div>
            ) : (
              <button
                onClick={handleUpgradeClick}
                className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-xs font-black px-4 py-2.5 rounded-xl transition shadow-lg shadow-orange-500/20"
              >
                Upgrade Plan ⭐
              </button>
            )}

            <button
              onClick={() => setActive("profile")}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center text-sm font-black text-slate-950 shadow-md hover:scale-105 transition"
              title="User Profile"
            >
              {user.name[0]?.toUpperCase()}
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="p-6 md:p-8 flex-1 max-w-7xl w-full mx-auto space-y-8">
          {active === "predictions" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Hero Carousel Slides Component */}
              <Slides isPremium={isPremium} onUpgrade={handleUpgradeClick} />

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="Win Rate" value={`${stats.winRate}%`} trend="Verified 2026" icon="🎯" color="emerald" />
                <StatCard label="Total Matches" value={stats.totalTips.toLocaleString()} trend="All-time hits" icon="📊" color="blue" />
                <StatCard label="Average Odds" value={stats.avgOdds.toFixed(2)} trend="Extreme Value" icon="💎" color="purple" />
                <StatCard label="Portfolio ROI" value={`+${stats.roi}%`} trend="Top European Tier" icon="📈" color="amber" />
              </div>

              {/* Live Updates & League Filters */}
              <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 max-w-full">
                  {leagues.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLeagueFilter(l)}
                      className={`text-xs font-extrabold px-3.5 py-2 rounded-xl border transition shrink-0 ${
                        leagueFilter === l
                          ? "bg-white text-slate-950 border-transparent shadow"
                          : "bg-slate-950 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live AI Engine · Updating Realtime
                </div>
              </div>

              {/* Predictions Grid */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-extrabold text-white">Today's Match Slate ({filteredPredictions.length})</h2>
                  <button onClick={() => setActive("results")} className="text-xs font-bold text-emerald-400 hover:underline">
                    View Past Track Record →
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPredictions.map((p) => (
                    <PredictionCard
                      key={p.id}
                      prediction={p}
                      locked={p.premium && !isPremium}
                      onUnlock={handleUpgradeClick}
                    />
                  ))}
                </div>
              </div>

              {/* Upsell box if user is Free */}
              {!isPremium && (
                <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-pink-500/15 border border-amber-500/30 rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                  <div className="absolute -bottom-8 -right-8 text-9xl opacity-10">⭐</div>
                  <div className="max-w-xl text-center md:text-left">
                    <div className="text-xs uppercase font-black text-amber-300 tracking-wider mb-2">
                      Ready to trade like a Professional?
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                      Unlock Unlimited Daily Predictions
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Stop guessing. Get full access to 200+ global leagues, our Live In-Play betting alerts,
                      accumulators generator, and the VIP Telegram discussion group.
                    </p>
                  </div>
                  <button
                    onClick={handleUpgradeClick}
                    className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black px-8 py-4 rounded-2xl whitespace-nowrap shadow-xl hover:scale-105 transition"
                  >
                    Upgrade Edge Now ⭐
                  </button>
                </div>
              )}
            </div>
          )}

          {active === "live" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-red-950/80 via-slate-900 to-slate-900 border border-red-500/30 rounded-3xl p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="flex items-center gap-2 text-red-400 font-extrabold text-xs uppercase tracking-wider mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                  Live Algorithmic Stream
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                  In-Play AI Value Spots
                </h1>
                <p className="text-slate-300 text-sm max-w-xl">
                  Our live in-play monitoring engine analyzes momentum shifts and player red cards in real time.
                  Here are matches in progress with actionable algorithmic alerts.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {liveTips.map((tip) => (
                  <PredictionCard
                    key={tip.id}
                    prediction={tip}
                    locked={tip.premium && !isPremium}
                    onUnlock={handleUpgradeClick}
                  />
                ))}
              </div>
            </div>
          )}

          {active === "api" && <ApiPredictionsPage />}
          {active === "results" && <ResultsPage />}
          {active === "profile" && <ProfilePage user={user} onUpdateUser={onUpdateUser} onUpgrade={handleUpgradeClick} />}
          {active === "contact" && <ContactPage />}
          {active === "about" && <AboutPage />}
          {active === "privacy" && <PrivacyPage />}
          {active === "stats" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 border border-white/10 rounded-3xl p-8 shadow-xl">
                <div className="text-xs font-black uppercase text-blue-400 tracking-wider mb-2">
                  📈 Advanced Analytics Dashboard
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                  AI Yield & ROI Breakdown
                </h1>
                <p className="text-slate-400 text-sm max-w-2xl">
                  We maintain full open audit trails of our quantitative sports models. View exact performance metrics by league, odds range, and bet type.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 text-center space-y-2">
                  <div className="text-4xl font-black text-emerald-400">+24.6%</div>
                  <div className="font-extrabold text-white text-base">Net Portfolio ROI</div>
                  <p className="text-xs text-slate-400">Based on a disciplined flat 1-unit staking system</p>
                </div>

                <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 text-center space-y-2">
                  <div className="text-4xl font-black text-blue-400">73.1%</div>
                  <div className="font-extrabold text-white text-base">Overall AI Win Rate</div>
                  <p className="text-xs text-slate-400">Verified across 1,248 match tips in 2026</p>
                </div>

                <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 text-center space-y-2">
                  <div className="text-4xl font-black text-purple-400">1.82</div>
                  <div className="font-extrabold text-white text-base">Average Quoted Odds</div>
                  <p className="text-xs text-slate-400">Consistent positive expected value (+EV)</p>
                </div>
              </div>

              <div className="bg-slate-900 border border-white/10 rounded-3xl p-7">
                <h2 className="text-lg font-black text-white mb-4">League Profitability Ranking</h2>
                <div className="space-y-3">
                  {[
                    { league: "🏆 Champions League", hitRate: "82% Win Rate", roi: "+31.2% ROI", barWidth: "82%" },
                    { league: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League", hitRate: "76% Win Rate", roi: "+26.4% ROI", barWidth: "76%" },
                    { league: "🇩🇪 Bundesliga", hitRate: "74% Win Rate", roi: "+23.1% ROI", barWidth: "74%" },
                    { league: "🇪🇸 La Liga", hitRate: "70% Win Rate", roi: "+19.8% ROI", barWidth: "70%" },
                    { league: "🇮🇹 Serie A", hitRate: "68% Win Rate", roi: "+18.2% ROI", barWidth: "68%" },
                  ].map((row) => (
                    <div key={row.league} className="p-4 bg-slate-950 rounded-2xl border border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-sm font-extrabold">
                        <span className="text-white">{row.league}</span>
                        <span className="text-emerald-300 font-black">{row.roi}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden flex">
                        <div className="bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full" style={{ width: row.barWidth }} />
                      </div>
                      <div className="text-right text-[10px] text-slate-500 font-bold">{row.hitRate}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Professional Footer */}
        <footer className="mt-auto border-t border-white/10 bg-slate-950 py-8 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-slate-950 font-black">
                ⚽
              </div>
              <span className="text-slate-400 font-extrabold">GoalEdge AI — Quant Football Analytics</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <button onClick={() => setActive("predictions")} className="hover:text-white transition">Dashboard</button>
              <button onClick={() => setActive("results")} className="hover:text-white transition">Match Results</button>
              <button onClick={() => setActive("about")} className="hover:text-white transition">About AI</button>
              <button onClick={() => setActive("contact")} className="hover:text-white transition">Contact & FAQ</button>
              <button onClick={() => setActive("privacy")} className="hover:text-white transition">Privacy Policy</button>
            </div>

            <div className="text-center md:text-right">
              ⚠️ 18+ Please gamble responsibly. © 2026 GoalEdge AI
            </div>
          </div>
        </footer>
      </main>

      {/* Upgrade Modal */}
      <PricingModal
        open={showPricing}
        onClose={() => setShowPricing(false)}
        onUpgrade={handleConfirmUpgrade}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  trend,
  icon,
  color,
}: {
  label: string;
  value: string;
  trend: string;
  icon: string;
  color: "emerald" | "blue" | "purple" | "amber";
}) {
  const colorMap = {
    emerald: "from-emerald-500/20 via-emerald-600/10 to-transparent text-emerald-300 border-emerald-500/30",
    blue: "from-blue-500/20 via-blue-600/10 to-transparent text-blue-300 border-blue-500/30",
    purple: "from-purple-500/20 via-purple-600/10 to-transparent text-purple-300 border-purple-500/30",
    amber: "from-amber-500/20 via-amber-600/10 to-transparent text-amber-300 border-amber-500/30",
  };
  return (
    <div className={`bg-slate-900/80 backdrop-blur border rounded-3xl p-5 relative overflow-hidden transition hover:scale-[1.02] ${colorMap[color]}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${colorMap[color]} opacity-25`} />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-black uppercase text-slate-400 tracking-wider">{label}</div>
          <span className="text-xl">{icon}</span>
        </div>
        <div className="text-3xl font-black mb-1 text-white tracking-tight">{value}</div>
        <div className="text-[11px] font-bold text-slate-400">{trend}</div>
      </div>
    </div>
  );
}
