import { useState } from "react";
import type { User } from "../types";

interface LoginProps {
  onLogin: (user: User) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (mode === "signup" && !name)) return;
    setLoading(true);
    setTimeout(() => {
      onLogin({
        name: mode === "signup" ? name : email.split("@")[0],
        email,
        plan: "free",
        joinedAt: new Date().toISOString(),
      });
    }, 600);
  };

  const handleDemo = (plan: "free" | "premium") => {
    onLogin({
      name: plan === "premium" ? "Alex Premium" : "Demo User",
      email: `demo-${plan}@goaledge.ai`,
      plan,
      joinedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute top-0 -left-40 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - branding */}
        <div className="hidden lg:block space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-2xl">
              ⚽
            </div>
            <div>
              <h1 className="text-3xl font-bold">GoalEdge</h1>
              <p className="text-sm text-slate-400">AI Football Predictions</p>
            </div>
          </div>

          <div>
            <h2 className="text-5xl font-bold leading-tight mb-4">
              Win more with{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                data-driven
              </span>{" "}
              football tips.
            </h2>
            <p className="text-lg text-slate-400">
              Our AI analyses 10,000+ matches daily across 200+ leagues. Get expert predictions, confidence
              scores and value-bet alerts in real time.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4">
              <div className="text-3xl font-bold text-emerald-400">73%</div>
              <div className="text-xs text-slate-400 mt-1">Win rate</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4">
              <div className="text-3xl font-bold text-blue-400">+24%</div>
              <div className="text-xs text-slate-400 mt-1">ROI 2026</div>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4">
              <div className="text-3xl font-bold text-purple-400">50K+</div>
              <div className="text-xs text-slate-400 mt-1">Members</div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-400">
            <div className="flex -space-x-2">
              {["🦊", "🐯", "🦁", "🐻"].map((e, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-slate-950 flex items-center justify-center text-sm"
                >
                  {e}
                </div>
              ))}
            </div>
            <span>Trusted by 50,000+ punters worldwide</span>
          </div>
        </div>

        {/* Right side - auth form */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="lg:hidden flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-xl">
              ⚽
            </div>
            <div className="text-xl font-bold">GoalEdge</div>
          </div>

          <div className="flex gap-2 p-1 bg-white/5 rounded-xl mb-6">
            <button
              onClick={() => setMode("login")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                mode === "login" ? "bg-white text-slate-900" : "text-slate-300 hover:text-white"
              }`}
            >
              Sign in
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                mode === "signup" ? "bg-white text-slate-900" : "text-slate-300 hover:text-white"
              }`}
            >
              Create account
            </button>
          </div>

          <h3 className="text-2xl font-bold mb-1">
            {mode === "login" ? "Welcome back" : "Join GoalEdge"}
          </h3>
          <p className="text-sm text-slate-400 mb-6">
            {mode === "login"
              ? "Sign in to access today's predictions"
              : "Start with a free account — no card required"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="text-xs font-medium text-slate-400 mb-1.5 block">Full name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="John Striker"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-400/50 focus:bg-white/10 transition"
                />
              </div>
            )}
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-400/50 focus:bg-white/10 transition"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-400/50 focus:bg-white/10 transition"
              />
            </div>

            {mode === "login" && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                  <input type="checkbox" className="accent-emerald-400" />
                  Remember me
                </label>
                <a href="#" className="text-emerald-400 hover:text-emerald-300">
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-300 hover:to-blue-400 text-slate-900 font-semibold py-3 rounded-xl transition disabled:opacity-60"
            >
              {loading ? "Signing you in…" : mode === "login" ? "Sign in" : "Create free account"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
            <div className="flex-1 h-px bg-white/10" />
            <span>or try a demo</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDemo("free")}
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium py-2.5 rounded-xl transition"
            >
              Free demo
            </button>
            <button
              onClick={() => handleDemo("premium")}
              className="bg-gradient-to-r from-amber-400/20 to-orange-500/20 hover:from-amber-400/30 hover:to-orange-500/30 border border-amber-400/30 text-amber-200 text-sm font-medium py-2.5 rounded-xl transition"
            >
              ⭐ Premium demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
