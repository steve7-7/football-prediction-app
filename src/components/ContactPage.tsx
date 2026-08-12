import { useState } from "react";
import { faqs } from "../data";

export function ContactPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) return;
    setSent(true);
    setTimeout(() => {
      setSubject("");
      setMessage("");
      setSent(false);
    }, 5000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fadeIn">
      {/* Top Hero for Contact */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border border-white/10 rounded-3xl p-8 text-center relative overflow-hidden shadow-xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-black uppercase tracking-wider mb-3">
          💬 We're here to help 24/7
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
          Get in Touch & FAQ
        </h1>
        <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Need help setting up your automated Telegram bots or have a query about our algorithm metrics?
          Our expert data support team responds in under 15 minutes.
        </p>
      </div>

      {/* Direct support grid */}
      <div className="grid sm:grid-cols-3 gap-6">
        <a
          href="https://telegram.org"
          target="_blank"
          rel="noreferrer"
          className="bg-gradient-to-br from-blue-600/20 to-blue-600/5 hover:from-blue-600/30 border border-blue-500/30 rounded-2xl p-6 text-center transition hover:scale-105 group"
        >
          <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg shadow-blue-500/30 group-hover:rotate-12 transition">
            ✈️
          </div>
          <h3 className="text-lg font-black text-white mb-1">Telegram Support</h3>
          <p className="text-xs text-slate-400 mb-4">Instant chat for VIP members & Bot setup</p>
          <span className="text-xs font-extrabold text-blue-400 group-hover:underline">Open Live Chat ↗</span>
        </a>

        <a
          href="https://whatsapp.com"
          target="_blank"
          rel="noreferrer"
          className="bg-gradient-to-br from-emerald-600/20 to-emerald-600/5 hover:from-emerald-600/30 border border-emerald-500/30 rounded-2xl p-6 text-center transition hover:scale-105 group"
        >
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg shadow-emerald-500/30 group-hover:rotate-12 transition">
            💬
          </div>
          <h3 className="text-lg font-black text-white mb-1">WhatsApp VIP Desk</h3>
          <p className="text-xs text-slate-400 mb-4">Direct tipster consultation & value bets</p>
          <span className="text-xs font-extrabold text-emerald-400 group-hover:underline">Message Tipster ↗</span>
        </a>

        <a
          href="mailto:support@goaledge.ai"
          className="bg-gradient-to-br from-purple-600/20 to-purple-600/5 hover:from-purple-600/30 border border-purple-500/30 rounded-2xl p-6 text-center transition hover:scale-105 group"
        >
          <div className="w-14 h-14 bg-purple-500 text-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg shadow-purple-500/30 group-hover:rotate-12 transition">
            ✉️
          </div>
          <h3 className="text-lg font-black text-white mb-1">Email Desk</h3>
          <p className="text-xs text-slate-400 mb-4">Detailed support, bug reports & API access</p>
          <span className="text-xs font-extrabold text-purple-400 group-hover:underline">support@goaledge.ai</span>
        </a>
      </div>

      {/* Main Content Split: FAQ & Contact Form */}
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Accordion FAQ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-white uppercase tracking-wider mb-2">
            <span>❓</span> Frequently Asked Questions
          </div>

          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left p-5 text-sm md:text-base font-black text-white flex items-center justify-between gap-4 hover:bg-white/5 transition"
                >
                  <span>{faq.question}</span>
                  <span className={`text-emerald-400 font-bold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div className="p-5 pt-0 text-xs md:text-sm text-slate-300 leading-relaxed border-t border-white/5 bg-slate-950/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Support Form */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-xl">
          <h2 className="text-xl font-black text-white mb-2">Send us a secure ticket</h2>
          <p className="text-slate-400 text-xs mb-6">
            Fill out the form below. We will send a transcript directly to your registered account email.
          </p>

          {sent ? (
            <div className="p-8 text-center bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-emerald-500/40 rounded-2xl space-y-3 animate-fadeIn">
              <div className="text-5xl animate-bounce">🚀</div>
              <h3 className="text-xl font-extrabold text-white">Ticket Submitted Successfully!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Thank you! Our automated triage has routed your request to an AI Data Support Specialist.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Subject / Category
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-400 outline-none transition cursor-pointer"
                >
                  <option value="Premium Subscription Query">Premium Subscription Query</option>
                  <option value="Automated Telegram Bot Setup">Automated Telegram Bot Setup</option>
                  <option value="API Webhook Integration">API Webhook Integration</option>
                  <option value="Tipster Strategy Consultation">Tipster Strategy Consultation</option>
                  <option value="Other">Other / Bug Report</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  How can we help you?
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your question or issue in detail…"
                  rows={5}
                  required
                  className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-emerald-400 outline-none transition resize-none placeholder:text-slate-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-300 hover:to-blue-400 text-slate-950 font-black py-3.5 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
              >
                <span>Send Support Ticket</span>
                <span>✉️</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
