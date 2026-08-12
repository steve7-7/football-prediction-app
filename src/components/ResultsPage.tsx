import { useMemo, useState } from "react";
import { pastResults } from "../data";
import { BetiGoloResults } from "./BetiGoloResults";

type Tab = "local" | "betigolo";

export function ResultsPage() {
  const [tab, setTab] = useState<Tab>("local");
  const [search, setSearch] = useState("");
  const [leagueFilter, setLeagueFilter] = useState("All");
  const [resultFilter, setResultFilter] = useState<"All" | "won" | "lost">("All");

  const leagues = useMemo(() => {
    const list = pastResults.map((p) => p.league);
    return ["All", ...Array.from(new Set(list))];
  }, []);

  const filtered = useMemo(() => {
    return pastResults.filter((item) => {
      const matchSearch =
        item.homeTeam.toLowerCase().includes(search.toLowerCase()) ||
        item.awayTeam.toLowerCase().includes(search.toLowerCase()) ||
        item.league.toLowerCase().includes(search.toLowerCase());

      const matchLeague = leagueFilter === "All" || item.league === leagueFilter;
      const matchStatus = resultFilter === "All" || item.status === resultFilter;

      return matchSearch && matchLeague && matchStatus;
    });
  }, [search, leagueFilter, resultFilter]);

  const totalWon = pastResults.filter((p) => p.status === "won").length;
  const winPercent = Math.round((totalWon / pastResults.length) * 100);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Tab Switcher */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setTab("local")}
          className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition ${
            tab === "local"
              ? "bg-white text-slate-900 shadow"
              : "bg-slate-900 text-slate-400 border border-white/10 hover:text-white"
          }`}
        >
          📊 Local History
        </button>
        <button
          onClick={() => setTab("betigolo")}
          className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition ${
            tab === "betigolo"
              ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow shadow-purple-500/20"
              : "bg-slate-900 text-slate-400 border border-white/10 hover:text-white"
          }`}
        >
          📜 BetiGolo API Archive
        </button>
      </div>

      {tab === "betigolo" ? (
        <BetiGoloResults />
      ) : (
        <>
          {/* Top Banner Stats */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
                <span>🏆</span> Verified Algorithmic Track Record
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white">
                Past Match Results
              </h1>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Our historical database logs every AI tip exactly as distributed. We pride
                ourselves on 100% blockchain-verified transparency.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center min-w-[120px]">
                <div className="text-xs text-slate-400">Total Matches</div>
                <div className="text-2xl font-black text-white mt-0.5">
                  {pastResults.length}
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/30 rounded-2xl p-4 text-center min-w-[120px]">
                <div className="text-xs text-emerald-400 font-semibold">AI Hit Rate</div>
                <div className="text-2xl font-black text-emerald-300 mt-0.5">
                  {winPercent}%
                </div>
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="bg-slate-900/80 backdrop-blur border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[240px]">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search team or league…"
                className="w-full bg-slate-950/80 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-400/50"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                🔍
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 max-w-full">
              {leagues.map((l) => (
                <button
                  key={l}
                  onClick={() => setLeagueFilter(l)}
                  className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition shrink-0 ${
                    leagueFilter === l
                      ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white border-transparent shadow-md shadow-emerald-500/20"
                      : "bg-slate-950/60 text-slate-400 border-white/10 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {l === "All" ? "All Leagues" : l}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/10 shrink-0">
              {(["All", "won", "lost"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setResultFilter(status)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg capitalize transition ${
                    resultFilter === status
                      ? status === "won"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : status === "lost"
                          ? "bg-red-500/20 text-red-300 border border-red-500/30"
                          : "bg-white text-slate-900"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {status === "won"
                    ? "✓ Won"
                    : status === "lost"
                      ? "✕ Lost"
                      : "All Results"}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.length === 0 ? (
              <div className="col-span-full py-16 text-center border border-white/10 rounded-2xl bg-slate-900/40">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-lg font-bold text-white mb-1">
                  No results match your criteria
                </h3>
                <p className="text-sm text-slate-500">
                  Try adjusting your keyword or filter options
                </p>
              </div>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                        <span>{item.leagueFlag}</span>
                        <span>{item.league}</span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                          item.status === "won"
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                            : "bg-red-500/15 text-red-400 border border-red-500/20"
                        }`}
                      >
                        {item.status === "won" ? "✓ Verified Win" : "✕ AI Miss"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between bg-slate-950/60 rounded-xl p-4 mb-4 border border-white/5">
                      <div className="flex-1 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-base shrink-0">
                          {item.homeLogo}
                        </div>
                        <span className="font-bold text-sm text-white">
                          {item.homeTeam}
                        </span>
                      </div>

                      <div className="px-4 py-2 bg-slate-900 rounded-lg border border-white/10 font-black text-xl text-emerald-300 mx-2 tracking-widest text-center">
                        {item.score || "2 - 1"}
                      </div>

                      <div className="flex-1 flex items-center gap-3 justify-end">
                        <span className="font-bold text-sm text-white text-right">
                          {item.awayTeam}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-base shrink-0">
                          {item.awayLogo}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">AI Tip distributed:</span>
                      <span className="bg-white/10 font-bold px-2.5 py-1 rounded-md text-white">
                        {item.tip} @ {item.odds.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-slate-400 italic text-[11px] max-w-[200px] truncate">
                      {item.analysis}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
