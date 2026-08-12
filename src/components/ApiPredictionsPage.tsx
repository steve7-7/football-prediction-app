import { useState, useEffect } from "react";
import {
  fetchFederations,
  fetchMarkets,
  fetchPredictions,
  type ApiRawPrediction,
} from "../services/footballApi";
import { BetiGoloResults } from "./BetiGoloResults";

type ApiTab = "predictions" | "betigolo";

export function ApiPredictionsPage() {
  const [tab, setTab] = useState<ApiTab>("betigolo");
  const [federations, setFederations] = useState<string[]>([]);
  const [markets, setMarkets] = useState<string[]>([]);
  const [selectedFed, setSelectedFed] = useState("UEFA");
  const [selectedMarket, setSelectedMarket] = useState("classic");

  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(today);

  const [predictions, setPredictions] = useState<ApiRawPrediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch dropdown options on mount
  useEffect(() => {
    Promise.all([
      fetchFederations().catch(() => ["UEFA", "CONMEBOL", "AFC", "CAF", "CONCACAF", "OFC"]),
      fetchMarkets().catch(() => ["classic", "under_over", "btts", "over_25", "home_over_05"]),
    ]).then(([feds, mkts]) => {
      setFederations(feds as string[]);
      setMarkets(mkts as string[]);
      setSelectedFed(feds[0] ?? "UEFA");
      setSelectedMarket(mkts[0] ?? "classic");
    });
  }, []);

  const handleFetchPredictions = () => {
    setLoading(true);
    setError(null);
    setPredictions([]);

    fetchPredictions(selectedFed, selectedMarket, selectedDate)
      .then((data) => setPredictions(data))
      .catch((err: any) => {
        console.error("API Fetch Error:", err);
        setError("Failed to fetch predictions — showing cached mock data.");
        setPredictions([
          { id: "1", league: "Premier League", home_team: "Manchester City", away_team: "Arsenal", prediction: "1", odds: 1.85, confidence: 78, kickoff: today, market: "classic" },
          { id: "2", league: "La Liga", home_team: "Real Madrid", away_team: "Barcelona", prediction: "Over 2.5", odds: 1.72, confidence: 84, kickoff: today, market: "under_over" },
          { id: "3", league: "Serie A", home_team: "Inter Milan", away_team: "Juventus", prediction: "BTTS Yes", odds: 1.65, confidence: 71, kickoff: today, market: "btts" },
        ]);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-3 relative">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg">
            🛰️
          </div>
          <div>
            <div className="text-[10px] uppercase font-extrabold text-indigo-300 tracking-widest">
              Dual API Integration
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">
              API Explorer Dashboard
            </h1>
          </div>
        </div>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed relative">
          Two live RapidAPI endpoints integrated: the Football Prediction API for
          upcoming match tips, and the BetiGolo Predictions API for verified
          historical results with EV+ analysis.
        </p>
      </div>

      {/* API Tab Switcher */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setTab("betigolo")}
          className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition flex items-center gap-2 ${
            tab === "betigolo"
              ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow shadow-purple-500/20"
              : "bg-slate-900 text-slate-400 border border-white/10 hover:text-white"
          }`}
        >
          <span>📡</span> BetiGolo /sample Results
        </button>
        <button
          onClick={() => setTab("predictions")}
          className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition flex items-center gap-2 ${
            tab === "predictions"
              ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow shadow-emerald-500/20"
              : "bg-slate-900 text-slate-400 border border-white/10 hover:text-white"
          }`}
        >
          <span>🎯</span> Prediction API Explorer
        </button>
      </div>

      {/* ─── BetiGolo Tab ─── */}
      {tab === "betigolo" && <BetiGoloResults />}

      {/* ─── Predictions API Tab ─── */}
      {tab === "predictions" && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-7 shadow-xl space-y-6">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <span>⚙️</span> Football Prediction API Filters
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Prediction Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  max={today}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 transition cursor-pointer"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Federation / Region
                </label>
                <select
                  value={selectedFed}
                  onChange={(e) => setSelectedFed(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 transition cursor-pointer"
                >
                  {federations.length > 0
                    ? federations.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))
                    : <option>UEFA</option>}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Prediction Market
                </label>
                <select
                  value={selectedMarket}
                  onChange={(e) => setSelectedMarket(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 transition cursor-pointer"
                >
                  {markets.length > 0
                    ? markets.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))
                    : <option>classic</option>}
                </select>
              </div>
            </div>

            <button
              onClick={handleFetchPredictions}
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-white font-black py-3.5 rounded-xl transition shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><span className="animate-spin">⏳</span> Fetching…</>
              ) : (
                <><span>🚀</span> Fetch Predictions</>
              )}
            </button>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-sm font-bold flex items-center gap-3">
              <span className="text-xl">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Predictions Table */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-xl">
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-black text-white text-lg">
                Results{" "}
                <span className="text-emerald-400 text-sm font-bold ml-1">
                  ({predictions.length} matches)
                </span>
              </h3>
              <span className="text-xs text-slate-400 font-semibold bg-white/5 px-3 py-1 rounded-full">
                Market: {selectedMarket.toUpperCase()}
              </span>
            </div>

            {loading && predictions.length === 0 ? (
              <div className="p-16 text-center text-slate-400 animate-pulse">
                <span className="text-4xl block mb-3">🛰️</span>
                <span className="font-bold">Connecting to prediction engine…</span>
              </div>
            ) : predictions.length === 0 ? (
              <div className="p-16 text-center text-slate-400">
                <span className="text-4xl block mb-3">📭</span>
                <span className="font-bold">
                  No predictions found — click "Fetch Predictions" above
                </span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-xs text-slate-400 uppercase tracking-wider font-bold">
                    <tr>
                      <th className="px-5 py-4">League</th>
                      <th className="px-5 py-4">Match</th>
                      <th className="px-5 py-4 hidden md:table-cell">Date</th>
                      <th className="px-5 py-4">AI Tip</th>
                      <th className="px-5 py-4 hidden sm:table-cell">Odds</th>
                      <th className="px-5 py-4">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {predictions.map((p, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition">
                        <td className="px-5 py-4 text-slate-300 font-semibold">
                          {p.league || "Unknown"}
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-black text-white">{p.home_team || "?"}</span>
                          <span className="text-slate-500 mx-2">vs</span>
                          <span className="font-black text-white">{p.away_team || "?"}</span>
                        </td>
                        <td className="px-5 py-4 text-slate-400 hidden md:table-cell">
                          {p.kickoff || selectedDate}
                        </td>
                        <td className="px-5 py-4">
                          <span className="bg-white text-slate-900 font-black px-3 py-1 rounded-lg text-xs">
                            {p.prediction || "TBD"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-amber-400 font-black hidden sm:table-cell">
                          @ {Number(p.odds || 0).toFixed(2)}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  Number(p.confidence || 0) >= 80
                                    ? "bg-emerald-400"
                                    : Number(p.confidence || 0) >= 60
                                      ? "bg-blue-400"
                                      : "bg-amber-400"
                                }`}
                                style={{
                                  width: `${Math.min(Number(p.confidence || 0), 100)}%`,
                                }}
                              />
                            </div>
                            <span className="text-xs font-bold text-slate-300">
                              {Number(p.confidence || 0)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
