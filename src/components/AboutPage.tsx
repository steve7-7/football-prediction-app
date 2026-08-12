export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fadeIn pb-12">
      {/* Top Hero Header */}
      <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-indigo-950 border border-white/10 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-black uppercase tracking-widest mb-4 shadow">
          🤖 Deep Learning Applied to Sports
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
          The GoalEdge Neural Engine
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          We built GoalEdge to eliminate emotional bias from football predictions. By combining predictive neural
          networks with advanced xG models and real-time odds line tracking, we give punters an institutional
          quant-trading advantage.
        </p>
      </div>

      {/* 4 Pillars of the AI Net */}
      <div>
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">How Our 4-Layer Algorithm Works</h2>
          <p className="text-slate-400 text-sm mt-2">10,000 algorithmic simulations run for every scheduled fixture.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-7 relative overflow-hidden group hover:border-emerald-500/40 transition">
            <div className="absolute top-0 right-0 p-6 text-4xl opacity-10 group-hover:opacity-20 transition">📊</div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-xl mb-4">
              1
            </div>
            <h3 className="text-xl font-black text-white mb-2">Ingestion & Metric Scraping</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              We ingest raw micro-events from top-tier providers like Opta and StatsBomb. Our system evaluates 
              team xG trends, defensive pressing intensity (PPDA), goalkeeper shot-stopping efficiency, and expected assists (xA).
            </p>
          </div>

          <div className="bg-slate-900 border border-white/10 rounded-3xl p-7 relative overflow-hidden group hover:border-blue-500/40 transition">
            <div className="absolute top-0 right-0 p-6 text-4xl opacity-10 group-hover:opacity-20 transition">🤖</div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-extrabold text-xl mb-4">
              2
            </div>
            <h3 className="text-xl font-black text-white mb-2">Deep Neural Network Evaluation</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Our proprietary multi-layer perceptron analyzes historical team chemistry, tactical style matchups (e.g., high line vs quick counter), and player fatigue indices after mid-week European cup travels.
            </p>
          </div>

          <div className="bg-slate-900 border border-white/10 rounded-3xl p-7 relative overflow-hidden group hover:border-purple-500/40 transition">
            <div className="absolute top-0 right-0 p-6 text-4xl opacity-10 group-hover:opacity-20 transition">⚡</div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-extrabold text-xl mb-4">
              3
            </div>
            <h3 className="text-xl font-black text-white mb-2">Monte Carlo Match Simulation</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Rather than guessing a single score, our supercomputer plays out the exact fixture 10,000 times under varying probabilistic conditions (including early red card scenarios and sudden VAR penalties).
            </p>
          </div>

          <div className="bg-slate-900 border border-white/10 rounded-3xl p-7 relative overflow-hidden group hover:border-amber-500/40 transition">
            <div className="absolute top-0 right-0 p-6 text-4xl opacity-10 group-hover:opacity-20 transition">💎</div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-extrabold text-xl mb-4">
              4
            </div>
            <h3 className="text-xl font-black text-white mb-2">Value-Bet Spotting & Arbitrage</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              We compare our true mathematical probabilities against live real-time bookmaker Asian handicap & goal lines. When we detect a mathematical edge &gt; 5%, our bots immediately trigger a Premium Value Alert.
            </p>
          </div>
        </div>
      </div>

      {/* Leadership & Quant Team */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 border border-white/10 rounded-3xl p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">Our Quant Leadership Team</h2>
        <p className="text-slate-400 text-sm mb-8">
          Backed by seasoned professionals from Wall Street quant firms and European sports betting syndicates.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 mx-auto flex items-center justify-center text-3xl font-black text-slate-950 shadow-xl">
              👨‍💻
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg">Dr. Marcus Vance</h3>
              <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider mt-0.5">Head of AI & ML</div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Former quantitative options trader. PhD in Applied Machine Learning from MIT. Architect of our 10K Monte Carlo simulation engine.
            </p>
          </div>

          <div className="text-center space-y-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 mx-auto flex items-center justify-center text-3xl font-black text-slate-950 shadow-xl">
              🕵️‍♂️
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg">Elena Rostova</h3>
              <div className="text-xs text-blue-400 font-bold uppercase tracking-wider mt-0.5">Chief Sports Quant</div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Spent 8 years leading data analysis for professional syndicates in London and Malta. Specialist in Asian handicap line discrepancies.
            </p>
          </div>

          <div className="text-center space-y-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 mx-auto flex items-center justify-center text-3xl font-black text-slate-950 shadow-xl">
              🚀
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg">Liam O'Connor</h3>
              <div className="text-xs text-purple-400 font-bold uppercase tracking-wider mt-0.5">Head of VIP Operations</div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Professional sports punter with over a decade of verified high-yield sports portfolios. Hosts our private Telegram VIP live sessions.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Footer Banner */}
      <div className="bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-indigo-500/20 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-4">
        <h3 className="text-2xl font-black text-white tracking-tight">
          Ready to trade football with statistical precision?
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Stop relying on gut feelings and subjective tipsters. Join 50,000+ disciplined winners using GoalEdge.
        </p>
      </div>
    </div>
  );
}
