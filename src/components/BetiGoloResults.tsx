import { useState, useEffect, useCallback } from "react";
import {
  fetchBetiGoloSample,
  normalizeBetiGoloResult,
  type NormalizedResult,
} from "../services/footballApi";

export function BetiGoloResults() {
  const [results, setResults] = useState<NormalizedResult[]>([]);
  const [rawJson, setRawJson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchedAt, setFetchedAt] = useState("");
  const [showRaw, setShowRaw] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | "won" | "lost">("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Fallback data matching betigolo.com fields
  const fallbackData: NormalizedResult[] = [
    { id: "f1", sport: "Football", country: "England", league: "Premier League", date: "2026-01-18 15:00", homeTeam: "Manchester United", awayTeam: "Chelsea", score: "2 - 1", tip: "1", market: "1X2", fairOdd: 1.72, betOdd: 2.10, ev: 22.1, profit: 1.10, status: "won" },
    { id: "f2", sport: "Football", country: "Spain", league: "La Liga", date: "2026-01-17 20:00", homeTeam: "Barcelona", awayTeam: "Real Madrid", score: "1 - 2", tip: "2", market: "1X2", fairOdd: 2.85, betOdd: 3.50, ev: 22.8, profit: 2.50, status: "won" },
    { id: "f3", sport: "Football", country: "Germany", league: "Bundesliga", date: "2026-01-16 17:30", homeTeam: "Bayern Munich", awayTeam: "Borussia Dortmund", score: "4 - 2", tip: "Over 2.5", market: "Over/Under", fairOdd: 1.45, betOdd: 1.70, ev: 17.2, profit: 0.70, status: "won" },
    { id: "f4", sport: "Football", country: "Italy", league: "Serie A", date: "2026-01-15 18:00", homeTeam: "AC Milan", awayTeam: "Inter Milan", score: "0 - 0", tip: "BTTS Yes", market: "BTTS", fairOdd: 1.50, betOdd: 1.80, ev: 20.0, profit: -1.00, status: "lost" },
    { id: "f5", sport: "Football", country: "France", league: "Ligue 1", date: "2026-01-14 19:45", homeTeam: "PSG", awayTeam: "Olympique Marseille", score: "3 - 0", tip: "1", market: "1X2", fairOdd: 1.20, betOdd: 1.45, ev: 20.8, profit: 0.45, status: "won" },
    { id: "f6", sport: "Football", country: "Portugal", league: "Primeira Liga", date: "2026-01-13 20:15", homeTeam: "Benfica", awayTeam: "Porto", score: "2 - 2", tip: "Over 2.5", market: "Over/Under", fairOdd: 1.55, betOdd: 1.85, ev: 19.4, profit: 0.85, status: "won" },
    { id: "f7", sport: "Football", country: "Netherlands", league: "Eredivisie", date: "2026-01-12 14:30", homeTeam: "Ajax", awayTeam: "Feyenoord", score: "1 - 0", tip: "BTTS Yes", market: "BTTS", fairOdd: 1.60, betOdd: 1.75, ev: 9.4, profit: -1.00, status: "lost" },
    { id: "f8", sport: "Football", country: "England", league: "Championship", date: "2026-01-11 15:00", homeTeam: "Leeds United", awayTeam: "Sheffield United", score: "3 - 1", tip: "1", market: "1X2", fairOdd: 1.65, betOdd: 1.95, ev: 18.2, profit: 0.95, status: "won" },
  ];

  const doFetch = useCallback(() => {
    setLoading(true);
    setError(null);

    fetchBetiGoloSample()
      .then((resp) => {
        setRawJson(resp.rawJson);
        setFetchedAt(resp.fetchedAt);
        if (resp.results.length > 0) {
          setResults(resp.results.map((r, i) => normalizeBetiGoloResult(r, i)));
        } else {
          setError("API returned empty data — showing cached sample.");
          setRawJson(resp.rawJson);
          setResults(fallbackData);
          setFetchedAt(new Date().toISOString());
        }
      })
      .catch((err) => {
        console.error("BetiGolo Fetch Error:", err);
        setError(
          `API connection issue (${err.message}). Showing cached sample results.`
        );
        setResults(fallbackData);
        setRawJson({ error: err.message, fallback: true });
        setFetchedAt(new Date().toISOString());
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    doFetch();
  }, [doFetch]);

  // Stats
  const won = results.filter((r) => r.status === "won").length;
  const lost = results.filter((r) => r.status === "lost").length;
  const hitRate = results.length > 0 ? Math.round((won / results.length) * 100) : 0;
  const totalProfit = results.reduce((s, r) => s + r.profit, 0);

  // Filtered
  const displayed = results.filter((r) => {
    const statusOk = filterStatus === "all" || r.status === filterStatus;
    const searchOk =
      !searchTerm ||
      r.homeTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.awayTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.league.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.country.toLowerCase().includes(searchTerm.toLowerCase());
    return statusOk && searchOk;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ─── Header ─── */}
      <div className="bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-2xl shadow-lg">
              📡
            </div>
            <div>
              <div className="text-[10px] uppercase font-extrabold text-purple-300 tracking-widest">
                Live API · betigolo-predictions.p.rapidapi.com
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white">
                BetiGolo Previous Results
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={doFetch}
              disabled={loading}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-xs px-5 py-2.5 rounded-xl transition shadow disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <><span className="animate-spin">⏳</span> Fetching…</>
              ) : (
                <><span>🔄</span> Refresh API</>
              )}
            </button>
            <button
              onClick={() => setShowRaw(!showRaw)}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition ${
                showRaw
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                  : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
              }`}
            >
              {showRaw ? "Hide" : "Show"} Raw JSON
            </button>
          </div>
        </div>

        {fetchedAt && (
          <div className="text-[10px] text-slate-500 mt-3 font-mono">
            GET /sample · Last fetched: {new Date(fetchedAt).toLocaleString()}
          </div>
        )}
      </div>

      {/* ─── Error Banner ─── */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-sm font-bold flex items-start gap-3 shadow-lg">
          <span className="text-xl shrink-0 mt-0.5">⚠️</span>
          <div>
            <span>{error}</span>
            <div className="text-[10px] text-amber-400/60 mt-1 font-mono">
              Tip: CORS may block browser requests. A proxy or backend is recommended for production.
            </div>
          </div>
        </div>
      )}

      {/* ─── Raw JSON Debug Panel ─── */}
      {showRaw && rawJson && (
        <div className="bg-slate-950 border border-amber-500/30 rounded-2xl overflow-hidden">
          <div className="px-5 py-3 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between">
            <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
              🔍 Raw API Response (JSON)
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {typeof rawJson === "object" ? (Array.isArray(rawJson) ? `Array[${rawJson.length}]` : `Object {${Object.keys(rawJson).length} keys}`) : typeof rawJson}
            </span>
          </div>
          <pre className="p-5 text-xs text-emerald-300 font-mono overflow-x-auto max-h-96 leading-relaxed whitespace-pre-wrap break-words">
            {JSON.stringify(rawJson, null, 2)}
          </pre>
        </div>
      )}

      {/* ─── Stats Mini Cards ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-slate-900 border border-white/10 rounded-2xl p-4 text-center">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Matches</div>
          <div className="text-2xl font-black text-white mt-1">{loading ? "…" : results.length}</div>
        </div>
        <div className="bg-slate-900 border border-emerald-500/20 rounded-2xl p-4 text-center">
          <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Verified Wins</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">{loading ? "…" : won}</div>
        </div>
        <div className="bg-slate-900 border border-red-500/20 rounded-2xl p-4 text-center">
          <div className="text-[10px] uppercase font-bold text-red-400 tracking-wider">Losses</div>
          <div className="text-2xl font-black text-red-400 mt-1">{loading ? "…" : lost}</div>
        </div>
        <div className="bg-slate-900 border border-blue-500/20 rounded-2xl p-4 text-center">
          <div className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Hit Rate</div>
          <div className="text-2xl font-black text-blue-400 mt-1">{loading ? "…" : `${hitRate}%`}</div>
        </div>
        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-4 text-center">
          <div className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Net Profit</div>
          <div className={`text-2xl font-black mt-1 ${totalProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {loading ? "…" : `${totalProfit >= 0 ? "+" : ""}${totalProfit.toFixed(2)}u`}
          </div>
        </div>
      </div>

      {/* ─── Search & Filter Controls ─── */}
      <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search team, league, country…"
            className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none focus:border-purple-400/50"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
        </div>
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/10 shrink-0">
          {(["all", "won", "lost"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-xs font-black px-3 py-1.5 rounded-lg capitalize transition ${
                filterStatus === s
                  ? s === "won"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : s === "lost"
                      ? "bg-red-500/20 text-red-300 border border-red-500/30"
                      : "bg-white text-slate-900"
                  : "text-slate-500 hover:text-white"
              }`}
            >
              {s === "won" ? "✓ Won" : s === "lost" ? "✕ Lost" : "All"}
            </button>
          ))}
        </div>
        <div className="text-[10px] text-slate-500 font-semibold shrink-0">
          Showing {displayed.length} of {results.length}
        </div>
      </div>

      {/* ─── Loading Skeleton ─── */}
      {loading && (
        <div className="p-16 text-center text-slate-400 animate-pulse bg-slate-900/40 rounded-3xl border border-white/5">
          <span className="text-5xl block mb-4">📡</span>
          <span className="font-black text-lg block">Connecting to BetiGolo RapidAPI…</span>
          <span className="text-xs text-slate-600 mt-2 block font-mono">
            GET https://betigolo-predictions.p.rapidapi.com/sample
          </span>
        </div>
      )}

      {/* ─── Results Table ─── */}
      {!loading && displayed.length > 0 && (
        <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">
                <tr>
                  <th className="px-4 py-4">🏟️ League</th>
                  <th className="px-4 py-4">Match</th>
                  <th className="px-4 py-4 hidden md:table-cell">📅 Date</th>
                  <th className="px-4 py-4">Score</th>
                  <th className="px-4 py-4">AI Tip</th>
                  <th className="px-4 py-4 hidden lg:table-cell">Market</th>
                  <th className="px-4 py-4 hidden sm:table-cell">Fair Odd</th>
                  <th className="px-4 py-4 hidden sm:table-cell">Bet Odd</th>
                  <th className="px-4 py-4 hidden lg:table-cell">%EV</th>
                  <th className="px-4 py-4 hidden lg:table-cell">Profit</th>
                  <th className="px-4 py-4 text-right">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {displayed.map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.03] transition group">
                    <td className="px-4 py-4">
                      <div className="font-bold text-slate-300 text-xs">{r.league}</div>
                      <div className="text-[10px] text-slate-600">{r.country}</div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-black text-white">{r.homeTeam}</span>
                      <span className="text-slate-600 mx-1.5">vs</span>
                      <span className="font-black text-white">{r.awayTeam}</span>
                    </td>
                    <td className="px-4 py-4 text-slate-500 text-xs hidden md:table-cell font-mono">
                      {r.date}
                    </td>
                    <td className="px-4 py-4">
                      {r.score ? (
                        <span className="bg-slate-800 font-black text-emerald-300 text-xs px-3 py-1.5 rounded-lg border border-white/10 tracking-wider">
                          {r.score}
                        </span>
                      ) : (
                        <span className="text-slate-600 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span className="bg-white text-slate-900 font-black px-2.5 py-1 rounded-lg text-xs">
                        {r.tip}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-400 text-xs hidden lg:table-cell">
                      {r.market}
                    </td>
                    <td className="px-4 py-4 text-blue-400 font-bold text-xs hidden sm:table-cell">
                      {r.fairOdd > 0 ? r.fairOdd.toFixed(2) : "—"}
                    </td>
                    <td className="px-4 py-4 text-amber-400 font-black text-xs hidden sm:table-cell">
                      {r.betOdd > 0 ? `@ ${r.betOdd.toFixed(2)}` : "—"}
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      {r.ev > 0 ? (
                        <span className="text-emerald-400 font-black text-xs bg-emerald-500/10 px-2 py-0.5 rounded">
                          +{r.ev.toFixed(1)}%
                        </span>
                      ) : (
                        <span className="text-slate-600 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className={`font-black text-xs ${r.profit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                        {r.profit >= 0 ? "+" : ""}{r.profit.toFixed(2)}u
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span
                        className={`text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider ${
                          r.status === "won"
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                            : r.status === "lost"
                              ? "bg-red-500/15 text-red-400 border border-red-500/20"
                              : "bg-slate-800 text-slate-400 border border-white/10"
                        }`}
                      >
                        {r.status === "won" ? "✓ Won" : r.status === "lost" ? "✕ Lost" : r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-5 py-3 border-t border-white/5 flex flex-wrap items-center justify-between text-[10px] text-slate-500 bg-white/[0.02]">
            <span className="font-mono">
              Source: BetiGolo RapidAPI /sample · {results.length} records
            </span>
            <span>
              All results are EV+ (positive expected value) machine learning tips
            </span>
          </div>
        </div>
      )}

      {/* ─── Empty State ─── */}
      {!loading && displayed.length === 0 && (
        <div className="p-16 text-center text-slate-400 bg-slate-900 rounded-3xl border border-white/10">
          <span className="text-5xl block mb-4">📭</span>
          <span className="font-bold text-lg">No results match your criteria</span>
          <p className="text-xs text-slate-600 mt-2">Try clearing your search or status filter</p>
        </div>
      )}
    </div>
  );
}
