import type { Prediction } from "../types";

interface Props {
  prediction: Prediction;
  locked: boolean;
  onUnlock: () => void;
}

function formatKickoff(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffH = (d.getTime() - now.getTime()) / 1000 / 3600;
  const time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (diffH < 0) {
    return d.toLocaleDateString([], { month: "short", day: "numeric" });
  }
  if (diffH < 24) return `Today · ${time}`;
  if (diffH < 48) return `Tomorrow · ${time}`;
  return `${d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })} · ${time}`;
}

function confidenceColor(c: number) {
  if (c >= 80) return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
  if (c >= 65) return "text-blue-400 bg-blue-400/10 border-blue-400/20";
  return "text-amber-400 bg-amber-400/10 border-amber-400/20";
}

export function PredictionCard({ prediction, locked, onUnlock }: Props) {
  const p = prediction;

  return (
    <div className="relative group">
      <div
        className={`bg-slate-900/60 backdrop-blur border border-white/10 rounded-2xl p-5 hover:border-white/20 transition ${
          locked ? "blur-[2px] select-none pointer-events-none" : ""
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{p.leagueFlag}</span>
            <span>{p.league}</span>
          </div>
          <div className="text-xs text-slate-400">{formatKickoff(p.kickoff)}</div>
        </div>

        {/* Teams */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex-1 flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-lg shrink-0">
              {p.homeLogo}
            </div>
            <div className="font-semibold text-sm truncate">{p.homeTeam}</div>
          </div>
          <div className="text-xs text-slate-500 font-medium">VS</div>
          <div className="flex-1 flex items-center gap-3 justify-end min-w-0">
            <div className="font-semibold text-sm truncate text-right">{p.awayTeam}</div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-lg shrink-0">
              {p.awayLogo}
            </div>
          </div>
        </div>

        {/* Probability bar */}
        <div className="mb-4">
          <div className="flex h-2 rounded-full overflow-hidden bg-white/5">
            <div className="bg-emerald-400" style={{ width: `${p.homeProb}%` }} />
            <div className="bg-slate-500" style={{ width: `${p.drawProb}%` }} />
            <div className="bg-blue-400" style={{ width: `${p.awayProb}%` }} />
          </div>
          <div className="flex justify-between mt-1.5 text-[10px] text-slate-500">
            <span>1: {p.homeProb}%</span>
            <span>X: {p.drawProb}%</span>
            <span>2: {p.awayProb}%</span>
          </div>
        </div>

        {/* Tip + odds */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">AI Tip</div>
            <div className="flex items-center gap-2">
              <span className="bg-white text-slate-900 px-3 py-1 rounded-lg text-sm font-bold">
                {p.tip}
              </span>
              <span className="text-sm text-slate-300">@ {p.odds.toFixed(2)}</span>
            </div>
          </div>
          <div className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${confidenceColor(p.confidence)}`}>
            {p.confidence}% confidence
          </div>
        </div>

        {/* Analysis */}
        <p className="text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-3">{p.analysis}</p>
      </div>

      {/* Lock overlay */}
      {locked && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-950/40">
          <button
            onClick={onUnlock}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <span>🔒</span>
            <span>Unlock with Premium</span>
          </button>
        </div>
      )}

      {/* Premium badge */}
      {p.premium && !locked && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-md">
          ⭐ PREMIUM
        </div>
      )}
    </div>
  );
}
