import type { User } from "../types";

interface Props {
  user: User;
  active: string;
  onChange: (key: string) => void;
  onLogout: () => void;
  onUpgrade: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const menuSections = [
  {
    title: "AI DASHBOARD",
    items: [
      { key: "predictions", label: "Predictions & Slides", icon: "🎯" },
      { key: "api", label: "API Explorer (Live)", icon: "🛰️" },
      { key: "live", label: "Live In-Play Tips", icon: "🔴" },
      { key: "results", label: "Match Results", icon: "🏆" },
      { key: "stats", label: "Stats & ROI", icon: "📊" },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { key: "profile", label: "User Profile", icon: "👤" },
    ],
  },
  {
    title: "COMPANY & HELP",
    items: [
      { key: "about", label: "About AI Model", icon: "🤖" },
      { key: "contact", label: "Contact & FAQ", icon: "✉️" },
      { key: "privacy", label: "Privacy Policy", icon: "🛡️" },
    ],
  },
];

export function Sidebar({
  user,
  active,
  onChange,
  onLogout,
  onUpgrade,
  mobileOpen,
  onCloseMobile,
}: Props) {
  const content = (
    <div className="flex h-full flex-col p-5 overflow-y-auto">
      {/* Brand Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-xl shadow-md">
            ⚽
          </div>
          <div>
            <div className="font-bold leading-tight text-white text-base">GoalEdge</div>
            <div className="text-[10px] text-emerald-400 uppercase font-semibold tracking-wider">
              AI Dashboard
            </div>
          </div>
        </div>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="lg:hidden w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-300 hover:text-white"
          >
            ✕
          </button>
        )}
      </div>

      {/* Navigation Sections */}
      <div className="space-y-6 flex-1">
        {menuSections.map((sec) => (
          <div key={sec.title}>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2">
              {sec.title}
            </div>
            <nav className="space-y-1">
              {sec.items.map((item) => {
                const isActive = active === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => {
                      onChange(item.key);
                      onCloseMobile?.();
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-500/20 to-blue-500/20 text-emerald-300 border border-emerald-500/30 font-semibold shadow-sm"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="text-base">{item.icon}</span>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-4 bg-emerald-400 rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Premium Upsell Card */}
      {user.plan === "free" && (
        <div className="my-4 p-4 rounded-2xl bg-gradient-to-br from-amber-400/15 via-orange-500/15 to-red-500/15 border border-amber-400/30 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-amber-400/10 rounded-full blur-xl" />
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">⭐</span>
            <span className="text-sm font-bold text-amber-300">Go Premium</span>
          </div>
          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            Unlock 100% of daily AI predictions, live in-play bots & Telegram VIP channel.
          </p>
          <button
            onClick={() => {
              onUpgrade();
              onCloseMobile?.();
            }}
            className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-extrabold py-2.5 rounded-xl hover:opacity-90 transition shadow-lg shadow-orange-500/20"
          >
            Upgrade Edge ⭐
          </button>
        </div>
      )}

      {/* User Footer */}
      <div className="border-t border-white/10 pt-4 mt-2">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-sm font-extrabold text-slate-950 shadow">
            {user.name[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm font-bold text-white truncate">{user.name}</div>
            <div className="text-[10px] text-slate-400 truncate">{user.email}</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition py-2 rounded-xl flex items-center justify-center gap-2 font-medium"
        >
          <span>Sign out</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-slate-900 border-r border-white/10 h-screen sticky top-0 z-40 select-none">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[80%] bg-slate-900 border-r border-white/10 h-full shadow-2xl z-10 flex flex-col">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
