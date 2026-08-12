import { useState } from "react";
import type { User } from "../types";

interface Props {
  user: User;
  onUpdateUser: (user: User) => void;
  onUpgrade: () => void;
}

export function ProfilePage({ user, onUpdateUser, onUpgrade }: Props) {
  const [name, setName] = useState(user.name);
  const [telegram, setTelegram] = useState(user.telegramHandle || "@john_punter");
  const [phone, setPhone] = useState(user.phone || "+44 7911 123456");
  const [emailAlerts, setEmailAlerts] = useState(user.emailAlerts ?? true);
  const [valueAlerts, setValueAlerts] = useState(user.valueBetAlerts ?? true);
  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      telegramHandle: telegram,
      phone,
      emailAlerts,
      valueBetAlerts: valueAlerts,
    });
    setSavedMessage("Your profile and VIP preferences have been successfully updated! ✨");
    setTimeout(() => setSavedMessage(""), 4000);
  };

  const isPremium = user.plan === "premium";

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-gradient-to-br from-emerald-400 to-blue-600 p-1 flex items-center justify-center shadow-2xl shrink-0">
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-4xl font-black text-white">
            {user.name[0]?.toUpperCase()}
          </div>
          <button className="absolute -bottom-2 -right-2 bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-full border-2 border-slate-950 text-xs shadow transition">
            ✏️
          </button>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
            <h1 className="text-3xl font-extrabold text-white">{user.name}</h1>
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                isPremium
                  ? "bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-orange-500/20"
                  : "bg-slate-800 text-slate-300 border border-white/20"
              }`}
            >
              {isPremium ? "⭐ Premium VIP Member" : "🆓 Free Account"}
            </span>
          </div>
          <p className="text-slate-400 text-sm mb-4">{user.email} · Member since 2026</p>

          {!isPremium && (
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
              <span className="text-xs text-amber-200">
                ⚡ Upgrade your edge to unlock our Telegram Bot VIP Alerts and unlimited match predictions.
              </span>
              <button
                onClick={onUpgrade}
                className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-black px-5 py-2 rounded-xl hover:scale-105 transition shadow-lg"
              >
                Upgrade to Premium ⭐
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Success Notification */}
      {savedMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-bold text-center shadow-lg animate-bounce">
          {savedMessage}
        </div>
      )}

      {/* Settings Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left 2 Cols: Editable Form */}
        <div className="md:col-span-2 bg-slate-900 border border-white/10 rounded-3xl p-7 shadow-xl">
          <h2 className="text-xl font-black text-white mb-6 flex items-center gap-2">
            <span>⚙️</span> Personal & Contact Settings
          </h2>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Full Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Email Address (Read-only)
                </label>
                <input
                  value={user.email}
                  readOnly
                  type="email"
                  className="w-full bg-slate-950/40 text-slate-500 border border-white/5 rounded-xl px-4 py-3 text-sm cursor-not-allowed select-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                  <span>✈️</span> Telegram Bot Handle
                </label>
                <input
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  placeholder="@your_handle"
                  type="text"
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                  <span>📱</span> WhatsApp / SMS Alert Number
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 7123..."
                  type="text"
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 outline-none transition"
                />
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-4">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                Notifications & Bot AI Triggers
              </h3>

              <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5 cursor-pointer hover:border-white/15 transition">
                <div>
                  <div className="font-bold text-sm text-white">Daily AI Match Excerpts & Email Slates</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Get our 00:00 UTC summary of the top 3 value accumulators
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-5 h-5 accent-emerald-400 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5 cursor-pointer hover:border-white/15 transition">
                <div>
                  <div className="font-bold text-sm text-white">Live In-Play AI Value-Bet Spotter</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Receive instant pings when live algorithms detect an extreme edge
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={valueAlerts}
                  onChange={(e) => setValueAlerts(e.target.checked)}
                  className="w-5 h-5 accent-emerald-400 rounded cursor-pointer"
                />
              </label>
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-300 hover:to-blue-400 text-slate-950 font-black px-8 py-3.5 rounded-xl transition shadow-lg w-full sm:w-auto"
            >
              Save Profile Settings ✨
            </button>
          </form>
        </div>

        {/* Right Col: Saved Bookmarks & Active Bots */}
        <div className="space-y-6">
          {/* Plan card */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">
                Your Subscription
              </span>
              <span className="text-xl">💳</span>
            </div>

            <div className="text-3xl font-black text-white mb-1">
              {isPremium ? "Premium VIP" : "Free Plan"}
            </div>
            <p className="text-xs text-slate-400 mb-6">
              {isPremium
                ? "Active until Oct 2026. Auto-renewing at $19/mo."
                : "You have 2 standard predictions remaining for today."}
            </p>

            {isPremium ? (
              <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs border border-white/20 transition">
                Manage Billing on Stripe ↗
              </button>
            ) : (
              <button
                onClick={onUpgrade}
                className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black rounded-xl text-xs transition shadow-lg"
              >
                Upgrade Plan ⭐
              </button>
            )}
          </div>

          {/* Bookmarked / Saved AI spots */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span>📌</span> Saved Value Bookmarks
            </h3>

            <div className="space-y-3">
              <div className="p-3 bg-slate-950 rounded-xl border border-white/5 text-xs flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">Liverpool vs Atletico</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">Tip: 1 @ 1.62</div>
                </div>
                <span className="text-slate-500 hover:text-red-400 cursor-pointer text-sm font-bold">✕</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-white/5 text-xs flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">Ajax vs PSV</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">Tip: Over 2.5 @ 1.50</div>
                </div>
                <span className="text-slate-500 hover:text-red-400 cursor-pointer text-sm font-bold">✕</span>
              </div>

              <button className="w-full py-2 text-center text-xs text-slate-400 hover:text-white transition font-semibold">
                Browse all bookmarks →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
