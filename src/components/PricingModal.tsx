interface Props {
  open: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    highlight: false,
    features: [
      { text: "2 daily predictions", on: true },
      { text: "Top 5 leagues coverage", on: true },
      { text: "Basic confidence score", on: true },
      { text: "Premium tips & accumulators", on: false },
      { text: "Value-bet alerts", on: false },
      { text: "Live in-play tips", on: false },
      { text: "Telegram VIP channel", on: false },
    ],
    cta: "Current plan",
    disabled: true,
  },
  {
    name: "Premium",
    price: "$19",
    period: "/month",
    highlight: true,
    features: [
      { text: "Unlimited daily predictions", on: true },
      { text: "200+ leagues worldwide", on: true },
      { text: "Advanced AI confidence model", on: true },
      { text: "Premium tips & accumulators", on: true },
      { text: "Real-time value-bet alerts", on: true },
      { text: "Live in-play tips", on: true },
      { text: "Telegram VIP channel", on: true },
    ],
    cta: "Upgrade to Premium",
    disabled: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    highlight: false,
    features: [
      { text: "Everything in Premium", on: true },
      { text: "1-on-1 tipster consultation", on: true },
      { text: "API access for your bots", on: true },
      { text: "Custom strategy builder", on: true },
      { text: "Bankroll management AI", on: true },
      { text: "Priority 24/7 support", on: true },
      { text: "Early-access features", on: true },
    ],
    cta: "Go Pro",
    disabled: false,
  },
];

export function PricingModal({ open, onClose, onUpgrade }: Props) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative bg-slate-900 border border-white/10 rounded-3xl max-w-5xl w-full p-8 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400"
        >
          ✕
        </button>

        <div className="text-center mb-8">
          <div className="inline-block px-3 py-1 bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 text-xs font-medium rounded-full mb-3">
            ⭐ Upgrade your edge
          </div>
          <h2 className="text-3xl font-bold mb-2">Choose your plan</h2>
          <p className="text-slate-400">Cancel anytime. 7-day money-back guarantee.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 border transition ${
                plan.highlight
                  ? "bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border-emerald-400/40 scale-[1.02] shadow-xl shadow-emerald-500/10"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-blue-500 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most popular
                </div>
              )}
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-sm text-slate-400">{plan.period}</span>
              </div>

              <button
                disabled={plan.disabled}
                onClick={() => {
                  if (plan.name === "Premium" || plan.name === "Pro") onUpgrade();
                }}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition mb-6 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-emerald-400 to-blue-500 text-slate-900 hover:opacity-90"
                    : plan.disabled
                    ? "bg-white/5 text-slate-500 cursor-not-allowed"
                    : "bg-white text-slate-900 hover:bg-slate-200"
                }`}
              >
                {plan.cta}
              </button>

              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-2 text-sm">
                    <span className={f.on ? "text-emerald-400" : "text-slate-600"}>
                      {f.on ? "✓" : "✕"}
                    </span>
                    <span className={f.on ? "text-slate-200" : "text-slate-500 line-through"}>
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          💳 We accept Visa, Mastercard, PayPal & crypto. Encrypted with 256-bit SSL.
        </div>
      </div>
    </div>
  );
}
